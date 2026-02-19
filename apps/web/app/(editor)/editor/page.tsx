import { EditorCanvas } from "../../../../../packages/ui/src/components/editor/editor-canvas"
import { EditorInspector } from "../../../../../packages/ui/src/components/editor/editor-inspector"
import { EditorShell } from "../../../../../packages/ui/src/components/editor/editor-shell"
import { EditorSidebar } from "../../../../../packages/ui/src/components/editor/editor-sidebar"
import { EditorStatusBar } from "../../../../../packages/ui/src/components/editor/editor-status-bar"
import { EditorToolbar } from "../../../../../packages/ui/src/components/editor/editor-toolbar"

export default function EditorPage() {
    return (
        <EditorShell
            toolbar={<EditorToolbar />}
            sidebar={<EditorSidebar />}
            inspector={<EditorInspector />}
            statusBar={<EditorStatusBar />}
        >
            <EditorCanvas />
        </EditorShell>
    )
}
