/* 姓名：FTX | 学号：24001010733 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy */
const { Fangtx_query } = require('../config/Fangtx_db');

async function Fangtx_findShelfItems(Fangtx_type) {
  let Fangtx_sqlText = 'SELECT * FROM Fangtx_shelf_items';
  const Fangtx_params = [];
  if (Fangtx_type && Fangtx_type !== '全部') {
    Fangtx_sqlText += ' WHERE Fangtx_type = ?';
    Fangtx_params.push(Fangtx_type);
  }
  Fangtx_sqlText += ' ORDER BY Fangtx_id ASC';
  return await Fangtx_query(Fangtx_sqlText, Fangtx_params);
}

async function Fangtx_findShelfItemById(Fangtx_id) {
  const Fangtx_rows = await Fangtx_query('SELECT * FROM Fangtx_shelf_items WHERE Fangtx_id = ?', [Fangtx_id]);
  return Fangtx_rows[0] || null;
}

async function Fangtx_addShelfItem(Fangtx_item) {
  const Fangtx_sqlText = 'INSERT INTO Fangtx_shelf_items (Fangtx_book_id, Fangtx_title, Fangtx_type, Fangtx_progress, Fangtx_status_badge, Fangtx_cover_color, Fangtx_cover_text) VALUES (?, ?, ?, ?, ?, ?, ?)';
  const Fangtx_params = [
    Fangtx_item.bookId || 0,
    Fangtx_item.title,
    Fangtx_item.type || '阅读',
    Fangtx_item.progress || '0章',
    Fangtx_item.badge || '更新',
    Fangtx_item.color || '#b52b25',
    Fangtx_item.coverText || Fangtx_item.title
  ];
  const Fangtx_result = await Fangtx_query(Fangtx_sqlText, Fangtx_params);
  return Fangtx_findShelfItemById(Fangtx_result.insertId);
}

async function Fangtx_removeShelfItem(Fangtx_id) {
  return await Fangtx_query('DELETE FROM Fangtx_shelf_items WHERE Fangtx_id = ?', [Fangtx_id]);
}

module.exports = {
  Fangtx_findShelfItems,
  Fangtx_findShelfItemById,
  Fangtx_addShelfItem,
  Fangtx_removeShelfItem
};
