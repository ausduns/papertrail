"use client"

import * as React from "react"
import { ScrollArea } from "@radix-ui/react-scroll-area"
// We haven't implemented ScrollArea primitive yet. We'll use native div overflow for now.

export function EditorSidebar() {
    return (
        <div className="flex h-full flex-col">
            <div className="flex h-10 items-center border-b px-4 text-xs font-medium uppercase text-muted-foreground">
                Thumbnails
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {/* Mock Thumbnails */}
                {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="group relative aspect-[3/4] w-full cursor-pointer rounded-md border bg-background shadow-sm hover:ring-2 hover:ring-primary">
                        <div className="absolute bottom-2 right-2 text-[10px] text-muted-foreground">{i}</div>
                    </div>
                ))}
            </div>
        </div>
    )
}
