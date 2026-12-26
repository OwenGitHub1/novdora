[English](README.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md)

# Novdora

**私人、离线优先的网址导航与新标签页工作台。**

把浏览器新标签页变成一个干净、快速、数据留在本机的导航页面：书签导入与迁移、无限层级分组、标签、离线即时搜索、一键收藏当前网页、批量打开、本地小工具，以及可选的云同步与多端访问。

![Novdora 工作台](https://novdora.uk/lp/media/novdora-app.webp)

> 本仓库发布产品说明、各版本浏览器扩展安装包，以及开源开发者工具（TypeScript/Python SDK、CLI、MCP、集成示例、OpenAPI）。Novdora 网页应用与云同步服务端源代码保持私有；见 [开发者工具](README.md#open-source-developer-tools)。

## 在线页面

| 入口 | 地址 |
|---|---|
| Web 应用（新标签页 / 导航站） | https://novdora.uk/ |
| 产品介绍页 | https://novdora.uk/lp/ |
| 帮助文档 | https://novdora.uk/help/ |
| 隐私政策 | https://novdora.uk/privacy/ |
| 退款政策 | https://novdora.uk/refund/ |
| 服务条款 | https://novdora.uk/terms/ |
| 30 秒功能演示 | https://novdora.uk/lp/media/novdora-demo.mp4 |

## 浏览器扩展下载

最新版本：**v1.2.15** · 所有历史版本见 [Releases](https://github.com/OwenGitHub1/novdora/releases)

| 浏览器 | 推荐安装 | 离线安装包（v1.2.15） |
|---|---|---|
| Chrome | [Chrome Web Store](https://chromewebstore.google.com/detail/novdora-%E2%80%94-private-start-p/aahgafdbkfpkcmbgjfpmnlmaomfcapma) | [novdora-chrome-1.2.15.zip](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.15/novdora-chrome-1.2.15.zip) |
| Edge | [下载 Edge 扩展包](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.15/novdora-edge-1.2.15.zip) | [novdora-edge-1.2.15.zip](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.15/novdora-edge-1.2.15.zip) |
| Firefox | [下载 Firefox 扩展包](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.15/novdora-firefox-1.2.15.zip) | [novdora-firefox-1.2.15.zip](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.15/novdora-firefox-1.2.15.zip) |

> v1.2.9 为 Novdora 品牌更新包（nav-man 更名 Novdora，站点迁移至 novdora.uk）。
> Chrome Web Store 已上架（Novdora — Private Start Page）。若商店审核滞后于 GitHub Releases，可使用上表中的 v1.2.15 离线包或 Release 页面获取最新功能。
> Firefox 已在 AMO 上架（现有条目，名称仍为 “nav-man — Private Start Page”）：https://addons.mozilla.org/en-US/firefox/addon/nav-man-private-start-page/。Edge Add-ons 商店上架尚未完成，当前请直接使用 GitHub Release 安装包。

### 安装离线包

**Chrome / Edge**

1. 下载并解压对应的 `novdora-chrome-<version>.zip` 或 `novdora-edge-<version>.zip`。
2. 打开 `chrome://extensions`（Edge 为 `edge://extensions`），开启「开发者模式 / Developer mode」。
3. 点击「加载已解压的扩展程序 / Load unpacked」，选择解压后的目录。
4. 打开一个新标签页，即进入 Novdora 导航页。

**Firefox（最低 Firefox 142）**

1. 下载并解压 `novdora-firefox-<version>.zip`。
2. 打开 `about:debugging#/runtime/this-firefox`。
3. 点击「临时载入附加组件 / Load Temporary Add-on」，选择解压目录中的 `manifest.json`。
4. 新标签页即进入 Novdora 导航页。临时加载在 Firefox 重启后失效；长期使用需等待 AMO 签名版本（或使用 Firefox Developer Edition / Nightly 关闭签名强制）。
5. Firefox 包使用 MV3 事件页（`background.scripts`），最低版本 `142.0`；数据收集声明见下方「隐私与权限」。

### 版本记录

完整产物与校验信息见各自的 GitHub Release。v1.2.8 之前的发布包仅含 Chrome 版本；从 v1.2.8 起同时提供 Chrome / Edge / Firefox 三个平台。

| 版本 | 发布产物 | 主要变化 |
|---|---|---|
| [v1.2.15](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.15) | Chrome / Edge / Firefox | **弹窗与登录修复**：工具栏 action popup 固定 360px、改用树形分组选择、保存后自动关闭；扩展登录复用首页表单并支持 Google 登录；popup 按浏览器语言自动切换并支持 14 种语言。 |
| [v1.2.14](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.14) | Chrome / Edge / Firefox | **小组件会员提示修复**：非会员添加小组件仅在小组件 Tab 内显示轻量 toast，并修复被设置弹窗遮罩遮挡的问题；不再出现顶部红色错误条。 |
| [v1.2.13](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.13) | Chrome / Edge / Firefox | **AI 供应商扩展**（15+ OpenAI 兼容供应商与图标，BYOK）。**AI 整理与追踪参数清理免费开放**（不再要求会员）。落地页/定价文案与实际权益对齐；刷新商店截图。 |
| [v1.2.10](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.10) | Chrome / Edge / Firefox + 桌面与移动 | **Explore 探索页**：按职业与兴趣策划的链接合集（11 个 persona、344 链接、一键收藏）；**内置博客**（多语言文章）；**原生桌面与移动客户端**（macOS / Windows / Linux / Android）；**AI 整理与重命名**（自带 API key：OpenAI / DeepSeek / Gemini / 自定义）；**工作区小组件与实时天气**（会员功能）；计算器与本地工具扩充；卡片交错入场动画与菜单 View Transition 过渡 |
| [v1.2.9](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.9) | Chrome / Edge / Firefox | **Novdora 品牌更新**：nav-man 更名为 Novdora，扩展与站点迁移至 novdora.uk；Route 设计系统全站应用；落地页 editorial 改版；13 语言界面、订阅管理与账号删除；登录页重设计与 Turnstile 修复；设置页改进 |
| [v1.2.8](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.8) | Chrome / Edge / Firefox | 新增 Edge / Firefox 打包与安装支持；新增 Raindrop HTML/CSV、Pocket CSV、标准 HTML 迁移向导；标签系统与 `#标签` / `tag:` / 精确短语搜索增强；移动端 PWA `share_target` 与快速添加面板；死链检测新增 archive.org 存档入口；同步容量实测展示（10MB ≈ 171,800 条书签）；退款政策、服务条款与落地页真实截图/演示录屏 |
| [v1.2.7](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.7) | Chrome | 同步最新前端与会员/同步体验，商店合规维护 |
| [v1.2.6](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.6) | Chrome | 新增日语、韩语界面，共支持 10 种语言 |
| [v1.2.5](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.5) | Chrome | 会员三款主题包（鎏金 / 丝绒 / 白瓷） |
| [v1.2.4](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.4) | Chrome | 移除 `tabs` 权限，弹窗改用 `activeTab` 仅读取当前活动标签页；商店权限合规修复 |
| [v1.2.3](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.3) | Chrome | 权限直接调用与合规打包门禁；同步最新界面、工具市场、会员与自动同步 |
| [v1.2.2](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.2) | Chrome | 搜索未命中本地链接时使用浏览器默认搜索引擎（`chrome.search.query`），不写死搜索引擎 |
| [v1.2.1](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.1) | Chrome | 任意站点元数据抓取改为运行时按站点授权（`optional_host_permissions`）；扩展登录流程完善 |
| [v1.1.0](https://github.com/OwenGitHub1/novdora/releases/tag/v1.1.0) | Chrome | 新增工具栏弹窗快捷收藏与标签页分组能力 |
| [v1.0.0](https://github.com/OwenGitHub1/novdora/releases/tag/v1.0.0) | Chrome | 首个公开版本：新标签页导航工作台、嵌套分组、本地存储与基础搜索 |

## 桌面与移动客户端

基于 nsh 运行时的原生客户端，与网页版共用同一存储、主题与云同步。

| 平台 | 安装包 |
|---|---|
| macOS (Apple silicon) | [Novdora-macos-1.2.10.zip](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.10/Novdora-macos-1.2.10.zip) |
| Windows | [Novdora-windows-1.2.10.zip](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.10/Novdora-windows-1.2.10.zip) |
| Linux | [Novdora-linux-1.2.10.tar.gz](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.10/Novdora-linux-1.2.10.tar.gz) |
| Android | [Novdora-android-1.2.10.apk](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.10/Novdora-android-1.2.10.apk) |

## 功能

- **新标签页工作台**：打开新标签页直接进入 Novdora，离线可用；支持工作台搜索、常用链接、分组与最近使用记录。
- **书签迁移**：支持 Chrome / Firefox / Edge 导出的书签 HTML、Raindrop HTML / CSV、Pocket CSV 与标准 Netscape HTML；自动识别人工选择的来源，保留文件夹层级与标签，支持合并或独立根分组导入。
- **分组与标签**：无限嵌套分组、拖拽整理、收藏、批量打开与批量模式；每个链接可添加标签，卡片直接展示 `#标签`，工作台可按标签一键筛选。
- **搜索增强**：离线搜索标题、网址、分组与标签；支持 `#标签`、`tag:标签`、`tag:"多词标签"` 精确过滤与引号精确短语，多条件取交集。
- **一键收藏**：点击工具栏图标弹出快捷收藏面板，预填当前活动标签页的标题、网址与图标，可更新已有收藏；只读取当前活动标签页，不枚举其他标签页。
- **移动端保存**：PWA `share_target` 支持从系统分享菜单发送链接到 Novdora；移动端提供底部快速添加面板与悬浮「快速添加」按钮，支持粘贴剪贴板、分组与标签。
- **死链检测**：按域名探测失效链接，结果显示存活 / 失效 / 未知；每条失效链接可一键「在 archive.org 查找存档」，在 Wayback Machine 中查找历史快照。
- **本地工具**：内置二维码生成、Base64 编解码等本地小工具，数据不上传。
- **Explore 探索页**：按职业与兴趣策划的链接合集——开发者、设计、AI 探索、游戏、科研学习、产品运营、写作创作、数据金融、法律、内容创作、生活娱乐；任意合集一键收藏入库。
- **博客**：内置多语言博客——产品笔记与精选链接合集（播客推荐、生物信息学工具、分割论文汇总）。
- **原生客户端**：macOS / Windows / Linux / Android 桌面与移动客户端（nsh 运行时），与网页版共用同一存储、主题与云同步。
- **AI 整理与重命名**：用自己的 API key（OpenAI、DeepSeek、Gemini 或任意 OpenAI 兼容端点）提议分组与清理标题；请求只发往你配置的提供方。
- **主题与语言**：浅色 / 深色 / 跟随系统，以及会员主题包；界面支持 English、简体中文、繁體中文、Español、Français、Deutsch、Português、Русский、العربية、Tiếng Việt、Bahasa Indonesia、日本語、한국어。
- **云同步与备份**：JSON 导出 / 恢复备份、WebDAV 同步；登录后可开启 Novdora Cloud 同步与最近 10 份云端历史版本。
  - 同步容量实测（50,000 条混合书签样本，gzip 约 61 B/条）：**10MB ≈ 171,800 条书签**；免费档 100KB ≈ 1,677 条书签。实际可容纳数量随标题、网址、描述与标签长度浮动。
- **可选会员**：免费核心功能永久可用；会员可解锁 10MB 云同步与历史版本、元数据代理、死链检测、无限在线工具与主题包（Creem 收款，支付完成后自动生效；首次购买 14 天退款，详见退款政策）。

## 隐私与权限

- **本地优先**：核心数据（书签、分组、标签、设置）保存在当前浏览器 / 扩展的本地存储（IndexedDB）中；无广告、无第三方分析 SDK。
- **可选账号**：仅当用户主动登录、开启云同步或配置 WebDAV 时，数据才会发送到对应服务；可随时退出登录、关闭同步、导出 JSON 或删除本地数据。
- **插件权限最小化**：
  - `activeTab`：仅点击工具栏图标打开弹窗时读取当前活动标签页，用于一键收藏；
  - `clipboardRead` / `clipboardWrite`：仅在用户点击粘贴 / 复制时读写剪贴板；
  - `search`：仅在工作台搜索未命中本地链接时调用浏览器默认搜索引擎，不写死搜索引擎、不修改默认搜索设置；
  - `host_permissions` 仅 `https://auth.owenonline.uk/*`，用于登录、云同步与元数据代理；
  - 目标网站详情抓取通过 `optional_host_permissions` 在用户点击时按单站点申请；
  - 不申请 `tabs`、`history`、`bookmarks` 等宽泛权限，无内容脚本（`content_scripts`）。
- **Firefox 数据收集声明**（`data_collection_permissions.required`）：
  - `authenticationInfo`：用户主动登录时通过 `auth.owenonline.uk` 进行 OIDC 登录与令牌校验所需的账号标识与令牌；
  - `bookmarksInfo`：仅在用户主动登录并开启 Novdora Cloud 同步或 WebDAV 时上传压缩后的书签、分组、标签与设置状态；未登录或未同步时仅保存在本地。
  - 不收集浏览历史、其他标签页、位置或广告标识。

## 反馈与支持

- 问题反馈：本仓库 [Issues](https://github.com/OwenGitHub1/novdora/issues)
- 联系邮箱：support@owenonline.uk
- 版权与分发：本仓库的开源开发者工具采用 MIT 许可（见 LICENSE）；Novdora 网页应用与云同步服务端源代码为私有维护。扩展安装包请从本仓库 Releases 或官方商店下载。