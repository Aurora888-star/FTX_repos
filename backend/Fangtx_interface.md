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
