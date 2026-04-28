export function svgDataUri(svg) {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

export function productPlaceholder({ label, tone = 'sand' }) {
  const palettes = {
    sand: ['#F7F3EA', '#EFE7D7', '#0B0B0E'],
    ink: ['#101015', '#1B1B24', '#F7F3EA'],
    mist: ['#F4F4F5', '#E7E5E4', '#0B0B0E'],
  }
  const [a, b, c] = palettes[tone] ?? palettes.sand
  const safeLabel = String(label ?? '').slice(0, 22)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="900" viewBox="0 0 720 900"><defs><linearGradient id="g" x1="0" x2="1" y1="0" y2="1"><stop stop-color="${a}" offset="0"/><stop stop-color="${b}" offset="1"/></linearGradient></defs><rect width="720" height="900" rx="48" fill="url(#g)"/><path d="M120 290c90-120 270-120 360 0 80 105 80 255 0 360-90 120-270 120-360 0-80-105-80-255 0-360Z" fill="rgba(11,11,14,0.08)"/><text x="56" y="820" font-family="ui-sans-serif, system-ui" font-size="44" fill="${c}" opacity="0.9" letter-spacing="2">${safeLabel}</text><text x="56" y="864" font-family="ui-sans-serif, system-ui" font-size="18" fill="${c}" opacity="0.55" letter-spacing="3">VASURAMAN</text></svg>`
  return svgDataUri(svg)
}

