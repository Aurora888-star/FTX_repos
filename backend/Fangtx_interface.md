<!-- 姓名：FTX | 学号：24001010733 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy -->

# Fangtx_interface.md — 后端接口记录（追加写入，禁止覆盖）

> 统一响应格式：`{ "code": 0, "msg": "提示信息", "data": {...} }`；`code = 0` 表示成功，非 0 表示失败。
> 服务地址：`http://localhost:8733`，所有接口均以 `/api/` 为前缀，支持全部跨域访问。

---

## 1. 健康检查

- **接口路径**：`/api/health`
- **HTTP 方法**：GET
- **请求参数**：无
- **响应格式**：

```json
{ "code": 0, "msg": "服务运行正常", "data": { "name": "番茄读书", "port": 8733 } }
```

- **修改时间**：2026-11-30 14:45:00

---

## 2. 查询书城书籍列表

- **接口路径**：`/api/books`
- **HTTP 方法**：GET
- **请求参数**：`category`（可选，书籍分类，不传则返回全部；示例：`/api/books?category=悬疑脑洞`）
- **响应格式**：

```json
{
  "code": 0,
  "msg": "获取书城数据成功",
  "data": {
    "books": [
      {
        "Fangtx_id": 1,
        "Fangtx_title": "十日终焉",
        "Fangtx_author": "杀虫队队员",
        "Fangtx_category": "悬疑脑洞",
        "Fangtx_cover_color": "#8e1b1b",
        "Fangtx_cover_text": "十日终焉",
        "Fangtx_chapter_count": 1496,
        "Fangtx_status": "完结",
        "Fangtx_heat": 9852000,
        "Fangtx_tags": "悬疑|无限流|高智",
        "Fangtx_description": "被关进神秘终焉之地，必须通过十二生肖设计的死亡游戏才能逃离。"
      }
    ]
  }
}
```

- **修改时间**：2026-11-30 14:45:00

---

## 3. 查询书籍详情

- **接口路径**：`/api/books/:id`
- **HTTP 方法**：GET
- **请求参数**：路径参数 `id`（书籍 ID；示例：`/api/books/1`）
- **响应格式**：

```json
{
  "code": 0,
  "msg": "获取书籍详情成功",
  "data": { "book": { "Fangtx_id": 1, "Fangtx_title": "十日终焉" } }
}
```

失败示例：`{ "code": 404, "msg": "未找到该书籍", "data": null }`

- **修改时间**：2026-11-30 14:45:00

---

## 4. 查询短剧列表

- **接口路径**：`/api/shortplays`
- **HTTP 方法**：GET
- **请求参数**：`tag`（可选，短剧标签；示例：`/api/shortplays?tag=爆款`）
- **响应格式**：

```json
{
  "code": 0,
  "msg": "获取短剧数据成功",
  "data": {
    "shortplays": [
      {
        "Fangtx_id": 1,
        "Fangtx_title": "根本没有这种副本",
        "Fangtx_episodes": 166,
        "Fangtx_heat": 21000000,
        "Fangtx_viewers": 2566000,
        "Fangtx_tag": "爆款",
        "Fangtx_cover_color": "#4a3b34",
        "Fangtx_cover_text": "根本没有这种副本"
      }
    ]
  }
}
```

- **修改时间**：2026-11-30 14:45:00

---

## 5. 查询短剧详情

- **接口路径**：`/api/shortplays/:id`
- **HTTP 方法**：GET
- **请求参数**：路径参数 `id`（短剧 ID；示例：`/api/shortplays/1`）
- **响应格式**：

```json
{
  "code": 0,
  "msg": "获取短剧详情成功",
  "data": { "shortplay": { "Fangtx_id": 1, "Fangtx_title": "根本没有这种副本" } }
}
```

- **修改时间**：2026-11-30 14:45:00

---

## 6. 查询书架列表

- **接口路径**：`/api/shelf`
- **HTTP 方法**：GET
- **请求参数**：`type`（可选，类型：阅读/漫剧/出版；示例：`/api/shelf?type=漫剧`）
- **响应格式**：

```json
{
  "code": 0,
  "msg": "获取书架数据成功",
  "data": {
    "shelf": [
      {
        "Fangtx_id": 1,
        "Fangtx_book_id": 1,
        "Fangtx_title": "十日终焉",
        "Fangtx_type": "阅读",
        "Fangtx_progress": "1章/1496章",
        "Fangtx_status_badge": "完结",
        "Fangtx_cover_color": "#8e1b1b"
      }
    ]
  }
}
```

- **修改时间**：2026-11-30 14:45:00

---

## 7. 查询书架条目详情

- **接口路径**：`/api/shelf/:id`
- **HTTP 方法**：GET
- **请求参数**：路径参数 `id`（书架条目 ID；示例：`/api/shelf/1`）
- **响应格式**：

```json
{
  "code": 0,
  "msg": "获取书架条目成功",
  "data": { "item": { "Fangtx_id": 1, "Fangtx_title": "十日终焉" } }
}
```

- **修改时间**：2026-11-30 14:45:00

---

## 8. 加入书架

- **接口路径**：`/api/shelf`
- **HTTP 方法**：POST
- **请求参数**：JSON 请求体；示例：

