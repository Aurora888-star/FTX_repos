/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */
const Fangtx_express = require('express');
const Fangtx_router = Fangtx_express.Router();
const {
  Fangtx_listBooks,
  Fangtx_pageBooks,
  Fangtx_searchBooks,
  Fangtx_getBook
} = require('../controllers/Fangtx_bookController');

Fangtx_router.get('/books', Fangtx_listBooks);
Fangtx_router.get('/books/list', Fangtx_pageBooks);
Fangtx_router.get('/books/search', Fangtx_searchBooks);
Fangtx_router.get('/books/detail', Fangtx_getBook);
Fangtx_router.get('/books/:id', Fangtx_getBook);

module.exports = Fangtx_router;
