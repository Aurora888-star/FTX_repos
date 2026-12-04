<!-- 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy -->

# 番茄读书

> 模仿番茄小说移动端界面的阅读类产品项目，走「模仿 + 自有扩展」路线。已按《高级网页设计 I 三级项目实验指导书》补齐页面、接口、登录鉴权、后台管理与 AI 能力。

## 基本信息

| 项目 | 内容 |
| --- | --- |
| 项目名称 | 番茄读书 |
| 姓名 | FTX（FTX） |
| 学号 | 24001010733 |
| 项目类别 | 模仿 + 扩展 |
| 开发时间 | 2026-11-30 至 2026-12-04 |
| 发布地址 | https://github.com/Aurora888-star/FTX_repos |

## 页面清单（前台 13 页 + 后台 1 页）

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
| `frontend/ai.html` | AI 智能推荐 | — | 阅读意图识别、真实书籍推荐 |
| `frontend/about.html` | 关于项目 | — | 技术架构与实现说明 |
| `frontend/admin.html` | 后台管理 | 后台 | 鉴权拦截、仪表盘图表、三实体 CRUD |

所有页面均设置 viewport，引用统一外部 CSS，含页头、主体、页脚结构；首页已追加全部页面入口链接。

## 技术栈

- 前端：原生 HTML5 + CSS3 + JavaScript（ES6+），无框架、无 CDN；Flex/Grid 布局，原生 SVG 图表
- 后端：Node.js + Express，RESTful + MVC 结构，端口固定 `8733`，`express.static` 托管 frontend
- 数据库：MySQL，四张业务表（`Fangtx_books`、`Fangtx_shortplays`、`Fangtx_shelf_items`、`Fangtx_users`），每表不少于 8 条真实业务测试数据
- 鉴权：服务端签发 HS256 token，前端 localStorage 保存，401 统一拦截跳转登录页
- 密码：scrypt + 随机盐加密存储，接口不返回密码字段
- 依赖：express、cors、mysql2、dotenv（优先 `cnpm i`，失败后用 `npm i`）

## 本地运行

1. 配置数据库凭据：

```bash
cp backend/.env.example backend/.env
# 编辑 backend/.env，填入本机 MySQL 用户名、密码、库名；.env 已加入 .gitignore
```

2. 安装依赖并初始化数据库：

```bash
cd backend
npm i
mysql -uroot -p < Fangtx_init.sql
```

3. 启动服务：

```bash
node app.js
```

4. 浏览器打开 `http://localhost:8733/`。

> 若本机未配置 `.env` 或 MySQL 不可用，后端会自动降级到内置种子数据，所有页面和接口仍可完整演示；配置好 `.env` 后重启服务即切换为真实数据库。健康检查接口 `/api/health` 的 `data.database` 字段会显示当前模式（`mysql` / `seed-fallback`）。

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
| GET | `/api/shortplays` | 短剧列表 |
| GET | `/api/shortplays/list` | 短剧分页列表 |
| GET | `/api/shortplays/search` | 短剧搜索 |
| GET | `/api/shortplays/:id` | 短剧详情 |
| GET | `/api/shelf` | 书架列表 |
| POST | `/api/shelf` | 加入书架 |
| PUT | `/api/shelf/:id` | 更新阅读进度 |
| DELETE | `/api/shelf/:id` | 移出书架 |
| POST | `/api/user/register` | 注册 |
| POST | `/api/user/login` | 登录，返回 token |
| GET | `/api/user/me` | 当前用户（需 token） |
| GET | `/api/user/profile/:id` | 用户资料 |
| POST | `/api/ai/recommend` | AI 智能推荐 |
| GET | `/api/admin/stat/overview` | 仪表盘统计（需 token） |
| GET/POST | `/api/admin/books` | 书籍列表/新增（需 token） |
| PUT/DELETE | `/api/admin/books/:id` | 书籍修改/删除（需 token） |
| GET/POST | `/api/admin/shortplays` | 短剧列表/新增（需 token） |
| PUT/DELETE | `/api/admin/shortplays/:id` | 短剧修改/删除（需 token） |
| GET/POST | `/api/admin/users` | 用户列表/新增（需 token） |
| PUT/DELETE | `/api/admin/users/:id` | 用户修改/删除（需 token） |

请求参数与响应示例详见 `backend/Fangtx_interface.md`。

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

「AI 智能推荐」页面调用 `POST /api/ai/recommend`。服务端在 `.env` 配置大模型密钥后，通过 OpenAI 兼容接口完成阅读意图识别与推荐理由生成；未配置密钥时自动降级为本地关键词意图识别。推荐结果始终来自真实书籍接口，密钥仅保存在服务端，不会下发到浏览器。

## 开发过程记录

| 文件 | 内容 |
| --- | --- |
| `Fangtx_prompt.md` | 16 条 AI 开发提示词记录（时间 / 提示词全文 / 模型） |
| `backend/Fangtx_interface.md` | 全部接口的路径、方法、请求参数与响应示例 |
| `backend/Fangtx_database.md` | 建表 SQL（按执行顺序）与每表测试数据 |
| `backend/Fangtx_init.sql` | 可独立重建数据库的一键脚本 |

项目规则见根目录 `AGENTS.md`，命名统一以 `Fangtx_` 开头。源码不包含 `node_modules` 与 `.env`。
