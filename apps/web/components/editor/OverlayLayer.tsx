"use client"

import * as React from "react"
import { PDFDocumentProxy } from "pdfjs-dist"
import { useEditorStore, TextEdit } from "../../../../packages/ui/src/lib/store/editor-store"

interface BBox {
    x: number
    y: number
    width: number
    height: number
    text: string
}

interface OverlayLayerProps {
    pageNumber: number
    pdfDocument: PDFDocumentProxy
    scale: number
    /** Page height in CSS pixels (at current scale) — needed for coord flip */
    pageHeight: number
}

function computeBBoxes(items: any[], scale: number, pageHeight: number): BBox[] {
    return items
        .filter((item) => item.str && item.str.trim().length > 0)
        .map((item) => {
            // item.transform = [scaleX, 0, 0, scaleY, tx, ty] in PDF units
            const [sx, , , sy, tx, ty] = item.transform
            const width = Math.abs(item.width * scale)
            const height = Math.abs(item.height * scale)
            // PDF origin is bottom-left; CSS origin is top-left
            const x = tx * scale
            const y = pageHeight - ty * scale - height
            return { x, y, width: Math.max(width, 20), height: Math.max(height, 12), text: item.str }
        })
}

export function OverlayLayer({ pageNumber, pdfDocument, scale, pageHeight }: OverlayLayerProps) {
    const [bboxes, setBboxes] = React.useState<BBox[]>([])
    const [editingIndex, setEditingIndex] = React.useState<number | null>(null)
    const [draftText, setDraftText] = React.useState("")
    const textareaRef = React.useRef<HTMLTextAreaElement>(null)
    const { addEdit, edits } = useEditorStore()

    // Load text content
    React.useEffect(() => {
        let active = true
        const load = async () => {
            try {
                const page = await pdfDocument.getPage(pageNumber)
                const content = await page.getTextContent()
                if (!active) return
                setBboxes(computeBBoxes(content.items, scale, pageHeight))
            } catch (e) {
                // Silently fail — overlay is non-critical
            }
        }
        load()
        return () => { active = false }
    }, [pageNumber, pdfDocument, scale, pageHeight])

    // Auto-focus textarea on edit start
    React.useEffect(() => {
        if (editingIndex !== null) {
            textareaRef.current?.focus()
            textareaRef.current?.select()
        }
    }, [editingIndex])

    const handleDoubleClick = (index: number) => {
        const bbox = bboxes[index]
        // Check if there's already an edit for this text
        const existing = edits.find(
            (e) => e.pageNumber === pageNumber && e.originalText === bbox.text
        )
        setDraftText(existing ? existing.newText : bbox.text)
        setEditingIndex(index)
    }

    const handleBlur = () => {
        if (editingIndex === null) return
        const bbox = bboxes[editingIndex]
        if (draftText !== bbox.text) {
            const edit: TextEdit = {
                pageNumber,
                bbox: { x: bbox.x, y: bbox.y, width: bbox.width, height: bbox.height },
                originalText: bbox.text,
                newText: draftText,
            }
            addEdit(edit)
        }
        setEditingIndex(null)
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === "Escape") {
            setEditingIndex(null)
        } else if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault()
            handleBlur()
        }
    }

    return (
        <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 30 }}>
            {bboxes.map((bbox, i) => {
                const existing = edits.find(
                    (e) => e.pageNumber === pageNumber && e.originalText === bbox.text
                )
                const isEditing = editingIndex === i
                const displayText = existing ? existing.newText : bbox.text

                if (isEditing) {
                    return (
                        <textarea
                            key={i}
                            ref={textareaRef}
                            value={draftText}
                            onChange={(e) => setDraftText(e.target.value)}
                            onBlur={handleBlur}
                            onKeyDown={handleKeyDown}
                            className="absolute border border-primary bg-white/95 text-foreground rounded-sm resize-none overflow-hidden focus:outline-none focus:ring-2 focus:ring-primary"
                            style={{
                                left: bbox.x,
                                top: bbox.y,
                                width: Math.max(bbox.width, 120),
                                height: Math.max(bbox.height, 24),
                                fontSize: bbox.height * 0.85,
                                lineHeight: 1.2,
                                padding: "1px 2px",
                                zIndex: 40,
                                pointerEvents: "auto",
                            }}
                        />
                    )
                }

                return (
                    <div
                        key={i}
                        className={`absolute rounded-sm cursor-text pointer-events-auto transition-colors duration-100 ${existing ? "bg-amber-200/60 border border-amber-400" : "hover:bg-primary/10"
                            }`}
                        style={{ left: bbox.x, top: bbox.y, width: bbox.width, height: bbox.height }}
                        onDoubleClick={() => handleDoubleClick(i)}
                        title={existing ? `Edited: "${displayText}"` : `Double-click to edit: "${bbox.text}"`}
                    />
                )
            })}
        </div>
    )
}
