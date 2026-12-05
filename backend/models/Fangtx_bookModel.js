/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */
const { Fangtx_query, Fangtx_queryWithFallback, Fangtx_insertWithAvailableId } = require('../config/Fangtx_db');
const { Fangtx_books } = require('../config/Fangtx_seed');
const { Fangtx_getPage, Fangtx_paginate } = require('../utils/Fangtx_pagination');

async function Fangtx_findBooks(Fangtx_category) {
  return await Fangtx_queryWithFallback(
    'SELECT * FROM Fangtx_books WHERE (? IS NULL OR ? = "" OR Fangtx_category = ?) ORDER BY Fangtx_heat DESC',
    [Fangtx_category || null, Fangtx_category || '', Fangtx_category || ''],
    function () {
      return Fangtx_books.filter(function (Fangtx_book) {
        return !Fangtx_category || Fangtx_category === '全部' || Fangtx_book.Fangtx_category === Fangtx_category;
      }).sort(function (a, b) { return b.Fangtx_heat - a.Fangtx_heat; });
    }
  );
}

async function Fangtx_findBookById(Fangtx_id) {
  const Fangtx_rows = await Fangtx_queryWithFallback(
    'SELECT * FROM Fangtx_books WHERE Fangtx_id = ?',
    [Fangtx_id],
    function () { return Fangtx_books.filter(function (item) { return String(item.Fangtx_id) === String(Fangtx_id); }); }
  );
  return Fangtx_rows[0] || null;
}

/** 列表/搜索统一查询：分类、关键词、连载状态筛选 + 分页 */
async function Fangtx_queryBooks(Fangtx_options) {
  const Fangtx_opts = Fangtx_options || {};
  const Fangtx_pageInfo = Fangtx_getPage(Fangtx_opts);
  const Fangtx_keyword = String(Fangtx_opts.keyword || '').trim();
  /* 前端“全部/全部书籍”是“不筛选”的意思，不能当成真实分类去查库 */
  const Fangtx_categoryParam = String(Fangtx_opts.category || '').trim();
  const Fangtx_category = (Fangtx_categoryParam === '全部' || Fangtx_categoryParam === '全部书籍') ? '' : Fangtx_categoryParam;
  const Fangtx_status = String(Fangtx_opts.status || '').trim();
  /* 后台管理按 id 排序；前台榜单仍按热度 */
  const Fangtx_byId = String(Fangtx_opts.orderBy || '') === 'id';
  const Fangtx_orderSql = Fangtx_byId ? 'Fangtx_id ASC' : 'Fangtx_heat DESC';

  let Fangtx_where = ' WHERE (? = "" OR Fangtx_title LIKE CONCAT("%", ?, "%") OR Fangtx_author LIKE CONCAT("%", ?, "%") OR Fangtx_description LIKE CONCAT("%", ?, "%") OR Fangtx_category LIKE CONCAT("%", ?, "%") OR Fangtx_tags LIKE CONCAT("%", ?, "%"))'
    + ' AND (? = "" OR Fangtx_category = ?) AND (? = "" OR Fangtx_status = ?)';
  const Fangtx_params = [Fangtx_keyword, Fangtx_keyword, Fangtx_keyword, Fangtx_keyword, Fangtx_keyword, Fangtx_keyword, Fangtx_category, Fangtx_category, Fangtx_status, Fangtx_status];

  const Fangtx_rows = await Fangtx_queryWithFallback(
    'SELECT * FROM Fangtx_books' + Fangtx_where + ' ORDER BY ' + Fangtx_orderSql,
    Fangtx_params,
    function () {
      return Fangtx_books.filter(function (item) {
        const Fangtx_textMatch = !Fangtx_keyword || [item.Fangtx_title, item.Fangtx_author, item.Fangtx_description, item.Fangtx_category, item.Fangtx_tags].join(' ').indexOf(Fangtx_keyword) >= 0;
        const Fangtx_categoryMatch = !Fangtx_category || item.Fangtx_category === Fangtx_category;
        const Fangtx_statusMatch = !Fangtx_status || item.Fangtx_status === Fangtx_status;
        return Fangtx_textMatch && Fangtx_categoryMatch && Fangtx_statusMatch;
      }).sort(function (a, b) {
        return Fangtx_byId ? (Number(a.Fangtx_id) - Number(b.Fangtx_id)) : (b.Fangtx_heat - a.Fangtx_heat);
      });
    }
  );
  return Fangtx_paginate(Fangtx_rows, Fangtx_pageInfo.page, Fangtx_pageInfo.size);
}

