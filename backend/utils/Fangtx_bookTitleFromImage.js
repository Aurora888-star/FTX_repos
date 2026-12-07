/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-07 | 大模型：Tencent Hunyuan Hy */
/* 图片封面书名识别：联网搜索前先用视觉模型读出封面上的书名，
   再用书名（而非用户模糊的「这是什么书」）作为搜索关键词，避免搜到汉字百科。 */
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { fetch: Fangtx_fetch, ProxyAgent: Fangtx_ProxyAgent } = require('undici');

const Fangtx_proxyUrl = process.env.https_proxy || process.env.HTTPS_PROXY || '';
const Fangtx_dispatcher = Fangtx_proxyUrl ? new Fangtx_ProxyAgent(Fangtx_proxyUrl) : null;

/** 从消息里取出第一张 data URI 图片 */
function Fangtx_firstImage(Fangtx_messages) {
  for (const Fangtx_item of Fangtx_messages) {
    if (!Fangtx_item || Fangtx_item.role !== 'user' || !Array.isArray(Fangtx_item.content)) continue;
    for (const Fangtx_part of Fangtx_item.content) {
      if (Fangtx_part && Fangtx_part.type === 'image_url' && Fangtx_part.image_url
        && typeof Fangtx_part.image_url.url === 'string'
        && Fangtx_part.image_url.url.indexOf('data:image/') === 0) {
        return Fangtx_part.image_url.url;
      }
    }
  }
  return '';
}

/** 用视觉模型识别封面书名：成功返回干净书名，失败返回空串（调用方降级为文字关键词） */
async function Fangtx_recognizeBookTitle(Fangtx_imageUrl, Fangtx_config) {
  if (!Fangtx_imageUrl || !Fangtx_config) return '';
  const Fangtx_controller = new AbortController();
  const Fangtx_timer = setTimeout(function () { Fangtx_controller.abort(); }, 60000);
  try {
    const Fangtx_response = await Fangtx_fetch(Fangtx_config.apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + Fangtx_config.apiKey },
      body: JSON.stringify({
        model: Fangtx_config.model,
        messages: [{
          role: 'user',
          content: [
            { type: 'text', text: '这是一张小说/网文的封面图片。请只输出封面上的书名本身，不要书名号、作者名、副标题、任何解释或标点。如果看不清书名，只输出「无」。' },
            { type: 'image_url', image_url: { url: Fangtx_imageUrl } }
          ]
        }],
        max_tokens: 64,
        temperature: 0
      }),
      dispatcher: Fangtx_dispatcher,
      signal: Fangtx_controller.signal
    });
    if (!Fangtx_response.ok) {
      console.warn('[Fangtx_bookTitle] 识别 HTTP ' + Fangtx_response.status);
      return '';
    }
    const Fangtx_result = await Fangtx_response.json();
    const Fangtx_choice = Fangtx_result.choices && Fangtx_result.choices[0];
    let Fangtx_title = String((Fangtx_choice && Fangtx_choice.message && Fangtx_choice.message.content) || '').trim();
    Fangtx_title = Fangtx_title.replace(/[《》「」"'"'\s]/g, '').replace(/^(书名是|书名叫|书名：|书名:)/, '').trim();
    if (!Fangtx_title || Fangtx_title === '无' || Fangtx_title.length > 40) return '';
    console.log('[Fangtx_bookTitle] 从封面识别出书名：' + Fangtx_title);
    return Fangtx_title;
  } catch (Fangtx_error) {
    console.warn('[Fangtx_bookTitle] 识别失败：' + Fangtx_error.message);
    return '';
  } finally {
    clearTimeout(Fangtx_timer);
  }
}

module.exports = { Fangtx_firstImage, Fangtx_recognizeBookTitle };
