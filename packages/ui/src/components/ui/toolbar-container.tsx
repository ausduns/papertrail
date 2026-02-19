import * as React from "react"
import { cn } from "../../lib/utils"

export function ToolbarContainer({
    className,
    ...props
}: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={cn(
                "flex items-center gap-2 rounded-md border bg-background p-2 shadow-sm",
                className
            )}
            {...props}
        />
    )
}
