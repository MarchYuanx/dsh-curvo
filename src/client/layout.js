function menuBounds(rect, width, height, wide) {
  const w = Math.min(wide ? 358 : 168, width - 20),
    below = height - rect.bottom - 16,
    above = rect.top - 16
  const up = below < 280 && above > below
  return {
    width: w,
    left: Math.max(10, Math.min(rect.left, width - w - 10)),
    maxHeight: Math.max(48, up ? above : below),
    top: up ? 'auto' : rect.bottom + 6,
    bottom: up ? height - rect.top + 6 : 'auto',
  }
}

export { menuBounds }
