"use client"

import * as React from "react"
import { PDFDocumentProxy } from "pdfjs-dist"

interface CanvasLayerProps {
    pageNumber: number
    pdfDocument: PDFDocumentProxy
    scale: number
}

// Extracted Canvas logic (basically old RenderLayer content)
export function CanvasLayer({ pageNumber, pdfDocument, scale }: CanvasLayerProps) {
    const canvasRef = React.useRef<HTMLCanvasElement>(null)

    React.useEffect(() => {
        let active = true
        let renderTask: any = null

        const renderPage = async () => {
            if (!canvasRef.current) return

            try {
                const page = await pdfDocument.getPage(pageNumber)
                const dpr = window.devicePixelRatio || 1
                const viewport = page.getViewport({ scale: scale * dpr })
                const canvas = canvasRef.current

                canvas.width = viewport.width
                canvas.height = viewport.height
                canvas.style.width = `${viewport.width / dpr}px`
                canvas.style.height = `${viewport.height / dpr}px`

                const context = canvas.getContext("2d")
                if (!context) return
                if (!active) return

                renderTask = page.render({
                    canvasContext: context,
                    viewport,
                })
                await renderTask.promise
            } catch (err: any) {
                if (err.name !== "RenderingCancelledException") {
                    // Optionally log
                }
            }
        }
        renderPage()
        return () => {
            active = false
            if (renderTask) renderTask.cancel()
        }
    }, [pageNumber, pdfDocument, scale])

    return <canvas ref={canvasRef} className="block w-full h-full" style={{ zIndex: 1 }} />
}
