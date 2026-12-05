/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-05 | 大模型：Tencent Hunyuan Hy */
const { Fangtx_queryWithFallback } = require('../config/Fangtx_db');
const { Fangtx_shelf } = require('../config/Fangtx_seed');

/** 书架按登录账号隔离：未带账号的请求一律不返回/不写入任何书架数据 */
function Fangtx_normShelfUser(Fangtx_username) {
  return String(Fangtx_username || '').trim();
}

/** 内置种子书架只作为 DB 不可用时的降级，且默认归属 FTX */
function Fangtx_seedShelfFor(Fangtx_username) {
  if (!Fangtx_username) return [];
  return Fangtx_shelf.filter(function (Fangtx_item) {
    return String(Fangtx_item.Fangtx_username || 'FTX') === Fangtx_username;
  });
}

/** 加入书架时按书籍状态/分类决定栏目：出版归出版，其余沿用传入类型 */
function Fangtx_shelfTypeForBook(Fangtx_item) {
  const Fangtx_source = Fangtx_item || {};
  const Fangtx_explicitType = String(Fangtx_source.Fangtx_type || Fangtx_source.type || '');
  const Fangtx_status = String(Fangtx_source.badge || Fangtx_source.Fangtx_status || Fangtx_source.status || '');
  const Fangtx_category = String(Fangtx_source.category || Fangtx_source.Fangtx_category || '');
  if (Fangtx_status === '出版' || Fangtx_category === '出版') return '出版';
  return Fangtx_explicitType || '阅读';
}

async function Fangtx_findShelfItems(Fangtx_type, Fangtx_username) {
  const Fangtx_user = Fangtx_normShelfUser(Fangtx_username);
  if (!Fangtx_user) return [];
  return await Fangtx_queryWithFallback(
    'SELECT * FROM Fangtx_shelf_items WHERE Fangtx_username = ? AND (? IS NULL OR ? = "" OR Fangtx_type = ?) ORDER BY Fangtx_id ASC',
    [Fangtx_user, Fangtx_type || null, Fangtx_type || '', Fangtx_type || ''],
    function () {
      return Fangtx_seedShelfFor(Fangtx_user).filter(function (Fangtx_item) {
        return !Fangtx_type || Fangtx_type === '全部' || Fangtx_item.Fangtx_type === Fangtx_type;
      });
    }
  );
}

async function Fangtx_findShelfItemById(Fangtx_id, Fangtx_username) {
  const Fangtx_user = Fangtx_normShelfUser(Fangtx_username);
  if (!Fangtx_user) return null;
  const Fangtx_rows = await Fangtx_queryWithFallback(
    'SELECT * FROM Fangtx_shelf_items WHERE Fangtx_username = ? AND Fangtx_id = ?',
    [Fangtx_user, Fangtx_id],
    function () {
      return Fangtx_seedShelfFor(Fangtx_user).filter(function (Fangtx_item) {
        return String(Fangtx_item.Fangtx_id) === String(Fangtx_id);
      });
    }
  );
  return Fangtx_rows[0] || null;
}

/** 按书名（其次 book_id）找已有书架行，防止重复加入产生多条记录 */
async function Fangtx_findShelfByBook(Fangtx_book, Fangtx_username) {
  const Fangtx_source = Fangtx_book || {};
  const Fangtx_title = String(Fangtx_source.Fangtx_title || Fangtx_source.title || '').trim();
  const Fangtx_bookId = Number(Fangtx_source.Fangtx_id || Fangtx_source.bookId || 0);
  const Fangtx_type = String(Fangtx_source.Fangtx_type || Fangtx_source.type || '');
  /* 书籍 id 与短剧 id 会重复：匹配时必须先按栏目隔离，绝不能跨类型命中 */
  const Fangtx_rows = (await Fangtx_findShelfItems(null, Fangtx_username)).filter(function (Fangtx_row) {
    if (!Fangtx_type) return true;
    if (Fangtx_type === '漫剧') return String(Fangtx_row.Fangtx_type) === '漫剧';
    return String(Fangtx_row.Fangtx_type) !== '漫剧';
  });
  const Fangtx_byTitle = Fangtx_title ? Fangtx_rows.filter(function (Fangtx_row) {
    return String(Fangtx_row.Fangtx_title || '').trim() === Fangtx_title;
  }) : [];
  if (Fangtx_byTitle.length) return Fangtx_byTitle[0];
  return Fangtx_bookId ? Fangtx_rows.find(function (Fangtx_row) {
    return Number(Fangtx_row.Fangtx_book_id) === Fangtx_bookId;
  }) || null : null;
}

