"use client"

import * as React from "react"
import { PDFDocumentProxy } from "pdfjs-dist"

interface RenderLayerProps {
    pageNumber: number
    pdfDocument: PDFDocumentProxy
    scale: number
}

export function RenderLayer({ pageNumber, pdfDocument, scale }: RenderLayerProps) {
    const canvasRef = React.useRef<HTMLCanvasElement>(null)
    const [error, setError] = React.useState<string | null>(null)

    React.useEffect(() => {
        let active = true
        let renderTask: any = null

        const renderPage = async () => {
            if (!canvasRef.current) return

            try {
                const page = await pdfDocument.getPage(pageNumber)

                // Calculate dimensions
                const viewport = page.getViewport({ scale: scale * (window.devicePixelRatio || 1) })

                // We set the canvas width/height to the high-DPI size
                // But use CSS to scale it back down to the logical size
                const canvas = canvasRef.current
                canvas.width = viewport.width
                canvas.height = viewport.height

                canvas.style.width = `${viewport.width / (window.devicePixelRatio || 1)}px`
                canvas.style.height = `${viewport.height / (window.devicePixelRatio || 1)}px`

                const context = canvas.getContext("2d")
                if (!context) return

                if (!active) return

                renderTask = page.render({
                    canvasContext: context,
                    viewport,
                })

                await renderTask.promise
            } catch (err: any) {
                if (err.name === "RenderingCancelledException") {
                    // Ignore
                } else {
                    console.error("Render error", err)
                    if (active) setError("Failed to render page")
                }
            }
        }

        renderPage()

        return () => {
            active = false
            if (renderTask) {
                renderTask.cancel()
            }
        }
    }, [pageNumber, pdfDocument, scale])

    if (error) {
        return (
            <div className="flex items-center justify-center bg-destructive/10 text-destructive text-xs h-full w-full">
                Render Error
            </div>
        )
    }

    return <canvas ref={canvasRef} className="block shadow-md bg-white mb-8 mx-auto" />
}
