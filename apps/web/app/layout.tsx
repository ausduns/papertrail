
import "./globals.css"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { ThemeProvider } from "../../../packages/ui/src/providers/ThemeProvider" // Relative import since no workspace alias

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
    title: "PaperTrail",
    description: "Browser-native PDF editor",
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={inter.className}>
                <ThemeProvider
                    attribute="class"
                    defaultTheme="system"
                    enableSystem
                    disableTransitionOnChange
                >
                    {children}
                </ThemeProvider>
            </body>
        </html>
    )
}
