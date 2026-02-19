"use client"

import * as React from "react"

export function EditorCanvas() {
    return (
        <div className="absolute inset-0 overflow-auto bg-muted/40 p-8 flex flex-col items-center gap-8">
            {/* Mock Page 1 */}
            <div className="relative aspect-[1/1.4142] w-[600px] bg-white shadow-lg transition-transform hover:shadow-xl dark:bg-neutral-900">
                <div className="absolute inset-8 space-y-4 opacity-10">
                    <div className="h-8 w-1/3 rounded bg-current" />
                    <div className="h-4 w-full rounded bg-current" />
                    <div className="h-4 w-full rounded bg-current" />
                    <div className="h-4 w-2/3 rounded bg-current" />
                </div>
            </div>

            {/* Mock Page 2 */}
            <div className="relative aspect-[1/1.4142] w-[600px] bg-white shadow-lg transition-transform hover:shadow-xl dark:bg-neutral-900">
                <div className="absolute inset-8 space-y-4 opacity-10">
                    <div className="h-4 w-full rounded bg-current" />
                    <div className="h-4 w-full rounded bg-current" />
                    <div className="h-4 w-2/3 rounded bg-current" />
                </div>
            </div>

            {/* Mock Page 3 */}
            <div className="relative aspect-[1/1.4142] w-[600px] bg-white shadow-lg transition-transform hover:shadow-xl dark:bg-neutral-900">
                <div className="absolute inset-8 flex items-center justify-center opacity-10">
                    <div className="h-32 w-32 rounded-full bg-current" />
                </div>
            </div>
        </div>
    )
}
