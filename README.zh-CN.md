<p align="center">
  <img src="./docs/curvo-banner.svg" width="100%" alt="Curvo — 发出请求，接收响应，化繁为简。">
</p>
<p align="center">
  <a href="https://www.npmjs.com/package/dsh-plugin-curvo"><img src="https://img.shields.io/npm/v/dsh-plugin-curvo" alt="npm 最新版本"></a>
  <a href="https://www.npmjs.com/package/dsh-plugin-curvo#downloads"><img src="https://img.shields.io/badge/downloads-view%20on%20npm-475569" alt="在 npm 查看下载统计"></a>
  <a href="https://github.com/MarchYuanx/dsh-curvo/actions/workflows/ci.yml"><img src="https://github.com/MarchYuanx/dsh-curvo/actions/workflows/ci.yml/badge.svg?branch=main" alt="Curvo 主分支检查状态"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/github/license/MarchYuanx/dsh-curvo" alt="MIT 许可"></a>
  <a href="https://github.com/MarchYuanx/dsh-curvo/stargazers"><img src="https://img.shields.io/github/stars/MarchYuanx/dsh-curvo?style=flat" alt="GitHub 星标数"></a>
</p>
<p align="center">
  <a href="./README.md">English</a> · 简体中文 · <a href="./CHANGELOG.md">更新日志</a> · <a href="./PRIVACY.md#简体中文">隐私说明</a> · <a href="https://github.com/MarchYuanx/dsh-curvo/issues">问题反馈</a>
</p>

Curvo 是一款在 **DeepSeek Harness** 侧栏里使用的轻量级 API 调试工具。把浏览器复制的 cURL 粘贴进来，就能修改请求头和查询参数、发送请求、查看 JSON 响应，不用切换应用。

**Agent Bridge** 让你在对话里准备请求，再把响应作为引用带回对话。什么时候发送请求、分享哪些数据，都由你决定。

