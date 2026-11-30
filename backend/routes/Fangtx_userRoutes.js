/* 姓名：FTX | 学号：24001010733 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy */
const Fangtx_express = require('express');
const Fangtx_router = Fangtx_express.Router();
const { Fangtx_getProfile } = require('../controllers/Fangtx_userController');

Fangtx_router.get('/user/profile/:id', Fangtx_getProfile);

module.exports = Fangtx_router;
