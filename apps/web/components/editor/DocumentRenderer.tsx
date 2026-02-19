"use client"

import * as React from "react"
import { initPDFWorker } from "./PDFWorkerManager"
import { RenderLayer } from "./RenderLayer"
import { getVisiblePages } from "./PageVirtualizer"
import type { PDFDocumentProxy } from "pdfjs-dist"
import * as pdfjsLib from "pdfjs-dist"
// Consistent import usage
import { useEditorStore } from "../../../../packages/ui/src/lib/store/editor-store"

interface DocumentRendererProps {
    url: string
}

export function DocumentRenderer({ url }: DocumentRendererProps) {
    const { scale } = useEditorStore()
    const [pdfDocument, setPdfDocument] = React.useState<PDFDocumentProxy | null>(null)
    const [numPages, setNumPages] = React.useState(0)
    const [pageHeight, setPageHeight] = React.useState(842)
    const containerRef = React.useRef<HTMLDivElement>(null)
    const [scrollTop, setScrollTop] = React.useState(0)
    const [viewportHeight, setViewportHeight] = React.useState(0)

    // Scroll Anchor Logic
    const prevScaleRef = React.useRef(scale)
    const prevScrollRatioRef = React.useRef(0)

    // Initialize Worker
    React.useEffect(() => {
        initPDFWorker()
    }, [])

    // Load Document
    React.useEffect(() => {
        const loadDoc = async () => {
            try {
                const loadingTask = pdfjsLib.getDocument(url)
                const doc = await loadingTask.promise
                setPdfDocument(doc)
                setNumPages(doc.numPages)

                // Get first page to measure
                const page = await doc.getPage(1)
                const viewport = page.getViewport({ scale: 1.0 })
                // Calculate height at current scale (1.0 for initial load, or capture global?)
                // Actually initial load we might want to respect global scale right away?
                // For simplicity, we stick to 1.0 init then effect updates it.
                // But safer to update strictly in the effect below.
            } catch (err) {
                console.error("Failed to load PDF", err)
            }
        }
        loadDoc()
    }, [url])

    // Update Dimensions when Scale Changes OR Loading finishes
    React.useEffect(() => {
        if (!pdfDocument) return

        const updateHeight = async () => {
            const page = await pdfDocument.getPage(1)
            const viewport = page.getViewport({ scale })
            const marginBottom = 32
            setPageHeight(viewport.height + marginBottom)
        }
        updateHeight()
    }, [scale, pdfDocument])

    // Capture Scroll Position Before Scale Update
    // We use useLayoutEffect to capture state before paint
    // But scale prop comes from Zustand external store. 
    // We rely on the fact that this component re-renders when scale changes.
    if (scale !== prevScaleRef.current) {
        if (containerRef.current) {
            const { scrollTop, scrollHeight } = containerRef.current
            if (scrollHeight > 0) {
                prevScrollRatioRef.current = scrollTop / scrollHeight
            }
        }
        prevScaleRef.current = scale
    }

    // Restore Scroll Position After Page Height Update
    React.useLayoutEffect(() => {
        if (containerRef.current && prevScrollRatioRef.current > 0) {
            const { scrollHeight } = containerRef.current
            containerRef.current.scrollTop = prevScrollRatioRef.current * scrollHeight
            // We don't reset ratio here because pageHeight might update multiple times?
            // No, just once per scale change.
        }
    }, [pageHeight])

    // Handle Resize & Scroll
    React.useEffect(() => {
        if (!containerRef.current) return
        const updateDimensions = () => {
            setViewportHeight(containerRef.current?.clientHeight || 0)
        }
        updateDimensions()
        window.addEventListener("resize", updateDimensions)
        return () => window.removeEventListener("resize", updateDimensions)
    }, [])

    const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
        setScrollTop(e.currentTarget.scrollTop)
    }

    const visiblePages = React.useMemo(() => {
        if (!numPages || !pageHeight || !viewportHeight) return []
        return getVisiblePages(scrollTop, viewportHeight, numPages, pageHeight)
    }, [scrollTop, viewportHeight, numPages, pageHeight])

    if (!pdfDocument) {
        return <div className="flex items-center justify-center h-full text-muted-foreground">Loading PDF...</div>
    }

    return (
        <div
            ref={containerRef}
            className="absolute inset-0 overflow-auto bg-muted/40 p-8 flex flex-col items-center transition-all duration-75"
            onScroll={handleScroll}
        >
            <div
                className="relative w-full max-w-none flex flex-col items-center"
                style={{ height: numPages * pageHeight }}
            >
                {visiblePages.map((page) => (
                    <div
                        key={page.index}
                        className="absolute flex justify-center w-full"
                        style={{ top: page.top, height: page.height }}
                    >
                        <RenderLayer
                            pageNumber={page.index + 1}
                            pdfDocument={pdfDocument}
                            scale={scale}
                        />
                    </div>
                ))}
            </div>
        </div>
    )
}
