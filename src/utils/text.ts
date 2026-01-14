export function truncateAtWord(text: string, maxLen: number): string {
    if (!text) return "";
    if (text.length <= maxLen) return text.trim();
    const truncated = text.slice(0, maxLen);
    const lastSpace = truncated.lastIndexOf(" ");
    if (lastSpace > maxLen * 0.6) {
        return truncated.slice(0, lastSpace).trim();
    }
    return truncated.trim();
}

export function joinParts(parts: (string | undefined | null)[], separator = ", "): string {
    return parts.filter(p => p && p.length > 0).join(separator);
}

export function lookupKeyword(
    map: Record<string, string>,
    key: string | undefined,
    fallback?: string
): string {
    if (!key) return fallback || "";
    return map[key] || fallback || key.replace(/_/g, " ");
}
