/* 姓名：FTX | 学号：24001010733 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy */
const { Fangtx_findBooks, Fangtx_findBookById } = require('../models/Fangtx_bookModel');

async function Fangtx_listBooks(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_books = await Fangtx_findBooks(Fangtx_req.query.category);
    console.log('[Fangtx_listBooks] 返回书籍数量：' + Fangtx_books.length);
    Fangtx_res.json({ code: 0, msg: '获取书城数据成功', data: { books: Fangtx_books } });
  } catch (Fangtx_error) {
    console.error('[Fangtx_listBooks] 获取书城数据失败：', Fangtx_error);
    Fangtx_res.status(500).json({ code: 500, msg: '获取书城数据失败', data: null });
  }
}

async function Fangtx_getBook(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_book = await Fangtx_findBookById(Fangtx_req.params.id);
    if (!Fangtx_book) {
      Fangtx_res.status(404).json({ code: 404, msg: '未找到该书籍', data: null });
      return;
    }
    console.log('[Fangtx_getBook] 查询书籍：' + Fangtx_book.Fangtx_title);
    Fangtx_res.json({ code: 0, msg: '获取书籍详情成功', data: { book: Fangtx_book } });
  } catch (Fangtx_error) {
    console.error('[Fangtx_getBook] 获取书籍详情失败：', Fangtx_error);
    Fangtx_res.status(500).json({ code: 500, msg: '获取书籍详情失败', data: null });
  }
}

module.exports = { Fangtx_listBooks, Fangtx_getBook };
