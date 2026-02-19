import * as React from "react"
import { cn } from "../../lib/utils"

interface SidebarShellProps extends React.HTMLAttributes<HTMLDivElement> {
    sidebar: React.ReactNode
}

export function SidebarShell({
    children,
    sidebar,
    className,
    ...props
}: SidebarShellProps) {
    return (
        <div className={cn("flex h-screen w-full overflow-hidden bg-background", className)} {...props}>
            <aside className="hidden w-64 flex-col border-r bg-muted/40 md:flex">
                {sidebar}
            </aside>
            <main className="flex flex-1 flex-col overflow-y-auto">
                {children}
            </main>
        </div>
    )
}
