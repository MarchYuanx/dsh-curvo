# Curvo 开发指南

使用 Node.js 22.18+ 或 24 LTS 及 npm。构建工具只用于开发；发布包不携带额外的运行时依赖，React 由 Harness 提供。

```sh
npm ci --ignore-scripts
npm run check
```

## 修改与验证

1. 功能代码在 `src/` 中修改，勿手改根目录的 `client.js` 和 `index.js`。这两个文件是 DSH 的实际加载入口，需与源文件同时提交。
2. `npm run format` 格式化源码和测试，`npm run build` 重新生成两个入口。版本号和客户端模块名来自 `package.json`。
3. `npm run check` 运行 ESLint、产物一致性检查、语法检查和 Node 测试。`npm test` 可单独运行测试。测试只使用虚构数据和本地回显服务。
4. 从 Harness 插件管理页安装本地项目目录，或重载已安装的 Curvo；刷新页面，检查侧栏和工作台。用示例数据手动验证请求编辑、响应搜索、下载、剪贴板、隐私设置和重启恢复。
5. `npm pack --dry-run --ignore-scripts` 检查包清单。CI 不执行发布。

## 插件详情与发布

- `locale/en.json` 和 `locale/zh.json` 中的 `meta.detail` 分别指向 `docs/DETAIL.md` 和 `docs/DETAIL.zh.md`。每份文档只引用同目录下的 `preview.svg`，替代文字随语言切换。发布前检查两种语言下的描述和图片。
- 插件包只收录详情页需要的插画。另一张插画和高清截图由 GitHub 托管。发布 npm 前，确认 README 引用的标签已推送、图片可访问。未改动的截图可以继续引用原版本。
- 升级版本后检查 `package.json`、锁文件、安装示例、更新日志和隐私说明，重新构建，再核对包清单。

## 模块边界

- `src/shared/curl.js`：前端预览和主机发送共用的命令解析及请求头规则。修改支持的选项时同时增加测试。
- `src/host/index.js`：本地路由、请求发送、响应限制与凭证接口。
- `src/host/draftTool.js`、`src/shared/draft.js`、`src/client/DraftCard.js`：Agent 草稿、校验与卡片导入。打开卡片不发送请求。
- `src/client/share.js`、`ShareDialog.js`：生成引用、预览并核对目标会话。只插入草稿，不提交消息。
- `src/client/index.js`：插件注册和资源释放；`Panel.js` 协调请求、响应与设置。
- `src/client/store.js`：草稿防抖、设置、敏感字段过滤和旧数据迁移。
- `src/client/request.js`、`json.js`、`download.js`：表单转换、JSON 处理和导出逻辑。
- `src/client/main.css`：界面样式，由构建器作为文本嵌入客户端，不额外加载样式文件。
- `scripts/build.js`：生成 ESM 主机入口和 DSH 惰性客户端工厂。新增浏览器依赖前先确认加载器支持。

测试或提交材料中不要包含真实请求凭证、业务响应或本机路径。
