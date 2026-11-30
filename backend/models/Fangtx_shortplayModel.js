/* 姓名：FTX | 学号：24001010733 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy */
const { Fangtx_query } = require('../config/Fangtx_db');

async function Fangtx_findShortplays(Fangtx_tag) {
  let Fangtx_sqlText = 'SELECT * FROM Fangtx_shortplays';
  const Fangtx_params = [];
  if (Fangtx_tag && Fangtx_tag !== '全部') {
    Fangtx_sqlText += ' WHERE Fangtx_tag = ?';
    Fangtx_params.push(Fangtx_tag);
  }
  Fangtx_sqlText += ' ORDER BY Fangtx_heat DESC';
  return await Fangtx_query(Fangtx_sqlText, Fangtx_params);
}

async function Fangtx_findShortplayById(Fangtx_id) {
  const Fangtx_rows = await Fangtx_query('SELECT * FROM Fangtx_shortplays WHERE Fangtx_id = ?', [Fangtx_id]);
  return Fangtx_rows[0] || null;
}

module.exports = { Fangtx_findShortplays, Fangtx_findShortplayById };
