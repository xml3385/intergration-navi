export function getEditorPreviewUrl(id: string): string {
  if (import.meta.env.DEV) {
    return `https://minepilot.cn:30110/2d/preview?id=${id}`
  }
  return `${location.origin}/2d/preview?id=${id}`
}
