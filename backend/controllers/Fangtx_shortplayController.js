/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */
const {
  Fangtx_findShortplays,
  Fangtx_findShortplayById,
  Fangtx_queryShortplays,
  Fangtx_createShortplay,
  Fangtx_updateShortplay,
  Fangtx_deleteShortplay
} = require('../models/Fangtx_shortplayModel');
const { Fangtx_ok, Fangtx_fail } = require('../utils/Fangtx_response');

async function Fangtx_listShortplays(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_shortplays = await Fangtx_findShortplays(Fangtx_req.query.tag);
    console.log('[Fangtx_listShortplays] 返回短剧数量：' + Fangtx_shortplays.length);
    Fangtx_ok(Fangtx_res, { shortplays: Fangtx_shortplays }, '获取短剧数据成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_listShortplays] 获取短剧数据失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '获取短剧数据失败', 500);
  }
}

async function Fangtx_pageShortplays(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_result = await Fangtx_queryShortplays(Fangtx_req.query);
    console.log('[Fangtx_pageShortplays] 分页查询：page=' + Fangtx_result.page + '，total=' + Fangtx_result.total);
    Fangtx_ok(Fangtx_res, Fangtx_result, '获取短剧列表成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_pageShortplays] 分页查询失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '获取短剧列表失败', 500);
  }
}

async function Fangtx_searchShortplays(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_options = Object.assign({}, Fangtx_req.query, { keyword: Fangtx_req.query.kw || Fangtx_req.query.keyword || '' });
    const Fangtx_result = await Fangtx_queryShortplays(Fangtx_options);
    console.log('[Fangtx_searchShortplays] 搜索「' + Fangtx_options.keyword + '」，命中 ' + Fangtx_result.total + ' 条');
    Fangtx_ok(Fangtx_res, Fangtx_result, '搜索短剧成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_searchShortplays] 搜索失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '搜索短剧失败', 500);
  }
}

async function Fangtx_getShortplay(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_shortplay = await Fangtx_findShortplayById(Fangtx_req.params.id || Fangtx_req.query.id);
    if (!Fangtx_shortplay) {
      Fangtx_fail(Fangtx_res, 404, '未找到该短剧', 404);
      return;
    }
    console.log('[Fangtx_getShortplay] 查询短剧：' + Fangtx_shortplay.Fangtx_title);
    Fangtx_ok(Fangtx_res, { shortplay: Fangtx_shortplay }, '获取短剧详情成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_getShortplay] 获取短剧详情失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '获取短剧详情失败', 500);
  }
}

async function Fangtx_adminCreateShortplay(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_body = Fangtx_req.body || {};
    if (!Fangtx_body.Fangtx_title) {
      Fangtx_fail(Fangtx_res, 400, '剧名不能为空', 400);
      return;
    }
    const Fangtx_result = await Fangtx_createShortplay({
      Fangtx_title: Fangtx_body.Fangtx_title,
      Fangtx_episodes: Number(Fangtx_body.Fangtx_episodes) || 0,
      Fangtx_heat: Number(Fangtx_body.Fangtx_heat) || 0,
      Fangtx_viewers: Number(Fangtx_body.Fangtx_viewers) || 0,
      Fangtx_tag: Fangtx_body.Fangtx_tag || '漫剧',
      Fangtx_tags: Fangtx_body.Fangtx_tags,
      Fangtx_cover_color: Fangtx_body.Fangtx_cover_color || '#3d4a5c',
      Fangtx_cover_text: Fangtx_body.Fangtx_cover_text || Fangtx_body.Fangtx_title,
      Fangtx_cover_image: Fangtx_body.Fangtx_cover_image || '',
      Fangtx_description: Fangtx_body.Fangtx_description || ''
    });
    Fangtx_ok(Fangtx_res, { id: Fangtx_result.insertId }, '新增短剧成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_adminCreateShortplay] 新增短剧失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '新增短剧失败', 500);
  }
}

async function Fangtx_adminUpdateShortplay(Fangtx_req, Fangtx_res) {
  try {
    /* 封面图是数据库字段：编辑时必须原样写入，避免选择封面后被清空 */
    const Fangtx_body = Object.assign({}, Fangtx_req.body || {}, {
      Fangtx_cover_image: (Fangtx_req.body || {}).Fangtx_cover_image || ''
    });
    const Fangtx_result = await Fangtx_updateShortplay(Fangtx_req.params.id, Fangtx_body);
    if (!Fangtx_result.affectedRows) {
      Fangtx_fail(Fangtx_res, 404, '未找到待修改的短剧', 404);
      return;
    }
    Fangtx_ok(Fangtx_res, { id: Number(Fangtx_req.params.id) }, '修改短剧成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_adminUpdateShortplay] 修改短剧失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '修改短剧失败', 500);
  }
}

async function Fangtx_adminDeleteShortplay(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_result = await Fangtx_deleteShortplay(Fangtx_req.params.id);
    if (!Fangtx_result.affectedRows) {
      Fangtx_fail(Fangtx_res, 404, '未找到待删除的短剧', 404);
      return;
    }
    Fangtx_ok(Fangtx_res, { id: Number(Fangtx_req.params.id) }, '删除短剧成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_adminDeleteShortplay] 删除短剧失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '删除短剧失败', 500);
  }
}

module.exports = {
  Fangtx_listShortplays,
  Fangtx_pageShortplays,
  Fangtx_searchShortplays,
  Fangtx_getShortplay,
  Fangtx_adminListShortplays: async function (Fangtx_req, Fangtx_res) {
    try {
      const Fangtx_options = Object.assign({}, Fangtx_req.query, { orderBy: 'id' });
      const Fangtx_result = await Fangtx_queryShortplays(Fangtx_options);
      console.log('[Fangtx_adminListShortplays] 按 id 排序，total=' + Fangtx_result.total);
      Fangtx_ok(Fangtx_res, Fangtx_result, '获取短剧列表成功');
    } catch (Fangtx_error) {
      console.error('[Fangtx_adminListShortplays] 分页查询失败：', Fangtx_error);
      Fangtx_fail(Fangtx_res, 500, '获取短剧列表失败', 500);
    }
  },
  Fangtx_adminCreateShortplay,
  Fangtx_adminUpdateShortplay,
  Fangtx_adminDeleteShortplay
};
