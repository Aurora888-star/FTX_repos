/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-05 | 大模型：Tencent Hunyuan Hy */
const Fangtx_fs = require('fs');
const Fangtx_path = require('path');
const { Fangtx_queryWithFallback } = require('../config/Fangtx_db');
const { Fangtx_books, Fangtx_shortplays } = require('../config/Fangtx_seed');
const { Fangtx_ok, Fangtx_fail } = require('../utils/Fangtx_response');

const Fangtx_imageDir = Fangtx_path.join(__dirname, '..', '..', 'frontend', 'images');
const Fangtx_imageExtensions = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.bmp']);
/* 头像与背景装饰图不作为书籍封面候选 */
const Fangtx_excludedFiles = new Set(['tx.png']);

/** 从真实数据里取“图片路径 → 名称”映射，给新图片之外的文件显示可读标签 */
async function Fangtx_coverTitleMap() {
  const Fangtx_rows = await Fangtx_queryWithFallback(
    'SELECT Fangtx_cover_image AS file, Fangtx_title AS title FROM Fangtx_books WHERE Fangtx_cover_image <> ""'
    + ' UNION ALL SELECT Fangtx_cover_image AS file, Fangtx_title AS title FROM Fangtx_shortplays WHERE Fangtx_cover_image <> ""',
    [],
    function () {
      return [].concat(Fangtx_books, Fangtx_shortplays)
        .filter(function (Fangtx_item) { return !!Fangtx_item.Fangtx_cover_image; })
        .map(function (Fangtx_item) {
          return { file: Fangtx_item.Fangtx_cover_image, title: Fangtx_item.Fangtx_title };
        });
    }
  );
  const Fangtx_map = {};
  for (const Fangtx_row of Fangtx_rows || []) {
    const Fangtx_file = String(Fangtx_row.file || '').trim();
    if (Fangtx_file) Fangtx_map[Fangtx_file.replace(/^(?:\.\/)?images\//, '')] = Fangtx_row.title;
  }
  return Fangtx_map;
}

/** 实时列出 frontend/images 下的图片，后台弹窗每次打开都会重新请求 */
async function Fangtx_listCoverImages(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_entries = await Fangtx_fs.promises.readdir(Fangtx_imageDir, { withFileTypes: true });
    const Fangtx_titleMap = await Fangtx_coverTitleMap();
    const Fangtx_images = Fangtx_entries
      .filter(function (Fangtx_entry) {
        if (!Fangtx_entry.isFile() || Fangtx_entry.name.charAt(0) === '.') return false;
        if (Fangtx_excludedFiles.has(Fangtx_entry.name)) return false;
        return Fangtx_imageExtensions.has(Fangtx_path.extname(Fangtx_entry.name).toLowerCase());
      })
      .map(function (Fangtx_entry) {
        const Fangtx_name = Fangtx_entry.name;
        const Fangtx_title = Fangtx_titleMap[Fangtx_name];
        return {
          file: 'images/' + Fangtx_name,
          label: Fangtx_title ? Fangtx_name + ' · ' + Fangtx_title : Fangtx_name
        };
      })
      .sort(function (Fangtx_a, Fangtx_b) {
        return Fangtx_a.file.localeCompare(Fangtx_b.file, 'zh-CN', { numeric: true });
      });
    Fangtx_ok(Fangtx_res, { images: Fangtx_images }, '获取封面图片成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_listCoverImages] 读取封面图片失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '读取封面图片失败', 500);
  }
}

module.exports = { Fangtx_listCoverImages };
