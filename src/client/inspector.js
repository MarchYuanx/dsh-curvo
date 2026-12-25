// Work on the full formatted text, never the folded/search window or a JS object.
const member = /^("(?:[^"\\]|\\.)*"): /
export function inspectRow({ lines, ends }, i) {
  const line = lines[i].trimStart()
  if (/^[}\]]/.test(line)) return null
  const key = member.exec(line)?.[1]
  return { key, offset: key ? key.length + 2 : 0, end: ends.get(i) ?? i }
}

function segment(key) {
  if (/^[a-zA-Z_][a-zA-Z_0-9]*$/.test(key)) return '.' + key
  const escaped = JSON.stringify(key).slice(1, -1).replace(/\\"/g, '"').replaceAll("'", "\\'")
  return `['${escaped}']`
}

// Only walk ancestors when a path is requested. Skip entire sibling subtrees.
function pathFor(model, target) {
  let path = '$',
    i = 0
  while (i < target) {
    const array = model.lines[i].endsWith('[')
    let index = 0
    i++
    while ((model.ends.get(i) ?? i) < target) {
      i = (model.ends.get(i) ?? i) + 1
      index++
    }
    path += array ? `[${index}]` : segment(JSON.parse(inspectRow(model, i).key))
  }
  return path
}

export function copyText(model, i, kind = 'value') {
  const node = inspectRow(model, i)
  if (!node) return null
  if (kind === 'path') return pathFor(model, i)
  if (kind === 'key') return node.key ? JSON.parse(node.key) : null
  if (kind === 'pair' && !node.key) return null
  const first = model.lines[i],
    indent = first.length - first.trimStart().length
  let text = first.slice(indent + (kind === 'pair' ? 0 : node.offset))
  for (let j = i + 1; j <= node.end; j++) text += '\n' + model.lines[j].slice(indent)
  if (text.endsWith(',')) text = text.slice(0, -1)
  return kind === 'value' && text.startsWith('"') ? JSON.parse(text) : text
}
