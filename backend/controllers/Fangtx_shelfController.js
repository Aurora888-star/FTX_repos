/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-05 | 大模型：Tencent Hunyuan Hy */
const {
  Fangtx_findShelfItems,
  Fangtx_findShelfItemById,
  Fangtx_addShelfItem,
  Fangtx_updateShelfItem: Fangtx_modifyShelfItem,
  Fangtx_removeShelfItem,
  Fangtx_removeShelfByBook
} = require('../models/Fangtx_shelfModel');
const { Fangtx_ok, Fangtx_fail, Fangtx_unauthorized } = require('../utils/Fangtx_response');

/** 书架严格按登录账号隔离，账号来自已验证的 token，不接受请求体伪造 */
function Fangtx_shelfUser(Fangtx_req) {
  return Fangtx_req.Fangtx_user && Fangtx_req.Fangtx_user.username;
}

async function Fangtx_listShelf(Fangtx_req, Fangtx_res) {
  const Fangtx_username = Fangtx_shelfUser(Fangtx_req);
  if (!Fangtx_username) return Fangtx_unauthorized(Fangtx_res);
  try {
    const Fangtx_items = await Fangtx_findShelfItems(Fangtx_req.query.type, Fangtx_username);
    console.log('[Fangtx_listShelf] ' + Fangtx_username + ' 的书架条目数量：' + Fangtx_items.length);
    Fangtx_ok(Fangtx_res, { shelf: Fangtx_items }, '获取书架数据成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_listShelf] 获取书架数据失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '获取书架数据失败', 500);
  }
}

async function Fangtx_getShelfItem(Fangtx_req, Fangtx_res) {
  const Fangtx_username = Fangtx_shelfUser(Fangtx_req);
  if (!Fangtx_username) return Fangtx_unauthorized(Fangtx_res);
  try {
    const Fangtx_item = await Fangtx_findShelfItemById(Fangtx_req.params.id, Fangtx_username);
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
  const Fangtx_username = Fangtx_shelfUser(Fangtx_req);
  if (!Fangtx_username) return Fangtx_unauthorized(Fangtx_res);
  try {
    const Fangtx_item = await Fangtx_addShelfItem(Fangtx_req.body || {}, Fangtx_username);
    if (!Fangtx_item) {
      Fangtx_fail(Fangtx_res, 500, '加入书架失败：未识别当前账号', 500);
      return;
    }
    console.log('[Fangtx_createShelfItem] ' + Fangtx_username + ' 新增书架条目：' + Fangtx_item.Fangtx_title);
    Fangtx_ok(Fangtx_res, { item: Fangtx_item }, '加入书架成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_createShelfItem] 加入书架失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '加入书架失败', 500);
  }
}

async function Fangtx_updateShelfItem(Fangtx_req, Fangtx_res) {
  const Fangtx_username = Fangtx_shelfUser(Fangtx_req);
  if (!Fangtx_username) return Fangtx_unauthorized(Fangtx_res);
  try {
    const Fangtx_result = await Fangtx_modifyShelfItem(Fangtx_req.params.id, Fangtx_req.body || {}, Fangtx_username);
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
  const Fangtx_username = Fangtx_shelfUser(Fangtx_req);
  if (!Fangtx_username) return Fangtx_unauthorized(Fangtx_res);
  try {
    await Fangtx_removeShelfItem(Fangtx_req.params.id, Fangtx_username);
    console.log('[Fangtx_deleteShelfItem] ' + Fangtx_username + ' 移除书架条目：' + Fangtx_req.params.id);
    Fangtx_ok(Fangtx_res, null, '移出书架成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_deleteShelfItem] 移出书架失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '移出书架失败', 500);
  }
}

/** 按书籍身份移出：只删当前账号在真实书架里的全部行，避免本地 id 与数据库 id 错位 */
async function Fangtx_deleteShelfByBook(Fangtx_req, Fangtx_res) {
  const Fangtx_username = Fangtx_shelfUser(Fangtx_req);
  if (!Fangtx_username) return Fangtx_unauthorized(Fangtx_res);
  try {
    const Fangtx_result = await Fangtx_removeShelfByBook(Fangtx_req.body || {}, Fangtx_username);
    console.log('[Fangtx_deleteShelfByBook] ' + Fangtx_username + ' 移出书架条目数：' + Fangtx_result.affectedRows);
    Fangtx_ok(Fangtx_res, { removed: Fangtx_result.affectedRows }, '移出书架成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_deleteShelfByBook] 移出书架失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '移出书架失败', 500);
  }
}

module.exports = {
  Fangtx_listShelf,
  Fangtx_getShelfItem,
  Fangtx_createShelfItem,
  Fangtx_updateShelfItem,
  Fangtx_deleteShelfItem,
  Fangtx_deleteShelfByBook
};
