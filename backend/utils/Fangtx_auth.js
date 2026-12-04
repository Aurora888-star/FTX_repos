/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */

const Fangtx_crypto = require('crypto');
const Fangtx_path = require('path');

require('dotenv').config({ path: Fangtx_path.join(__dirname, '..', '.env') });

const Fangtx_secret = process.env.FANGTX_TOKEN_SECRET || 'fangtx-local-dev-secret-2026';
const Fangtx_tokenHours = Number(process.env.FANGTX_TOKEN_HOURS || 72);

function Fangtx_base64url(Fangtx_input) {
  return Fangtx_input.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function Fangtx_sign(Fangtx_payloadText) {
  return Fangtx_base64url(Fangtx_crypto.createHmac('sha256', Fangtx_secret).update(Fangtx_payloadText).digest());
}

/** 签发 token：header.payload.signature，服务端校验，密钥不暴露到前端 */
function Fangtx_createToken(Fangtx_user) {
  const Fangtx_header = Fangtx_base64url(Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })));
  const Fangtx_now = Date.now();
  const Fangtx_payload = Fangtx_base64url(Buffer.from(JSON.stringify({
    id: Fangtx_user.Fangtx_id,
    username: Fangtx_user.Fangtx_username || Fangtx_user.Fangtx_nickname,
    role: Fangtx_user.Fangtx_role || 'user',
    iat: Fangtx_now,
    exp: Fangtx_now + Fangtx_tokenHours * 3600 * 1000
  })));
  const Fangtx_unsigned = Fangtx_header + '.' + Fangtx_payload;
  return Fangtx_unsigned + '.' + Fangtx_sign(Fangtx_unsigned);
}

/** 校验 token，成功返回载荷，失败返回 null */
function Fangtx_verifyToken(Fangtx_token) {
  if (!Fangtx_token || typeof Fangtx_token !== 'string') return null;
  const Fangtx_parts = Fangtx_token.split('.');
  if (Fangtx_parts.length !== 3) return null;
  const Fangtx_unsigned = Fangtx_parts[0] + '.' + Fangtx_parts[1];
  const Fangtx_expected = Fangtx_sign(Fangtx_unsigned);
  if (Fangtx_expected.length !== Fangtx_parts[2].length) return null;
  if (!Fangtx_crypto.timingSafeEqual(Buffer.from(Fangtx_expected), Buffer.from(Fangtx_parts[2]))) return null;
  try {
    const Fangtx_payload = JSON.parse(Buffer.from(Fangtx_parts[1], 'base64url').toString('utf8'));
    if (!Fangtx_payload.exp || Fangtx_payload.exp < Date.now()) return null;
    return Fangtx_payload;
  } catch (Fangtx_error) {
    console.error('[Fangtx_auth] token 解析失败：', Fangtx_error.message);
    return null;
  }
}

/** 密码加密存储：scrypt + 随机盐，格式为 scrypt$盐$哈希 */
function Fangtx_hashPassword(Fangtx_password, Fangtx_salt) {
  const Fangtx_realSalt = Fangtx_salt || Fangtx_crypto.randomBytes(12).toString('hex');
  const Fangtx_hash = Fangtx_crypto.scryptSync(String(Fangtx_password), Fangtx_realSalt, 64).toString('hex');
  return 'scrypt$' + Fangtx_realSalt + '$' + Fangtx_hash;
}

function Fangtx_checkPassword(Fangtx_password, Fangtx_stored) {
  if (!Fangtx_stored || typeof Fangtx_stored !== 'string') return false;
  const Fangtx_parts = Fangtx_stored.split('$');
  if (Fangtx_parts.length !== 3 || Fangtx_parts[0] !== 'scrypt') return false;
  const Fangtx_actual = Fangtx_hashPassword(Fangtx_password, Fangtx_parts[1]);
  return Fangtx_actual === Fangtx_stored;
}

module.exports = {
  Fangtx_createToken,
  Fangtx_verifyToken,
  Fangtx_hashPassword,
  Fangtx_checkPassword
};
