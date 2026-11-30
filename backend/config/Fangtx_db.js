/* 姓名：FTX | 学号：24001010733 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy */
const Fangtx_mysql = require('mysql2/promise');
const Fangtx_path = require('path');

require('dotenv').config({ path: Fangtx_path.join(__dirname, '..', '.env') });

const Fangtx_pool = Fangtx_mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  charset: 'utf8mb4'
});

async function Fangtx_query(Fangtx_sqlText, Fangtx_params = []) {
  const Fangtx_result = await Fangtx_pool.execute(Fangtx_sqlText, Fangtx_params);
  return Fangtx_result[0];
}

module.exports = { Fangtx_pool, Fangtx_query };
