/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */
const Fangtx_express = require('express');
const Fangtx_router = Fangtx_express.Router();
const {
  Fangtx_listShelf,
  Fangtx_getShelfItem,
  Fangtx_createShelfItem,
  Fangtx_updateShelfItem,
  Fangtx_deleteShelfItem
} = require('../controllers/Fangtx_shelfController');

Fangtx_router.get('/shelf', Fangtx_listShelf);
Fangtx_router.get('/shelf/:id', Fangtx_getShelfItem);
Fangtx_router.post('/shelf', Fangtx_createShelfItem);
Fangtx_router.put('/shelf/:id', Fangtx_updateShelfItem);
Fangtx_router.delete('/shelf/:id', Fangtx_deleteShelfItem);

module.exports = Fangtx_router;