```json
{ "title": "十日终焉", "bookId": 1, "type": "阅读", "progress": "0章", "badge": "更新", "color": "#8e1b1b", "coverText": "十日终焉" }
```

- **响应格式**：

```json
{
  "code": 0,
  "msg": "加入书架成功",
  "data": { "item": { "Fangtx_id": 10, "Fangtx_title": "十日终焉" } }
}
```

- **修改时间**：2026-11-30 14:45:00

---

## 9. 移出书架

- **接口路径**：`/api/shelf/:id`
- **HTTP 方法**：DELETE
- **请求参数**：路径参数 `id`（书架条目 ID；示例：`/api/shelf/10`）
- **响应格式**：`{ "code": 0, "msg": "移出书架成功", "data": null }`

- **修改时间**：2026-11-30 14:45:00

---

## 10. 查询用户资料

- **接口路径**：`/api/user/profile/:id`
- **HTTP 方法**：GET
- **请求参数**：路径参数 `id`（用户 ID；示例：`/api/user/profile/1`）
- **响应格式**：

```json
{
  "code": 0,
  "msg": "获取个人资料成功",
  "data": {
    "user": {
      "Fangtx_id": 1,
      "Fangtx_nickname": "番茄书友",
      "Fangtx_avatar_color": "#4a90d9",
      "Fangtx_following": 1,
      "Fangtx_fans": 0,
      "Fangtx_likes": 0,
      "Fangtx_rescue": 0,
      "Fangtx_gold": 0,
      "Fangtx_balance": "1.69"
    }
  }
}
```

- **修改时间**：2026-11-30 14:45:00

---

# 2026-12-04 按实验指导书扩充接口

> 所有新增/修改接口统一响应格式：`{ "code": 0, "message": "ok", "msg": "ok", "data": {...} }`，同时保留 `message` 与 `msg` 两个字段名。`code=0` 成功，非 0 失败；后台接口未携带 token 返回 `401`。

## 11. 书籍分页列表

- **接口路径**：`/api/books/list`
- **HTTP 方法**：GET
- **请求参数**：`page`（页码，默认 1）、`size`（每页条数，默认 10）、`category`（分类，可选）、`keyword`（关键词，可选）、`status`（连载状态，可选）。示例：`/api/books/list?page=1&size=6&category=悬疑脑洞`
- **响应格式**：

```json
{ "code": 0, "message": "获取书籍列表成功", "msg": "获取书籍列表成功", "data": { "list": [{ "Fangtx_id": 1, "Fangtx_title": "十日终焉", "Fangtx_author": "杀虫队队员", "Fangtx_category": "悬疑脑洞", "Fangtx_heat": 9852000 }], "total": 10, "page": 1, "size": 6, "totalPages": 2 } }
```

- **修改时间**：2026-12-04 10:55:00

## 12. 书籍搜索

- **接口路径**：`/api/books/search`
- **HTTP 方法**：GET
- **请求参数**：`kw`（搜索关键词，必填）、`page`、`size`。示例：`/api/books/search?kw=悬疑&page=1&size=6`
- **响应格式**：同书籍分页列表，`data` 含 `list / total / page / size / totalPages`

```json
{ "code": 0, "message": "搜索书籍成功", "msg": "搜索书籍成功", "data": { "list": [{ "Fangtx_id": 1, "Fangtx_title": "十日终焉", "Fangtx_category": "悬疑脑洞" }], "total": 4, "page": 1, "size": 6, "totalPages": 1 } }
```

- **修改时间**：2026-12-04 10:55:00

## 13. 书籍详情（URL 传参）

- **接口路径**：`/api/books/detail?id=3` 或 `/api/books/:id`
- **HTTP 方法**：GET
- **请求参数**：`id`（书籍 ID）。详情页从 `location.search` 解析后调用本接口
- **响应格式**：

```json
{ "code": 0, "message": "获取书籍详情成功", "msg": "获取书籍详情成功", "data": { "book": { "Fangtx_id": 3, "Fangtx_title": "我以香火弑神", "Fangtx_description": "香火不断，神位永存……", "Fangtx_chapter_count": 489 } } }
```

- **修改时间**：2026-12-04 10:55:00

## 14. 短剧分页与搜索

- **接口路径**：`/api/shortplays/list`、`/api/shortplays/search`
- **HTTP 方法**：GET
- **请求参数**：`kw`（搜索关键词）、`tag`（标签）、`page`、`size`。示例：`/api/shortplays/search?kw=副本`
- **响应格式**：

```json
{ "code": 0, "message": "搜索短剧成功", "msg": "搜索短剧成功", "data": { "list": [{ "Fangtx_id": 1, "Fangtx_title": "根本没有这种副本", "Fangtx_episodes": 166 }], "total": 1, "page": 1, "size": 10, "totalPages": 1 } }
```

- **修改时间**：2026-12-04 10:55:00

## 15. 用户注册

- **接口路径**：`/api/user/register`
- **HTTP 方法**：POST
- **请求参数**：`username`（3-20 位字母数字下划线）、`password`（6-20 位）、`nickname`、`email`（选填）、`phone`（选填）。示例：`{"username":"testuser01","password":"abc12345","nickname":"测试读者"}`
- **响应格式**：

