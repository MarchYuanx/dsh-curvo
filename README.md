<p align="center">
  <img src="./docs/curvo-banner.svg" width="100%" alt="Curvo — Send. Receive. Simplify.">
</p>
<p align="center">
  <a href="https://www.npmjs.com/package/dsh-plugin-curvo"><img src="https://img.shields.io/npm/v/dsh-plugin-curvo" alt="Latest npm version"></a>
  <a href="https://www.npmjs.com/package/dsh-plugin-curvo#downloads"><img src="https://img.shields.io/badge/downloads-view%20on%20npm-475569" alt="View download statistics on npm"></a>
  <a href="https://github.com/MarchYuanx/dsh-curvo/actions/workflows/ci.yml"><img src="https://github.com/MarchYuanx/dsh-curvo/actions/workflows/ci.yml/badge.svg?branch=main" alt="Curvo checks on main"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/github/license/MarchYuanx/dsh-curvo" alt="MIT License"></a>
  <a href="https://github.com/MarchYuanx/dsh-curvo/stargazers"><img src="https://img.shields.io/github/stars/MarchYuanx/dsh-curvo?style=flat" alt="GitHub stars"></a>
</p>
<p align="center">
  English · <a href="./README.zh-CN.md">简体中文</a> · <a href="./CHANGELOG.md">Changelog</a> · <a href="./PRIVACY.md">Privacy</a> · <a href="https://github.com/MarchYuanx/dsh-curvo/issues">Issues</a>
</p>

Curvo is a lightweight API client for **DeepSeek Harness**. Paste a cURL command from your browser, change a header or query parameter, and inspect the JSON response without leaving your workspace.

**Agent Bridge** lets you prepare a request in chat and bring a response back as a quote. You decide when to send the request and what to share.

