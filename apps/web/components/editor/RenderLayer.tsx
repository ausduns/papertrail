"use client"

import * as React from "react"
import { PDFDocumentProxy } from "pdfjs-dist"
import { CanvasLayer } from "./CanvasLayer"
import { TextLayer } from "./TextLayer"
import { AnnotationLayer } from "./AnnotationLayer"
import { useEditorStore } from "../../../../packages/ui/src/lib/store/editor-store"

interface RenderLayerProps {
    pageNumber: number
    pdfDocument: PDFDocumentProxy
    scale: number
}

export function RenderLayer({ pageNumber, pdfDocument, scale }: RenderLayerProps) {
    // We fetch view dimensions once to size container? 
    // Or we let CanvasLayer handle sizing and container expands?
    // Container needs explicit size for absolute children to position correctly.
    // So we need to calculate viewport here or pass it down.
    // For simplicity, we calculate it here or rely on children to match.
    // Actually, container must size itself for absolute children.

    // We'll calculate container dimensions here:
    // This duplicates viewport calculation but ensures container is sized before layers render.
    // However, getting viewport implies getting page. Async.
    // We can just set container width/height after one of the layers reports it, or async fetch here.
    const [dimensions, setDimensions] = React.useState<{ width: number; height: number } | null>(null)

    React.useEffect(() => {
        let active = true
        const getDims = async () => {
            const page = await pdfDocument.getPage(pageNumber)
            if (!active) return
            const viewport = page.getViewport({ scale })
            setDimensions({ width: viewport.width, height: viewport.height })
        }
        getDims()
        return () => { active = false }
    }, [pageNumber, pdfDocument, scale])

    const { toolMode } = useEditorStore()

    if (!dimensions) {
        // Placeholder while loading dims
        return <div className="bg-white shadow-md mb-8 mx-auto" />
    }

    return (
        <div
            className={`relative mb-8 mx-auto bg-white shadow-md ${toolMode === "hand" ? "cursor-grab active:cursor-grabbing" : "cursor-text"}`}
            style={{ width: dimensions.width, height: dimensions.height }}
        >
            <CanvasLayer pageNumber={pageNumber} pdfDocument={pdfDocument} scale={scale} />
            <TextLayer pageNumber={pageNumber} pdfDocument={pdfDocument} scale={scale} />
            <AnnotationLayer pageNumber={pageNumber} pdfDocument={pdfDocument} scale={scale} />
        </div>
    )
}
