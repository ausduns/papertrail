"use client"

import * as React from "react"
import { Minus, Plus } from "lucide-react"
import { Button } from "../ui/button"

import { useEditorStore } from "../../lib/store/editor-store"

export function EditorStatusBar() {
    const { scale, zoomIn, zoomOut } = useEditorStore()

    return (
        <>
            <div className="flex items-center gap-4">
                <span>Page 1 of 5</span>
                <span className="text-muted-foreground">|</span>
                <span>A4 (210 x 297 mm)</span>
            </div>

            <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={zoomOut}>
                    <Minus className="h-3 w-3" />
                </Button>
                <span className="w-12 text-center">{Math.round(scale * 100)}%</span>
                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={zoomIn}>
                    <Plus className="h-3 w-3" />
                </Button>
            </div>
        </>
    )
}
