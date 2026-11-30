/* 姓名：FTX | 学号：24001010733 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy */
const Fangtx_express = require('express');
const Fangtx_router = Fangtx_express.Router();

Fangtx_router.get('/health', (Fangtx_req, Fangtx_res) => {
  Fangtx_res.json({ code: 0, msg: '服务运行正常', data: { name: '番茄读书', port: 8733 } });
});

Fangtx_router.use(require('./Fangtx_bookRoutes'));
Fangtx_router.use(require('./Fangtx_shortplayRoutes'));
Fangtx_router.use(require('./Fangtx_shelfRoutes'));
Fangtx_router.use(require('./Fangtx_userRoutes'));

module.exports = Fangtx_router;
