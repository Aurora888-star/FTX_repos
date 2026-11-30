/* 姓名：FTX | 学号：24001010733 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy */
const {
  Fangtx_findShelfItems,
  Fangtx_findShelfItemById,
  Fangtx_addShelfItem,
  Fangtx_removeShelfItem
} = require('../models/Fangtx_shelfModel');

async function Fangtx_listShelf(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_items = await Fangtx_findShelfItems(Fangtx_req.query.type);
    console.log('[Fangtx_listShelf] 返回书架条目数量：' + Fangtx_items.length);
    Fangtx_res.json({ code: 0, msg: '获取书架数据成功', data: { shelf: Fangtx_items } });
  } catch (Fangtx_error) {
    console.error('[Fangtx_listShelf] 获取书架数据失败：', Fangtx_error);
    Fangtx_res.status(500).json({ code: 500, msg: '获取书架数据失败', data: null });
  }
}

async function Fangtx_getShelfItem(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_item = await Fangtx_findShelfItemById(Fangtx_req.params.id);
    if (!Fangtx_item) {
      Fangtx_res.status(404).json({ code: 404, msg: '未找到该书架条目', data: null });
      return;
    }
    Fangtx_res.json({ code: 0, msg: '获取书架条目成功', data: { item: Fangtx_item } });
  } catch (Fangtx_error) {
    console.error('[Fangtx_getShelfItem] 获取书架条目失败：', Fangtx_error);
    Fangtx_res.status(500).json({ code: 500, msg: '获取书架条目失败', data: null });
  }
}

async function Fangtx_createShelfItem(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_item = await Fangtx_addShelfItem(Fangtx_req.body);
    console.log('[Fangtx_createShelfItem] 新增书架条目：' + Fangtx_item.Fangtx_title);
    Fangtx_res.json({ code: 0, msg: '加入书架成功', data: { item: Fangtx_item } });
  } catch (Fangtx_error) {
    console.error('[Fangtx_createShelfItem] 加入书架失败：', Fangtx_error);
    Fangtx_res.status(500).json({ code: 500, msg: '加入书架失败', data: null });
  }
}

async function Fangtx_deleteShelfItem(Fangtx_req, Fangtx_res) {
  try {
    await Fangtx_removeShelfItem(Fangtx_req.params.id);
    console.log('[Fangtx_deleteShelfItem] 移除书架条目：' + Fangtx_req.params.id);
    Fangtx_res.json({ code: 0, msg: '移出书架成功', data: null });
  } catch (Fangtx_error) {
    console.error('[Fangtx_deleteShelfItem] 移出书架失败：', Fangtx_error);
    Fangtx_res.status(500).json({ code: 500, msg: '移出书架失败', data: null });
  }
}

module.exports = {
  Fangtx_listShelf,
  Fangtx_getShelfItem,
  Fangtx_createShelfItem,
  Fangtx_deleteShelfItem
};
