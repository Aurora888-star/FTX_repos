/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */
const { Fangtx_categoryStats } = require('../models/Fangtx_bookModel');
const { Fangtx_findBooks } = require('../models/Fangtx_bookModel');
const { Fangtx_findShortplays } = require('../models/Fangtx_shortplayModel');
const { Fangtx_queryUsers } = require('../models/Fangtx_userModel');
const { Fangtx_findShelfItems } = require('../models/Fangtx_shelfModel');
const { Fangtx_ok, Fangtx_fail } = require('../utils/Fangtx_response');

/** 仪表盘统计：所有数值均来自接口查询的真实数据，前端不写死 */
async function Fangtx_overview(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_categories = await Fangtx_categoryStats();
    const Fangtx_books = await Fangtx_findBooks(null);
    const Fangtx_shortplays = await Fangtx_findShortplays(null);
    const Fangtx_users = await Fangtx_queryUsers({ page: 1, size: 1 });
    const Fangtx_username = Fangtx_req.Fangtx_user && Fangtx_req.Fangtx_user.username;
    const Fangtx_shelf = await Fangtx_findShelfItems(null, Fangtx_username);

    const Fangtx_tagMap = {};
    for (const Fangtx_item of Fangtx_shortplays) {
      Fangtx_tagMap[Fangtx_item.Fangtx_tag] = (Fangtx_tagMap[Fangtx_item.Fangtx_tag] || 0) + 1;
    }
    const Fangtx_tags = Object.keys(Fangtx_tagMap).map(function (Fangtx_key) {
      return { tag: Fangtx_key, count: Fangtx_tagMap[Fangtx_key] };
    }).sort(function (a, b) { return b.count - a.count; });

    const Fangtx_totals = {
      books: Fangtx_books.length,
      shortplays: Fangtx_shortplays.length,
      users: Fangtx_users.total,
      /* 书架条目数 = 当前登录账号在真实书架表里的实际行数；书籍/短剧/用户仍是全站统计 */
      shelf: Fangtx_shelf.length
    };
    console.log('[Fangtx_overview] 仪表盘统计：', Fangtx_totals);
    Fangtx_ok(Fangtx_res, { categories: Fangtx_categories, tags: Fangtx_tags, totals: Fangtx_totals }, '获取统计数据成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_overview] 获取统计数据失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '获取统计数据失败', 500);
  }
}

module.exports = { Fangtx_overview };