```json
{ "code": 0, "message": "注册成功", "msg": "注册成功", "data": { "id": 9, "username": "testuser01" } }
```

- **说明**：用户名唯一性校验；密码使用 scrypt + 随机盐加密后入库，接口与日志均不返回明文密码。
- **修改时间**：2026-12-04 11:00:00

## 16. 用户登录

- **接口路径**：`/api/user/login`
- **HTTP 方法**：POST
- **请求参数**：`username`、`password`。示例：`{"username":"fangtx","password":"123456"}`
- **响应格式**：

```json
{ "code": 0, "message": "登录成功", "msg": "登录成功", "data": { "token": "eyJhbGciOiJIUzI1NiIs...", "user": { "Fangtx_id": 1, "Fangtx_username": "fangtx", "Fangtx_role": "admin", "Fangtx_nickname": "番茄书友" } } }
```

- **修改时间**：2026-12-04 11:00:00

## 17. 当前登录用户

- **接口路径**：`/api/user/me`
- **HTTP 方法**：GET
- **请求参数**：请求头 `Authorization: Bearer <token>`
- **响应格式**：`{ "code": 0, "message": "获取当前用户成功", "msg": "获取当前用户成功", "data": { "user": { ... } } }`；未登录返回 `401`
- **修改时间**：2026-12-04 11:00:00

## 18. 更新阅读进度

- **接口路径**：`/api/shelf/:id`
- **HTTP 方法**：PUT
- **请求参数**：路径参数 `id`，JSON 体 `progress`、`badge`。示例：`{"progress":"20章/1496章","badge":"更新"}`
- **响应格式**：`{ "code": 0, "message": "更新阅读进度成功", "msg": "更新阅读进度成功", "data": { "id": 1 } }`
- **修改时间**：2026-12-04 11:00:00

## 19. AI 智能推荐

- **接口路径**：`/api/ai/recommend`
- **HTTP 方法**：POST
- **请求参数**：`keyword`（阅读偏好关键词）。示例：`{"keyword":"悬疑推理"}`
- **响应格式**：

```json
{ "code": 0, "message": "智能推荐成功", "msg": "智能推荐成功", "data": { "source": "local", "intent": "悬疑推理", "reason": "识别到「悬疑推理」偏好，优先推荐该题材中热度较高的作品。", "books": [{ "Fangtx_id": 1, "Fangtx_title": "十日终焉" }] } }
```

- **说明**：配置 `LLM_API_KEY` 后调用大模型（服务端，密钥不下发前端）；未配置时自动降级为本地意图识别，推荐数据仍来自真实书籍接口。
- **修改时间**：2026-12-04 11:10:00

## 20. 后台管理接口（需 token）

| 接口路径 | 方法 | 请求参数示例 | 响应示例 |
| --- | --- | --- | --- |
| `/api/admin/books` | GET | `?page=1&size=6&keyword=十日` | `{ "code":0, "data": { "list":[...], "total":1, "page":1, "size":6, "totalPages":1 } }` |
| `/api/admin/books` | POST | `{"Fangtx_title":"新书","Fangtx_author":"作者"}` | `{ "code":0, "data": { "id":11 } }` |
| `/api/admin/books/:id` | PUT | `{"Fangtx_title":"改名"}` | `{ "code":0, "data": { "id":1 } }` |
| `/api/admin/books/:id` | DELETE | 路径参数 `id=1` | `{ "code":0, "data": null }` |
| `/api/admin/shortplays` | GET/POST | `?page=1&size=6&keyword=副本` / 短剧字段 JSON | 同上结构 |
| `/api/admin/shortplays/:id` | PUT/DELETE | 路径参数 `id` + 字段 JSON | `{ "code":0, "data": {...} }` |
| `/api/admin/users` | GET/POST | `?page=1&size=6&keyword=夜读` / `{"Fangtx_username":"newuser","Fangtx_password":"123456"}` | `{ "code":0, "data": {...} }` |
| `/api/admin/users/:id` | PUT/DELETE | 路径参数 `id` + 用户字段 JSON | `{ "code":0, "data": {...} }` |

- **鉴权**：请求头必须携带 `Authorization: Bearer <token>`，未登录统一返回：

```json
{ "code": 401, "message": "未登录或登录已失效，请先登录", "msg": "未登录或登录已失效，请先登录", "data": null }
```

- **修改时间**：2026-12-04 11:15:00

## 21. 仪表盘统计

- **接口路径**：`/api/admin/stat/overview`
- **HTTP 方法**：GET
- **请求参数**：请求头 `Authorization: Bearer <token>`
- **响应格式**：

```json
{ "code": 0, "message": "获取统计数据成功", "msg": "获取统计数据成功", "data": { "categories": [{ "category": "悬疑脑洞", "count": 3 }], "tags": [{ "tag": "上新", "count": 3 }], "totals": { "books": 10, "shortplays": 9, "users": 8, "shelf": 9 } } }
```

- **说明**：后台仪表盘柱状图直接读取本接口数据绘制，不在前端写死。
- **修改时间**：2026-12-04 11:15:00

