<!-- 姓名：FTX | 学号：24001010733 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy -->

# 番茄读书

> 一个模仿番茄小说移动端界面的阅读类产品项目。

## 基本信息

| 项目 | 内容 |
| --- | --- |
| 项目名称 | 番茄读书 |
| 姓名 | FTX（FTX） |
| 学号 | 24001010733 |
| 项目类别 | 模仿 |
| 开发时间 | 2026-11-30 |

## 项目说明

参照提供的 5 张界面截图进行模仿实现。**不包含「赚钱」模块**，底部导航栏统一为四块：**书城 / 短剧 / 书架 / 我的**。

### 页面导航

- `frontend/index.html`：项目首页，含 canvas 粒子背景动画、个人信息与全部页面超链接
- `frontend/bookstore.html`：书城 —— 搜索、分类标签、推荐榜、热门漫剧
- `frontend/shortplay.html`：短剧 —— 沉浸式播放区、收藏/点赞/分享互动、剧集列表
- `frontend/bookshelf.html`：书架 —— 分类筛选、阅读进度、展开全部、推荐内容
- `frontend/profile.html`：我的 —— 个人资料、功能入口、余额福利、最近阅读

浏览器访问 `http://localhost:8733/` 可直接进入首页（后端以 `express.static` 托管 frontend 目录）。

## 技术栈

- 前端：原生 HTML + CSS + JavaScript，无任何第三方库/框架/CDN；canvas 背景动画为原生实现
- 后端：Node.js + Express，RESTful + MVC 结构，端口固定 `8733`，全跨域支持
- 数据库：MySQL，表与字段均以 `Fangtx_` 前缀命名，每张表含不少于 8 条真实业务测试数据
- 依赖：express、cors、mysql2、dotenv（优先 `cnpm i`，失败后使用 `npm i`）

## 目录结构

```
D:/Gw_thrpr/
├── AGENTS.md                 项目规则
├── readme.md                 本文件
├── Fangtx_prompt.md          AI 开发指令记录（追加）
├── frontend/
│   ├── index.html            首页 / 页面导航
│   ├── bookstore.html        书城
│   ├── shortplay.html        短剧
│   ├── bookshelf.html        书架
│   ├── profile.html          我的
│   ├── css/                  样式文件
│   ├── js/                   交互与接口请求
│   ├── fonts/                iconfont 图标（如有）
│   └── images/               静态图片资源
└── backend/
    ├── app.js                入口：Express + 静态托管 + 路由
    ├── .env                  数据库配置（已加入 .gitignore，不提交）
    ├── Fangtx_init.sql       数据库重建脚本
    ├── Fangtx_interface.md   接口记录（追加）
    ├── Fangtx_database.md    数据库变更记录（追加）
    ├── config/               数据库连接池
    ├── models/               数据模型
    ├── controllers/          控制器
    └── routes/               路由
```

## 本地运行

1. 安装后端依赖：

```bash
cd backend
npm i
```

2. 初始化数据库（连接信息见 `backend/.env`，脚本来自 `backend/Fangtx_init.sql`）：

```bash
mysql -uroot -p < Fangtx_init.sql
```

> 也可直接参照 `backend/Fangtx_database.md`，该文件按执行顺序保存了全部建库、建表与测试数据 SQL，可独立重建数据库。

3. 启动服务：

```bash
node app.js
```

4. 浏览器打开 `http://localhost:8733/`。

## 接口一览

统一响应格式：`{ "code": 0, "msg": "提示信息", "data": {...} }`

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| GET | `/api/health` | 健康检查 |
| GET | `/api/books` | 书籍列表（可按 `category` 筛选） |
| GET | `/api/books/:id` | 书籍详情 |
| GET | `/api/shortplays` | 短剧列表（可按 `tag` 筛选） |
| GET | `/api/shortplays/:id` | 短剧详情 |
| GET | `/api/shelf` | 书架列表（可按 `type` 筛选） |
| GET | `/api/shelf/:id` | 书架条目详情 |
| POST | `/api/shelf` | 加入书架 |
| DELETE | `/api/shelf/:id` | 移出书架 |
| GET | `/api/user/profile/:id` | 用户资料 |

请求参数与响应示例详见 `backend/Fangtx_interface.md`；前端所有接口返回数据与错误信息均输出到浏览器控制台。
