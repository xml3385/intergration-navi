export const getGridStyle = (width: number, height: number, config: any, isEditMode: boolean) => {
  if (!isEditMode || width === 0 || height === 0) return {}
  
  const { colNum, rowNum, margin } = config
  
  // Calculate column width and row height based on container size and margins
  // Formula: (containerSize - (count + 1) * margin) / count
  const colWidth = (width - (colNum + 1) * margin) / colNum
  const rowHeight = (height - (rowNum + 1) * margin) / rowNum
  
  const lineColor = 'rgba(255, 255, 255, 0.3)'
  const halfMargin = margin / 2
  const colCycle = colWidth + margin
  const rowCycle = rowHeight + margin

  return {
    backgroundImage: `linear-gradient(to right, ${lineColor} 1px, transparent 1px), linear-gradient(to bottom, ${lineColor} 1px, transparent 1px)`,
    backgroundSize: `${colCycle}px ${rowCycle}px`,
    backgroundPosition: `${halfMargin}px ${halfMargin}px`,
    backgroundRepeat: 'repeat'
  }
}