## 22. AI 聊天（支持书籍问答上下文）

- **接口路径**：`/api/ai/chat`
- **HTTP 方法**：POST
- **请求参数**：`messages`（消息数组，含 role/content）、可选 `book`（书籍上下文，含 title/category/description）、可选 `webSearch`（布尔，普通聊天是否联网）。普通聊天示例：`{"messages":[{"role":"user","content":"你好"}],"webSearch":true}`；书籍问答示例：`{"messages":[{"role":"user","content":"这本书真实存在吗"}],"book":{"title":"十日终焉","category":"悬疑脑洞","description":"……"}}`
- **响应格式**：

```json
{ "code": 0, "message": "AI 聊天成功", "msg": "AI 聊天成功", "data": { "reply": "模型回复内容", "model": "deepseek-ai/DeepSeek-V4-Flash", "mode": "book", "webSearch": true, "usage": { "total_tokens": 200 } } }
```

- **说明**：后端代理调用 SiliconFlow 大模型，密钥只留服务端；收发数据在服务端控制台打印。传入 `book` 为书籍问答模式，自动开启联网（ SiliconFlow `enable_search`），system prompt 由后端拼装：要求先联网核实真实网文，真实作品以网络资料为准并指出与用户简介的差异，查无此书的虚构书名明确说明；前端自带 system 消息被忽略。普通聊天传 `webSearch:true` 也可联网。`data.mode` 为 `book`/`general`，`data.webSearch` 表示本次是否联网。网络抖动时后端最多重试 5 次。
- **修改时间**：2026-12-06 11:30:00

## 23. AI 聊天（回退为本地问答，不联网）

- **接口路径**：`/api/ai/chat`
- **HTTP 方法**：POST
- **请求参数**：`messages`（消息数组，含 role/content）、可选 `book`（书籍上下文，含 title/category/description）。普通聊天示例：`{"messages":[{"role":"user","content":"你好"}]}`；书籍问答示例：`{"messages":[{"role":"user","content":"这本书讲了什么"}],"book":{"title":"十日终焉","category":"悬疑脑洞","description":"……"}}`。本次移除了原 `webSearch` 参数。
- **响应格式**：

```json
{ "code": 0, "message": "AI 聊天成功", "msg": "AI 聊天成功", "data": { "reply": "模型回复内容", "model": "deepseek-ai/DeepSeek-V4-Flash", "mode": "book", "usage": { "total_tokens": 200 } } }
```

- **说明**：因联网搜索回答过慢，回退为本地问答模式。后端代理调用 SiliconFlow 大模型，密钥只留服务端；收发数据在服务端控制台打印。传入 `book` 为书籍问答模式，**不再开启联网**（移除 `enable_search`），system prompt 由后端拼装：只基于这本书的书名/分类/简介回答，不编造、不脱离本书闲聊，超出范围明确说明「根据这本书的信息无法回答」；前端自带 system 消息被忽略。`data.mode` 为 `book`/`general`，响应不再包含 `webSearch`。网络抖动时后端最多重试 5 次。
- **修改时间**：2026-12-06 11:46:00

## 24. AI 聊天（分模式：普通聊天联网 / 书籍问答本地）

- **接口路径**：`/api/ai/chat`
- **HTTP 方法**：POST
- **请求参数**：`messages`（消息数组，含 role/content）、可选 `book`（书籍上下文，含 title/category/description）。普通聊天示例：`{"messages":[{"role":"user","content":"今天有什么新闻"}]}`；书籍问答示例：`{"messages":[{"role":"user","content":"这本书讲了什么"}],"book":{"title":"十日终焉","category":"悬疑脑洞","description":"……"}}`。
- **响应格式**：

```json
{ "code": 0, "message": "AI 聊天成功", "msg": "AI 聊天成功", "data": { "reply": "模型回复内容", "model": "deepseek-ai/DeepSeek-V4-Flash", "mode": "general", "webSearch": true, "usage": { "total_tokens": 200 } } }
```

- **说明**：按是否传 `book` 分两种模式。普通聊天（无 `book`）设置 `enable_search=true` 开启联网，system prompt 提示可联网查实时资料，`data.webSearch=true`、`mode=general`；书籍问答（有 `book`）不联网，system prompt 由后端拼装，只基于书名/分类/简介回答、不编造、超出范围明确说明，`data.webSearch=false`、`mode=book`。前端自带 system 消息被忽略。后端代理调用 SiliconFlow，收发数据打印到控制台，网络抖动最多重试 5 次。
- **修改时间**：2026-12-07 13:38:00

## 25. AI 聊天（普通聊天新增联网开关）

- **接口路径**：`/api/ai/chat`
- **HTTP 方法**：POST
- **请求参数**：`messages`（消息数组，含 role/content）、可选 `book`（书籍上下文，含 title/category/description）、可选 `webSearch`（布尔，仅普通聊天生效，默认 true）。联网示例：`{"messages":[{"role":"user","content":"今天有什么新闻"}],"webSearch":true}`；本地示例：`{"messages":[{"role":"user","content":"你好"}],"webSearch":false}`；书籍问答示例：`{"messages":[{"role":"user","content":"这本书讲了什么"}],"book":{"title":"十日终焉","category":"悬疑脑洞","description":"……"},"webSearch":true}`（有 book 时强制本地，webSearch 被忽略）。
- **响应格式**：