async function Fangtx_addShelfItem(Fangtx_item, Fangtx_username) {
  const Fangtx_user = Fangtx_normShelfUser(Fangtx_username);
  if (!Fangtx_user) return null;
  const Fangtx_source = Fangtx_item || {};
  /* 已在同一账号的书架里则直接返回原行，不再插入重复条目 */
  const Fangtx_existing = await Fangtx_findShelfByBook(Fangtx_source, Fangtx_user);
  if (Fangtx_existing) return Fangtx_existing;

  const Fangtx_title = String(Fangtx_source.Fangtx_title || Fangtx_source.title || '').trim();
  const Fangtx_bookId = Number(Fangtx_source.Fangtx_id || Fangtx_source.bookId || 0);
  const Fangtx_sqlText = 'INSERT INTO Fangtx_shelf_items (Fangtx_username, Fangtx_book_id, Fangtx_title, Fangtx_type, Fangtx_progress, Fangtx_status_badge, Fangtx_cover_color, Fangtx_cover_text) VALUES (?, ?, ?, ?, ?, ?, ?, ?)';
  const Fangtx_params = [
    Fangtx_user,
    Fangtx_bookId,
    Fangtx_title,
    Fangtx_shelfTypeForBook(Fangtx_source),
    String(Fangtx_source.Fangtx_progress || Fangtx_source.progress || '0章'),
    String(Fangtx_source.Fangtx_status_badge || Fangtx_source.badge || '更新'),
    String(Fangtx_source.Fangtx_cover_color || Fangtx_source.color || '#b52b25'),
    String(Fangtx_source.Fangtx_cover_text || Fangtx_source.coverText || Fangtx_title)
  ];
  const Fangtx_result = await Fangtx_queryWithFallback(Fangtx_sqlText, Fangtx_params, function () {
    const Fangtx_newId = Math.max.apply(null, Fangtx_shelf.map(function (Fangtx_row) { return Number(Fangtx_row.Fangtx_id) || 0; })) + 1;
    const Fangtx_itemNew = {
      Fangtx_id: Fangtx_newId,
      Fangtx_username: Fangtx_user,
      Fangtx_book_id: Fangtx_bookId,
      Fangtx_title: Fangtx_title,
      Fangtx_type: Fangtx_shelfTypeForBook(Fangtx_source),
      Fangtx_progress: String(Fangtx_source.Fangtx_progress || Fangtx_source.progress || '0章'),
      Fangtx_status_badge: String(Fangtx_source.Fangtx_status_badge || Fangtx_source.badge || '更新'),
      Fangtx_cover_color: String(Fangtx_source.Fangtx_cover_color || Fangtx_source.color || '#b52b25'),
      Fangtx_cover_text: String(Fangtx_source.Fangtx_cover_text || Fangtx_source.coverText || Fangtx_title),
      Fangtx_update_time: new Date().toISOString().slice(0, 19).replace('T', ' ')
    };
    Fangtx_shelf.push(Fangtx_itemNew);
    return { insertId: Fangtx_newId };
  });
  return await Fangtx_findShelfItemById(Fangtx_result.insertId, Fangtx_user);
}

