/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */

/**
 * 统一响应格式：{ code, message, msg, data }
 * message 为实验指导书要求的字段名，msg 为项目原有约定，两者同时返回以兼容历史前端。
 */
function Fangtx_send(Fangtx_res, Fangtx_httpStatus, Fangtx_code, Fangtx_message, Fangtx_data) {
  Fangtx_res.status(Fangtx_httpStatus).json({
    code: Fangtx_code,
    message: Fangtx_message,
    msg: Fangtx_message,
    data: Fangtx_data === undefined ? null : Fangtx_data
  });
}

function Fangtx_ok(Fangtx_res, Fangtx_data, Fangtx_message) {
  Fangtx_send(Fangtx_res, 200, 0, Fangtx_message || 'ok', Fangtx_data);
}

function Fangtx_fail(Fangtx_res, Fangtx_code, Fangtx_message, Fangtx_httpStatus) {
  Fangtx_send(Fangtx_res, Fangtx_httpStatus || 200, Fangtx_code, Fangtx_message, null);
}

function Fangtx_unauthorized(Fangtx_res) {
  Fangtx_fail(Fangtx_res, 401, '未登录或登录已失效，请先登录', 401);
}

module.exports = { Fangtx_send, Fangtx_ok, Fangtx_fail, Fangtx_unauthorized };
