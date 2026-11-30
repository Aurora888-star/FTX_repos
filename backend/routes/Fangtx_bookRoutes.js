/* 姓名：FTX | 学号：24001010733 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy */
const Fangtx_express = require('express');
const Fangtx_router = Fangtx_express.Router();
const { Fangtx_listBooks, Fangtx_getBook } = require('../controllers/Fangtx_bookController');

Fangtx_router.get('/books', Fangtx_listBooks);
Fangtx_router.get('/books/:id', Fangtx_getBook);

module.exports = Fangtx_router;
