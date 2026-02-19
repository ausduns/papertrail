import type { TextEdit } from "../../../packages/ui/src/lib/store/editor-store"

/**
 * applyEditsWithPdfLib
 *
 * Placeholder for Phase 7: PDF Export.
 * Will use `pdf-lib` to:
 *   1. Load the original PDF bytes.
 *   2. For each edit, white-out the original text area.
 *   3. Draw the new text using pdf-lib's font system.
 *   4. Return the modified PDF as a Uint8Array for download.
 *
 * @param fileUrl   URL or path of the original PDF.
 * @param edits     Array of text edits from the editor store.
 * @returns         Modified PDF bytes (stub: returns empty array).
 */
export async function applyEditsWithPdfLib(
    fileUrl: string,
    edits: TextEdit[]
): Promise<Uint8Array> {
    // TODO: Phase 7 implementation
    // const { PDFDocument, rgb, StandardFonts } = await import("pdf-lib")
    // const response = await fetch(fileUrl)
    // const existingPdfBytes = await response.arrayBuffer()
    // const pdfDoc = await PDFDocument.load(existingPdfBytes)
    // const pages = pdfDoc.getPages()
    // const font = await pdfDoc.embedFont(StandardFonts.Helvetica)
    //
    // for (const edit of edits) {
    //   const page = pages[edit.pageNumber - 1]
    //   // White out original
    //   page.drawRectangle({ x: edit.bbox.x, y: edit.bbox.y, width: edit.bbox.width, height: edit.bbox.height, color: rgb(1,1,1) })
    //   // Draw new text
    //   page.drawText(edit.newText, { x: edit.bbox.x, y: edit.bbox.y, size: edit.bbox.height * 0.85, font, color: rgb(0,0,0) })
    // }
    //
    // return await pdfDoc.save()

    console.warn("[applyEditsWithPdfLib] Stub called. Implement in Phase 7.", { fileUrl, edits })
    return new Uint8Array()
}
