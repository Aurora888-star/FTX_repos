/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */

function Fangtx_getPage(Fangtx_query) {
  const Fangtx_page = Math.max(1, parseInt(Fangtx_query.page, 10) || 1);
  const Fangtx_size = Math.min(50, Math.max(1, parseInt(Fangtx_query.size, 10) || 10));
  return { page: Fangtx_page, size: Fangtx_size, offset: (Fangtx_page - 1) * Fangtx_size };
}

function Fangtx_paginate(Fangtx_list, Fangtx_page, Fangtx_size) {
  const Fangtx_total = Fangtx_list.length;
  return {
    list: Fangtx_list.slice((Fangtx_page - 1) * Fangtx_size, Fangtx_page * Fangtx_size),
    total: Fangtx_total,
    page: Fangtx_page,
    size: Fangtx_size,
    totalPages: Math.max(1, Math.ceil(Fangtx_total / Fangtx_size))
  };
}

module.exports = { Fangtx_getPage, Fangtx_paginate };
