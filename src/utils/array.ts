export function getPageFromArray(array: any[], pageSize: number, page: number) {
  const startIndex = (page - 1) * pageSize
  const endIndex = Math.min(startIndex + pageSize, array.length)
  return array.slice(startIndex, endIndex)
}
