/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */
const Fangtx_express = require('express');
const Fangtx_router = Fangtx_express.Router();
const { Fangtx_ok, Fangtx_fail } = require('../utils/Fangtx_response');
const { Fangtx_isDbReady } = require('../config/Fangtx_db');

Fangtx_router.get('/health', (Fangtx_req, Fangtx_res) => {
  Fangtx_ok(Fangtx_res, { name: '番茄读书', port: 8733, database: Fangtx_isDbReady() ? 'mysql' : 'seed-fallback' }, '服务运行正常');
});

Fangtx_router.use(require('./Fangtx_bookRoutes'));
Fangtx_router.use(require('./Fangtx_shortplayRoutes'));
Fangtx_router.use(require('./Fangtx_shelfRoutes'));
Fangtx_router.use(require('./Fangtx_userRoutes'));
Fangtx_router.use(require('./Fangtx_aiRoutes'));
Fangtx_router.use(require('./Fangtx_adminRoutes'));

module.exports = Fangtx_router;
