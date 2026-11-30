/* 姓名：FTX | 学号：24001010733 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy */
const { Fangtx_findShortplays, Fangtx_findShortplayById } = require('../models/Fangtx_shortplayModel');

async function Fangtx_listShortplays(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_shortplays = await Fangtx_findShortplays(Fangtx_req.query.tag);
    console.log('[Fangtx_listShortplays] 返回短剧数量：' + Fangtx_shortplays.length);
    Fangtx_res.json({ code: 0, msg: '获取短剧数据成功', data: { shortplays: Fangtx_shortplays } });
  } catch (Fangtx_error) {
    console.error('[Fangtx_listShortplays] 获取短剧数据失败：', Fangtx_error);
    Fangtx_res.status(500).json({ code: 500, msg: '获取短剧数据失败', data: null });
  }
}

async function Fangtx_getShortplay(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_shortplay = await Fangtx_findShortplayById(Fangtx_req.params.id);
    if (!Fangtx_shortplay) {
      Fangtx_res.status(404).json({ code: 404, msg: '未找到该短剧', data: null });
      return;
    }
    console.log('[Fangtx_getShortplay] 查询短剧：' + Fangtx_shortplay.Fangtx_title);
    Fangtx_res.json({ code: 0, msg: '获取短剧详情成功', data: { shortplay: Fangtx_shortplay } });
  } catch (Fangtx_error) {
    console.error('[Fangtx_getShortplay] 获取短剧详情失败：', Fangtx_error);
    Fangtx_res.status(500).json({ code: 500, msg: '获取短剧详情失败', data: null });
  }
}

module.exports = { Fangtx_listShortplays, Fangtx_getShortplay };
