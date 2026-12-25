import { isManaged } from '../shared/curl.js'

// Only rendered value rows participate, including folded objects but not closing braces.
export function fieldRows(model, rows, current) {
  const fields = rows.map(({ i }) => i).filter((i) => !/^\s*[}\]]/.test(model.lines[i]))
  return {
    active: fields.includes(current) ? current : fields[0],
    next(i, delta) {
      return fields[fields.indexOf(i) + delta] ?? i
    },
  }
}

export function headerVisibility(rows, expanded, editing) {
  return rows.map(([key], i) => expanded || i === editing || !isManaged(key))
}
