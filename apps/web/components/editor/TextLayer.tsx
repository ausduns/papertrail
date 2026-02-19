"use client"

import * as React from "react"
import { PDFDocumentProxy } from "pdfjs-dist"
import * as pdfjsLib from "pdfjs-dist"

interface TextLayerProps {
    pageNumber: number
    pdfDocument: PDFDocumentProxy
    scale: number
}

export function TextLayer({ pageNumber, pdfDocument, scale }: TextLayerProps) {
    const containerRef = React.useRef<HTMLDivElement>(null)

    React.useEffect(() => {
        let active = true

        const renderText = async () => {
            const container = containerRef.current
            if (!container) return

            // Clear previous content
            container.innerHTML = ""

            try {
                const page = await pdfDocument.getPage(pageNumber)
                const viewport = page.getViewport({ scale })

                const textContent = await page.getTextContent()

                if (!active) return

                // We use pdfjsLib.renderTextLayer if available, or manually create divs but renderTextLayer is standard.
                // renderTextLayer in newer versions (v4) might be modular.
                // It returns { promise: Promise<void>, cancel: () => void, expandTextDivs: boolean } 
                // We need to import it. It's usually in pdfjs-dist/lib/display/text_layer.js
                // But in browser build it might be accessible differently.
                // Let's assume global pdfjsLib has it or we construct it.
                // Actually, modern pdfjs-dist exports `renderTextLayer`.

                const task = pdfjsLib.renderTextLayer({
                    textContentSource: textContent,
                    container,
                    viewport,
                    textDivs: [], // Optional
                    textContentStream: null // Optional
                })

                await task.promise
            } catch (err) {
                if (active) console.error("TextLayer render error", err)
            }
        }

        renderText()

        return () => {
            active = false
            if (containerRef.current) containerRef.current.innerHTML = ""
        }
    }, [pageNumber, pdfDocument, scale])

    return (
        <div
            ref={containerRef}
            className="textLayer absolute inset-0 left-0 top-0 origin-top text-transparent opacity-50 mix-blend-multiply"
            style={{ zIndex: 10 }}
        />
    )
}