async function Fangtx_createBook(Fangtx_data) {
  /* 新增前先查真实库：从 1 开始找第一个空缺 id，没有空缺才顺延到最大 id + 1 */
  const Fangtx_sqlText = 'INSERT INTO Fangtx_books (Fangtx_id, Fangtx_title, Fangtx_author, Fangtx_category, Fangtx_cover_color, Fangtx_cover_text, Fangtx_cover_image, Fangtx_chapter_count, Fangtx_status, Fangtx_heat, Fangtx_tags, Fangtx_description) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)';
  const Fangtx_values = [Fangtx_data.Fangtx_title, Fangtx_data.Fangtx_author, Fangtx_data.Fangtx_category, Fangtx_data.Fangtx_cover_color, Fangtx_data.Fangtx_cover_text, Fangtx_data.Fangtx_cover_image || '', Fangtx_data.Fangtx_chapter_count, Fangtx_data.Fangtx_status, Fangtx_data.Fangtx_heat, Fangtx_data.Fangtx_tags, Fangtx_data.Fangtx_description];
  return await Fangtx_insertWithAvailableId('Fangtx_books', Fangtx_sqlText, Fangtx_values, Fangtx_books, function (Fangtx_newId) {
    return Object.assign({}, Fangtx_data, { Fangtx_id: Fangtx_newId, Fangtx_create_time: new Date().toISOString().slice(0, 19).replace('T', ' ') });
  });
}

async function Fangtx_updateBook(Fangtx_id, Fangtx_data) {
  const Fangtx_sqlText = 'UPDATE Fangtx_books SET Fangtx_title=?, Fangtx_author=?, Fangtx_category=?, Fangtx_cover_color=?, Fangtx_cover_text=?, Fangtx_cover_image=?, Fangtx_chapter_count=?, Fangtx_status=?, Fangtx_heat=?, Fangtx_tags=?, Fangtx_description=? WHERE Fangtx_id=?';
  const Fangtx_params = [Fangtx_data.Fangtx_title, Fangtx_data.Fangtx_author, Fangtx_data.Fangtx_category, Fangtx_data.Fangtx_cover_color, Fangtx_data.Fangtx_cover_text, Fangtx_data.Fangtx_cover_image || '', Fangtx_data.Fangtx_chapter_count, Fangtx_data.Fangtx_status, Fangtx_data.Fangtx_heat, Fangtx_data.Fangtx_tags, Fangtx_data.Fangtx_description, Fangtx_id];
  return await Fangtx_queryWithFallback(Fangtx_sqlText, Fangtx_params, function () {
    const Fangtx_index = Fangtx_books.findIndex(function (item) { return String(item.Fangtx_id) === String(Fangtx_id); });
    if (Fangtx_index < 0) return { affectedRows: 0 };
    Object.assign(Fangtx_books[Fangtx_index], Fangtx_data);
    return { affectedRows: 1 };
  });
}

async function Fangtx_deleteBook(Fangtx_id) {
  return await Fangtx_queryWithFallback('DELETE FROM Fangtx_books WHERE Fangtx_id = ?', [Fangtx_id], function () {
    const Fangtx_index = Fangtx_books.findIndex(function (item) { return String(item.Fangtx_id) === String(Fangtx_id); });
    if (Fangtx_index < 0) return { affectedRows: 0 };
    Fangtx_books.splice(Fangtx_index, 1);
    return { affectedRows: 1 };
  });
}

async function Fangtx_categoryStats() {
  return await Fangtx_queryWithFallback(
    'SELECT Fangtx_category AS category, COUNT(*) AS count FROM Fangtx_books GROUP BY Fangtx_category ORDER BY count DESC',
    [],
    function () {
      const Fangtx_map = {};
      for (const Fangtx_book of Fangtx_books) {
        Fangtx_map[Fangtx_book.Fangtx_category] = (Fangtx_map[Fangtx_book.Fangtx_category] || 0) + 1;
      }
      return Object.keys(Fangtx_map).map(function (Fangtx_key) { return { category: Fangtx_key, count: Fangtx_map[Fangtx_key] }; })
        .sort(function (a, b) { return b.count - a.count; });
    }
  );
}

module.exports = {
  Fangtx_findBooks,
  Fangtx_findBookById,
  Fangtx_queryBooks,
  Fangtx_createBook,
  Fangtx_updateBook,
  Fangtx_deleteBook,
  Fangtx_categoryStats
};