```json
{ "code": 0, "message": "AI 聊天成功", "msg": "AI 聊天成功", "data": { "reply": "模型回复内容", "model": "deepseek-ai/DeepSeek-V4-Flash", "mode": "general", "webSearch": false, "usage": { "total_tokens": 200 } } }
```

- **说明**：普通聊天（无 `book`）根据 `webSearch` 决定是否传 SiliconFlow `enable_search=true`；关闭时 system prompt 也提示仅凭已有知识回答。书籍问答（有 `book`）始终本地，system prompt 由后端拼装，只基于书名/分类/简介回答。`data.mode` 为 `book`/`general`，`data.webSearch` 为本次实际是否联网。前端聊天页开关状态保存在 localStorage（键 `Fangtx_webSearchEnabled`），只影响普通聊天。后端代理调用 SiliconFlow，收发数据打印到控制台，网络抖动最多重试 5 次。
- **修改时间**：2026-12-07 13:45:00

## 26. AI 聊天（真实联网搜索：服务端先查 Bing 再交给模型）

- **接口路径**：`/api/ai/chat`
- **HTTP 方法**：POST
- **请求参数**：`messages`（消息数组，含 role/content）、可选 `book`（书籍上下文）、可选 `webSearch`（布尔，仅普通聊天生效，默认 true）。联网示例：`{"messages":[{"role":"user","content":"《如果森林有童话》讲了什么"}],"webSearch":true}`；本地示例：`{"messages":[{"role":"user","content":"你好"}],"webSearch":false}`。
- **响应格式**：

```json
{ "code": 0, "message": "AI 聊天成功", "msg": "AI 聊天成功", "data": { "reply": "基于联网资料的回答\n\n参考来源：...", "model": "deepseek-ai/DeepSeek-V4-Flash", "mode": "general", "webSearch": true, "searchResults": [{ "title": "如果森林有童话_百度百科", "url": "https://baike.baidu.com/item/...", "snippet": "小说围绕少女夏拾雨展开..." }], "usage": { "total_tokens": 500 } } }
```

- **说明**：重大修正——SiliconFlow Chat Completions 接口**没有** `enable_search` 参数，此前传该参数会被静默忽略，模型实际从未联网，回答全是训练数据幻觉。现改为服务端真实联网：`Fangtx_webSearch.js` 从用户问题提取关键词（优先书名号内容），请求 `cn.bing.com/search`（带 `mkt=zh-CN&setlang=zh-cn`，经系统代理），解析 `b_algo` 结果块拿到真实标题/链接/摘要；把资料拼进 system prompt 要求模型只依据资料回答、冲突要指出、不足要承认、末尾列参考来源；模型调用时不再传无效的 `enable_search`。`data.searchResults` 返回本次真实抓取的来源，前端在回答末尾展示「本次联网参考来源」。关闭 `webSearch` 或书籍问答（有 `book`）不走搜索，`searchResults` 为空。
- **修改时间**：2026-12-07 14:15:00

## 27. AI 模型双服务商切换（SiliconFlow / DeepSeek 官方）

- **接口路径**：`/api/ai/chat`、`/api/ai/recommend`
- **HTTP 方法**：POST
- **请求参数**：在原有参数基础上新增可选 `provider`，取值 `siliconflow`（默认）或 `deepseek`。示例：`{"messages":[{"role":"user","content":"你好"}],"webSearch":false,"provider":"deepseek"}`。
- **响应格式**：`data` 中新增 `provider`（标识值）和 `providerLabel`（展示名），其余字段不变。示例：`{"code":0,"msg":"AI 聊天成功","data":{"reply":"...","model":"deepseek-chat","provider":"deepseek","providerLabel":"DeepSeek 官方","mode":"general","webSearch":false,"searchResults":[],"usage":{...}}}`。
- **说明**：两套密钥分别存于 `.env` 的 `LLM_API_KEY`（SiliconFlow）与 `DEEPSEEK_API_KEY`（DeepSeek 官方），由服务端按 `provider` 选择，密钥绝不下发浏览器。`Fangtx_PROVIDERS` 统一登记两套 key/url/model；未知 provider 值回退 siliconflow。SiliconFlow 模型 `deepseek-ai/DeepSeek-V4-Flash`，DeepSeek 官方模型 `deepseek-chat`。联网搜索、书籍问答、参考来源逻辑对两套模型一致。前端 AI 聊天页提供分段按钮切换，偏好按会话保存并写入 localStorage。
- **修改时间**：2026-12-07 14:40:00

## 28. 模型选项接口 + 平台/模型两级选择升级

