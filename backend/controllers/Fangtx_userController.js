/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */
const {
  Fangtx_findUserById,
  Fangtx_findUserByUsername,
  Fangtx_queryUsers,
  Fangtx_createUser,
  Fangtx_updateUser,
  Fangtx_deleteUser
} = require('../models/Fangtx_userModel');
const { Fangtx_createToken, Fangtx_hashPassword, Fangtx_checkPassword } = require('../utils/Fangtx_auth');
const { Fangtx_ok, Fangtx_fail } = require('../utils/Fangtx_response');

/** 脱敏：任何返回前端的用户对象都不包含密码 */
function Fangtx_publicUser(Fangtx_user) {
  if (!Fangtx_user) return null;
  const Fangtx_result = Object.assign({}, Fangtx_user);
  delete Fangtx_result.Fangtx_password;
  return Fangtx_result;
}

async function Fangtx_getProfile(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_user = await Fangtx_findUserById(Fangtx_req.params.id);
    if (!Fangtx_user) {
      Fangtx_fail(Fangtx_res, 404, '未找到该用户', 404);
      return;
    }
    console.log('[Fangtx_getProfile] 查询用户：' + Fangtx_user.Fangtx_nickname);
    Fangtx_ok(Fangtx_res, { user: Fangtx_publicUser(Fangtx_user) }, '获取个人资料成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_getProfile] 获取个人资料失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '获取个人资料失败', 500);
  }
}

/** 当前登录用户信息 */
async function Fangtx_getMe(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_user = await Fangtx_findUserById(Fangtx_req.Fangtx_user.id);
    if (!Fangtx_user) {
      Fangtx_fail(Fangtx_res, 401, '登录用户不存在，请重新登录', 401);
      return;
    }
    Fangtx_ok(Fangtx_res, { user: Fangtx_publicUser(Fangtx_user) }, '获取当前用户成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_getMe] 获取用户信息失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '获取用户信息失败', 500);
  }
}

/** 注册：用户名唯一性校验 + 正则校验 + 密码加密存储 */
async function Fangtx_register(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_body = Fangtx_req.body || {};
    const Fangtx_username = String(Fangtx_body.username || '').trim();
    const Fangtx_password = String(Fangtx_body.password || '');
    const Fangtx_nickname = String(Fangtx_body.nickname || '').trim();
    const Fangtx_email = String(Fangtx_body.email || '').trim();
    const Fangtx_phone = String(Fangtx_body.phone || '').trim();

    if (!/^[a-zA-Z0-9_]{3,20}$/.test(Fangtx_username)) {
      Fangtx_fail(Fangtx_res, 400, '用户名需为3-20位字母、数字或下划线', 400);
      return;
    }
    if (!/^.{6,20}$/.test(Fangtx_password)) {
      Fangtx_fail(Fangtx_res, 400, '密码长度需为6-20位', 400);
      return;
    }
    if (!Fangtx_nickname || Fangtx_nickname.length > 30) {
      Fangtx_fail(Fangtx_res, 400, '昵称不能为空且不超过30字', 400);
      return;
    }
    if (Fangtx_email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(Fangtx_email)) {
      Fangtx_fail(Fangtx_res, 400, '邮箱格式不正确', 400);
      return;
    }
    if (Fangtx_phone && !/^1[3-9]\d{9}$/.test(Fangtx_phone)) {
      Fangtx_fail(Fangtx_res, 400, '手机号格式不正确', 400);
      return;
    }

    const Fangtx_exists = await Fangtx_findUserByUsername(Fangtx_username);
    if (Fangtx_exists) {
      Fangtx_fail(Fangtx_res, 409, '该用户名已被注册', 409);
      return;
    }

    const Fangtx_result = await Fangtx_createUser({
      Fangtx_username: Fangtx_username,
      Fangtx_password: Fangtx_hashPassword(Fangtx_password),
      Fangtx_role: 'user',
      Fangtx_nickname: Fangtx_nickname,
      Fangtx_avatar_color: '#4a90d9',
      Fangtx_email: Fangtx_email,
      Fangtx_phone: Fangtx_phone
    });
    console.log('[Fangtx_register] 注册成功：' + Fangtx_username);
    Fangtx_ok(Fangtx_res, { id: Fangtx_result.insertId, username: Fangtx_username }, '注册成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_register] 注册失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '注册失败', 500);
  }
}

