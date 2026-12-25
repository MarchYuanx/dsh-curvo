# Curvo privacy notes · 隐私说明

[English](#english) · [简体中文](#简体中文) · `1.0.0`

## English

**Curvo remembers your latest valid request and latest response by default.** To work without retaining them, open **Settings → Data and privacy** and turn off **Remember latest request** and **Remember latest response** **before** pasting data. The current contents can still be visible in memory until cleared.

### Where data goes

- Curvo parses pasted text locally. Pasting and editing do not contact the destination. **Send** or the send shortcut passes the request to the local Harness host, which contacts the specified server. The built-in example contacts `jsonplaceholder.typicode.com` only if sent.
- The destination receives the request, including enabled headers and body. With `-L`, Curvo follows up to five same-origin redirects. Cancelling cannot retract data already sent.
- Curvo does not forward requests to a developer-operated proxy, analytics service or AI model. DeepSeek Harness, the operating system and the destination have their own data-handling policies. Pasting a request into a chat is separate from using Curvo.

### What stays on this device

| Data | Default | Storage and scope |
| --- | --- | --- |
| Latest valid request | On | Harness UI local storage: URL, query, body, ordinary headers and disabled rows. Invalid or incomplete edits don't replace the last valid draft. |
| Latest response | On | Harness UI local storage: response text up to 2 MiB, filtered response headers, status, duration, byte count and truncation flag. When request history is enabled, a path-derived filename prefix may also be saved. |
| Recognized sensitive request headers | Off | If explicitly enabled, values are kept by the Harness credential service. Local history holds a reference. Actual storage protection depends on the configured provider. |
| Preferences | Local | Timeout, history and masking choices. These are not per-chat settings. |

Header filtering uses names such as `Authorization`, `Cookie`, and names containing `token` or `api-key`. **It is not a general secret scanner.** URLs, path segments, query parameters, custom headers and request or response bodies may contain personal data or credentials, including values echoed by a server. Ordinary local history is not an encrypted vault.

### Control and deletion

- Turning off a history switch removes its saved record. Disabling sensitive header retention requests deletion of the saved values. If storage reports an error, retry clearing before uninstalling.
- The trash icon clears the current request and response and their saved records. It does not remove preferences. **Reset** restores defaults and may save the current data again. It is not a deletion control.
- Both masking options are off by default. Masking does not change what is sent. Copying the original cURL can include actual credentials even when its display is hidden.
- Clipboard contents, exported files and server logs are outside Curvo's control. Check filenames and contents before sharing. Clear local data **before** uninstalling; uninstalling alone is not a verified deletion method.

For questions, [open an issue](https://github.com/MarchYuanx/dsh-curvo/issues) with a synthetic example. Never include live credentials, private URLs or unredacted screenshots.

## 简体中文

**Curvo 默认记住最近一次有效请求和最近一次响应。** 如果不希望保留记录，请在粘贴数据前进入 **设置 → 数据与隐私**，关闭 **记住最近一次请求** 和 **记住最近一次响应**。关闭保存后，当前内容仍可能留在内存和界面中，直到主动清空。

### 数据会发到哪里

- Curvo 在本机解析粘贴的文本。粘贴和编辑不会访问目标接口。点击 **发送** 或使用发送快捷键后，本机 Harness 会向指定服务器发出请求。内置示例只有在发送时才会访问 `jsonplaceholder.typicode.com`。
- 目标服务器会收到请求，包括启用的请求头和正文。使用 `-L` 时最多跟随 5 次同源重定向。取消操作无法撤回已经发出的数据。
- Curvo 不会将请求转发给开发者运营的代理、统计服务或 AI 模型。DeepSeek Harness、操作系统和目标服务各自有独立的数据处理规则。在聊天框中粘贴请求与在 Curvo 中操作是两件不同的事。

### 本机保留的内容

| 数据 | 默认设置 | 存储位置和范围 |
| --- | --- | --- |
| 最近一次有效请求 | 开启 | Harness 界面的本地存储：URL、查询参数、正文、普通请求头和停用的参数行。未完成或无法解析的编辑不会替换最后一次有效草稿。 |
| 最近一次响应 | 开启 | Harness 界面的本地存储：最多 2 MiB 的响应文本、过滤后的响应头、状态、耗时、字节数和截断标记。开启请求记忆时，还可能保存由路径生成的文件名前缀。 |
| 已识别的敏感请求头 | 关闭 | 主动开启后，字段值由 Harness 凭证服务保管，本地记录保留引用。实际保护方式取决于所用的凭证服务。 |
| 偏好设置 | 本机保存 | 包含超时时间、记忆和遮挡选项，不按聊天会话隔离。 |

过滤规则依据字段名称识别 `Authorization`、`Cookie` 以及含 `token`、`api-key` 等字样的请求头。**它不能识别所有敏感数据。** URL 路径、查询参数、自定义字段、请求体和响应正文都可能含有个人数据或凭证，包括服务器原样返回的值。普通本地记录不是加密保险箱。

### 控制和删除数据

- 关闭某一项记忆开关会移除对应的已保存记录。关闭敏感请求头保存时，Curvo 会请求清除已保存的值。如果界面提示存储失败，请在卸载前重试清除。
- 主界面的垃圾桶会清空当前请求、响应及其本地记录，保留偏好设置。**Reset** 恢复默认设置，可能重新保存当前内容，不是删除操作。
- 两个遮挡选项默认均关闭。遮挡不改变实际发送的内容。即使界面隐藏了 cURL，复制原文仍可能包含真实凭证。
- 系统剪贴板、导出文件和目标服务器日志不受 Curvo 控制。分享前请检查文件名和内容。请在卸载前主动清空本地数据，不能假定卸载插件会一并删除记录。

如有疑问，请用虚构示例[提交反馈](https://github.com/MarchYuanx/dsh-curvo/issues)，不要附带真实凭证、内部地址或未脱敏的截图。
