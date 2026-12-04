/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */
const {
  Fangtx_findShelfItems,
  Fangtx_findShelfItemById,
  Fangtx_addShelfItem,
  Fangtx_updateShelfItem: Fangtx_modifyShelfItem,
  Fangtx_removeShelfItem
} = require('../models/Fangtx_shelfModel');
const { Fangtx_ok, Fangtx_fail } = require('../utils/Fangtx_response');

async function Fangtx_listShelf(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_items = await Fangtx_findShelfItems(Fangtx_req.query.type);
    console.log('[Fangtx_listShelf] 返回书架条目数量：' + Fangtx_items.length);
    Fangtx_ok(Fangtx_res, { shelf: Fangtx_items }, '获取书架数据成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_listShelf] 获取书架数据失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '获取书架数据失败', 500);
  }
}

async function Fangtx_getShelfItem(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_item = await Fangtx_findShelfItemById(Fangtx_req.params.id);
    if (!Fangtx_item) {
      Fangtx_fail(Fangtx_res, 404, '未找到该书架条目', 404);
      return;
    }
    Fangtx_ok(Fangtx_res, { item: Fangtx_item }, '获取书架条目成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_getShelfItem] 获取书架条目失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '获取书架条目失败', 500);
  }
}

async function Fangtx_createShelfItem(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_item = await Fangtx_addShelfItem(Fangtx_req.body || {});
    console.log('[Fangtx_createShelfItem] 新增书架条目：' + Fangtx_item.Fangtx_title);
    Fangtx_ok(Fangtx_res, { item: Fangtx_item }, '加入书架成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_createShelfItem] 加入书架失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '加入书架失败', 500);
  }
}

async function Fangtx_updateShelfItem(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_result = await Fangtx_modifyShelfItem(Fangtx_req.params.id, Fangtx_req.body || {});
    if (!Fangtx_result.affectedRows) {
      Fangtx_fail(Fangtx_res, 404, '未找到该书架条目', 404);
      return;
    }
    Fangtx_ok(Fangtx_res, { id: Number(Fangtx_req.params.id) }, '更新阅读进度成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_updateShelfItem] 更新书架失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '更新阅读进度失败', 500);
  }
}

async function Fangtx_deleteShelfItem(Fangtx_req, Fangtx_res) {
  try {
    await Fangtx_removeShelfItem(Fangtx_req.params.id);
    console.log('[Fangtx_deleteShelfItem] 移除书架条目：' + Fangtx_req.params.id);
    Fangtx_ok(Fangtx_res, null, '移出书架成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_deleteShelfItem] 移出书架失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '移出书架失败', 500);
  }
}

module.exports = {
  Fangtx_listShelf,
  Fangtx_getShelfItem,
  Fangtx_createShelfItem,
  Fangtx_updateShelfItem,
  Fangtx_deleteShelfItem
};
