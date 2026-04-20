export function renderImg2Canvas(
  dom: HTMLCanvasElement,
  imageUrl: string,
  width: number,
  height: number,
): Promise<[number, number]> {
  return new Promise((resolve, reject) => {
    const ctx = dom?.getContext('2d') as CanvasRenderingContext2D
    dom.width = width
    dom.height = height
  })
}

export function calcImagePos(wrapperWidth, wrapperHeight, imgDom) {
  if (!imgDom) return [0, 0, 0]

  let top = 0
  let left = 0
  const { naturalHeight, naturalWidth } = imgDom
  var scale = Math.min(wrapperWidth / naturalWidth, wrapperHeight / naturalHeight)

  left = (wrapperWidth - naturalWidth * scale) / 2
  top = (wrapperHeight - naturalHeight * scale) / 2

  return [top, left, naturalWidth * scale]
}