async function Fangtx_updateShelfItem(Fangtx_id, Fangtx_item, Fangtx_username) {
  const Fangtx_user = Fangtx_normShelfUser(Fangtx_username);
  if (!Fangtx_user) return { affectedRows: 0 };
  const Fangtx_source = Fangtx_item || {};
  const Fangtx_sqlText = 'UPDATE Fangtx_shelf_items SET Fangtx_progress = ?, Fangtx_status_badge = ? WHERE Fangtx_username = ? AND Fangtx_id = ?';
  return await Fangtx_queryWithFallback(Fangtx_sqlText, [
    Fangtx_source.progress, Fangtx_source.badge, Fangtx_user, Fangtx_id
  ], function () {
    const Fangtx_target = Fangtx_seedShelfFor(Fangtx_user).find(function (Fangtx_row) {
      return String(Fangtx_row.Fangtx_id) === String(Fangtx_id);
    });
    if (!Fangtx_target) return { affectedRows: 0 };
    Fangtx_target.Fangtx_progress = Fangtx_source.progress;
    Fangtx_target.Fangtx_status_badge = Fangtx_source.badge;
    return { affectedRows: 1 };
  });
}

async function Fangtx_removeShelfItem(Fangtx_id, Fangtx_username) {
  const Fangtx_user = Fangtx_normShelfUser(Fangtx_username);
  if (!Fangtx_user) return { affectedRows: 0 };
  return await Fangtx_queryWithFallback(
    'DELETE FROM Fangtx_shelf_items WHERE Fangtx_username = ? AND Fangtx_id = ?',
    [Fangtx_user, Fangtx_id],
    function () {
      const Fangtx_index = Fangtx_shelf.findIndex(function (Fangtx_row) {
        return String(Fangtx_row.Fangtx_id) === String(Fangtx_id)
          && String(Fangtx_row.Fangtx_username || 'FTX') === Fangtx_user;
      });
      if (Fangtx_index < 0) return { affectedRows: 0 };
      Fangtx_shelf.splice(Fangtx_index, 1);
      return { affectedRows: 1 };
    }
  );
}

/** 按书名（其次 book_id）删除该账号书架里该书的全部行，彻底清理重复 */
async function Fangtx_removeShelfByBook(Fangtx_book, Fangtx_username) {
  const Fangtx_user = Fangtx_normShelfUser(Fangtx_username);
  if (!Fangtx_user) return { affectedRows: 0 };
  const Fangtx_source = Fangtx_book || {};
  const Fangtx_title = String(Fangtx_source.Fangtx_title || Fangtx_source.title || '').trim();
  const Fangtx_bookId = Number(Fangtx_source.Fangtx_id || Fangtx_source.bookId || 0);
  const Fangtx_type = String(Fangtx_source.Fangtx_type || Fangtx_source.type || '');
  /* 移出同样按栏目隔离，避免按 book_id 误删同 id 的书籍/短剧 */
  const Fangtx_rows = (await Fangtx_findShelfItems(null, Fangtx_user)).filter(function (Fangtx_row) {
    if (!Fangtx_type) return true;
    if (Fangtx_type === '漫剧') return String(Fangtx_row.Fangtx_type) === '漫剧';
    return String(Fangtx_row.Fangtx_type) !== '漫剧';
  });
  const Fangtx_matches = Fangtx_rows.filter(function (Fangtx_row) {
    return (Fangtx_title && String(Fangtx_row.Fangtx_title || '').trim() === Fangtx_title)
      || (Fangtx_bookId && Number(Fangtx_row.Fangtx_book_id) === Fangtx_bookId);
  });
  let Fangtx_removed = 0;
  for (const Fangtx_row of Fangtx_matches) {
    const Fangtx_result = await Fangtx_removeShelfItem(Fangtx_row.Fangtx_id, Fangtx_user);
    Fangtx_removed += Number(Fangtx_result && Fangtx_result.affectedRows) || 0;
  }
  return { affectedRows: Fangtx_removed };
}

module.exports = {
  Fangtx_findShelfItems,
  Fangtx_findShelfItemById,
  Fangtx_findShelfByBook,
  Fangtx_addShelfItem,
  Fangtx_updateShelfItem,
  Fangtx_removeShelfItem,
  Fangtx_removeShelfByBook
};
