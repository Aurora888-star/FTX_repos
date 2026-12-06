/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-05 | 大模型：Tencent Hunyuan Hy */

/* 对话只在当前页面内存中保留，刷新即清空，不写入任何本地或数据库缓存 */
let Fangtx_chatHistory = [];
/* 防止等待回复时重复提交（连续请求容易触发大模型连接重置） */
let Fangtx_chatSending = false;
/* 从详情页跳转携带的书籍上下文：有值时进入“只基于这本书回答”模式 */
const Fangtx_bookParams = new URLSearchParams(location.search);
const Fangtx_chatBook = Fangtx_bookParams.get('title') ? {
  title: Fangtx_bookParams.get('title') || '',
  category: Fangtx_bookParams.get('category') || '',
  description: Fangtx_bookParams.get('description') || ''
} : null;

function Fangtx_renderChatMessages() {
  const Fangtx_box = document.getElementById('Fangtx_chatMessages');
  if (!Fangtx_box) return;
  if (!Fangtx_chatHistory.length) {
    Fangtx_box.innerHTML = '<div class="Fangtx_empty">说点什么开始聊天吧…</div>';
    return;
  }
  let Fangtx_html = '';
  for (const Fangtx_item of Fangtx_chatHistory) {
    const Fangtx_isUser = Fangtx_item.role === 'user';
    Fangtx_html += '<div class="Fangtx_chatBubble ' + (Fangtx_isUser ? 'Fangtx_mine' : 'Fangtx_ai') + '">'
      + '<div class="Fangtx_chatRole">' + (Fangtx_isUser ? '我' : 'AI') + '</div>'
      + '<div class="Fangtx_chatText">' + Fangtx_escapeHtml(Fangtx_item.content).replace(/\n/g, '<br>') + '</div>'
      + '</div>';
  }
  Fangtx_box.innerHTML = Fangtx_html;
  const Fangtx_main = document.getElementById('Fangtx_main');
  if (Fangtx_main) Fangtx_main.scrollTop = Fangtx_main.scrollHeight;
}

async function Fangtx_sendChat() {
  if (Fangtx_chatSending) return;
  const Fangtx_input = document.getElementById('Fangtx_chatInput');
  const Fangtx_text = String((Fangtx_input || {}).value || '').trim();
  if (!Fangtx_text) { Fangtx_showToast('请输入聊天内容'); return; }
  Fangtx_chatSending = true;
  if (Fangtx_input) Fangtx_input.disabled = true;

  Fangtx_chatHistory.push({ role: 'user', content: Fangtx_text });
  Fangtx_input.value = '';
  Fangtx_input.style.height = 'auto';
  Fangtx_renderChatMessages();

  const Fangtx_payload = { messages: Fangtx_chatHistory.slice() };
  if (Fangtx_chatBook) Fangtx_payload.book = Fangtx_chatBook;
  console.log('[Fangtx_aichat] ===== 发送给大模型的数据（经后端代理）=====');
  console.log(JSON.stringify(Fangtx_payload, null, 2));

  const Fangtx_box = document.getElementById('Fangtx_chatMessages');
  const Fangtx_thinking = document.createElement('div');
  Fangtx_thinking.className = 'Fangtx_chatThinking';
  Fangtx_thinking.id = 'Fangtx_chatThinking';
  Fangtx_thinking.textContent = 'AI 正在思考…';
  Fangtx_box.appendChild(Fangtx_thinking);
  const Fangtx_main = document.getElementById('Fangtx_main');
  if (Fangtx_main) Fangtx_main.scrollTop = Fangtx_main.scrollHeight;

  const Fangtx_sendBtn = document.getElementById('Fangtx_chatSendBtn');
  if (Fangtx_sendBtn) { Fangtx_sendBtn.disabled = true; Fangtx_sendBtn.textContent = '发送中'; }
  try {
    let Fangtx_url = '/api/ai/chat';
    if (location.protocol === 'file:') Fangtx_url = 'http://localhost:8733' + Fangtx_url;
    const Fangtx_response = await fetch(Fangtx_url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Fangtx_payload)
    });
    const Fangtx_result = await Fangtx_response.json();
    console.log('[Fangtx_aichat] ===== 从大模型接收到的数据 =====');
    console.log(JSON.stringify(Fangtx_result, null, 2));
    if (Fangtx_result && Fangtx_result.code === 0) {
      Fangtx_chatHistory.push({ role: 'assistant', content: Fangtx_result.data.reply || '（空回复）' });
      Fangtx_renderChatMessages();
    } else {
      const Fangtx_message = (Fangtx_result && (Fangtx_result.message || Fangtx_result.msg)) || '请求失败';
      Fangtx_showToast(Fangtx_message);
      const Fangtx_error = document.createElement('div');
      Fangtx_error.className = 'Fangtx_chatError';
      Fangtx_error.textContent = '发送失败：' + Fangtx_message;
      Fangtx_box.appendChild(Fangtx_error);
    }
  } catch (Fangtx_error) {
    console.error('[Fangtx_aichat] 请求失败：', Fangtx_error);
    Fangtx_showToast('无法连接后端服务，请先启动服务');
  } finally {
    const Fangtx_pending = document.getElementById('Fangtx_chatThinking');
    if (Fangtx_pending) Fangtx_pending.remove();
    if (Fangtx_sendBtn) { Fangtx_sendBtn.disabled = false; Fangtx_sendBtn.textContent = '发送'; }
    if (Fangtx_input) Fangtx_input.disabled = false;
    Fangtx_chatSending = false;
  }
}

