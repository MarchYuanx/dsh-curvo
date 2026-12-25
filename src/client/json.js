// Keep number literals (including 64-bit IDs) and duplicate keys intact.
function format(raw) {
  if (!/^[\s]*[\[{]/.test(raw)) return null
  try {
    JSON.parse(raw)
  } catch {
    return null
  }
  let depth = 0,
    quoted = false,
    escape = false,
    result = '',
    prev = ''
  const indent = () => '\n' + '  '.repeat(depth)
  for (const c of raw) {
    if (quoted) {
      result += c
      if (!escape && c === '"') quoted = false
      escape = !escape && c === '\\'
      continue
    }
    if (/\s/.test(c)) continue
    if (']}'.includes(c)) {
      depth--
      if (!'[{'.includes(prev)) result += indent()
    } else if (prev && '[{,'.includes(prev)) result += indent()
    if ('[{'.includes(c) && ++depth > 80) return null
    quoted = c === '"'
    result += c === ':' ? ': ' : c
    prev = c
    if (result.length > 4000000) return null
  }
  return result
}
function indexJson(pretty) {
  const lines = pretty.split('\n'),
    stack = [],
    ends = new Map()
  lines.forEach((line, i) => {
    if (/[[{]$/.test(line)) stack.push(i)
    else if (/^\s*[}\]],?$/.test(line)) ends.set(stack.pop(), i)
  })
  return { lines, ends }
}
function visibleRows({ lines, ends }, closed, limit, first = 0) {
  const rows = []
  let i = first
  while (i < lines.length && rows.length < limit) {
    const end = ends.get(i),
      folded = end !== undefined && closed.has(i)
    rows.push({ i, folded, end })
    i = folded ? end + 1 : i + 1
  }
  return { rows, more: i < lines.length }
}
function jsonTokens(line) {
  const parts = line.split(/("(?:[^"\\]|\\.)*"|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?|true|false|null)/g)
  return parts.map((v, i) => {
    if (i % 2 === 0) return [null, v]
    const kind =
      v[0] === '"'
        ? parts[i + 1]?.startsWith(':')
          ? 'key'
          : 'str'
        : v === 'null'
          ? 'null'
          : /^(true|false)$/.test(v)
            ? 'bool'
            : 'num'
    return [kind, v]
  })
}
// Prefix counts keep a million identical matches from allocating a million objects.
function findJson(model, query) {
  if (!query) return null
  const re = new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'giu')
  const counts = new Uint32Array(model.lines.length + 1)
  const checkpoints = new Map()
  for (let i = 0; i < model.lines.length; i++) {
    let n = counts[i]
    while (re.test(model.lines[i])) {
      n++
      if ((n - counts[i]) % 128 === 0) {
        if (!checkpoints.has(i)) checkpoints.set(i, [0])
        checkpoints.get(i).push(re.lastIndex)
      }
    }
    counts[i + 1] = n
  }
  return { counts, re, checkpoints, total: counts[counts.length - 1] }
}
function findLine(search, index) {
  if (!search?.total) return -1
  let lo = 0,
    hi = search.counts.length - 1
  while (lo + 1 < hi) {
    const mid = (lo + hi) >>> 1
    if (search.counts[mid] <= index) lo = mid
    else hi = mid
  }
  return lo
}
function findStep(index, direction, total) {
  return total ? (index + direction + total) % total : 0
}
function findWindow(line, length) {
  return line < 600 ? 0 : Math.min(line - 200, Math.max(0, length - 600))
}
function findRanges(line, search, row, index, budget = 256) {
  if (!search || search.counts[row] === search.counts[row + 1]) return []
  const ranges = []
  const begin = search.counts[row],
    end = search.counts[row + 1]
  const selected = index >= begin && index < end
  if (!selected && budget <= 0) return []
  const size = Math.max(1, Math.min(256, budget))
  const start = selected ? Math.max(begin, Math.min(index - Math.floor(size / 2), end - size)) : begin
  const block = Math.floor((start - begin) / 128)
  let ordinal = begin + block * 128,
    match
  search.re.lastIndex = search.checkpoints.get(row)?.[block] ?? 0
  while (ordinal < start + size && (match = search.re.exec(line))) {
    if (ordinal < start) {
      ordinal++
      continue
    }
    const current = ordinal++ === index,
      last = ranges[ranges.length - 1]
    if (!current && last && !last.current && match.index === last.end) last.end = search.re.lastIndex
    else ranges.push({ start: match.index, end: search.re.lastIndex, current })
  }
  return ranges
}

export {
  format,
  indexJson,
  visibleRows,
  jsonTokens,
  findJson,
  findLine,
  findStep,
  findWindow,
  findRanges,
}