/** 登录：校验密码后签发 token */
async function Fangtx_login(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_username = String((Fangtx_req.body || {}).username || '').trim();
    const Fangtx_password = String((Fangtx_req.body || {}).password || '');
    if (!Fangtx_username || !Fangtx_password) {
      Fangtx_fail(Fangtx_res, 400, '请输入用户名和密码', 400);
      return;
    }
    const Fangtx_user = await Fangtx_findUserByUsername(Fangtx_username);
    if (!Fangtx_user || !Fangtx_checkPassword(Fangtx_password, Fangtx_user.Fangtx_password)) {
      Fangtx_fail(Fangtx_res, 401, '用户名或密码错误', 401);
      return;
    }
    const Fangtx_token = Fangtx_createToken(Fangtx_user);
    console.log('[Fangtx_login] 登录成功：' + Fangtx_username);
    Fangtx_ok(Fangtx_res, { token: Fangtx_token, user: Fangtx_publicUser(Fangtx_user) }, '登录成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_login] 登录失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '登录失败', 500);
  }
}

/** 修改密码：校验原密码后加密写入真实数据库，仅当前登录账号可操作 */
async function Fangtx_changePassword(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_body = Fangtx_req.body || {};
    const Fangtx_currentPassword = String(Fangtx_body.currentPassword || '');
    const Fangtx_newPassword = String(Fangtx_body.newPassword || '');
    const Fangtx_confirmPassword = String(Fangtx_body.confirmPassword || '');

    if (!Fangtx_currentPassword) {
      Fangtx_fail(Fangtx_res, 400, '请输入原密码', 400);
      return;
    }
    if (!/^.{6,20}$/.test(Fangtx_newPassword)) {
      Fangtx_fail(Fangtx_res, 400, '新密码长度需为6-20位', 400);
      return;
    }
    if (Fangtx_newPassword !== Fangtx_confirmPassword) {
      Fangtx_fail(Fangtx_res, 400, '两次输入的新密码不一致', 400);
      return;
    }

    const Fangtx_user = await Fangtx_findUserById(Fangtx_req.Fangtx_user.id);
    if (!Fangtx_user) {
      Fangtx_fail(Fangtx_res, 401, '登录用户不存在，请重新登录', 401);
      return;
    }
    if (!Fangtx_checkPassword(Fangtx_currentPassword, Fangtx_user.Fangtx_password)) {
      Fangtx_fail(Fangtx_res, 400, '原密码不正确', 400);
      return;
    }
    if (Fangtx_checkPassword(Fangtx_newPassword, Fangtx_user.Fangtx_password)) {
      Fangtx_fail(Fangtx_res, 400, '新密码不能与原密码相同', 400);
      return;
    }

    const Fangtx_result = await Fangtx_updateUser(Fangtx_user.Fangtx_id, {
      Fangtx_password: Fangtx_hashPassword(Fangtx_newPassword)
    });
    if (!Fangtx_result || !Fangtx_result.affectedRows) {
      Fangtx_fail(Fangtx_res, 500, '修改密码失败，请稍后重试', 500);
      return;
    }
    console.log('[Fangtx_changePassword] 密码已更新：' + Fangtx_user.Fangtx_username);
    Fangtx_ok(Fangtx_res, { username: Fangtx_user.Fangtx_username }, '密码修改成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_changePassword] 修改密码失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '修改密码失败', 500);
  }
}

async function Fangtx_adminListUsers(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_result = await Fangtx_queryUsers(Fangtx_req.query);
    Fangtx_result.list = Fangtx_result.list.map(Fangtx_publicUser);
    Fangtx_ok(Fangtx_res, Fangtx_result, '获取用户列表成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_adminListUsers] 获取用户列表失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '获取用户列表失败', 500);
  }
}

