/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */
const Fangtx_express = require('express');
const Fangtx_router = Fangtx_express.Router();
const { Fangtx_recommend } = require('../controllers/Fangtx_aiController');

Fangtx_router.post('/ai/recommend', Fangtx_recommend);

module.exports = Fangtx_router;
