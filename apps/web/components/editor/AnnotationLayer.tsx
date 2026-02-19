"use client"

import * as React from "react"
import { PDFDocumentProxy } from "pdfjs-dist"
import * as pdfjsLib from "pdfjs-dist"

interface AnnotationLayerProps {
    pageNumber: number
    pdfDocument: PDFDocumentProxy
    scale: number
}

export function AnnotationLayer({ pageNumber, pdfDocument, scale }: AnnotationLayerProps) {
    const containerRef = React.useRef<HTMLDivElement>(null)

    React.useEffect(() => {
        let active = true

        const renderAnnotations = async () => {
            const container = containerRef.current
            if (!container) return

            container.innerHTML = ""

            try {
                const page = await pdfDocument.getPage(pageNumber)
                const viewport = page.getViewport({ scale })
                const annotations = await page.getAnnotations()

                if (!active) return

                // AnnotationLayer.render in v4
                pdfjsLib.AnnotationLayer.render({
                    viewport,
                    div: container,
                    annotations,
                    page,
                    linkService: null, // We can pass a mock or real link service
                    downloadManager: null,
                    imageResourcesPath: "",
                    renderInteractiveForms: false,
                })
            } catch (err) {
                if (active) console.error("AnnotationLayer render error", err)
            }
        }

        renderAnnotations()

        return () => {
            active = false
            if (containerRef.current) containerRef.current.innerHTML = ""
        }
    }, [pageNumber, pdfDocument, scale])

    return (
        <div
            ref={containerRef}
            className="annotationLayer absolute inset-0 left-0 top-0"
            style={{ zIndex: 20 }}
        />
    )
}