async function Fangtx_adminCreateUser(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_body = Fangtx_req.body || {};
    const Fangtx_username = String(Fangtx_body.Fangtx_username || '').trim();
    if (!/^[a-zA-Z0-9_]{3,20}$/.test(Fangtx_username)) {
      Fangtx_fail(Fangtx_res, 400, '账号需为3-20位字母、数字或下划线', 400);
      return;
    }
    if (await Fangtx_findUserByUsername(Fangtx_username)) {
      Fangtx_fail(Fangtx_res, 409, '该账号已存在', 409);
      return;
    }
    const Fangtx_result = await Fangtx_createUser({
      Fangtx_username: Fangtx_username,
      Fangtx_password: Fangtx_hashPassword(Fangtx_body.Fangtx_password || '123456'),
      Fangtx_role: Fangtx_body.Fangtx_role || 'user',
      Fangtx_nickname: Fangtx_body.Fangtx_nickname || Fangtx_username,
      Fangtx_avatar_color: Fangtx_body.Fangtx_avatar_color || '#4a90d9',
      Fangtx_email: Fangtx_body.Fangtx_email || '',
      Fangtx_phone: Fangtx_body.Fangtx_phone || ''
    });
    Fangtx_ok(Fangtx_res, { id: Fangtx_result.insertId }, '新增用户成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_adminCreateUser] 新增用户失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '新增用户失败', 500);
  }
}

async function Fangtx_adminUpdateUser(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_body = Object.assign({}, Fangtx_req.body || {});
    const Fangtx_id = Fangtx_req.params.id;
    /* 后台可以修改登录账号，修改前校验格式与唯一性 */
    if (Fangtx_body.Fangtx_username !== undefined) {
      const Fangtx_username = String(Fangtx_body.Fangtx_username).trim();
      if (!/^[a-zA-Z0-9_]{3,20}$/.test(Fangtx_username)) {
        Fangtx_fail(Fangtx_res, 400, '账号需为3-20位字母、数字或下划线', 400);
        return;
      }
      const Fangtx_exists = await Fangtx_findUserByUsername(Fangtx_username);
      if (Fangtx_exists && Number(Fangtx_exists.Fangtx_id) !== Number(Fangtx_id)) {
        Fangtx_fail(Fangtx_res, 409, '该账号已存在', 409);
        return;
      }
      Fangtx_body.Fangtx_username = Fangtx_username;
    }
    /* 密码只在提交新密码时重新加密，留空保持原密码 */
    if (Fangtx_body.Fangtx_password !== undefined && Fangtx_body.Fangtx_password !== '') {
      const Fangtx_password = String(Fangtx_body.Fangtx_password);
      if (!/^.{6,20}$/.test(Fangtx_password)) {
        Fangtx_fail(Fangtx_res, 400, '密码长度需为6-20位', 400);
        return;
      }
      Fangtx_body.Fangtx_password = Fangtx_hashPassword(Fangtx_password);
    } else {
      delete Fangtx_body.Fangtx_password;
    }
    const Fangtx_result = await Fangtx_updateUser(Fangtx_id, Fangtx_body);
    if (!Fangtx_result.affectedRows) {
      Fangtx_fail(Fangtx_res, 404, '未找到待修改的用户', 404);
      return;
    }
    Fangtx_ok(Fangtx_res, { id: Number(Fangtx_req.params.id) }, '修改用户成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_adminUpdateUser] 修改用户失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '修改用户失败', 500);
  }
}

async function Fangtx_adminDeleteUser(Fangtx_req, Fangtx_res) {
  try {
    if (Number(Fangtx_req.params.id) === Number(Fangtx_req.Fangtx_user.id)) {
      Fangtx_fail(Fangtx_res, 400, '不能删除当前登录账号', 400);
      return;
    }
    const Fangtx_result = await Fangtx_deleteUser(Fangtx_req.params.id);
    if (!Fangtx_result.affectedRows) {
      Fangtx_fail(Fangtx_res, 404, '未找到待删除的用户', 404);
      return;
    }
    Fangtx_ok(Fangtx_res, { id: Number(Fangtx_req.params.id) }, '删除用户成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_adminDeleteUser] 删除用户失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '删除用户失败', 500);
  }
}

module.exports = {
  Fangtx_getProfile,
  Fangtx_getMe,
  Fangtx_register,
  Fangtx_login,
  Fangtx_changePassword,
  Fangtx_adminListUsers,
  Fangtx_adminCreateUser,
  Fangtx_adminUpdateUser,
  Fangtx_adminDeleteUser,
  Fangtx_publicUser
};
