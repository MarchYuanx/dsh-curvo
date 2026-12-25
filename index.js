// Generated from src/ by npm run build. Do not edit directly.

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

// src/host/index.js
var inject = ["webServer", "credentials"];
async function send(input, signal, blockedPort) {
  const { method, headers, body, follow, url, suppressType } = parse(input);
  if (blockedPort && url.port === blockedPort) fail("self");
  const start = performance.now();
  let target = url, response, opts = {
    method,
    headers,
    body: suppressType && body !== void 0 ? Buffer.from(body) : body,
    signal,
    redirect: "manual"
  };
  for (let n = 0; ; n++) {
    response = await fetch(target, opts);
    if (!follow || ![301, 302, 303, 307, 308].includes(response.status) || !response.headers.has("location"))
      break;
    const next = new URL(response.headers.get("location"), target);
    if (next.origin !== url.origin || n >= 5) break;
    await response.body?.cancel();
    if (response.status === 303 && opts.method !== "HEAD" || [301, 302].includes(response.status) && opts.method === "POST") {
      headers.delete("content-type");
      opts = { ...opts, method: "GET", body: void 0 };
    }
    target = next;
  }
  let bytes = 0, truncated = false;
  const chunks = [];
  if (response.body)
    for await (const chunk of response.body) {
      const left = 2097152 - bytes;
      chunks.push(chunk.subarray(0, left));
      bytes += Math.min(left, chunk.length);
      if (chunk.length > left) {
        truncated = true;
        break;
      }
    }
  return {
    status: response.status,
    reason: response.statusText,
    ms: Math.round(performance.now() - start),
    bytes,
    truncated,
    headers: Array.from(response.headers, ([k, v]) => `${k}: ${v}`).join("\n"),
    raw: Buffer.concat(chunks).toString("utf8")
  };
}
async function vault(credentials, input) {
  const { action, ref, headers, tabId = "primary" } = JSON.parse(input);
  if (!/^[a-f0-9-]{36}$/.test(ref)) fail("access");
  if (typeof tabId !== "string" || tabId !== "primary" && !/^[a-f0-9-]{36}$/.test(tabId))
    fail("access");
  const key = tabId === "primary" ? "curvo/latest" : `curvo/tab-${tabId}`;
  if (action === "save") {
    if (!Array.isArray(headers) || !headers.every((p) => Array.isArray(p) && p.length === 2 && p.every((v) => typeof v === "string")))
      fail("header");
    await credentials.modifyRecord(key, async () => ({ kind: "grant", payload: { ref, headers } }));
    return { ok: true };
  }
  if (action === "clear") {
    await credentials.modifyRecord(
      key,
      async (current) => current?.payload?.ref === ref ? { kind: "grant", payload: null } : void 0
    );
    return { ok: true };
  }
  if (action !== "load") fail("access");
  const record = await credentials.readRecord(key);
  if (record?.payload?.ref !== ref) fail("access");
  return { headers: record.payload.headers };
}
function apply(ctx) {
  ctx.effect(() => {
    const stop = new AbortController();
    const dispose = ctx.webServer.register({
      kind: "exact",
      path: "/curvo/send",
      auth: "required",
      async handler(req, res, peer) {
        const reply = (status, data) => {
          if (res.destroyed) return;
          res.writeHead(status, {
            "Content-Type": "application/json",
            "Cache-Control": "no-store",
            "X-Content-Type-Options": "nosniff"
          });
          res.end(JSON.stringify(data));
        };
        const origin = new URL(ctx.webServer.getOrigin());
        const source = req.headers.origin;
        const local = ["127.0.0.1", "::1", "::ffff:127.0.0.1"].includes(req.socket.remoteAddress);
        const allowedOrigin = source === origin.origin || (source === void 0 || source === "null" || source === "file://") && req.headers["sec-fetch-site"] !== "cross-site";
        if (!local || peer?.principal?.kind !== "owner" || req.method !== "POST" || req.headers["x-curvo"] !== "send" || !allowedOrigin)
          return reply(403, { error: "access" });
        const abort = new AbortController(), timeout = AbortSignal.timeout(timeoutSeconds(req.headers["x-curvo-timeout"]) * 1e3);
        res.once("close", () => abort.abort());
        try {
          let size = 0;
          const chunks = [];
          for await (const chunk of req) {
            size += chunk.length;
            if (size > 524288) return reply(413, { error: "size" });
            chunks.push(chunk);
          }
          const input = Buffer.concat(chunks).toString();
          if (req.headers["x-curvo-operation"] === "vault")
            return reply(200, await vault(ctx.credentials, input));
          reply(
            200,
            await send(input, AbortSignal.any([abort.signal, timeout, stop.signal]), origin.port)
          );
        } catch (e) {
          reply(400, {
            error: e.desk || (timeout.aborted ? "timeout" : "network"),
            code: String(e.cause?.code || "").replace(/[^A-Z_0-9]/g, "").slice(0, 48)
          });
        }
      }
    });
    return () => {
      stop.abort();
      dispose();
    };
  });
}
export {
  apply,
  inject,
  parse,
  send
};
