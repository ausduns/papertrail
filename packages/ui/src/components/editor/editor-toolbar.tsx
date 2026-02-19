"use client"

import * as React from "react"
import { Button } from "../ui/button"
import {
    MousePointer2,
    Type,
    Image as ImageIcon,
    Highlighter,
    Eraser,
    Undo2,
    Redo2,
    PanelLeft,
    PanelRight,
    Download
} from "lucide-react"
import { ToolbarContainer } from "../ui/toolbar-container"

export function EditorToolbar() {
    return (
        <div className="flex w-full items-center justify-between">
            <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" title="Toggle Sidebar">
                    <PanelLeft className="h-4 w-4" />
                </Button>
                <div className="h-4 w-px bg-border mx-2" />
                <span className="text-sm font-semibold">Untitled Document.pdf</span>
            </div>

            <ToolbarContainer className="shadow-none border-0 bg-transparent">
                <Button variant="ghost" size="icon" className="bg-accent text-accent-foreground">
                    <MousePointer2 className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon">
                    <Type className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon">
                    <ImageIcon className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon">
                    <Highlighter className="h-4 w-4" />
                </Button>
                <div className="h-4 w-px bg-border mx-1" />
                <Button variant="ghost" size="icon">
                    <Undo2 className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon">
                    <Redo2 className="h-4 w-4" />
                </Button>
            </ToolbarContainer>

            <div className="flex items-center gap-2">
                <Button size="sm" variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Export
                </Button>
                <Button variant="ghost" size="icon" title="Toggle Inspector">
                    <PanelRight className="h-4 w-4" />
                </Button>
            </div>
        </div>
    )
}
