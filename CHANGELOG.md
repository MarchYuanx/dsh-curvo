# Changelog

## 1.3.2 · DSH 0.x compatibility

- Allow DSH `>=0.3.0-rc.5 <1.0.0-0`, including `0.4.0-rc.1` and later 0.x releases. DSH 1.0 prereleases are excluded. No data migration is needed.
- 将 DSH 版本范围调整为 `>=0.3.0-rc.5 <1.0.0-0`，允许 `0.4.0-rc.1` 及后续 0.x 版本，不包括 1.0 预发布版。无需迁移数据。

## 1.3.1 · Plugin preview

- Updated the English and Chinese plugin descriptions and added a local illustration showing how to quote a JSON field in chat. Refreshed npm keywords and the Agent Bridge guide.
- 更新插件管理器的中英文介绍，新增本地插画，展示如何将 JSON 字段引用到会话。同步优化 npm 搜索关键词和 Agent Bridge 使用指南。

No changes to requests, sharing or storage. 请求、分享和存储行为不变。

## 1.3.0 · Agent Bridge

**From chat to API. From JSON to insight.**

- Prepare an editable request with `curvo_create_request`. Open the card in Curvo or copy cURL. The agent never sends the request.
- Add a response body or a JSON node to the current chat as a native quote. Preview the exact title and content before adding it. Only you submit the message.
- Highlight JSON request bodies, keep edits when reopening linked drafts, block unresolved credential placeholders and omit suspected private paths from quote titles.

- 让 Agent 准备请求草稿，从卡片打开 Curvo 或复制 cURL。请求仍由用户手动发送。
- 将响应正文或指定 JSON 节点作为原生引用添加到当前会话。先预览标题和内容，再添加到草稿，不自动发送消息。
- 请求体支持 JSON 高亮。重复打开关联卡片时保留编辑，发送前拦截未填写的凭证占位符，引用标题自动省略疑似敏感路径。

## 1.2.0 · JSON Inspector

**Inspect deeper. Copy faster.**

![JSON Inspector](https://raw.githubusercontent.com/MarchYuanx/dsh-curvo/v1.2.0/docs/screenshots/json.png)

- Copy JSON values, keys, pairs and paths directly from formatted responses. Keep large integers, trailing zeros and entire folded objects intact.
- Navigate fields with the keyboard, open the menu with Shift+F10 and copy with Enter.
- Collapse client-managed headers, keep table headers visible and remember the request/response split. Refined menus and confirmation dialogs.

- 在格式化响应中直接复制值、字段名、键值对和 JSON Path。保留长整数、小数末尾的零和折叠对象的完整内容。
- 用方向键浏览字段，Shift+F10 打开菜单，Enter 复制。
- 默认折叠系统托管请求头，优化表头吸顶、菜单和确认弹窗，自动记住请求区与响应区的分隔比例。

## 1.1.0 · Multi-request tabs / 多请求标签页

- Open up to 10 independent tabs and run up to 5 requests at once. Rename, reorder, duplicate without recognized sensitive headers, and undo a close for five seconds.
- Open tabs are restored by default. Request and response retention are separate; see [privacy notes](PRIVACY.md).
- Keep the previous response on timeout, network failure or cancellation. Label restored results and preserve JSON reading state across tab switches.
- Preserve duplicate header rows in the editor and quoted CRLF in cURL. Bound JSON search highlights, omit cleared query rows and align binary download checks.

- 最多打开 10 个独立标签页，同时发送 5 个请求。支持重命名、拖拽排序、复制时排除已识别的敏感请求头，以及关闭后 5 秒内撤销。
- 默认恢复上次打开的标签页。请求和响应仍可分别控制，详见[隐私说明](PRIVACY.md)。
- 超时、网络失败或取消后保留前一次响应；标注恢复的结果，切换标签时保留 JSON 阅读状态。
- 编辑器保留重复请求头，cURL 解析保留引号中的 CRLF。限制 JSON 搜索高亮数量，排除清空的查询参数，统一二进制下载判断。

## 1.0.0 · 2026-12-25

### English

First public release of Curvo for DeepSeek Harness.

#### Added

- Open Curvo from the DeepSeek Harness sidebar. Paste a Bash-style cURL command or start with a URL, then edit the method, query parameters, headers and body before sending.
- Enable or disable individual parameters and headers. Choose a body format to set `Content-Type` without rewriting the body.
- Inspect HTTP status, elapsed time and response size. Resize or maximize the response pane, switch between formatted JSON, raw text and headers, and copy or export the current view.
- Search formatted JSON across folded objects and paged rows. Formatting preserves large integer literals and duplicate keys.
- Configure a 1–300 second timeout (30 seconds by default). Control request and response retention separately and opt in to sensitive header storage.
- English and Simplified Chinese labels, light and dark themes, and keyboard shortcuts for sending and searching.

#### For early testers

- Curvo replaces the local `api-desk` registration. Disable the old plugin before installing Curvo if both appear in the sidebar.
- The latest valid request and latest response now use separate local records. Editing a draft leaves the previous response visible. A new send clears that response, even if the request fails.
- Existing history is migrated on load. An incomplete cURL edit no longer overwrites the last valid request. Older responses without source information use `response` as the export filename prefix.

#### Limits

One inline HTTP(S) request at a time, up to 512 KiB of command text. Response previews stop at 2 MiB. Truncated bodies cannot be downloaded. See [compatibility](./README.md#compatibility-and-limits) and [privacy](./PRIVACY.md).

### 简体中文

Curvo 面向 DeepSeek Harness 用户的首个公开版本。

#### 新增功能

- 从 DeepSeek Harness 侧栏打开 Curvo。可粘贴 Bash 格式的 cURL，或直接输入 URL，编辑方法、查询参数、请求头和正文后再发送。
- 支持单独启用或停用参数和请求头。选择请求体格式时只设置 `Content-Type`，不改写正文。
- 显示 HTTP 状态、耗时和响应大小。支持拖动、最大化响应区，切换格式化 JSON、原文和响应头，复制或导出当前视图。
- 可跨折叠节点和分页搜索 JSON。格式化时保留长整数原文和重复键。
- 超时时间支持 1–300 秒，默认 30 秒。请求和响应可分别设置是否保留，敏感请求头需主动开启保存。
- 支持简体中文、英文、明暗主题以及发送和搜索快捷键。

#### 内测用户升级说明

- Curvo 替代了早期本地版 `api-desk`。如果侧栏有两个入口，请停用旧版。
- 最近一次有效请求和最近一次响应分开保存。编辑草稿时保留上一次响应；重新发送会清空旧响应，即使新请求失败也不会恢复。
- 加载时迁移旧记录。尚未写完的 cURL 不会覆盖最后一次有效请求。缺少来源信息的旧响应，导出文件名以 `response` 开头。

#### 使用限制

一次发送一条内联 HTTP(S) 请求，命令最多 512 KiB，响应最多预览 2 MiB。被截断的正文不能下载。详见[兼容范围与限制](./README.zh-CN.md#兼容范围与限制)和[隐私说明](./PRIVACY.md#简体中文)。
