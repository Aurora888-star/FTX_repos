/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */

const { Fangtx_verifyToken } = require('../utils/Fangtx_auth');
const { Fangtx_unauthorized } = require('../utils/Fangtx_response');

/** 后台接口统一鉴权：未携带或携带无效 token 时返回 401 */
function Fangtx_requireAuth(Fangtx_req, Fangtx_res, Fangtx_next) {
  const Fangtx_header = Fangtx_req.headers.authorization || '';
  const Fangtx_token = Fangtx_header.startsWith('Bearer ') ? Fangtx_header.slice(7) : '';
  const Fangtx_payload = Fangtx_verifyToken(Fangtx_token);
  if (!Fangtx_payload) {
    Fangtx_unauthorized(Fangtx_res);
    return;
  }
  Fangtx_req.Fangtx_user = Fangtx_payload;
  Fangtx_next();
}

/** 管理员角色校验，需放在 Fangtx_requireAuth 之后 */
function Fangtx_requireAdmin(Fangtx_req, Fangtx_res, Fangtx_next) {
  if (!Fangtx_req.Fangtx_user || Fangtx_req.Fangtx_user.role !== 'admin') {
    Fangtx_res.status(403).json({ code: 403, message: '需要管理员权限', msg: '需要管理员权限', data: null });
    return;
  }
  Fangtx_next();
}

module.exports = { Fangtx_requireAuth, Fangtx_requireAdmin };
