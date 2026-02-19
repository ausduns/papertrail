import { create } from "zustand"

export interface TextEdit {
    pageNumber: number
    bbox: { x: number; y: number; width: number; height: number }
    originalText: string
    newText: string
}

interface EditorState {
    scale: number
    setScale: (scale: number) => void
    zoomIn: () => void
    zoomOut: () => void
    toolMode: "select" | "hand"
    setToolMode: (mode: "select" | "hand") => void
    edits: TextEdit[]
    addEdit: (edit: TextEdit) => void
    removeEdit: (pageNumber: number, originalText: string) => void
    clearEdits: () => void
}

export const useEditorStore = create<EditorState>((set) => ({
    scale: 1.0,
    setScale: (scale) => set({ scale }),
    zoomIn: () =>
        set((state) => ({
            scale: Math.min(3.0, Math.round((state.scale + 0.1) * 10) / 10),
        })),
    zoomOut: () =>
        set((state) => ({
            scale: Math.max(0.5, Math.round((state.scale - 0.1) * 10) / 10),
        })),
    toolMode: "select",
    setToolMode: (mode) => set({ toolMode: mode }),
    edits: [],
    addEdit: (edit) =>
        set((state) => {
            // Replace if same page + text already exists
            const filtered = state.edits.filter(
                (e) => !(e.pageNumber === edit.pageNumber && e.originalText === edit.originalText)
            )
            return { edits: [...filtered, edit] }
        }),
    removeEdit: (pageNumber, originalText) =>
        set((state) => ({
            edits: state.edits.filter(
                (e) => !(e.pageNumber === pageNumber && e.originalText === originalText)
            ),
        })),
    clearEdits: () => set({ edits: [] }),
}))
