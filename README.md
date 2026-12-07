<!-- 姓名：FTX | 学号：24001010733 | 时间：2026-12-07 | 大模型：Tencent Hunyuan Hy -->

# 番茄读书

> 模仿番茄小说移动端界面的阅读类产品项目，走「模仿 + 自有扩展」路线。已按《高级网页设计 I 三级项目实验指导书》完成页面、接口、登录鉴权、后台管理与 AI 能力，后端路径为路径 A（Node.js + Express + MySQL）。

## 基本信息

| 项目 | 内容 |
| --- | --- |
| 项目名称 | 番茄读书 |
| 姓名 | FTX |
| 学号 | 24001010733 |
| 项目类别 | 模仿 + 扩展 |
| 所选端 | 移动端 |
| 后端路径 | 路径 A：Node.js + Express + MySQL |
| 开发时间 | 2026-11-30 至 2026-12-07 |
| 发布地址（GitHub） | https://github.com/Aurora888-star/FTX_repos |
| 发布地址（Gitee） | https://gitee.com/fang-tianxiao/ftx_threepr.git |
| 本地访问 | http://localhost:8733/ |

## 页面清单（前台 15 页 + 后台 1 页，共 16 页）

| 页面文件 | 名称 | 层级 | 主要功能 |
| --- | --- | --- | --- |
| `frontend/index.html` | 首页 | 一级 | 状态栏、频道 Tab、推荐榜、热门漫剧、canvas 粒子背景、页面入口 |
| `frontend/bookstore.html` | 书城 | 二级 | 分类筛选、榜单、漫剧推荐 |
| `frontend/list.html` | 全部书籍 | 二级 | 分类筛选、卡片列表、接口分页 |
| `frontend/detail.html` | 书籍详情 | 三级 | URL 传参 id、详情内容、目录、相关推荐、加入书架 |
| `frontend/search.html` | 搜索 | — | 书籍/短剧搜索、搜索历史本地存储、分页 |
| `frontend/shortplay.html` | 短剧 | — | 播放区、收藏/点赞/分享、剧集列表 |
| `frontend/bookshelf.html` | 书架 | — | 分类筛选、阅读进度、展开全部 |
| `frontend/profile.html` | 我的 | — | 本地 tx.png 头像、未登录/登录昵称、ID 固定、功能入口、最近阅读；点击头像区进入资料详情 |
| `frontend/profile-detail.html` | 我的资料 | 三级 | 昵称、ID、手机号、邮箱、用户名等真实注册数据（`/api/user/me`），未登录显示占位并引导登录 |
| `frontend/login.html` | 登录 | — | 正则校验、token 保存、登录态保持 |
| `frontend/register.html` | 注册 | — | 表单校验、用户名唯一性、注册后自动登录 |
| `frontend/aichat.html` | AI 聊天 | — | 多轮对话、上下文保持、聊天记录保存/新建/清空、双平台四模型切换、联网搜索开关、图片识别 |
| `frontend/shortdetail.html` | 短剧详情 | 三级 | 剧集信息、相关推荐、封面与热度 |
| `frontend/ai.html` | AI 智能推荐 | — | 阅读意图识别、真实书籍推荐 |
| `frontend/about.html` | 关于项目 | — | 技术架构与实现说明 |
| `frontend/admin.html` | 后台管理 | 后台 | 鉴权拦截、仪表盘图表、三实体 CRUD、图片与头像管理 |

所有页面均设置 viewport，引用统一外部 CSS，含页头、主体、页脚结构；首页已追加全部页面入口链接。

## 技术栈

- 前端：原生 HTML5 + CSS3 + JavaScript（ES6+），无框架、无 CDN；Flex/Grid 布局，原生 SVG 图表
- 后端：Node.js + Express，RESTful + MVC 结构，端口固定 `8733`，`express.static` 托管 frontend，支持全部跨域
- 数据库：MySQL 8.0，四张业务表（`Fangtx_books`、`Fangtx_shortplays`、`Fangtx_shelf_items`、`Fangtx_users`），每表不少于 8 条真实业务测试数据；不可用时自动降级为内置种子数据
- 鉴权：服务端签发 HS256 token，前端 localStorage 保存，401 统一拦截跳转登录页；后台接口再加管理员角色校验（403）
- 密码：scrypt + 随机盐加密存储，接口不返回密码字段
- AI：服务端代理调用大模型，SiliconFlow / DeepSeek 官方双平台四模型可选；支持书籍问答、图片识别、Function Calling 联网搜索，密钥只存服务端
- 依赖：express、cors、mysql2、dotenv、undici（优先 `cnpm i`，失败后用 `npm i`）

## 本地运行

环境要求：Node.js 18+、MySQL 8.0（可选，未装也能以种子数据模式演示）。

1. 配置数据库凭据。复制 `backend/.env.example` 为 `backend/.env`，按下表填入本机实际值（`.env` 已加入 `.gitignore`，不要提交）：

