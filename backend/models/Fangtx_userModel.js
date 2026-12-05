/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */
const { Fangtx_queryWithFallback } = require('../config/Fangtx_db');
const { Fangtx_users } = require('../config/Fangtx_seed');
const { Fangtx_getPage, Fangtx_paginate } = require('../utils/Fangtx_pagination');

async function Fangtx_findUserById(Fangtx_id) {
  const Fangtx_rows = await Fangtx_queryWithFallback(
    'SELECT * FROM Fangtx_users WHERE Fangtx_id = ?',
    [Fangtx_id],
    function () { return Fangtx_users.filter(function (item) { return String(item.Fangtx_id) === String(Fangtx_id); }); }
  );
  return Fangtx_rows[0] || null;
}

async function Fangtx_findUserByUsername(Fangtx_username) {
  const Fangtx_rows = await Fangtx_queryWithFallback(
    'SELECT * FROM Fangtx_users WHERE Fangtx_username = ?',
    [Fangtx_username],
    function () { return Fangtx_users.filter(function (item) { return item.Fangtx_username === Fangtx_username; }); }
  );
  return Fangtx_rows[0] || null;
}

async function Fangtx_queryUsers(Fangtx_options) {
  const Fangtx_opts = Fangtx_options || {};
  const Fangtx_pageInfo = Fangtx_getPage(Fangtx_opts);
  const Fangtx_keyword = String(Fangtx_opts.keyword || '').trim();

  const Fangtx_rows = await Fangtx_queryWithFallback(
    'SELECT * FROM Fangtx_users WHERE (? = "" OR Fangtx_username LIKE CONCAT("%", ?, "%") OR Fangtx_nickname LIKE CONCAT("%", ?, "%") OR Fangtx_phone LIKE CONCAT("%", ?, "%")) ORDER BY Fangtx_id ASC',
    [Fangtx_keyword, Fangtx_keyword, Fangtx_keyword, Fangtx_keyword],
    function () {
      return Fangtx_users.filter(function (item) {
        return !Fangtx_keyword || [item.Fangtx_username, item.Fangtx_nickname, item.Fangtx_phone].join(' ').indexOf(Fangtx_keyword) >= 0;
      });
    }
  );
  return Fangtx_paginate(Fangtx_rows, Fangtx_pageInfo.page, Fangtx_pageInfo.size);
}

async function Fangtx_createUser(Fangtx_data) {
  const Fangtx_sqlText = 'INSERT INTO Fangtx_users (Fangtx_username, Fangtx_password, Fangtx_role, Fangtx_nickname, Fangtx_avatar_color, Fangtx_avatar, Fangtx_email, Fangtx_phone) VALUES (?,?,?,?,?,?,?,?)';
  const Fangtx_params = [Fangtx_data.Fangtx_username, Fangtx_data.Fangtx_password, Fangtx_data.Fangtx_role || 'user', Fangtx_data.Fangtx_nickname, Fangtx_data.Fangtx_avatar_color || '#4a90d9', Fangtx_data.Fangtx_avatar || '', Fangtx_data.Fangtx_email || '', Fangtx_data.Fangtx_phone || ''];
  return await Fangtx_queryWithFallback(Fangtx_sqlText, Fangtx_params, function () {
    const Fangtx_newId = Math.max.apply(null, Fangtx_users.map(function (item) { return item.Fangtx_id; })) + 1;
    Fangtx_users.push(Object.assign({
      Fangtx_id: Fangtx_newId,
      Fangtx_following: 0, Fangtx_fans: 0, Fangtx_likes: 0, Fangtx_rescue: 0, Fangtx_gold: 0, Fangtx_balance: 0,
      Fangtx_create_time: new Date().toISOString().slice(0, 19).replace('T', ' ')
    }, Fangtx_data));
    return { affectedRows: 1, insertId: Fangtx_newId };
  });
}

async function Fangtx_updateUser(Fangtx_id, Fangtx_data) {
  const Fangtx_fields = [];
  const Fangtx_params = [];
  const Fangtx_allowed = ['Fangtx_username', 'Fangtx_nickname', 'Fangtx_role', 'Fangtx_avatar_color', 'Fangtx_avatar', 'Fangtx_email', 'Fangtx_phone', 'Fangtx_password'];
  for (const Fangtx_key of Fangtx_allowed) {
    /* 头像允许传空字符串以恢复默认头像；密码仍保持留空不修改 */
    const Fangtx_canBeEmpty = Fangtx_key === 'Fangtx_avatar';
    if (Fangtx_data[Fangtx_key] !== undefined && (Fangtx_canBeEmpty || Fangtx_data[Fangtx_key] !== '')) {
      Fangtx_fields.push(Fangtx_key + ' = ?');
      Fangtx_params.push(Fangtx_data[Fangtx_key]);
    }
  }
  if (!Fangtx_fields.length) return { affectedRows: 0 };
  Fangtx_params.push(Fangtx_id);
  return await Fangtx_queryWithFallback(
    'UPDATE Fangtx_users SET ' + Fangtx_fields.join(', ') + ' WHERE Fangtx_id = ?',
    Fangtx_params,
    function () {
      const Fangtx_index = Fangtx_users.findIndex(function (item) { return String(item.Fangtx_id) === String(Fangtx_id); });
      if (Fangtx_index < 0) return { affectedRows: 0 };
      Object.assign(Fangtx_users[Fangtx_index], Fangtx_data);
      return { affectedRows: 1 };
    }
  );
}

async function Fangtx_deleteUser(Fangtx_id) {
  return await Fangtx_queryWithFallback('DELETE FROM Fangtx_users WHERE Fangtx_id = ?', [Fangtx_id], function () {
    const Fangtx_index = Fangtx_users.findIndex(function (item) { return String(item.Fangtx_id) === String(Fangtx_id); });
    if (Fangtx_index < 0) return { affectedRows: 0 };
    Fangtx_users.splice(Fangtx_index, 1);
    return { affectedRows: 1 };
  });
}

module.exports = {
  Fangtx_findUserById,
  Fangtx_findUserByUsername,
  Fangtx_queryUsers,
  Fangtx_createUser,
  Fangtx_updateUser,
  Fangtx_deleteUser
};
