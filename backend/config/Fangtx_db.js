/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */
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

let Fangtx_dbReady = false;

/** 启动时探测一次；未配置 .env 或数据库不可用时自动使用内存种子数据 */
async function Fangtx_checkDatabase() {
  try {
    await Fangtx_pool.execute('SELECT 1');
    Fangtx_dbReady = true;
    console.log('[Fangtx_db] MySQL 连接成功，使用真实数据库');
  } catch (Fangtx_error) {
    Fangtx_dbReady = false;
    console.warn('[Fangtx_db] MySQL 不可用，已切换为内置种子数据（配置 backend/.env 后重启即可启用真实数据库）：' + Fangtx_error.message);
  }
  return Fangtx_dbReady;
}

async function Fangtx_query(Fangtx_sqlText, Fangtx_params = []) {
  const Fangtx_result = await Fangtx_pool.execute(Fangtx_sqlText, Fangtx_params);
  return Fangtx_result[0];
}

/**
 * 带降级的数据查询：真实数据库优先，异常时回落到内存数据集。
 * Fangtx_fallback 为无参函数，返回与 SQL 查询结果等价的数据。
 */
async function Fangtx_queryWithFallback(Fangtx_sqlText, Fangtx_params, Fangtx_fallback) {
  if (!Fangtx_dbReady) return Fangtx_fallback();
  try {
    return await Fangtx_query(Fangtx_sqlText, Fangtx_params || []);
  } catch (Fangtx_error) {
    console.error('[Fangtx_db] SQL 执行失败，本次降级到种子数据：', Fangtx_error.message);
    return Fangtx_fallback();
  }
}

function Fangtx_isDbReady() {
  return Fangtx_dbReady;
}

module.exports = { Fangtx_pool, Fangtx_query, Fangtx_queryWithFallback, Fangtx_checkDatabase, Fangtx_isDbReady };
