import { Button } from "../../../../../packages/ui/src/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "../../../../../packages/ui/src/components/ui/card"
import { Input } from "../../../../../packages/ui/src/components/ui/input"
import { ModeToggle } from "../../../../../packages/ui/src/components/ui/mode-toggle"
import { ToolbarContainer } from "../../../../../packages/ui/src/components/ui/toolbar-container"

export default function DesignPreviewPage() {
    return (
        <div className="container mx-auto py-10 space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Design System Validation</h1>
                <ModeToggle />
            </div>

            <div className="grid gap-8 md:grid-cols-2">
                {/* Buttons */}
                <Card>
                    <CardHeader>
                        <CardTitle>Buttons</CardTitle>
                        <CardDescription>
                            Interactive states and variants using semantic tokens.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex flex-wrap gap-4">
                            <Button>Default</Button>
                            <Button variant="secondary">Secondary</Button>
                            <Button variant="destructive">Destructive</Button>
                            <Button variant="outline">Outline</Button>
                            <Button variant="ghost">Ghost</Button>
                            <Button variant="link">Link</Button>
                        </div>
                        <div className="flex flex-wrap gap-4">
                            <Button size="sm">Small</Button>
                            <Button size="lg">Large</Button>
                            <Button size="icon">icon</Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Inputs */}
                <Card>
                    <CardHeader>
                        <CardTitle>Inputs</CardTitle>
                        <CardDescription>
                            Focus rings and border colors.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Input placeholder="Default input..." />
                        <Input placeholder="Disabled input..." disabled />
                        <div className="flex gap-2">
                            <Input placeholder="With button..." />
                            <Button>Send</Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Colors */}
                <Card>
                    <CardHeader>
                        <CardTitle>Semantic Colors</CardTitle>
                        <CardDescription>
                            Mapping variables to theme roles.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="h-10 rounded bg-primary text-primary-foreground flex items-center justify-center text-xs">Primary</div>
                            <div className="h-10 rounded bg-secondary text-secondary-foreground flex items-center justify-center text-xs">Secondary</div>
                            <div className="h-10 rounded bg-destructive text-destructive-foreground flex items-center justify-center text-xs">Destructive</div>
                            <div className="h-10 rounded bg-muted text-muted-foreground flex items-center justify-center text-xs">Muted</div>
                            <div className="h-10 rounded bg-accent text-accent-foreground flex items-center justify-center text-xs">Accent</div>
                            <div className="h-10 rounded bg-popover text-popover-foreground border flex items-center justify-center text-xs">Popover</div>
                            <div className="h-10 rounded bg-card text-card-foreground border flex items-center justify-center text-xs">Card</div>
                        </div>
                    </CardContent>
                </Card>

                {/* Toolbar */}
                <Card>
                    <CardHeader>
                        <CardTitle>Layout Primitives</CardTitle>
                        <CardDescription>
                            Toolbar container with consistent spacing.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ToolbarContainer>
                            <Button variant="ghost" size="icon">B</Button>
                            <Button variant="ghost" size="icon">I</Button>
                            <Button variant="ghost" size="icon">U</Button>
                            <div className="w-px h-6 bg-border mx-1" />
                            <Button variant="ghost" size="sm">Share</Button>
                        </ToolbarContainer>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
