/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */
const { Fangtx_queryWithFallback, Fangtx_insertWithAvailableId } = require('../config/Fangtx_db');
const { Fangtx_shortplays } = require('../config/Fangtx_seed');
const { Fangtx_getPage, Fangtx_paginate } = require('../utils/Fangtx_pagination');

/* 漫剧是短剧共有的公共标签，用来和书籍区分；Fangtx_tag 只决定界面展示哪一个 */
const Fangtx_commonShortplayTag = '漫剧';
function Fangtx_normalizeShortplayTags(Fangtx_tags, Fangtx_displayTag) {
  const Fangtx_result = [];
  String(Fangtx_tags || '').split('|').map(function (item) { return String(item).trim(); }).forEach(function (item) {
    if (item && Fangtx_result.indexOf(item) < 0) Fangtx_result.push(item);
  });
  if (Fangtx_result.indexOf(Fangtx_commonShortplayTag) < 0) Fangtx_result.unshift(Fangtx_commonShortplayTag);
  const Fangtx_display = String(Fangtx_displayTag || '').trim();
  if (Fangtx_display && Fangtx_result.indexOf(Fangtx_display) < 0) Fangtx_result.push(Fangtx_display);
  return Fangtx_result.join('|');
}
function Fangtx_hasShortplayTag(Fangtx_item, Fangtx_tag) {
  const Fangtx_wanted = String(Fangtx_tag || '').trim();
  if (!Fangtx_wanted) return true;
  const Fangtx_tags = String((Fangtx_item && Fangtx_item.Fangtx_tags) || (Fangtx_item && Fangtx_item.Fangtx_tag) || '').split('|');
  return Fangtx_tags.some(function (item) { return String(item).trim() === Fangtx_wanted; });
}

async function Fangtx_findShortplays(Fangtx_tag) {
  return await Fangtx_queryWithFallback(
    'SELECT * FROM Fangtx_shortplays WHERE (? IS NULL OR ? = "" OR Fangtx_tag = ? OR FIND_IN_SET(?, REPLACE(Fangtx_tags, "|", ","))) ORDER BY Fangtx_heat DESC',
    [Fangtx_tag || null, Fangtx_tag || '', Fangtx_tag || '', Fangtx_tag || ''],
    function () {
      return Fangtx_shortplays.filter(function (item) { return Fangtx_tag === '全部' || Fangtx_hasShortplayTag(item, Fangtx_tag); })
        .sort(function (a, b) { return b.Fangtx_heat - a.Fangtx_heat; });
    }
  );
}

async function Fangtx_findShortplayById(Fangtx_id) {
  const Fangtx_rows = await Fangtx_queryWithFallback(
    'SELECT * FROM Fangtx_shortplays WHERE Fangtx_id = ?',
    [Fangtx_id],
    function () { return Fangtx_shortplays.filter(function (item) { return String(item.Fangtx_id) === String(Fangtx_id); }); }
  );
  return Fangtx_rows[0] || null;
}

async function Fangtx_queryShortplays(Fangtx_options) {
  const Fangtx_opts = Fangtx_options || {};
  const Fangtx_pageInfo = Fangtx_getPage(Fangtx_opts);
  const Fangtx_keyword = String(Fangtx_opts.keyword || '').trim();
  /* 与书籍一致：“全部”表示不过滤标签 */
  const Fangtx_tagParam = String(Fangtx_opts.tag || '').trim();
  const Fangtx_tag = (Fangtx_tagParam === '全部' || Fangtx_tagParam === '全部短剧') ? '' : Fangtx_tagParam;
  /* 后台管理按 id 排序；前台榜单仍按热度 */
  const Fangtx_byId = String(Fangtx_opts.orderBy || '') === 'id';
  const Fangtx_orderSql = Fangtx_byId ? 'Fangtx_id ASC' : 'Fangtx_heat DESC';

  const Fangtx_rows = await Fangtx_queryWithFallback(
    'SELECT * FROM Fangtx_shortplays WHERE (? = "" OR Fangtx_title LIKE CONCAT("%", ?, "%") OR Fangtx_description LIKE CONCAT("%", ?, "%") OR Fangtx_tag LIKE CONCAT("%", ?, "%") OR Fangtx_tags LIKE CONCAT("%", ?, "%")) AND (? = "" OR Fangtx_tag = ? OR FIND_IN_SET(?, REPLACE(Fangtx_tags, "|", ","))) ORDER BY ' + Fangtx_orderSql,
    [Fangtx_keyword, Fangtx_keyword, Fangtx_keyword, Fangtx_keyword, Fangtx_keyword, Fangtx_tag, Fangtx_tag, Fangtx_tag],
    function () {
      return Fangtx_shortplays.filter(function (item) {
        const Fangtx_textMatch = !Fangtx_keyword || [item.Fangtx_title, item.Fangtx_description, item.Fangtx_tag, item.Fangtx_tags].join(' ').indexOf(Fangtx_keyword) >= 0;
        const Fangtx_tagMatch = Fangtx_hasShortplayTag(item, Fangtx_tag);
        return Fangtx_textMatch && Fangtx_tagMatch;
      }).sort(function (a, b) {
        return Fangtx_byId ? (Number(a.Fangtx_id) - Number(b.Fangtx_id)) : (b.Fangtx_heat - a.Fangtx_heat);
      });
    }
  );
  return Fangtx_paginate(Fangtx_rows, Fangtx_pageInfo.page, Fangtx_pageInfo.size);
}

