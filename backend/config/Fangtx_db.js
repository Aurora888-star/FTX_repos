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

/** 从已占用 id 列表里找第一个空缺：1、2、3…依次检查，没有空缺则返回最大 id + 1 */
function Fangtx_pickAvailableId(Fangtx_rows) {
  const Fangtx_usedIds = new Set();
  (Fangtx_rows || []).forEach(function (Fangtx_row) {
    const Fangtx_id = Number(Fangtx_row && Fangtx_row.Fangtx_id);
    if (Number.isInteger(Fangtx_id) && Fangtx_id > 0) Fangtx_usedIds.add(Fangtx_id);
  });
  let Fangtx_candidate = 1;
  while (Fangtx_usedIds.has(Fangtx_candidate)) Fangtx_candidate += 1;
  return Fangtx_candidate;
}

/**
 * 新增记录时分配最小空缺 id 并立即写入。
 * 数据库可用：只查 MySQL + 写 MySQL；若并发抢到同一 id 则重试，绝不静默写内存。
 * 数据库不可用：才按种子数据分配 id 并交给调用方写入内存降级库。
 */
async function Fangtx_insertWithAvailableId(Fangtx_tableName, Fangtx_sqlText, Fangtx_valuesWithoutId, Fangtx_fallbackRows, Fangtx_makeFallbackRow) {
  if (!Fangtx_dbReady) {
    const Fangtx_fallbackId = Fangtx_pickAvailableId(Fangtx_fallbackRows);
    Fangtx_fallbackRows.push(Fangtx_makeFallbackRow(Fangtx_fallbackId));
    return { affectedRows: 1, insertId: Fangtx_fallbackId };
  }
  let Fangtx_lastError = null;
  for (let Fangtx_attempt = 0; Fangtx_attempt < 5; Fangtx_attempt += 1) {
    const Fangtx_rows = await Fangtx_query('SELECT Fangtx_id FROM ' + Fangtx_tableName);
    const Fangtx_newId = Fangtx_pickAvailableId(Fangtx_rows);
    try {
      const Fangtx_result = await Fangtx_query(Fangtx_sqlText, [Fangtx_newId].concat(Fangtx_valuesWithoutId));
      return Object.assign({}, Fangtx_result, { insertId: Fangtx_newId });
    } catch (Fangtx_error) {
      Fangtx_lastError = Fangtx_error;
      /* 并发下两个请求可能同时算出同一个空缺 id，冲突后重新查询再试 */
      if (Fangtx_error && Fangtx_error.code === 'ER_DUP_ENTRY') continue;
      throw Fangtx_error;
    }
  }
  throw Fangtx_lastError || new Error('分配 id 失败');
}

module.exports = {
  Fangtx_pool,
  Fangtx_query,
  Fangtx_queryWithFallback,
  Fangtx_checkDatabase,
  Fangtx_isDbReady,
  Fangtx_pickAvailableId,
  Fangtx_insertWithAvailableId
};
