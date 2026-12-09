// Display timestamps in the browser's local timezone, consistently across views.
export function formatDate(value: string | number | Date | null | undefined): string {
    if (value == null || value === '')
        return '—'
    const date = new Date(value)
    if (!Number.isFinite(date.getTime()))
        return '—'
    const pad = (n: number) => String(n).padStart(2, '0')
    return `${String(date.getFullYear()).padStart(4, '0')}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
}