![Curvo Agent Bridge in DeepSeek Harness](https://raw.githubusercontent.com/MarchYuanx/dsh-curvo/v1.3.0/docs/screenshots/agent-send.png)

Curvo keeps the **request you're editing** separate from the **last response you received**. You can uncheck a parameter, change the request body, or paste a different command while keeping the previous result in view. Editing never sends a request.

## Install

### From npm (recommended)

In DeepSeek Harness, open **Plugins → Add plugin** and install the [npm package](https://www.npmjs.com/package/dsh-plugin-curvo) by name:

```text
dsh-plugin-curvo
```

To pin this release, use `dsh-plugin-curvo@1.3.2`. The declared DSH range is `>=0.3.0-rc.5 <1.0.0-0`. This includes later 0.x prereleases, not all of which have been tested. After installation, open **Curvo** in the sidebar. Running `npm install` in a project alone won't register it with Harness.

### From a local directory

Use this option for development or if your installer only accepts a local directory. Curvo was developed against DSH `0.3.0-rc.5`.

1. Download and extract the repository ZIP, or clone it:

   ```sh
   git clone https://github.com/MarchYuanx/dsh-curvo.git
   ```

2. In DeepSeek Harness, open **Plugins → Add plugin** and choose a local directory.
3. Select the repository root containing `package.json` and `cordis.patch.yml`, then open **Curvo** in the sidebar.

The repository includes the built plugin. You don't need to install development dependencies to use it. Keep the directory in place: a local installation links to it.

## Agent Bridge

<p align="center">
  <img src="https://raw.githubusercontent.com/MarchYuanx/dsh-curvo/v1.3.1/docs/agent-to-curvo.svg" width="48%" alt="Open an agent draft in Curvo">
  <img src="https://raw.githubusercontent.com/MarchYuanx/dsh-curvo/v1.3.1/docs/preview.svg" width="48%" alt="Quote a selected JSON field in chat">
</p>

**From chat to Curvo.** Ask the agent: “Prepare a Curvo GET draft for `https://jsonplaceholder.typicode.com/posts?userId=1`.” Choose **Open in Curvo** to edit the draft, or **Copy cURL**. Reopening a linked card keeps your edits. Check the destination, fill in or disable sensitive headers containing `<REPLACE_ME>`, then choose **Send**.

**From Curvo to chat.** To share just the first post, right-click `$[0]` in Pretty JSON and choose **Add to chat**. For the entire body, use the same action in the response toolbar. Check the title, content and target conversation, then choose **Add quote**.

![Previewing a Curvo quote](https://raw.githubusercontent.com/MarchYuanx/dsh-curvo/v1.3.0/docs/screenshots/add-chat.png)

The quote is added to your draft, not submitted. Add more quotes or type a question such as “Generate a Swift Codable model for this object.”

![Curvo and the agent in conversation](https://raw.githubusercontent.com/MarchYuanx/dsh-curvo/v1.3.0/docs/screenshots/agent-receive.png)

> Use sample data in chat. Tool arguments can remain in conversation history. Check names, paths and content for private data. Quotes are limited to 64 KiB; select a smaller node if needed. [Privacy notes](./PRIVACY.md)

## Try a request

Paste this command into the URL bar or the **cURL** tab. It reads one public sample post from JSONPlaceholder and needs no credentials.

```bash
curl 'https://jsonplaceholder.typicode.com/posts/1' \
  -H 'Accept: application/json'
```

1. Check the destination and choose **Send**, or press `⌘ Enter` / `Ctrl Enter`.
2. In **Pretty JSON**, search for `title`. Use `Enter` and `Shift Enter` to step through matches. Press `Esc` to close search and restore your folds.
3. Right-click the tab, duplicate it and change `/posts/1` to `/posts/2`. Send the copy and switch back to compare results.

> The previous response stays visible while a request is pending and after a network failure, timeout or cancellation. Any new HTTP response, including a 4xx or 5xx, replaces it. Cancelling cannot undo work the server has already performed.

Open up to **10 tabs** with **+** and run **5 requests** concurrently. Double-click a title to rename, drag to reorder, or right-click for more actions. Undo a close within five seconds. Duplicates exclude recognized sensitive headers, but still include URLs and bodies.

## Working with Curvo

**JSON Inspector** — Hover over a row in Pretty JSON to copy its value. Right-click for the key, key-value pair or JSON Path. Folded containers copy in full, and numbers retain their original spelling. Use the arrow keys to navigate and fold, Enter to copy and Shift+F10 for the menu.

![Curvo JSON Inspector](https://raw.githubusercontent.com/MarchYuanx/dsh-curvo/v1.3.0/docs/screenshots/json.png)

| Task | How it works |
| --- | --- |
| Edit a request | Choose `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`, or `OPTIONS`. Edit the URL directly or use the **Params** and **Request headers** tables. Uncheck a row to omit it without deleting it. |
| Set the body type | Choose JSON, text, XML, HTML, URL-encoded form, Auto, or No Content-Type. This changes the header, **not the body text**. Use **Format JSON** separately to indent valid JSON. |
| Read a large response | Drag the divider, double-click to reset it, or maximize the response. Fold objects and arrays. Search covers the entire formatted preview, including rows not yet displayed. |
| Copy or save | The active response tab determines the output: formatted JSON, raw text, or response headers. Search and folding don't change the exported text. Saving does not repeat the request. |
| Adjust the timeout | Open **Settings → Requests**. Enter a whole number from 1 to 300 seconds. The default is **30 seconds**. |

Imported headers managed by the HTTP client are collapsed by default. Select the hidden count to inspect them. Drag the divider to save your preferred split, or double-click to reset it.

![Editing a POST request in Curvo](https://raw.githubusercontent.com/MarchYuanx/dsh-curvo/v1.3.0/docs/screenshots/post.png)

### Keyboard shortcuts

| Action | macOS | Windows / Linux |
| --- | --- | --- |
| Send a request | `⌘ Enter` | `Ctrl Enter` |
| Find in Pretty JSON | `⌘ F` | `Ctrl F` |
| Next / previous match | `Enter` / `Shift Enter` | `Enter` / `Shift Enter` |
| Close search | `Esc` | `Esc` |

## Local data and privacy

<p align="center">
  <img src="https://raw.githubusercontent.com/MarchYuanx/dsh-curvo/v1.3.0/docs/screenshots/settings.png" width="680" alt="Curvo settings for requests, local storage and privacy">
</p>

Requests are sent by the local Harness host to the URL you specify. Curvo parses cURL as data; it doesn't run a shell command or read local files referenced by it.

| Setting | Default |
| --- | --- |
| Restore open tabs | On. Turn it off to retain at most one tab. Existing opt-outs are respected. |
| Remember the latest valid request and the latest response | On, independently configurable |
| Remember sensitive request headers | Off |
| Mask sensitive header values in the table | Off |
| Hide cURL containing sensitive headers | Off |

Curvo filters recognized sensitive headers such as `Authorization` and `Cookie` from ordinary local history. If you opt in to remembering them, Curvo uses the Harness credential service. **URLs, bodies, responses, and unrecognized custom headers can still contain private data.** Turn off both history switches before working with data you don't want retained.

Masking changes what you see. **Copying the original cURL still includes its real values.** Check it before sharing. The trash icon clears the current request and response. **Reset** restores defaults, including history retention; it is not a clear-history button.

## Compatibility and limits

- Import one HTTP(S) request at a time using Bash-style cURL. Common options include `--url`, `-X`, `-H`, `-b` (inline cookies), `-d`, `--data-raw`, `--data-binary` (inline text), `--json`, `-I`, and `-L`.
- Curvo is not a full cURL runtime. Shell expansion, file uploads, and arbitrary cURL flags aren't supported. The HTTP client manages headers such as `Host`, `Connection`, and `Content-Length`. Duplicate header names may be combined.
- Redirects are not followed by default. With `-L`, Curvo follows up to five same-origin redirects.
- Maximum command size: **512 KiB**. Response text is decoded as UTF-8 and previewed up to **2 MiB**. If truncated, only the preview is available for copying and body downloads are disabled. Binary downloads aren't supported.

## Development

Use Node.js 22.18+ or 24 LTS and npm. Edit `src/`, not the generated root entry points.

```sh
npm ci --ignore-scripts
npm run build
npm run check
```

See the [development guide (Chinese)](https://github.com/MarchYuanx/dsh-curvo/blob/v1.3.1/DEVELOPMENT.md) for the module layout and local checks. When [reporting an issue](https://github.com/MarchYuanx/dsh-curvo/issues), include your DSH version, operating system, and a minimal example with credentials and private data removed.

Released under the [MIT License](./LICENSE) by [MarchYuanx](https://github.com/MarchYuanx).
