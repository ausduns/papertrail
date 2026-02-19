"use client"

import * as React from "react"
import { cn } from "../../lib/utils"

interface EditorShellProps {
    children: React.ReactNode
    sidebar: React.ReactNode
    inspector: React.ReactNode
    toolbar: React.ReactNode
    statusBar: React.ReactNode
}

export function EditorShell({
    children,
    sidebar,
    inspector,
    toolbar,
    statusBar,
}: EditorShellProps) {
    const [isSidebarOpen, setIsSidebarOpen] = React.useState(true)
    const [isInspectorOpen, setIsInspectorOpen] = React.useState(true)

    return (
        <div className="flex h-screen flex-col overflow-hidden bg-background text-foreground">
            {/* Top Toolbar */}
            <div className="flex h-14 items-center border-b bg-card px-4 shadow-sm z-20">
                {toolbar}
            </div>

            {/* Main Workspace */}
            <div className="flex flex-1 overflow-hidden">
                {/* Left Sidebar */}
                <aside
                    className={cn(
                        "flex w-64 flex-col border-r bg-muted/30 transition-all duration-200 ease-in-out",
                        !isSidebarOpen && "w-0 border-r-0 opacity-0 overflow-hidden"
                    )}
                >
                    {sidebar}
                </aside>

                {/* Canvas Area */}
                <main className="relative flex-1 overflow-hidden bg-muted/40">
                    {/* Sidebar Toggle (Floating if closed, or integrated in toolbar?) We'll put controls in toolbar.
               But for now, just render children. */}
                    {children}
                </main>

                {/* Right Inspector */}
                <aside
                    className={cn(
                        "flex w-72 flex-col border-l bg-card transition-all duration-200 ease-in-out",
                        !isInspectorOpen && "w-0 border-l-0 opacity-0 overflow-hidden"
                    )}
                >
                    {inspector}
                </aside>
            </div>

            {/* Status Bar */}
            <div className="flex h-8 items-center justify-between border-t bg-card px-4 text-xs text-muted-foreground z-20">
                {statusBar}
            </div>
        </div>
    )
}
