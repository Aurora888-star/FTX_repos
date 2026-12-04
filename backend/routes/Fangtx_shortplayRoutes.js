/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */
const Fangtx_express = require('express');
const Fangtx_router = Fangtx_express.Router();
const {
  Fangtx_listShortplays,
  Fangtx_pageShortplays,
  Fangtx_searchShortplays,
  Fangtx_getShortplay
} = require('../controllers/Fangtx_shortplayController');

Fangtx_router.get('/shortplays', Fangtx_listShortplays);
Fangtx_router.get('/shortplays/list', Fangtx_pageShortplays);
Fangtx_router.get('/shortplays/search', Fangtx_searchShortplays);
Fangtx_router.get('/shortplays/:id', Fangtx_getShortplay);

module.exports = Fangtx_router;