function Fangtx_initAiChat() {
  Fangtx_renderNav('');
  /* 书籍问答模式：显示当前书籍提示，并调整输入占位文案 */
  if (Fangtx_chatBook) {
    const Fangtx_intro = document.getElementById('Fangtx_chatIntro');
    if (Fangtx_intro) {
      const Fangtx_strong = Fangtx_intro.querySelector('strong');
      if (Fangtx_strong) Fangtx_strong.textContent = '只基于这本书回答';
    }
    const Fangtx_bar = document.getElementById('Fangtx_chatBookBar');
    if (Fangtx_bar) {
      Fangtx_bar.innerHTML = '<span class="Fangtx_chatBookTag">本书问答</span>'
        + '<span class="Fangtx_chatBookTitle">' + Fangtx_escapeHtml(Fangtx_chatBook.title) + '</span>';
      Fangtx_bar.style.display = 'flex';
    }
    const Fangtx_inputEl = document.getElementById('Fangtx_chatInput');
    if (Fangtx_inputEl) Fangtx_inputEl.placeholder = '问问这本书的内容，如「这本书讲了什么？」';
  }
  const Fangtx_backBtn = document.getElementById('Fangtx_backBtn');
  if (Fangtx_backBtn) Fangtx_backBtn.addEventListener('click', function () { history.back(); });
  const Fangtx_sendBtn = document.getElementById('Fangtx_chatSendBtn');
  if (Fangtx_sendBtn) Fangtx_sendBtn.addEventListener('click', Fangtx_sendChat);
  const Fangtx_clearBtn = document.getElementById('Fangtx_chatClearBtn');
  if (Fangtx_clearBtn) {
    Fangtx_clearBtn.addEventListener('click', function () {
      Fangtx_chatHistory = [];
      Fangtx_renderChatMessages();
      Fangtx_showToast('对话已清空');
    });
  }
  const Fangtx_input = document.getElementById('Fangtx_chatInput');
  if (Fangtx_input) {
    Fangtx_input.addEventListener('keydown', function (Fangtx_event) {
      if (Fangtx_event.key === 'Enter' && !Fangtx_event.shiftKey) {
        Fangtx_event.preventDefault();
        Fangtx_sendChat();
      }
    });
    Fangtx_input.addEventListener('input', function () {
      Fangtx_input.style.height = 'auto';
      Fangtx_input.style.height = Math.min(Fangtx_input.scrollHeight, 96) + 'px';
    });
  }
  console.log('[Fangtx_aichat] AI 聊天页面已就绪' + (Fangtx_chatBook ? '（书籍问答模式：《' + Fangtx_chatBook.title + '》）' : ''));
}

Fangtx_initAiChat();
