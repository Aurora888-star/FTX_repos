/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */
const Fangtx_express = require('express');
const Fangtx_router = Fangtx_express.Router();
const {
  Fangtx_getProfile,
  Fangtx_getMe,
  Fangtx_register,
  Fangtx_login,
  Fangtx_changePassword
} = require('../controllers/Fangtx_userController');
const { Fangtx_requireAuth } = require('../middleware/Fangtx_authMiddleware');

Fangtx_router.post('/user/register', Fangtx_register);
Fangtx_router.post('/user/login', Fangtx_login);
Fangtx_router.get('/user/me', Fangtx_requireAuth, Fangtx_getMe);
Fangtx_router.post('/user/change-password', Fangtx_requireAuth, Fangtx_changePassword);
Fangtx_router.get('/user/profile/:id', Fangtx_getProfile);

module.exports = Fangtx_router;
