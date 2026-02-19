"use client"

import * as React from "react"
import { initPDFWorker } from "./PDFWorkerManager"
import { RenderLayer } from "./RenderLayer"
import { getVisiblePages } from "./PageVirtualizer"
import type { PDFDocumentProxy } from "pdfjs-dist"
// Need to import pdfjsLib for types or usage. 
// Since we use global pdfjsLib in init, we might need to import it here to call getDocument
import * as pdfjsLib from "pdfjs-dist"

interface DocumentRendererProps {
    url: string
}

export function DocumentRenderer({ url }: DocumentRendererProps) {
    const [pdfDocument, setPdfDocument] = React.useState<PDFDocumentProxy | null>(null)
    const [numPages, setNumPages] = React.useState(0)
    const [pageHeight, setPageHeight] = React.useState(842) // Default A4 at 72dpi approx
    const containerRef = React.useRef<HTMLDivElement>(null)
    const [scrollTop, setScrollTop] = React.useState(0)
    const [viewportHeight, setViewportHeight] = React.useState(0)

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
                const marginBottom = 32
                setPageHeight(viewport.height + marginBottom)
            } catch (err) {
                console.error("Failed to load PDF", err)
            }
        }
        loadDoc()
    }, [url])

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
        // If viewportHeight is 0 (initial), render perhaps just first page?
        // But RenderLayer handles loading.
        return getVisiblePages(scrollTop, viewportHeight, numPages, pageHeight)
    }, [scrollTop, viewportHeight, numPages, pageHeight])

    if (!pdfDocument) {
        return <div className="flex items-center justify-center h-full text-muted-foreground">Loading PDF...</div>
    }

    return (
        <div
            ref={containerRef}
            className="absolute inset-0 overflow-auto bg-muted/40 p-8 flex flex-col items-center"
            onScroll={handleScroll}
        >
            <div
                className="relative w-full max-w-3xl"
                style={{ height: numPages * pageHeight }}
            >
                {visiblePages.map((page) => (
                    <div
                        key={page.index}
                        className="absolute left-0 right-0 flex justify-center"
                        style={{ top: page.top, height: page.height }}
                    >
                        <RenderLayer
                            pageNumber={page.index + 1}
                            pdfDocument={pdfDocument}
                            scale={1.0}
                        />
                    </div>
                ))}
            </div>
        </div>
    )
}