- **接口路径**：`/api/ai/models`（GET）、`/api/ai/chat`、`/api/ai/recommend`
- **HTTP 方法**：GET（模型选项）/ POST（聊天与推荐）
- **请求参数**：`/api/ai/chat` 与 `/api/ai/recommend` 在 provider 基础上新增可选 `model`（具体模型 id）。示例：`{"messages":[{"role":"user","content":"你好"}],"webSearch":false,"provider":"deepseek","model":"deepseek-v4-pro"}`。
- **响应格式**：`/api/ai/models` 返回 `{"code":0,"msg":"获取模型选项成功","data":{"options":[{"provider":"siliconflow","label":"SiliconFlow","defaultModel":"deepseek-ai/DeepSeek-V4-Flash","models":[{"id":"deepseek-ai/DeepSeek-V4-Flash","name":"DeepSeek-V4-Flash","tier":"Flash"},{"id":"deepseek-ai/DeepSeek-V4-Pro","name":"DeepSeek-V4-Pro","tier":"Pro"}]},{"provider":"deepseek","label":"DeepSeek 官方","defaultModel":"deepseek-flash","models":[{"id":"deepseek-flash","name":"DeepSeek-V4.1-Flash","tier":"Flash"},{"id":"deepseek-v4-pro","name":"DeepSeek-V4-Pro","tier":"Pro"}]}]}}`。聊天响应 `data` 新增 `modelName`（模型展示名），provider/model/providerLabel 保持不变。
- **说明**：经查询两平台 models 接口并逐一实测，确认四个模型均可用：SiliconFlow 的 `deepseek-ai/DeepSeek-V4-Flash`、`deepseek-ai/DeepSeek-V4-Pro`；DeepSeek 官方的 `deepseek-flash`（V4.1-Flash）、`deepseek-v4-pro`（V4-Pro）。后端 `Fangtx_PROVIDERS` 按平台登记模型白名单，`Fangtx_getModel()` 校验 model 归属，非法值回退平台默认模型，杜绝跨平台串用 key。前端把模型选择从页面说明区移到打字框正上方的徽标（点击弹出分组面板：按平台分两组，每组 Flash/Pro 两个模型），偏好按会话保存并写 localStorage，选项从 `/api/ai/models` 动态拉取（失败时用内置兜底）。
- **修改时间**：2026-12-07 14:48:00

## 29. AI 聊天图片识别（仅 vision 模型支持）

- **接口路径**：`/api/ai/models`、`/api/ai/chat`
- **HTTP 方法**：GET（模型选项）/ POST（聊天）
- **请求参数**：`/api/ai/chat` 的 `messages[].content` 可为字符串或数组；数组含 `{type:'text',text:'...'}` 与 `{type:'image_url',image_url:{url:'data:image/png;base64,...'}}`（data URI 内联图片，单张 ≤2MB，每条消息最多 4 张）。示例：`{"messages":[{"role":"user","content":[{"type":"text","text":"描述这张图"},{"type":"image_url","image_url":{"url":"data:image/jpeg;base64,..."}}]}],"webSearch":false,"provider":"deepseek","model":"deepseek-flash"}`。
- **响应格式**：`/api/ai/models` 每个 model 新增 `vision` 布尔字段；`/api/ai/chat` 响应不变。模型不支持图片时返回 `{"code":400,"message":"当前模型「DeepSeek-V4-Flash」无法识别图片，请切换到「DeepSeek 官方 · DeepSeek-V4.1-Flash」后再发送图片"}`。
- **说明**：经接口声明与实测确认四模型图片能力——SiliconFlow V4-Flash/V4-Pro 均返回 400「not a VLM」不支持；DeepSeek 官方 `deepseek-flash`（V4.1-Flash）支持（实测准确识别截图内容），`deepseek-v4-pro` 官方声明仅 text 且实测无法查看图片。后端 `Fangtx_PROVIDERS.models` 每项加 `vision`；新增 `Fangtx_extractText()`（从多模态 content 取纯文本供联网搜索）、`Fangtx_cleanContent()`（清洗 text/image_url，限制 data URI、大小与数量）；服务端对非 vision 模型带图请求直接 400 拦截，不发给会报错的接口；含图时 `max_tokens` 提到 2048（思考模型避免正文为空），日志里 base64 截断脱敏；正文为空但 reasoning 非空时给友好提示。前端输入框旁加图片按钮、支持粘贴/选择图片、canvas 压缩到最长边 1024px 的 JPEG、缩略图可删；非 vision 模型按钮禁用且粘贴/发送时提示；模型面板标「无图片」；消息气泡显示图片。
- **修改时间**：2026-12-07 19:12:00

## 30. 联网搜索锁定书名 + 封面书名识别 + 防跑偏提示词

- **接口路径**：`/api/ai/chat`
- **HTTP 方法**：POST
- **请求参数**：不变（messages 可含图片 data URI，provider/model/webSearch 可选）。
- **响应格式**：不变；`data.searchResults` 现在应是真正围绕书名的结果。
- **说明**：修复「问书却搜出汉字百科」问题。根因：用户问「这是什么书」时关键词提取把整句丢给 Bing，Bing 只匹配首字「这」→ 搜出「这（汉语文字）」百科。三处改造：① 新增 `backend/utils/Fangtx_bookTitleFromImage.js`——消息含封面图片且模型支持视觉时，先用视觉模型识别封面书名（prompt 要求只输出书名），再锁定书名联网搜索；识别失败降级文字关键词。② `Fangtx_webSearch.js` 关键词提取强化——书名号/「书名是X」句式优先，剔除「这是什么书/封面/讲了什么」等停用词与纯疑问短语，避免搜字典百科。③ 后端提示词增加防跑偏约束：必须先判断每条资料是否真在讲这本书，汉字/词语百科等无关资料一律剔除且不列为参考来源；无结果时提示用户写出《书名》便于准确查找。另修复 DS-flash 思考模型联网时正文为空：max_tokens 在联网或含图时放大到 4096，且对 DS-flash 联网加 `effort:'low'`（官方支持 low/high/max），避免 reasoning 吃光额度。
- **修改时间**：2026-12-07 19:30:00