![DeepSeek Harness 中的 Curvo Agent Bridge](https://raw.githubusercontent.com/MarchYuanx/dsh-curvo/v1.3.0/docs/screenshots/agent-send.png)

**正在编辑的请求和上一次收到的响应彼此独立。** 你可以一边查看返回数据，一边取消勾选某个参数、修改请求体，甚至粘贴另一条 cURL。编辑不会自动发送请求，也不会清掉上一次的响应。

## 安装

### 通过 npm 安装（推荐）

在 DeepSeek Harness 中打开 **插件 → 添加插件**，输入以下 [npm 包名](https://www.npmjs.com/package/dsh-plugin-curvo) 安装：

```text
dsh-plugin-curvo
```

如需指定此版本，输入 `dsh-plugin-curvo@1.3.2`。Curvo 声明的 DSH 版本范围为 `>=0.3.0-rc.5 <1.0.0-0`，包含后续 0.x 预发布版，但并非每个版本都经过实测。安装后从侧栏打开 **Curvo**。仅在项目目录中运行 `npm install` 不会将插件注册到 Harness。

### 从本地目录安装

如果你想参与开发，或安装界面只支持本地目录，可以使用以下方式。Curvo 的开发环境使用 DSH `0.3.0-rc.5`。

1. 下载仓库 ZIP 并解压，或使用 Git 克隆：

   ```sh
   git clone https://github.com/MarchYuanx/dsh-curvo.git
   ```

2. 在 DeepSeek Harness 中打开 **插件 → 添加插件**，选择从本地目录安装。
3. 选中同时包含 `package.json` 和 `cordis.patch.yml` 的项目根目录，安装后从侧栏打开 **Curvo**。

仓库包含已构建的插件，使用时无需安装开发依赖。本地安装会链接到这个目录，安装后请保留原目录。

## Agent Bridge

<p align="center">
  <img src="https://raw.githubusercontent.com/MarchYuanx/dsh-curvo/v1.3.1/docs/agent-to-curvo.svg" width="48%" alt="在 Curvo 中打开 Agent 准备的请求草稿">
  <img src="https://raw.githubusercontent.com/MarchYuanx/dsh-curvo/v1.3.1/docs/preview.svg" width="48%" alt="将选中的 JSON 字段作为引用添加到会话">
</p>

**从会话到 Curvo。** 试着对 Agent 说：「帮我在 Curvo 准备一个 GET 请求，地址是 `https://jsonplaceholder.typicode.com/posts?userId=1`。」点击卡片中的 **在 Curvo 中打开** 编辑草稿，也可以直接 **复制 cURL**。再次打开关联的卡片不会覆盖已有编辑。确认地址、填写或停用包含 `<REPLACE_ME>` 的请求头后，再点击 **发送**。

**从 Curvo 回到会话。** 只想分享第一篇文章？在格式化 JSON 中右键点击第一个对象（`$[0]`），选择 **添加到会话**。如果需要完整正文，使用响应工具栏中的同名操作。核对标题、内容和目标会话后，点击 **添加引用**。

![在 Curvo 中预览将要添加的引用](https://raw.githubusercontent.com/MarchYuanx/dsh-curvo/v1.3.0/docs/screenshots/add-chat.png)

引用只会进入聊天草稿，不会自动发送。你可以继续添加多份引用，再提问：「帮我把这个对象转换为 Swift Codable 模型。」

![Curvo 与 Agent 的会话交互](https://raw.githubusercontent.com/MarchYuanx/dsh-curvo/v1.3.0/docs/screenshots/agent-receive.png)

> 聊天中请使用示例数据，工具参数可能保留在会话记录中。添加前请检查名称、路径和正文中的隐私信息。单条引用上限为 64 KiB，超限时请选择更小的节点。详见[隐私说明](./PRIVACY.md)。

## 试发一条请求

把下面这条命令粘贴到 URL 输入框或 **cURL** 标签页。它会读取 JSONPlaceholder 上的一条公开示例文章，不需要账号或密钥。

```bash
curl 'https://jsonplaceholder.typicode.com/posts/1' \
  -H 'Accept: application/json'
```

1. 确认目标地址后，点击 **发送**，或按 `⌘ Enter` / `Ctrl Enter`。
2. 在 **格式化 JSON** 中搜索 `title`。按 `Enter` 或 `Shift Enter` 跳转到下一个或上一个匹配项，按 `Esc` 退出搜索并恢复之前的折叠状态。
3. 右键复制当前标签页，把副本地址中的 `/posts/1` 改成 `/posts/2`，发送后切回原标签页对照结果。

> 请求中、网络失败、超时或取消后保留上一条响应。收到新的 HTTP 响应（包括 4xx、5xx）时才替换。取消不能撤销服务器已经执行的操作。

点击 **＋** 最多打开 **10 个标签页**，可同时发送 **5 个请求**。双击标题重命名，拖拽排序，右键查看更多操作。关闭后可在 5 秒内撤销。副本会排除已识别的敏感请求头，但仍含 URL 和正文。

## 常用操作

**JSON Inspector** — 在格式化 JSON 中悬停可复制值，右键可复制字段名、键值对或 JSON Path。折叠的对象和数组也会完整复制，数字保留原始精度与格式。方向键切换或折叠字段，Enter 复制，Shift+F10 打开菜单。

![Curvo JSON Inspector](https://raw.githubusercontent.com/MarchYuanx/dsh-curvo/v1.3.0/docs/screenshots/json.png)

| 想做什么 | 如何操作 |
| --- | --- |
| 修改请求 | 支持 `GET`、`POST`、`PUT`、`PATCH`、`DELETE`、`HEAD` 和 `OPTIONS`。直接编辑 URL，或在 **查询参数**、**请求头** 表格中增删字段。取消勾选即可暂时排除该行，无需删除。 |
| 指定请求体格式 | 可选 JSON、纯文本、XML、HTML、表单 URL 编码、自动或不发送类型。切换格式只修改 `Content-Type`，**不会转换正文**。要调整 JSON 缩进，请单独点击 **美化 JSON**。 |
| 查看长响应 | 拖动分隔条调整高度，双击还原，也可以最大化响应区。对象和数组均可折叠。搜索范围覆盖格式化预览中的全部内容，包括尚未显示的行。 |
| 复制或保存 | 根据当前标签页导出格式化 JSON、响应原文或响应头。搜索、折叠不会改变导出内容，保存也不会重新发请求。 |
| 调整超时 | 打开 **设置 → 请求设置**，输入 1–300 之间的整数，单位为秒。默认 **30 秒**，下次发送时生效。 |

导入的系统托管请求头默认折叠，点击「已隐藏 N 项」可查看。拖动分隔条后自动记住布局比例，双击恢复默认。

![在 Curvo 中编辑 POST 请求](https://raw.githubusercontent.com/MarchYuanx/dsh-curvo/v1.3.0/docs/screenshots/post.png)

### 快捷键

| 操作 | macOS | Windows / Linux |
| --- | --- | --- |
| 发送请求 | `⌘ Enter` | `Ctrl Enter` |
| 搜索格式化 JSON | `⌘ F` | `Ctrl F` |
| 下一个 / 上一个匹配项 | `Enter` / `Shift Enter` | `Enter` / `Shift Enter` |
| 关闭搜索 | `Esc` | `Esc` |

## 本地数据与隐私

<p align="center">
  <img src="https://raw.githubusercontent.com/MarchYuanx/dsh-curvo/v1.3.0/docs/screenshots/settings.png" width="680" alt="Curvo 设置：请求设置、本地存储和隐私保护">
</p>

请求由本机的 Harness 发送到你指定的地址。Curvo 只解析 cURL 中的请求信息，不执行 Shell 命令，也不读取命令中引用的本地文件。

| 设置 | 默认值 |
| --- | --- |
| 恢复上次打开的标签页 | 默认开启，关闭后最多保留一个标签页。已手动关闭的设置保持不变。 |
| 记住最近一次有效请求、记住最近一次响应 | 均开启，可分别关闭 |
| 保存敏感请求头 | 关闭 |
| 隐藏表格中的敏感请求头 | 关闭 |
| 隐藏含凭证的 cURL | 关闭 |

Curvo 会从普通本地记录中过滤识别出的敏感请求头，例如 `Authorization` 和 `Cookie`。如果你主动开启保存，敏感请求头会交给 Harness 凭证服务。**URL、请求体、响应正文和未识别的自定义请求头仍可能包含隐私数据。** 如果不想保留调试记录，请在粘贴请求前关闭请求和响应的两个记忆开关。

遮挡只影响显示。**复制 cURL 原文时仍会包含真实值**，分享前请先检查。主界面的垃圾桶用于清空当前请求和响应；**Reset** 用于恢复默认设置，会重新开启记录保存，不是清空按钮。

## 兼容范围与限制

- 每次导入一条 Bash 格式的 HTTP(S) cURL。常用选项包括 `--url`、`-X`、`-H`、`-b`（内联 Cookie）、`-d`、`--data-raw`、`--data-binary`（内联文本）、`--json`、`-I` 和 `-L`。
- Curvo 不实现完整的 cURL 命令行功能，不支持 Shell 变量展开、文件上传或任意命令行选项。`Host`、`Connection`、`Content-Length` 等字段由底层 HTTP 客户端管理，同名请求头可能被合并。
- 默认不跟随重定向。使用 `-L` 时，最多跟随 5 次同源重定向。
- 命令大小上限为 **512 KiB**。响应按 UTF-8 文本解码，最多预览 **2 MiB**。内容被截断时只能复制预览部分，不能下载响应正文。暂不支持二进制文件下载。

## 本地开发

建议使用 Node.js 22.18+ 或 24 LTS 和 npm。请修改 `src/` 下的源码，不要直接编辑根目录自动生成的入口文件。

```sh
npm ci --ignore-scripts
npm run build
npm run check
```

模块划分和本地检查步骤见 [开发指南](https://github.com/MarchYuanx/dsh-curvo/blob/v1.3.1/DEVELOPMENT.md)。如需[反馈问题](https://github.com/MarchYuanx/dsh-curvo/issues)，请附上 DSH 版本、操作系统和最小复现示例，并提前移除凭证及业务数据。

由 [MarchYuanx](https://github.com/MarchYuanx) 开发，采用 [MIT 许可](./LICENSE)。
