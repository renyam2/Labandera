const VARIANT_WIDTHS = [640, 960, 1280, 1600] as const

export function variantUrl(imageUrl: string, width: number): string {
  if (!imageUrl) return ''
  return `${imageUrl}/${width}`
}

export function variantSrcset(imageUrl: string): string {
  if (!imageUrl) return ''
  return VARIANT_WIDTHS.map((w) => `${variantUrl(imageUrl, w)} ${w}w`).join(', ')
}