## 31. 联网搜索智能意图分析（读图文字 + 理解图片 + 分析问题 + 生成精准关键词）

- **接口路径**：`/api/ai/chat`（内部新增意图分析步骤，请求/响应格式不变）
- **HTTP 方法**：POST
- **请求参数**：不变（messages 可含图片，provider/model/webSearch 可选）。
- **响应格式**：不变；`data.searchResults` 现在是围绕图中文字/用户真实意图检索到的资料。
- **说明**：修复「上传图片问『这是什么书』，参考来源却全是『这』字百科」的顽固问题。旧链路只用 `Fangtx_recognizeBookTitle` 识别「小说封面书名」，遇到短剧海报/宣传语类图片识别失败，降级把「这是什么书」整句丢给 Bing，只匹配首字「这」。新链路新增 `backend/utils/Fangtx_searchIntent.js`：联网时把「用户问题 + 图片」一起交给视觉模型，一次性输出结构化 JSON——`imageText`（图上文字逐字 OCR）、`imageDescription`（图片内容）、`intent`（用户到底想知道什么）、`keywords`（1-4 个精准搜索词）、`searchType`。提示词明确禁止用「这/什么书/封面」等指代词当关键词，优先用图上识别到的书名/剧名/宣传语。带 3 次重试 + max_tokens 4096 + effort=low，避免思考模型截断 JSON。控制器优先用 `Fangtx_searchByKeywords(精准词)` 搜索；把「对本次提问的理解」透传进 system prompt，让回答结合图中文字与用户意图，并要求模型剔除汉字百科等无关资料；无结果时按意图诚实作答+谨慎推测。`Fangtx_webSearch.js` 新增 `Fangtx_searchByKeywords`（直接用指定词搜索，取命中最多的一组，避免稀疏词覆盖精准词）。降级路径：分析失败时回退旧的封面书名识别 + 正则关键词。
- **修改时间**：2026-12-07 19:35:00

## 32. 整名搜索 + 跑偏/零结果容错（纠正词典百科来源）

- **接口路径**：`/api/ai/chat`（内部搜索策略升级，请求/响应格式不变）
- **HTTP 方法**：POST
- **说明**：用户反馈「已能识别出《剧名》，但参考来源却全是『根本』词典百科」。根因：意图分析虽识别出剧名，但生成关键词时拼接了「短剧/剧情/原著/网文改编」等后缀，Bing 对多词中文查询只匹配前两字（「根本就没有这种副本短剧」→「根本」→ 词典百科）。三处修复：① `Fangtx_searchIntent.js` 提示词改为「关键词必须是完整干净的作品名本身，严禁拼接任何修饰后缀」，并在清洗阶段用 `Fangtx_suffix` 正则反复剥离残留后缀（短剧/原著/小说/网文改编/剧情/第N季等）+ 去重；② `Fangtx_webSearch.js` 新增 `Fangtx_isOffTrack()` 跑偏检测（结果中 ≥60% 命中「词语解释/汉典/拼音/笔画/百度百科(汉语)」等词典特征即判定跑偏）；③ `Fangtx_searchByKeywords()` 在「零结果」或「跑偏」时，用《书名号》把整名精确包起来重搜一次（书名号让 Bing 按完整短语匹配）。验证：剧名两种写法（「根本没有这种副本」/「根本就没有这种副本」）最终都命中 5 条真实相关来源（B站/百度百科/豆瓣/腾讯视频），回答准确给出剧情与改编来源《皮嫁骨三世镜天拜我》；纯文字带书名联网、无图本地对话回归均正常。
- **修改时间**：2026-12-07 19:50:00

## 33. 封面作者提取 + 搜索零结果重试 + 参考来源强制展示