async function Fangtx_createShortplay(Fangtx_data) {
  const Fangtx_tags = Fangtx_normalizeShortplayTags(Fangtx_data.Fangtx_tags, Fangtx_data.Fangtx_tag);
  const Fangtx_sqlText = 'INSERT INTO Fangtx_shortplays (Fangtx_id, Fangtx_title, Fangtx_episodes, Fangtx_heat, Fangtx_viewers, Fangtx_tag, Fangtx_tags, Fangtx_cover_color, Fangtx_cover_text, Fangtx_cover_image, Fangtx_description) VALUES (?,?,?,?,?,?,?,?,?,?,?)';
  const Fangtx_values = [Fangtx_data.Fangtx_title, Fangtx_data.Fangtx_episodes, Fangtx_data.Fangtx_heat, Fangtx_data.Fangtx_viewers, Fangtx_data.Fangtx_tag || Fangtx_commonShortplayTag, Fangtx_tags, Fangtx_data.Fangtx_cover_color, Fangtx_data.Fangtx_cover_text, Fangtx_data.Fangtx_cover_image || '', Fangtx_data.Fangtx_description];
  return await Fangtx_insertWithAvailableId('Fangtx_shortplays', Fangtx_sqlText, Fangtx_values, Fangtx_shortplays, function (Fangtx_newId) {
    return Object.assign({}, Fangtx_data, { Fangtx_id: Fangtx_newId, Fangtx_tag: Fangtx_data.Fangtx_tag || Fangtx_commonShortplayTag, Fangtx_tags: Fangtx_tags, Fangtx_create_time: new Date().toISOString().slice(0, 19).replace('T', ' ') });
  });
}

async function Fangtx_updateShortplay(Fangtx_id, Fangtx_data) {
  const Fangtx_tags = Fangtx_normalizeShortplayTags(Fangtx_data.Fangtx_tags, Fangtx_data.Fangtx_tag);
  const Fangtx_displayTag = Fangtx_data.Fangtx_tag || Fangtx_commonShortplayTag;
  const Fangtx_sqlText = 'UPDATE Fangtx_shortplays SET Fangtx_title=?, Fangtx_episodes=?, Fangtx_heat=?, Fangtx_viewers=?, Fangtx_tag=?, Fangtx_tags=?, Fangtx_cover_color=?, Fangtx_cover_text=?, Fangtx_cover_image=?, Fangtx_description=? WHERE Fangtx_id=?';
  const Fangtx_params = [Fangtx_data.Fangtx_title, Fangtx_data.Fangtx_episodes, Fangtx_data.Fangtx_heat, Fangtx_data.Fangtx_viewers, Fangtx_displayTag, Fangtx_tags, Fangtx_data.Fangtx_cover_color, Fangtx_data.Fangtx_cover_text, Fangtx_data.Fangtx_cover_image || '', Fangtx_data.Fangtx_description, Fangtx_id];
  return await Fangtx_queryWithFallback(Fangtx_sqlText, Fangtx_params, function () {
    const Fangtx_index = Fangtx_shortplays.findIndex(function (item) { return String(item.Fangtx_id) === String(Fangtx_id); });
    if (Fangtx_index < 0) return { affectedRows: 0 };
    Object.assign(Fangtx_shortplays[Fangtx_index], Fangtx_data, { Fangtx_tag: Fangtx_displayTag, Fangtx_tags: Fangtx_tags });
    return { affectedRows: 1 };
  });
}

async function Fangtx_deleteShortplay(Fangtx_id) {
  return await Fangtx_queryWithFallback('DELETE FROM Fangtx_shortplays WHERE Fangtx_id = ?', [Fangtx_id], function () {
    const Fangtx_index = Fangtx_shortplays.findIndex(function (item) { return String(item.Fangtx_id) === String(Fangtx_id); });
    if (Fangtx_index < 0) return { affectedRows: 0 };
    Fangtx_shortplays.splice(Fangtx_index, 1);
    return { affectedRows: 1 };
  });
}

module.exports = {
  Fangtx_findShortplays,
  Fangtx_findShortplayById,
  Fangtx_queryShortplays,
  Fangtx_createShortplay,
  Fangtx_updateShortplay,
  Fangtx_deleteShortplay,
  Fangtx_normalizeShortplayTags,
  Fangtx_hasShortplayTag
};
