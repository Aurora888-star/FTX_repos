/* 姓名：FTX | 学号：24001010733 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy */
const { Fangtx_query } = require('../config/Fangtx_db');

async function Fangtx_findBooks(Fangtx_category) {
  let Fangtx_sqlText = 'SELECT * FROM Fangtx_books';
  const Fangtx_params = [];
  if (Fangtx_category && Fangtx_category !== '全部') {
    Fangtx_sqlText += ' WHERE Fangtx_category = ?';
    Fangtx_params.push(Fangtx_category);
  }
  Fangtx_sqlText += ' ORDER BY Fangtx_heat DESC';
  return await Fangtx_query(Fangtx_sqlText, Fangtx_params);
}

async function Fangtx_findBookById(Fangtx_id) {
  const Fangtx_rows = await Fangtx_query('SELECT * FROM Fangtx_books WHERE Fangtx_id = ?', [Fangtx_id]);
  return Fangtx_rows[0] || null;
}

module.exports = { Fangtx_findBooks, Fangtx_findBookById };
