/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */
const Fangtx_express = require('express');
const Fangtx_router = Fangtx_express.Router();
const { Fangtx_requireAuth, Fangtx_requireAdmin } = require('../middleware/Fangtx_authMiddleware');
const {
  Fangtx_adminListBooks,
  Fangtx_adminCreateBook,
  Fangtx_adminUpdateBook,
  Fangtx_adminDeleteBook
} = require('../controllers/Fangtx_bookController');
const {
  Fangtx_adminListShortplays,
  Fangtx_adminCreateShortplay,
  Fangtx_adminUpdateShortplay,
  Fangtx_adminDeleteShortplay
} = require('../controllers/Fangtx_shortplayController');
const {
  Fangtx_adminListUsers,
  Fangtx_adminCreateUser,
  Fangtx_adminUpdateUser,
  Fangtx_adminDeleteUser
} = require('../controllers/Fangtx_userController');
const { Fangtx_overview } = require('../controllers/Fangtx_statController');
const { Fangtx_listCoverImages, Fangtx_listAvatarImages, Fangtx_uploadAvatar } = require('../controllers/Fangtx_imageController');

/** 后台全部接口统一要求 token + 管理员角色：未登录 401，普通用户 403 */
Fangtx_router.use(Fangtx_requireAuth, Fangtx_requireAdmin);

/** 书籍管理 */
Fangtx_router.get('/admin/books', Fangtx_adminListBooks);
Fangtx_router.post('/admin/books', Fangtx_adminCreateBook);
Fangtx_router.put('/admin/books/:id', Fangtx_adminUpdateBook);
Fangtx_router.delete('/admin/books/:id', Fangtx_adminDeleteBook);

/** 短剧管理 */
Fangtx_router.get('/admin/shortplays', Fangtx_adminListShortplays);
Fangtx_router.post('/admin/shortplays', Fangtx_adminCreateShortplay);
Fangtx_router.put('/admin/shortplays/:id', Fangtx_adminUpdateShortplay);
Fangtx_router.delete('/admin/shortplays/:id', Fangtx_adminDeleteShortplay);

/** 用户管理 */
Fangtx_router.get('/admin/users', Fangtx_adminListUsers);
Fangtx_router.post('/admin/users', Fangtx_adminCreateUser);
Fangtx_router.put('/admin/users/:id', Fangtx_adminUpdateUser);
Fangtx_router.delete('/admin/users/:id', Fangtx_adminDeleteUser);

/** 封面图片库：实时读取 frontend/images，新增图片后无需改代码 */
Fangtx_router.get('/admin/images', Fangtx_listCoverImages);

/** 头像库：内置头像 + 本地图片；支持把本机选中的图片上传为头像 */
Fangtx_router.get('/admin/avatars', Fangtx_listAvatarImages);
Fangtx_router.post('/admin/avatar-upload', Fangtx_uploadAvatar);

/** 仪表盘统计 */
Fangtx_router.get('/admin/stat/overview', Fangtx_overview);

module.exports = Fangtx_router;
