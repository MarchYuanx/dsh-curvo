# Changelog

[English](#english) · [简体中文](#简体中文)

## Unreleased · 1.0.0

### English

First public release in preparation. The version in the package manifest is `1.0.0`; no release date has been assigned.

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

首个公开版本正在准备中。当前包版本为 `1.0.0`，尚未确定发布日期。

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
