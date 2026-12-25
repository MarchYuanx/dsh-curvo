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
var import_react10 = require("react");

// src/client/Panel.js
var import_react9 = require("react");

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
      if (next === "\n") {
        i++;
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
  const a = words(input.trim().replace(/\r\n/g, "\n"));
  if (a[0] !== "curl") fail("syntax");
  let url, method, follow = false, json = false, head = false;
  const headers = new Headers(), data = [], managed = [];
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
      const key = line.slice(0, n).trim().toLowerCase();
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
      headers.set("cookie", v);
    } else if (k === "-A" || k === "--user-agent") headers.set("user-agent", value());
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
  if (suppressType) headers.delete("content-type");
  else if (data.length && !headers.has("content-type"))
    headers.set("content-type", json ? "application/json" : "application/x-www-form-urlencoded");
  if (json && !headers.has("accept")) headers.set("accept", "application/json");
  return {
    url,
    method,
    headers,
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
      headers: [...r.headers, ...r.managed, ...r.suppressType ? [["Content-Type", "", false]] : []],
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
    const kind = v[0] === '"' ? parts[i + 1]?.startsWith(":") ? "key" : "str" : v === "null" ? "null" : /^(true|false)$/.test(v) ? "bool" : "num";
    return [kind, v];
  });
}
function findJson(model, query) {
  if (!query) return null;
  const re = new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "giu");
  const counts = new Uint32Array(model.lines.length + 1);
  for (let i = 0; i < model.lines.length; i++) {
    let n = counts[i];
    while (re.test(model.lines[i])) n++;
    counts[i + 1] = n;
  }
  return { counts, re, total: counts[counts.length - 1] };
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
function findRanges(line, search, row, index) {
  if (!search || search.counts[row] === search.counts[row + 1]) return [];
  const ranges = [];
  let ordinal = search.counts[row], match;
  search.re.lastIndex = 0;
  while (match = search.re.exec(line)) {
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
  if (view === "pretty") return { ext: "json", label: "savePretty" };
  const mime = (/^content-type:[ \t]*([^;\s]+)/im.exec(result.headers)?.[1] || "").toLowerCase();
  if (/^(image|audio|video|font)\//.test(mime) || /^application\/(octet-stream|pdf|zip|gzip|x-7z-compressed|wasm)$/.test(mime) || result.raw.includes("\0"))
    return { blocked: "binary" };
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
function Split({ t, full, children }) {
  const [part, setPart] = (0, import_react3.useState)(40), drag = (0, import_react3.useRef)(null);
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
    onLostPointerCapture: () => {
      drag.current = null;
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
var main_default = ".apd .response-panel {\n  position: relative;\n}\n.apd .curvo-toast {\n  position: absolute;\n  right: 14px;\n  bottom: 14px;\n  z-index: 3;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: max-content;\n  max-width: min(380px, calc(100% - 28px));\n  padding: 10px 15px 10px 11px;\n  border-radius: 12px;\n  border: 1px solid var(--line);\n  background: var(--dsw-alias-bg-overlay);\n  box-shadow:\n    0 2px 5px color-mix(in srgb, var(--ink) 5%, transparent),\n    0 8px 24px color-mix(in srgb, var(--ink) 10%, transparent);\n  pointer-events: none;\n}\n.apd .curvo-toast svg {\n  flex: none;\n  box-sizing: content-box;\n  padding: 5px;\n  border-radius: 50%;\n  background: color-mix(in srgb, currentColor 12%, transparent);\n}\n.apd .curvo-toast div {\n  min-width: 0;\n  color: var(--ink);\n  font-size: 13px;\n  font-weight: 500;\n  line-height: 1.45;\n  overflow-wrap: anywhere;\n}\n.apd .curvo-toast small {\n  display: block;\n  overflow: hidden;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  margin-top: 3px;\n  font-weight: 400;\n  font-variant-numeric: tabular-nums;\n}\n@keyframes curvo-notice {\n  from {\n    opacity: 0;\n    transform: translateY(5px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@media (prefers-reduced-motion: no-preference) {\n  .apd .curvo-toast {\n    animation: curvo-notice 150ms ease-out;\n  }\n}\n.apd .json-viewport {\n  position: relative;\n  display: flex;\n  flex: 1;\n  min-height: 0;\n  min-width: 0;\n}\n.apd .json-find {\n  position: absolute;\n  top: 10px;\n  right: 12px;\n  z-index: 2;\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) 94px repeat(3, 30px);\n  align-items: center;\n  gap: 2px;\n  width: 408px;\n  max-width: calc(100% - 24px);\n  padding: 6px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 10px;\n  background: var(--dsw-alias-bg-overlay);\n  --lift: 0 4px 16px color-mix(in srgb, var(--ink) 10%, transparent);\n  box-shadow: var(--lift);\n  transition:\n    border-color var(--ease),\n    box-shadow var(--ease);\n}\n.apd .json-find:focus-within {\n  border-color: var(--focus);\n  box-shadow:\n    0 0 0 3px var(--halo),\n    var(--lift);\n}\n.apd .json-find {\n  background: var(--dsw-alias-bg-layer-2);\n}\n.apd .json-find input {\n  width: 100%;\n  min-width: 0;\n  height: 30px;\n  padding: 5px 10px;\n  font: 13px/1.5 var(--mono);\n  background: var(--dsw-alias-bg-base);\n  border: 0;\n  border-radius: 6px;\n}\n.apd[data-scheme='light'] .json-find input {\n  background: white;\n}\n.apd .json-find input:focus {\n  outline: none;\n  box-shadow: none;\n}\n.apd .json-find small {\n  font: 11px var(--mono);\n  text-align: center;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  border-right: 1px solid var(--line);\n  line-height: 20px;\n}\n.apd .tree mark {\n  color: inherit;\n  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 32%, transparent);\n  border-radius: 2px;\n}\n.apd .tree mark.current {\n  color: var(--dsw-alias-bg-base);\n  background: var(--blue);\n  outline: 1px solid var(--blue);\n}\n@container (max-width:390px) {\n  .apd .json-find {\n    grid-template-columns: minmax(0, 1fr) 70px repeat(3, 26px);\n    right: 5px;\n    max-width: calc(100% - 10px);\n  }\n  .apd .json-find button.apd-icon {\n    width: 26px;\n  }\n}\n.apd {\n  --line: var(--dsw-alias-border-l1);\n  --soft: var(--dsw-alias-bg-layer-1);\n  --ink: var(--dsw-alias-label-primary);\n  --dim: var(--dsw-alias-label-secondary);\n  --blue: var(--dsw-alias-brand-primary);\n  --mono: ui-monospace, Menlo, monospace;\n  color: var(--ink);\n  background: var(--dsw-alias-bg-base);\n  height: 100%;\n  width: 100%;\n  min-width: 0;\n  overflow: auto;\n  container-type: inline-size;\n  font: 13px/1.55 system-ui;\n}\n.apd * {\n  box-sizing: border-box;\n}\n.apd article {\n  height: 100%;\n  min-height: 610px;\n  max-width: 1550px;\n  margin: auto;\n  padding: 18px clamp(12px, 2.8cqw, 36px);\n  display: grid;\n  grid-template-rows: auto auto minmax(200px, 4fr) minmax(230px, 5fr) auto;\n  gap: 12px;\n}\n.apd header,\n.apd .bar,\n.apd nav,\n.apd footer,\n.apd .line {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n}\n.apd .space {\n  flex: 1;\n}\n.apd header,\n.apd footer,\n.apd .line {\n  flex-wrap: wrap;\n}\n.apd h1 {\n  font-size: 17px;\n  letter-spacing: -0.3px;\n  margin: 0;\n}\n.apd small,\n.apd footer {\n  color: var(--dim);\n  font-size: 12px;\n}\n.apd .good {\n  color: var(--dsw-alias-state-success-primary);\n}\n.apd .warn {\n  color: var(--dsw-alias-state-warn-primary);\n}\n.apd .bad {\n  color: var(--dsw-alias-state-error-primary);\n}\n.apd :is(input, button, textarea, select) {\n  font: inherit;\n  color: inherit;\n  background: transparent;\n  border: 0;\n  min-width: 0;\n}\n.apd button,\n.apd select {\n  cursor: pointer;\n  padding: 6px 10px;\n  white-space: nowrap;\n  border-radius: 6px;\n  flex: none;\n}\n.apd button:not(.switch):hover:not(:disabled),\n.apd button[aria-pressed='true'] {\n  background: var(--dsw-alias-bg-layer-2);\n  color: var(--blue);\n}\n.apd :disabled {\n  opacity: 0.5;\n  cursor: default;\n}\n.apd :focus-visible {\n  outline: 2px solid var(--blue);\n  outline-offset: -2px;\n}\n.apd .bar {\n  gap: 0;\n  height: 44px;\n}\n.apd .address {\n  display: flex;\n  align-items: stretch;\n  flex: 1;\n  min-width: 0;\n  height: 100%;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 8px;\n  background: var(--soft);\n}\n.apd .address:focus-within {\n  border-color: var(--blue);\n}\n.apd select {\n  font-weight: 700;\n  border-right: 1px solid var(--line);\n  border-radius: 0;\n  width: 105px;\n}\n.apd option {\n  color: var(--ink);\n  background: var(--soft);\n}\n.apd .address input {\n  flex: 1;\n  padding: 0 13px;\n  font: 13px var(--mono);\n}\n.apd button.primary,\n.apd button.primary:hover:not(:disabled) {\n  margin-left: 10px;\n  height: 100%;\n  padding: 0 26px;\n  font-weight: 650;\n  border-radius: 8px;\n  color: var(--dsw-alias-bg-base);\n  background: var(--blue);\n}\n.apd section {\n  display: flex;\n  flex-direction: column;\n  min-height: 0;\n  min-width: 0;\n  border: 1px solid var(--line);\n  border-radius: 10px;\n  overflow: hidden;\n}\n.apd nav,\n.apd .line {\n  flex: none;\n  overflow: auto;\n  padding: 0 10px;\n  border-bottom: 1px solid var(--line);\n  min-height: 43px;\n  gap: 4px;\n}\n.apd nav button {\n  padding: 10px 11px;\n  border-radius: 0;\n  color: var(--dim);\n}\n.apd nav button[aria-pressed='true'] {\n  background: transparent;\n  color: var(--ink);\n  box-shadow: inset 0 -2px var(--blue);\n  font-weight: 600;\n}\n.apd .line {\n  padding: 6px 14px;\n  gap: 12px;\n  background: var(--soft);\n  font-variant-numeric: tabular-nums;\n}\n.apd .pill {\n  background: color-mix(in srgb, currentColor 10%, transparent);\n  font-size: 12px;\n  border-radius: 5px;\n  padding: 3px 8px;\n}\n.apd .scroll,\n.apd pre,\n.apd textarea {\n  flex: 1;\n  overflow: auto;\n  width: 100%;\n  min-height: 0;\n  user-select: text;\n}\n.apd pre,\n.apd textarea {\n  font: 13px/1.7 var(--mono);\n  padding: 14px 17px;\n  margin: 0;\n  resize: none;\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n}\n.apd .empty {\n  margin: auto;\n  text-align: center;\n  padding: 18px;\n  color: var(--dim);\n}\n.apd .empty b {\n  display: block;\n  font: 600 24px var(--mono);\n  margin-bottom: 10px;\n  color: var(--blue);\n}\n.apd .alert {\n  padding: 6px 14px;\n  overflow-wrap: anywhere;\n}\n.apd progress {\n  width: 100%;\n  height: 4px;\n  accent-color: var(--blue);\n}\n.apd table {\n  width: 100%;\n  table-layout: fixed;\n  border-collapse: collapse;\n  text-align: left;\n}\n.apd td,\n.apd th {\n  padding: 0;\n  border-bottom: 1px solid var(--line);\n  border-right: 1px solid var(--line);\n}\n.apd th {\n  position: sticky;\n  top: 0;\n  font-weight: 500;\n  color: var(--dim);\n  padding: 7px 12px;\n  background: var(--soft);\n  font-size: 12px;\n}\n.apd th:first-child {\n  width: 32%;\n}\n.apd :is(th, td):last-child {\n  width: 42px;\n  text-align: center;\n  border-right: 0;\n}\n.apd td input {\n  width: 100%;\n  padding: 9px 12px;\n  font: 13px/1.5 var(--mono);\n}\n.apd .add {\n  color: var(--blue);\n  margin: 5px;\n}\n.apd .hint {\n  color: var(--dim);\n  padding: 6px 14px;\n  font-size: 12px;\n}\n@container (max-width:620px) {\n  .apd article {\n    min-height: 760px;\n  }\n  .apd .bar select {\n    width: 86px;\n  }\n  .apd button.primary {\n    padding: 0 14px;\n  }\n  .apd nav {\n    padding: 0 4px;\n  }\n  .apd nav button {\n    padding-inline: 8px;\n  }\n  .apd .hint {\n    display: none;\n  }\n}\n.apd article {\n  grid-template-rows: auto auto minmax(310px, 1fr) auto;\n  gap: 10px;\n  min-height: 520px;\n}\n.apd .panes {\n  display: grid;\n  min-height: 0;\n  grid-template-columns: minmax(0, 1fr);\n}\n.apd textarea.curl-editor,\n.apd .response-panel pre {\n  color: color-mix(in srgb, var(--ink) 52%, var(--dim));\n  font-weight: 350;\n  -webkit-font-smoothing: antialiased;\n}\n.apd .grip {\n  touch-action: none;\n  cursor: row-resize;\n  user-select: none;\n  display: grid;\n  place-items: center;\n}\n.apd .grip:before {\n  content: '';\n  height: 4px;\n  width: 58px;\n  border-radius: 4px;\n  background: var(--dsw-alias-border-l2);\n  transition: width 0.15s;\n}\n.apd .grip:is(:hover, :focus-visible, :active):before {\n  background: var(--blue);\n  width: 92px;\n}\n.apd .full > :not(:last-child) {\n  visibility: hidden;\n  overflow: hidden;\n}\n.apd .panes > section:last-child {\n  border-color: var(--dsw-alias-border-l2);\n}\n.apd .line button {\n  font-size: 12px;\n  padding: 4px 8px;\n}\n.apd .line {\n  gap: 8px;\n}\n.apd tr.managed {\n  color: var(--dim);\n  background: var(--soft);\n}\n.apd tr.managed small {\n  display: block;\n  padding: 0 12px 6px;\n  overflow-wrap: anywhere;\n}\n.apd tr.managed input[readonly] {\n  text-decoration: line-through;\n}\n.apd .listing {\n  padding: 8px 0 18px;\n  font: 13px/22px var(--mono);\n}\n.apd .jrow {\n  display: grid;\n  grid-template-columns: 6ch 22px minmax(0, 1fr);\n  align-items: start;\n  padding-right: 12px;\n}\n.apd .jrow:hover {\n  background: var(--soft);\n}\n.apd .ln {\n  user-select: none;\n  text-align: right;\n  color: var(--dim);\n  font-size: 11px;\n  border-right: 1px solid var(--line);\n  padding-right: 8px;\n}\n.apd .code {\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n}\n.apd .nowrap .listing {\n  width: max-content;\n  min-width: 100%;\n}\n.apd .nowrap .code {\n  white-space: pre;\n}\n.apd .arrow,\n.apd .ellipsis {\n  padding: 0;\n  height: 22px;\n  color: var(--dim);\n  user-select: none;\n}\n.apd .ellipsis {\n  padding: 0 6px;\n  margin: 0 5px;\n  background: var(--dsw-alias-bg-layer-2);\n  color: var(--blue);\n  font-size: 11px;\n}\n.apd .tree {\n  --json-key: #a41515;\n  --json-str: #0651a6;\n  --json-num: #098658;\n  --json-literal: #0000ff;\n  --json-punct: #4a4a4a;\n}\n.apd[data-scheme='light'] .tree {\n  background: #ffffff;\n}\n.apd[data-scheme='light'] .tree .ln {\n  color: #247993;\n}\n.apd[data-scheme='dark'] .tree {\n  --json-key: #ffaaa2;\n  --json-str: #9cdcfe;\n  --json-num: #89dbab;\n  --json-literal: #80afff;\n  --json-punct: #c5cbd3;\n}\n.apd .tree .code {\n  color: var(--json-punct);\n}\n.apd .tok-key {\n  color: var(--json-key);\n}\n.apd .tok-str {\n  color: var(--json-str);\n}\n.apd .tok-num {\n  color: var(--json-num);\n}\n.apd .tok-bool,\n.apd .tok-null {\n  color: var(--json-literal);\n}\n@container (max-width:620px) {\n  .apd article {\n    min-height: 635px;\n  }\n  .apd .line {\n    gap: 5px;\n    padding: 5px 8px;\n  }\n}\n.apd button.apd-action {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  vertical-align: middle;\n}\n.apd .apd-action svg {\n  pointer-events: none;\n  flex: none;\n}\n.apd button.apd-icon {\n  height: 30px;\n  width: 30px;\n  padding: 0;\n  border-radius: 7px;\n  color: var(--dim);\n  box-shadow: none;\n}\n.apd nav .apd-icon {\n  align-self: center;\n}\n.apd button.apd-icon[aria-pressed='true'] {\n  color: var(--blue);\n  background: color-mix(in srgb, var(--blue) 11%, transparent);\n  box-shadow: none;\n}\n.apd button:is(.apd-clear, .apd-remove):hover:not(:disabled) {\n  color: var(--dsw-alias-state-error-primary);\n  background: color-mix(in srgb, currentColor 9%, transparent);\n}\n.apd {\n  --focus: var(--blue);\n  --tint: color-mix(in srgb, var(--blue) 7%, transparent);\n  --halo: color-mix(in srgb, var(--focus) 15%, transparent);\n  --ease: 150ms ease;\n}\n.apd :is(.address, section, tr, input, button, select, textarea) {\n  transition:\n    border-color var(--ease),\n    background-color var(--ease),\n    box-shadow var(--ease),\n    transform 90ms ease;\n}\n.apd section {\n  border-radius: 12px;\n}\n.apd .pill {\n  border-radius: 6px;\n}\n.apd :is(header, footer, .line, .treebar) button,\n.apd button.apd-icon,\n.apd button.add {\n  border-radius: 8px;\n}\n.apd .address,\n.apd button.primary,\n.apd button.primary:hover:not(:disabled) {\n  border-radius: 10px;\n}\n.apd .address {\n  overflow: hidden;\n  border-color: var(--line);\n}\n.apd .address:hover:not(:focus-within) {\n  border-color: var(--dsw-alias-border-l2);\n}\n.apd .address:focus-within {\n  background: var(--dsw-alias-bg-base);\n  border-color: var(--focus);\n  box-shadow: 0 0 0 3px var(--halo);\n}\n.apd .address select:focus-visible {\n  background: var(--tint);\n  box-shadow: inset -2px 0 var(--focus);\n}\n.apd :is(input, textarea) {\n  caret-color: var(--blue);\n}\n.apd ::selection {\n  background: color-mix(in srgb, var(--blue) 24%, transparent);\n  color: var(--ink);\n}\n.apd .address :is(input, select):focus,\n.apd td input:focus,\n.apd section textarea:focus {\n  outline: none;\n}\n.apd .address input:focus,\n.apd section textarea:focus {\n  box-shadow: none;\n}\n.apd .panes section:has(> textarea:focus) {\n  border-color: color-mix(in srgb, var(--focus) 75%, var(--line));\n  box-shadow: 0 0 0 2px var(--halo);\n}\n.apd tr:not(.managed):hover:not(:focus-within) {\n  background: var(--soft);\n}\n.apd tbody tr:focus-within {\n  background: var(--tint);\n}\n.apd .address:has([aria-invalid='true']),\n.apd .panes section:has(> textarea[aria-invalid='true']) {\n  --focus: var(--dsw-alias-state-error-primary);\n  --halo: color-mix(in srgb, var(--focus) 13%, transparent);\n  border-color: var(--focus);\n}\n.apd td input {\n  border-radius: 6px;\n  margin: 3px;\n  width: calc(100% - 6px);\n  padding: 6px 9px;\n}\n.apd td input:focus {\n  background: var(--dsw-alias-bg-base);\n  box-shadow:\n    inset 0 0 0 1px var(--focus),\n    0 0 0 2px var(--halo);\n}\n.apd button.apd-icon:not(.apd-remove):hover:not(:disabled) {\n  background: var(--tint);\n  color: var(--blue);\n}\n.apd button.apd-action:active:not(:disabled) {\n  transform: scale(0.97);\n}\n.apd button.primary:focus-visible {\n  outline-color: var(--dsw-alias-bg-base);\n  outline-offset: -4px;\n}\n.apd .grip:before {\n  transition:\n    width var(--ease),\n    background-color var(--ease);\n}\n.apd header .slogan {\n  font-size: 12px;\n  font-weight: 400;\n  letter-spacing: 0.025em;\n  color: var(--dim);\n  white-space: nowrap;\n}\n.apd .slogan::before {\n  content: '—';\n  margin-right: 8px;\n  color: var(--dim);\n}\n@container (max-width:580px) {\n  .apd header .slogan {\n    display: none;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .apd {\n    --ease: 0s;\n  }\n  .apd button,\n  .apd .grip:before {\n    transition: none;\n  }\n  .apd button.apd-action:active:not(:disabled) {\n    transform: none;\n  }\n}\n.apd table th:first-child,\n.apd table td:first-child {\n  width: 38px;\n  padding: 0;\n  text-align: center;\n}\n.apd table th:nth-child(2) {\n  width: 31%;\n}\n@keyframes curvo-spin {\n  to {\n    transform: rotate(1turn);\n  }\n}\n.apd .primary.apd-cancel svg {\n  animation: curvo-spin 1s linear infinite;\n  transform-origin: center;\n  transform-box: view-box;\n}\n@media (prefers-reduced-motion: reduce) {\n  .apd .primary.apd-cancel svg {\n    animation: none;\n  }\n}\n.apd table input[type='checkbox'] {\n  appearance: none;\n  display: inline-grid;\n  place-content: center;\n  width: 15px;\n  height: 15px;\n  margin: 0;\n  padding: 0;\n  vertical-align: middle;\n  cursor: pointer;\n  border-radius: 4px;\n  border: 1px solid color-mix(in srgb, var(--dim) 48%, transparent);\n  background: transparent;\n  color: var(--ink);\n  box-shadow: none;\n}\n.apd table input[type='checkbox']:is(:checked, :indeterminate) {\n  background: color-mix(in srgb, var(--ink) 14%, var(--dsw-alias-bg-base));\n  border-color: transparent;\n}\n.apd table input[type='checkbox']:checked:after {\n  content: '';\n  width: 4px;\n  height: 8px;\n  border: solid currentColor;\n  border-width: 0 1.6px 1.6px 0;\n  transform: translateY(-1px) rotate(45deg);\n}\n.apd table input[type='checkbox']:indeterminate:after {\n  content: '';\n  width: 8px;\n  height: 2px;\n  background: currentColor;\n  border-radius: 1px;\n}\n.apd table input[type='checkbox']:hover:not(:disabled) {\n  border-color: var(--dim);\n}\n.apd table input[type='checkbox']:focus-visible {\n  outline: 2px solid var(--focus);\n  outline-offset: 2px;\n}\n.apd table input[type='checkbox']:disabled {\n  cursor: default;\n}\n@media (forced-colors: active) {\n  .apd table input[type='checkbox'] {\n    appearance: auto;\n  }\n  .apd table input[type='checkbox']:after {\n    display: none;\n  }\n}\n.apd table tr.off td:not(:first-child):not(:last-child) {\n  color: var(--dim);\n  opacity: 0.7;\n}\n.apd table tr.off input:not([type='checkbox']) {\n  text-decoration: line-through;\n}\n.apd .picker {\n  flex: none;\n}\n.apd .method-picker {\n  width: 110px;\n  border-right: 1px solid var(--line);\n}\n.apd .picker button.pick,\n.apd .picker-list button {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  justify-content: space-between;\n  width: 100%;\n  color: var(--ink);\n  text-align: left;\n}\n.apd .method-picker .pick {\n  height: 100%;\n  border-radius: 9px 0 0 9px;\n  padding: 0 13px;\n}\n.apd .picker {\n  --paper: var(--dsw-alias-bg-overlay);\n  --chosen: color-mix(in srgb, var(--ink) 7%, var(--paper));\n}\n.apd[data-scheme='light'] .picker {\n  --paper: white;\n}\n.apd .picker .pick,\n.apd .picker .picker-list {\n  background: var(--paper);\n}\n.apd .picker button.pick:is(:hover, [aria-expanded='true']):not(:disabled) {\n  background: var(--chosen);\n}\n.apd .formats {\n  display: flex;\n  align-items: center;\n  flex: 1;\n  min-width: 0;\n  gap: 15px;\n  overflow-x: auto;\n  scrollbar-width: thin;\n  padding: 3px 1px;\n}\n.apd .formats label {\n  display: inline-flex;\n  gap: 6px;\n  align-items: center;\n  cursor: pointer;\n  white-space: nowrap;\n  color: var(--dim);\n  font-size: 12px;\n}\n.apd .formats label:has(:checked),\n.apd .formats label:hover {\n  color: var(--ink);\n}\n.apd .formats input[type='radio'] {\n  appearance: auto;\n  accent-color: var(--blue);\n  margin: 0;\n  width: 14px;\n  height: 14px;\n  cursor: pointer;\n}\n.apd .formats label:has(:disabled) {\n  cursor: default;\n  opacity: 0.65;\n}\n.apd .formats input:focus-visible {\n  outline-offset: 1px;\n}\n.apd .picker svg {\n  flex: none;\n}\n.apd .pick svg {\n  color: var(--dim);\n  transition: transform var(--ease);\n}\n.apd .pick[aria-expanded='true'] svg {\n  transform: rotate(180deg);\n}\n.apd .picker-list {\n  position: fixed;\n  inset: auto;\n  margin: 0;\n  padding: 5px;\n  overflow: auto;\n  overscroll-behavior: contain;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 11px;\n  background: var(--dsw-alias-bg-overlay);\n  box-shadow: 0 6px 24px color-mix(in srgb, var(--ink) 14%, transparent);\n  font: inherit;\n}\n.apd .picker-list button {\n  min-height: 35px;\n  border-radius: 7px;\n  padding: 7px 10px;\n  font-size: 13px;\n}\n.apd .picker-list button:is([aria-selected='true'], :hover:not(:disabled)) {\n  background: var(--chosen);\n  color: var(--ink);\n}\n.apd .picker-list button:focus-visible {\n  outline: 1px solid var(--blue);\n  outline-offset: -1px;\n}\n.apd .picker-list svg {\n  color: var(--blue);\n}\n.apd .picker-list small {\n  flex: 1;\n  color: var(--dim);\n  text-align: right;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  font: 11px var(--mono);\n}\n.apd .picker-list button:not([aria-selected='true']) small {\n  margin-right: 25px;\n}\n.apd [data-verb] {\n  font: 650 13px/1.5 var(--mono);\n  letter-spacing: 0.025em;\n  color: var(--verb);\n}\n.apd [data-verb='GET'] {\n  --verb: #137951;\n}\n.apd [data-verb='POST'] {\n  --verb: #a35f05;\n}\n.apd [data-verb='PUT'] {\n  --verb: #225fc4;\n}\n.apd [data-verb='PATCH'] {\n  --verb: #8252b9;\n}\n.apd [data-verb='DELETE'] {\n  --verb: #c13242;\n}\n.apd [data-verb='HEAD'] {\n  --verb: #087780;\n}\n.apd [data-verb='OPTIONS'] {\n  --verb: #a33877;\n}\n.apd[data-scheme='dark'] [data-verb] {\n  color: color-mix(in srgb, var(--verb) 46%, var(--ink));\n}\n@container (max-width:620px) {\n  .apd .method-picker {\n    width: 93px;\n  }\n  .apd .method-picker button.pick {\n    padding: 0 8px;\n    gap: 3px;\n  }\n  .apd .body-picker button.pick {\n    min-width: 100px;\n  }\n}\n.apd .prefs {\n  max-width: 740px;\n  margin: auto;\n  padding: clamp(16px, 4cqw, 42px);\n}\n.apd .prefs h1 {\n  font-size: 22px;\n  margin: 22px 0 6px;\n}\n.apd .prefs p {\n  color: var(--dim);\n  margin: 6px 0 20px;\n}\n.apd .setting {\n  padding: 16px;\n  display: flex;\n  align-items: center;\n  gap: 20px;\n}\n.apd .setting + .setting {\n  border-top: 1px solid var(--line);\n}\n.apd .timeout-field {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--dim);\n}\n.apd .timeout-field input {\n  width: 82px;\n  border-radius: 8px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  padding: 6px 8px;\n  background: var(--soft);\n  color: var(--ink);\n  text-align: center;\n}\n.apd .timeout-field input:focus {\n  outline: none;\n  border-color: var(--focus);\n  box-shadow: 0 0 0 3px var(--halo);\n}\n.apd .timeout-field input[aria-invalid='true'] {\n  border-color: var(--dsw-alias-state-error-primary);\n}\n.apd .setting div {\n  flex: 1;\n}\n.apd .prefs button.setting-info {\n  display: inline-grid;\n  place-items: center;\n  vertical-align: middle;\n  margin-left: 4px;\n  width: 24px;\n  height: 24px;\n  padding: 0;\n  border-radius: 50%;\n  color: var(--dim);\n}\n.apd .prefs button.setting-info:is(:hover, [aria-expanded='true']) {\n  background: var(--tint);\n  color: var(--blue);\n}\n.apd .prefs .setting-title,\n.apd .prefs .info-wrap {\n  display: flex;\n  align-items: center;\n  min-width: 0;\n  white-space: nowrap;\n}\n.apd .prefs .setting-title {\n  overflow-x: auto;\n  scrollbar-width: thin;\n}\n.apd .prefs .setting-title > strong {\n  font-weight: 400;\n}\n.apd .prefs .info-wrap {\n  min-width: 28px;\n  flex: 1;\n}\n.apd .prefs .inline-hint {\n  margin-left: 6px;\n  min-width: 0;\n  color: var(--dim);\n  font: 400 12px/24px system-ui;\n  flex: none;\n}\n.apd .prefs button.switch {\n  width: 42px;\n  height: 24px;\n  display: flex;\n  align-items: center;\n  border-radius: 9px;\n  padding: 3px;\n  --track: color-mix(in srgb, var(--ink) 16%, var(--dsw-alias-bg-base));\n  background: var(--track);\n  box-shadow: inset 0 0 0 1px var(--line);\n}\n.apd[data-scheme='dark'] .prefs button.switch[aria-checked='false'] {\n  --track: color-mix(in srgb, var(--ink) 23%, var(--dsw-alias-bg-base));\n}\n.apd .prefs button.switch[aria-checked='true'] {\n  --track: color-mix(in srgb, var(--blue) 78%, var(--dsw-alias-bg-base));\n  box-shadow: none;\n}\n.apd[data-scheme='dark'] .prefs button.switch[aria-checked='true'] {\n  --track: color-mix(in srgb, var(--blue) 85%, var(--ink));\n}\n.apd .prefs button.switch:hover:not(:disabled) {\n  box-shadow: 0 0 0 4px color-mix(in srgb, var(--track) 18%, transparent);\n}\n.apd .prefs button.switch:focus-visible {\n  outline-offset: 3px;\n}\n.apd .switch-thumb {\n  display: grid;\n  place-items: center;\n  width: 18px;\n  height: 18px;\n  border-radius: 6px;\n  background: var(--dsw-alias-bg-base);\n  color: var(--blue);\n  box-shadow: 0 1px 3px color-mix(in srgb, var(--ink) 18%, transparent);\n  transition: transform var(--ease);\n}\n.apd[data-scheme='dark'] .switch-thumb {\n  background: var(--ink);\n  color: var(--dsw-alias-bg-base);\n  box-shadow: none;\n}\n.apd .switch-thumb svg {\n  opacity: 0;\n  transition: opacity var(--ease);\n}\n.apd .switch[aria-checked='true'] .switch-thumb {\n  transform: translateX(18px);\n}\n.apd .switch[aria-checked='true'] .switch-thumb svg {\n  opacity: 1;\n}\n@media (forced-colors: active) {\n  .apd .prefs button.switch {\n    outline: 1px solid ButtonText;\n  }\n  .apd .prefs .switch .switch-thumb {\n    forced-color-adjust: none;\n    background: ButtonText;\n    color: ButtonFace;\n  }\n}\n.apd .prefs footer {\n  margin: 14px 2px;\n  min-height: 24px;\n}\n.apd .version {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  color: var(--dim);\n  font-size: 12px;\n  white-space: nowrap;\n}\n.apd .version small {\n  font: 11px var(--mono);\n  padding: 2px 6px;\n  border-radius: 6px;\n  background: var(--soft);\n}\n@media (forced-colors: active) {\n  .apd :is(input, select, textarea):focus {\n    outline: 2px solid Highlight !important;\n    outline-offset: -3px;\n  }\n}\n";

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
  setReveal
}) {
  const [seconds, setSeconds] = (0, import_react4.useState)(String(prefs.timeout));
  const [expanded, setExpanded] = (0, import_react4.useState)(null);
  function info(label, id2, hint) {
    return (0, import_react4.createElement)(
      "span",
      { className: "info-wrap" },
      (0, import_react4.createElement)(
        "button",
        {
          type: "button",
          className: "setting-info",
          "aria-label": `${label} · ${t("info")}`,
          "aria-controls": id2,
          "aria-expanded": expanded === id2,
          onClick: () => setExpanded(expanded === id2 ? null : id2)
        },
        (0, import_react4.createElement)(
          "svg",
          {
            width: 15,
            height: 15,
            viewBox: "0 0 20 20",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: 1.6,
            "aria-hidden": true
          },
          (0, import_react4.createElement)("circle", { cx: 10, cy: 10, r: 8 }),
          (0, import_react4.createElement)("path", { d: "M10 9.5v4M10 6.5v.1", strokeLinecap: "round" })
        )
      ),
      (0, import_react4.createElement)(
        "span",
        {
          id: id2,
          hidden: expanded !== id2,
          className: "inline-hint",
          tabIndex: 0
        },
        hint
      )
    );
  }
  function fieldTitle(label, hint, id2) {
    return (0, import_react4.createElement)("div", { className: "setting-title" }, (0, import_react4.createElement)("strong", null, label), info(label, id2, hint));
  }
  function close() {
    setSettings(false);
    warn("");
  }
  async function resetSettings() {
    warn("");
    setReveal(false);
    store.reset();
    setSeconds(String(DEFAULT_TIMEOUT));
    await store.settled();
    if (!store.read().failed) warn("resetDone");
  }
  function setting(k) {
    const disabled = busy || k === "secrets" && !prefs.remember;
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
          if (expanded) {
            if (e.target.id === expanded) e.target.previousElementSibling?.focus();
            setExpanded(null);
          } else close();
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
        button("back", close, { autoFocus: true }, "← " + t("back")),
        space,
        button("reset", resetSettings, { disabled: busy, title: t("resetHint") })
      ),
      (0, import_react4.createElement)("h1", null, t("networkSettings")),
      (0, import_react4.createElement)(
        "section",
        null,
        (0, import_react4.createElement)(
          "div",
          { className: "setting" },
          fieldTitle(t("timeoutLabel"), t("timeoutHint"), "curvo-timeout-hint"),
          (0, import_react4.createElement)(
            "label",
            { className: "timeout-field" },
            (0, import_react4.createElement)("input", {
              type: "number",
              min: 1,
              max: MAX_TIMEOUT,
              step: 1,
              value: seconds,
              disabled: busy,
              "aria-label": t("timeoutLabel"),
              "aria-describedby": "curvo-timeout-hint",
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
      (0, import_react4.createElement)("h1", null, t("privacy")),
      (0, import_react4.createElement)("section", null, ...["remember", "responses", "secrets", "mask", "maskCurl"].map(setting)),
      (0, import_react4.createElement)(
        "footer",
        null,
        (0, import_react4.createElement)(
          "span",
          { role: "status", className: failed ? "bad" : "good" },
          failed ? t("failed") : note ? t(note) : ""
        ),
        space,
        (0, import_react4.createElement)(
          "span",
          { className: "version" },
          (0, import_react4.createElement)(Icon, { size: 15, stroke: "currentColor" }),
          t("title"),
          (0, import_react4.createElement)("small", null, "v1.0.0")
        )
      )
    )
  );
}

// src/client/RequestPanel.js
var import_react6 = require("react");

// src/client/RequestTable.js
var import_react5 = require("react");
function RequestTable({ t, name, f, change, busy, store, masked, button }) {
  const rows = f[name];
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
    function field(j) {
      const label = t(j ? "value" : "key");
      return (0, import_react5.createElement)(
        "td",
        null,
        (0, import_react5.createElement)("input", {
          value: pair[j],
          type: masked && name === "headers" && j === 1 && sensitive(pair[0]) ? "password" : "text",
          autoComplete: "off",
          spellCheck: false,
          disabled: busy,
          readOnly: managed && j === 1,
          placeholder: label,
          "aria-label": label + " " + (i + 1),
          onChange: (e) => {
            const next = rows.slice();
            next[i] = copyPair(pair, pair.slice());
            next[i][j] = e.target.value;
            update(next);
          }
        }),
        managed && j === 1 && (0, import_react5.createElement)("small", null, t("managed"))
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
      { key: i, className: managed ? "managed" : enabled(pair) ? "" : "off" },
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

// src/client/RequestPanel.js
function RequestPanel({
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
}) {
  const tabs = ["params", "requestHeaders", "requestBody", "curl"];
  const editor = tab === "curl" && prefs.maskCurl && !reveal && privateCurl ? (0, import_react6.createElement)("div", { className: "empty" }, t("hidden")) : tab === "curl" ? (0, import_react6.createElement)("textarea", {
    className: "curl-editor",
    value: text,
    readOnly: busy,
    placeholder: t("intro") + "\n\n" + sample,
    spellCheck: false,
    "aria-invalid": !!f.issue && note === f.issue,
    "aria-label": t("curlImport"),
    onPaste: () => setReveal(false),
    onChange: (e) => importCurl(e.target.value)
  }) : f.issue ? (0, import_react6.createElement)("div", { className: "empty" }, t("invalid")) : tab === "requestBody" ? (0, import_react6.createElement)("textarea", {
    value: f.body,
    readOnly: busy,
    placeholder: t("requestBody"),
    spellCheck: false,
    "aria-label": t(tab),
    onChange: (e) => change({ body: e.target.value, explicit: false })
  }) : (0, import_react6.createElement)(RequestTable, {
    t,
    name: tab === "params" ? "query" : "headers",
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
        const list = k === "params" ? f.query : k === "requestHeaders" ? f.headers : [];
        const used = list.filter((r) => enabled(r) && (k === "params" || !isManaged(r[0]))).length;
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
var import_react8 = require("react");

// src/client/JsonView.js
var import_react7 = require("react");
function highlight(line, ranges = []) {
  let at = 0, r = 0;
  return jsonTokens(line).map(([kind, v], i) => {
    const start = at, end = at += v.length, parts = [];
    let from = start;
    while (r < ranges.length && ranges[r].start < end) {
      const hit = ranges[r], left = Math.max(start, hit.start), right = Math.min(end, hit.end);
      if (from < left) parts.push(line.slice(from, left));
      parts.push(
        (0, import_react7.createElement)("mark", { key: left, className: hit.current ? "current" : "" }, line.slice(left, right))
      );
      from = right;
      if (hit.end > end) break;
      r++;
    }
    if (from < end) parts.push(line.slice(from, end));
    return kind ? (0, import_react7.createElement)("span", { className: "tok-" + kind, key: i }, parts) : parts;
  });
}
function JsonView({ pretty, t, wrap, toolbar }) {
  const model = (0, import_react7.useMemo)(() => indexJson(pretty), [pretty]);
  const [closed, setClosed] = (0, import_react7.useState)(/* @__PURE__ */ new Set()), [limit, setLimit] = (0, import_react7.useState)(600);
  const [searching, setSearching] = (0, import_react7.useState)(false), [term, setTerm] = (0, import_react7.useState)(""), [index, setIndex] = (0, import_react7.useState)(0);
  const [earlier, setEarlier] = (0, import_react7.useState)(0), [extra, setExtra] = (0, import_react7.useState)(0);
  const tree = (0, import_react7.useRef)(), input = (0, import_react7.useRef)(), findButton = (0, import_react7.useRef)();
  const debounce = (0, import_react7.useRef)(), composing = (0, import_react7.useRef)(false);
  (0, import_react7.useEffect)(() => () => clearTimeout(debounce.current), []);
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
  const search = (0, import_react7.useMemo)(() => findJson(model, term), [model, term]);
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
  (0, import_react7.useEffect)(() => {
    const panel = tree.current.closest(".apd");
    function keydown(e) {
      if (e.isComposing || e.defaultPrevented) return;
      if ((e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === "f") {
        e.preventDefault();
        e.stopPropagation();
        setSearching(true);
        input.current?.focus();
        input.current?.select();
      } else if (e.key === "Escape" && input.current) {
        e.preventDefault();
        e.stopPropagation();
        dismiss();
      }
    }
    panel?.addEventListener("keydown", keydown, true);
    return () => panel?.removeEventListener("keydown", keydown, true);
  }, []);
  (0, import_react7.useEffect)(() => {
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
  const render = ({ i, folded, end }) => {
    const title = t(folded ? "open" : "fold") + " · " + (i + 1);
    return (0, import_react7.createElement)(
      "div",
      { className: "jrow", key: i },
      (0, import_react7.createElement)("span", { "aria-hidden": true, className: "ln" }, i + 1),
      end !== void 0 ? (0, import_react7.createElement)(
        "button",
        {
          type: "button",
          className: "arrow",
          disabled: !!search,
          "aria-label": title,
          title,
          "aria-expanded": !folded,
          onClick: () => toggle(i)
        },
        folded ? "▸" : "▾"
      ) : (0, import_react7.createElement)("span"),
      (0, import_react7.createElement)(
        "span",
        { className: "code" },
        highlight(model.lines[i], findRanges(model.lines[i], search, i, index)),
        folded && (0, import_react7.createElement)(
          "button",
          { type: "button", className: "ellipsis", title, onClick: () => toggle(i) },
          "… " + (end - i - 1) + " L"
        ),
        folded && model.lines[end].trim()
      )
    );
  };
  return [
    toolbar(
      action(t, "findJson", () => searching ? dismiss() : setSearching(true), {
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
    (0, import_react7.createElement)(
      "div",
      { key: "viewport", className: "json-viewport" },
      searching && (0, import_react7.createElement)(
        "div",
        { key: "find", className: "json-find", role: "search" },
        (0, import_react7.createElement)("input", {
          ref: input,
          autoFocus: true,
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
        (0, import_react7.createElement)(
          "small",
          { role: "status" },
          total ? `${index + 1} / ${total}` : term ? t("findNone") : "0 / 0"
        ),
        action(t, "findPrev", () => step(-1), { disabled: !total, title: "Shift + Enter" }),
        action(t, "findNext", () => step(1), { disabled: !total, title: "Enter" }),
        action(t, "findClose", dismiss, { title: "Esc" })
      ),
      (0, import_react7.createElement)(
        "div",
        { key: "tree", ref: tree, className: "scroll tree" + (wrap ? "" : " nowrap"), tabIndex: 0 },
        first > 0 && (0, import_react7.createElement)(
          "button",
          {
            type: "button",
            className: "add",
            onClick: () => setEarlier(earlier + Math.min(first, 600))
          },
          t("findEarlier")
        ),
        (0, import_react7.createElement)("div", { className: "listing" }, rows.map(render)),
        more && (0, import_react7.createElement)(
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
}) {
  const suffix = result?.truncated ? "+" : "";
  const info = (0, import_react8.createElement)(
    "div",
    { className: "line" },
    (0, import_react8.createElement)("strong", null, t("response")),
    space,
    result && (0, import_react8.createElement)(
      "b",
      { className: "pill " + (result.status >= 400 ? "bad" : result.status >= 300 ? "warn" : "good") },
      `${result.status} ${result.reason}`
    ),
    result && (0, import_react8.createElement)("small", null, `${result.ms} ms`),
    result && (0, import_react8.createElement)(
      "small",
      { title: `${result.bytes.toLocaleString()} B${suffix}` },
      byteSize(result.bytes) + suffix
    ),
    button(full ? "restore" : "grow", () => maximize(!full))
  );
  const toolbar = (...extra) => (0, import_react8.createElement)(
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
    )
  );
  const response = result ? (0, import_react8.createElement)(
    "section",
    { className: "response-panel" },
    info,
    active === "pretty" ? (0, import_react8.createElement)(JsonView, { pretty, t, wrap, toolbar }) : toolbar(),
    result.truncated && active === "raw" && (0, import_react8.createElement)("div", { className: "alert warn" }, t("truncated")),
    active !== "pretty" && (0, import_react8.createElement)(
      "pre",
      { key: active, tabIndex: 0, style: { whiteSpace: wrap ? "pre-wrap" : "pre" } },
      content || t("none")
    ),
    feedback
  ) : (0, import_react8.createElement)(
    "section",
    { className: "response-panel" },
    info,
    busy && (0, import_react8.createElement)("progress", { "aria-label": t("busy") }),
    (0, import_react8.createElement)(
      "div",
      { className: "empty", role: "status" },
      error ? (0, import_react8.createElement)("span", { className: "bad" }, error) : (0, import_react8.createElement)("div", null, (0, import_react8.createElement)("b", null, "{ }"), t(busy ? "busy" : "empty"))
    ),
    feedback
  );
  return response;
}

// src/client/Panel.js
function Panel({ useTheme, t, store, ctx }) {
  const scheme = useTheme((snapshot) => snapshot.active.colorScheme);
  (0, import_react9.useSyncExternalStore)(
    (fn) => ctx.locale.subscribe(fn),
    () => ctx.locale.getSnapshot()
  );
  const { text, form, result, error, busy, failed, prefs, loading, memory, excluded, saving } = (0, import_react9.useSyncExternalStore)(store.subscribe, store.read);
  const limits = t("limits").replace("%s", String(prefs.timeout));
  (0, import_react9.useEffect)(() => () => store.flush(), []);
  const [settings, setSettings] = (0, import_react9.useState)(false), [reveal, setReveal] = (0, import_react9.useState)(false);
  const [full, maximize] = (0, import_react9.useState)(false);
  const f = (0, import_react9.useMemo)(() => form || decode(text), [form, text]);
  const masked = prefs.mask && !reveal, privateCurl = !!text && (f.headers.some(([k]) => sensitive(k)) || !!f.issue && /(cookie|authorization|token|api[-_]?key|secret|password|(?:^|\s)-b)/i.test(text));
  const [tab, setTab] = (0, import_react9.useState)("curl"), [view, setView] = (0, import_react9.useState)("pretty"), [wrap, setWrap] = (0, import_react9.useState)(true), [note, setNote] = (0, import_react9.useState)("");
  const pretty = (0, import_react9.useMemo)(() => result && !result.truncated ? format(result.raw) : null, [result]);
  const bodyPretty = (0, import_react9.useMemo)(() => format(f.body), [f.body]);
  const active = view === "pretty" && !pretty ? "raw" : view, content = active === "pretty" ? pretty : result?.[active];
  const spec = (0, import_react9.useMemo)(() => exportSpec(result, active), [result, active]);
  const [toast, setToast] = (0, import_react9.useState)(null);
  const timer = (0, import_react9.useRef)(), sequence = (0, import_react9.useRef)(0);
  (0, import_react9.useEffect)(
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
  const feedback = toast && (0, import_react9.createElement)(
    "div",
    { className: "curvo-toast", role: toast.failed ? "alert" : "status", "aria-atomic": true },
    (0, import_react9.createElement)(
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
      (0, import_react9.createElement)("path", { d: toast.failed ? "M12 5v9m0 5v.1" : glyphs.started })
    ),
    (0, import_react9.createElement)("div", null, t(toast.key), toast.detail && (0, import_react9.createElement)("small", null, toast.detail))
  );
  const space = (0, import_react9.createElement)("span", { className: "space" });
  const button = action.bind(null, t);
  const warn = (key) => setNote(key);
  function edit(s, next) {
    store.edit(s, next);
    warn("");
  }
  function clearAll() {
    store.clear();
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
    if (busy) return;
    if (f.issue) {
      setTab("curl");
      return warn(f.issue);
    }
    if (!f.url) return warn("urlError");
    if (f.headers.filter(enabled).some(([k, v]) => !k.trim() && v)) {
      setTab("requestHeaders");
      return warn("missing");
    }
    if ((f.body || f.explicit) && ["GET", "HEAD"].includes(f.method)) {
      setTab("requestBody");
      return warn("method");
    }
    const ac = store.start();
    if (!ac) return;
    warn("");
    setView("pretty");
    try {
      const r = await fetch("/curvo/send", {
        method: "POST",
        headers: { "X-Curvo": "send", "X-Curvo-Timeout": String(prefs.timeout) },
        body: text,
        signal: ac.signal
      });
      const data = await r.json();
      if (!r.ok || data.error)
        store.finish(
          ac,
          null,
          t(data.error || "network").replace("%s", String(prefs.timeout)) + " " + (data.code || "")
        );
      else store.finish(ac, { ...data, exportStem: exportStem(f.url) });
    } catch {
      store.finish(ac, null, t(ac.signal.aborted ? "stopped" : "network"));
    }
  }
  async function copy(value, key) {
    const id2 = ++sequence.current;
    try {
      await navigator.clipboard.writeText(value);
      if (id2 === sequence.current) notify(key);
    } catch {
      if (id2 === sequence.current) notify("manual", "", true);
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
  if (loading) return (0, import_react9.createElement)("div", { role: "status" }, t("loading"));
  if (settings)
    return (0, import_react9.createElement)(Settings, {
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
      setReveal
    });
  const sample = `curl 'https://jsonplaceholder.typicode.com/posts/1' -H 'Accept: application/json'`;
  const address = (0, import_react9.createElement)(
    "div",
    { className: "address" },
    (0, import_react9.createElement)(Picker, {
      t,
      value: f.method,
      disabled: busy || !!f.issue,
      onChange: (method) => change({ method })
    }),
    (0, import_react9.createElement)("input", {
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
  return (0, import_react9.createElement)(
    "div",
    { className: "apd", "data-scheme": scheme },
    (0, import_react9.createElement)("style", null, main_default),
    (0, import_react9.createElement)(
      "article",
      {
        onKeyDown: (e) => {
          if ((e.metaKey || e.ctrlKey) && e.key === "Enter" && !e.nativeEvent.isComposing) {
            e.preventDefault();
            if (!e.repeat) run();
          }
        }
      },
      (0, import_react9.createElement)(
        "header",
        null,
        (0, import_react9.createElement)(Icon, {}),
        (0, import_react9.createElement)("h1", null, t("title")),
        (0, import_react9.createElement)("small", { className: "slogan", lang: "en", title: t("tagline") }, t("slogan")),
        space,
        (0, import_react9.createElement)(
          "small",
          { role: "status", className: failed ? "bad" : "" },
          t(
            failed ? "failed" : busy ? "busy" : saving ? "saving" : memory && (text || result) ? "memory" : excluded ? "redacted" : result ? "saved" : text ? "draft" : "idle"
          )
        ),
        !text && button("sample", () => importCurl(sample)),
        button("clear", clearAll, { disabled: busy }),
        button("settings", () => {
          warn("");
          setReveal(false);
          setSettings(true);
        })
      ),
      (0, import_react9.createElement)(
        "div",
        { className: "bar" },
        address,
        button(busy ? "cancel" : "send", busy ? store.cancel : run, {
          className: "primary",
          disabled: !busy && !text.trim(),
          title: limits
        })
      ),
      (0, import_react9.createElement)(
        Split,
        { t, full },
        (0, import_react9.createElement)(RequestPanel, {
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
        (0, import_react9.createElement)(ResponsePanel, {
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
      (0, import_react9.createElement)(
        "footer",
        null,
        note && (0, import_react9.createElement)("b", { role: "status", className: "bad" }, t(note)),
        t(!prefs.remember && !prefs.responses ? "memory" : "policy"),
        space,
        (0, import_react9.createElement)("span", null, limits)
      )
    )
  );
}

// src/client/messages.js
var messages = {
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
  managed: ["系统管理 · 忽略输入值", "System managed · input ignored"],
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
  policy: ["本机只保留最新一条 · 在设置中管理隐私", "Latest entry only · Manage privacy in settings"],
  settings: ["设置", "Settings"],
  info: ["查看说明", "Show details"],
  back: ["返回 Curvo", "Back to Curvo"],
  privacy: ["数据与隐私", "Data and privacy"],
  remember: ["记住最近一次请求", "Remember latest request"],
  rememberHint: [
    "保存 URL、参数、请求头和请求体。未解析的 cURL 不保存。",
    "Save URL, parameters, headers and body. Unparsed cURL stays in memory."
  ],
  responses: ["记住最近一次响应", "Remember latest response"],
  responsesHint: [
    "保存响应正文、状态和过滤后的响应头。",
    "Save the response body, status and filtered headers."
  ],
  secrets: ["保存敏感请求头", "Remember sensitive headers"],
  secretsHint: [
    "将 Cookie、Authorization 等交给本机 Harness 凭证服务。关闭会移除已保存的值。",
    "Store Cookie, Authorization and similar headers in Harness credentials. Turn off to remove stored values."
  ],
  mask: ["隐藏表格中的敏感请求头", "Mask sensitive header values"],
  maskHint: [
    "只遮挡 Headers 表格里的敏感值，不影响 cURL 原文。",
    "Only mask values in the Headers table, not the cURL editor."
  ],
  maskCurl: ["隐藏含凭证的 cURL", "Hide cURL with sensitive headers"],
  maskCurlHint: [
    "默认直接显示原文。开启后需点击显示，复制仍包含真实值。",
    "Show original text by default. Enable to require Reveal. Copies still include the original values."
  ],
  reset: ["Reset", "Reset"],
  resetDone: ["已恢复默认设置。", "Defaults restored."],
  resetHint: [
    "恢复默认设置将记住当前请求和响应，移除已保存的敏感请求头，并取消界面遮挡。",
    "Restore defaults to remember the request and response, remove saved sensitive headers and turn off masking."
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

// src/client/store.js
async function vault(action2, ref, headers) {
  const r = await fetch("/curvo/send", {
    method: "POST",
    headers: { "X-Curvo": "send", "X-Curvo-Operation": "vault" },
    body: JSON.stringify({ action: action2, ref, headers }),
    signal: AbortSignal.timeout(8e3)
  });
  if (!r.ok) throw Error("storage");
  return r.json();
}
function latest(storage, transfer = vault) {
  const key = "dsh.curvo.request.v2", responseKey = "dsh.curvo.response.v2", previous = "dsh.curvo.latest.v1", legacy = "dsh.api-desk.latest.v1", config = "dsh.curvo.settings.v1", listeners = /* @__PURE__ */ new Set();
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
  const cleanup = "dsh.curvo.pending-clear";
  function sync(action2, token, headers) {
    if (action2 === "clear") storage().setItem(cleanup, token);
    queue = queue.then(async () => {
      await transfer(action2, token, headers);
      if (action2 === "clear" && storage().getItem(cleanup) === token) storage().removeItem(cleanup);
    }).catch(() => {
      state = { ...state, failed: true };
      emit();
    });
  }
  function persistResponse() {
    const db = storage(), result = prefs.responses ? state.result : null;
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
    const keep = prefs.remember && !clear;
    if (keep && (!text.trim() || parsed.issue)) {
      if (!prefs.secrets && ref) {
        sync("clear", ref);
        ref = null;
        const saved = JSON.parse(db.getItem(key) || "null");
        if (saved) db.setItem(key, JSON.stringify({ ...saved, ref: null, excluded: true }));
      }
      return;
    }
    const hidden = keep ? f.headers.filter((row) => enabled(row) && sensitive(row[0])) : [];
    const clean = keep && hidden.length ? encode({ ...f, headers: f.headers.filter(([k]) => !sensitive(k)) }) : keep ? text : "";
    const nextRef = hidden.length && prefs.secrets ? ref || crypto.randomUUID() : null;
    const record = { text: clean, ref: nextRef, excluded: !!hidden.length && !nextRef };
    if (keep) {
      record.offQuery = inactiveRows(f.query);
      record.offHeaders = inactiveRows(f.headers.filter(([k]) => !sensitive(k)));
    }
    state.excluded = record.excluded;
    if (ref && !nextRef) sync("clear", ref);
    else if (db.getItem(cleanup)) sync("clear", db.getItem(cleanup));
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
    const retry = storage().getItem(cleanup);
    if (retry) sync("clear", retry);
    const stored = JSON.parse(storage().getItem(config) || "{}");
    for (const k of Object.keys(defaults)) if (typeof stored?.[k] === "boolean") prefs[k] = stored[k];
    prefs.timeout = timeoutSeconds(stored?.timeout);
    if (stored?.temp === true)
      Object.assign(prefs, { remember: false, responses: false, secrets: false });
    const old = storage().getItem(previous) || storage().getItem(legacy);
    const item = JSON.parse(storage().getItem(key) || old || "null");
    const output = JSON.parse(storage().getItem(responseKey) || "null") || item?.result;
    if (prefs.responses && typeof output?.raw === "string" && typeof output.headers === "string") {
      state.result = output;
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
          f.headers.push(...headers);
          state = { ...state, form: f, text: encode(f) };
        }).catch(() => {
          state = { ...state, failed: true };
        }).finally(() => {
          state = { ...state, loading: false };
          emit();
        });
      } else if (old || ref || stored?.temp) persist();
    }
    if (stored?.temp !== void 0) storage().setItem(config, JSON.stringify(prefs));
  } catch {
    state.failed = true;
  }
  function save(text, result = null, error = "", busy = false, form = state.form, clear = false) {
    state = { text, result, error, busy, failed: false, form, prefs };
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
    state = { ...state, text, form: form || null, memory: !valid, saving: valid };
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
        storage().removeItem(config);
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
        storage().setItem(config, JSON.stringify(prefs));
      } catch {
        state.failed = true;
      }
      emit();
    },
    edit,
    clear() {
      if (!pending) save("", null, "", false, null, true);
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
      save(state.text, null, "", true);
      return pending;
    },
    finish(ac, result, error) {
      if (ac !== pending) return;
      pending = null;
      save(state.text, result, error);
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

// src/client/index.js
var id = "curvo";
var index_default = {
  inject: ["slots", "locale"],
  apply(ctx) {
    for (const [i, lang] of ["zh", "en"].entries())
      ctx.effect(
        () => ctx.locale.register(
          id,
          lang,
          Object.fromEntries(Object.entries(messages).map(([k, v]) => [k, v[i]]))
        )
      );
    const t = ctx.locale.bind(id), store = latest(() => window.localStorage);
    ctx.effect(() => {
      window.addEventListener("pagehide", store.flush);
      return () => {
        window.removeEventListener("pagehide", store.flush);
        store.dispose();
      };
    });
    ctx.slots.inject(
      "sidebar.panellist",
      () => ctx.slots.register({ name: "sidebar.panellist", id, order: 29, label: () => t("title") }, Icon)
    );
    ctx.slots.inject(
      "main",
      () => ctx.slots.register({ name: "main", key: id }, (props) => (0, import_react10.createElement)(Panel, { ...props, t, store, ctx }))
    );
  }
};
return module.exports.default;
}});
