/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-05 | 大模型：Tencent Hunyuan Hy */
const Fangtx_fs = require('fs');
const Fangtx_path = require('path');
const { Fangtx_queryWithFallback } = require('../config/Fangtx_db');
const { Fangtx_books, Fangtx_shortplays } = require('../config/Fangtx_seed');
const { Fangtx_ok, Fangtx_fail } = require('../utils/Fangtx_response');

const Fangtx_imageDir = Fangtx_path.join(__dirname, '..', '..', 'frontend', 'images');
const Fangtx_avatarDir = Fangtx_path.join(Fangtx_imageDir, 'avatars');
const Fangtx_imageExtensions = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.bmp']);
/* 头像与背景装饰图不作为书籍封面候选 */
const Fangtx_excludedFiles = new Set(['tx.png', 'Fangtx_avatar_default.svg', 'Fangtx_avatar_guest.svg']);
/* 头像可选：内置默认/未登录头像 + tx.png + images 下所有位图（不含本地上传目录） */
const Fangtx_avatarBuiltins = [
  { file: 'images/Fangtx_avatar_default.svg', label: '默认头像（系统内置）' },
  { file: 'images/Fangtx_avatar_guest.svg', label: '未登录头像（系统内置）' },
  { file: 'images/tx.png', label: '咩咩头像 tx.png' }
];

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

/** 头像候选：仅内置头像 + frontend/images 下位图，不再包含本地上传目录 */
async function Fangtx_listAvatarImages(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_images = Fangtx_avatarBuiltins.slice();
    const Fangtx_entries = await Fangtx_fs.promises.readdir(Fangtx_imageDir, { withFileTypes: true });
    for (const Fangtx_entry of Fangtx_entries) {
      if (!Fangtx_entry.isFile() || Fangtx_entry.name.charAt(0) === '.') continue;
      if (!Fangtx_imageExtensions.has(Fangtx_path.extname(Fangtx_entry.name).toLowerCase())) continue;
      if (Fangtx_images.some(function (Fangtx_item) { return Fangtx_item.file === 'images/' + Fangtx_entry.name; })) continue;
      Fangtx_images.push({ file: 'images/' + Fangtx_entry.name, label: Fangtx_entry.name });
    }
    Fangtx_ok(Fangtx_res, { images: Fangtx_images }, '获取头像列表成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_listAvatarImages] 读取头像列表失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '获取头像列表失败', 500);
  }
}

/** 本地选图上传：接收 base64 dataURL，落到 frontend/images/avatars 后返回可用路径 */
async function Fangtx_uploadAvatar(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_body = Fangtx_req.body || {};
    const Fangtx_dataUrl = String(Fangtx_body.dataUrl || '');
    const Fangtx_match = Fangtx_dataUrl.match(/^data:image\/(png|jpe?g|webp|gif|bmp);base64,(.+)$/i);
    if (!Fangtx_match) {
      Fangtx_fail(Fangtx_res, 400, '仅支持 png/jpg/webp/gif/bmp 图片', 400);
      return;
    }
    const Fangtx_ext = Fangtx_match[1].toLowerCase() === 'jpeg' ? 'jpg' : Fangtx_match[1].toLowerCase();
    const Fangtx_buffer = Buffer.from(Fangtx_match[2], 'base64');
    if (!Fangtx_buffer.length || Fangtx_buffer.length > 5 * 1024 * 1024) {
      Fangtx_fail(Fangtx_res, 400, '图片大小需在 5MB 以内', 400);
      return;
    }
    await Fangtx_fs.promises.mkdir(Fangtx_avatarDir, { recursive: true });
    const Fangtx_name = 'avatar_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7) + '.' + Fangtx_ext;
    await Fangtx_fs.promises.writeFile(Fangtx_path.join(Fangtx_avatarDir, Fangtx_name), Fangtx_buffer);
    Fangtx_ok(Fangtx_res, { file: 'images/avatars/' + Fangtx_name }, '头像上传成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_uploadAvatar] 上传头像失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '头像上传失败', 500);
  }
}

module.exports = { Fangtx_listCoverImages, Fangtx_listAvatarImages, Fangtx_uploadAvatar };
