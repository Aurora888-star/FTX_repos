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
      "Fangtx_nickname": "喜欢三弦琴的游坦之",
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
