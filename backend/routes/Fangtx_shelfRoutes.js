/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */
const Fangtx_express = require('express');
const Fangtx_router = Fangtx_express.Router();
const { Fangtx_requireAuth } = require('../middleware/Fangtx_authMiddleware');
const {
  Fangtx_listShelf,
  Fangtx_getShelfItem,
  Fangtx_createShelfItem,
  Fangtx_updateShelfItem,
  Fangtx_deleteShelfItem,
  Fangtx_deleteShelfByBook
} = require('../controllers/Fangtx_shelfController');

/* 书架是账号私有数据：只对本 router 内的书架接口鉴权，避免拦截 /api/user/login 等后续路由 */
Fangtx_router.get('/shelf', Fangtx_requireAuth, Fangtx_listShelf);
Fangtx_router.get('/shelf/:id', Fangtx_requireAuth, Fangtx_getShelfItem);
Fangtx_router.post('/shelf', Fangtx_requireAuth, Fangtx_createShelfItem);
Fangtx_router.put('/shelf/:id', Fangtx_requireAuth, Fangtx_updateShelfItem);
Fangtx_router.delete('/shelf/by-book', Fangtx_requireAuth, Fangtx_deleteShelfByBook);
Fangtx_router.delete('/shelf/:id', Fangtx_requireAuth, Fangtx_deleteShelfItem);

module.exports = Fangtx_router;