- **接口路径**：`/api/ai/chat`
- **HTTP 方法**：POST
- **请求参数**：不变（`messages` 可含图片 data URI，`provider/model/webSearch` 可选）。
- **响应格式**：成功响应 `data` 新增 `searchKeywords`（实际尝试的关键词数组）与 `detectedAuthor`（从图片识别到的作者，空字符串表示未识别）；`data.searchResults` 仍为 `[{title,url,snippet}]` 的真实联网结果。示例：`{"code":0,"msg":"AI 聊天成功","data":{"reply":"...参考来源：...","model":"deepseek-flash","provider":"deepseek","providerLabel":"DeepSeek 官方","modelName":"DeepSeek-V4.1-Flash","mode":"general","webSearch":true,"searchResults":[{"title":"异兽迷城（彭湃创作的都市异能类网络小说）_百度百科","url":"https://baike.baidu.com/item/异兽迷城/62499265","snippet":"..."}],"searchKeywords":["异兽迷城"],"detectedAuthor":"彭湃","usage":{}}}`。
- **说明**：用户反馈《异兽迷城》封面已抓到书名却没写参考来源、回答没用联网资料，且图上写「彭湃 作品」但作者没被提取。三处修复：① `Fangtx_searchIntent.js` 的意图 JSON 新增 `author` 字段，清洗「著/作品/作者：」后只留作者名（`彭湃`），并在 system prompt 中透传；② `Fangtx_webSearch.js` 的 `Fangtx_fetchBing()` 单次零结果时自动换 `www.bing.com`、`ensearch=0`、`count/form` 参数重试，并加 5 分钟成功结果缓存；`Fangtx_searchByKeywords()` 支持可选 `author`，按「整名 → 《整名》 → 整名+作者 → 《整名》+作者」依次检索，且用 `Fangtx_isRelevant()` 只保留标题/摘要命中书名或作者的结果，彻底剔除词典百科；③ `Fangtx_aiController.js` 强化提示词（必须从资料中提取作者/题材/剧情等事实、末尾必须列参考来源），模型漏列时由服务端按真实检索结果自动补齐；无结果时明确说明已尝试关键词与「因此没有参考来源」。前端无来源时展示【联网检索说明】，有来源且模型已列时不重复追加。
- **验证**：用用户同款封面 +「这本书讲什么的」实测：识别关键词 `["异兽迷城"]`、作者 `彭湃`；命中 5 条相关来源（百度百科/番茄小说/书海阁等）；回答明确写出「彭湃创作的都市异能类网络小说」和剧情梗概，并列出 3 条真实链接。
- **修改时间**：2026-12-07 20:38:51

## 34. 大模型自主联网（Function Calling / 工具调用）

- **接口路径**：`/api/ai/chat`
- **HTTP 方法**：POST
- **请求参数**：不变（`messages` 原文完整传给模型，含图片 data URI；`provider/model/webSearch` 可选；`book` 存在时仍为本地书籍问答且不给工具）。
- **响应格式**：`data.searchKeywords` 现在记录的是**大模型自己生成的搜索词数组**（不再是后端意图分析提取的词）；`data.searchResults` 是这些工具调用真实返回的网页资料；`data.detectedAuthor` 保留字段但本架构不再由后端识别作者，恒为空字符串。示例：`{"code":0,"msg":"AI 聊天成功","data":{"reply":"...参考来源：...","webSearch":true,"searchKeywords":["《异兽迷城》 彭湃 小说"],"searchResults":[{"title":"异兽迷城（彭湃创作的都市异能类网络小说）_百度百科","url":"https://baike.baidu.com/item/异兽迷城/62499265","snippet":"..."}],"detectedAuthor":""}}`。
- **说明**：用户明确要求「不是把我搜到的现成东西写到本地，而是把完整问题发给真实大模型，由模型自己联网搜索并把答案传回网页对话框」。架构改为标准工具调用：① 联网开启时给模型 `web_search` 工具（`query` 参数），`tool_choice:'auto'`；② 用户原始 messages（含图片）原样发送，不再预先意图分析、不再预先把搜索结果拼进 system prompt；③ 模型返回 `tool_calls` 后，后端执行真实 Bing 检索并把结果以 `role:'tool'` 消息回传；④ 最多 3 轮工具调用，达到上限或模型只回思考过程时，追加一条「请基于上面工具资料直接作答」的指令做最终一次调用（不给工具），保证有正文；⑤ 后端仅在模型漏列来源时用真实检索结果补齐。四种模型（SiliconFlow Flash/Pro、DeepSeek 官方 Flash/Pro）均实测支持 function calling；DeepSeek 思考模型回传 assistant 消息时保留 `reasoning_content`。
- **验证**：图片 +「这本书讲什么的？作者是谁？请联网查证。」→ 模型自主生成 6 个搜索词 → 命中 10 条真实资料 → 回答写出「彭湃创作的都市异能类网络小说」、剧情梗概并列出 3 条真实来源；纯文字《异兽迷城》作者查询同样返回作者与百科/书海阁/番茄来源。
- **修改时间**：2026-12-07 20:48:28

### 34.1 工具搜索的 Bing 中文分词兼容处理

- **接口路径**：`/api/ai/chat`（内部工具执行细节，请求/响应格式不变）
- **说明**：模型自主生成的查询词（如「《异兽迷城》作者」「异兽迷城 彭湃 小说」）在 Bing 中文搜索中常退化成「山海经异兽」等无关结果。`Fangtx_webSearch.js` 新增 `Fangtx_searchForTool()`：先原样执行模型给的查询词；若结果与查询词核心词无关或命中词典特征，则剥离「小说/作者/简介/讲什么/百度百科」等通用词后重搜，仍无有效结果时用整名 `Fangtx_searchByKeywords()` 兜底。此处理只发生在搜索工具内部，**不改写用户问题、不替模型决定搜索词**。
- **验证**：模型生成的 4 组查询词均拿到《异兽迷城》真实资料，最终回答含作者、题材、剧情梗概与 3 条真实来源。
- **修改时间**：2026-12-07 20:52:00
