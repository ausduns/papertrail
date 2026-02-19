import type { Config } from "tailwindcss"
import sharedConfig from "../../packages/config/tailwind.config"

const config: Config = {
    ...sharedConfig,
    content: [
        ...sharedConfig.content,
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
}

export default config
