/* 姓名：FTX | 学号：24001010733 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy */
const { Fangtx_query } = require('../config/Fangtx_db');

async function Fangtx_findUserById(Fangtx_id) {
  const Fangtx_rows = await Fangtx_query('SELECT * FROM Fangtx_users WHERE Fangtx_id = ?', [Fangtx_id]);
  return Fangtx_rows[0] || null;
}

module.exports = { Fangtx_findUserById };
