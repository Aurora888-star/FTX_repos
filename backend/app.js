/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */
const Fangtx_express = require('express');
const Fangtx_cors = require('cors');
const Fangtx_path = require('path');
const { Fangtx_checkDatabase } = require('./config/Fangtx_db');
const { Fangtx_fail } = require('./utils/Fangtx_response');

const Fangtx_app = Fangtx_express();
const Fangtx_port = 8733;

Fangtx_app.use(Fangtx_cors());
/* 图片以 base64 提交时体积较大，放开默认 100KB 限制，避免 PayloadTooLargeError */
Fangtx_app.use(Fangtx_express.json({ limit: '8mb' }));
Fangtx_app.use(Fangtx_express.urlencoded({ extended: true, limit: '8mb' }));

Fangtx_app.use(Fangtx_express.static(Fangtx_path.join(__dirname, '..', 'frontend')));
Fangtx_app.use('/api', require('./routes/Fangtx_index'));

Fangtx_app.use((Fangtx_req, Fangtx_res) => {
  Fangtx_fail(Fangtx_res, 404, '接口不存在', 404);
});

Fangtx_app.use((Fangtx_error, Fangtx_req, Fangtx_res, Fangtx_next) => {
  console.error('[Fangtx_app] 服务异常：', Fangtx_error);
  Fangtx_fail(Fangtx_res, 500, '服务内部错误', 500);
});

Fangtx_checkDatabase().then(function () {
  Fangtx_app.listen(Fangtx_port, () => {
    console.log('番茄读书后端服务已启动：http://localhost:' + Fangtx_port);
  });
});
