/* 姓名：FTX | 学号：24001010733 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy */
const Fangtx_express = require('express');
const Fangtx_cors = require('cors');
const Fangtx_path = require('path');

const Fangtx_app = Fangtx_express();
const Fangtx_port = 8733;

Fangtx_app.use(Fangtx_cors());
Fangtx_app.use(Fangtx_express.json());
Fangtx_app.use(Fangtx_express.urlencoded({ extended: true }));

Fangtx_app.use(Fangtx_express.static(Fangtx_path.join(__dirname, '..', 'frontend')));
Fangtx_app.use('/api', require('./routes/Fangtx_index'));

Fangtx_app.use((Fangtx_req, Fangtx_res) => {
  Fangtx_res.status(404).json({ code: 404, msg: '接口不存在', data: null });
});

Fangtx_app.use((Fangtx_error, Fangtx_req, Fangtx_res, Fangtx_next) => {
  console.error('[Fangtx_app] 服务异常：', Fangtx_error);
  Fangtx_res.status(500).json({ code: 500, msg: '服务内部错误', data: null });
});

Fangtx_app.listen(Fangtx_port, () => {
  console.log('番茄读书后端服务已启动：http://localhost:' + Fangtx_port);
});
