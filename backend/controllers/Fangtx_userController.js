/* 姓名：FTX | 学号：24001010733 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy */
const { Fangtx_findUserById } = require('../models/Fangtx_userModel');

async function Fangtx_getProfile(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_user = await Fangtx_findUserById(Fangtx_req.params.id);
    if (!Fangtx_user) {
      Fangtx_res.status(404).json({ code: 404, msg: '未找到该用户', data: null });
      return;
    }
    console.log('[Fangtx_getProfile] 查询用户：' + Fangtx_user.Fangtx_nickname);
    Fangtx_res.json({ code: 0, msg: '获取个人资料成功', data: { user: Fangtx_user } });
  } catch (Fangtx_error) {
    console.error('[Fangtx_getProfile] 获取个人资料失败：', Fangtx_error);
    Fangtx_res.status(500).json({ code: 500, msg: '获取个人资料失败', data: null });
  }
}

module.exports = { Fangtx_getProfile };
