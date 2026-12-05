/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */
const { Fangtx_queryWithFallback } = require('../config/Fangtx_db');
const { Fangtx_shelf } = require('../config/Fangtx_seed');

/** 加入书架时按书籍状态/分类决定栏目：出版归出版，其余沿用传入类型 */
function Fangtx_shelfTypeForBook(Fangtx_item) {
  const Fangtx_source = Fangtx_item || {};
  const Fangtx_explicitType = String(Fangtx_source.type || '');
  const Fangtx_status = String(Fangtx_source.badge || Fangtx_source.Fangtx_status || Fangtx_source.status || '');
  const Fangtx_category = String(Fangtx_source.category || Fangtx_source.Fangtx_category || '');
  if (Fangtx_status === '出版' || Fangtx_category === '出版') return '出版';
  return Fangtx_explicitType || '阅读';
}

async function Fangtx_findShelfItems(Fangtx_type) {
  return await Fangtx_queryWithFallback(
    'SELECT * FROM Fangtx_shelf_items WHERE (? IS NULL OR ? = "" OR Fangtx_type = ?) ORDER BY Fangtx_id ASC',
    [Fangtx_type || null, Fangtx_type || '', Fangtx_type || ''],
    function () {
      return Fangtx_shelf.filter(function (item) { return !Fangtx_type || Fangtx_type === '全部' || item.Fangtx_type === Fangtx_type; });
    }
  );
}

async function Fangtx_findShelfItemById(Fangtx_id) {
  const Fangtx_rows = await Fangtx_queryWithFallback(
    'SELECT * FROM Fangtx_shelf_items WHERE Fangtx_id = ?',
    [Fangtx_id],
    function () { return Fangtx_shelf.filter(function (item) { return String(item.Fangtx_id) === String(Fangtx_id); }); }
  );
  return Fangtx_rows[0] || null;
}

async function Fangtx_addShelfItem(Fangtx_item) {
  const Fangtx_sqlText = 'INSERT INTO Fangtx_shelf_items (Fangtx_book_id, Fangtx_title, Fangtx_type, Fangtx_progress, Fangtx_status_badge, Fangtx_cover_color, Fangtx_cover_text) VALUES (?, ?, ?, ?, ?, ?, ?)';
  const Fangtx_params = [
    Fangtx_item.bookId || 0,
    Fangtx_item.title,
    Fangtx_shelfTypeForBook(Fangtx_item),
    Fangtx_item.progress || '0章',
    Fangtx_item.badge || '更新',
    Fangtx_item.color || '#b52b25',
    Fangtx_item.coverText || Fangtx_item.title
  ];
  const Fangtx_result = await Fangtx_queryWithFallback(Fangtx_sqlText, Fangtx_params, function () {
    const Fangtx_newId = Math.max.apply(null, Fangtx_shelf.map(function (item) { return item.Fangtx_id; })) + 1;
    const Fangtx_itemNew = {
      Fangtx_id: Fangtx_newId,
      Fangtx_book_id: Fangtx_item.bookId || 0,
      Fangtx_title: Fangtx_item.title,
      Fangtx_type: Fangtx_shelfTypeForBook(Fangtx_item),
      Fangtx_progress: Fangtx_item.progress || '0章',
      Fangtx_status_badge: Fangtx_item.badge || '更新',
      Fangtx_cover_color: Fangtx_item.color || '#b52b25',
      Fangtx_cover_text: Fangtx_item.coverText || Fangtx_item.title,
      Fangtx_update_time: new Date().toISOString().slice(0, 19).replace('T', ' ')
    };
    Fangtx_shelf.push(Fangtx_itemNew);
    return { insertId: Fangtx_newId };
  });
  return await Fangtx_findShelfItemById(Fangtx_result.insertId);
}

async function Fangtx_updateShelfItem(Fangtx_id, Fangtx_item) {
  const Fangtx_sqlText = 'UPDATE Fangtx_shelf_items SET Fangtx_progress = ?, Fangtx_status_badge = ? WHERE Fangtx_id = ?';
  return await Fangtx_queryWithFallback(Fangtx_sqlText, [Fangtx_item.progress, Fangtx_item.badge, Fangtx_id], function () {
    const Fangtx_target = Fangtx_shelf.find(function (item) { return String(item.Fangtx_id) === String(Fangtx_id); });
    if (!Fangtx_target) return { affectedRows: 0 };
    Fangtx_target.Fangtx_progress = Fangtx_item.progress;
    Fangtx_target.Fangtx_status_badge = Fangtx_item.badge;
    return { affectedRows: 1 };
  });
}

async function Fangtx_removeShelfItem(Fangtx_id) {
  return await Fangtx_queryWithFallback('DELETE FROM Fangtx_shelf_items WHERE Fangtx_id = ?', [Fangtx_id], function () {
    const Fangtx_index = Fangtx_shelf.findIndex(function (item) { return String(item.Fangtx_id) === String(Fangtx_id); });
    if (Fangtx_index < 0) return { affectedRows: 0 };
    Fangtx_shelf.splice(Fangtx_index, 1);
    return { affectedRows: 1 };
  });
}

module.exports = {
  Fangtx_findShelfItems,
  Fangtx_findShelfItemById,
  Fangtx_addShelfItem,
  Fangtx_updateShelfItem,
  Fangtx_removeShelfItem
};
