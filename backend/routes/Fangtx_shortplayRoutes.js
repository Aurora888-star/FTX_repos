/* 姓名：FTX | 学号：24001010733 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy */
const Fangtx_express = require('express');
const Fangtx_router = Fangtx_express.Router();
const { Fangtx_listShortplays, Fangtx_getShortplay } = require('../controllers/Fangtx_shortplayController');

Fangtx_router.get('/shortplays', Fangtx_listShortplays);
Fangtx_router.get('/shortplays/:id', Fangtx_getShortplay);

module.exports = Fangtx_router;
