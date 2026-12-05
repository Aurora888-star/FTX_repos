/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */
const {
  Fangtx_findBooks,
  Fangtx_findBookById,
  Fangtx_queryBooks,
  Fangtx_createBook,
  Fangtx_updateBook,
  Fangtx_deleteBook
} = require('../models/Fangtx_bookModel');
const { Fangtx_ok, Fangtx_fail } = require('../utils/Fangtx_response');

/** 书籍状态：完结 / 更新 / 出版 */
const Fangtx_bookStatuses = ['完结', '更新', '出版'];
function Fangtx_normalizeBookStatus(Fangtx_status, Fangtx_fallback) {
  const Fangtx_value = String(Fangtx_status == null ? '' : Fangtx_status).trim();
  return Fangtx_bookStatuses.indexOf(Fangtx_value) >= 0 ? Fangtx_value : Fangtx_fallback;
}

/** 前台书籍列表（兼容原有 /api/books） */
async function Fangtx_listBooks(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_books = await Fangtx_findBooks(Fangtx_req.query.category);
    console.log('[Fangtx_listBooks] 返回书籍数量：' + Fangtx_books.length);
    Fangtx_ok(Fangtx_res, { books: Fangtx_books }, '获取书城数据成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_listBooks] 获取书城数据失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '获取书城数据失败', 500);
  }
}

/** 分页列表 /api/books/list */
async function Fangtx_pageBooks(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_result = await Fangtx_queryBooks(Fangtx_req.query);
    console.log('[Fangtx_pageBooks] 分页查询：page=' + Fangtx_result.page + '，total=' + Fangtx_result.total);
    Fangtx_ok(Fangtx_res, Fangtx_result, '获取书籍列表成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_pageBooks] 分页查询失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '获取书籍列表失败', 500);
  }
}

/** 关键词搜索 /api/books/search?kw= */
async function Fangtx_searchBooks(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_options = Object.assign({}, Fangtx_req.query, { keyword: Fangtx_req.query.kw || Fangtx_req.query.keyword || '' });
    const Fangtx_result = await Fangtx_queryBooks(Fangtx_options);
    console.log('[Fangtx_searchBooks] 搜索「' + Fangtx_options.keyword + '」，命中 ' + Fangtx_result.total + ' 条');
    Fangtx_ok(Fangtx_res, Fangtx_result, '搜索书籍成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_searchBooks] 搜索失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '搜索书籍失败', 500);
  }
}

/** URL 传参详情 /api/books/detail?id=3 与 /api/books/:id */
async function Fangtx_getBook(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_id = Fangtx_req.params.id || Fangtx_req.query.id;
    const Fangtx_book = await Fangtx_findBookById(Fangtx_id);
    if (!Fangtx_book) {
      Fangtx_fail(Fangtx_res, 404, '未找到该书籍', 404);
      return;
    }
    console.log('[Fangtx_getBook] 查询书籍：' + Fangtx_book.Fangtx_title);
    Fangtx_ok(Fangtx_res, { book: Fangtx_book }, '获取书籍详情成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_getBook] 获取书籍详情失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '获取书籍详情失败', 500);
  }
}

async function Fangtx_adminCreateBook(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_body = Fangtx_req.body || {};
    if (!Fangtx_body.Fangtx_title || !Fangtx_body.Fangtx_author) {
      Fangtx_fail(Fangtx_res, 400, '书名和作者不能为空', 400);
      return;
    }
    const Fangtx_result = await Fangtx_createBook({
      Fangtx_title: Fangtx_body.Fangtx_title,
      Fangtx_author: Fangtx_body.Fangtx_author,
      Fangtx_category: Fangtx_body.Fangtx_category || '悬疑脑洞',
      Fangtx_cover_color: Fangtx_body.Fangtx_cover_color || '#b52b25',
      Fangtx_cover_text: Fangtx_body.Fangtx_cover_text || Fangtx_body.Fangtx_title,
      Fangtx_cover_image: Fangtx_body.Fangtx_cover_image || '',
      Fangtx_chapter_count: Number(Fangtx_body.Fangtx_chapter_count) || 0,
      Fangtx_status: Fangtx_normalizeBookStatus(Fangtx_body.Fangtx_status, '更新'),
      Fangtx_heat: Number(Fangtx_body.Fangtx_heat) || 0,
      Fangtx_tags: Fangtx_body.Fangtx_tags || '',
      Fangtx_description: Fangtx_body.Fangtx_description || ''
    });
    console.log('[Fangtx_adminCreateBook] 新增书籍成功，insertId=' + Fangtx_result.insertId);
    Fangtx_ok(Fangtx_res, { id: Fangtx_result.insertId }, '新增书籍成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_adminCreateBook] 新增书籍失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '新增书籍失败', 500);
  }
}

async function Fangtx_adminUpdateBook(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_body = Object.assign({}, Fangtx_req.body || {});
    if (Fangtx_body.Fangtx_status !== undefined) {
      const Fangtx_status = String(Fangtx_body.Fangtx_status).trim();
      if (Fangtx_bookStatuses.indexOf(Fangtx_status) < 0) {
        Fangtx_fail(Fangtx_res, 400, '书籍状态只能是完结、更新或出版', 400);
        return;
      }
      Fangtx_body.Fangtx_status = Fangtx_status;
    }
    const Fangtx_result = await Fangtx_updateBook(Fangtx_req.params.id, Fangtx_body);
    if (!Fangtx_result.affectedRows) {
      Fangtx_fail(Fangtx_res, 404, '未找到待修改的书籍', 404);
      return;
    }
    console.log('[Fangtx_adminUpdateBook] 修改书籍成功：id=' + Fangtx_req.params.id);
    Fangtx_ok(Fangtx_res, { id: Number(Fangtx_req.params.id) }, '修改书籍成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_adminUpdateBook] 修改书籍失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '修改书籍失败', 500);
  }
}

async function Fangtx_adminDeleteBook(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_result = await Fangtx_deleteBook(Fangtx_req.params.id);
    if (!Fangtx_result.affectedRows) {
      Fangtx_fail(Fangtx_res, 404, '未找到待删除的书籍', 404);
      return;
    }
    console.log('[Fangtx_adminDeleteBook] 删除书籍成功：id=' + Fangtx_req.params.id);
    Fangtx_ok(Fangtx_res, { id: Number(Fangtx_req.params.id) }, '删除书籍成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_adminDeleteBook] 删除书籍失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '删除书籍失败', 500);
  }
}

module.exports = {
  Fangtx_listBooks,
  Fangtx_pageBooks,
  Fangtx_searchBooks,
  Fangtx_getBook,
  Fangtx_adminListBooks: async function (Fangtx_req, Fangtx_res) {
    try {
      const Fangtx_options = Object.assign({}, Fangtx_req.query, { orderBy: 'id' });
      const Fangtx_result = await Fangtx_queryBooks(Fangtx_options);
      console.log('[Fangtx_adminListBooks] 按 id 排序，total=' + Fangtx_result.total);
      Fangtx_ok(Fangtx_res, Fangtx_result, '获取书籍列表成功');
    } catch (Fangtx_error) {
      console.error('[Fangtx_adminListBooks] 分页查询失败：', Fangtx_error);
      Fangtx_fail(Fangtx_res, 500, '获取书籍列表失败', 500);
    }
  },
  Fangtx_adminCreateBook,
  Fangtx_adminUpdateBook,
  Fangtx_adminDeleteBook
};
