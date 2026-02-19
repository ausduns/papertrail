"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { Input } from "../ui/input"

export function EditorInspector() {
    return (
        <div className="flex h-full flex-col">
            <div className="flex h-10 items-center border-b px-4 text-xs font-medium uppercase text-muted-foreground">
                Properties
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
                <div className="space-y-2">
                    <label className="text-xs font-medium">Text Content</label>
                    <Input placeholder="Selected text..." />
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-medium">Font Family</label>
                    <select className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm">
                        <option>Inter</option>
                        <option>Roboto</option>
                        <option>Times New Roman</option>
                    </select>
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-medium">Color</label>
                    <div className="flex gap-2">
                        <div className="h-6 w-6 rounded-full bg-black border cursor-pointer ring-2 ring-offset-1 ring-primary" />
                        <div className="h-6 w-6 rounded-full bg-red-500 border cursor-pointer" />
                        <div className="h-6 w-6 rounded-full bg-blue-500 border cursor-pointer" />
                    </div>
                </div>
            </div>
        </div>
    )
}
