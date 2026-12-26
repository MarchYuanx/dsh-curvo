# Curvo privacy notes · 隐私说明

[English](#english) · [简体中文](#简体中文) · `1.3.0`

## English

**Curvo restores open tabs and remembers the latest valid request and response per tab by default.** To avoid saving them, turn off **Save requests** and **Save responses** before pasting data. Turn off **Restore open tabs** to avoid saving tab names and order.

Opting into tab restoration moves history to IndexedDB and stores the active tab, names, order and selected views. Content settings apply to each tab. Switching restoration off retains only the active tab according to those settings. Closing a tab removes its saved records; the last close can be undone from memory for five seconds. Failed credential deletion may leave a local reference for retry on startup. Restoration never sends requests.

### Where data goes

- Curvo parses pasted text locally. Pasting and editing do not contact the destination. **Send** or the send shortcut passes the request to the local Harness host, which contacts the specified server. The built-in example contacts `jsonplaceholder.typicode.com` only if sent.
- The destination receives the request, including enabled headers and body. With `-L`, Curvo follows up to five same-origin redirects. Cancelling cannot retract data already sent.
- Curvo does not automatically send requests or responses to an AI model. Agent draft arguments can remain in Harness chat history: use sample data only. Opening a card imports a draft, not a network request. With tab restoration and request saving on, a digest of the session and call identifiers links the saved tab to its card.
- **Add to chat** inserts the previewed title and content into the selected Harness draft, without submitting it. The title can include a method, tab name, shortened path and JSON Path. Sensitive-path detection is heuristic; review the title and content before adding. Harness may retain drafts and messages independently. Clearing Curvo does not erase them.

### What stays on this device

| Data                                 | Default | Storage and scope                                                                                                                                                                                                    |
| ------------------------------------ | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Latest valid request                 | On      | Harness UI local storage: URL, query, body, ordinary headers and disabled rows. Invalid or incomplete edits don't replace the last valid draft.                                                                      |
| Latest response                      | On      | Harness UI local storage: response text up to 2 MiB, filtered response headers, status, duration, byte count and truncation flag. When request history is enabled, a path-derived filename prefix may also be saved. |
| Recognized sensitive request headers | Off     | If explicitly enabled, values are kept by the Harness credential service. Local history holds a reference. Actual storage protection depends on the configured provider.                                             |
| Preferences                          | Local   | Timeout, history and masking choices. These are not per-chat settings.                                                                                                                                               |

Header filtering uses names such as `Authorization`, `Cookie`, and names containing `token` or `api-key`. **It is not a general secret scanner.** URLs, path segments, query parameters, custom headers and request or response bodies may contain personal data or credentials, including values echoed by a server. Ordinary local history is not an encrypted vault.

### Control and deletion

JSON Inspector runs locally. Copying a field sends its contents to the system clipboard, not to a server. The divider ratio is a local preference; double-click the divider to reset it.

- Turning off a history switch removes its saved record. Disabling sensitive header retention requests deletion of the saved values. If storage reports an error, retry clearing before uninstalling.
- The trash icon clears only the current tab. **Settings → Local Storage → Clear local data** clears all Curvo tabs, drafts, responses and undo history and requests removal of saved sensitive headers. It keeps preferences and cannot be undone. **Restore defaults** may save the current data again; it is not a deletion control.
- Both masking options are off by default. Masking does not change what is sent. Copying the original cURL can include actual credentials even when its display is hidden.
- Clipboard contents, exported files and server logs are outside Curvo's control. Check filenames and contents before sharing. Clear local data **before** uninstalling; uninstalling alone is not a verified deletion method.

For questions, [open an issue](https://github.com/MarchYuanx/dsh-curvo/issues) with a synthetic example. Never include live credentials, private URLs or unredacted screenshots.

## 简体中文

**Curvo 默认恢复打开的标签页并保存各页最近一次有效请求和响应。** 不希望保存内容时，请在粘贴前关闭 **保存请求内容** 和 **保存响应内容**。如不希望保存标签名称和顺序，请同时关闭 **恢复上次打开的标签页**。

开启标签恢复会把记录迁移到 IndexedDB，并保存当前标签、名称、顺序和选中的视图。内容保存选项对每个标签页生效。关闭恢复后，仅按隐私设置保留当前页。关闭标签页会移除对应的本地记录，最后一次关闭的内容可在内存中保留 5 秒供撤销。凭证清理失败时，本机可能保留引用以便启动时重试。恢复不会自动发送请求。

### 数据会发到哪里

- Curvo 在本机解析粘贴的文本。粘贴和编辑不会访问目标接口。点击 **发送** 或使用发送快捷键后，本机 Harness 会向指定服务器发出请求。内置示例只有在发送时才会访问 `jsonplaceholder.typicode.com`。
- 目标服务器会收到请求，包括启用的请求头和正文。使用 `-L` 时最多跟随 5 次同源重定向。取消操作无法撤回已经发出的数据。
- Curvo 不会自动将请求或响应发给 AI。Agent 草稿参数可能留在 Harness 会话记录中，请只使用示例数据。打开卡片只导入草稿，不会发送请求。开启标签恢复和请求保存时，会保存会话与调用标识的摘要，用来定位原标签页。
- **添加到会话** 将预览中的标题和内容插入目标聊天草稿，不自动发送。标题可能含请求方法、标签名、短路径和 JSON Path。敏感路径识别并非万无一失，请核对标题和正文。Harness 可能单独保存草稿及消息；清除 Curvo 数据不会删除这些内容。

### 本机保留的内容

| 数据               | 默认设置 | 存储位置和范围                                                                                                                                  |
| ------------------ | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| 最近一次有效请求   | 开启     | Harness 界面的本地存储：URL、查询参数、正文、普通请求头和停用的参数行。未完成或无法解析的编辑不会替换最后一次有效草稿。                         |
| 最近一次响应       | 开启     | Harness 界面的本地存储：最多 2 MiB 的响应文本、过滤后的响应头、状态、耗时、字节数和截断标记。开启请求记忆时，还可能保存由路径生成的文件名前缀。 |
| 已识别的敏感请求头 | 关闭     | 主动开启后，字段值由 Harness 凭证服务保管，本地记录保留引用。实际保护方式取决于所用的凭证服务。                                                 |
| 偏好设置           | 本机保存 | 包含超时时间、记忆和遮挡选项，不按聊天会话隔离。                                                                                                |

过滤规则依据字段名称识别 `Authorization`、`Cookie` 以及含 `token`、`api-key` 等字样的请求头。**它不能识别所有敏感数据。** URL 路径、查询参数、自定义字段、请求体和响应正文都可能含有个人数据或凭证，包括服务器原样返回的值。普通本地记录不是加密保险箱。

### 控制和删除数据

JSON Inspector 在本机运行，复制的字段会写入系统剪贴板，不会上传至服务器。分隔条比例作为本地偏好保存，双击分隔条即可重置。

- 关闭某一项记忆开关会移除对应的已保存记录。关闭敏感请求头保存时，Curvo 会请求清除已保存的值。如果界面提示存储失败，请在卸载前重试清除。
- 主界面的垃圾桶只清空当前页。**设置 → 本地存储 → 清除本地数据** 会清除 Curvo 所有标签页、草稿、响应和撤销记录，并请求移除已保存的敏感请求头。此操作保留设置，不可撤销。**恢复默认设置** 可能重新保存当前内容，不是删除操作。
- 两个遮挡选项默认均关闭。遮挡不改变实际发送的内容。即使界面隐藏了 cURL，复制原文仍可能包含真实凭证。
- 系统剪贴板、导出文件和目标服务器日志不受 Curvo 控制。分享前请检查文件名和内容。请在卸载前主动清空本地数据，不能假定卸载插件会一并删除记录。

如有疑问，请用虚构示例[提交反馈](https://github.com/MarchYuanx/dsh-curvo/issues)，不要附带真实凭证、内部地址或未脱敏的截图。
