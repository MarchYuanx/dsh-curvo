// Generated from src/ by npm run build. Do not edit directly.
window.__ModuleLoader__.load({id:"dsh-plugin-curvo",factory(require){
const module={exports:{}};
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.js
var index_exports = {};
__export(index_exports, {
  default: () => index_default
});
module.exports = __toCommonJS(index_exports);
var import_react13 = require("react");

// src/client/Panel.js
var import_react11 = require("react");

// src/client/controls.js
var import_react = require("react");
function Icon({ size = 18, stroke = "var(--dsw-alias-label-primary)" }) {
  return (0, import_react.createElement)(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 36 36",
      fill: "none",
      stroke,
      strokeWidth: size <= 20 ? 2.5 : 2.4,
      strokeLinejoin: "round",
      strokeLinecap: "round",
      "aria-hidden": true
    },
    (0, import_react.createElement)("path", {
      d: "M28 4V11L26.5 9.5a12 12 0 1 0 0 17l2.5-2.5a2.83 2.83 0 0 0-4-4l-2.5 2.5a6.36 6.36 0 1 1 0-9"
    })
  );
}
var glyphs = {
  download: "M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4",
  started: "M5 12l4 4L19 6",
  share: "M19 3H5a2 2 0 0 0-2 2v16l5-4h11a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM9 10h6m-3-3v6",
  reset: "M3 5v6h6M3.5 10a8.5 8.5 0 1 1 1.8 7",
  findJson: "M19 10.5a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM16 16l5 5",
  findPrev: "M6 15l6-6 6 6",
  findNext: "M6 9l6 6 6-6",
  findClose: "M6 6l12 12M18 6 6 18",
  settings: "M10 2h4l.7 2.5 2.1.9L19 4.2l2 3-1.6 2 .6 1.6 2 .5v3.4l-2 .5-.9 1.8 1.2 2.1-2.7 2.1-2.2-1.5-1.2.4L14 22h-4l-.5-2.1-1.8-.7-2 1.2-2.4-2.7 1.1-2-1-1.7L2 13.7v-3.4l2-.5.8-1.9-1.1-2L6.3 4l2 1.1 1.2-.5Z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0",
  clear: "M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7",
  copy: "M10 8h9q2 0 2 2v9q0 2-2 2h-9q-2 0-2-2v-9q0-2 2-2ZM4 16q-1 0-1-2V5q0-2 2-2h9q2 0 2 1",
  wrap: "M3 5h18M3 11h14a4 4 0 0 1 0 8h-6m3-3-3 3 3 3M3 18h3",
  grow: "M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5",
  restore: "M4 9h5V4m6 0v5h5m0 6h-5v5m-6 0v-5H4",
  foldAll: "M7 3l5 5 5-5M4 12h16M7 21l5-5 5 5",
  openAll: "M7 8l5-5 5 5M4 12h16M7 16l5 5 5-5",
  addRow: "M5 12h14M12 5v14",
  remove: "M6 6l12 12M18 6 6 18",
  format: "M4 5h16M9 10h11M9 15h8M4 20h16M3 9l3 3-3 3"
};
var compact = /* @__PURE__ */ new Set([
  "share",
  "download",
  "started",
  "settings",
  "clear",
  "copy",
  "wrap",
  "grow",
  "restore",
  "foldAll",
  "openAll",
  "remove",
  "findJson",
  "findPrev",
  "findNext",
  "findClose"
]);
function action(t, key, onClick, props = {}, label = t(key)) {
  const brand = key === "send" || key === "cancel";
  if (!brand && !glyphs[key]) return (0, import_react.createElement)("button", { type: "button", key, onClick, ...props }, label);
  const only = compact.has(key), name = props["aria-label"] || t(key);
  const icon = brand ? (0, import_react.createElement)(Icon, { size: 20, stroke: "currentColor" }) : (0, import_react.createElement)(
    "svg",
    {
      width: 16,
      height: 16,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.8,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": true
    },
    (0, import_react.createElement)("path", { d: glyphs[key] })
  );
  return (0, import_react.createElement)(
    "button",
    {
      type: "button",
      key,
      onClick,
      ...props,
      title: props.title ? name + " · " + props.title : name,
      "aria-label": name,
      className: [props.className, "apd-action", only ? "apd-icon" : "", "apd-" + key].filter(Boolean).join(" ")
    },
    icon,
    only ? null : name
  );
}

// src/shared/curl.js
var fail = (code) => {
  throw Object.assign(new Error(code), { desk: code });
};
function words(s) {
  const out = [];
  let q = "", w = "", started = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i], next = s[i + 1];
    if (c === "\\" && q !== "'") {
      if (next === void 0) fail("syntax");
      if (next === "\n" || next === "\r" && s[i + 2] === "\n") {
        i += next === "\r" ? 2 : 1;
        continue;
      }
      if (!q || '"\\$`'.includes(next)) {
        w += next;
        i++;
        started = true;
        continue;
      }
    }
    if (q && c === q) {
      q = "";
      continue;
    }
    if (!q && (c === '"' || c === "'")) {
      q = c;
      started = true;
      continue;
    }
    if (!q && /\s/.test(c)) {
      if (started) out.push(w);
      started = false;
      w = "";
      continue;
    }
    if (!q && /[|;<>]/.test(c) || q !== "'" && (c === "`" || c === "$" && /[({_'a-zA-Z]/.test(next || "")))
      fail("syntax");
    w += c;
    started = true;
  }
  if (q) fail("syntax");
  if (started) out.push(w);
  return out;
}
function parse(input) {
  const a = words(input.trim());
  if (a[0] !== "curl") fail("syntax");
  let url, method, follow = false, json = false, head = false;
  const headers = new Headers(), data = [], managed = [], headerRows = [];
  function setHeader(name, value) {
    headers.set(name, value);
    for (let j = headerRows.length - 1; j >= 0; j--) {
      if (headerRows[j][0].toLowerCase() === name) headerRows.splice(j, 1);
    }
    headerRows.push([name, value]);
  }
  for (let i = 1; i < a.length; i++) {
    let k = a[i], inline;
    if (/^--[^=]+=/.test(k)) {
      inline = k.slice(k.indexOf("=") + 1);
      k = k.split("=")[0];
    } else if (/^-[XHdbA]./.test(k)) {
      inline = k.slice(2);
      k = k.slice(0, 2);
    }
    const value = () => inline ?? a[++i] ?? fail("syntax");
    if (k === "-X" || k === "--request") method = value().toUpperCase();
    else if (k === "-H" || k === "--header") {
      const line = value(), n = line.indexOf(":");
      if (n < 1 || /[\r\n]/.test(line)) fail("header");
      const spelling = line.slice(0, n).trim(), key = spelling.toLowerCase();
      headerRows.push([spelling, line.slice(n + 1).trim()]);
      if (isManaged(key)) {
        managed.push([key, line.slice(n + 1).trim()]);
        continue;
      }
      if (["expect", "proxy-authorization"].includes(key)) fail("header");
      try {
        headers.append(key, line.slice(n + 1).trim());
      } catch {
        fail("header");
      }
    } else if (["--data", "--data-raw", "-d", "--data-binary", "--json"].includes(k)) {
      const v = value();
      if (k !== "--data-raw" && v.startsWith("@")) fail("file");
      if (k === "--json") json = true;
      data.push(v);
    } else if (k === "-b" || k === "--cookie") {
      const v = value();
      if (!v.includes("=")) fail("file");
      setHeader("cookie", v);
    } else if (k === "-A" || k === "--user-agent") setHeader("user-agent", value());
    else if (k === "--location" || k === "-L") follow = true;
    else if (k === "--head" || k === "-I") head = true;
    else if (["--compressed", "--silent", "-s", "-sS", "-i", "--include", "--globoff", "-g"].includes(k))
      continue;
    else {
      if (k.startsWith("-") && k !== "--url") fail("flag");
      if (url) fail("single");
      const raw = k === "--url" ? value() : k;
      if (!/^https?:\/\//i.test(raw) || /[\s\\]/.test(raw)) fail("url");
      try {
        url = new URL(raw);
      } catch {
        fail("url");
      }
      if (url.username || url.password) fail("url");
    }
  }
  if (!url) fail("url");
  method ??= head ? "HEAD" : data.length ? "POST" : "GET";
  if (!methods.includes(method) || data.length && ["HEAD", "GET"].includes(method)) fail("method");
  const suppressType = headers.get("content-type") === "";
  if (suppressType) {
    headers.delete("content-type");
    headerRows.find(([k]) => k.toLowerCase() === "content-type").push(false);
  } else if (data.length && !headers.has("content-type"))
    setHeader("content-type", json ? "application/json" : "application/x-www-form-urlencoded");
  if (json && !headers.has("accept")) setHeader("accept", "application/json");
  return {
    url,
    method,
    headers,
    headerRows,
    managed,
    body: data.length ? data.join(json ? "" : "&") : void 0,
    follow,
    suppressType
  };
}
function isManaged(key) {
  return [
    "host",
    "connection",
    "transfer-encoding",
    "content-length",
    "upgrade",
    "keep-alive",
    "proxy-connection",
    "te",
    "trailer"
  ].includes(key.trim().toLowerCase());
}
var methods = ["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS"];

// src/client/request.js
var sensitive = (k) => /authorization|cookie|token|api[-_]?key|secret|password|credential|session|signature|authentication/i.test(
  k
);
var enabled = (row) => row[2] !== false;
var isType = ([k]) => k.trim().toLowerCase() === "content-type";
var types = {
  json: "application/json",
  plain: "text/plain",
  xml: "application/xml",
  html: "text/html",
  formData: "application/x-www-form-urlencoded"
};
function typeOf(headers) {
  const row = headers.find((r) => enabled(r) && isType(r));
  if (!row) return headers.some(isType) ? "noType" : "autoType";
  const mime = row[1].split(";")[0].trim().toLowerCase();
  if (mime.endsWith("+json")) return "json";
  if (mime.endsWith("+xml") || mime === "text/xml") return "xml";
  return Object.keys(types).find((k) => types[k] === mime) || "customType";
}
function typedHeaders(rows, type) {
  const rest = rows.filter((r) => !isType(r));
  if (type === "noType") return [...rest, ["Content-Type", rows.find(isType)?.[1] || "", false]];
  return types[type] ? [...rest, ["Content-Type", types[type]]] : rest;
}
var rawPairs = /* @__PURE__ */ new WeakMap();
function copyPair(source, target) {
  if (rawPairs.has(source)) rawPairs.set(target, rawPairs.get(source));
  return target;
}
function inactiveRows(rows) {
  return rows.flatMap((row, i) => enabled(row) ? [] : [[i, row[0], row[1], rawPairs.get(row)]]);
}
function restoreRows(rows, saved = []) {
  for (const [i, k, v, raw] of saved)
    if (Number.isInteger(i) && typeof k === "string" && typeof v === "string") {
      const row = [k, v, false];
      if (typeof raw === "string" && !/[&#]/.test(raw)) rawPairs.set(row, raw);
      rows.splice(i, 0, row);
    }
}
function decodePair(raw) {
  const entries = new URLSearchParams("x=&" + raw).entries();
  entries.next();
  return entries.next().value || ["", ""];
}
function pairs(url) {
  const base = url.split("#")[0], i = base.indexOf("?");
  if (i < 0 || i === base.length - 1) return [];
  return base.slice(i + 1).split("&").map((raw) => {
    const row = decodePair(raw);
    rawPairs.set(row, raw);
    return row;
  });
}
function withParams(url, params) {
  const hash = url.indexOf("#"), suffix = hash < 0 ? "" : url.slice(hash);
  const parts = [];
  for (const row of params) {
    if (!enabled(row)) continue;
    const [k, v] = row, raw = rawPairs.get(row);
    if (raw === void 0 && !k && !v) continue;
    if (raw !== void 0) {
      const [key, value] = decodePair(raw), eq = raw.indexOf("=");
      if (key === k && value === v) {
        parts.push(raw);
        continue;
      }
      if (!k && !v) continue;
      const name = key === k ? raw.split("=", 1)[0] : encodeURIComponent(k);
      if (eq < 0 && !v) {
        parts.push(name);
        continue;
      }
      parts.push(name + "=" + (value === v ? raw.slice(eq + 1) : encodeURIComponent(v)));
    } else parts.push(encodeURIComponent(k) + "=" + encodeURIComponent(v));
  }
  return url.split(/[?#]/)[0] + (parts.length ? "?" + parts.join("&") : "") + suffix;
}
function decode(text) {
  const blank = { method: "GET", url: "", query: [], headers: [], body: "" };
  if (!text.trim()) return blank;
  try {
    const r = parse(text), url = r.url.href;
    return {
      method: r.method,
      url,
      query: pairs(url),
      headers: r.headerRows,
      body: r.body ?? "",
      explicit: r.body === "",
      follow: r.follow
    };
  } catch (e) {
    return { ...blank, issue: e.desk || "syntax" };
  }
}
var quote = (s) => "'" + s.replaceAll("'", "'\\''") + "'";
function encode(f) {
  const lines = ["curl " + (f.follow ? "-L " : "") + "-X " + f.method + " " + quote(f.url)];
  for (const [k, v] of f.headers.filter(enabled)) if (k || v) lines.push("-H " + quote(k + ": " + v));
  if (typeOf(f.headers) === "noType" && (f.body || f.explicit)) lines.push("-H 'Content-Type:'");
  if (f.body || f.explicit) lines.push("--data-raw " + quote(f.body));
  return lines.join(" \\\n  ");
}
function headerText(rows, masked) {
  return rows.filter((r) => enabled(r) && r[0].trim() && !isManaged(r[0])).map(([k, v]) => `${k.trim()}: ${masked && sensitive(k) ? "••••••" : v}`).join("\n");
}

// src/client/json.js
function format(raw) {
  if (!/^[\s]*[\[{]/.test(raw)) return null;
  try {
    JSON.parse(raw);
  } catch {
    return null;
  }
  let depth = 0, quoted = false, escape = false, result = "", prev = "";
  const indent = () => "\n" + "  ".repeat(depth);
  for (const c of raw) {
    if (quoted) {
      result += c;
      if (!escape && c === '"') quoted = false;
      escape = !escape && c === "\\";
      continue;
    }
    if (/\s/.test(c)) continue;
    if ("]}".includes(c)) {
      depth--;
      if (!"[{".includes(prev)) result += indent();
    } else if (prev && "[{,".includes(prev)) result += indent();
    if ("[{".includes(c) && ++depth > 80) return null;
    quoted = c === '"';
    result += c === ":" ? ": " : c;
    prev = c;
    if (result.length > 4e6) return null;
  }
  return result;
}
function indexJson(pretty) {
  const lines = pretty.split("\n"), stack = [], ends = /* @__PURE__ */ new Map();
  lines.forEach((line, i) => {
    if (/[[{]$/.test(line)) stack.push(i);
    else if (/^\s*[}\]],?$/.test(line)) ends.set(stack.pop(), i);
  });
  return { lines, ends };
}
function visibleRows({ lines, ends }, closed, limit, first = 0) {
  const rows = [];
  let i = first;
  while (i < lines.length && rows.length < limit) {
    const end = ends.get(i), folded = end !== void 0 && closed.has(i);
    rows.push({ i, folded, end });
    i = folded ? end + 1 : i + 1;
  }
  return { rows, more: i < lines.length };
}
function jsonTokens(line) {
  const parts = line.split(/("(?:[^"\\]|\\.)*"|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?|true|false|null)/g);
  return parts.map((v, i) => {
    if (i % 2 === 0) return [null, v];
    const kind = v[0] === '"' ? /^\s*:/.test(parts[i + 1]) ? "key" : "str" : v === "null" ? "null" : /^(true|false)$/.test(v) ? "bool" : "num";
    return [kind, v];
  });
}
function findJson(model, query) {
  if (!query) return null;
  const re = new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "giu");
  const counts = new Uint32Array(model.lines.length + 1);
  const checkpoints = /* @__PURE__ */ new Map();
  for (let i = 0; i < model.lines.length; i++) {
    let n = counts[i];
    while (re.test(model.lines[i])) {
      n++;
      if ((n - counts[i]) % 128 === 0) {
        if (!checkpoints.has(i)) checkpoints.set(i, [0]);
        checkpoints.get(i).push(re.lastIndex);
      }
    }
    counts[i + 1] = n;
  }
  return { counts, re, checkpoints, total: counts[counts.length - 1] };
}
function findLine(search, index) {
  if (!search?.total) return -1;
  let lo = 0, hi = search.counts.length - 1;
  while (lo + 1 < hi) {
    const mid = lo + hi >>> 1;
    if (search.counts[mid] <= index) lo = mid;
    else hi = mid;
  }
  return lo;
}
function findStep(index, direction, total) {
  return total ? (index + direction + total) % total : 0;
}
function findWindow(line, length) {
  return line < 600 ? 0 : Math.min(line - 200, Math.max(0, length - 600));
}
function findRanges(line, search, row, index, budget = 256) {
  if (!search || search.counts[row] === search.counts[row + 1]) return [];
  const ranges = [];
  const begin = search.counts[row], end = search.counts[row + 1];
  const selected = index >= begin && index < end;
  if (!selected && budget <= 0) return [];
  const size = Math.max(1, Math.min(256, budget));
  const start = selected ? Math.max(begin, Math.min(index - Math.floor(size / 2), end - size)) : begin;
  const block = Math.floor((start - begin) / 128);
  let ordinal = begin + block * 128, match;
  search.re.lastIndex = search.checkpoints.get(row)?.[block] ?? 0;
  while (ordinal < start + size && (match = search.re.exec(line))) {
    if (ordinal < start) {
      ordinal++;
      continue;
    }
    const current = ordinal++ === index, last = ranges[ranges.length - 1];
    if (!current && last && !last.current && match.index === last.end) last.end = search.re.lastIndex;
    else ranges.push({ start: match.index, end: search.re.lastIndex, current });
  }
  return ranges;
}

// src/client/download.js
function byteSize(bytes) {
  if (bytes < 1024) return bytes + " B";
  const mb = bytes >= 1048576;
  const size = Number((bytes / (mb ? 1048576 : 1024)).toFixed(2));
  return !mb && size === 1024 ? "1 MB" : size + (mb ? " MB" : " KB");
}
function exportSpec(result, view) {
  if (!result) return {};
  if (view === "headers") return { ext: "txt", label: "saveHeaders" };
  if (result.truncated) return { blocked: "partial" };
  const mime = (/^content-type:[ \t]*([^;\s]+)/im.exec(result.headers)?.[1] || "").toLowerCase();
  if (/^(image|audio|video|font)\//.test(mime) || /^application\/(octet-stream|pdf|zip|gzip|x-7z-compressed|wasm)$/.test(mime) || result.raw.includes("\0"))
    return { blocked: "binary" };
  if (view === "pretty") return { ext: "json", label: "savePretty" };
  let ext = "txt";
  if (/[/+]json$/.test(mime) || /^\s*[\[{]/.test(result.raw)) {
    try {
      JSON.parse(result.raw);
      ext = "json";
    } catch {
    }
  }
  if (ext !== "json") {
    if (mime === "text/html") ext = "html";
    else if (/[/+]xml$/.test(mime)) ext = "xml";
    else if (mime === "text/csv") ext = "csv";
  }
  return { ext, label: "saveRaw" };
}
function exportStem(url) {
  let base = "response";
  try {
    const segments = new URL(url).pathname.split("/").filter(Boolean);
    const last = segments.pop() || "";
    const stem = /^\d+$/.test(last) && segments.length ? segments.pop() + "_" + last : last;
    base = decodeURIComponent(stem).replace(/\.(json|txt|xml|html|csv)$/i, "").replace(/[^\p{L}\p{N}_-]+/gu, "_").slice(0, 64).replace(/^_+|_+$/g, "") || base;
  } catch {
  }
  return base;
}
function exportName(url, view, ext, now = /* @__PURE__ */ new Date(), base = exportStem(url)) {
  const pad = (n) => String(n).padStart(2, "0");
  const date = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map(pad).join("");
  const time = [now.getHours(), now.getMinutes(), now.getSeconds()].map(pad).join("");
  return `${base}${view === "headers" ? "_headers" : ""}_${date}_${time}.${ext}`;
}
function downloadText(doc, text, filename) {
  const a = doc.createElement("a");
  const blob = new Blob([text], { type: "application/octet-stream" });
  const url = URL.createObjectURL(blob);
  try {
    a.href = url;
    a.download = filename;
    a.click();
    return blob.size;
  } finally {
    setTimeout(() => URL.revokeObjectURL(url), 3e4);
  }
}

// src/client/Picker.js
var import_react2 = require("react");

// src/client/layout.js
function menuBounds(rect, width, height, wide) {
  const w = Math.min(wide ? 358 : 168, width - 20), below = height - rect.bottom - 16, above = rect.top - 16;
  const up = below < 280 && above > below;
  return {
    width: w,
    left: Math.max(10, Math.min(rect.left, width - w - 10)),
    maxHeight: Math.max(48, up ? above : below),
    top: up ? "auto" : rect.bottom + 6,
    bottom: up ? height - rect.top + 6 : "auto"
  };
}

// src/client/Picker.js
function BodyFormats({ t, value, disabled, onChange, custom }) {
  const items = ["autoType", "json", "plain", "xml", "html", "formData", "noType"];
  if (value === "customType") items.push(value);
  return (0, import_react2.createElement)(
    "div",
    { className: "formats", role: "radiogroup", "aria-label": t("bodyType") },
    items.map((k) => {
      const label = ["json", "xml", "html"].includes(k) ? k.toUpperCase() : t(k);
      const hint = types[k] || (k === "customType" ? custom : t("bodyHelp"));
      return (0, import_react2.createElement)(
        "label",
        { key: k, title: hint },
        (0, import_react2.createElement)("input", {
          type: "radio",
          name: "curvo-body-format",
          value: k,
          checked: k === value,
          disabled: disabled || k === "customType",
          onChange: () => onChange(k)
        }),
        label
      );
    })
  );
}
function Picker({ t, value, disabled, onChange }) {
  const trigger = (0, import_react2.useRef)(null), menu = (0, import_react2.useRef)(null), wasOpen = (0, import_react2.useRef)(false), [open, setOpen] = (0, import_react2.useState)(false);
  const options = methods;
  const caption = t("methodLabel");
  const arrow = (path, size = 15) => (0, import_react2.createElement)(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 20 20",
      stroke: "currentColor",
      strokeWidth: 1.8,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      fill: "none",
      "aria-hidden": true
    },
    (0, import_react2.createElement)("path", { d: path })
  );
  function close(restore = true) {
    if (menu.current?.matches(":popover-open")) menu.current.hidePopover();
    setOpen(false);
    if (restore) trigger.current?.focus({ preventScroll: true });
  }
  function focusAt(index) {
    const items = menu.current.querySelectorAll("[role=option]:not(:disabled)");
    const item = items[(index + items.length) % items.length];
    item?.focus({ preventScroll: true });
    item?.scrollIntoView({ block: "nearest" });
  }
  function show() {
    if (disabled) return;
    const el = menu.current, win = el.ownerDocument.defaultView;
    const bounds = menuBounds(
      trigger.current.getBoundingClientRect(),
      win.innerWidth,
      win.innerHeight,
      false
    );
    for (const [k, v] of Object.entries(bounds)) el.style[k] = typeof v === "number" ? v + "px" : v;
    el.showPopover();
    setOpen(true);
    focusAt(Math.max(0, options.indexOf(value)));
  }
  (0, import_react2.useEffect)(() => {
    const el = menu.current, win = el.ownerDocument.defaultView;
    function sync() {
      setOpen(el.matches(":popover-open"));
    }
    function dismiss(e) {
      if (el.matches(":popover-open") && !el.contains(e.target)) close(false);
    }
    el.addEventListener("toggle", sync);
    win.addEventListener("resize", dismiss);
    win.addEventListener("scroll", dismiss, true);
    return () => {
      el.removeEventListener("toggle", sync);
      win.removeEventListener("resize", dismiss);
      win.removeEventListener("scroll", dismiss, true);
    };
  }, []);
  (0, import_react2.useEffect)(() => {
    if (disabled && open) close(false);
  }, [disabled, open]);
  function keys(e) {
    const i = options.indexOf(e.target.closest("[role=option]")?.dataset.value);
    if (e.key === "Tab") {
      close();
      return;
    }
    if (["Enter", " "].includes(e.key)) {
      e.stopPropagation();
      return;
    }
    if (e.key === "Escape") close();
    else if (e.key === "ArrowDown" || e.key === "ArrowUp") focusAt(i + (e.key === "ArrowDown" ? 1 : -1));
    else if (e.key === "Home" || e.key === "End") focusAt(e.key === "Home" ? 0 : -1);
    else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      for (let n = 1; n <= options.length; n++) {
        const j = (i + n) % options.length;
        if (options[j].toLowerCase().startsWith(e.key.toLowerCase())) {
          focusAt(j);
          break;
        }
      }
    } else return;
    e.preventDefault();
    e.stopPropagation();
  }
  return (0, import_react2.createElement)(
    "div",
    { className: "picker method-picker" },
    (0, import_react2.createElement)(
      "button",
      {
        type: "button",
        className: "pick",
        ref: trigger,
        disabled,
        "aria-label": caption + ": " + value,
        "aria-haspopup": "listbox",
        "aria-expanded": open,
        title: caption,
        onPointerDown: () => {
          wasOpen.current = menu.current.matches(":popover-open");
        },
        onClick: (e) => {
          if (e.detail > 0 && wasOpen.current || menu.current.matches(":popover-open")) close();
          else show();
          wasOpen.current = false;
        },
        onKeyDown: (e) => {
          if (["ArrowDown", "ArrowUp"].includes(e.key)) {
            e.preventDefault();
            show();
          } else if (e.key === "Enter") e.stopPropagation();
        }
      },
      (0, import_react2.createElement)("span", { "data-verb": value }, value),
      arrow("M5 8l5 5 5-5")
    ),
    (0, import_react2.createElement)(
      "div",
      {
        popover: "auto",
        ref: menu,
        role: "listbox",
        "aria-label": caption,
        className: "picker-list",
        onKeyDown: keys
      },
      options.map(
        (k) => (0, import_react2.createElement)(
          "button",
          {
            key: k,
            "data-value": k,
            role: "option",
            tabIndex: -1,
            type: "button",
            "aria-selected": k === value,
            onClick: () => {
              close();
              if (k !== value && !disabled) onChange(k);
            }
          },
          (0, import_react2.createElement)("span", { "data-verb": k }, k),
          k === value && arrow("M4 10l4 4 8-8", 16)
        )
      )
    )
  );
}

// src/client/Split.js
var import_react3 = require("react");
var clampSplit = (n) => Math.min(72, Math.max(18, n));
function Split({ t, full, children, shared }) {
  const [part, updatePart] = (0, import_react3.useState)(() => clampSplit(shared?.part ?? 40)), drag = (0, import_react3.useRef)(null);
  function setPart(next) {
    if (shared) shared.part = next;
    updatePart(next);
    if (!drag.current) shared?.savePart();
  }
  const handle = (0, import_react3.createElement)("div", {
    role: "separator",
    tabIndex: 0,
    className: "grip",
    title: t("resize"),
    "aria-label": t("resize"),
    "aria-orientation": "horizontal",
    "aria-valuemin": 18,
    "aria-valuemax": 72,
    "aria-valuenow": Math.round(part),
    onPointerDown: (e) => {
      if (e.button !== 0) return;
      const el = e.currentTarget;
      el.setPointerCapture(e.pointerId);
      drag.current = {
        id: e.pointerId,
        y: e.clientY,
        start: el.previousElementSibling.offsetHeight,
        total: el.parentElement.clientHeight - el.offsetHeight
      };
    },
    onPointerMove: (e) => {
      const d = drag.current;
      if (d?.id === e.pointerId && d.total > 0)
        setPart(clampSplit(100 * (d.start + e.clientY - d.y) / d.total));
    },
    onLostPointerCapture: (e) => {
      if (drag.current?.id !== e.pointerId) return;
      drag.current = null;
      shared?.savePart();
    },
    onDoubleClick: () => setPart(40),
    onKeyDown: (e) => {
      if (["ArrowUp", "ArrowDown", "Home"].includes(e.key)) {
        e.preventDefault();
        setPart(e.key === "Home" ? 40 : clampSplit(part + (e.key === "ArrowUp" ? -4 : 4)));
      }
    }
  });
  return (0, import_react3.createElement)(
    "div",
    {
      className: "panes" + (full ? " full" : ""),
      style: {
        gridTemplateRows: full ? "0 0 1fr" : `minmax(116px,${part}fr) 16px minmax(165px,${100 - part}fr)`
      }
    },
    children[0],
    handle,
    children[1]
  );
}

// src/client/Settings.js
var import_react4 = require("react");

// src/shared/timeout.js
var DEFAULT_TIMEOUT = 30;
var MAX_TIMEOUT = 300;
function validTimeout(seconds) {
  return Number.isInteger(seconds) && seconds >= 1 && seconds <= MAX_TIMEOUT;
}
function timeoutSeconds(value) {
  const seconds = typeof value === "string" ? Number(value) : value;
  return validTimeout(seconds) ? seconds : DEFAULT_TIMEOUT;
}

// src/client/main.css
var main_default = ".apd .response-panel {\n  position: relative;\n}\n.apd .curvo-toast {\n  position: absolute;\n  right: 14px;\n  bottom: 14px;\n  z-index: 3;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: max-content;\n  max-width: min(380px, calc(100% - 28px));\n  padding: 10px 15px 10px 11px;\n  border-radius: 12px;\n  border: 1px solid var(--line);\n  background: var(--dsw-alias-bg-overlay);\n  box-shadow:\n    0 2px 5px color-mix(in srgb, var(--ink) 5%, transparent),\n    0 8px 24px color-mix(in srgb, var(--ink) 10%, transparent);\n  pointer-events: none;\n}\n.apd .curvo-toast svg {\n  flex: none;\n  box-sizing: content-box;\n  padding: 5px;\n  border-radius: 50%;\n  background: color-mix(in srgb, currentColor 12%, transparent);\n}\n.apd .curvo-toast div {\n  min-width: 0;\n  color: var(--ink);\n  font-size: 13px;\n  font-weight: 500;\n  line-height: 1.45;\n  overflow-wrap: anywhere;\n}\n.apd .curvo-toast small {\n  display: block;\n  overflow: hidden;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  margin-top: 3px;\n  font-weight: 400;\n  font-variant-numeric: tabular-nums;\n}\n@keyframes curvo-notice {\n  from {\n    opacity: 0;\n    transform: translateY(5px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@media (prefers-reduced-motion: no-preference) {\n  .apd .curvo-toast {\n    animation: curvo-notice 150ms ease-out;\n  }\n}\n.apd .json-viewport {\n  position: relative;\n  display: flex;\n  flex: 1;\n  min-height: 0;\n  min-width: 0;\n}\n.apd .json-find {\n  position: absolute;\n  top: 10px;\n  right: 12px;\n  z-index: 2;\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) 94px repeat(3, 30px);\n  align-items: center;\n  gap: 2px;\n  width: 408px;\n  max-width: calc(100% - 24px);\n  padding: 6px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 10px;\n  background: var(--dsw-alias-bg-overlay);\n  --lift: 0 4px 16px color-mix(in srgb, var(--ink) 10%, transparent);\n  box-shadow: var(--lift);\n  transition:\n    border-color var(--ease),\n    box-shadow var(--ease);\n}\n.apd .json-find:focus-within {\n  border-color: var(--focus);\n  box-shadow:\n    0 0 0 3px var(--halo),\n    var(--lift);\n}\n.apd .json-find {\n  background: var(--dsw-alias-bg-layer-2);\n}\n.apd .json-find input {\n  width: 100%;\n  min-width: 0;\n  height: 30px;\n  padding: 5px 10px;\n  font: 13px/1.5 var(--mono);\n  background: var(--dsw-alias-bg-base);\n  border: 0;\n  border-radius: 6px;\n}\n.apd[data-scheme='light'] .json-find input {\n  background: white;\n}\n.apd .json-find input:focus {\n  outline: none;\n  box-shadow: none;\n}\n.apd .json-find small {\n  font: 11px var(--mono);\n  text-align: center;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  border-right: 1px solid var(--line);\n  line-height: 20px;\n}\n.apd .tree mark {\n  color: inherit;\n  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 32%, transparent);\n  border-radius: 2px;\n}\n.apd .tree mark.current {\n  color: var(--dsw-alias-bg-base);\n  background: var(--blue);\n  outline: 1px solid var(--blue);\n}\n@container (max-width:390px) {\n  .apd .json-find {\n    grid-template-columns: minmax(0, 1fr) 70px repeat(3, 26px);\n    right: 5px;\n    max-width: calc(100% - 10px);\n  }\n  .apd .json-find button.apd-icon {\n    width: 26px;\n  }\n}\n.apd {\n  --line: var(--dsw-alias-border-l1);\n  --soft: var(--dsw-alias-bg-layer-1);\n  --ink: var(--dsw-alias-label-primary);\n  --dim: var(--dsw-alias-label-secondary);\n  --blue: var(--dsw-alias-brand-primary);\n  --mono: ui-monospace, Menlo, monospace;\n  color: var(--ink);\n  background: var(--dsw-alias-bg-base);\n  height: 100%;\n  width: 100%;\n  min-width: 0;\n  overflow: auto;\n  container-type: inline-size;\n  font: 13px/1.55 system-ui;\n}\n.apd * {\n  box-sizing: border-box;\n}\n.apd article {\n  height: 100%;\n  min-height: 610px;\n  max-width: 1550px;\n  margin: auto;\n  padding: 18px clamp(12px, 2.8cqw, 36px);\n  display: grid;\n  grid-template-rows: auto auto minmax(200px, 4fr) minmax(230px, 5fr) auto;\n  gap: 12px;\n}\n.apd header,\n.apd .bar,\n.apd nav,\n.apd footer,\n.apd .line {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n}\n.apd .space {\n  flex: 1;\n}\n.apd header,\n.apd footer,\n.apd .line {\n  flex-wrap: wrap;\n}\n/* Keep the workspace grid stable as the active request and save status change. */\n.apd article > header,\n.apd article > footer {\n  flex-wrap: nowrap;\n  white-space: nowrap;\n}\n.apd article > header {\n  height: 30px;\n}\n.apd article > header .sample-button {\n  height: 30px;\n  padding-block: 0;\n}\n.apd article > header small {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.apd article > footer {\n  height: 28px;\n  overflow-x: auto;\n  scrollbar-width: thin;\n}\n.apd article > footer .tab-notice {\n  flex: none;\n  flex-wrap: nowrap;\n}\n.apd h1 {\n  font-size: 17px;\n  letter-spacing: -0.3px;\n  margin: 0;\n}\n.apd small,\n.apd footer {\n  color: var(--dim);\n}\n.apd small,\n.apd footer,\n.apd header .sample-button {\n  font-size: 12px;\n}\n.apd .good {\n  color: var(--dsw-alias-state-success-primary);\n}\n.apd .warn {\n  color: var(--dsw-alias-state-warn-primary);\n}\n.apd .bad {\n  color: var(--dsw-alias-state-error-primary);\n}\n.apd :is(input, button, textarea, select) {\n  font: inherit;\n  color: inherit;\n  background: transparent;\n  border: 0;\n  min-width: 0;\n}\n.apd button,\n.apd select {\n  cursor: pointer;\n  padding: 6px 10px;\n  white-space: nowrap;\n  border-radius: 6px;\n  flex: none;\n}\n.apd button:not(.switch):hover:not(:disabled),\n.apd button[aria-pressed='true'] {\n  background: var(--dsw-alias-bg-layer-2);\n  color: var(--blue);\n}\n.apd :disabled {\n  opacity: 0.5;\n  cursor: default;\n}\n.apd :focus-visible {\n  outline: 2px solid var(--blue);\n  outline-offset: -2px;\n}\n.apd .bar {\n  gap: 0;\n  height: 40px;\n}\n.apd .address {\n  display: flex;\n  align-items: stretch;\n  flex: 1;\n  min-width: 0;\n  height: 100%;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 8px;\n  background: var(--soft);\n}\n.apd .address:focus-within {\n  border-color: var(--blue);\n}\n.apd select {\n  font-weight: 700;\n  border-right: 1px solid var(--line);\n  border-radius: 0;\n  width: 105px;\n}\n.apd option {\n  color: var(--ink);\n  background: var(--soft);\n}\n.apd .address input {\n  flex: 1;\n  padding: 0 13px;\n  font: 13px var(--mono);\n}\n.apd button.primary,\n.apd button.primary:hover:not(:disabled) {\n  margin-left: 10px;\n  height: 100%;\n  padding: 0 26px;\n  font-weight: 650;\n  border-radius: 8px;\n  color: var(--dsw-alias-bg-base);\n  background: var(--blue);\n}\n.apd section {\n  display: flex;\n  flex-direction: column;\n  min-height: 0;\n  min-width: 0;\n  border: 1px solid var(--line);\n  border-radius: 10px;\n  overflow: hidden;\n}\n.apd nav,\n.apd .line {\n  flex: none;\n  overflow: auto;\n  padding: 0 10px;\n  border-bottom: 1px solid var(--line);\n  min-height: 43px;\n  gap: 4px;\n}\n.apd nav button {\n  padding: 10px 11px;\n  border-radius: 0;\n  color: var(--dim);\n}\n.apd nav button[aria-pressed='true'] {\n  background: transparent;\n  color: var(--ink);\n  box-shadow: inset 0 -2px var(--blue);\n  font-weight: 600;\n}\n.apd .line {\n  padding: 6px 14px;\n  gap: 12px;\n  background: var(--soft);\n  font-variant-numeric: tabular-nums;\n}\n.apd .pill {\n  background: color-mix(in srgb, currentColor 10%, transparent);\n  font-size: 12px;\n  border-radius: 5px;\n  padding: 3px 8px;\n}\n.apd .scroll,\n.apd pre,\n.apd textarea {\n  flex: 1;\n  overflow: auto;\n  width: 100%;\n  min-height: 0;\n  user-select: text;\n}\n.apd pre,\n.apd textarea {\n  font: 13px/1.7 var(--mono);\n  padding: 14px 17px;\n  margin: 0;\n  resize: none;\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n}\n.apd .empty {\n  margin: auto;\n  text-align: center;\n  padding: 18px;\n  color: var(--dim);\n}\n.apd .empty b {\n  display: block;\n  font: 600 24px var(--mono);\n  margin-bottom: 10px;\n  color: var(--blue);\n}\n.apd .alert {\n  padding: 6px 14px;\n  overflow-wrap: anywhere;\n}\n.apd .response-panel > .line {\n  flex-wrap: nowrap;\n}\n.apd .response-panel > .line > :not(.previous-note, .space) {\n  flex-shrink: 0;\n  white-space: nowrap;\n}\n.apd .response-panel .previous-note {\n  flex: 0 1 auto;\n  min-width: 0;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.apd .response-stage,\n.apd .response-content {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  min-height: 0;\n  flex: 1;\n}\n.apd .response-mask {\n  position: absolute;\n  inset: 0;\n  z-index: 3;\n  cursor: wait;\n  background: color-mix(in srgb, var(--dim) 14%, transparent);\n}\n.apd .response-progress {\n  position: absolute;\n  inset: 0 0 auto;\n  height: 2px;\n  overflow: hidden;\n  background: color-mix(in srgb, var(--blue) 10%, transparent);\n}\n.apd .response-progress::before {\n  content: '';\n  display: block;\n  width: 48%;\n  height: 100%;\n  background: linear-gradient(90deg, transparent, var(--blue) 60%, transparent);\n  animation: curvo-request-flow 1.35s ease-in-out infinite;\n}\n@keyframes curvo-request-flow {\n  from {\n    transform: translateX(-100%);\n  }\n  to {\n    transform: translateX(210%);\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .apd .response-progress::before {\n    animation: none;\n    width: 100%;\n  }\n}\n.apd table {\n  width: 100%;\n  table-layout: fixed;\n  border-collapse: separate;\n  border-spacing: 0;\n  text-align: left;\n}\n.apd td,\n.apd th {\n  padding: 0;\n  border-bottom: 1px solid var(--line);\n  border-right: 1px solid var(--line);\n}\n.apd thead {\n  position: sticky;\n  top: 0;\n  z-index: 1;\n  background: var(--dsw-alias-bg-base);\n}\n/* Keep transformed checkmarks and focused inputs below the sticky select-all cell. */\n.apd tbody {\n  isolation: isolate;\n}\n.apd th {\n  font-weight: 500;\n  color: var(--dim);\n  padding: 7px 12px;\n  background: var(--soft);\n  font-size: 12px;\n}\n.apd th:first-child {\n  width: 32%;\n}\n.apd :is(th, td):last-child {\n  width: 42px;\n  text-align: center;\n  border-right: 0;\n}\n.apd td input {\n  width: 100%;\n  padding: 9px 12px;\n  font: 13px/1.5 var(--mono);\n}\n.apd .add {\n  color: var(--blue);\n  margin: 5px;\n}\n.apd .hint {\n  color: var(--dim);\n  padding: 6px 14px;\n  font-size: 12px;\n}\n@container (max-width:620px) {\n  .apd article {\n    min-height: 760px;\n  }\n  .apd .bar select {\n    width: 86px;\n  }\n  .apd button.primary {\n    padding: 0 14px;\n  }\n  .apd nav {\n    padding: 0 4px;\n  }\n  .apd nav button {\n    padding-inline: 8px;\n  }\n  .apd .hint {\n    display: none;\n  }\n}\n.apd article {\n  grid-template-columns: minmax(0, 1fr);\n  grid-template-rows: auto auto auto minmax(310px, 1fr) auto;\n  gap: 10px;\n  min-height: 564px;\n}\n.apd .tab-notice {\n  display: inline-flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 6px;\n  color: var(--ink);\n}\n.apd .tab-notice button {\n  color: var(--blue);\n  padding: 3px 7px;\n  background: var(--soft);\n}\n.apd .panes {\n  display: grid;\n  min-height: 0;\n  grid-template-columns: minmax(0, 1fr);\n}\n.apd textarea.curl-editor,\n.apd .response-panel pre {\n  color: color-mix(in srgb, var(--ink) 52%, var(--dim));\n  font-weight: 350;\n  -webkit-font-smoothing: antialiased;\n}\n.apd .grip {\n  touch-action: none;\n  cursor: row-resize;\n  user-select: none;\n  display: grid;\n  place-items: center;\n}\n.apd .grip:before {\n  content: '';\n  height: 4px;\n  width: 58px;\n  border-radius: 4px;\n  background: var(--dsw-alias-border-l2);\n  transition: width 0.15s;\n}\n.apd .grip:is(:hover, :focus-visible, :active):before {\n  background: var(--blue);\n  width: 92px;\n}\n.apd .full > :not(:last-child) {\n  visibility: hidden;\n  overflow: hidden;\n}\n.apd .panes > section:last-child {\n  border-color: var(--dsw-alias-border-l2);\n}\n.apd .line button {\n  font-size: 12px;\n  padding: 4px 8px;\n}\n.apd .line {\n  gap: 8px;\n}\n.apd tr.managed {\n  color: var(--dim);\n  background: var(--soft);\n}\n.apd nav button.managed-toggle {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 12px;\n  padding: 6px 8px;\n  border-radius: 6px;\n}\n.apd .listing {\n  padding: 8px 0 18px;\n  font: 13px/22px var(--mono);\n}\n.apd .jrow {\n  display: grid;\n  grid-template-columns: 6ch 22px minmax(0, 1fr) 24px;\n  align-items: start;\n  padding-right: 6px;\n}\n.apd .jrow:is(:hover, :has(:focus-visible), .inspecting) {\n  background: color-mix(in srgb, var(--ink) 5%, transparent);\n}\n.apd .jrow .node-copy {\n  position: sticky;\n  right: 6px;\n  display: grid;\n  place-items: center;\n  width: 22px;\n  height: 22px;\n  padding: 0;\n  color: var(--dim);\n  opacity: 0;\n  pointer-events: none;\n  user-select: none;\n  transition:\n    opacity 120ms ease,\n    color 120ms ease;\n}\n.apd .jrow:is(:hover, :has(:focus-visible), .inspecting) .node-copy,\n.apd .jrow .node-copy.copied {\n  opacity: 1;\n  pointer-events: auto;\n}\n.apd .nowrap .node-copy {\n  background: var(--dsw-alias-bg-overlay);\n}\n.apd .jrow .node-copy:hover:not(:disabled) {\n  color: var(--blue);\n  background: var(--dsw-alias-bg-layer-2);\n}\n.apd .jrow button.node-copy.copied {\n  color: var(--dsw-alias-state-success-primary);\n}\n@media (hover: none) {\n  .apd .jrow .node-copy {\n    opacity: 1;\n    pointer-events: auto;\n  }\n}\n.apd .ln {\n  user-select: none;\n  text-align: right;\n  color: var(--dim);\n  font-size: 11px;\n  border-right: 1px solid var(--line);\n  padding-right: 8px;\n}\n.apd .code {\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n}\n.apd .nowrap .listing {\n  width: max-content;\n  min-width: 100%;\n}\n.apd .nowrap .code {\n  white-space: pre;\n}\n.apd .arrow,\n.apd .ellipsis {\n  padding: 0;\n  height: 22px;\n  color: var(--dim);\n  user-select: none;\n}\n.apd .ellipsis {\n  padding: 0 6px;\n  margin: 0 5px;\n  background: var(--dsw-alias-bg-layer-2);\n  color: var(--blue);\n  font-size: 11px;\n}\n.apd .tree {\n  --json-key: #a41515;\n  --json-str: #0651a6;\n  --json-num: #098658;\n  --json-literal: #0000ff;\n  --json-punct: #4a4a4a;\n}\n.apd[data-scheme='light'] .tree {\n  background: #ffffff;\n}\n.apd[data-scheme='light'] .tree .ln {\n  color: #247993;\n}\n.apd[data-scheme='dark'] .tree {\n  --json-key: #ffaaa2;\n  --json-str: #9cdcfe;\n  --json-num: #89dbab;\n  --json-literal: #80afff;\n  --json-punct: #c5cbd3;\n}\n.apd .tree .code {\n  color: var(--json-punct);\n}\n.apd .tok-key {\n  color: var(--json-key);\n}\n.apd .tok-str {\n  color: var(--json-str);\n}\n.apd .tok-num {\n  color: var(--json-num);\n}\n.apd .tok-bool,\n.apd .tok-null {\n  color: var(--json-literal);\n}\n@container (max-width:620px) {\n  .apd article {\n    min-height: 635px;\n  }\n  .apd .line {\n    gap: 5px;\n    padding: 5px 8px;\n  }\n}\n.apd button.apd-action {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  vertical-align: middle;\n}\n.apd .apd-action svg {\n  pointer-events: none;\n  flex: none;\n}\n.apd button.apd-icon {\n  height: 30px;\n  width: 30px;\n  padding: 0;\n  border-radius: 7px;\n  color: var(--dim);\n  box-shadow: none;\n}\n.apd nav .apd-icon {\n  align-self: center;\n}\n.apd button.apd-icon[aria-pressed='true'] {\n  color: var(--blue);\n  background: color-mix(in srgb, var(--blue) 11%, transparent);\n  box-shadow: none;\n}\n.apd button:is(.apd-clear, .apd-remove):hover:not(:disabled) {\n  color: var(--dsw-alias-state-error-primary);\n  background: color-mix(in srgb, currentColor 9%, transparent);\n}\n.apd {\n  --focus: var(--blue);\n  --tint: color-mix(in srgb, var(--blue) 7%, transparent);\n  --halo: color-mix(in srgb, var(--focus) 15%, transparent);\n  --ease: 150ms ease;\n}\n.apd :is(.address, section, tr, input, button, select, textarea) {\n  transition:\n    border-color var(--ease),\n    background-color var(--ease),\n    box-shadow var(--ease),\n    transform 90ms ease;\n}\n.apd section {\n  border-radius: 12px;\n}\n.apd .pill {\n  border-radius: 6px;\n}\n.apd :is(header, footer, .line, .treebar) button,\n.apd button.apd-icon,\n.apd button.add {\n  border-radius: 8px;\n}\n.apd .address,\n.apd button.primary,\n.apd button.primary:hover:not(:disabled) {\n  border-radius: 10px;\n}\n.apd .address {\n  overflow: hidden;\n  border-color: var(--line);\n}\n.apd .address:hover:not(:focus-within) {\n  border-color: var(--dsw-alias-border-l2);\n}\n.apd .address:focus-within {\n  background: var(--dsw-alias-bg-base);\n  border-color: var(--focus);\n  box-shadow: 0 0 0 3px var(--halo);\n}\n.apd .address select:focus-visible {\n  background: var(--tint);\n  box-shadow: inset -2px 0 var(--focus);\n}\n.apd :is(input, textarea) {\n  caret-color: var(--blue);\n}\n.apd ::selection {\n  background: color-mix(in srgb, var(--blue) 24%, transparent);\n  color: var(--ink);\n}\n.apd .address :is(input, select):focus,\n.apd td input:focus,\n.apd section textarea:focus {\n  outline: none;\n}\n.apd .address input:focus,\n.apd section textarea:focus {\n  box-shadow: none;\n}\n.apd .body-editor {\n  position: relative;\n  flex: 1;\n  min-height: 0;\n}\n.apd .body-editor :is(textarea, pre.code) {\n  position: absolute;\n  inset: 0;\n  box-sizing: border-box;\n  height: 100%;\n  border: 0;\n  font-variant-ligatures: none;\n  white-space: pre-wrap;\n  overflow-wrap: break-word;\n  tab-size: 4;\n}\n.apd .body-editor pre.code {\n  pointer-events: none;\n  user-select: none;\n  overflow: hidden;\n}\n@media (forced-colors: none) {\n  .apd .body-editor.painted textarea {\n    background: transparent;\n    color: transparent;\n    caret-color: var(--ink);\n  }\n  .apd .body-editor.painted textarea::selection {\n    color: transparent;\n  }\n}\n@media (forced-colors: active) {\n  .apd .body-editor pre {\n    display: none;\n  }\n}\n.apd .panes section:has(> textarea:focus, > .body-editor textarea:focus) {\n  border-color: color-mix(in srgb, var(--focus) 75%, var(--line));\n  box-shadow: 0 0 0 2px var(--halo);\n}\n.apd tr:not(.managed):hover:not(:focus-within) {\n  background: var(--soft);\n}\n.apd tbody tr:focus-within {\n  background: var(--tint);\n}\n.apd .address:has([aria-invalid='true']),\n.apd .panes section:has(> textarea[aria-invalid='true']) {\n  --focus: var(--dsw-alias-state-error-primary);\n  --halo: color-mix(in srgb, var(--focus) 13%, transparent);\n  border-color: var(--focus);\n}\n.apd td input {\n  border-radius: 6px;\n  margin: 3px;\n  width: calc(100% - 6px);\n  padding: 6px 9px;\n}\n.apd td input:focus {\n  background: var(--dsw-alias-bg-base);\n  box-shadow:\n    inset 0 0 0 1px var(--focus),\n    0 0 0 2px var(--halo);\n}\n.apd button.apd-icon:not(.apd-remove):hover:not(:disabled) {\n  background: var(--tint);\n  color: var(--blue);\n}\n.apd button.apd-action:active:not(:disabled) {\n  transform: scale(0.97);\n}\n.apd button.primary:focus-visible {\n  outline-color: var(--dsw-alias-bg-base);\n  outline-offset: -4px;\n}\n.apd .grip:before {\n  transition:\n    width var(--ease),\n    background-color var(--ease);\n}\n.apd header .slogan {\n  font-size: 12px;\n  font-weight: 400;\n  letter-spacing: 0.025em;\n  color: var(--dim);\n  white-space: nowrap;\n}\n.apd .slogan::before {\n  content: '—';\n  margin-right: 8px;\n  color: var(--dim);\n}\n@container (max-width:580px) {\n  .apd header .slogan {\n    display: none;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .apd {\n    --ease: 0s;\n  }\n  .apd button,\n  .apd .grip:before {\n    transition: none;\n  }\n  .apd button.apd-action:active:not(:disabled) {\n    transform: none;\n  }\n}\n.apd table th:first-child,\n.apd table td:first-child {\n  width: 38px;\n  padding: 0;\n  text-align: center;\n}\n.apd table th:nth-child(2) {\n  width: 31%;\n}\n@keyframes curvo-spin {\n  to {\n    transform: rotate(1turn);\n  }\n}\n.apd .primary.apd-cancel svg {\n  animation: curvo-spin 1s linear infinite;\n  transform-origin: center;\n  transform-box: view-box;\n}\n@media (prefers-reduced-motion: reduce) {\n  .apd .primary.apd-cancel svg {\n    animation: none;\n  }\n}\n.apd table input[type='checkbox'] {\n  appearance: none;\n  display: inline-grid;\n  place-content: center;\n  width: 15px;\n  height: 15px;\n  margin: 0;\n  padding: 0;\n  vertical-align: middle;\n  cursor: pointer;\n  border-radius: 4px;\n  border: 1px solid color-mix(in srgb, var(--dim) 48%, transparent);\n  background: transparent;\n  color: var(--ink);\n  box-shadow: none;\n}\n.apd table input[type='checkbox']:is(:checked, :indeterminate) {\n  background: color-mix(in srgb, var(--ink) 14%, var(--dsw-alias-bg-base));\n  border-color: transparent;\n}\n.apd table input[type='checkbox']:checked:after {\n  content: '';\n  width: 4px;\n  height: 8px;\n  border: solid currentColor;\n  border-width: 0 1.6px 1.6px 0;\n  transform: translateY(-1px) rotate(45deg);\n}\n.apd table input[type='checkbox']:indeterminate:after {\n  content: '';\n  width: 8px;\n  height: 2px;\n  background: currentColor;\n  border-radius: 1px;\n}\n.apd table input[type='checkbox']:hover:not(:disabled) {\n  border-color: var(--dim);\n}\n.apd table input[type='checkbox']:focus-visible {\n  outline: 2px solid var(--focus);\n  outline-offset: 2px;\n}\n.apd table input[type='checkbox']:disabled {\n  cursor: default;\n}\n@media (forced-colors: active) {\n  .apd table input[type='checkbox'] {\n    appearance: auto;\n  }\n  .apd table input[type='checkbox']:after {\n    display: none;\n  }\n}\n.apd table tr.off td:not(:first-child):not(:last-child) {\n  color: var(--dim);\n  opacity: 0.7;\n}\n.apd table tr.off input:not([type='checkbox']) {\n  text-decoration: line-through;\n}\n.apd .picker {\n  flex: none;\n}\n.apd .method-picker {\n  width: 110px;\n  border-right: 1px solid var(--line);\n}\n.apd .picker button.pick,\n.apd .picker-list button {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  justify-content: space-between;\n  width: 100%;\n  color: var(--ink);\n  text-align: left;\n}\n.apd .method-picker .pick {\n  height: 100%;\n  border-radius: 9px 0 0 9px;\n  padding: 0 13px;\n}\n.apd :is(.picker, .rt-menu, .prefs-confirm) {\n  --paper: var(--dsw-alias-bg-overlay);\n  --chosen: color-mix(in srgb, var(--ink) 7%, var(--paper));\n}\n.apd[data-scheme='light'] :is(.picker, .rt-menu, .prefs-confirm) {\n  --paper: white;\n}\n.apd .picker .pick,\n.apd .picker .picker-list {\n  background: var(--paper);\n}\n.apd .picker button.pick:is(:hover, [aria-expanded='true']):not(:disabled) {\n  background: var(--chosen);\n}\n.apd .formats {\n  display: flex;\n  align-items: center;\n  flex: 1;\n  min-width: 0;\n  gap: 15px;\n  overflow-x: auto;\n  scrollbar-width: thin;\n  padding: 3px 1px;\n}\n.apd .formats label {\n  display: inline-flex;\n  gap: 6px;\n  align-items: center;\n  cursor: pointer;\n  white-space: nowrap;\n  color: var(--dim);\n  font-size: 12px;\n}\n.apd .formats label:has(:checked),\n.apd .formats label:hover {\n  color: var(--ink);\n}\n.apd .formats input[type='radio'] {\n  appearance: auto;\n  accent-color: var(--blue);\n  margin: 0;\n  width: 14px;\n  height: 14px;\n  cursor: pointer;\n}\n.apd .formats label:has(:disabled) {\n  cursor: default;\n  opacity: 0.65;\n}\n.apd .formats input:focus-visible {\n  outline-offset: 1px;\n}\n.apd .picker svg {\n  flex: none;\n}\n.apd .pick svg {\n  color: var(--dim);\n  transition: transform var(--ease);\n}\n.apd .pick[aria-expanded='true'] svg {\n  transform: rotate(180deg);\n}\n.apd .picker-list {\n  position: fixed;\n  inset: auto;\n  margin: 0;\n  padding: 5px;\n  overflow: auto;\n  overscroll-behavior: contain;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 11px;\n  background: var(--dsw-alias-bg-overlay);\n  box-shadow: 0 6px 24px color-mix(in srgb, var(--ink) 14%, transparent);\n  font: inherit;\n}\n.apd :is(.picker-list, .rt-menu) button {\n  min-height: 35px;\n  border-radius: 7px;\n  padding: 7px 10px;\n  font-size: 13px;\n}\n.apd .picker-list button:is([aria-selected='true'], :hover:not(:disabled)),\n.apd .rt-menu button:is([aria-current='true'], :hover:not(:disabled)) {\n  background: var(--chosen);\n  color: var(--ink);\n}\n.apd .picker-list button:focus-visible {\n  outline: 1px solid var(--blue);\n  outline-offset: -1px;\n}\n.apd .picker-list svg {\n  color: var(--blue);\n}\n.apd .picker-list small {\n  flex: 1;\n  color: var(--dim);\n  text-align: right;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  font: 11px var(--mono);\n}\n.apd .picker-list button:not([aria-selected='true']) small {\n  margin-right: 25px;\n}\n.apd [data-verb] {\n  font: 650 13px/1.5 var(--mono);\n  letter-spacing: 0.025em;\n  color: var(--verb);\n}\n@container (max-width:620px) {\n  .apd .method-picker {\n    width: 93px;\n  }\n  .apd .method-picker button.pick {\n    padding: 0 8px;\n    gap: 3px;\n  }\n  .apd .body-picker button.pick {\n    min-width: 100px;\n  }\n}\n.apd .prefs {\n  max-width: 740px;\n  margin: auto;\n  padding: clamp(16px, 4cqw, 42px);\n}\n.apd .prefs h1 {\n  font-size: 19px;\n  font-weight: 600;\n  margin: 18px 0 8px;\n}\n.apd .prefs p {\n  color: var(--dim);\n  margin: 6px 0 20px;\n}\n.apd .setting {\n  padding: 12px 16px;\n  display: flex;\n  align-items: center;\n  gap: 20px;\n}\n.apd .setting + .setting {\n  border-top: 1px solid var(--line);\n}\n.apd .prefs .danger {\n  color: var(--dsw-alias-state-error-primary);\n  background: color-mix(in srgb, currentColor 7%, transparent);\n}\n.apd .prefs .danger:hover:not(:disabled) {\n  color: var(--dsw-alias-state-error-primary);\n  background: color-mix(in srgb, currentColor 14%, transparent);\n}\n.apd .prefs-confirm {\n  margin: auto;\n  width: min(380px, calc(100vw - 32px));\n  padding: 22px 24px 20px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 14px;\n  color: var(--ink);\n  background: var(--paper);\n  font: inherit;\n  box-shadow:\n    0 12px 42px rgb(0 0 0 / 14%),\n    0 2px 6px rgb(0 0 0 / 5%);\n}\n.apd .prefs-confirm::backdrop {\n  background: rgb(15 18 25 / 24%);\n}\n.apd .prefs-confirm > strong {\n  font-size: 16px;\n  font-weight: 600;\n}\n.apd .prefs-confirm p {\n  margin: 8px 0 22px;\n  font-size: 13px;\n  line-height: 1.7;\n}\n.apd .prefs-confirm > div {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n}\n.apd .prefs-confirm button {\n  min-width: 68px;\n  padding: 7px 14px;\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 500;\n}\n.apd .prefs-confirm button:first-child {\n  color: var(--ink);\n  background: var(--chosen);\n}\n.apd .prefs-confirm button:first-child:hover {\n  background: color-mix(in srgb, var(--ink) 11%, var(--paper));\n}\n.apd .prefs-confirm button.confirm-action {\n  color: var(--dsw-alias-bg-base);\n  background: var(--blue);\n}\n.apd .prefs-confirm button.confirm-action:hover:not(:disabled) {\n  color: var(--dsw-alias-bg-base);\n  background: color-mix(in srgb, var(--blue) 88%, var(--ink));\n}\n.apd .timeout-field {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--dim);\n}\n.apd .timeout-field input {\n  width: 82px;\n  border-radius: 8px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  padding: 6px 8px;\n  background: var(--soft);\n  color: var(--ink);\n  text-align: center;\n}\n.apd .timeout-field input:focus {\n  outline: none;\n  border-color: var(--focus);\n  box-shadow: 0 0 0 3px var(--halo);\n}\n.apd .timeout-field input[aria-invalid='true'] {\n  border-color: var(--dsw-alias-state-error-primary);\n}\n.apd .setting div {\n  flex: 1;\n}\n.apd .prefs .setting-title {\n  display: flex;\n  align-items: center;\n  min-width: 0;\n}\n.apd .prefs .setting-title > strong {\n  font-weight: 400;\n}\n.apd .prefs button.switch {\n  width: 42px;\n  height: 24px;\n  display: flex;\n  align-items: center;\n  border-radius: 9px;\n  padding: 3px;\n  --track: color-mix(in srgb, var(--ink) 16%, var(--dsw-alias-bg-base));\n  background: var(--track);\n  box-shadow: inset 0 0 0 1px var(--line);\n}\n.apd[data-scheme='dark'] .prefs button.switch[aria-checked='false'] {\n  --track: color-mix(in srgb, var(--ink) 23%, var(--dsw-alias-bg-base));\n}\n.apd .prefs button.switch[aria-checked='true'] {\n  --track: color-mix(in srgb, var(--blue) 78%, var(--dsw-alias-bg-base));\n  box-shadow: none;\n}\n.apd[data-scheme='dark'] .prefs button.switch[aria-checked='true'] {\n  --track: color-mix(in srgb, var(--blue) 85%, var(--ink));\n}\n.apd .prefs button.switch:hover:not(:disabled) {\n  box-shadow: 0 0 0 4px color-mix(in srgb, var(--track) 18%, transparent);\n}\n.apd .prefs button.switch:focus-visible {\n  outline-offset: 3px;\n}\n.apd .switch-thumb {\n  display: grid;\n  place-items: center;\n  width: 18px;\n  height: 18px;\n  border-radius: 6px;\n  background: var(--dsw-alias-bg-base);\n  color: var(--blue);\n  box-shadow: 0 1px 3px color-mix(in srgb, var(--ink) 18%, transparent);\n  transition: transform var(--ease);\n}\n.apd[data-scheme='dark'] .switch-thumb {\n  background: var(--ink);\n  color: var(--dsw-alias-bg-base);\n  box-shadow: none;\n}\n.apd .switch-thumb svg {\n  opacity: 0;\n  transition: opacity var(--ease);\n}\n.apd .switch[aria-checked='true'] .switch-thumb {\n  transform: translateX(18px);\n}\n.apd .switch[aria-checked='true'] .switch-thumb svg {\n  opacity: 1;\n}\n@media (forced-colors: active) {\n  .apd .prefs button.switch {\n    outline: 1px solid ButtonText;\n  }\n  .apd .prefs .switch .switch-thumb {\n    forced-color-adjust: none;\n    background: ButtonText;\n    color: ButtonFace;\n  }\n}\n.apd .prefs footer {\n  margin: 14px 2px;\n  min-height: 24px;\n}\n.apd .version {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  color: var(--dim);\n  font-size: 12px;\n  white-space: nowrap;\n}\n.apd .version small {\n  font: 11px var(--mono);\n  padding: 2px 6px;\n  border-radius: 6px;\n  background: var(--soft);\n}\n@media (forced-colors: active) {\n  .apd :is(input, select, textarea):focus {\n    outline: 2px solid Highlight !important;\n    outline-offset: -3px;\n  }\n}\n";

// src/client/Settings.js
function Settings({
  t,
  store,
  prefs,
  failed,
  busy,
  note,
  scheme,
  button,
  space,
  warn,
  setSettings,
  setReveal,
  available
}) {
  const [seconds, setSeconds] = (0, import_react4.useState)(String(prefs.timeout));
  const dialog = (0, import_react4.useRef)(null);
  const [action2, setAction] = (0, import_react4.useState)(null);
  const [working, setWorking] = (0, import_react4.useState)(false);
  function confirmAction(key) {
    warn("");
    setAction(key);
    dialog.current.showModal();
  }
  function fieldTitle(label) {
    return (0, import_react4.createElement)("div", { className: "setting-title" }, (0, import_react4.createElement)("strong", null, label));
  }
  function close() {
    setSettings(false);
    warn("");
  }
  async function applyAction() {
    if (busy || working) return;
    dialog.current.close();
    setWorking(true);
    warn("");
    setReveal(false);
    try {
      if (action2 === "clearLocal") {
        warn(await store.clearLocal() ? "clearDone" : "clearFailed");
      } else {
        store.reset();
        await store.settled();
        setSeconds(String(store.read().prefs.timeout));
        warn(store.read().failed ? "failed" : "resetDone");
      }
    } finally {
      setWorking(false);
    }
  }
  function setting(k) {
    const disabled = working || busy || k === "secrets" && !prefs.remember || k === "restoreTabs" && !available;
    return (0, import_react4.createElement)(
      "div",
      { key: k, className: "setting" },
      fieldTitle(t(k), t(k + "Hint"), "curvo-" + k),
      (0, import_react4.createElement)(
        "button",
        {
          type: "button",
          role: "switch",
          className: "switch",
          disabled,
          "aria-checked": prefs[k],
          "aria-label": t(k),
          "aria-describedby": "curvo-" + k,
          onClick: () => {
            setReveal(false);
            warn("");
            store.configure(k, !prefs[k]);
          }
        },
        (0, import_react4.createElement)(
          "span",
          { className: "switch-thumb", "aria-hidden": true },
          (0, import_react4.createElement)(
            "svg",
            {
              width: 12,
              height: 12,
              viewBox: "0 0 12 12",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: 1.9,
              strokeLinecap: "round",
              strokeLinejoin: "round"
            },
            (0, import_react4.createElement)("path", { d: "M2.3 6.1 4.9 8.6 9.7 3.5" })
          )
        )
      )
    );
  }
  return (0, import_react4.createElement)(
    "div",
    {
      className: "apd",
      "data-scheme": scheme,
      onKeyDown: (e) => {
        if (e.key === "Escape") {
          if (dialog.current?.open || working) return;
          close();
        }
      }
    },
    (0, import_react4.createElement)("style", null, main_default),
    (0, import_react4.createElement)(
      "div",
      { className: "prefs" },
      (0, import_react4.createElement)(
        "header",
        null,
        button("back", close, { autoFocus: true, disabled: working }, "← " + t("back")),
        space,
        button("reset", () => confirmAction("reset"), {
          disabled: busy || working,
          title: t("resetHint")
        })
      ),
      (0, import_react4.createElement)("h1", null, t("networkSettings")),
      (0, import_react4.createElement)(
        "section",
        null,
        (0, import_react4.createElement)(
          "div",
          { className: "setting" },
          fieldTitle(t("timeoutLabel")),
          (0, import_react4.createElement)(
            "label",
            { className: "timeout-field" },
            (0, import_react4.createElement)("input", {
              type: "number",
              min: 1,
              max: MAX_TIMEOUT,
              step: 1,
              value: seconds,
              disabled: busy || working,
              "aria-label": t("timeoutLabel"),
              "aria-invalid": !validTimeout(Number(seconds)),
              onChange: (e) => {
                setSeconds(e.target.value);
                warn("");
              },
              onBlur: () => {
                const n = Number(seconds);
                if (validTimeout(n) && n !== prefs.timeout) store.configure("timeout", n);
                setSeconds(String(store.read().prefs.timeout));
              },
              onKeyDown: (e) => {
                if (e.key === "Enter") e.currentTarget.blur();
              }
            }),
            t("seconds")
          )
        )
      ),
      (0, import_react4.createElement)("h1", null, t("localStorage")),
      (0, import_react4.createElement)(
        "section",
        null,
        ...["restoreTabs", "remember", "responses", "secrets"].map(setting),
        (0, import_react4.createElement)(
          "div",
          { className: "setting" },
          fieldTitle(t("clearLocal")),
          button("clearAction", () => confirmAction("clearLocal"), {
            className: "danger",
            disabled: busy || working || !available,
            "aria-label": t("clearLocal")
          })
        )
      ),
      (0, import_react4.createElement)("h1", null, t("privacy")),
      (0, import_react4.createElement)("section", null, ...["mask", "maskCurl"].map(setting)),
      (0, import_react4.createElement)(
        "dialog",
        {
          ref: dialog,
          className: "prefs-confirm",
          "aria-labelledby": "curvo-confirm-title",
          "aria-describedby": "curvo-confirm-detail"
        },
        (0, import_react4.createElement)("strong", { id: "curvo-confirm-title" }, action2 && t(action2)),
        (0, import_react4.createElement)("p", { id: "curvo-confirm-detail" }, action2 && t(action2 + "Hint")),
        (0, import_react4.createElement)(
          "div",
          null,
          button("dismissAction", () => dialog.current.close()),
          button(action2 === "clearLocal" ? "clearAction" : "reset", applyAction, {
            disabled: busy || working,
            className: action2 === "clearLocal" ? "danger" : "confirm-action"
          })
        )
      ),
      (0, import_react4.createElement)(
        "footer",
        null,
        (0, import_react4.createElement)(
          "span",
          {
            role: "status",
            className: failed || note === "clearFailed" || note === "failed" ? "bad" : "good"
          },
          working ? t("applying") : note === "clearFailed" ? t(note) : failed ? t("failed") : note ? t(note) : ""
        ),
        space,
        (0, import_react4.createElement)(
          "span",
          { className: "version" },
          (0, import_react4.createElement)(Icon, { size: 15, stroke: "currentColor" }),
          t("title"),
          (0, import_react4.createElement)("small", null, "v1.3.0")
        )
      )
    )
  );
}

// src/client/RequestPanel.js
var import_react6 = require("react");

// src/client/RequestTable.js
var import_react5 = require("react");

// src/shared/draft.js
var toolName = "curvo_create_request";
var placeholder = "<REPLACE_ME>";
function missingCredential([key, value, enabled2]) {
  return enabled2 !== false && sensitive(key) && value.includes(placeholder);
}
async function cardKey(sessionId, callId) {
  const bytes = new TextEncoder().encode(JSON.stringify([sessionId, callId]));
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}
function completedDrafts(rows) {
  const cards = /* @__PURE__ */ new Map();
  function visit(block) {
    if (block?.kind === "tool-result" && !block.isError && block.call?.name === toolName && block.callId) {
      cards.set(block.callId, block);
    }
    for (const child of block?.subCalls ?? []) visit(child);
  }
  for (const row of rows) visit(row.root);
  return [...cards.values()];
}
var invalid = () => {
  throw Error(
    "Invalid Curvo draft. Use an absolute HTTP(S) URL, supported method and example values only."
  );
};
function prepareDraft(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) invalid();
  const { url, method = "GET", headers = [], body, title = "" } = input;
  if (typeof url !== "string" || url.length > 8192 || !methods.includes(method) || typeof title !== "string" || title.length > 80 || /[\r\n]/.test(title))
    invalid();
  if (!Array.isArray(headers) || headers.length > 64 || body !== void 0 && (typeof body !== "string" || body.includes("\0")))
    invalid();
  if (body !== void 0 && ["GET", "HEAD"].includes(method)) invalid();
  let omitted = 0;
  const rows = headers.map((row) => {
    if (typeof row?.key !== "string" || typeof row.value !== "string" || !row.key.trim() || /[:\r\n]/.test(row.key) || /[\r\n\0]/.test(row.value))
      invalid();
    if (sensitive(row.key)) {
      omitted++;
      return [row.key.trim(), placeholder];
    }
    return [row.key.trim(), row.value];
  });
  const text = encode({ method, url, headers: rows, body, explicit: body === "" });
  if (new TextEncoder().encode(text).length > 65536) invalid();
  let parsed;
  try {
    parsed = parse(text);
  } catch {
    invalid();
  }
  for (const key of parsed.url.searchParams.keys()) if (sensitive(key)) invalid();
  return {
    text,
    title: title.trim(),
    method,
    origin: parsed.url.origin,
    path: parsed.url.pathname.split("/").map((s) => s.length > 24 || sensitive(s) || s.includes("@") ? "…" : s).join("/").slice(0, 96),
    headerCount: rows.length,
    hasBody: body !== void 0,
    omitted
  };
}

// src/client/RequestTable.js
function RequestTable({
  t,
  name,
  f,
  change,
  busy,
  store,
  masked,
  button,
  visible,
  setEditingKey,
  note
}) {
  const rows = f[name];
  const firstMissing = (0, import_react5.useRef)(null);
  const missing = name === "headers" && note === "missingCredential" ? rows.findIndex(missingCredential) : -1;
  (0, import_react5.useLayoutEffect)(() => {
    if (missing < 0) return;
    firstMissing.current?.focus();
    firstMissing.current?.select();
  }, [missing]);
  const update = (next) => change(name === "query" ? { query: next, url: withParams(f.url, next) } : { headers: next });
  const editable = (r) => name === "query" || !isManaged(r[0]);
  const candidates = rows.filter(editable), count = candidates.filter(enabled).length;
  const check = (label, checked, onChange, disabled, mixed = false) => (0, import_react5.createElement)("input", {
    type: "checkbox",
    checked,
    disabled: busy || disabled,
    "aria-label": label,
    title: label,
    ref: (el) => {
      if (el) el.indeterminate = mixed;
    },
    onChange: (e) => onChange(e.target.checked)
  });
  const trs = rows.map((pair, i) => {
    const managed = name === "headers" && isManaged(pair[0]);
    if (managed && !visible[i]) return null;
    function field(j) {
      const label = t(j ? "value" : "key");
      return (0, import_react5.createElement)(
        "td",
        null,
        (0, import_react5.createElement)("input", {
          ref: j === 1 && missing === i ? firstMissing : void 0,
          "aria-invalid": j === 1 && missing === i || void 0,
          value: pair[j],
          type: masked && name === "headers" && j === 1 && sensitive(pair[0]) ? "password" : "text",
          autoComplete: "off",
          spellCheck: false,
          disabled: busy,
          readOnly: managed && j === 1,
          placeholder: label,
          "aria-label": label + " " + (i + 1),
          onFocus: name === "headers" && j === 0 ? () => setEditingKey(i) : void 0,
          onBlur: name === "headers" && j === 0 ? () => setEditingKey(null) : void 0,
          onChange: (e) => {
            const next = rows.slice();
            next[i] = copyPair(pair, pair.slice());
            next[i][j] = e.target.value;
            update(next);
          }
        })
      );
    }
    const box = check(
      managed ? t("managed") : t("enabled") + " " + (pair[0] || i + 1),
      !managed && enabled(pair),
      (on) => store.toggleRows(f, name, on, i),
      managed
    );
    return (0, import_react5.createElement)(
      "tr",
      {
        key: i,
        title: managed ? t("managed") : void 0,
        className: managed ? "managed" : enabled(pair) ? "" : "off"
      },
      (0, import_react5.createElement)("td", null, box),
      field(0),
      field(1),
      (0, import_react5.createElement)(
        "td",
        null,
        button(
          "remove",
          () => update(rows.filter((_, j) => j !== i)),
          { disabled: busy, title: t("remove"), "aria-label": t("remove") },
          "×"
        )
      )
    );
  });
  const all = check(
    t("allRows"),
    count > 0 && count === candidates.length,
    (on) => store.toggleRows(f, name, on),
    !candidates.length,
    count > 0 && count < candidates.length
  );
  const head = (0, import_react5.createElement)(
    "thead",
    null,
    (0, import_react5.createElement)("tr", null, (0, import_react5.createElement)("th", null, all), (0, import_react5.createElement)("th", null, t("key")), (0, import_react5.createElement)("th", null, t("value")), (0, import_react5.createElement)("th"))
  );
  const auto = name === "headers" && (f.body || f.explicit) && typeOf(rows) === "autoType";
  return (0, import_react5.createElement)(
    "div",
    { className: "scroll" },
    (0, import_react5.createElement)("table", null, head, (0, import_react5.createElement)("tbody", null, trs)),
    auto && (0, import_react5.createElement)(
      "div",
      { className: "alert" },
      t("automatic") + " · Content-Type: application/x-www-form-urlencoded"
    ),
    button(
      "addRow",
      () => update([...rows, ["", ""]]),
      { className: "add", disabled: busy },
      "+ " + t("addRow")
    )
  );
}

// src/client/navigation.js
function fieldRows(model, rows, current) {
  const fields = rows.map(({ i }) => i).filter((i) => !/^\s*[}\]]/.test(model.lines[i]));
  return {
    active: fields.includes(current) ? current : fields[0],
    next(i, delta) {
      return fields[fields.indexOf(i) + delta] ?? i;
    }
  };
}
function headerVisibility(rows, expanded, editing) {
  return rows.map(([key], i) => expanded || i === editing || !isManaged(key));
}

// src/client/RequestPanel.js
function BodyEditor({ area, body, json, busy, label, change, syncRef }) {
  const backdrop = (0, import_react6.useRef)(null);
  const [composing, setComposing] = (0, import_react6.useState)(false);
  const highlight2 = json && body.length > 0 && body.length <= 65536 && !composing;
  const paint = (0, import_react6.useMemo)(() => {
    if (!highlight2) return null;
    const tokens = jsonTokens(body.replace(/\r\n?/g, "\n"));
    if (tokens.length > 6e3) return null;
    return tokens.map(
      ([type, value], i) => type ? (0, import_react6.createElement)("span", { key: i, className: "tok-" + type }, value) : value
    );
  }, [body, highlight2]);
  function sync() {
    const el = area.current, layer = backdrop.current;
    if (!el || !layer) return;
    layer.style.width = el.clientWidth + "px";
    layer.scrollTop = el.scrollTop;
    layer.scrollLeft = el.scrollLeft;
  }
  (0, import_react6.useLayoutEffect)(() => {
    if (!paint) return;
    syncRef.current = sync;
    const observer = new ResizeObserver(sync);
    observer.observe(area.current);
    sync();
    return () => {
      observer.disconnect();
      syncRef.current = null;
    };
  }, [!!paint]);
  (0, import_react6.useLayoutEffect)(sync, [paint]);
  return (0, import_react6.createElement)(
    "div",
    { className: "body-editor" + (paint ? " tree painted" : "") },
    paint && (0, import_react6.createElement)("pre", { ref: backdrop, "aria-hidden": true, className: "code" }, paint, "​"),
    (0, import_react6.createElement)("textarea", {
      ref: area,
      value: body,
      readOnly: busy,
      placeholder: label,
      spellCheck: false,
      "aria-label": label,
      onScroll: sync,
      onCompositionStart: () => setComposing(true),
      onCompositionEnd: () => setComposing(false),
      onChange: (e) => change({ body: e.target.value, explicit: false })
    })
  );
}
function RequestPanel({
  t,
  cursor,
  f,
  tab,
  setTab,
  setReveal,
  prefs,
  privateCurl,
  reveal,
  masked,
  text,
  busy,
  sample,
  note,
  importCurl,
  change,
  store,
  button,
  bodyPretty,
  space,
  copy
}) {
  const area = (0, import_react6.useRef)(null);
  const syncRef = (0, import_react6.useRef)(null);
  const [showManaged, setShowManaged] = (0, import_react6.useState)(false);
  const [editingKey, setEditingKey] = (0, import_react6.useState)(null);
  const editableHeaders = f.headers.filter(([key]) => !isManaged(key));
  const visible = headerVisibility(f.headers, showManaged, editingKey);
  const managedCount = showManaged ? f.headers.length - editableHeaders.length : visible.filter((v) => !v).length;
  (0, import_react6.useLayoutEffect)(() => {
    if (!managedCount || tab !== "requestHeaders") setShowManaged(false);
    if (tab !== "requestHeaders") setEditingKey(null);
  }, [managedCount, tab]);
  (0, import_react6.useLayoutEffect)(() => {
    const el = area.current;
    if (!el || !cursor) return;
    const saved = cursor[tab];
    if (saved) {
      el.setSelectionRange(saved.start, saved.end);
      el.scrollTop = saved.top;
      el.scrollLeft = saved.left;
      syncRef.current?.();
    }
    return () => {
      cursor[tab] = {
        start: el.selectionStart,
        end: el.selectionEnd,
        top: el.scrollTop,
        left: el.scrollLeft
      };
    };
  }, [tab, cursor, masked, privateCurl]);
  const tabs = ["params", "requestHeaders", "requestBody", "curl"];
  const editor = tab === "curl" && prefs.maskCurl && !reveal && privateCurl ? (0, import_react6.createElement)("div", { className: "empty" }, t("hidden")) : tab === "curl" ? (0, import_react6.createElement)("textarea", {
    ref: area,
    className: "curl-editor",
    value: text,
    readOnly: busy,
    placeholder: t("intro") + "\n\n" + sample,
    spellCheck: false,
    "aria-invalid": !!f.issue && note === f.issue,
    "aria-label": t("curlImport"),
    onPaste: (e) => {
      setReveal(false);
      const el = e.currentTarget;
      const pasted = e.clipboardData.getData("text/plain");
      if (!busy && pasted.includes("\r\n") && el.selectionStart === 0 && el.selectionEnd === el.value.length) {
        e.preventDefault();
        importCurl(pasted);
      }
    },
    onChange: (e) => importCurl(e.target.value)
  }) : f.issue ? (0, import_react6.createElement)("div", { className: "empty" }, t("invalid")) : tab === "requestBody" ? (0, import_react6.createElement)(BodyEditor, {
    area,
    syncRef,
    body: f.body,
    json: !!bodyPretty || typeOf(f.headers) === "json",
    busy,
    label: t(tab),
    change
  }) : (0, import_react6.createElement)(RequestTable, {
    t,
    note,
    name: tab === "params" ? "query" : "headers",
    visible,
    setEditingKey,
    f,
    change,
    busy,
    store,
    masked,
    button
  });
  const mime = typeOf(f.headers);
  const tools = tab === "requestBody" && !f.issue ? (0, import_react6.createElement)(
    "div",
    { className: "line" },
    (0, import_react6.createElement)(BodyFormats, {
      t,
      value: mime,
      disabled: busy,
      custom: f.headers.find((r) => enabled(r) && isType(r))?.[1],
      onChange: (k) => store.setType(f, k)
    }),
    button("format", () => store.formatBody(f), { disabled: busy || !bodyPretty }),
    button("copy", () => copy(f.body, "copiedBody"), { disabled: !f.body })
  ) : null;
  const headerCopy = tab === "requestHeaders" ? headerText(f.headers, masked) : "";
  return (0, import_react6.createElement)(
    "section",
    null,
    (0, import_react6.createElement)(
      "nav",
      { "aria-label": t("request") },
      ...tabs.map((k) => {
        const list = k === "params" ? f.query : k === "requestHeaders" ? editableHeaders : [];
        const used = list.filter(enabled).length;
        const count = used === list.length ? used : used + "/" + list.length;
        return button(
          k,
          () => {
            setReveal(false);
            setTab(k);
          },
          { "aria-pressed": tab === k },
          t(k) + (count ? " · " + count : "")
        );
      }),
      space,
      tab === "requestHeaders" && managedCount > 0 && (0, import_react6.createElement)(
        "button",
        {
          type: "button",
          className: "managed-toggle",
          "aria-expanded": showManaged,
          onClick: () => setShowManaged(!showManaged),
          title: t("managed")
        },
        (0, import_react6.createElement)(
          "svg",
          {
            width: 14,
            height: 14,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: 1.7,
            "aria-hidden": true
          },
          (0, import_react6.createElement)("path", { d: "M2 12Q12 -3 22 12Q12 27 2 12Z" }),
          (0, import_react6.createElement)("circle", { cx: 12, cy: 12, r: 3 })
        ),
        showManaged ? t("hideManaged") : t("hiddenManaged").replace("%s", String(managedCount))
      ),
      privateCurl && (tab === "curl" && prefs.maskCurl || tab === "requestHeaders" && prefs.mask) && button(reveal ? "conceal" : "reveal", () => setReveal(!reveal)),
      tab === "curl" && button("copy", () => copy(text, "copiedCurl"), { disabled: !text }),
      tab === "requestHeaders" && button("copy", () => copy(headerCopy, "copiedHeaders"), {
        disabled: !headerCopy,
        "aria-label": t("copyHeaders")
      })
    ),
    tools,
    f.issue && tab === "curl" && (0, import_react6.createElement)("div", { className: "alert warn" }, t(f.issue)),
    editor
  );
}

// src/client/ResponsePanel.js
var import_react9 = require("react");

// src/client/JsonView.js
var import_react8 = require("react");

// src/client/RequestTabs.js
var import_react7 = require("react");
function symbol(path, size = 16) {
  return (0, import_react7.createElement)(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      stroke: "currentColor",
      fill: "none",
      strokeWidth: 1.8,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": true
    },
    (0, import_react7.createElement)("path", { d: path })
  );
}
function Rename({ t, tab, done }) {
  const completed = (0, import_react7.useRef)(false);
  function finish(value) {
    if (completed.current) return;
    completed.current = true;
    done(value?.trim());
  }
  return (0, import_react7.createElement)("input", {
    autoFocus: true,
    defaultValue: tab.title,
    maxLength: 80,
    spellCheck: false,
    "aria-label": t("rtRename"),
    placeholder: t("rtAutomatic"),
    title: t("rtAutomatic"),
    onFocus: (e) => e.target.select(),
    onBlur: (e) => finish(e.target.value),
    onKeyDown: (e) => {
      e.stopPropagation();
      if (e.nativeEvent.isComposing) return;
      if (e.key === "Escape" || e.key === "Enter") {
        e.preventDefault();
        finish(e.key === "Enter" ? e.currentTarget.value : void 0);
      }
    }
  });
}
function Menu({ anchor, children, label, dismiss, dismissOnScroll = true }) {
  const ref = (0, import_react7.useRef)(null);
  (0, import_react7.useLayoutEffect)(() => {
    const el = ref.current, win = el.ownerDocument.defaultView;
    function hide() {
      dismiss(false);
    }
    function sync() {
      if (!el.matches(":popover-open")) hide();
    }
    function scroll(e) {
      if (!el.contains(e.target)) hide();
    }
    function pointerDown(e) {
      if (!el.contains(e.target)) hide();
    }
    el.showPopover();
    const width = el.offsetWidth, height = el.offsetHeight;
    el.style.left = Math.max(8, Math.min(anchor.x, win.innerWidth - width - 8)) + "px";
    const top = anchor.y + height + 8 <= win.innerHeight ? anchor.y : anchor.above - height;
    el.style.top = Math.max(8, Math.min(top, win.innerHeight - height - 8)) + "px";
    const first = el.querySelector("[aria-current=true]") || el.querySelector("button:enabled");
    first?.focus({ preventScroll: true });
    if (first) el.scrollTop = Math.max(0, first.offsetTop - el.clientHeight / 2);
    el.addEventListener("toggle", sync);
    win.addEventListener("pointerdown", pointerDown, true);
    win.addEventListener("resize", hide);
    if (dismissOnScroll) win.addEventListener("scroll", scroll, true);
    return () => {
      win.removeEventListener("resize", hide);
      win.removeEventListener("pointerdown", pointerDown, true);
      win.removeEventListener("scroll", scroll, true);
      el.removeEventListener("toggle", sync);
      if (el.matches(":popover-open")) el.hidePopover();
    };
  }, [anchor, dismissOnScroll]);
  function keys(e) {
    e.stopPropagation();
    const items = [...ref.current.querySelectorAll("button:enabled")];
    const i = items.indexOf(e.target);
    if (e.key === "Tab") return dismiss(true);
    if (e.key === "Escape") {
      e.preventDefault();
      return dismiss(true);
    }
    const index = { ArrowUp: i - 1, ArrowDown: i + 1, Home: 0, End: items.length - 1 }[e.key];
    if (!Number.isInteger(index)) return;
    e.preventDefault();
    items[(index + items.length) % items.length]?.focus();
  }
  return (0, import_react7.createElement)(
    "div",
    { ref, popover: "manual", className: "rt-menu", role: "menu", "aria-label": label, onKeyDown: keys },
    children
  );
}
function RequestTabs({ t, tabs, active, onAction }) {
  const rail = (0, import_react7.useRef)(null), drag = (0, import_react7.useRef)(null), lastMenu = (0, import_react7.useRef)(null);
  const [menu, setMenu] = (0, import_react7.useState)(null), [editing, setEditing] = (0, import_react7.useState)(null), [drop, setDrop] = (0, import_react7.useState)(null);
  const full = tabs.length >= 10;
  const order = JSON.stringify(tabs.map((tab) => tab.id));
  function tabButton(id2) {
    return [...rail.current.querySelectorAll("[role=tab]")].find((el) => el.dataset.id === String(id2));
  }
  (0, import_react7.useLayoutEffect)(() => {
    const el = tabButton(active)?.parentElement;
    if (!el) return;
    const area = rail.current.getBoundingClientRect(), rect = el.getBoundingClientRect();
    if (rect.left < area.left) rail.current.scrollLeft += rect.left - area.left;
    else if (rect.right > area.right) rail.current.scrollLeft += rect.right - area.right;
  }, [active, order, editing]);
  (0, import_react7.useEffect)(() => {
    const el = rail.current;
    function wheel(e) {
      if (e.ctrlKey || e.metaKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return;
      const before = el.scrollLeft;
      el.scrollLeft += e.deltaY * (e.deltaMode === 1 ? 24 : 1);
      if (el.scrollLeft !== before) e.preventDefault();
    }
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  }, []);
  function dismiss(restore) {
    setMenu(null);
    if (restore) menu?.trigger.focus({ preventScroll: true });
  }
  function openMenu(e, id2, context = false) {
    e.preventDefault();
    e.stopPropagation();
    const trigger = e.currentTarget, rect = trigger.getBoundingClientRect();
    if (!context && e.detail > 0 && lastMenu.current === trigger) {
      lastMenu.current = null;
      return dismiss(false);
    }
    const atPoint = context && (e.clientX || e.clientY);
    setMenu({
      id: id2,
      trigger,
      x: atPoint ? e.clientX : rect.left,
      y: atPoint ? e.clientY : rect.bottom + 5,
      above: atPoint ? e.clientY : rect.top - 5
    });
  }
  function act(action2, id2) {
    dismiss(false);
    if (action2 === "rename") return setEditing(id2);
    onAction(action2, id2);
  }
  function keydown(e, tab, i) {
    const index = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (Number.isInteger(index)) {
      const target = tabs[(index + tabs.length) % tabs.length];
      if (e.altKey) onAction("move", tab.id, target.id);
      else {
        onAction("select", target.id);
        tabButton(target.id)?.focus({ preventScroll: true });
      }
    } else if (e.key === "F2") act("rename", tab.id);
    else if (e.key === "Delete") act("close", tab.id);
    else if (e.key === "ContextMenu" || e.shiftKey && e.key === "F10") openMenu(e, tab.id, true);
    else return;
    e.preventDefault();
    e.stopPropagation();
  }
  function status(tab) {
    if (tab.busy) return null;
    const key = tab.unread === "error" ? "rtError" : tab.unread === "ok" ? "rtSuccess" : null;
    return key ? (0, import_react7.createElement)("span", { className: `rt-status ${key}`, role: "img", "aria-label": t(key), title: t(key) }) : null;
  }
  function endDrag() {
    drag.current = null;
    setDrop(null);
  }
  function renderTab(tab, i) {
    const { id: id2, title, method } = tab, current = id2 === active;
    const close = t("rtClose") + " · " + title;
    return (0, import_react7.createElement)(
      "div",
      {
        key: id2,
        className: "rt-item" + (current ? " current" : "") + (drop === id2 ? " target" : ""),
        role: "presentation",
        draggable: editing === null,
        onDragStart: (e) => {
          drag.current = id2;
          e.dataTransfer.effectAllowed = "move";
          e.dataTransfer.setData("application/x-curvo-tab", String(id2));
        },
        onDragOver: (e) => {
          if (drag.current === null) return;
          e.preventDefault();
          e.dataTransfer.dropEffect = "move";
          setDrop(id2);
          const rect = rail.current.getBoundingClientRect();
          if (e.clientX < rect.left + 24) rail.current.scrollLeft -= 18;
          else if (e.clientX > rect.right - 24) rail.current.scrollLeft += 18;
        },
        onDrop: (e) => {
          const from = drag.current;
          if (from === null) return;
          e.preventDefault();
          endDrag();
          if (from !== id2) onAction("move", from, id2);
        },
        onDragEnd: endDrag
      },
      editing === id2 ? (0, import_react7.createElement)(Rename, {
        t,
        tab,
        done: (value) => {
          setEditing(null);
          if (value !== void 0 && value !== title) onAction("rename", id2, value);
        }
      }) : (0, import_react7.createElement)(
        "button",
        {
          type: "button",
          className: "rt-tab",
          role: "tab",
          "data-id": id2,
          "aria-selected": current,
          "aria-busy": tab.busy,
          tabIndex: current ? 0 : -1,
          title: method + " " + title,
          onClick: () => onAction("select", id2),
          onDoubleClick: () => act("rename", id2),
          onContextMenu: (e) => openMenu(e, id2, true),
          onKeyDown: (e) => keydown(e, tab, i)
        },
        (0, import_react7.createElement)("span", { "data-verb": method }, method),
        (0, import_react7.createElement)("span", { className: "rt-name" }, title),
        status(tab)
      ),
      (0, import_react7.createElement)(
        "button",
        {
          type: "button",
          className: "rt-close",
          title: close,
          "aria-label": close,
          tabIndex: current ? 0 : -1,
          onClick: () => act("close", id2)
        },
        symbol(glyphs.remove, 14)
      )
    );
  }
  function tools(id2) {
    const i = tabs.findIndex((tab) => tab.id === id2);
    const actions = [
      ["new", "rtNew", full],
      ["duplicate", "rtDuplicate", full],
      ["rename", "rtRename"],
      ["copy", "rtCopy"],
      ["close", "rtClose"],
      ["others", "rtOthers", tabs.length < 2],
      ["right", "rtRight", i === tabs.length - 1]
    ];
    return actions.map(
      ([action2, label, disabled]) => (0, import_react7.createElement)(
        "button",
        {
          type: "button",
          key: action2,
          role: "menuitem",
          tabIndex: -1,
          disabled,
          title: disabled && full && ["new", "duplicate"].includes(action2) ? t("rtLimit") : void 0,
          className: action2 === "close" ? "rt-separate" : "",
          onClick: () => act(action2, id2)
        },
        t(label)
      )
    );
  }
  function allTabs() {
    return tabs.map(
      (tab) => (0, import_react7.createElement)(
        "button",
        {
          key: tab.id,
          type: "button",
          role: "menuitem",
          tabIndex: -1,
          "aria-current": tab.id === active,
          title: tab.title,
          onClick: () => act("select", tab.id)
        },
        (0, import_react7.createElement)("span", { "data-verb": tab.method }, tab.method),
        (0, import_react7.createElement)("span", { className: "rt-name" }, tab.title),
        status(tab),
        tab.id === active && symbol("M5 12l4 4L19 6")
      )
    );
  }
  function menuButton(id2, label, icon) {
    return (0, import_react7.createElement)(
      "button",
      {
        type: "button",
        className: "rt-tool rt-list",
        "aria-label": t(label),
        title: t(label),
        "aria-haspopup": "menu",
        "aria-expanded": !!menu && menu.id === id2,
        onPointerDown: (e) => {
          lastMenu.current = menu?.trigger === e.currentTarget ? e.currentTarget : null;
        },
        onClick: (e) => openMenu(e, id2)
      },
      icon
    );
  }
  return (0, import_react7.createElement)(
    "div",
    { className: "request-tabs" },
    (0, import_react7.createElement)(
      "div",
      { className: "rt-rail", ref: rail, role: "tablist", "aria-label": t("rtTabs") },
      tabs.map(renderTab)
    ),
    (0, import_react7.createElement)(
      "button",
      {
        type: "button",
        className: "rt-tool",
        "aria-label": t("rtNew"),
        title: t(full ? "rtLimit" : "rtNew"),
        disabled: full,
        onClick: () => act("new", active)
      },
      symbol(glyphs.addRow)
    ),
    menuButton(null, "rtList", symbol("M5 9l7 7 7-7")),
    menu && (0, import_react7.createElement)(
      Menu,
      { anchor: menu, dismiss, label: t(menu.id === null ? "rtList" : "rtActions") },
      menu.id === null ? allTabs() : tools(menu.id)
    )
  );
}

// src/client/inspector.js
var member = /^("(?:[^"\\]|\\.)*"): /;
function inspectRow({ lines, ends }, i) {
  const line = lines[i].trimStart();
  if (/^[}\]]/.test(line)) return null;
  const key = member.exec(line)?.[1];
  return { key, offset: key ? key.length + 2 : 0, end: ends.get(i) ?? i };
}
function segment(key) {
  if (/^[a-zA-Z_][a-zA-Z_0-9]*$/.test(key)) return "." + key;
  const escaped = JSON.stringify(key).slice(1, -1).replace(/\\"/g, '"').replaceAll("'", "\\'");
  return `['${escaped}']`;
}
function pathFor(model, target) {
  let path = "$", i = 0;
  while (i < target) {
    const array = model.lines[i].endsWith("[");
    let index = 0;
    i++;
    while ((model.ends.get(i) ?? i) < target) {
      i = (model.ends.get(i) ?? i) + 1;
      index++;
    }
    path += array ? `[${index}]` : segment(JSON.parse(inspectRow(model, i).key));
  }
  return path;
}
function copyText(model, i, kind = "value") {
  const node = inspectRow(model, i);
  if (!node) return null;
  if (kind === "path") return pathFor(model, i);
  if (kind === "key") return node.key ? JSON.parse(node.key) : null;
  if (kind === "pair" && !node.key) return null;
  const first = model.lines[i], indent = first.length - first.trimStart().length;
  let text = first.slice(indent + (kind === "pair" ? 0 : node.offset));
  for (let j = i + 1; j <= node.end; j++) text += "\n" + model.lines[j].slice(indent);
  if (text.endsWith(",")) text = text.slice(0, -1);
  return kind === "value" && text.startsWith('"') ? JSON.parse(text) : text;
}

// src/client/share.js
function responseSource(method, url, title = "") {
  if (!methods.includes(method)) return null;
  const safe = (s) => s.length <= 28 && !sensitive(s) && !/(?:bearer|basic\s|\d{7}|[a-z0-9]{20})/i.test(s) && /^[\p{L}\p{N}_ -]+$/u.test(s);
  let name = title.trim();
  if (!name || !safe(name)) {
    try {
      const segments = new URL(url).pathname.split("/").filter((x) => x && !/^(api|v\d+)$/i.test(x));
      if (!segments.length || segments.some((x) => !safe(x))) return null;
      name = segments.slice(-2).join("/");
    } catch {
      return null;
    }
  }
  return Object.freeze({ method, name });
}
function describe(text) {
  const value = text.trim();
  if (value[0] === "[" || value[0] === "{") {
    let depth = 0, quoted = false, count = 0;
    for (let i = 0; i < value.length; i++) {
      const c = value[i];
      if (quoted && c === "\\") {
        i++;
        continue;
      }
      if (c === '"') quoted = !quoted;
      if (quoted) continue;
      if (c === "[" || c === "{") depth++;
      else if (c === "]" || c === "}") depth--;
      else if (c === "," && depth === 1) count++;
    }
    if (!/^[\[{]\s*[\]}]/.test(value)) count++;
    return value[0] === "[" ? `Array[${count}]` : `Object · ${count} ${count === 1 ? "field" : "fields"}`;
  }
  return value[0] === '"' ? "String" : value === "null" ? "Null" : /^(true|false)/.test(value) ? "Boolean" : "Number";
}
function nodeContent(model, i) {
  const node = inspectRow(model, i);
  if (!node) return null;
  const literal = copyText(model, i, "literal");
  const text = node.key && !/^[\[{]/.test(literal) ? `{${node.key}: ${literal}}` : literal;
  return { text, path: copyText(model, i, "path"), json: true, literal };
}
function snapshotQuote({ text, path = "", json = false, literal }, source = null) {
  if (!text?.trim() || text.includes("\0")) return { error: "shareEmpty" };
  if (text.length > 65536) return { error: "shareLarge" };
  const body = text.replace(/\r\n?/g, "\n");
  const kind = json ? "JSON" : "Text";
  const pathHidden = path.length > 160 || sensitive(path) || /@|%40|\d(?:[ ().+-]*\d){6}|[\w-]{32,}|[\u202a-\u202e\u2066-\u2069]/i.test(path);
  const location = pathHidden || path === "$" ? "" : path;
  const shape = json ? describe(literal ?? body) : "Text";
  const label = `Curvo · ${source ? `${source.method} ${source.name}` : kind}`;
  const caption = location || (shape.startsWith("Object") ? "Object" : shape);
  const title = !source && !json ? label : `${label} · ${caption}`;
  const length = Array.from(body.matchAll(/`{3,}/g)).reduce((n, m) => Math.max(n, m[0].length + 1), 3);
  const fence = "`".repeat(length);
  const quote2 = `${title}

${fence}${json ? "json" : "text"}
${body}
${fence}`;
  const bytes = new TextEncoder().encode(quote2).length;
  if (bytes > 65536) return { error: "shareLarge" };
  const sensitive2 = pathHidden || /password|authorization|cookie|token|secret|api[-_]?key|bearer\s|@/i.test(quote2);
  const summary = Object.freeze({
    label: title === label ? "Curvo ·" : `${label} ·`,
    title: title === label ? "Curvo" : label,
    detail: shape === caption ? void 0 : shape,
    body: caption
  });
  return Object.freeze({
    body,
    path: pathHidden ? "" : path,
    pathHidden,
    json,
    quote: quote2,
    title,
    source,
    shape,
    caption,
    sensitive: sensitive2,
    large: bytes > 16384,
    summary
  });
}
function addQuote(source, target, snapshot) {
  if (!target?.key || !snapshot?.quote) return "shareUnavailable";
  try {
    const live = source.getSnapshot();
    if (live !== target || live.props?.sessionId !== target.key) return "shareChanged";
    const session = live.hooks?.session?.getSnapshot();
    if (!session || session.removed || session.openState !== "open" || session.sessionId !== target.key)
      return "shareUnavailable";
    if (live.hooks?.input?.getSnapshot()?.phase !== "plain") return "shareBusy";
    return live.props.inputActions?.insertQuote(snapshot.quote, snapshot.summary) === true ? null : "shareBusy";
  } catch {
    return "shareUnavailable";
  }
}

// src/client/JsonView.js
function RowCopy({ model, i, copy, t, openMenu, active, navigate }) {
  const [done, setDone] = (0, import_react8.useState)(false);
  const timer = (0, import_react8.useRef)(null);
  (0, import_react8.useEffect)(() => () => clearTimeout(timer.current), []);
  const label = t(done ? "copiedValue" : "inspectValue");
  return (0, import_react8.createElement)(
    "button",
    {
      className: "node-copy" + (done ? " copied" : ""),
      tabIndex: active ? 0 : -1,
      "data-field": i,
      "aria-keyshortcuts": "Shift+F10",
      type: "button",
      title: label,
      "aria-label": `${label} · ${i + 1}`,
      onKeyDown: (e) => {
        if (e.key === "ContextMenu" || e.shiftKey && e.key === "F10") openMenu(e, i);
        else navigate(e, i);
      },
      onClick: async (e) => {
        const button = e.currentTarget;
        if (await copy(copyText(model, i)) && button.isConnected) {
          clearTimeout(timer.current);
          setDone(true);
          timer.current = setTimeout(() => setDone(false), 2e3);
        }
      }
    },
    symbol(done ? "M5 12l4 4L19 6" : glyphs.copy, 14)
  );
}
function highlight(line, ranges = []) {
  let at = 0, r = 0;
  return jsonTokens(line).map(([kind, v], i) => {
    const start = at, end = at += v.length, parts = [];
    let from = start;
    while (r < ranges.length && ranges[r].start < end) {
      const hit = ranges[r], left = Math.max(start, hit.start), right = Math.min(end, hit.end);
      if (from < left) parts.push(line.slice(from, left));
      parts.push(
        (0, import_react8.createElement)("mark", { key: left, className: hit.current ? "current" : "" }, line.slice(left, right))
      );
      from = right;
      if (hit.end > end) break;
      r++;
    }
    if (from < end) parts.push(line.slice(from, end));
    return kind ? (0, import_react8.createElement)("span", { className: "tok-" + kind, key: i }, parts) : parts;
  });
}
function JsonView({ pretty, t, wrap, toolbar, ui, copy, busy, share }) {
  const model = (0, import_react8.useMemo)(() => indexJson(pretty), [pretty]);
  const [menu, setMenu] = (0, import_react8.useState)(null);
  (0, import_react8.useLayoutEffect)(() => {
    if (busy) setMenu(null);
  }, [busy]);
  function openMenu(e, i) {
    const el = e.currentTarget;
    if (busy || el.ownerDocument.getSelection()?.isCollapsed === false) return;
    e.preventDefault();
    e.stopPropagation();
    const rect = el.getBoundingClientRect(), pointer = e.type === "contextmenu" && (e.clientX || e.clientY);
    setMenu({
      i,
      x: pointer ? e.clientX : rect.left,
      y: pointer ? e.clientY : rect.bottom,
      above: pointer ? e.clientY : rect.top,
      trigger: e.type === "keydown" ? el : tree.current
    });
  }
  function closeMenu(restore) {
    if (restore) menu?.trigger.focus({ preventScroll: true });
    setMenu(null);
  }
  function renderMenu() {
    if (!menu || busy) return null;
    const kinds = inspectRow(model, menu.i).key ? ["Value", "Key", "Pair", "Path"] : ["Value", "Path"];
    return (0, import_react8.createElement)(
      Menu,
      { key: "inspect", anchor: menu, label: t("copy"), dismiss: closeMenu, dismissOnScroll: false },
      kinds.map(
        (kind) => (0, import_react8.createElement)(
          "button",
          {
            type: "button",
            key: kind,
            role: "menuitem",
            tabIndex: -1,
            className: kind === "Path" ? "rt-separate" : "",
            onClick: () => {
              closeMenu(true);
              copy(copyText(model, menu.i, kind.toLowerCase()), "copied" + kind);
            }
          },
          t("inspect" + kind)
        )
      ),
      share && (0, import_react8.createElement)(
        "button",
        {
          type: "button",
          role: "menuitem",
          tabIndex: -1,
          className: "rt-separate",
          onClick: () => {
            closeMenu(true);
            share(nodeContent(model, menu.i));
          }
        },
        symbol(glyphs.share, 15),
        t("share")
      )
    );
  }
  const initial = (0, import_react8.useRef)(ui?.json).current;
  const [closed, setClosed] = (0, import_react8.useState)(() => initial?.closed ?? /* @__PURE__ */ new Set()), [limit, setLimit] = (0, import_react8.useState)(initial?.limit ?? 600);
  const [searching, setSearching] = (0, import_react8.useState)(initial?.searching ?? false), [term, setTerm] = (0, import_react8.useState)(initial?.term ?? ""), [index, setIndex] = (0, import_react8.useState)(initial?.index ?? 0);
  const [earlier, setEarlier] = (0, import_react8.useState)(initial?.earlier ?? 0), [extra, setExtra] = (0, import_react8.useState)(initial?.extra ?? 0);
  const tree = (0, import_react8.useRef)(), input = (0, import_react8.useRef)(), findButton = (0, import_react8.useRef)();
  const debounce = (0, import_react8.useRef)(), composing = (0, import_react8.useRef)(false), focusSearch = (0, import_react8.useRef)(false);
  (0, import_react8.useLayoutEffect)(() => {
    if (ui) ui.json = { closed, limit, searching, term, index, earlier, extra };
  }, [ui, closed, limit, searching, term, index, earlier, extra]);
  (0, import_react8.useLayoutEffect)(() => {
    const box = tree.current;
    if (!ui) return;
    if (initial) {
      box.scrollTop = initial.top ?? 0;
      box.scrollLeft = initial.left ?? 0;
    }
    return () => {
      const saved = ui.json;
      if (!saved) return;
      saved.top = box.scrollTop;
      saved.left = box.scrollLeft;
      const typed = input.current?.value;
      if (saved.searching && typed !== void 0 && typed !== saved.term) {
        Object.assign(saved, { term: typed, index: 0, earlier: 0, extra: 0, locate: true });
      }
    };
  }, [ui, initial]);
  (0, import_react8.useEffect)(() => () => clearTimeout(debounce.current), []);
  function openSearch() {
    focusSearch.current = !input.current;
    setSearching(true);
    input.current?.focus();
    input.current?.select();
  }
  (0, import_react8.useLayoutEffect)(() => {
    if (searching && focusSearch.current) input.current?.focus();
    focusSearch.current = false;
  }, [searching]);
  function commit(value) {
    clearTimeout(debounce.current);
    setTerm(value);
    setIndex(0);
    setEarlier(0);
    setExtra(0);
  }
  function schedule(value) {
    clearTimeout(debounce.current);
    if (composing.current) return;
    if (!value) return commit("");
    debounce.current = setTimeout(() => commit(value), 260);
  }
  const search = (0, import_react8.useMemo)(() => findJson(model, term), [model, term]);
  const total = search?.total || 0, line = findLine(search, index);
  const first = Math.max(0, findWindow(line, model.lines.length) - earlier);
  const { rows, more } = visibleRows(
    model,
    search ? /* @__PURE__ */ new Set() : closed,
    search ? 600 + extra + earlier : limit,
    first
  );
  function dismiss() {
    composing.current = false;
    commit("");
    setSearching(false);
    findButton.current?.focus({ preventScroll: true });
  }
  function step(delta) {
    const query = input.current.value;
    clearTimeout(debounce.current);
    if (query !== term) return commit(query);
    setIndex((prev) => findStep(prev, delta, total));
    setEarlier(0);
    setExtra(0);
  }
  (0, import_react8.useEffect)(() => {
    const panel = tree.current.closest(".apd");
    function keydown(e) {
      if (e.isComposing || e.defaultPrevented || tree.current?.closest("[inert]") || e.target.closest?.('[role="menu"]'))
        return;
      if ((e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === "f") {
        e.preventDefault();
        e.stopPropagation();
        openSearch();
      } else if (e.key === "Escape" && input.current) {
        e.preventDefault();
        e.stopPropagation();
        dismiss();
      }
    }
    panel?.addEventListener("keydown", keydown, true);
    return () => panel?.removeEventListener("keydown", keydown, true);
  }, []);
  const restored = (0, import_react8.useRef)(!!initial && !initial.locate);
  (0, import_react8.useEffect)(() => {
    if (restored.current) {
      restored.current = false;
      return;
    }
    if (line < 0) return;
    const box = tree.current, mark = box.querySelector("mark.current");
    if (!mark) return;
    const rect = mark.getBoundingClientRect(), pane = box.getBoundingClientRect();
    box.scrollTop += rect.top - pane.top - (box.clientHeight - rect.height) / 2;
    if (!wrap) box.scrollLeft += rect.left - pane.left - box.clientWidth / 2;
  }, [line, index, search, wrap, earlier]);
  function toggle(i) {
    const next = new Set(closed);
    if (next.has(i)) next.delete(i);
    else next.add(i);
    setClosed(next);
  }
  const [field, setField] = (0, import_react8.useState)(null);
  const nav = fieldRows(model, rows, field);
  function navigate(e, i) {
    if (e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      if (search || !model.ends.has(i)) return;
      e.preventDefault();
      if (closed.has(i) === (e.key === "ArrowRight")) toggle(i);
      return;
    }
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const next = nav.next(i, e.key === "ArrowDown" ? 1 : -1);
    setField(next);
    tree.current.querySelector(`[data-field="${next}"]`)?.focus();
  }
  let remaining = 2048;
  const render = ({ i, folded, end }) => {
    const ranges = findRanges(model.lines[i], search, i, index, i === line ? 256 : remaining);
    if (i !== line) remaining -= ranges.length;
    const title = t(folded ? "open" : "fold") + " · " + (i + 1);
    const selectable = !/^\s*[}\]]/.test(model.lines[i]);
    return (0, import_react8.createElement)(
      "div",
      {
        className: "jrow" + (menu?.i === i ? " inspecting" : ""),
        key: i,
        onContextMenu: selectable ? (e) => openMenu(e, i) : void 0
      },
      (0, import_react8.createElement)("span", { "aria-hidden": true, className: "ln" }, i + 1),
      end !== void 0 ? (0, import_react8.createElement)(
        "button",
        {
          type: "button",
          className: "arrow",
          tabIndex: -1,
          disabled: !!search,
          "aria-label": title,
          title,
          "aria-expanded": !folded,
          onClick: () => toggle(i)
        },
        folded ? "▸" : "▾"
      ) : (0, import_react8.createElement)("span"),
      (0, import_react8.createElement)(
        "span",
        { className: "code" },
        highlight(model.lines[i], ranges),
        folded && (0, import_react8.createElement)(
          "button",
          { type: "button", className: "ellipsis", tabIndex: -1, title, onClick: () => toggle(i) },
          "… " + (end - i - 1) + " L"
        ),
        folded && model.lines[end].trim()
      ),
      selectable && (0, import_react8.createElement)(RowCopy, { model, i, t, copy, openMenu, active: nav.active === i, navigate })
    );
  };
  return [
    toolbar(
      action(t, "findJson", () => searching ? dismiss() : openSearch(), {
        ref: findButton,
        "aria-pressed": searching,
        title: "⌘ / Ctrl + F"
      }),
      action(
        t,
        "foldAll",
        () => setClosed(new Set([...model.ends.keys()].filter((i) => i !== 0 || model.ends.size === 1))),
        { disabled: !!search }
      ),
      action(t, "openAll", () => setClosed(/* @__PURE__ */ new Set()), { disabled: !!search })
    ),
    (0, import_react8.createElement)(
      "div",
      { key: "viewport", className: "json-viewport" },
      searching && (0, import_react8.createElement)(
        "div",
        { key: "find", className: "json-find", role: "search" },
        (0, import_react8.createElement)("input", {
          ref: input,
          defaultValue: term,
          autoComplete: "off",
          spellCheck: false,
          "aria-label": t("findJson"),
          placeholder: t("findJson"),
          onChange: (e) => schedule(e.target.value),
          onCompositionStart: () => {
            composing.current = true;
            clearTimeout(debounce.current);
          },
          onCompositionEnd: (e) => {
            composing.current = false;
            schedule(e.currentTarget.value);
          },
          onKeyDown: (e) => {
            if (e.key === "Enter") {
              e.stopPropagation();
              if (!e.nativeEvent.isComposing) {
                e.preventDefault();
                step(e.shiftKey ? -1 : 1);
              }
            }
          }
        }),
        (0, import_react8.createElement)(
          "small",
          { role: "status" },
          total ? `${index + 1} / ${total}` : term ? t("findNone") : "0 / 0"
        ),
        action(t, "findPrev", () => step(-1), { disabled: !total, title: "Shift + Enter" }),
        action(t, "findNext", () => step(1), { disabled: !total, title: "Enter" }),
        action(t, "findClose", dismiss, { title: "Esc" })
      ),
      (0, import_react8.createElement)(
        "div",
        {
          key: "tree",
          ref: tree,
          className: "scroll tree" + (wrap ? "" : " nowrap"),
          tabIndex: nav.active === void 0 ? 0 : -1
        },
        first > 0 && (0, import_react8.createElement)(
          "button",
          {
            type: "button",
            className: "add",
            onClick: () => setEarlier(earlier + Math.min(first, 600))
          },
          t("findEarlier")
        ),
        (0, import_react8.createElement)("div", { className: "listing" }, rows.map(render)),
        renderMenu(),
        more && (0, import_react8.createElement)(
          "button",
          {
            type: "button",
            className: "add",
            onClick: () => search ? setExtra(extra + 600) : setLimit(limit + 600)
          },
          t("more")
        )
      )
    )
  ];
}

// src/client/ResponsePanel.js
function ResponsePanel({
  share,
  t,
  result,
  previousResponse,
  error,
  busy,
  full,
  maximize,
  button,
  space,
  pretty,
  active,
  warn,
  setView,
  wrap,
  setWrap,
  toast,
  download,
  content,
  spec,
  copy,
  feedback,
  ui
}) {
  const textView = (0, import_react9.useRef)(null);
  function recordScroll(box) {
    if (!ui) return;
    const positions = ui.responseScroll ??= {};
    positions[active] = { top: box.scrollTop, left: box.scrollLeft };
  }
  (0, import_react9.useLayoutEffect)(() => {
    const box = textView.current;
    if (!ui || !box) return;
    const positions = ui.responseScroll ??= {};
    box.scrollTop = positions[active]?.top ?? 0;
    box.scrollLeft = positions[active]?.left ?? 0;
    return () => {
      if (box.isConnected) recordScroll(box);
    };
  }, [active, result, ui]);
  const suffix = result?.truncated ? "+" : "";
  const showStats = result && !busy;
  const info = (0, import_react9.createElement)(
    "div",
    { className: "line" },
    (0, import_react9.createElement)("strong", null, t("response")),
    result && !busy && (error || previousResponse) && (0, import_react9.createElement)(
      "small",
      {
        className: "previous-note warn",
        role: "status",
        title: error ? error + " " + t("keptResponse") : t("keptResponse")
      },
      t(error ? "keptResponse" : "previousResponse"),
      " ",
      error
    ),
    space,
    showStats && (0, import_react9.createElement)(
      "b",
      { className: "pill " + (result.status >= 400 ? "bad" : result.status >= 300 ? "warn" : "good") },
      `${result.status} ${result.reason}`
    ),
    showStats && (0, import_react9.createElement)("small", null, `${result.ms} ms`),
    showStats && (0, import_react9.createElement)(
      "small",
      { title: `${result.bytes.toLocaleString()} B${suffix}` },
      byteSize(result.bytes) + suffix
    ),
    button(full ? "restore" : "grow", () => maximize(!full))
  );
  const toolbar = (...extra) => (0, import_react9.createElement)(
    "nav",
    { key: "toolbar" },
    ...(pretty ? ["pretty", "raw", "headers"] : ["raw", "headers"]).map(
      (k) => button(
        k,
        () => {
          warn("");
          setView(k);
        },
        { "aria-pressed": active === k }
      )
    ),
    space,
    ...extra,
    button("wrap", () => setWrap(!wrap), { "aria-pressed": wrap }),
    button(toast?.key === "started" ? "started" : "download", download, {
      disabled: !content || !!spec.blocked,
      "aria-label": t(spec.blocked || (!content ? "none" : spec.label))
    }),
    button(
      "copy",
      () => copy(
        content,
        active === "pretty" ? "copiedPretty" : active === "headers" ? "copiedResponseHeaders" : result.truncated ? "copiedPartial" : "copiedRaw"
      ),
      { disabled: !content }
    ),
    active !== "headers" && button("share", () => share({ text: content, json: spec.ext === "json" }), {
      disabled: busy || !content?.trim() || !!spec.blocked
    })
  );
  const body = result ? (0, import_react9.createElement)(
    "div",
    { className: "response-content", inert: busy ? true : void 0 },
    active === "pretty" ? (0, import_react9.createElement)(JsonView, { pretty, t, wrap, toolbar, ui, copy, busy, share: spec.blocked ? null : share }) : toolbar(),
    result.truncated && active === "raw" && (0, import_react9.createElement)("div", { className: "alert warn" }, t("truncated")),
    active !== "pretty" && (0, import_react9.createElement)(
      "pre",
      {
        key: active,
        ref: textView,
        onScroll: (event) => recordScroll(event.currentTarget),
        tabIndex: 0,
        style: { whiteSpace: wrap ? "pre-wrap" : "pre" }
      },
      content || t("none")
    )
  ) : (0, import_react9.createElement)(
    "div",
    { className: "response-content" },
    (0, import_react9.createElement)(
      "div",
      { className: "empty", role: "status" },
      error ? (0, import_react9.createElement)("span", { className: "bad" }, error) : (0, import_react9.createElement)("div", null, (0, import_react9.createElement)("b", null, "{ }"), t(busy ? "busy" : "empty"))
    )
  );
  return (0, import_react9.createElement)(
    "section",
    { className: "response-panel", "aria-busy": busy },
    info,
    (0, import_react9.createElement)(
      "div",
      { className: "response-stage" },
      body,
      busy && (0, import_react9.createElement)(
        "div",
        { className: "response-mask" },
        (0, import_react9.createElement)("div", { className: "response-progress", role: "progressbar", "aria-label": t("busy") })
      )
    ),
    feedback
  );
}

// src/client/ShareDialog.js
var import_react10 = require("react");

// src/client/share.css
var share_default = ".apd .curvo-share {\n  width: min(488px, calc(100vw - 28px));\n  max-height: 85dvh;\n  overflow: auto;\n  overscroll-behavior: contain;\n  padding: clamp(16px, 4vw, 22px);\n}\n.apd .curvo-share[open] {\n  display: flex;\n  flex-direction: column;\n}\n.apd .curvo-share header {\n  flex: none;\n  flex-wrap: nowrap;\n  gap: 9px;\n  font-size: 16px;\n}\n.apd .curvo-share header > svg {\n  color: var(--blue);\n}\n.apd .curvo-share header strong {\n  font-weight: 600;\n}\n.apd .curvo-share button.share-close {\n  display: grid;\n  place-items: center;\n  margin: 0 -5px 0 auto;\n  min-width: 28px;\n  height: 28px;\n  padding: 0;\n  color: var(--dim);\n}\n.apd .curvo-share button.share-close:hover:not(:disabled) {\n  color: var(--ink);\n  background: var(--chosen);\n}\n.apd .curvo-share p {\n  margin: 10px 0 0;\n  font-size: 12px;\n  line-height: 1.55;\n  color: var(--dim);\n  overflow-wrap: anywhere;\n}\n.apd .curvo-share .share-session {\n  display: flex;\n  gap: 10px;\n  margin: 12px 0 14px;\n  align-items: baseline;\n}\n.apd .share-session span {\n  flex: none;\n}\n.apd .share-session b {\n  color: var(--ink);\n  font-size: 13px;\n  font-weight: 500;\n  max-height: 4.5em;\n  overflow: auto;\n}\n.apd .curvo-share .share-preview {\n  min-height: 94px;\n  max-height: 42dvh;\n  border-radius: 10px;\n  background: var(--paper);\n}\n.apd .share-meta {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 8px 13px;\n  font-size: 12px;\n  background: color-mix(in srgb, var(--ink) 4%, var(--paper));\n  border-bottom: 1px solid var(--line);\n}\n.apd .share-meta [data-verb] {\n  font-size: 11px;\n}\n.apd .share-meta .share-origin {\n  min-width: 0;\n  overflow-wrap: anywhere;\n  font-weight: 500;\n}\n.apd .share-preview .share-path {\n  display: block;\n  flex: none;\n  color: var(--dim);\n  padding: 8px 14px 0;\n  font: 12px/1.5 var(--mono);\n  overflow: auto;\n  max-height: 4.5em;\n  overflow-wrap: anywhere;\n  user-select: text;\n}\n.apd .share-meta small {\n  margin-left: auto;\n  white-space: nowrap;\n  font-variant-numeric: tabular-nums;\n}\n.apd .curvo-share pre.code {\n  flex: 1 1 auto;\n  min-height: 40px;\n  padding: 6px 14px 12px;\n  font: 12px/1.65 var(--mono);\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n  overscroll-behavior: contain;\n  scrollbar-width: thin;\n}\n.apd .curvo-share p.warn {\n  color: var(--dsw-alias-state-warn-primary);\n}\n.apd .curvo-share p.bad {\n  color: var(--dsw-alias-state-error-primary);\n}\n.apd .curvo-share > div {\n  margin-top: 18px;\n  flex-wrap: wrap;\n}\n";

// src/client/ShareDialog.js
function ShareDialog({ t, ctx, preview, close }) {
  const ref = (0, import_react10.useRef)(null), committed = (0, import_react10.useRef)(false);
  const [error, setError] = (0, import_react10.useState)("");
  const { target, name, snapshot } = preview;
  const source = snapshot.pathHidden ? t("shareSelection") : snapshot.path && snapshot.path !== "$" ? snapshot.path : t("shareFull");
  const content = (0, import_react10.useMemo)(() => {
    if (!snapshot.json || snapshot.large) return snapshot.body;
    return jsonTokens(snapshot.body).map(
      ([kind, text], i) => kind ? (0, import_react10.createElement)("span", { key: i, className: "tok-" + kind }, text) : text
    );
  }, [snapshot]);
  (0, import_react10.useLayoutEffect)(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  function confirm() {
    if (committed.current) return;
    committed.current = true;
    const problem = addQuote(ctx.uiSession.adapter.current, target, snapshot);
    if (problem) {
      committed.current = false;
      setError(problem);
      return;
    }
    ref.current.close();
    try {
      ctx.layout.selectPanel(null);
      close();
    } catch {
      ref.current.showModal();
      setError("shareInserted");
    }
  }
  return (0, import_react10.createElement)(
    "dialog",
    {
      ref,
      className: "prefs-confirm curvo-share",
      "aria-labelledby": "curvo-share-title",
      "aria-describedby": "curvo-share-target curvo-share-notice" + (snapshot.sensitive ? " curvo-share-warning" : "") + (snapshot.large ? " curvo-share-long" : ""),
      onCancel: close,
      onKeyDown: (e) => e.stopPropagation()
    },
    (0, import_react10.createElement)("style", null, share_default),
    (0, import_react10.createElement)(
      "header",
      null,
      symbol(glyphs.share, 18),
      (0, import_react10.createElement)("strong", { id: "curvo-share-title" }, t("share")),
      (0, import_react10.createElement)(
        "button",
        { type: "button", className: "share-close", "aria-label": t("shareClose"), onClick: close },
        symbol(glyphs.findClose)
      )
    ),
    (0, import_react10.createElement)(
      "p",
      { className: "share-session", id: "curvo-share-target" },
      (0, import_react10.createElement)("span", null, t("shareTarget")),
      (0, import_react10.createElement)("b", { title: name }, name)
    ),
    (0, import_react10.createElement)(
      "section",
      { className: "share-preview tree", "aria-label": source },
      (0, import_react10.createElement)(
        "div",
        { className: "share-meta" },
        snapshot.source && (0, import_react10.createElement)("b", { "data-verb": snapshot.source.method }, snapshot.source.method),
        (0, import_react10.createElement)(
          "span",
          { className: "share-origin", title: snapshot.title },
          snapshot.source?.name || (snapshot.json ? "JSON" : t("shareText"))
        ),
        (snapshot.source || snapshot.json) && (0, import_react10.createElement)("small", null, snapshot.shape)
      ),
      (0, import_react10.createElement)("code", { className: "share-path", title: snapshot.title }, snapshot.title),
      (0, import_react10.createElement)("pre", { tabIndex: 0, className: "code" }, content)
    ),
    (0, import_react10.createElement)("p", { id: "curvo-share-notice" }, t("shareNotice")),
    snapshot.sensitive && (0, import_react10.createElement)(
      "p",
      { id: "curvo-share-warning", className: "warn" },
      t(snapshot.pathHidden ? "sharePathHidden" : "shareSensitive")
    ),
    snapshot.large && (0, import_react10.createElement)("p", { id: "curvo-share-long", className: "warn" }, t("shareLong")),
    error && (0, import_react10.createElement)("p", { role: "alert", className: "bad" }, t(error)),
    (0, import_react10.createElement)(
      "div",
      null,
      (0, import_react10.createElement)(
        "button",
        { type: "button", onClick: close },
        t(error === "shareInserted" ? "shareClose" : "dismissAction")
      ),
      error !== "shareInserted" && (0, import_react10.createElement)(
        "button",
        {
          type: "button",
          className: "confirm-action",
          disabled: !!error && error !== "shareBusy",
          onClick: confirm
        },
        t(error === "shareBusy" ? "shareRetry" : "shareConfirm")
      )
    )
  );
}

// src/client/store.js
async function vault(action2, ref, headers, tabId = "primary") {
  const r = await fetch("/curvo/send", {
    method: "POST",
    headers: { "X-Curvo": "send", "X-Curvo-Operation": "vault" },
    body: JSON.stringify({ action: action2, ref, headers, tabId }),
    signal: AbortSignal.timeout(8e3)
  });
  if (!r.ok) throw Error("storage");
  return r.json();
}
function latest(storage, transfer = vault, canPersist = () => true, onClear = () => {
}) {
  const key = "dsh.curvo.request.v2", responseKey = "dsh.curvo.response.v2", previous = "dsh.curvo.latest.v1", legacy = "dsh.api-desk.latest.v1", config2 = "dsh.curvo.settings.v1", listeners = /* @__PURE__ */ new Set();
  let scheduled = null, delay, storedResult = null;
  const defaults = {
    timeout: DEFAULT_TIMEOUT,
    remember: true,
    responses: true,
    secrets: false,
    mask: false,
    maskCurl: false
  };
  let prefs = { ...defaults }, ref = null, queue = Promise.resolve(), pending = null, alive = true;
  let state = { text: "", result: null, error: "", busy: false, failed: false, prefs };
  function emit() {
    if (alive) listeners.forEach((fn) => fn());
  }
  const cleanup2 = "dsh.curvo.pending-clear";
  function sync(action2, token, headers) {
    if (action2 === "clear") storage().setItem(cleanup2, token);
    queue = queue.then(async () => {
      await transfer(action2, token, headers);
      if (action2 === "clear" && storage().getItem(cleanup2) === token) storage().removeItem(cleanup2);
    }).catch(() => {
      state = { ...state, failed: true };
      emit();
    });
  }
  function persistResponse() {
    const db = storage(), result = canPersist() && prefs.responses ? state.result : null;
    if (!result) {
      db.removeItem(responseKey);
      storedResult = null;
      return;
    }
    if (result === storedResult) return;
    const output = {
      status: result.status,
      reason: result.reason,
      ms: result.ms,
      bytes: result.bytes,
      truncated: result.truncated,
      raw: result.raw,
      headers: result.headers.split("\n").filter((line) => !sensitive(line.split(":", 1)[0])).join("\n")
    };
    if (prefs.remember && result.request?.url) output.exportStem = exportStem(result.request.url);
    else if (prefs.remember && result.exportStem) output.exportStem = result.exportStem;
    db.setItem(responseKey, JSON.stringify(output));
    storedResult = result;
  }
  function persistRequest(draft, clear = false) {
    const db = storage();
    const { text, form } = draft;
    const parsed = decode(text), f = form || parsed;
    const keep = canPersist() && prefs.remember && !clear;
    if (keep && (!text.trim() || parsed.issue)) {
      if (!prefs.secrets && ref) {
        sync("clear", ref);
        ref = null;
        const saved = JSON.parse(db.getItem(key) || "null");
        if (saved) db.setItem(key, JSON.stringify({ ...saved, ref: null, excluded: true }));
      }
      return;
    }
    const privateRow = ([key2, value]) => sensitive(key2) && value !== placeholder;
    const hidden = keep ? f.headers.filter((row) => enabled(row) && privateRow(row)) : [];
    const clean = keep && hidden.length ? encode({ ...f, headers: f.headers.filter((row) => !privateRow(row)) }) : keep ? text : "";
    const nextRef = hidden.length && prefs.secrets ? ref || crypto.randomUUID() : null;
    const record = { text: clean, ref: nextRef, excluded: !!hidden.length && !nextRef };
    if (nextRef)
      record.secretPositions = f.headers.filter((row) => enabled(row) || !privateRow(row)).flatMap((row, i) => privateRow(row) ? [i] : []);
    if (keep) {
      record.offQuery = inactiveRows(f.query);
      record.offHeaders = inactiveRows(f.headers.filter((row) => !privateRow(row)));
    }
    state.excluded = record.excluded;
    if (ref && !nextRef) sync("clear", ref);
    else if (db.getItem(cleanup2)) sync("clear", db.getItem(cleanup2));
    if (clean) db.setItem(key, JSON.stringify(record));
    else db.removeItem(key);
    ref = nextRef;
    if (ref) sync("save", ref, hidden);
  }
  function cancelWrite() {
    clearTimeout(delay);
    scheduled = null;
  }
  function flush() {
    if (!scheduled) return;
    const draft = scheduled;
    cancelWrite();
    state = { ...state, saving: false };
    try {
      persistRequest(draft);
    } catch {
      state.failed = true;
    }
    emit();
  }
  function persist(clear = false) {
    cancelWrite();
    state.saving = false;
    state.memory = !prefs.remember || !state.text.trim() || !!decode(state.text).issue;
    persistRequest(state, clear);
    persistResponse();
    storage().removeItem(previous);
    storage().removeItem(legacy);
  }
  try {
    const retry = storage().getItem(cleanup2);
    if (retry) sync("clear", retry);
    const stored = JSON.parse(storage().getItem(config2) || "{}");
    for (const k of Object.keys(defaults)) if (typeof stored?.[k] === "boolean") prefs[k] = stored[k];
    prefs.timeout = timeoutSeconds(stored?.timeout);
    if (stored?.temp === true)
      Object.assign(prefs, { remember: false, responses: false, secrets: false });
    const old = storage().getItem(previous) || storage().getItem(legacy);
    const item = JSON.parse(storage().getItem(key) || old || "null");
    const output = JSON.parse(storage().getItem(responseKey) || "null") || item?.result;
    if (prefs.responses && typeof output?.raw === "string" && typeof output.headers === "string") {
      state.result = output;
      state.previousResponse = true;
      if (!old) storedResult = output;
    }
    if (item && typeof item.text === "string") {
      if (prefs.remember) state.text = item.text;
      ref = item.ref || null;
      state.excluded = item.excluded;
      if (state.text && (item.offHeaders?.length || item.offQuery?.length)) {
        const draft = decode(state.text);
        if (!draft.issue) {
          restoreRows(draft.query, item.offQuery);
          if (item.offHeaders?.some(([, k]) => isType([k])))
            draft.headers = draft.headers.filter(enabled);
          restoreRows(draft.headers, item.offHeaders);
          state.form = draft;
        }
      }
      if (ref && prefs.secrets && state.text) {
        if (old) {
          const { result: ignored, ...request } = item;
          storage().setItem(key, JSON.stringify(request));
          persistResponse();
          storage().removeItem(previous);
          storage().removeItem(legacy);
        }
        state.loading = true;
        queue = queue.then(() => transfer("load", ref)).then(({ headers }) => {
          if (!alive) return;
          const f = state.form || decode(state.text);
          if (f.issue) throw Error("invalid");
          headers.forEach((row, i) => {
            const pos = item.secretPositions?.[i];
            if (Number.isInteger(pos) && pos >= 0) f.headers.splice(pos, 0, row);
            else f.headers.push(row);
          });
          state = { ...state, form: f, text: encode(f) };
        }).catch(() => {
          state = { ...state, failed: true };
        }).finally(() => {
          state = { ...state, loading: false };
          emit();
        });
      } else if (old || ref || stored?.temp) persist();
    }
    if (stored?.temp !== void 0) storage().setItem(config2, JSON.stringify(prefs));
  } catch {
    state.failed = true;
  }
  function save(text, result = null, error = "", busy = false, form = state.form, clear = false) {
    const previousResponse = !!result && result === state.result && (state.previousResponse || !!error || busy);
    state = { text, result, previousResponse, error, busy, failed: false, form, prefs };
    try {
      persist(clear);
    } catch {
      state.failed = true;
    }
    emit();
  }
  function edit(text, form) {
    if (pending) return;
    const valid = prefs.remember && !!text.trim() && !decode(text).issue;
    state = {
      ...state,
      previousResponse: !!state.result,
      text,
      form: form || null,
      memory: !valid,
      saving: valid
    };
    if (valid) {
      cancelWrite();
      scheduled = { text, form };
      delay = setTimeout(flush, 350);
    } else if (scheduled) flush();
    emit();
  }
  function updateDraft(next) {
    edit(encode(next), next);
  }
  return {
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    read: () => state,
    restoreSnapshot(snapshot) {
      if (pending) return;
      state = {
        ...state,
        result: snapshot.result,
        previousResponse: snapshot.previousResponse || snapshot.busy
      };
      save(snapshot.text, snapshot.result, snapshot.error, false, snapshot.form || null);
    },
    refreshStorage() {
      storedResult = null;
      save(state.text, state.result, state.error, state.busy);
    },
    discard() {
      pending?.abort();
      pending = null;
      save("", null, "", false, null, true);
      alive = false;
      listeners.clear();
    },
    flush,
    settled: () => {
      flush();
      return queue;
    },
    reset() {
      if (state.loading || pending) return;
      prefs = { ...defaults };
      state = { ...state, prefs, failed: false };
      try {
        persist();
        storage().removeItem(config2);
      } catch {
        state.failed = true;
      }
      emit();
    },
    configure(k, value) {
      if (state.loading || pending || !Object.hasOwn(defaults, k)) return;
      if (k === "timeout" && !validTimeout(value)) return;
      prefs = { ...prefs, [k]: value };
      if (!prefs.remember) {
        prefs.secrets = false;
        storedResult = null;
      }
      state = { ...state, prefs, failed: false };
      try {
        if (k !== "timeout") persist();
        storage().setItem(config2, JSON.stringify(prefs));
      } catch {
        state.failed = true;
      }
      emit();
    },
    edit,
    clear() {
      if (pending) return;
      onClear();
      save("", null, "", false, null, true);
    },
    toggleRows(form, name, on, index) {
      const rows = form[name].map((row, i) => {
        if (index !== void 0 && i !== index) return row;
        if (name === "headers" && isManaged(row[0])) return row;
        if (!on) return copyPair(row, [row[0], row[1], false]);
        if (name === "headers" && isType(row) && !row[1].trim()) return [row[0], types.formData];
        return copyPair(row, row.slice(0, 2));
      });
      updateDraft(
        name === "query" ? { ...form, query: rows, url: withParams(form.url, rows) } : { ...form, headers: rows }
      );
    },
    setType(form, type) {
      updateDraft({ ...form, headers: typedHeaders(form.headers, type) });
    },
    formatBody(form) {
      if (pending) return;
      const body = format(form.body);
      if (!body || body === form.body) return;
      updateDraft({ ...form, body });
    },
    start() {
      if (pending || !state.text.trim()) return;
      pending = new AbortController();
      save(state.text, state.result, "", true);
      return pending;
    },
    finish(ac, result, error) {
      if (ac !== pending) return;
      pending = null;
      save(state.text, result ?? state.result, error);
    },
    cancel() {
      pending?.abort();
    },
    dispose() {
      alive = false;
      flush();
      pending?.abort();
      pending = null;
      listeners.clear();
    }
  };
}

// src/client/tabPersistence.js
var DATABASE = "dsh.curvo.tabs.v1";
var STORE = "records";
var INDEX = "index";
function copyIndex(index) {
  if (!index || !Array.isArray(index.tabs) || !index.tabs.length) return null;
  const ids = /* @__PURE__ */ new Set();
  const tabs = index.tabs.map(({ id: id2, title, tab, view, draftId }) => {
    if (typeof id2 !== "string" || !id2 || ids.has(id2)) throw Error("Invalid Curvo tab ID");
    ids.add(id2);
    return {
      id: id2,
      title,
      tab,
      view,
      ...typeof draftId === "string" && /^[a-f0-9]{64}$/.test(draftId) ? { draftId } : {}
    };
  });
  return { tabs, active: ids.has(index.active) ? index.active : tabs[0].id };
}
function openDatabase(factory) {
  return new Promise((resolve, reject) => {
    const request = factory.open(DATABASE, 1);
    let blocked = false;
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onsuccess = () => {
      if (blocked) request.result.close();
      else resolve(request.result);
    };
    request.onerror = () => reject(request.error);
    request.onblocked = () => {
      blocked = true;
      reject(Error("Curvo tab storage upgrade blocked"));
    };
  });
}
function transaction(db, mode2, run) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, mode2);
    let request;
    tx.oncomplete = () => resolve(request?.result);
    tx.onabort = () => reject(tx.error || Error("Curvo tab storage aborted"));
    try {
      request = run(tx.objectStore(STORE));
    } catch (error) {
      tx.abort();
      reject(error);
    }
  });
}
async function openTabStorage({
  onError,
  factory = globalThis.indexedDB,
  keyRange = globalThis.IDBKeyRange
} = {}) {
  if (!factory || !keyRange) throw Error("IndexedDB unavailable");
  const db = await openDatabase(factory);
  const rows = /* @__PURE__ */ new Map();
  const dirtyKeys = /* @__PURE__ */ new WeakMap();
  const pending = /* @__PURE__ */ new Set();
  let index = null, disposed = false, failed = false;
  function values(id2) {
    if (!rows.has(id2)) rows.set(id2, /* @__PURE__ */ new Map());
    return rows.get(id2);
  }
  try {
    for (const record of await transaction(db, "readonly", (store) => store.getAll())) {
      if (record.index) index = copyIndex(record.index);
      else if (typeof record.id === "string" && typeof record.key === "string" && typeof record.value === "string") {
        values(record.id).set(record.key, record.value);
      }
    }
  } catch (error) {
    db.close();
    throw error;
  }
  db.onversionchange = () => db.close();
  function write(run, invalidate) {
    if (disposed) return;
    const job = transaction(db, "readwrite", run).catch((error) => {
      failed = true;
      invalidate?.();
      if (!disposed) onError?.(error);
    }).finally(() => pending.delete(job));
    pending.add(job);
  }
  async function settled() {
    while (pending.size) await Promise.all([...pending]);
    const ok = !failed;
    failed = false;
    return ok;
  }
  function writeIndex(store, next) {
    if (next) store.put({ index: next }, INDEX);
    else store.delete(INDEX);
  }
  return {
    getIndex: () => copyIndex(index),
    setIndex(next) {
      if (disposed) return;
      const snapshot = copyIndex(next);
      index = snapshot;
      write((store) => writeIndex(store, snapshot));
    },
    forTab(id2) {
      if (typeof id2 !== "string" || !id2) throw Error("Invalid Curvo tab ID");
      const data = values(id2);
      if (!dirtyKeys.has(data)) dirtyKeys.set(data, /* @__PURE__ */ new Set());
      const dirty = dirtyKeys.get(data);
      const live = () => !disposed && rows.get(id2) === data;
      return {
        getItem: (key) => live() ? data.get(key) ?? null : null,
        setItem(key, value) {
          if (!live()) return;
          value = String(value);
          if (data.get(key) === value && !dirty.has(key)) return;
          data.set(key, value);
          dirty.delete(key);
          write(
            (store) => store.put({ id: id2, key, value }, [id2, key]),
            () => dirty.add(key)
          );
        },
        removeItem(key) {
          if (!live() || !data.delete(key) && !dirty.has(key)) return;
          dirty.delete(key);
          write(
            (store) => store.delete([id2, key]),
            () => dirty.add(key)
          );
        }
      };
    },
    remove(id2) {
      if (disposed) return;
      rows.get(id2)?.clear();
      rows.delete(id2);
      const pos = index?.tabs.findIndex((tab) => tab.id === id2) ?? -1;
      if (pos >= 0) {
        const tabs = index.tabs.filter((tab) => tab.id !== id2);
        const active = index.active === id2 ? (tabs[pos] ?? tabs[pos - 1])?.id : index.active;
        index = tabs.length ? { active, tabs } : null;
      }
      const snapshot = index;
      write((store) => {
        store.delete(keyRange.bound([id2], [id2, []], false, true));
        if (pos >= 0) writeIndex(store, snapshot);
      });
    },
    clear(next = null) {
      if (disposed) return;
      const snapshot = copyIndex(next);
      for (const data of rows.values()) data.clear();
      rows.clear();
      index = snapshot;
      write((store) => {
        store.clear();
        if (snapshot) writeIndex(store, snapshot);
      });
    },
    settled,
    dispose() {
      if (!disposed) {
        disposed = true;
        for (const data of rows.values()) data.clear();
        rows.clear();
        db.close();
      }
      return settled();
    }
  };
}

// src/client/workspace.js
var config = "dsh.curvo.settings.v1";
var mode = "dsh.curvo.restore-tabs";
var journal = "dsh.curvo.tabs-migration";
var cleanup = "dsh.curvo.pending-clear";
var anchorKey = "dsh.curvo.single-id";
var dataKeys = [
  "dsh.curvo.request.v2",
  "dsh.curvo.response.v2",
  "dsh.curvo.latest.v1",
  "dsh.api-desk.latest.v1"
];
var validId = (id2) => id2 === "primary" || /^[a-f0-9-]{36}$/.test(id2);
function autoTitle(url, fallback) {
  try {
    const u = new URL(url);
    const parts = u.pathname.split("/").filter((s) => s && !/^(api|v\d+)$/i.test(s)).slice(-2);
    return parts.map((s) => s.length > 28 || sensitive(s) || s.includes("@") ? "…" : s).join("/") || u.hostname || fallback;
  } catch {
    return fallback;
  }
}
var splitKey = "dsh.curvo.split.v1";
function sharedLayout(local) {
  const layout = {
    wrap: true,
    part: 40,
    savePart() {
      try {
        if (layout.part === 40) local.removeItem(splitKey);
        else local.setItem(splitKey, String(layout.part));
      } catch {
      }
    }
  };
  try {
    const part = Number(local.getItem(splitKey));
    if (part >= 18 && part <= 72) layout.part = part;
  } catch {
  }
  return layout;
}
function createWorkspace({ local, transfer = vault, open = openTabStorage }) {
  let tabs = [], active, anchor = "primary", db, restore = false, failed = false, disposed = false, loading = true, migrating = false, unavailable = false;
  let snapshot = { loading: true }, undo = null, undoTimer, placeholder2;
  const listeners = /* @__PURE__ */ new Set(), shared = sharedLayout(local), pendingCleanup = /* @__PURE__ */ new Set();
  const notify = () => {
    if (disposed) return;
    snapshot = {
      tabs: [...tabs],
      active,
      restore,
      loading,
      failed,
      undo: !!undo,
      shared,
      available: !!db && !unavailable,
      unavailable,
      running: tabs.filter((x) => x.store.read().busy).length,
      migrating,
      locked: unavailable || migrating || tabs.some((x) => x.store.read().busy || x.store.read().loading)
    };
    listeners.forEach((fn) => fn());
  };
  function fail2() {
    failed = true;
    notify();
  }
  async function retryClosedTabs(liveIds) {
    const jobs = [];
    for (let i = 0; i < local.length; i++) {
      const key = local.key(i);
      if (key !== cleanup && !key?.startsWith(cleanup + ".")) continue;
      const id2 = key === cleanup ? "primary" : key.slice((cleanup + ".").length);
      if (!validId(id2) || liveIds.has(id2)) continue;
      const ref = local.getItem(key);
      if (ref) jobs.push({ id: id2, ref, key });
    }
    await Promise.all(
      jobs.map(async ({ id: id2, ref, key }) => {
        try {
          await transfer("clear", ref, void 0, id2);
          if (local.getItem(key) === ref) local.removeItem(key);
        } catch {
          fail2();
        }
      })
    );
  }
  function saveIndex() {
    if (restore)
      db.setIndex({
        active,
        tabs: tabs.map(({ id: id2, title, tab, view, draftId, store }) => ({
          id: id2,
          title,
          tab,
          view,
          ...draftId && store.read().prefs.remember ? { draftId } : {}
        }))
      });
  }
  function changed() {
    saveIndex();
    notify();
  }
  function storage(id2) {
    const access = (op, key, val) => {
      if (key === config) return local[op](key, val);
      if (unavailable) return null;
      if (key === "dsh.curvo.pending-clear")
        return local[op](id2 === "primary" ? key : key + "." + id2, val);
      if (restore) return db.forTab(id2)[op](key, val);
      if (id2 === anchor) return local[op](key, val);
      return null;
    };
    return {
      getItem: (k) => access("getItem", k),
      setItem: (k, v) => access("setItem", k, v),
      removeItem: (k) => access("removeItem", k)
    };
  }
  function make(meta = {}) {
    const id2 = meta.id || crypto.randomUUID(), adapter = storage(id2);
    const store = latest(
      () => adapter,
      async (op, ref, headers) => {
        if (op === "save" && migrating) {
          await migration;
          if (disposed || !restore && id2 !== anchor) return;
        }
        return transfer(op, ref, headers, id2);
      },
      () => !unavailable && (restore || id2 === anchor),
      () => {
        if (entry.draftId) {
          delete entry.draftId;
          saveIndex();
        }
      }
    );
    const entry = {
      id: id2,
      store,
      draftId: store.read().text && store.read().prefs.remember ? meta.draftId : void 0,
      title: meta.title || "",
      tab: meta.tab || "curl",
      view: meta.view || "pretty",
      ui: {},
      responseRevision: 0,
      cursor: {},
      unread: null
    };
    let wasBusy = false, previousResult = store.read().result;
    function update() {
      const state = store.read();
      if (wasBusy && !state.busy && state.result && state.result !== previousResult && !state.error) {
        entry.ui = {};
        entry.responseRevision++;
        entry.view = "pretty";
        saveIndex();
      }
      previousResult = state.result;
      if (wasBusy && !state.busy && active !== id2)
        entry.unread = state.error || state.result?.status >= 400 ? "error" : "ok";
      wasBusy = state.busy;
      const form = state.form || decode(state.text);
      entry.method = form.method;
      entry.url = form.url;
      if (tabs.includes(entry)) notify();
    }
    store.subscribe(update);
    update();
    return entry;
  }
  const current = () => tabs.find((x) => x.id === active);
  function select(id2) {
    const tab = tabs.find((x) => x.id === id2);
    if (!tab) return;
    active = id2;
    tab.unread = null;
    changed();
  }
  function add(source) {
    if (tabs.length >= 10) return "rtLimit";
    let draft;
    if (source) {
      const { form, text } = source.store.read(), f = form || decode(text);
      if (f.issue) return "invalid";
      draft = {
        ...f,
        headers: f.headers.filter(([k]) => !sensitive(k)).map((row) => row.slice()),
        query: f.query.map((row) => copyPair(row, row.slice()))
      };
    }
    const tab = make();
    if (!source && !restore && !unavailable && !anchor) adopt(tab);
    tab.focus = true;
    if (source?.title) tab.title = source.title + " (2)";
    tabs.splice(source ? tabs.indexOf(source) + 1 : tabs.length, 0, tab);
    if (draft && source.store.read().text) tab.store.edit(encode(draft), draft);
    select(tab.id);
  }
  function forgetUndo() {
    clearTimeout(undoTimer);
    undo = null;
    placeholder2 = null;
  }
  function retire(entry) {
    entry.store.discard();
    if (restore) db.remove(entry.id);
    const job = entry.store.settled().then(() => {
      if (entry.store.read().failed) fail2();
    }).finally(() => pendingCleanup.delete(job));
    pendingCleanup.add(job);
  }
  function close(ids) {
    const removed = tabs.filter((x) => ids.includes(x.id));
    if (!removed.length || removed.some((x) => x.store.read().loading)) return;
    forgetUndo();
    const pos = tabs.findIndex((x) => x.id === active);
    undo = {
      active,
      owner: !restore && ids.includes(anchor) ? anchor : null,
      entries: removed.map((x) => ({
        id: x.id,
        draftId: x.draftId,
        pos: tabs.indexOf(x),
        title: x.title,
        tab: x.tab,
        view: x.view,
        ui: x.ui,
        state: x.store.read()
      }))
    };
    tabs = tabs.filter((x) => !ids.includes(x.id));
    removed.forEach(retire);
    if (!tabs.length) {
      placeholder2 = make();
      tabs.push(placeholder2);
    }
    if (!current()) active = tabs[Math.min(pos, tabs.length - 1)].id;
    current().unread = null;
    if (undo.owner) anchor = null;
    if (placeholder2 && !restore && !unavailable && !anchor) adopt(placeholder2);
    undoTimer = setTimeout(() => {
      forgetUndo();
      notify();
    }, 5e3);
    changed();
  }
  function adopt(entry) {
    anchor = entry.id;
    try {
      local.setItem(anchorKey, anchor);
      entry.store.refreshStorage();
    } catch {
      fail2();
    }
  }
  function reopen() {
    if (!undo) return;
    const blank = placeholder2 && tabs.includes(placeholder2) && !placeholder2.store.read().text && !placeholder2.store.read().busy && !placeholder2.store.read().result && !placeholder2.title;
    if (tabs.length + undo.entries.length - (blank ? 1 : 0) > 10) return "rtLimit";
    if (blank) {
      tabs = tabs.filter((x) => x !== placeholder2);
      retire(placeholder2);
    }
    let selected, restoredOwner;
    for (const item of undo.entries) {
      const entry = make({ title: item.title, tab: item.tab, view: item.view });
      if (item.draftId && !tabs.some((x) => x.draftId === item.draftId)) entry.draftId = item.draftId;
      entry.ui = item.ui;
      tabs.splice(item.pos, 0, entry);
      entry.store.restoreSnapshot(item.state);
      if (item.id === undo.owner) restoredOwner = entry;
      if (!selected || item.id === undo.active) selected = entry;
    }
    if (restoredOwner && !restore && !unavailable && !tabs.some((x) => x.id === anchor)) {
      adopt(restoredOwner);
    }
    forgetUndo();
    select(selected.id);
  }
  let migration = Promise.resolve();
  function removeSingle() {
    for (const key of dataKeys) local.removeItem(key);
  }
  async function removeMulti() {
    db.clear();
    if (!await db.settled()) throw Error("Tab storage cleanup failed");
  }
  function finishMigration(task) {
    migrating = true;
    migration = task.catch(fail2).finally(() => {
      migrating = false;
      notify();
    });
  }
  function setRestore(next) {
    if (!db || next === restore) return;
    failed = false;
    tabs.forEach((x) => x.store.flush());
    if (next) {
      local.setItem(journal, "enabling");
      if (anchor) {
        const dest = db.forTab(anchor);
        for (const k of dataKeys) {
          const value = local.getItem(k);
          if (value) dest.setItem(k, value);
        }
      }
      restore = true;
      tabs.forEach((x) => x.store.refreshStorage());
      saveIndex();
      finishMigration(
        db.settled().then(async (ok) => {
          if (disposed) return;
          try {
            if (!ok || tabs.some((x) => x.store.read().failed)) throw Error("Migration failed");
            local.setItem(mode, "1");
            removeSingle();
            local.removeItem(journal);
          } catch {
            if (local.getItem(mode) !== "1") {
              restore = false;
              tabs.forEach((x) => x.store.refreshStorage());
              await removeMulti();
              local.removeItem(journal);
            }
            fail2();
          }
        })
      );
    } else {
      let put = function(k, value) {
        if (value === null || value === void 0) local.removeItem(k);
        else local.setItem(k, value);
      };
      const src = db.forTab(active);
      const before = [...dataKeys, anchorKey].map((k) => [k, local.getItem(k)]);
      const retired = tabs.filter((x) => x.id !== active).flatMap(({ id: id2 }) => {
        const record = JSON.parse(db.forTab(id2).getItem(dataKeys[0]) || "null");
        return record?.ref ? [[id2, record.ref]] : [];
      });
      local.setItem(journal, JSON.stringify({ retired }));
      try {
        for (const k of dataKeys) put(k, src.getItem(k));
        local.setItem(anchorKey, active);
        local.setItem(mode, "0");
      } catch (error) {
        for (const [k, v] of before) put(k, v);
        local.removeItem(journal);
        throw error;
      }
      anchor = active;
      restore = false;
      for (const [id2, ref] of retired)
        local.setItem(id2 === "primary" ? cleanup : cleanup + "." + id2, ref);
      tabs.forEach((x) => x.store.refreshStorage());
      finishMigration(removeMulti().then(() => local.removeItem(journal)));
    }
    notify();
  }
  function configure(k, value) {
    if (snapshot.locked) return;
    try {
      if (k === "restoreTabs") return setRestore(value);
      if (k === "reset") {
        shared.part = 40;
        shared.savePart();
      }
      if (k === "reset" || k === "secrets" || k === "remember" || k === "responses") forgetUndo();
      for (const x of tabs) {
        if (k === "reset") x.store.reset();
        else x.store.configure(k, value);
      }
      if (k === "reset" && !restore) setRestore(true);
      changed();
    } catch {
      migrating = false;
      fail2();
    }
  }
  async function clearLocal() {
    if (loading || disposed || snapshot.locked || !db) return false;
    migrating = true;
    failed = false;
    forgetUndo();
    notify();
    try {
      const retired = tabs.slice();
      for (const tab of retired) tab.store.discard();
      const blank = make();
      anchor = active = blank.id;
      tabs = [blank];
      db.clear(
        restore ? { active, tabs: [{ id: active, title: "", tab: "curl", view: "pretty" }] } : null
      );
      notify();
      removeSingle();
      if (restore) local.removeItem(anchorKey);
      else local.setItem(anchorKey, anchor);
      await Promise.all([...pendingCleanup, ...retired.map((tab) => tab.store.settled())]);
      if (retired.some((tab) => tab.store.read().failed)) fail2();
      await retryClosedTabs(/* @__PURE__ */ new Set());
      if (!await db.settled()) fail2();
      if (!failed) local.removeItem(journal);
      return !failed;
    } catch {
      fail2();
      return false;
    } finally {
      migrating = false;
      notify();
    }
  }
  const ready = (async () => {
    try {
      db = await open({ onError: fail2 });
    } catch {
      failed = true;
    }
    if (disposed) {
      db?.dispose();
      return;
    }
    try {
      const previous = local.getItem(anchorKey);
      if (validId(previous)) anchor = previous;
      const index = db?.getIndex();
      const choice = local.getItem(mode);
      const multi = choice === "1";
      const phase = local.getItem(journal);
      if (multi && (!index?.tabs.length || index.tabs.length > 10 || !index.tabs.every((x) => validId(x.id)))) {
        unavailable = true;
        failed = true;
      } else if (multi) {
        if (phase) {
          removeSingle();
          local.removeItem(journal);
        }
        restore = true;
        active = index.active;
        tabs = index.tabs.map(make);
      } else if (db && (phase || index)) {
        if (phase?.startsWith("{")) {
          for (const [id2, ref] of JSON.parse(phase).retired) {
            if (validId(id2) && id2 !== anchor)
              local.setItem(id2 === "primary" ? cleanup : cleanup + "." + id2, ref);
          }
        }
        await removeMulti();
        local.removeItem(journal);
      }
      if (disposed) return;
      if (db && choice == null && !previous && !phase && !index) {
        try {
          local.setItem(journal, "enabling");
          const dest = db.forTab(anchor);
          for (const k of dataKeys) {
            const value = local.getItem(k);
            if (value) dest.setItem(k, value);
          }
          db.setIndex({ active: anchor, tabs: [{ id: anchor, title: "", tab: "curl", view: "pretty" }] });
          if (!await db.settled() || disposed) throw Error("Unable to initialize tabs");
          local.setItem(mode, "1");
          restore = true;
          removeSingle();
          local.removeItem(journal);
        } catch {
          failed = true;
          if (!restore && !disposed) {
            await removeMulti();
            local.removeItem(journal);
          }
        }
      }
      if (disposed) return;
      if (!unavailable) await retryClosedTabs(new Set(tabs.length ? tabs.map((x) => x.id) : [anchor]));
    } catch {
      failed = true;
      unavailable = true;
    }
    if (disposed) return;
    if (!tabs.length) {
      active = anchor;
      tabs = [make({ id: anchor })];
    }
    loading = false;
    notify();
  })();
  return {
    ready,
    read: () => snapshot,
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    select,
    add,
    openDraft(draftId, draft) {
      if (disposed || loading || migrating) return "draftWait";
      const existing = tabs.find((x) => x.draftId === draftId);
      if (existing) return select(existing.id);
      if (tabs.length >= 10) return "rtLimit";
      const tab = make({ title: draft.title });
      tab.draftId = draftId;
      tab.store.edit(draft.text);
      tabs.push(tab);
      select(tab.id);
    },
    close,
    reopen,
    clearLocal,
    configure,
    rename(id2, title) {
      const x = tabs.find((x2) => x2.id === id2);
      if (x) {
        x.title = title.trim().slice(0, 80);
        changed();
      }
    },
    move(id2, target) {
      const i = tabs.findIndex((x) => x.id === id2), j = tabs.findIndex((x) => x.id === target);
      if (i >= 0 && j >= 0 && i !== j) {
        tabs.splice(j, 0, ...tabs.splice(i, 1));
        changed();
      }
    },
    view(entry, field, value) {
      if (tabs.includes(entry) && entry[field] !== value) {
        entry[field] = value;
        changed();
      }
    },
    current,
    canPersist: (entry) => !unavailable && (restore || entry.id === anchor),
    start(entry) {
      if (!tabs.includes(entry) || snapshot.running >= 5) return null;
      return entry.store.start();
    },
    flush() {
      tabs.forEach((x) => x.store.flush());
    },
    async settled() {
      await migration;
      await Promise.all([...tabs.map((x) => x.store.settled()), ...pendingCleanup]);
      await db?.settled();
    },
    dispose() {
      disposed = true;
      forgetUndo();
      listeners.clear();
      tabs.forEach((x) => x.store.dispose());
      db?.dispose();
    }
  };
}

// src/client/samples.js
var samples = {
  get: "curl 'https://jsonplaceholder.typicode.com/posts/1' -H 'Accept: application/json'"
};

// src/client/tabs.css
var tabs_default = ".apd .request-tabs {\n  display: flex;\n  align-items: center;\n  min-width: 0;\n  height: 32px;\n  gap: 3px;\n}\n.apd .request-tabs .rt-list {\n  margin-left: auto;\n}\n.apd .rt-rail {\n  display: flex;\n  align-items: stretch;\n  min-width: 0;\n  height: 100%;\n  overflow-x: auto;\n  overflow-y: hidden;\n  scrollbar-width: none;\n  overscroll-behavior-x: contain;\n}\n.apd .rt-rail::-webkit-scrollbar {\n  display: none;\n}\n.apd .rt-item {\n  display: flex;\n  align-items: center;\n  flex: none;\n  min-width: 110px;\n  max-width: 180px;\n  position: relative;\n  padding: 0 4px 0 0;\n  user-select: none;\n  color: var(--dim);\n  border-radius: 7px;\n  transition: background-color var(--ease);\n}\n.apd .rt-item::before {\n  content: '';\n  position: absolute;\n  right: 0;\n  top: 8px;\n  bottom: 8px;\n  width: 1px;\n  background: var(--line);\n  pointer-events: none;\n}\n.apd .rt-item.current {\n  color: var(--ink);\n  background: color-mix(in srgb, var(--ink) 9%, var(--dsw-alias-bg-base));\n}\n.apd .rt-item:not(.current):hover {\n  background: color-mix(in srgb, var(--ink) 5%, var(--dsw-alias-bg-base));\n}\n.apd .rt-item.current::before,\n.apd .rt-item:has(+ .current)::before {\n  opacity: 0;\n}\n.apd .rt-item.target {\n  background: var(--tint);\n  outline: 1px dashed var(--blue);\n  outline-offset: -2px;\n}\n.apd .rt-item .rt-tab,\n.apd .rt-item .rt-tab:hover:not(:disabled) {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  flex: 1;\n  min-width: 0;\n  height: 100%;\n  padding: 0 3px 0 10px;\n  color: inherit;\n  background: transparent;\n  font: 400 12px/1.5 system-ui;\n}\n.apd .rt-name {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  flex: 1;\n  text-align: left;\n}\n.apd .request-tabs [data-verb] {\n  font-size: 11px;\n  font-weight: 600;\n  flex: none;\n}\n.apd .rt-item input {\n  width: 144px;\n  margin-left: 5px;\n  border-radius: 5px;\n  outline: 1px solid var(--blue);\n  outline-offset: -1px;\n  padding: 3px 6px;\n  font-size: 12px;\n}\n.apd .request-tabs .rt-tool,\n.apd .request-tabs .rt-close {\n  display: grid;\n  place-items: center;\n  padding: 0;\n  width: 28px;\n  height: 28px;\n  color: var(--dim);\n}\n.apd .request-tabs .rt-close {\n  width: 20px;\n  height: 20px;\n  opacity: 0;\n}\n.apd .rt-item:is(:hover, :focus-within, .current) .rt-close {\n  opacity: 1;\n}\n@media (hover: none) {\n  .apd .request-tabs .rt-close {\n    opacity: 1;\n  }\n}\n.apd .rt-status {\n  display: inline-flex;\n  align-items: center;\n  flex: none;\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: var(--dsw-alias-state-success-primary);\n}\n.apd .rt-status.rtError {\n  background: var(--dsw-alias-state-error-primary);\n}\n.apd .rt-menu {\n  position: fixed;\n  inset: auto;\n  margin: 0;\n  padding: 5px;\n  width: min(235px, calc(100vw - 16px));\n  max-height: calc(100vh - 16px);\n  overflow: auto;\n  overscroll-behavior: contain;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 11px;\n  background: var(--paper);\n  box-shadow: 0 6px 24px color-mix(in srgb, var(--ink) 14%, transparent);\n  color: var(--ink);\n  font: inherit;\n}\n.apd .rt-menu button {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  width: 100%;\n}\n.apd .rt-menu button.rt-separate {\n  position: relative;\n  margin-top: 9px;\n}\n.apd .rt-menu button.rt-separate::before {\n  content: '';\n  position: absolute;\n  inset: -5px 6px auto;\n  height: 1px;\n  background: var(--line);\n}\n.apd .rt-menu button:focus-visible {\n  outline-offset: -1px;\n  outline-width: 1px;\n}\n";

// src/client/verbs.css
var verbs_default = ":is(.apd, .curvo-draft) [data-verb='GET'] {\n  --verb: #137951;\n}\n:is(.apd, .curvo-draft) [data-verb='POST'] {\n  --verb: #a35f05;\n}\n:is(.apd, .curvo-draft) [data-verb='PUT'] {\n  --verb: #225fc4;\n}\n:is(.apd, .curvo-draft) [data-verb='PATCH'] {\n  --verb: #8252b9;\n}\n:is(.apd, .curvo-draft) [data-verb='DELETE'] {\n  --verb: #c13242;\n}\n:is(.apd, .curvo-draft) [data-verb='HEAD'] {\n  --verb: #087780;\n}\n:is(.apd, .curvo-draft) [data-verb='OPTIONS'] {\n  --verb: #a33877;\n}\n:is(.apd, .curvo-draft)[data-scheme='dark'] [data-verb] {\n  color: color-mix(in srgb, var(--verb) 46%, var(--dsw-alias-label-primary));\n}\n";

// src/client/Panel.js
var css = main_default + "\n" + tabs_default + "\n" + verbs_default;
function Panel(props) {
  const { workspace, t } = props;
  const snapshot = (0, import_react11.useSyncExternalStore)(workspace.subscribe, workspace.read);
  if (snapshot.loading) return (0, import_react11.createElement)("div", { role: "status" }, t("loading"));
  return (0, import_react11.createElement)(Workbench, { ...props, snapshot, entry: workspace.current() });
}
function Workbench({ useTheme, useSessions, t, workspace, snapshot, entry, ctx }) {
  const [preview, setPreview] = (0, import_react11.useState)(null);
  const sessions = useSessions((s) => s.byId);
  function share(data) {
    const target = ctx.uiSession?.adapter?.current?.getSnapshot();
    if (!target?.key || !target.props?.inputActions) return notify("shareUnavailable", "", true);
    const snapshot2 = snapshotQuote(data, result?.quoteSource);
    if (snapshot2.error) return notify(snapshot2.error, "", true);
    setPreview({ target, name: sessions[target.key]?.displayTitle || target.key, snapshot: snapshot2 });
  }
  const { store } = entry;
  const scheme = useTheme((snapshot2) => snapshot2.active.colorScheme);
  (0, import_react11.useSyncExternalStore)(
    (fn) => ctx.locale.subscribe(fn),
    () => ctx.locale.getSnapshot()
  );
  const { text, form, result, previousResponse, error, busy, failed, prefs, loading, excluded } = (0, import_react11.useSyncExternalStore)(store.subscribe, store.read);
  const warning = snapshot.unavailable ? "tabMemoryOnly" : snapshot.failed ? "tabStorageFail" : failed ? "failed" : excluded && workspace.canPersist(entry) ? "redacted" : null;
  const limits = t("limits").replace("%s", String(prefs.timeout));
  (0, import_react11.useEffect)(() => () => store.flush(), [store]);
  const [settings, setSettings] = (0, import_react11.useState)(false), [revealedId, setRevealedId] = (0, import_react11.useState)(null);
  const reveal = revealedId === entry.id;
  const setReveal = (show) => setRevealedId(show ? entry.id : null);
  const [full, maximize] = (0, import_react11.useState)(false);
  const f = (0, import_react11.useMemo)(() => form || decode(text), [form, text]);
  const masked = prefs.mask && !reveal, privateCurl = !!text && (f.headers.some(([k]) => sensitive(k)) || !!f.issue && /(cookie|authorization|token|api[-_]?key|secret|password|(?:^|\s)-b)/i.test(text));
  const { tab, view } = entry;
  const setTab = (value) => workspace.view(entry, "tab", value);
  const setView = (value) => workspace.view(entry, "view", value);
  const [wrap, setWrap] = (0, import_react11.useState)(snapshot.shared.wrap), [note, setNote] = (0, import_react11.useState)("");
  (0, import_react11.useEffect)(() => {
    snapshot.shared.wrap = wrap;
  }, [wrap]);
  const [confirmIds, askClose] = (0, import_react11.useState)(null);
  const addressRef = (0, import_react11.useRef)(null);
  (0, import_react11.useEffect)(() => {
    if (entry.focus && addressRef.current) {
      addressRef.current.focus();
      entry.focus = false;
    }
  }, [entry, settings, loading]);
  const pretty = (0, import_react11.useMemo)(() => result && !result.truncated ? format(result.raw) : null, [result]);
  const bodyPretty = (0, import_react11.useMemo)(() => format(f.body), [f.body]);
  const active = view === "pretty" && !pretty ? "raw" : view, content = active === "pretty" ? pretty : result?.[active];
  const spec = (0, import_react11.useMemo)(() => exportSpec(result, active), [result, active]);
  const [toast, setToast] = (0, import_react11.useState)(null);
  const timer = (0, import_react11.useRef)(), sequence = (0, import_react11.useRef)(0);
  (0, import_react11.useEffect)(
    () => () => {
      sequence.current++;
      clearTimeout(timer.current);
    },
    []
  );
  function notify(key, detail = "", failed2 = false) {
    clearTimeout(timer.current);
    setToast({ key, detail, failed: failed2 });
    timer.current = setTimeout(() => setToast(null), detail || failed2 ? 3500 : 2200);
  }
  const feedback = toast && (0, import_react11.createElement)(
    "div",
    { className: "curvo-toast", role: toast.failed ? "alert" : "status", "aria-atomic": true },
    (0, import_react11.createElement)(
      "svg",
      {
        className: toast.failed ? "bad" : "good",
        width: 15,
        height: 15,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 2.5,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": true
      },
      (0, import_react11.createElement)("path", { d: toast.failed ? "M12 5v9m0 5v.1" : glyphs.started })
    ),
    (0, import_react11.createElement)("div", null, t(toast.key), toast.detail && (0, import_react11.createElement)("small", null, toast.detail))
  );
  const space = (0, import_react11.createElement)("span", { className: "space" });
  const button = action.bind(null, t);
  const warn = (key) => setNote(key);
  function edit(s, next) {
    store.edit(s, next);
    warn("");
  }
  function clearAll() {
    entry.ui = {};
    entry.cursor = {};
    store.clear();
    workspace.rename(entry.id, "");
    maximize(false);
    setTab("curl");
    setReveal(false);
    setView("pretty");
    warn("");
    setToast(null);
  }
  function change(delta) {
    const next = { ...f, ...delta };
    edit(encode(next), next);
  }
  function importCurl(s) {
    edit(s);
    setTab("curl");
    if (!s || !text) setReveal(false);
  }
  async function run() {
    if (busy || confirmIds || snapshot.migrating) return;
    if (f.issue) {
      setTab("curl");
      return warn(f.issue);
    }
    if (!f.url) return warn("urlError");
    if (f.headers.some(missingCredential)) {
      maximize(false);
      setTab("requestHeaders");
      return warn("missingCredential");
    }
    if (f.headers.filter(enabled).some(([k, v]) => !k.trim() && v)) {
      setTab("requestHeaders");
      return warn("missing");
    }
    if ((f.body || f.explicit) && ["GET", "HEAD"].includes(f.method)) {
      setTab("requestBody");
      return warn("method");
    }
    const ac = workspace.start(entry);
    if (!ac) return notify("concurrentLimit", "", true);
    const quoteSource = responseSource(f.method, f.url, entry.title);
    warn("");
    try {
      const r = await fetch("/curvo/send", {
        method: "POST",
        headers: { "X-Curvo": "send", "X-Curvo-Timeout": String(prefs.timeout) },
        body: text,
        signal: ac.signal
      });
      const data = await r.json();
      if (ac.signal.aborted) return store.finish(ac, null, t("stopped"));
      if (!r.ok || data.error)
        store.finish(
          ac,
          null,
          t(data.error || "network").replace("%s", String(prefs.timeout)) + " " + (data.code || "")
        );
      else store.finish(ac, { ...data, exportStem: exportStem(f.url), quoteSource });
    } catch {
      store.finish(ac, null, t(ac.signal.aborted ? "stopped" : "network"));
    }
  }
  async function copy(value, key) {
    const id2 = ++sequence.current;
    try {
      await navigator.clipboard.writeText(value);
      if (id2 !== sequence.current || workspace.current() !== entry) return false;
      if (key) notify(key);
      return true;
    } catch {
      if (id2 === sequence.current && workspace.current() === entry) notify("manual", "", true);
      return false;
    }
  }
  function download(e) {
    if (!content || spec.blocked) return;
    sequence.current++;
    try {
      const filename = exportName(result.request?.url, active, spec.ext, /* @__PURE__ */ new Date(), result.exportStem);
      const bytes = downloadText(e.currentTarget.ownerDocument, content, filename);
      notify("started", `${filename} · ${byteSize(bytes)}`);
    } catch {
      notify("downloadError", "", true);
    }
  }
  const titles = /* @__PURE__ */ new Set();
  const tabs = snapshot.tabs.map((x) => {
    const base = x.title || autoTitle(x.url, t("rtNew"));
    let title = base, n = 2;
    while (titles.has(title)) title = `${base} (${n++})`;
    titles.add(title);
    return { id: x.id, title, method: x.method, busy: x.store.read().busy, unread: x.unread };
  });
  function tabsAction(action2, id2, value) {
    if (snapshot.migrating) return;
    const target = snapshot.tabs.find((x) => x.id === id2);
    if (!target) return;
    setReveal(false);
    warn("");
    setToast(null);
    askClose(null);
    if (action2 === "select") return workspace.select(id2);
    if (action2 === "move") return workspace.move(id2, value);
    if (action2 === "rename") return workspace.rename(id2, value);
    if (action2 === "copy") return copy(target.store.read().text, "copiedCurl");
    if (action2 === "new" || action2 === "duplicate") {
      maximize(false);
      const duplicate = action2 === "duplicate";
      const error2 = workspace.add(duplicate ? target : null);
      if (error2) return notify(error2, "", true);
      const omitted = duplicate && (target.store.read().form || decode(target.store.read().text)).headers.some(
        ([k]) => sensitive(k)
      );
      if (!snapshot.shared.tempHintShown && !snapshot.unavailable && !workspace.canPersist(workspace.current())) {
        snapshot.shared.tempHintShown = true;
        notify(omitted ? "copyOmitted" : "temporaryTab", t("temporaryHint"));
      } else if (omitted) notify("copyOmitted");
      return;
    }
    if (!["close", "others", "right"].includes(action2)) return;
    const items = action2 === "close" ? [target] : action2 === "others" ? snapshot.tabs.filter((x) => x !== target) : snapshot.tabs.slice(snapshot.tabs.indexOf(target) + 1);
    const ids = items.map((x) => x.id);
    if (action2 !== "close" || items.some((x) => x.store.read().busy))
      askClose({ ids, reason: action2 === "close" ? "closePending" : "closeMany" });
    else workspace.close(ids);
  }
  if (loading) return (0, import_react11.createElement)("div", { role: "status" }, t("loading"));
  if (settings)
    return (0, import_react11.createElement)(Settings, {
      t,
      store: {
        configure: workspace.configure,
        clearLocal: () => {
          askClose(null);
          maximize(false);
          setToast(null);
          sequence.current++;
          return workspace.clearLocal();
        },
        reset: () => workspace.configure("reset"),
        settled: workspace.settled,
        read: () => ({
          prefs: store.read().prefs,
          failed: workspace.read().failed || workspace.read().tabs.some((x) => x.store.read().failed)
        })
      },
      prefs: { ...prefs, restoreTabs: snapshot.restore },
      available: snapshot.available,
      failed: failed || snapshot.failed,
      busy: snapshot.locked,
      note,
      scheme,
      button,
      space,
      warn,
      setSettings,
      setReveal
    });
  const sample = samples.get;
  const address = (0, import_react11.createElement)(
    "div",
    { className: "address" },
    (0, import_react11.createElement)(Picker, {
      t,
      value: f.method,
      disabled: busy || !!f.issue,
      onChange: (method) => change({ method })
    }),
    (0, import_react11.createElement)("input", {
      ref: addressRef,
      key: entry.id,
      value: f.url,
      readOnly: busy || !!f.issue,
      placeholder: t("shown"),
      spellCheck: false,
      "aria-invalid": note === "urlError" || note === "url" || error === t("url") + " ",
      "aria-label": t("urlLabel"),
      onPaste: (e) => {
        const s = e.clipboardData.getData("text");
        if (!busy && /^\s*curl\s/.test(s)) {
          e.preventDefault();
          setReveal(false);
          importCurl(s);
        }
      },
      onChange: (e) => {
        const url = e.target.value, query = pairs(url);
        restoreRows(query, inactiveRows(f.query));
        change({ url, query });
      },
      onKeyDown: (e) => {
        if (e.key === "Enter" && !e.nativeEvent.isComposing) {
          e.stopPropagation();
          e.preventDefault();
          if (!e.repeat) run();
        }
      }
    })
  );
  return (0, import_react11.createElement)(
    "div",
    { className: "apd", "data-scheme": scheme },
    (0, import_react11.createElement)("style", null, css),
    preview && (0, import_react11.createElement)(ShareDialog, { t, ctx, preview, close: () => setPreview(null) }),
    (0, import_react11.createElement)(
      "article",
      {
        onKeyDown: (e) => {
          if (confirmIds) {
            if (e.key === "Escape") askClose(null);
            return;
          }
          if ((e.metaKey || e.ctrlKey) && e.key === "Enter" && !e.nativeEvent.isComposing) {
            e.preventDefault();
            if (!e.repeat) run();
          }
        }
      },
      (0, import_react11.createElement)(
        "header",
        null,
        (0, import_react11.createElement)(Icon, {}),
        (0, import_react11.createElement)("h1", null, t("title")),
        (0, import_react11.createElement)("small", { className: "slogan", lang: "en", title: t("tagline") }, t("slogan")),
        space,
        warning && (0, import_react11.createElement)(
          "small",
          { role: "status", className: warning === "redacted" ? "warn" : "bad", title: t(warning) },
          t(warning)
        ),
        !text && button("sample", () => importCurl(sample), { className: "sample-button" }),
        button("clear", clearAll, { disabled: busy }),
        button("settings", () => {
          warn("");
          setReveal(false);
          setSettings(true);
        })
      ),
      (0, import_react11.createElement)(RequestTabs, { t, tabs, active: entry.id, onAction: tabsAction }),
      (0, import_react11.createElement)(
        "div",
        { className: "bar" },
        address,
        button(busy ? "cancel" : "send", busy ? store.cancel : run, {
          className: "primary",
          disabled: !busy && (!text.trim() || !!confirmIds || snapshot.migrating),
          title: limits
        })
      ),
      (0, import_react11.createElement)(
        Split,
        { t, full, shared: snapshot.shared },
        (0, import_react11.createElement)(RequestPanel, {
          key: entry.id,
          cursor: entry.cursor,
          t,
          f,
          tab,
          setTab,
          setReveal,
          prefs,
          privateCurl,
          reveal,
          masked,
          text,
          busy,
          sample,
          note,
          importCurl,
          change,
          store,
          button,
          bodyPretty,
          space,
          copy
        }),
        (0, import_react11.createElement)(ResponsePanel, {
          share,
          key: `response-${entry.id}-${entry.responseRevision}`,
          ui: entry.ui,
          previousResponse,
          t,
          result,
          error,
          busy,
          full,
          maximize,
          button,
          space,
          pretty,
          active,
          warn,
          setView,
          wrap,
          setWrap,
          toast,
          download,
          content,
          spec,
          copy,
          feedback
        })
      ),
      (0, import_react11.createElement)(
        "footer",
        null,
        note && (0, import_react11.createElement)("b", { role: "status", className: "bad" }, t(note)),
        confirmIds ? (0, import_react11.createElement)(
          "span",
          { className: "tab-notice", role: "alert" },
          t(confirmIds.reason),
          button("rtClose", () => {
            workspace.close(confirmIds.ids);
            askClose(null);
          }),
          button("cancel", () => askClose(null))
        ) : snapshot.undo ? (0, import_react11.createElement)(
          "span",
          { className: "tab-notice", role: "status" },
          t("closedTabs"),
          button("undoClose", () => {
            setReveal(false);
            const error2 = workspace.reopen();
            if (error2) notify(error2, "", true);
          })
        ) : null,
        space,
        (0, import_react11.createElement)("span", null, limits)
      )
    )
  );
}

// src/client/messages.js
var messages = {
  share: ["添加到会话", "Add to chat"],
  missingCredential: [
    "请先填写或停用含占位符的敏感请求头。",
    "Fill in or disable the sensitive header before sending."
  ],
  sharePathHidden: [
    "已隐藏可能包含敏感信息的路径，请检查正文。",
    "Potentially sensitive path omitted. Check the content."
  ],
  shareSelection: ["所选节点", "Selected node"],
  shareFull: ["完整响应正文", "Full response body"],
  shareText: ["文本", "Text"],
  shareClose: ["关闭", "Close"],
  shareConfirm: ["添加引用", "Add quote"],
  shareRetry: ["重试", "Retry"],
  shareTarget: ["目标会话", "Conversation"],
  shareNotice: ["仅添加到草稿，不会自动发送。", "Adds a quote to your draft without sending it."],
  shareSensitive: ["可能包含敏感信息，请仔细检查。", "Possible sensitive data. Review before adding."],
  shareLong: ["内容较长，建议只选择需要的字段。", "Large quote. Consider selecting a smaller field."],
  shareLarge: ["引用超过 64 KiB，请选择更小的节点。", "Quote exceeds 64 KiB. Select a smaller node."],
  shareEmpty: ["没有可添加的文本。", "No text to add."],
  shareUnavailable: ["请先打开一个可编辑的聊天会话。", "Open an editable conversation first."],
  shareChanged: ["目标会话已变化，请重新选择。", "Conversation changed. Select the content again."],
  shareBusy: ["暂时无法添加引用，请稍后重试。", "Couldn’t add the quote. Try again shortly."],
  shareInserted: ["已添加，请手动返回会话。", "Quote added. Return to the conversation manually."],
  draftPreparing: ["Curvo · 正在准备草稿…", "Curvo · Preparing draft…"],
  draftInvalid: [
    "Curvo · 草稿不可用，请检查地址、方法及参数。",
    "Curvo · Draft unavailable. Check the URL, method and parameters."
  ],
  draftName: ["请求草稿", "Request draft"],
  draftReady: ["草稿 · 未发送", "Draft · Not sent"],
  draftCopy: ["复制 cURL", "Copy cURL"],
  draftCopyFailed: [
    "复制失败，请在 Curvo 中打开后复制。",
    "Copy failed. Open in Curvo to copy instead."
  ],
  draftOpen: ["在 Curvo 中打开", "Open in Curvo"],
  draftWait: ["正在恢复工作台，请稍后重试。", "Workspace is loading. Try again shortly."],
  draftSidebar: ["已导入，请从侧栏打开 Curvo。", "Imported. Open Curvo from the sidebar."],
  draftMasked: ["敏感头已替换为占位符", "Sensitive headers replaced with placeholders"],
  inspectValue: ["复制值", "Copy value"],
  inspectKey: ["复制字段名", "Copy key"],
  inspectPair: ["复制键值对", "Copy key-value pair"],
  inspectPath: ["复制 JSON Path", "Copy JSON Path"],
  copiedValue: ["已复制值", "Value copied"],
  copiedKey: ["已复制字段名", "Key copied"],
  copiedPair: ["已复制键值对", "Key-value pair copied"],
  copiedPath: ["已复制 JSON Path", "JSON Path copied"],
  previousResponse: ["上一次响应", "Previous response"],
  requestOnly: ["仅保存请求", "Request saved only"],
  responseOnly: ["仅保存响应", "Response saved only"],
  keptResponse: ["当前显示上一次响应。", "Showing the previous response."],
  findJson: ["搜索 JSON", "Find in JSON"],
  findPrev: ["上一个匹配", "Previous match"],
  findNext: ["下一个匹配", "Next match"],
  findClose: ["关闭搜索", "Close search"],
  findEarlier: ["显示前面的行", "Show previous lines"],
  findNone: ["无匹配", "No matches"],
  grow: ["最大化", "Maximize"],
  restore: ["还原", "Restore"],
  resize: ["上下拖动调整响应区，双击重置", "Drag to resize response, double-click to reset"],
  fold: ["折叠", "Collapse"],
  open: ["展开", "Expand"],
  foldAll: ["折叠全部", "Collapse all"],
  openAll: ["全部展开", "Expand all"],
  more: ["显示更多行", "Show more lines"],
  curl: ["cURL", "cURL"],
  remove: ["删除行", "Delete row"],
  format: ["美化 JSON", "Format JSON"],
  invalid: ["请先修正 cURL，再编辑其他字段。", "Fix the cURL before editing other fields."],
  enabled: ["启用", "Enabled"],
  allRows: ["全部可编辑行", "All editable rows"],
  bodyType: ["请求体格式", "Body format"],
  autoType: ["自动", "Auto"],
  customType: ["自定义", "Custom"],
  plain: ["纯文本", "Text"],
  formData: ["表单 URL 编码", "Form URL encoded"],
  noType: ["不发送类型", "No Content-Type"],
  bodyHelp: ["只修改 Content-Type，不转换正文", "Changes Content-Type, not the body"],
  json: ["使用 JSON", "Use JSON"],
  automatic: ["自动添加", "Automatic"],
  missing: ["请填写键名或删除该行。", "Enter a key or delete the row."],
  shown: ["请粘贴 cURL 或输入 URL", "Paste cURL or enter a URL"],
  title: ["Curvo", "Curvo"],
  request: ["cURL 请求", "cURL request"],
  response: ["响应", "Response"],
  slogan: ["Send. Receive. Simplify.", "Send. Receive. Simplify."],
  tagline: ["发出请求，接收响应，化繁为简。", "Send. Receive. Simplify."],
  params: ["查询参数", "Params"],
  requestHeaders: ["请求头", "Request headers"],
  requestBody: ["请求体", "Request body"],
  key: ["键", "Key"],
  value: ["值", "Value"],
  emptyRows: ["没有数据", "No entries"],
  addRow: ["添加一行", "Add row"],
  urlLabel: ["请求 URL", "Request URL"],
  methodLabel: ["方法", "Method"],
  urlError: ["请输入有效的 HTTP 或 HTTPS URL", "Enter a valid HTTP or HTTPS URL"],
  intro: [
    "粘贴 Bash 格式的 cURL，确认地址和数据后发送。",
    "Paste Bash cURL and check the URL and data before sending."
  ],
  sample: ["填入示例", "Use example"],
  clear: ["清空", "Clear"],
  send: ["发送", "Send"],
  cancel: ["取消", "Cancel"],
  busy: ["正在请求…", "Sending…"],
  copy: ["复制", "Copy"],
  copied: ["已复制", "Copied"],
  manual: ["复制失败，请选中文本手动复制。", "Select text and copy manually."],
  download: ["保存到本地", "Save locally"],
  started: ["保存到本地", "Save locally"],
  downloadError: ["无法保存到本地，请尝试复制。", "Could not start saving. Try copying instead."],
  copiedCurl: ["已复制 cURL", "Copied cURL"],
  copiedBody: ["已复制请求体", "Copied request body"],
  copiedHeaders: ["已复制请求头", "Copied request headers"],
  copiedPretty: ["已复制响应体 JSON", "Copied response JSON"],
  copiedRaw: ["已复制响应原文", "Copied raw response"],
  copiedResponseHeaders: ["已复制响应头", "Copied response headers"],
  copiedPartial: ["已复制响应原文（仅截取部分）", "Copied raw response (truncated)"],
  copyHeaders: ["复制已启用的请求头", "Copy enabled request headers"],
  savePretty: ["下载格式化 JSON", "Download formatted JSON"],
  saveRaw: ["下载响应原文", "Download raw text"],
  saveHeaders: ["下载响应头", "Download response headers"],
  partial: ["响应已截断，不能下载完整正文。", "Response truncated. Full body unavailable."],
  binary: ["仅支持下载文本响应。", "Text responses only."],
  pretty: ["格式化 JSON", "Pretty JSON"],
  raw: ["原文", "Raw"],
  headers: ["响应头", "Headers"],
  empty: [
    "发送后，状态码、耗时和响应内容会显示在这里。",
    "Send a request to see status, timing and response data."
  ],
  none: ["没有内容", "No content"],
  truncated: ["只显示前 2 MiB，复制也仅包含预览。", "Preview and copy limited to the first 2 MiB."],
  syntax: [
    "请检查 curl 命令和引号，不支持变量或脚本。",
    "Check curl syntax and quotes. Variables and scripts are not supported."
  ],
  url: [
    "请输入完整的 HTTP 或 HTTPS 地址，不要在地址中嵌入账号密码。",
    "Use a full HTTP(S) URL without embedded credentials."
  ],
  file: ["仅支持内联文本，不读取本地文件。", "Inline text only. No file reads."],
  single: ["一次只能发送一个地址。", "Use one URL at a time."],
  header: [
    "请检查请求头格式，暂不支持 Expect 和 Proxy-Authorization。",
    "Check header syntax. Expect and Proxy-Authorization are unsupported."
  ],
  managed: [
    "由 HTTP 客户端管理，不直接使用此值",
    "Managed by the HTTP client. The supplied value is ignored."
  ],
  hiddenManaged: ["已隐藏 %s 项", "%s hidden"],
  hideManaged: ["隐藏托管项", "Hide managed headers"],
  method: [
    "请检查请求方法。GET 和 HEAD 不支持请求体。",
    "Check method. GET and HEAD cannot have a body."
  ],
  flag: [
    "不支持此选项。常用选项：-X、-H、-d、--data-raw、--json、-b、-L（仅同源）。",
    "Unsupported option. Try -X, -H, -d, --data-raw, --json, -b or -L (same origin only)."
  ],
  access: ["请从本机 Harness 页面发送请求。", "Send from the local Harness page."],
  self: ["不能请求 Harness 所在端口。", "The Harness port is reserved."],
  size: ["命令超过 512 KiB。", "Command exceeds 512 KiB."],
  timeout: ["请求超过 %s 秒，已停止等待。", "Timed out after %s s."],
  networkSettings: ["请求设置", "Requests"],
  timeoutLabel: ["请求超时时间", "Request timeout"],
  timeoutHint: [
    "1–300 秒，默认 30 秒。下次发送时生效。",
    "1–300 seconds. Default: 30. Applies to the next request."
  ],
  seconds: ["秒", "s"],
  network: ["请求失败，请检查地址、网络或证书。", "Request failed. Check URL, network or certificate."],
  stopped: [
    "已取消等待，服务器可能已收到请求。",
    "Stopped waiting. The server may have received the request."
  ],
  limits: ["%s 秒超时 · ⌘ / Ctrl + Enter", "%s s timeout · ⌘ / Ctrl + Enter"],
  policy: ["仅保留一个标签页 · 在设置中管理", "One tab saved · Manage in Settings"],
  tabPolicy: ["每个标签页只保留最新一条", "Latest entry per tab"],
  tabMemoryOnly: [
    "无法恢复标签页，本次仅使用内存。请备份后重试。",
    "Could not restore tabs. Memory only; back up before retrying."
  ],
  restoreTabs: ["恢复上次打开的标签页", "Restore open tabs"],
  temporaryTab: ["已新建临时标签页", "Temporary tab opened"],
  temporaryHint: [
    "此页刷新后不会恢复。可在设置中开启标签页恢复。",
    "This tab won’t reopen on refresh. Enable tab restore in Settings."
  ],
  restoreTabsHint: [
    "开启后恢复所有标签页、名称和顺序，内容按隐私设置保存。关闭时最多保存一个标签页，其他临时页刷新后不会恢复。",
    "Restore all tabs, names and order. Privacy settings control their contents. When off, at most one tab is saved; temporary tabs won’t reopen on refresh."
  ],
  closePending: [
    "关闭后会停止等待，请求可能已经送达。确认关闭？",
    "Stop waiting and close? The server may already have received the request."
  ],
  closeMany: [
    "关闭这些标签页及其本地记录？进行中的请求将停止等待。",
    "Close these tabs and clear their saved data? Pending requests will be cancelled."
  ],
  closedTabs: ["已关闭标签页", "Tabs closed"],
  undoClose: ["撤销", "Undo"],
  concurrentLimit: ["最多同时发送 5 个请求。", "Up to 5 requests can run at once."],
  tabStorageFail: [
    "标签页存储不可用或空间不足，请先备份重要数据。",
    "Tab storage unavailable or full. Back up important data."
  ],
  copyOmitted: ["副本不含敏感请求头", "Sensitive headers omitted from duplicate"],
  settings: ["设置", "Settings"],
  info: ["查看说明", "Show details"],
  back: ["返回 Curvo", "Back to Curvo"],
  localStorage: ["本地存储", "Local Storage"],
  privacy: ["隐私保护", "Privacy"],
  clearLocal: ["清除本地数据", "Clear local data"],
  clearAction: ["清除", "Clear"],
  dismissAction: ["取消", "Cancel"],
  applying: ["正在处理…", "Working…"],
  clearDone: ["已清除本地数据，设置已保留。", "Local data cleared. Settings kept."],
  clearFailed: ["未能全部清除，请重试。", "Some data could not be cleared. Please retry."],
  clearLocalHint: [
    "将清除 Curvo 所有标签页的请求、响应、未保存的编辑、撤销记录及已保存的敏感请求头。保留设置，不影响导出的文件。此操作无法撤销。",
    "Clear all Curvo tabs, requests, responses, unsaved edits, undo history and saved sensitive headers. Settings and exported files are kept. This cannot be undone."
  ],
  remember: ["保存请求内容", "Save requests"],
  rememberHint: [
    "保存 URL、参数、请求头和请求体。未解析的 cURL 不保存。",
    "Save URL, parameters, headers and body. Unparsed cURL stays in memory."
  ],
  responses: ["保存响应内容", "Save responses"],
  responsesHint: [
    "保存响应正文、状态和过滤后的响应头。",
    "Save the response body, status and filtered headers."
  ],
  secrets: ["保存敏感请求头", "Save sensitive headers"],
  secretsHint: [
    "将 Cookie、Authorization 等交给本机 Harness 凭证服务。关闭会移除已保存的值。",
    "Store Cookie, Authorization and similar headers in Harness credentials. Turn off to remove stored values."
  ],
  mask: ["遮挡敏感请求头", "Mask sensitive headers"],
  maskHint: [
    "只遮挡请求头表格中的敏感值，不影响 cURL 原文和实际发送。",
    "Mask sensitive values in the headers table without changing cURL or the request sent."
  ],
  maskCurl: ["隐藏含凭证的 cURL", "Hide cURL with sensitive headers"],
  maskCurlHint: [
    "默认直接显示原文。开启后需点击显示，复制仍包含真实值。",
    "Show original text by default. Enable to require Reveal. Copies still include the original values."
  ],
  reset: ["恢复默认", "Restore defaults"],
  resetDone: ["已恢复默认设置。", "Defaults restored."],
  resetHint: [
    "超时恢复为 30 秒，开启标签页恢复并保存各页的请求和响应。关闭界面遮挡，移除已保存的敏感请求头。",
    "Reset timeout to 30 seconds, restore open tabs and save their requests and responses. Turn off masking and remove saved sensitive headers."
  ],
  memory: ["仅当前窗口", "In memory only"],
  reveal: ["显示原文", "Reveal"],
  conceal: ["隐藏原文", "Hide"],
  hidden: ["已隐藏 cURL，请点击「显示原文」查看或编辑。", "cURL hidden. Select Reveal to view or edit."],
  redacted: ["已排除敏感头", "Sensitive headers excluded"],
  loading: ["正在恢复…", "Restoring…"],
  saved: ["已存本机", "Saved locally"],
  failed: ["本机存储失败，请检查可用空间或权限。", "Storage failed. Check space and permissions."],
  wrap: ["自动换行", "Wrap"],
  idle: ["等待发送", "Ready"],
  draft: ["草稿已保存", "Draft saved"],
  saving: ["编辑中", "Editing"],
  curlImport: ["cURL 导入 / 编辑", "Import / edit cURL"],
  nativeRequest: ["可视化请求", "Request builder"]
};

// src/client/tabMessages.js
var tabMessages = {
  rtTabs: ["请求标签页", "Request tabs"],
  rtNew: ["新建请求", "New request"],
  rtLimit: ["最多打开 10 个标签页，请先关闭一个。", "Close a tab first. The limit is 10."],
  rtList: ["所有标签页", "All tabs"],
  rtActions: ["标签页操作", "Tab actions"],
  rtDuplicate: ["复制请求", "Duplicate request"],
  rtRename: ["重命名", "Rename"],
  rtAutomatic: ["留空恢复自动命名", "Leave blank for automatic naming"],
  rtClose: ["关闭标签页", "Close tab"],
  rtOthers: ["关闭其他标签页", "Close other tabs"],
  rtRight: ["关闭右侧标签页", "Close tabs to the right"],
  rtCopy: ["复制 cURL", "Copy cURL"],
  rtBusy: ["请求中", "Sending"],
  rtSuccess: ["收到响应", "Response received"],
  rtError: ["请求异常", "Request failed"]
};

// src/client/DraftCard.js
var import_react12 = require("react");

// src/client/draft.css
var draft_default = ".curvo-draft {\n  box-sizing: border-box;\n  width: min(100%, 480px);\n  margin: 6px 0;\n  padding: 14px 16px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 12px;\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-primary);\n  font: 13px/1.5 system-ui;\n  overflow-wrap: anywhere;\n}\n.curvo-draft :is(.cd-head, .cd-name, .cd-actions) {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.curvo-draft .cd-head {\n  font-weight: 600;\n}\n.curvo-draft :is(small, .cd-head span) {\n  font-weight: 400;\n  font-size: 12px;\n  color: var(--dsw-alias-label-secondary);\n}\n.curvo-draft .cd-head span {\n  margin-left: auto;\n}\n.curvo-draft .cd-name {\n  margin: 12px 0 3px;\n}\n.curvo-draft .cd-name [data-verb] {\n  font:\n    650 12px/1.5 ui-monospace,\n    monospace;\n  letter-spacing: 0.025em;\n  color: var(--verb);\n}\n.curvo-draft .cd-copy {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n.curvo-draft .cd-done {\n  color: var(--dsw-alias-state-success-primary);\n}\n.curvo-draft .cd-origin {\n  font:\n    12px/1.6 ui-monospace,\n    monospace;\n  margin-bottom: 5px;\n}\n.curvo-draft .cd-actions {\n  justify-content: space-between;\n  margin-top: 12px;\n}\n.curvo-draft button {\n  cursor: pointer;\n  font: inherit;\n  color: inherit;\n  background: transparent;\n  border: 0;\n  border-radius: 7px;\n  padding: 6px 10px;\n}\n.curvo-draft button:last-child {\n  color: var(--dsw-alias-bg-base);\n  background: var(--dsw-alias-label-primary);\n}\n.curvo-draft button:hover {\n  opacity: 0.78;\n}\n";

// src/client/DraftCard.js
function DraftTail({ useChat, useTheme, turn, sessionId, ctx, t, workspace }) {
  const source = useChat((s) => s.nodes.turnDataSource(turn.turn, "tool-call"));
  const rows = (0, import_react12.useSyncExternalStore)(
    (fn) => source.subscribe(fn),
    () => source.getSnapshot()
  );
  return completedDrafts(rows).map(
    (block) => (0, import_react12.createElement)(DraftCard, {
      key: block.callId,
      useTheme,
      block,
      sessionId,
      callId: block.callId,
      ctx,
      t,
      workspace
    })
  );
}
function DraftCard({ ctx, t, workspace, block, sessionId, callId, useTheme }) {
  const scheme = useTheme((s) => s.active.colorScheme);
  (0, import_react12.useSyncExternalStore)(
    (fn) => ctx.locale.subscribe(fn),
    () => ctx.locale.getSnapshot()
  );
  const [note, setNote] = (0, import_react12.useState)("");
  const [copied, setCopied] = (0, import_react12.useState)(0);
  (0, import_react12.useEffect)(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(0), 2e3);
    return () => clearTimeout(timer);
  }, [copied]);
  let draft;
  try {
    if (!block.isError && block.call && sessionId && callId)
      draft = prepareDraft(JSON.parse(block.call.argsRaw));
  } catch {
  }
  if (!draft) return (0, import_react12.createElement)("small", { role: "status" }, t("draftInvalid"));
  async function open(e) {
    const button = e.currentTarget;
    let key;
    try {
      key = await cardKey(sessionId, callId);
    } catch {
      return setNote("draftInvalid");
    }
    if (!button.isConnected) return;
    const error = workspace.openDraft(key, draft);
    if (error) return setNote(error);
    try {
      ctx.layout.selectPanel("curvo");
    } catch {
      setNote("draftSidebar");
    }
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(draft.text);
      setNote("");
      setCopied((n) => n + 1);
    } catch {
      setCopied(0);
      setNote("draftCopyFailed");
    }
  }
  return (0, import_react12.createElement)(
    "section",
    { className: "curvo-draft", "data-scheme": scheme },
    (0, import_react12.createElement)("style", null, draft_default + "\n" + verbs_default),
    (0, import_react12.createElement)("div", { className: "cd-head" }, (0, import_react12.createElement)(Icon, { size: 16 }), "Curvo", (0, import_react12.createElement)("span", null, t("draftReady"))),
    (0, import_react12.createElement)(
      "div",
      { className: "cd-name" },
      (0, import_react12.createElement)("b", { "data-verb": draft.method }, draft.method),
      (0, import_react12.createElement)("strong", null, draft.title || t("draftName"))
    ),
    (0, import_react12.createElement)("div", { className: "cd-origin" }, draft.origin + draft.path),
    (0, import_react12.createElement)(
      "small",
      null,
      t("requestHeaders") + " · " + draft.headerCount,
      draft.hasBody ? "   /   " + t("requestBody") : "",
      draft.omitted ? " · " + t("draftMasked") : ""
    ),
    (0, import_react12.createElement)(
      "div",
      { className: "cd-actions" },
      (0, import_react12.createElement)(
        "button",
        {
          type: "button",
          className: "cd-copy",
          onClick: copy,
          "aria-label": t(copied ? "copiedCurl" : "draftCopy")
        },
        (0, import_react12.createElement)(
          "svg",
          {
            width: 15,
            height: 15,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: copied ? 2.4 : 1.8,
            strokeLinecap: "round",
            strokeLinejoin: "round",
            "aria-hidden": true,
            className: copied ? "cd-done" : void 0
          },
          (0, import_react12.createElement)("path", { d: copied ? glyphs.started : glyphs.copy })
        ),
        t("draftCopy")
      ),
      (0, import_react12.createElement)("button", { type: "button", onClick: open }, t("draftOpen"), " ↗")
    ),
    note && (0, import_react12.createElement)("small", { role: "status" }, t(note))
  );
}

// src/client/index.js
var id = "curvo";
var index_default = {
  inject: ["slots", "locale", "layout", "uiSession"],
  apply(ctx) {
    for (const [i, lang] of ["zh", "en"].entries())
      ctx.effect(
        () => ctx.locale.register(
          id,
          lang,
          Object.fromEntries(Object.entries({ ...messages, ...tabMessages }).map(([k, v]) => [k, v[i]]))
        )
      );
    const t = ctx.locale.bind(id), workspace = createWorkspace({ local: window.localStorage });
    ctx.effect(() => {
      window.addEventListener("pagehide", workspace.flush);
      return () => {
        window.removeEventListener("pagehide", workspace.flush);
        workspace.dispose();
      };
    });
    ctx.slots.inject(
      "conversation.chat.turnTail",
      () => ctx.slots.register(
        { name: "conversation.chat.turnTail", id: "curvo-drafts", order: 30 },
        (props) => (0, import_react13.createElement)(DraftTail, { ...props, ctx, t, workspace })
      )
    );
    ctx.slots.inject(
      "sidebar.panellist",
      () => ctx.slots.register({ name: "sidebar.panellist", id, order: 29, label: () => t("title") }, Icon)
    );
    ctx.slots.inject(
      "main",
      () => ctx.slots.register(
        { name: "main", key: id },
        (props) => (0, import_react13.createElement)(Panel, { ...props, t, workspace, ctx })
      )
    );
  }
};
return module.exports.default;
}});
