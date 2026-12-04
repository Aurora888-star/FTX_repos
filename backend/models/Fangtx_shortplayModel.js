/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */
const { Fangtx_queryWithFallback } = require('../config/Fangtx_db');
const { Fangtx_shortplays } = require('../config/Fangtx_seed');
const { Fangtx_getPage, Fangtx_paginate } = require('../utils/Fangtx_pagination');

async function Fangtx_findShortplays(Fangtx_tag) {
  return await Fangtx_queryWithFallback(
    'SELECT * FROM Fangtx_shortplays WHERE (? IS NULL OR ? = "" OR Fangtx_tag = ?) ORDER BY Fangtx_heat DESC',
    [Fangtx_tag || null, Fangtx_tag || '', Fangtx_tag || ''],
    function () {
      return Fangtx_shortplays.filter(function (item) { return !Fangtx_tag || Fangtx_tag === '全部' || item.Fangtx_tag === Fangtx_tag; })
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
  const Fangtx_tag = String(Fangtx_opts.tag || '').trim();
  /* 后台管理按 id 排序；前台榜单仍按热度 */
  const Fangtx_byId = String(Fangtx_opts.orderBy || '') === 'id';
  const Fangtx_orderSql = Fangtx_byId ? 'Fangtx_id ASC' : 'Fangtx_heat DESC';

  const Fangtx_rows = await Fangtx_queryWithFallback(
    'SELECT * FROM Fangtx_shortplays WHERE (? = "" OR Fangtx_title LIKE CONCAT("%", ?, "%") OR Fangtx_description LIKE CONCAT("%", ?, "%") OR Fangtx_tag LIKE CONCAT("%", ?, "%")) AND (? = "" OR Fangtx_tag = ?) ORDER BY ' + Fangtx_orderSql,
    [Fangtx_keyword, Fangtx_keyword, Fangtx_keyword, Fangtx_keyword, Fangtx_tag, Fangtx_tag],
    function () {
      return Fangtx_shortplays.filter(function (item) {
        const Fangtx_textMatch = !Fangtx_keyword || [item.Fangtx_title, item.Fangtx_description, item.Fangtx_tag].join(' ').indexOf(Fangtx_keyword) >= 0;
        const Fangtx_tagMatch = !Fangtx_tag || Fangtx_tag === '全部' || item.Fangtx_tag === Fangtx_tag;
        return Fangtx_textMatch && Fangtx_tagMatch;
      }).sort(function (a, b) {
        return Fangtx_byId ? (Number(a.Fangtx_id) - Number(b.Fangtx_id)) : (b.Fangtx_heat - a.Fangtx_heat);
      });
    }
  );
  return Fangtx_paginate(Fangtx_rows, Fangtx_pageInfo.page, Fangtx_pageInfo.size);
}

async function Fangtx_createShortplay(Fangtx_data) {
  const Fangtx_sqlText = 'INSERT INTO Fangtx_shortplays (Fangtx_title, Fangtx_episodes, Fangtx_heat, Fangtx_viewers, Fangtx_tag, Fangtx_cover_color, Fangtx_cover_text, Fangtx_cover_image, Fangtx_description) VALUES (?,?,?,?,?,?,?,?,?)';
  const Fangtx_params = [Fangtx_data.Fangtx_title, Fangtx_data.Fangtx_episodes, Fangtx_data.Fangtx_heat, Fangtx_data.Fangtx_viewers, Fangtx_data.Fangtx_tag, Fangtx_data.Fangtx_cover_color, Fangtx_data.Fangtx_cover_text, Fangtx_data.Fangtx_cover_image || '', Fangtx_data.Fangtx_description];
  return await Fangtx_queryWithFallback(Fangtx_sqlText, Fangtx_params, function () {
    const Fangtx_newId = Math.max.apply(null, Fangtx_shortplays.map(function (item) { return item.Fangtx_id; })) + 1;
    Fangtx_shortplays.push(Object.assign({ Fangtx_id: Fangtx_newId, Fangtx_create_time: new Date().toISOString().slice(0, 19).replace('T', ' ') }, Fangtx_data));
    return { affectedRows: 1, insertId: Fangtx_newId };
  });
}

async function Fangtx_updateShortplay(Fangtx_id, Fangtx_data) {
  const Fangtx_sqlText = 'UPDATE Fangtx_shortplays SET Fangtx_title=?, Fangtx_episodes=?, Fangtx_heat=?, Fangtx_viewers=?, Fangtx_tag=?, Fangtx_cover_color=?, Fangtx_cover_text=?, Fangtx_cover_image=?, Fangtx_description=? WHERE Fangtx_id=?';
  const Fangtx_params = [Fangtx_data.Fangtx_title, Fangtx_data.Fangtx_episodes, Fangtx_data.Fangtx_heat, Fangtx_data.Fangtx_viewers, Fangtx_data.Fangtx_tag, Fangtx_data.Fangtx_cover_color, Fangtx_data.Fangtx_cover_text, Fangtx_data.Fangtx_cover_image || '', Fangtx_data.Fangtx_description, Fangtx_id];
  return await Fangtx_queryWithFallback(Fangtx_sqlText, Fangtx_params, function () {
    const Fangtx_index = Fangtx_shortplays.findIndex(function (item) { return String(item.Fangtx_id) === String(Fangtx_id); });
    if (Fangtx_index < 0) return { affectedRows: 0 };
    Object.assign(Fangtx_shortplays[Fangtx_index], Fangtx_data);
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
  Fangtx_deleteShortplay
};
