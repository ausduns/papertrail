export interface VirtualItem {
    index: number
    top: number
    height: number
}

export function getVisiblePages(
    scrollTop: number,
    viewportHeight: number,
    numPages: number,
    pageHeight: number,
    overscan = 1
): VirtualItem[] {
    const startIndex = Math.max(0, Math.floor(scrollTop / pageHeight) - overscan)
    const endIndex = Math.min(
        numPages - 1,
        Math.ceil((scrollTop + viewportHeight) / pageHeight) + overscan
    )

    const items: VirtualItem[] = []
    for (let i = startIndex; i <= endIndex; i++) {
        items.push({
            index: i,
            top: i * pageHeight,
            height: pageHeight,
        })
    }

    return items
}