| 变量 | 说明 | 示例 |
| --- | --- | --- |
| `DB_HOST` | MySQL 主机 | `127.0.0.1` |
| `DB_PORT` | MySQL 端口 | `3306` |
| `DB_USER` | 数据库账号 | `root` |
| `DB_PASSWORD` | 数据库密码 | 本机实际密码 |
| `DB_NAME` | 数据库名 | `fangtx_reading` |
| `FANGTX_TOKEN_SECRET` | token 签名密钥（随机串） | 自定义随机字符串 |
| `LLM_API_KEY` / `LLM_API_URL` / `LLM_MODEL` | SiliconFlow 大模型（可选） | 见 `.env.example` |
| `DEEPSEEK_API_KEY` | DeepSeek 官方大模型（可选） | 自行申请 |

> 注意：代码读取的是 `DB_PORT` 与 `DB_NAME`。若本地 `.env` 仍使用旧变量名 `DB_RNCU` / `DB_WVPH`，请改为 `DB_PORT` / `DB_NAME` 才能连接真实数据库。

2. 安装依赖并初始化数据库：

```bash
cd backend
npm i
# 建库并导入测试数据
mysql -u root -p < Fangtx_init.sql
```

3. 启动服务：

```bash
node app.js
# 或 npm start
```

4. 浏览器打开 `http://localhost:8733/`；用 `/api/health` 确认数据源与端口。

> 若本机未配置 `.env` 或 MySQL 不可用，后端会自动降级到内置种子数据，所有页面和接口仍可完整演示；配置好 `.env` 后重启服务即切换为真实数据库。健康检查接口 `/api/health` 的 `data.database` 字段会显示当前模式（`mysql` / `seed-fallback`）。停止服务在终端按 `Ctrl+C`，端口固定为 8733。

## 演示账号

| 账号 | 密码 | 角色 | 用途 |
| --- | --- | --- | --- |
| `fangtx` | `123456` | admin | 登录、后台管理 |
| `nightreader` | `123456` | user | 普通用户登录体验 |

注册页可自行创建新账号（密码使用随机盐 scrypt 加密入库）。

## 接口一览

统一响应格式：`{ "code": 0, "message": "ok", "msg": "ok", "data": {...} }`。`code=0` 成功，非 0 失败。

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| GET | `/api/health` | 健康检查（含当前数据源） |
| GET | `/api/books` | 书籍列表（按 category 筛选） |
| GET | `/api/books/list` | 书籍分页列表（page/size/category/keyword/status） |
| GET | `/api/books/search` | 书籍搜索（kw） |
| GET | `/api/books/detail?id=` | 书籍详情（URL 传参） |
| GET | `/api/books/:id` | 书籍详情（路径参数） |
| GET | `/api/shortplays` | 短剧列表 |
| GET | `/api/shortplays/list` | 短剧分页列表 |
| GET | `/api/shortplays/search` | 短剧搜索 |
| GET | `/api/shortplays/:id` | 短剧详情 |
| GET/POST | `/api/shelf` | 书架列表 / 加入书架（需 token） |
| GET/PUT/DELETE | `/api/shelf/:id` | 书架条目详情 / 更新进度 / 移出（需 token） |
| DELETE | `/api/shelf/by-book` | 按书籍移出书架（需 token） |
| POST | `/api/user/register` | 注册 |
| POST | `/api/user/login` | 登录，返回 token |
| GET | `/api/user/me` | 当前用户（需 token） |
| POST | `/api/user/change-password` | 修改密码（需 token） |
| GET | `/api/user/profile/:id` | 用户资料 |
| POST | `/api/ai/recommend` | AI 智能推荐 |
| POST | `/api/ai/chat` | AI 多轮聊天 / 书籍问答 / 图片识别 / 联网搜索 |
| GET | `/api/ai/models` | 可选大模型列表 |
| GET/POST | `/api/admin/books` | 书籍列表/新增（需管理员 token） |
| PUT/DELETE | `/api/admin/books/:id` | 书籍修改/删除（需管理员 token） |
| GET/POST | `/api/admin/shortplays` | 短剧列表/新增（需管理员 token） |
| PUT/DELETE | `/api/admin/shortplays/:id` | 短剧修改/删除（需管理员 token） |
| GET/POST | `/api/admin/users` | 用户列表/新增（需管理员 token） |
| PUT/DELETE | `/api/admin/users/:id` | 用户修改/删除（需管理员 token） |
| GET | `/api/admin/images` | 封面图片库（需管理员 token） |
| GET | `/api/admin/avatars` | 头像图片库（需管理员 token） |
| POST | `/api/admin/avatar-upload` | 头像上传（需管理员 token） |
| GET | `/api/admin/stat/overview` | 仪表盘统计（需管理员 token） |

按路径去重 31 个、按方法拆分 39 个；请求参数与响应示例详见 `backend/Fangtx_interface.md`（追加式开发记录）。

