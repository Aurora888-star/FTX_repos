/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */
const Fangtx_path = require('path');
require('dotenv').config({ path: Fangtx_path.join(__dirname, '..', '.env') });

const { Fangtx_queryBooks } = require('../models/Fangtx_bookModel');
const { Fangtx_ok, Fangtx_fail } = require('../utils/Fangtx_response');

const Fangtx_intentRules = [
  { intent: '悬疑推理', keywords: ['悬疑', '推理', '诡', '谜', '罪案', '惊悚'], category: '悬疑脑洞' },
  { intent: '玄幻修仙', keywords: ['玄幻', '修仙', '香火', '神格', '成神'], category: '东方玄幻' },
  { intent: '都市异能', keywords: ['都市', '异能', '高武', '热血', '搞笑'], category: '都市异能' },
  { intent: '无限流', keywords: ['无限', '副本', '游戏', '生存'], category: '无限流' },
  { intent: '灵异恐怖', keywords: ['灵异', '恐怖', '鬼', '永夜'], category: '灵异奇谈' }
];

/** 无 API Key 时的本地意图识别：按关键词映射到分类，再基于真实书籍数据生成推荐 */
function Fangtx_localIntent(Fangtx_keyword) {
  for (const Fangtx_rule of Fangtx_intentRules) {
    for (const Fangtx_word of Fangtx_rule.keywords) {
      if (Fangtx_keyword.indexOf(Fangtx_word) >= 0) return Fangtx_rule;
    }
  }
  return { intent: '综合推荐', keywords: [], category: '' };
}

/** 服务端调用大模型（OpenAI 兼容接口），密钥仅保存在 .env，不暴露到前端 */
async function Fangtx_callLLM(Fangtx_keyword, Fangtx_candidateText) {
  const Fangtx_apiKey = process.env.LLM_API_KEY;
  if (!Fangtx_apiKey) return null;
  const Fangtx_prompt = '你是阅读助手。用户偏好：' + Fangtx_keyword + '。候选书籍：' + Fangtx_candidateText
    + '。请只返回 JSON：{"intent":"阅读意图","reason":"不超过60字的推荐理由","ids":[推荐书籍id数组，最多3个]}';
  const Fangtx_controller = new AbortController();
  const Fangtx_timer = setTimeout(function () { Fangtx_controller.abort(); }, 12000);
  try {
    const Fangtx_response = await fetch(process.env.LLM_API_URL || 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + Fangtx_apiKey },
      body: JSON.stringify({
        model: process.env.LLM_MODEL || 'qwen-plus',
        messages: [{ role: 'user', content: Fangtx_prompt }],
        temperature: 0.3
      }),
      signal: Fangtx_controller.signal
    });
    if (!Fangtx_response.ok) throw new Error('LLM HTTP ' + Fangtx_response.status);
    const Fangtx_result = await Fangtx_response.json();
    const Fangtx_content = Fangtx_result.choices && Fangtx_result.choices[0] && Fangtx_result.choices[0].message.content;
    const Fangtx_clean = String(Fangtx_content || '').replace(/```json|```/g, '').trim();
    return JSON.parse(Fangtx_clean);
  } catch (Fangtx_error) {
    console.error('[Fangtx_callLLM] 大模型调用失败，使用本地意图识别降级：', Fangtx_error.message);
    return null;
  } finally {
    clearTimeout(Fangtx_timer);
  }
}

async function Fangtx_recommend(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_keyword = String((Fangtx_req.body || {}).keyword || '').trim();
    if (!Fangtx_keyword) {
      Fangtx_fail(Fangtx_res, 400, '请输入你想看的题材或关键词', 400);
      return;
    }

    const Fangtx_result = await Fangtx_queryBooks({ page: 1, size: 10 });
    const Fangtx_all = await Fangtx_queryBooks({ page: 1, size: 50 });
    const Fangtx_candidateText = Fangtx_all.list.map(function (item) {
      return item.Fangtx_id + ':' + item.Fangtx_title + '(' + item.Fangtx_category + ')';
    }).join('，');

    let Fangtx_llmResult = await Fangtx_callLLM(Fangtx_keyword, Fangtx_candidateText);
    let Fangtx_source = 'llm';
    let Fangtx_intent;
    let Fangtx_reason;
    let Fangtx_books;

    const Fangtx_local = Fangtx_localIntent(Fangtx_keyword);
    if (Fangtx_llmResult && Array.isArray(Fangtx_llmResult.ids) && Fangtx_llmResult.ids.length) {
      Fangtx_intent = Fangtx_llmResult.intent || Fangtx_keyword;
      Fangtx_reason = Fangtx_llmResult.reason || '根据大模型对你阅读偏好的理解生成推荐。';
      Fangtx_books = Fangtx_llmResult.ids.map(function (Fangtx_id) {
        return Fangtx_all.list.find(function (item) { return String(item.Fangtx_id) === String(Fangtx_id); });
      }).filter(Boolean);
    } else {
      Fangtx_source = 'local';
      Fangtx_intent = Fangtx_local.intent;
      Fangtx_reason = '识别到「' + Fangtx_keyword + '」偏好，优先推荐' + Fangtx_intent
        + '题材中热度较高、口碑较好的作品。';
      Fangtx_books = Fangtx_all.list.filter(function (item) {
        return !Fangtx_local.category || item.Fangtx_category === Fangtx_local.category
          || item.Fangtx_tags.indexOf(Fangtx_local.keywords[0] || '') >= 0;
      });
      if (!Fangtx_books.length) Fangtx_books = Fangtx_result.list;
    }

    Fangtx_books = Fangtx_books.slice(0, 3);
    console.log('[Fangtx_recommend] 推荐来源=' + Fangtx_source + '，意图=' + Fangtx_intent + '，命中=' + Fangtx_books.length);
    Fangtx_ok(Fangtx_res, {
      source: Fangtx_source,
      intent: Fangtx_intent,
      reason: Fangtx_reason,
      books: Fangtx_books
    }, '智能推荐成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_recommend] 智能推荐失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '智能推荐失败', 500);
  }
}

module.exports = { Fangtx_recommend };
