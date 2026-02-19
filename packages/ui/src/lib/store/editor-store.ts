import { create } from "zustand"

interface EditorState {
    scale: number
    setScale: (scale: number) => void
    zoomIn: () => void
    zoomOut: () => void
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
}))