## JavaScript 效果与动画

| 编号 | 类型 | 效果 | 触发方式 |
| --- | --- | --- | --- |
| 1 | JS | 首页频道 Tab 切换 | 点击 |
| 2 | JS | 榜单子标签切换 | 点击 |
| 3 | JS | 搜索过滤 + 防抖 | 输入 / 回车 |
| 4 | JS | 分类面板筛选 | 点击 |
| 5 | JS | 漫剧换一换 | 点击 |
| 6 | JS | 滚动监听（导航投影/返回顶部） | scroll |
| 7 | JS | 本地存储（搜索历史、登录态） | localStorage |
| 8 | JS | 表单校验（登录/注册/后台） | submit |
| 9 | JS | 接口分页 | 点击分页按钮 |
| 10 | JS | 后台实体 CRUD | 点击按钮 |
| 11 | 动画 | canvas 粒子背景 | 页面加载 + requestAnimationFrame |
| 12 | 动画 | 卡片淡入上移 | CSS animation 0.38s ease |
| 13 | 动画 | 按钮/卡片 hover 过渡 | CSS transition 0.2~0.3s ease |
| 14 | 动画 | 指示点呼吸 | CSS animation infinite |

## AI 能力说明

- **AI 智能推荐**（`ai.html` → `POST /api/ai/recommend`）：配置密钥后由服务端调用大模型完成阅读意图识别与推荐理由生成；未配置时自动降级为本地关键词识别，推荐结果始终来自真实书籍接口。
- **AI 多轮聊天**（`aichat.html` → `POST /api/ai/chat`）：支持上下文对话、聊天记录本地保存、新建/清空会话；双平台四模型可选（SiliconFlow 的 Flash/Pro，DeepSeek 官方的 Flash/Pro）。
- **图片识别**：vision 模型可识别粘贴/上传的图片并提取书中文字；不支持图片的模型会提示切换。
- **联网搜索**：采用 Function Calling，由大模型自主生成搜索词并调用 `web_search` 工具，后端执行真实检索并回传参考来源；书籍问答固定为本地模式，只基于书名/分类/简介回答。
- **密钥安全**：`LLM_API_KEY` / `DEEPSEEK_API_KEY` 只写在 `backend/.env`，由服务端代理调用，绝不下发浏览器；前端按规范用 `console.log` / `console.error` 输出接口返回与错误。

## 开发过程记录

| 文件 | 内容 |
| --- | --- |
| `Fangtx_prompt.md` | 52 条 AI 开发提示词记录（时间 / 提示词全文 / 模型） |
| `backend/Fangtx_interface.md` | 全部接口的追加式变更记录（路径 / 方法 / 参数 / 响应示例） |
| `backend/Fangtx_database.md` | 建表 SQL（按执行顺序）与每表测试数据 |
| `backend/Fangtx_init.sql` | 可独立重建数据库的一键脚本 |

## 开发记录

按指导书「提交物」要求整理的开发过程记录随源码仓库一同保留：

| 提交物 | 仓库内文件 | 说明 |
| --- | --- | --- |
| 提示词记录 | `Fangtx_prompt.md` | 时间 / 提示词全文 / 模型名称 |
| 接口文档 | `backend/Fangtx_interface.md` | 每个接口含路径 / 方法 / 请求参数 / 响应示例 |
| 数据库文档 | `backend/Fangtx_database.md` | 按执行顺序的建表 SQL 与每表测试数据 |
| 数据库导出 | `backend/Fangtx_init.sql` | 可一键重建数据库的一键脚本 |

项目规则见根目录 `AGENTS.md`，命名统一以 `Fangtx_` 开头。源码包不包含 `node_modules` 与 `.env`。

## 数据说明与版权声明

- **项目性质**：本项目为《高级网页设计 I》课程三级项目，属于学习、演示性质的非商业作品，仅用于展示 Web 前后端开发、数据库设计与大模型应用接入能力，不提供任何商业服务，也不以营利为目的。
- **书籍数据来源**：项目中出现的书籍、短剧名称均为现实中真实存在的公开作品，可在主流阅读类 App 或公开渠道检索到；本项目仅将其名称、分类等作为演示用的示例数据录入本地数据库，用于展示列表、检索、详情与书架等业务功能，并未收录作品正文内容。
- **AI 辅助开发说明**：本项目的代码与部分示例数据由 AI 辅助生成、整理。受模型生成与人工校对的局限，书籍的作者姓名、简介内容、分类或发布时间等信息可能与作品在真实平台上的记录存在偏差，甚至出现对不上的情况。此类信息仅为演示数据，不代表作品权属方的官方信息，请以原平台公示为准。
- **版权态度**：本项目尊重各原作者、版权方及平台的知识产权。若您发现项目中的作品信息有误，或认为相关内容涉及版权问题，欢迎联系作者，核实后将及时更正或删除。任何对原作品的权利主张均以原作者及版权方的正式声明为准。
