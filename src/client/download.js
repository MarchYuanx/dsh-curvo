function byteSize(bytes) {
  if (bytes < 1024) return bytes + ' B'
  const mb = bytes >= 1048576
  const size = Number((bytes / (mb ? 1048576 : 1024)).toFixed(2))
  return !mb && size === 1024 ? '1 MB' : size + (mb ? ' MB' : ' KB')
}
function exportSpec(result, view) {
  if (!result) return {}
  if (view === 'headers') return { ext: 'txt', label: 'saveHeaders' }
  if (result.truncated) return { blocked: 'partial' }
  if (view === 'pretty') return { ext: 'json', label: 'savePretty' }
  const mime = (/^content-type:[ \t]*([^;\s]+)/im.exec(result.headers)?.[1] || '').toLowerCase()
  if (
    /^(image|audio|video|font)\//.test(mime) ||
    /^application\/(octet-stream|pdf|zip|gzip|x-7z-compressed|wasm)$/.test(mime) ||
    result.raw.includes('\0')
  )
    return { blocked: 'binary' }
  let ext = 'txt'
  if (/[/+]json$/.test(mime) || /^\s*[\[{]/.test(result.raw)) {
    try {
      JSON.parse(result.raw)
      ext = 'json'
    } catch {}
  }
  if (ext !== 'json') {
    if (mime === 'text/html') ext = 'html'
    else if (/[/+]xml$/.test(mime)) ext = 'xml'
    else if (mime === 'text/csv') ext = 'csv'
  }
  return { ext, label: 'saveRaw' }
}
function exportStem(url) {
  let base = 'response'
  try {
    const segments = new URL(url).pathname.split('/').filter(Boolean)
    const last = segments.pop() || ''
    const stem = /^\d+$/.test(last) && segments.length ? segments.pop() + '_' + last : last
    base =
      decodeURIComponent(stem)
        .replace(/\.(json|txt|xml|html|csv)$/i, '')
        .replace(/[^\p{L}\p{N}_-]+/gu, '_')
        .slice(0, 64)
        .replace(/^_+|_+$/g, '') || base
  } catch {}
  return base
}
function exportName(url, view, ext, now = new Date(), base = exportStem(url)) {
  const pad = (n) => String(n).padStart(2, '0')
  const date = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map(pad).join('')
  const time = [now.getHours(), now.getMinutes(), now.getSeconds()].map(pad).join('')
  return `${base}${view === 'headers' ? '_headers' : ''}_${date}_${time}.${ext}`
}
function downloadText(doc, text, filename) {
  const a = doc.createElement('a')
  const blob = new Blob([text], { type: 'application/octet-stream' })
  const url = URL.createObjectURL(blob)
  try {
    a.href = url
    a.download = filename
    a.click()
    return blob.size
  } finally {
    setTimeout(() => URL.revokeObjectURL(url), 30000)
  }
}

export { byteSize, exportSpec, exportName, exportStem, downloadText }
