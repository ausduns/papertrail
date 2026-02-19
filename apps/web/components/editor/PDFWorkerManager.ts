"use client"

import * as pdfjsLib from "pdfjs-dist"

export const initPDFWorker = () => {
    if (typeof window === "undefined") return

    if (!pdfjsLib.GlobalWorkerOptions.workerSrc) {
        pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`
    }
}
