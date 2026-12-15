/* ==========================================================================
   慢邮局 SLOW POST — 交互原型逻辑
   ========================================================================== */
(function () {
  'use strict';

  /* ---------------- 工具 ---------------- */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const icon = (id, cls) => '<svg class="icon ' + (cls || '') + '"><use href="#' + id + '"/></svg>';

  /* ---------------- 数据 ---------------- */
  const letters = [
    {
      id: 'L1', title: '给三个月前的自己', time: '今天 09:24', source: 'human', unread: true,
      preview: '其实你不必急着变得更好。慢慢来，也是一种认真生活的样子。',
      body: [
        '读到你写下的那些话，我想起三个月前的自己。那时我也总觉得，很多话到了嘴边又咽了回去。',
        '其实你不必急着变得更好。慢慢来，也是一种认真生活的样子。允许自己有情绪，也是一种勇敢。',
        '希望今天的你，能对自己温柔一点。'
      ],
      sign: '一位陌生朋友', audio: false
    },
    {
      id: 'L2', title: '关于那些说不出口的告别', time: '昨天 18:40', source: 'ai', unread: true,
      preview: '告别从来都不容易，它需要时间，也需要被允许。',
      body: [
        '谢谢你愿意把这些写下来。告别从来都不容易，它需要时间，也需要被允许。',
        '如果此刻你感到难过，可以先停下来，喝一杯温水，慢慢深呼吸几次。',
        '你已经迈出了表达的第一步，这本身就很勇敢。'
      ],
      sign: '智能陪伴回复（AI 生成）', audio: false
    },
    {
      id: 'L3', title: '你不是一个人', time: '12月10日 21:15', source: 'human', unread: false,
      preview: '愿意说出「我不太好」，其实是一种力量。',
      body: [
        '我也有过这样的夜晚，翻来覆去，觉得全世界都睡着了。',
        '后来我慢慢发现，愿意说出「我不太好」，其实是一种力量。',
        '谢谢你把心事寄到这里，希望这封回信能陪你一会儿。'
      ],
      sign: '一位陌生朋友', audio: false
    },
    {
      id: 'L4', title: '给忙碌的你', time: '12月08日 12:02', source: 'ai', unread: false,
      preview: '今天也辛苦了，记得给自己留一点空白。',
      body: [
        '今天也辛苦了。你写下的疲惫，我认真读过了。',
        '如果可以，给自己留一点空白吧。哪怕只是安静地坐一会儿。'
      ],
      sign: '智能陪伴回复（AI 生成）', audio: true
    },
    {
      id: 'L5', title: '一封迟来的回信', time: '12月05日 08:36', source: 'human', unread: false,
      preview: '有些话晚一点说，也仍然值得被听见。',
      body: [
        '有些话晚一点说，也仍然值得被听见。',
        '我也曾在人群里感到孤单，所以特别想告诉你：你的感受是真实的，也值得被认真对待。'
      ],
      sign: '一位陌生朋友', audio: false
    },
    {
      id: 'L6', title: '关于平凡的一天', time: '12月02日 20:11', source: 'human', unread: false,
      preview: '最想分享的不是大事，只是某个平凡的瞬间。',
      body: [
        '最想分享的不是大事，只是某个平凡的瞬间：下班路上的晚霞，和一杯刚好温热的茶。',
        '愿你也能在平凡的日子里，找到一点点值得高兴的事。'
      ],
      sign: '一位陌生朋友', audio: false
    }
  ];

  const stories = [
    {
      id: 'S1', title: '那些没来得及说出口的话', no: 'NO.2048', date: '2026.12.10', category: '家庭关系',
      tags: ['家庭', '思念', '生活'], tone: 'paper',
      preview: '有时候，最想分享的不是大事，只是某个平凡的瞬间。',
      body: [
        '有时候，最想分享的不是大事，只是某个平凡的瞬间。',
        '上周回家，看见父亲在厨房里忙活，背影比记忆里小了一些。我想说点什么，最后只是说了句「我回来了」。',
        '后来坐在饭桌前，他把我爱吃的菜都夹到我碗里，像小时候一样。我没有说话，只是低头把饭吃完。',
        '有些话不是不想说，是不知道从哪里说起。写在这里，也算说出口了吧。'
      ]
    },
    {
      id: 'S2', title: '孩子不在身边的日子', no: 'NO.2047', date: '2026.12.08', category: '家庭关系',
      tags: ['家庭', '思念', '生活'], tone: 'apricot',
      preview: '有时候也不是有什么大事，就是想找个人说说话。孩子们都有自己的生活，我也不想总打扰他们……',
      body: [
        '有时候也不是有什么大事，就是想找个人说说话。孩子们都有自己的生活，我也不想总打扰他们。',
        '早上照旧去公园散步，下午把屋子收拾一遍。日子过得规规矩矩，只是话越来越少。',
        '今天是阳光很好的一天，我泡了一杯茶，坐在窗边想：其实我过得挺好的，就是有点安静。',
        '写出来心里舒服些了。谢谢你读到这里。'
      ]
    },
    {
      id: 'S3', title: '深夜便利店的那盏灯', no: 'NO.2046', date: '2026.12.06', category: '生活琐事',
      tags: ['生活', '夜晚', '治愈'], tone: 'sage',
      preview: '加班到很晚的那天，便利店的灯亮着，关东煮的热气让我想起家。',
      body: [
        '加班到很晚的那天，街上的店都关了，只有便利店的灯还亮着。',
        '我买了一盒关东煮，站在玻璃窗前吃。热气模糊了眼镜，那一刻突然很想家。',
        '后来我常常绕路去那家便利店，哪怕什么都不买，只是看看那盏灯。'
      ]
    },
    {
      id: 'S4', title: '写给三十岁的自己', no: 'NO.2045', date: '2026.12.04', category: '人生感悟',
      tags: ['成长', '三十岁', '勇气'], tone: 'rose',
      preview: '以为到了三十岁就会变得无所不能，后来才发现，能坦然说「我还不会」也是成长。',
      body: [
        '二十几岁的时候，总以为到了三十岁就会变得无所不能。',
        '后来才发现，能坦然说出「我还不会」「我需要帮忙」，也是一种成长。',
        '现在的我，依然会迷茫，但不再害怕把迷茫写下来。'
      ]
    },
    {
      id: 'S5', title: '那些没说出口的谢谢', no: 'NO.2044', date: '2026.12.01', category: '情绪心事',
      tags: ['感谢', '遗憾', '温柔'], tone: 'paper',
      preview: '有人在我最难的时候递过一张纸巾，那件事过去很久了，我还是记得。',
      body: [
        '有人在我最难的时候递过一张纸巾，什么也没说。那件事过去很久了，我还是记得。',
        '很多感谢当时没能说出口，错过之后就再没有合适的时机。',
        '如果你也正在犹豫要不要说谢谢，那就现在说吧。'
      ]
    },
    {
      id: 'S6', title: '阳台上的那盆薄荷', no: 'NO.2043', date: '2026.11.28', category: '生活琐事',
      tags: ['生活', '植物', '日常'], tone: 'apricot',
      preview: '春天随手种下的一盆薄荷，居然长满了整个阳台。',
      body: [
        '春天随手种下的一盆薄荷，居然长满了整个阳台。',
        '我并不是很会养植物，只是偶尔浇水。它却一直认真地长着。',
        '有时候觉得，自己也被这样照顾着吧。'
      ]
    },
    {
      id: 'S7', title: '父亲的老自行车', no: 'NO.2042', date: '2026.11.25', category: '家庭关系',
      tags: ['家庭', '回忆', '父亲'], tone: 'sage',
      preview: '那辆自行车还在楼道里，锈迹斑斑，我却一直舍不得丢。',
      body: [
        '那辆自行车还在楼道里，锈迹斑斑，我却一直舍不得丢。',
        '小时候坐在后座上，父亲骑车带我去看医生、去赶集、去看很远的灯会。',
        '现在换我开车带他，他坐在副驾驶上，还是会说「慢一点」。'
      ]
    },
    {
      id: 'S8', title: '允许自己慢一点', no: 'NO.2041', date: '2026.11.22', category: '人生感悟',
      tags: ['成长', '松弛', '自己'], tone: 'rose',
      preview: '别人都在往前跑，我停在原地喘口气，好像也没有什么不可以。',
      body: [
        '别人都在往前跑，我停在原地喘口气，好像也没有什么不可以。',
        '慢邮局这个名字让我觉得很安心——原来慢，也可以是一种被允许的选择。',
        '写给同样在慢慢走的你：我们都在路上。'
      ]
    }
  ];

  // 用户已寄出的信件原文
  const sentLetters = [
    {
      id: 'SE1', title: '给三个月前的自己', date: '2026.12.12 20:30', type: '文字',
      body: [
        '三个月前的我，总在担心很多还没发生的事。工作、家人、还有那些说不出口的话，压在心里很久了。',
        '最近慢慢明白，很多事情不会因为我着急就变好。写下这些，是想告诉自己：慢慢来，也可以的。',
        '希望未来的某一天回头看，能对自己说一句，你做得已经很好了。'
      ],
      mood: '难过', share: 'private', replyPref: 'accept', replyId: 'L1'
    },
    {
      id: 'SE2', title: '关于那些说不出口的告别', date: '2026.12.09 18:12', type: '文字',
      body: [
        '有些告别没有仪式，只是在某个普通的下午，突然意识到再也回不去了。',
        '我一直没有好好说过再见。写在这里，算是补上那一句吧。'
      ],
      mood: '孤独', share: 'private', replyPref: 'human', replyId: 'L2'
    },
    {
      id: 'SE3', title: '写给深夜的自己', date: '2026.12.04 23:08', type: '语音',
      body: [
        '（语音倾诉转写）今天加班到很晚，回家路上一直在想，自己到底在忙些什么。',
        '其实也不是不开心，就是觉得有点累。说出来好像轻松了一点。'
      ],
      mood: '迷茫', share: 'private', replyPref: 'accept', replyId: 'L5'
    }
  ];

  /* ---------------- 状态 ---------------- */
  const state = {
    current: 'welcome',
    stack: ['welcome'],
    mode: '', // 'youth' 青年版 | 'elder' 老年版 | 'select' 选择中
    onboarded: false,
    letters: letters.map((l) => Object.assign({}, l)).map((l) => Object.assign(l, { originalId: ({ L1: 'SE1', L2: 'SE2', L5: 'SE3', L3: 'SE1', L4: 'SE1', L6: 'SE2' })[l.id] || null })),
    stories: stories.slice(),
    sentLetters: sentLetters.slice(),
    mailFilter: 'all',
    storyFilter: '全部',
    storyQuery: '',
    storySort: 'latest',
    storyLimit: 4,
    currentLetterId: null,
    currentStoryId: null,
    favStories: new Set(['S3']),
    favLetters: new Set(['L1']),
    drafts: [
      { id: 'D1', type: '文字倾诉', label: '最近总是睡不好，想说说…', time: '昨天', content: '最近总是睡不好，躺在床上的时候脑子停不下来。', share: 'private', moods: ['难过'], replyPref: 'accept', storyId: null },
      { id: 'D2', type: '故事回信', label: '我也有过类似的经历…', time: '3 天前', content: '我也有过类似的经历。谢谢你愿意分享。', share: 'private', moods: [], replyPref: 'accept', storyId: 'S1' }
    ],
    favFilter: 'story',
    moods: new Set(),
    share: 'private',
    replyPref: 'accept',
    voiceState: 'idle',
    voiceSeconds: 0,
    voiceTimer: null,
    micGranted: false,
    successType: 'letter',
    pendingNav: null,
    pendingRetry: null,
    loadMoreCount: 0,
    deviceConnected: false,
    scanTimer: null
  };

  const TAB_PAGES = ['home', 'mailbox', 'stories', 'profile'];
  const EDITOR_PAGES = ['compose-text', 'compose-voice', 'reply'];

  /* ================= 版本系统：青年版 / 老年版 ================= */
  const MODE_KEY = 'slowpost-mode';
  function readStoredMode() {
    try { return localStorage.getItem(MODE_KEY) || ''; } catch (e) { return ''; }
  }
  function writeStoredMode(mode) {
    try { localStorage.setItem(MODE_KEY, mode); } catch (e) {}
  }
  function clearStoredMode() {
    try { localStorage.removeItem(MODE_KEY); } catch (e) {}
  }
  function normalizeMode(m) { return (m === 'youth' || m === 'elder') ? m : ''; }

  // 应用版本：切换 body 样式类、更新“我的”页标签
  function applyMode(mode) {
    state.mode = normalizeMode(mode);
    document.body.classList.toggle('mode-elder', state.mode === 'elder');
    document.body.classList.toggle('mode-youth', state.mode === 'youth');
    document.body.classList.toggle('mode-select', !state.mode);
    const pill = $('#modePill');
    if (pill) pill.textContent = state.mode === 'elder' ? '老年版' : '青年版';
    const hint = $('#modeSwitchHint');
    if (hint) hint.textContent = '当前：' + (state.mode === 'elder' ? '老年版' : '青年版') + ' · 点此切换';
  }

  // 选择版本：写入存储并进入欢迎页
  function chooseMode(mode) {
    const m = normalizeMode(mode);
    if (!m) return;
    writeStoredMode(m);
    applyMode(m);
    ttsStop(true);
    disarmElder();
    state.stack = ['welcome'];
    doNavigate('welcome', { tab: true });
    if (m === 'elder') {
      setTimeout(function () {
        ttsPlay([{ text: '已进入老年版。轻点任意按钮，会先读出名字，再点一次即可进入。' }], {});
      }, 350);
    }
  }

  // 顶部语音提示条
  let elderTipTimer = null;
  function showElderTip(text, ms) {
    const tip = $('#elderTip');
    if (!tip) return;
    tip.textContent = text;
    tip.classList.add('show');
    clearTimeout(elderTipTimer);
    elderTipTimer = setTimeout(function () { tip.classList.remove('show'); }, ms || 2600);
  }

  // 取按钮的“可读名称”：优先 data-speak > aria-label > 标题/文字。
  // 注意：要完整朗读按钮上显示的文字（含“走进慢邮局”里的“慢邮局”），不再删品牌字、不再截断。
  function speakLabelOf(el) {
    if (!el) return '';
    if (el.dataset.speak) return el.dataset.speak.trim();
    const al = (el.getAttribute('aria-label') || '').trim();
    if (al) return al;
    const h = el.querySelector('h1,h2,h3,h4,.feature-title,.topbar-title,.topbar-h1,.read-play-label,.list-item > span');
    let t = h ? (h.textContent || '') : (el.innerText || el.textContent || '');
    t = (t || '').replace(/\s+/g, ' ').trim();
    return t;
  }

  // 老年机交互：第一次点 → 朗读名称 + 高亮；短时间再次点同一个 → 放行真正执行
  let armedEl = null;
  let armedTimer = null;
  let armedToken = 0;
  let elderRuleShown = false; // 本次会话是否已教过“再点一次进入”的规则
  function disarmElder() {
    if (armedEl) armedEl.classList.remove('elder-hint-active');
    armedEl = null;
    armedToken++;
    clearTimeout(armedTimer);
  }
  // 只对“主要交互按钮”启用先读后点：进入下一页/打开详情/核心操作。
  // 返回、图标小按钮、筛选、单选、选项 chip 等次要控件点一次即生效，不再播报。
  const ELDER_GATE_SEL = '[data-go], [data-nav], [data-story], [data-letter], [data-sentletter], [data-draft], .feature-card, .pick-card, .link-btn, .about-cta, .btn-primary, .btn-lg, [data-speak]';
  function elderGate(e) {
    if (state.mode !== 'elder') return false;
    if (!$('#overlay').hidden) return false; // 弹窗内交给常规流程，避免卡住引导
    const t = e.target;
    if (!(t instanceof Element)) return false;
    const el = t.closest(ELDER_GATE_SEL);
    if (!el) return false;
    if (el.closest('[data-mode]')) return false; // 版本选择卡片直接放行
    if (el.id === 'readFab' || el.closest('[data-action^="read-"]')) return false; // 朗读按钮：点一次就读，避免与播报冲突

    // 第二次点同一个按钮：放行，让业务 handler 真正执行
    if (armedEl === el) {
      disarmElder();
      return false;
    }

    // 第一次点：朗读名称并拦截
    disarmElder();
    const label = speakLabelOf(el) || '这个按钮';
    armedEl = el;
    const token = armedToken;
    el.classList.add('elder-hint-active');
    // 给老年用户充足的反应时间：播报本身要好几秒，读完再点需要更长窗口。
    const ARM_MS = 12000;
    // 顶部提示只短暂显示（播报期间可见），播完自动淡出，不长期遮挡上方按键；
    // 按钮自身的高亮会一直保留到二次点击窗口结束，指引不丢失。
    const TIP_MS = 4200;
    if (!elderRuleShown) {
      // 本次会话首次点击：提示一次规则，教会“再点一次进入”，之后不再重复
      showElderTip('「' + label + '」— 再点一次进入', TIP_MS);
      elderRuleShown = true;
    } else {
      // 之后只显示按钮名字，不再每次都提示那句话
      showElderTip('「' + label + '」', TIP_MS);
    }
    // 语音始终只念按钮名字，不再念“请再点一次进入”
    ttsPlay([{ text: label }], {});
    armedTimer = setTimeout(function () { if (token === armedToken) disarmElder(); }, ARM_MS);
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    return true;
  }
  document.addEventListener('click', elderGate, true); // 捕获阶段，优先于业务事件委托

  /* ---------------- 渲染 ---------------- */
  function renderPage(name) {
    // 切换页面时停止朗读，避免朗读上一页内容
    if (typeof ttsStop === 'function') ttsStop(true);
    state.current = name;
    $$('.page').forEach((p) => p.classList.toggle('active', p.dataset.page === name));
    $('#phone').classList.toggle('hide-tabbar', TAB_PAGES.indexOf(name) === -1);
    $$('.tab').forEach((t) => t.classList.toggle('active', t.dataset.nav === name));
    const scroller = $('.page.active .scroll');
    if (scroller) scroller.scrollTop = 0;
    updateBadges();
  }

  function navigate(name, opts) {
    opts = opts || {};
    if (!opts.force && EDITOR_PAGES.indexOf(state.current) !== -1 && isDirty() && name !== state.current) {
      state.pendingNav = { name: name, opts: opts };
      showDraftModal();
      return;
    }
    doNavigate(name, opts);
  }

  // ============ 路由：hash 路由 + 历史哨兵，支持手机侧滑/物理返回 ============
  function isPage(name) {
    return !!document.querySelector('.page[data-page="' + name + '"]');
  }
  function pageHash(name) { return '#/' + name; }

  function doNavigate(name, opts) {
    opts = opts || {};
    if (opts.tab) state.stack = [name];
    else if (opts.replace) state.stack[state.stack.length - 1] = name;
    else state.stack.push(name);
    renderPage(name);
    // 写入真实 URL hash：微信/iOS 侧滑返回依赖浏览器历史，hash 变化才可靠
    try {
      const h = pageHash(name);
      if (location.hash !== h) {
        if (opts.replace) history.replaceState({ _spPage: name }, '', h);
        else history.pushState({ _spPage: name }, '', h);
      }
    } catch (e) { /* 极端环境降级 */ }
  }

  function doHistoryPush(name) {
    try { history.pushState({ _spPage: name }, '', pageHash(name)); } catch (e) {}
  }

  function forceBack() {
    if (state.stack.length > 1) {
      state.stack.pop();
      renderPage(state.stack[state.stack.length - 1]);
    } else {
      doNavigate('home', { tab: true });
    }
  }

  // 应用内返回：以内部页面栈为准确定性回退。
  // 之前依赖 history.back()，但手机上 hash 历史会被“续命”写入很多重复记录，
  // 导致点了返回却停在原地（看起来像“返回不了”）。这里直接用栈回退最可靠。
  function goBack() {
    if (EDITOR_PAGES.indexOf(state.current) !== -1 && isDirty()) {
      state.pendingNav = { name: '__back__', opts: {} };
      showDraftModal();
      return;
    }
    if (state.stack.length > 1) {
      state.stack.pop();
      const target = state.stack[state.stack.length - 1];
      renderPage(target);
      // 同步 URL，但用 replaceState 不新增历史记录，避免历史栈越堆越乱
      try { history.replaceState({ _spPage: target }, '', pageHash(target)); } catch (e) {}
    } else if (state.current !== 'home') {
      doNavigate('home', { tab: true });
    }
    // 已在首页：不退出，保持当前页
  }

  function applyPendingNav() {
    const p = state.pendingNav;
    state.pendingNav = null;
    closeModal();
    if (!p) return;
    if (p.name === '__back__') goBack();
    else doNavigate(p.name, p.opts);
  }

  // 返回处理：以 URL hash 为唯一准绳（每个页面都有独立的 hash 历史记录）
  function handleBack() {
    // 弹窗打开时，返回键先关闭弹窗，并抵消这次后退
    if (!$('#overlay').hidden) {
      closeModal();
      doHistoryPush(state.current);
      return;
    }
    const m = /^#\/(.+)$/.exec(location.hash || '');
    const target = m ? decodeURIComponent(m[1]) : '';

    // hash 丢失 / 不是已知页面 / 与当前同页 → 都视为退到底，
    // 续命：把当前页重新压入历史，避免历史退空导致浏览器卸载页面（微信里表现为退出 H5）
    if (!target || !isPage(target) || target === state.current) {
      doHistoryPush(state.current);
      return;
    }
    // 编辑器有未寄出内容：先询问是否保存草稿
    if (EDITOR_PAGES.indexOf(state.current) !== -1 && isDirty()) {
      state.pendingNav = { name: target, opts: {} };
      doHistoryPush(state.current); // 抵消本次后退
      showDraftModal();
      return;
    }
    state.stack = [target];
    renderPage(target);
  }

  // popstate 与 hashchange 会对同一次返回双触发，用 microtask 合并为一次处理
  let backScheduled = false;
  function scheduleBack() {
    if (backScheduled) return;
    backScheduled = true;
    setTimeout(function () { backScheduled = false; handleBack(); }, 0);
  }
  window.addEventListener('popstate', scheduleBack);
  window.addEventListener('hashchange', scheduleBack);

  function isDirty() {
    if (state.current === 'compose-text') return !!$('#composeText').value.trim();
    if (state.current === 'reply') return !!$('#replyText').value.trim();
    if (state.current === 'compose-voice') return state.voiceState === 'recorded';
    return false;
  }

  function updateBadges() {
    const unread = state.letters.filter((l) => l.unread).length;
    const set = (sel, show, text) => {
      const el = $(sel);
      if (!el) return;
      el.hidden = !show;
      if (text != null) el.textContent = text;
    };
    set('#homeUnread', unread > 0, String(unread));
    set('#segUnread', true, String(unread));
    set('#bellDot', unread > 0);
    set('#mailDot', unread > 0);
    set('#tabDot', unread > 0);
    $('#statLetters').textContent = String(state.sentLetters.length);
    $('#statReplies').textContent = String(state.letters.length);
    $('#statFavs').textContent = String(state.favStories.size + state.favLetters.size);
    $('#statDrafts').textContent = String(state.drafts.length);
  }

  /* ---------------- 提示 / 弹窗 / 加载 ---------------- */
  let toastTimer = null;
  function toast(msg, ms) {
    const el = $('#toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, ms || 2200);
  }

  function openModal(html) {
    $('#modal').innerHTML = html;
    $('#overlay').hidden = false;
  }
  function closeModal() {
    $('#overlay').hidden = true;
    $('#modal').innerHTML = '';
  }
  function loading(text, ms, done) {
    $('#loadingText').textContent = text || '请稍候…';
    $('#loading').hidden = false;
    setTimeout(() => {
      $('#loading').hidden = true;
      if (done) done();
    }, ms || 1200);
  }
  function showError(title, desc, retryAct) {
    state.pendingRetry = retryAct || null;
    openModal(
      '<div class="modal-icon">' + icon('i-info') + '</div>' +
      '<h2>' + esc(title) + '</h2><p>' + esc(desc) + '</p>' +
      '<div class="modal-actions row">' +
      (retryAct ? '<button class="btn btn-outline" data-modal-act="retry">重新尝试</button>' : '') +
      '<button class="btn btn-primary" data-modal-act="close">我知道了</button></div>'
    );
  }

  /* ---------------- 首次引导 ---------------- */
  function startOnboarding() {
    const steps = [
      {
        title: '在这里，安心表达',
        body: '慢邮局采用匿名书信机制。你可以写下心事或录一段声音，默认只有你和回信者可见。',
        icon: 'i-shield'
      },
      {
        title: '如何收到回信',
        body: '寄出后，陌生用户会随机为你回信；若暂时没有真人回信，也会有标识清晰的智能陪伴回复，您也可以选择继续等待真人回复。通常24小时内送达。',
        icon: 'i-envelope-open'
      },
      {
        title: '如何阅读与回应',
        body: '故事信箱里的信件，都经过授权、审核和隐私脱敏。读完之后，你可以写一封回信，让对方知道有人听见。',
        icon: 'i-book'
      }
    ];
    let i = 0;
    function render() {
      const s = steps[i];
      openModal(
        '<div class="modal-icon">' + icon(s.icon) + '</div>' +
        '<h2>' + esc(s.title) + '</h2><p>' + esc(s.body) + '</p>' +
        '<div class="modal-list"><div>' + icon('i-check') + '<span>不要求填写真实姓名或手机号</span></div>' +
        '<div>' + icon('i-check') + '<span>私密倾诉内容不会被自动公开</span></div></div>' +
        '<div class="modal-actions row">' +
        (i > 0 ? '<button class="btn btn-outline" data-modal-act="onboard-prev">上一步</button>' : '') +
        '<button class="btn btn-primary" data-modal-act="onboard-next">' + (i === steps.length - 1 ? '开始体验' : '下一步 ' + (i + 1) + '/3') + '</button>' +
        '</div>'
      );
    }
    window.__onboard = {
      next: function () { if (i < steps.length - 1) { i++; render(); } else { closeModal(); state.onboarded = true; doNavigate('home', { tab: true }); } },
      prev: function () { if (i > 0) { i--; render(); } }
    };
    render();
  }

  /* ---------------- 草稿 ---------------- */
  function saveDraft() {
    let type = null, content = null, label = '', storyId = null;
    if (state.current === 'compose-text') {
      content = $('#composeText').value.trim();
      if (!content) { toast('还没有内容可以保存'); return false; }
      type = '文字倾诉'; label = content.slice(0, 30);
      $('#composeText').value = '';
    } else if (state.current === 'reply') {
      content = $('#replyText').value.trim();
      if (!content) { toast('还没有内容可以保存'); return false; }
      type = '故事回信'; label = content.slice(0, 30); storyId = state.currentStoryId;
      $('#replyText').value = '';
    } else if (state.current === 'compose-voice') {
      if (state.voiceState !== 'recorded') { toast('还没有录好的心事可以保存'); return false; }
      type = '语音倾诉'; label = '一段 ' + formatTime(state.voiceSeconds) + ' 的录音';
      content = $('#transcriptText').value.trim();
      resetVoice();
    } else {
      toast('当前页面无需保存草稿'); return false;
    }
    state.drafts.push({
      id: 'D' + Date.now(), type: type, label: label, time: '刚刚', content: content,
      share: state.share, moods: Array.from(state.moods), replyPref: state.replyPref,
      storyId: storyId, voiceSeconds: type === '语音倾诉' ? state.voiceSeconds : 0
    });
    updateBadges();
    renderDraftList();
    toast('草稿已保存');
    return true;
  }

  function showDraftModal() {
    openModal(
      '<div class="modal-icon">' + icon('i-save') + '</div>' +
      '<h2>这封信还没有寄出</h2><p>要先把当前内容保存为草稿吗？下次回来可以继续编辑。</p>' +
      '<div class="modal-actions"><button class="btn btn-primary btn-block" data-modal-act="draft-save">保存草稿</button>' +
      '<button class="btn btn-outline btn-block" data-modal-act="draft-keep">继续编辑</button>' +
      '<button class="btn btn-text btn-block" data-modal-act="draft-drop">放弃这封信</button></div>'
    );
  }

  /* ---------------- 信件列表 ---------------- */
  function renderLetters() {
    const list = state.letters.filter((l) => {
      if (state.mailFilter === 'unread') return l.unread;
      if (state.mailFilter === 'read') return !l.unread;
      return true;
    });
    $('#letterList').innerHTML = list.map((l) => {
      const human = l.source === 'human';
      return '<button class="letter-item ' + (l.unread ? 'unread' : '') + '" data-letter="' + l.id + '">' +
        '<div class="letter-item-top"><span class="source-pill ' + (human ? 'human' : 'ai') + '">' +
        (human ? '来自一位陌生朋友' : '智能陪伴回复') + '</span><span class="meta-time">' + esc(l.time) + '</span></div>' +
        '<h3>' + esc(l.title) + '</h3><p>' + esc(l.preview) + '</p>' +
        '<div class="letter-item-foot"><span>' + (l.audio ? '含语音回信' : '文字回信') + '</span>' +
        '<span class="read-state">' + (l.unread ? '未读 · 点击查看' : '已读') + '</span></div></button>';
    }).join('');
    $('#mailEmpty').hidden = list.length > 0;
  }

  function openLetter(id) {
    const l = state.letters.find((x) => x.id === id);
    if (!l) return;
    l.unread = false;
    state.currentLetterId = id;
    $('#letterSource').className = 'source-pill ' + (l.source === 'human' ? 'human' : 'ai');
    $('#letterSource').textContent = l.source === 'human' ? '来自一位陌生朋友' : '智能陪伴回复';
    $('#letterTime').textContent = l.time;
    $('#letterDetailTitle').textContent = l.title;
    $('#letterDetailBody').innerHTML = l.body.map((p) => '<p>' + esc(p) + '</p>').join('');
    $('#letterDetailSign').textContent = '—— ' + l.sign;
    $('#letterAudioCard').hidden = !l.audio;
    navigate('letter-detail');
    renderLetters();
    updateBadges();
  }

  /* ---------------- 故事列表 ---------------- */
  function renderStories() {
    let list = state.stories.filter((s) => {
      const okCat = state.storyFilter === '全部' || s.category === state.storyFilter;
      const q = state.storyQuery.trim();
      const okQ = !q || (s.title + s.preview + s.tags.join('') + s.category).indexOf(q) !== -1;
      return okCat && okQ;
    });
    if (state.storySort === 'random') list = list.slice().sort(() => Math.random() - 0.5);
    const shown = list.slice(0, state.storyLimit);
    $('#storyList').innerHTML = shown.map((s) =>
      '<button class="story-card tone-' + s.tone + '" data-story="' + s.id + '">' +
      '<div class="story-card-head"><span class="story-card-no">' + esc(s.no) + '</span>' +
      '<span class="story-mood-tag">' + esc(s.category) + '</span></div>' +
      '<h3>《' + esc(s.title) + '》</h3><p>' + esc(s.preview) + '</p>' +
      '<div class="story-card-tags">' + s.tags.map((t) => '<span>' + esc(t) + '</span>').join('') + '</div>' +
      '<div class="story-card-foot"><span>' + esc(s.date) + ' · 匿名来信</span>' + icon('i-arrow', 'icon-sm') + '</div></button>'
    ).join('');
    $('#storyEmpty').hidden = shown.length > 0;
    $('#loadMore').hidden = shown.length >= list.length || list.length === 0;
    $('#loadMore').textContent = '上滑加载更多故事（还有 ' + Math.max(0, list.length - shown.length) + ' 封）';
  }

  function openStory(id) {
    const s = state.stories.find((x) => x.id === id);
    if (!s) return;
    state.currentStoryId = id;
    $('#storyDetailMeta').innerHTML =
      '<span>' + esc(s.no) + '</span><span>' + esc(s.date) + '</span>' + s.tags.map((t) => '<span>' + esc(t) + '</span>').join('');
    $('#storyDetailTitle').textContent = '《' + s.title + '》';
    $('#storyDetailBody').innerHTML = s.body.map((p) => '<p>' + esc(p) + '</p>').join('');
    $('#storyDetailSign').textContent = '—— 匿名来信 ' + s.no;
    updateStoryFavBtn();
    navigate('story-detail');
  }

  function updateStoryFavBtn() {
    const on = state.currentStoryId && state.favStories.has(state.currentStoryId);
    $$('[data-action="favorite-story"]').forEach((b) => {
      b.style.color = on ? 'var(--clay)' : '';
    });
    $('#storyFavBtn').style.color = on ? 'var(--clay)' : '';
  }

  /* ---------------- 我的信件 / 回信 / 收藏 / 草稿 ---------------- */
  function renderSentLetters() {
    $('#sentLetterList').innerHTML = state.sentLetters.map((s) =>
      '<button class="sent-letter-card" data-sentletter="' + s.id + '">' +
      '<div class="sent-card-top"><span class="source-pill human">我寄出的信</span><span class="meta-time">' + esc(s.date) + '</span></div>' +
      '<h3>《' + esc(s.title) + '》</h3>' +
      '<p>' + esc(s.body.join(' ').slice(0, 90)) + (s.body.join(' ').length > 90 ? '…' : '') + '</p>' +
      '<div class="sent-card-foot"><span>' + esc(s.type) + '倾诉 · ' + esc(s.mood || '未标记') + '</span>' + icon('i-arrow', 'icon-sm') + '</div></button>'
    ).join('');
    $('#sentLetterEmpty').hidden = state.sentLetters.length > 0;
  }

  function openSentLetter(id) {
    const s = state.sentLetters.find((x) => x.id === id);
    if (!s) return;
    $('#sentDetailDate').textContent = s.date;
    $('#sentDetailTitle').textContent = '《' + s.title + '》';
    $('#sentDetailBody').innerHTML = s.body.map((p) => '<p>' + esc(p) + '</p>').join('');
    $('#sentDetailSign').textContent = '—— 写于 ' + s.date;
    navigate('sent-detail');
  }

  function renderMyReplies() {
    $('#myReplyList').innerHTML = state.letters.map((l) => {
      const human = l.source === 'human';
      return '<button class="letter-item" data-letter="' + l.id + '">' +
        '<div class="letter-item-top"><span class="source-pill ' + (human ? 'human' : 'ai') + '">' +
        (human ? '来自一位陌生朋友' : '智能陪伴回复') + '</span><span class="meta-time">' + esc(l.time) + '</span></div>' +
        '<h3>' + esc(l.title) + '</h3><p>' + esc(l.preview) + '</p>' +
        '<div class="letter-item-foot"><span>' + (l.audio ? '含语音回信' : '文字回信') + '</span>' +
        '<span class="read-state">查看原文</span></div></button>';
    }).join('');
    $('#myReplyEmpty').hidden = state.letters.length > 0;
  }

  function renderFavList() {
    if (state.favFilter === 'story') {
      const list = state.stories.filter((s) => state.favStories.has(s.id));
      $('#favList').innerHTML = list.map((s) =>
        '<button class="fav-card" data-story="' + s.id + '">' +
        '<div class="fav-card-stripe tone-' + s.tone + '"></div>' +
        '<div class="fav-card-body"><span class="fav-kind">故事 · ' + esc(s.category) + '</span>' +
        '<h3>《' + esc(s.title) + '》</h3><p>' + esc(s.preview) + '</p>' +
        '<div class="fav-card-foot"><span>' + esc(s.no) + ' · ' + esc(s.date) + '</span>' + icon('i-arrow', 'icon-sm') + '</div></div></button>'
      ).join('');
      $('#favEmpty').hidden = list.length > 0;
    } else {
      const list = state.letters.filter((l) => state.favLetters.has(l.id));
      $('#favList').innerHTML = list.map((l) =>
        '<button class="fav-card" data-letter="' + l.id + '">' +
        '<div class="fav-card-stripe tone-paper"></div>' +
        '<div class="fav-card-body"><span class="fav-kind">' + (l.source === 'human' ? '真人回信' : '智能陪伴回复') + '</span>' +
        '<h3>《' + esc(l.title) + '》</h3><p>' + esc(l.preview) + '</p>' +
        '<div class="fav-card-foot"><span>' + esc(l.time) + '</span>' + icon('i-arrow', 'icon-sm') + '</div></div></button>'
      ).join('');
      $('#favEmpty').hidden = list.length > 0;
    }
  }

  function renderDraftList() {
    $('#draftList').innerHTML = state.drafts.map((d) =>
      '<button class="draft-card" data-draft="' + d.id + '">' +
      '<div class="draft-card-top"><span class="fav-kind">' + esc(d.type) + '</span><span class="meta-time">' + esc(d.time) + '</span></div>' +
      '<h3>' + esc(d.label) + '</h3><p>' + esc((d.content || '').slice(0, 70)) + ((d.content || '').length > 70 ? '…' : '') + '</p>' +
      '<div class="draft-card-foot"><span>点击继续编辑</span>' + icon('i-arrow', 'icon-sm') + '</div></button>'
    ).join('');
    $('#draftEmpty').hidden = state.drafts.length > 0;
  }

  function openDraft(id) {
    const d = state.drafts.find((x) => x.id === id);
    if (!d) { toast('这份草稿不存在'); return; }
    if (d.type === '文字倾诉') {
      $('#composeText').value = d.content || '';
      $('#composeCount').textContent = (d.content || '').length + ' / 1000';
      state.moods = new Set(d.moods || []);
      $$('#moodChips .chip').forEach((c) => c.classList.toggle('selected', state.moods.has(c.dataset.mood)));
      state.share = d.share || 'private';
      const sr = $('input[name="share"][value="' + state.share + '"]'); if (sr) sr.checked = true;
      $$('.radio-card[data-share]').forEach((r) => r.classList.toggle('checked', r.dataset.share === state.share));
      state.replyPref = d.replyPref || 'accept';
      const pr = $('input[name="replyPref"][value="' + state.replyPref + '"]'); if (pr) pr.checked = true;
      $$('.radio-card[data-replypref]').forEach((r) => r.classList.toggle('checked', r.dataset.replypref === state.replyPref));
      navigate('compose-text', { force: true });
    } else if (d.type === '故事回信') {
      if (d.storyId) {
        const s = state.stories.find((x) => x.id === d.storyId);
        if (s) { $('#originTitle').textContent = '《' + s.title + '》'; $('#originPreview').textContent = s.preview; }
      }
      $('#replyText').value = d.content || '';
      $('#replyCount').textContent = (d.content || '').length + ' / 500';
      navigate('reply', { force: true });
    } else if (d.type === '语音倾诉') {
      state.voiceSeconds = d.voiceSeconds || 0;
      state.voiceState = 'recorded';
      $('#transcriptText').value = d.content || '';
      $('#voiceTimer').textContent = formatTime(state.voiceSeconds);
      setVoiceUI();
      navigate('compose-voice', { force: true });
    }
    state.drafts = state.drafts.filter((x) => x.id !== id);
    updateBadges();
    toast('已载入草稿，可继续编辑');
  }

  function openThread(letterId) {
    const l = state.letters.find((x) => x.id === (letterId || state.currentLetterId));
    if (!l) { toast('请先打开一封回信'); return; }
    state.currentLetterId = l.id;
    const orig = state.sentLetters.find((x) => x.id === l.originalId) || state.sentLetters[0];
    $('#threadOriginalTitle').textContent = orig ? '《' + orig.title + '》' : '《我写下的一封信》';
    $('#threadOriginalBody').innerHTML = orig
      ? orig.body.map((p) => '<p>' + esc(p) + '</p>').join('')
      : '<p>' + esc(l.preview) + '</p>';
    $('#threadOriginalMeta').textContent = orig
      ? orig.date + ' · ' + orig.type + '倾诉 · ' + (orig.mood || '未标记') + ' · ' + (orig.replyPref === 'human' ? '始终等待真人回复' : '可接受智能陪伴回复')
      : '';
    $('#threadSource').className = 'source-pill ' + (l.source === 'human' ? 'human' : 'ai');
    $('#threadSource').textContent = l.source === 'human' ? '来自一位陌生朋友' : '智能陪伴回复';
    $('#threadTime').textContent = l.time;
    $('#threadReplyBody').innerHTML = l.body.map((p) => '<p>' + esc(p) + '</p>').join('');
    $('#threadReplySign').textContent = '—— ' + l.sign;
    navigate('thread-detail');
  }

  /* ---------------- 语音 ---------------- */
  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return m + ':' + s;
  }
  function setVoiceUI() {
    const st = state.voiceState;
    $('#voiceWave').hidden = !(st === 'recording' || st === 'paused');
    $('#voiceWave').classList.toggle('paused', st === 'paused');
    $('#voiceTimer').hidden = !(st === 'recording' || st === 'paused');
    $('#voiceControls').hidden = st !== 'recorded';
    $('#voiceRecordingControls').hidden = !(st === 'recording' || st === 'paused');
    $('#transcriptToggle').hidden = st !== 'recorded';
    $('#recordBtn').classList.toggle('recording', st === 'recording');
    if (st === 'idle') $('#voiceStatus').textContent = '点击开始录音';
    else if (st === 'recording') $('#voiceStatus').textContent = '正在录音…';
    else if (st === 'paused') $('#voiceStatus').textContent = '已暂停';
    else if (st === 'recorded') $('#voiceStatus').textContent = '录音已完成';
    else if (st === 'uploading') $('#voiceStatus').textContent = '正在上传…';
    const pauseBtn = $('[data-action="voice-pause"]');
    if (pauseBtn) pauseBtn.innerHTML = st === 'paused' ? icon('i-play', 'icon-sm') + ' 继续录音' : icon('i-pause', 'icon-sm') + ' 暂停';
  }
  function startVoiceTimer() {
    clearInterval(state.voiceTimer);
    state.voiceTimer = setInterval(() => {
      if (state.voiceState === 'recording') {
        state.voiceSeconds++;
        $('#voiceTimer').textContent = formatTime(state.voiceSeconds);
        if (state.voiceSeconds >= 180) stopVoice();
      }
    }, 1000);
  }
  function beginRecording() {
    state.voiceState = 'recording';
    state.voiceSeconds = 0;
    $('#voiceTimer').textContent = '00:00';
    $('#transcriptBox').hidden = true;
    $('#transcriptText').value = '';
    startVoiceTimer();
    setVoiceUI();
  }
  function pauseVoice() {
    state.voiceState = state.voiceState === 'paused' ? 'recording' : 'paused';
    setVoiceUI();
  }
  function stopVoice() {
    clearInterval(state.voiceTimer);
    state.voiceState = 'recorded';
    setVoiceUI();
    if (state.voiceSeconds < 1) toast('录音时间太短，请重新录制');
  }
  function resetVoice() {
    clearInterval(state.voiceTimer);
    state.voiceState = 'idle';
    state.voiceSeconds = 0;
    $('#voiceTimer').textContent = '00:00';
    $('#transcriptBox').hidden = true;
    setVoiceUI();
  }

  /* ---------------- 提交 ---------------- */
  function confirmSubmitLetter() {
    const text = $('#composeText').value.trim();
    if (!text) { toast('先写下想表达的话吧'); $('#composeText').focus(); return; }
    const isPublic = state.share === 'public';
    openModal(
      '<div class="modal-icon">' + icon('i-envelope') + '</div>' +
      '<h2>确认寄出这封信？</h2>' +
      '<p>内容摘要：<strong>' + esc(text.slice(0, 60)) + (text.length > 60 ? '…' : '') + '</strong></p>' +
      '<p>分享方式：<strong>' + (isPublic ? '匿名分享到故事信箱' : '仅自己与回信者可见') + '</strong></p>' +
      '<p>回信偏好：<strong>' + (state.replyPref === 'human' ? '始终等待真人回复' : '可以接受智能陪伴回复') + '</strong></p>' +
      (isPublic ? '<p>你已主动选择公开。内容将先经过审核与隐私脱敏，再进入故事信箱。</p>' : '<p>你的倾诉内容默认保持私密，不会被自动公开。</p>') +
      '<div class="modal-actions row"><button class="btn btn-outline" data-modal-act="close">再改一改</button>' +
      '<button class="btn btn-primary" data-modal-act="confirm-letter">确认寄出</button></div>'
    );
  }
  function submitLetter() {
    closeModal();
    loading('正在寄出…', 1300, () => {
      const text = $('#composeText').value.trim();
      const pref = state.replyPref;
      state.sentLetters.unshift({
        id: 'SE' + Date.now(), title: text.slice(0, 14) + (text.length > 14 ? '…' : ''),
        date: '刚刚', type: '文字', body: text.split('\n').map((x) => x.trim()).filter(Boolean),
        mood: Array.from(state.moods).join('/') || '未标记', share: state.share,
        replyPref: pref, replyId: null
      });
      $('#composeText').value = '';
      state.moods.clear();
      $$('#moodChips .chip').forEach((c) => c.classList.remove('selected'));
      state.share = 'private';
      $('input[name="share"][value="private"]').checked = true;
      $$('.radio-card[data-share]').forEach((r) => r.classList.toggle('checked', r.dataset.share === 'private'));
      state.replyPref = 'accept';
      const pr = $('input[name="replyPref"][value="accept"]'); if (pr) pr.checked = true;
      $$('.radio-card[data-replypref]').forEach((r) => r.classList.toggle('checked', r.dataset.replypref === 'accept'));
      renderSentLetters();
      showSuccess('letter', pref);
    });
  }
  function submitVoice() {
    if (state.voiceState !== 'recorded') { toast('请先录制一段心事'); return; }
    if (!navigator.onLine) {
      showError('语音上传失败', '网络连接似乎不太稳定，录音已为你保留，可以稍后重试。', 'retry-voice');
      return;
    }
    loading('正在上传语音…', 1400, () => {
      const transcript = $('#transcriptText').value.trim();
      state.sentLetters.unshift({
        id: 'SE' + Date.now(), title: '一段说出口的心事', date: '刚刚', type: '语音',
        body: transcript ? transcript.split('\n').map((x) => x.trim()).filter(Boolean) : ['（语音倾诉 · ' + formatTime(state.voiceSeconds) + '）'],
        mood: '未标记', share: 'private', replyPref: 'accept', replyId: null
      });
      resetVoice();
      renderSentLetters();
      showSuccess('letter');
    });
  }
  function submitReply() {
    const text = $('#replyText').value.trim();
    if (!text) { toast('写点什么再寄出吧'); $('#replyText').focus(); return; }
    loading('正在寄出回信…', 1200, () => {
      $('#replyText').value = '';
      showSuccess('reply');
    });
  }
  function showSuccess(type, pref) {
    state.successType = type;
    const effectivePref = pref || state.replyPref;
    if (type === 'letter') {
      $('#successTitle').textContent = '你的心事已经寄出。';
      $('#successSub').textContent = '感谢你愿意表达，也感谢你愿意认真倾听。';
      $('#successExtra').hidden = false;
      $('#successExtraText').textContent = effectivePref === 'human'
        ? '你选择了始终等待真人回复，我们将在24小时内为你带来一份来自陌生用户的回信，请耐心等候。'
        : '我们将在24小时内为你带来一份回应。回信可能来自陌生用户，或标识明确的智能陪伴回复。';
    } else {
      $('#successTitle').textContent = '你的回应已经送达。';
      $('#successSub').textContent = '感谢你愿意表达，也感谢你愿意认真倾听。';
      $('#successExtra').hidden = true;
    }
    navigate('success', { force: true });
  }

  /* ---------------- 我的 / 帮助 ---------------- */
  function showFavorites() {
    const fav = state.stories.filter((s) => state.favStories.has(s.id));
    if (!fav.length && !state.favLetters.size) { toast('还没有收藏，去故事里看看吧'); return; }
    openModal(
      '<div class="modal-icon">' + icon('i-heart') + '</div><h2>我的收藏</h2>' +
      '<p>你收藏的' + (fav.length ? '故事与回信' : '回信') + '会一直留在这里。</p>' +
      '<div class="modal-list">' + fav.map((s) =>
        '<div>' + icon('i-book') + '<span><strong>' + esc(s.title) + '</strong><br>' + esc(s.no) + ' · ' + esc(s.date) + '</span></div>'
      ).join('') + '</div>' +
      '<div class="modal-actions"><button class="btn btn-primary btn-block" data-modal-act="close">知道了</button>' +
      (fav.length ? '<button class="btn btn-outline btn-block" data-modal-act="go-fav-story" data-id="' + fav[0].id + '">阅读第一篇收藏</button>' : '') +
      '</div>'
    );
  }
  function showDrafts() {
    if (!state.drafts.length) { toast('还没有草稿，写信时可以随时保存'); return; }
    openModal(
      '<div class="modal-icon">' + icon('i-edit') + '</div><h2>我的草稿</h2><p>继续编辑尚未寄出的内容。</p>' +
      '<div class="modal-list">' + state.drafts.map((d, i) =>
        '<div>' + icon('i-save') + '<span><strong>' + esc(d.type) + ' · ' + esc(d.time) + '</strong><br>' + esc(d.label) + '…</span></div>'
      ).join('') + '</div>' +
      '<div class="modal-actions"><button class="btn btn-primary btn-block" data-modal-act="close">返回</button>' +
      '<button class="btn btn-outline btn-block" data-modal-act="clear-drafts">清空草稿箱</button></div>'
    );
  }
  function showPrivacy() {
    openModal(
      '<div class="modal-icon">' + icon('i-shield') + '</div><h2>隐私与安全</h2>' +
      '<div class="modal-list">' +
      '<div>' + icon('i-check') + '<span><strong>匿名机制：</strong>不展示真实姓名、手机号等个人信息。</span></div>' +
      '<div>' + icon('i-check') + '<span><strong>默认私密：</strong>倾诉内容仅用于本次回信服务，不自动公开。</span></div>' +
      '<div>' + icon('i-check') + '<span><strong>主动授权：</strong>只有你选择分享，内容经审核与脱敏后才进入故事信箱。</span></div>' +
      '<div>' + icon('i-check') + '<span><strong>清晰标识：</strong>真人同辈回信与智能陪伴回复会明确区分。</span></div>' +
      '<div>' + icon('i-check') + '<span><strong>情绪安全：</strong>高风险内容不会仅依靠 AI 回复，将由专业人员复核并提供支持提示。</span></div>' +
      '</div><p>你可以在「我的」中查看和管理信件与收藏记录。</p>' +
      '<div class="modal-actions"><button class="btn btn-primary btn-block" data-modal-act="close">我已了解</button></div>'
    );
  }
  function showHelp() {
    openModal(
      '<div class="modal-icon">' + icon('i-info') + '</div><h2>使用帮助</h2>' +
      '<div class="modal-list">' +
      '<div>' + icon('i-pen') + '<span><strong>放信：</strong>在首页选择文字或语音，写下或说出心事。</span></div>' +
      '<div>' + icon('i-envelope-open') + '<span><strong>收信：</strong>24 小时内回到信箱查看回应。</span></div>' +
      '<div>' + icon('i-book') + '<span><strong>读故事：</strong>在故事信箱阅读、搜索、分类浏览。</span></div>' +
      '<div>' + icon('i-heart') + '<span><strong>回应：</strong>读完故事可写一封回信，也可以收藏。</span></div>' +
      '</div><p>底部导航可随时在首页、信箱、故事、我的之间切换。</p>' +
      '<div class="modal-actions"><button class="btn btn-primary btn-block" data-modal-act="close">知道了</button>' +
      '<button class="btn btn-text btn-block" data-modal-act="demo-states">查看状态演示</button></div>'
    );
  }
  function showStateDemo() {
    openModal(
      '<div class="modal-icon">' + icon('i-info') + '</div><h2>状态演示</h2>' +
      '<p>原型内已实现以下状态，点击可查看效果。</p>' +
      '<div class="modal-actions">' +
      '<button class="btn btn-outline btn-block" data-modal-act="demo-empty">暂无回信</button>' +
      '<button class="btn btn-outline btn-block" data-modal-act="demo-network">网络连接失败</button>' +
      '<button class="btn btn-outline btn-block" data-modal-act="demo-upload">语音上传失败</button>' +
      '<button class="btn btn-outline btn-block" data-modal-act="demo-expired">登录状态失效</button>' +
      '<button class="btn btn-outline btn-block" data-modal-act="demo-draftsaved">草稿保存成功</button>' +
      '<button class="btn btn-outline btn-block" data-modal-act="demo-submitfail">提交失败</button>' +
      '</div><div class="modal-actions"><button class="btn btn-text btn-block" data-modal-act="close">返回</button></div>'
    );
  }

  /* ---------------- 扫码连接线下装置 ---------------- */
  function resetScanUI() {
    clearTimeout(state.scanTimer);
    $('#scanPlaceholder').hidden = false;
    $('#scanDetected').hidden = true;
    $('#scanTip').textContent = '请将手机对准慢邮局线下装置上显示的二维码';
    const btn = $('#scanSimulateBtn');
    btn.disabled = false;
    btn.innerHTML = icon('i-scan', 'icon-sm') + ' 模拟扫描装置二维码';
  }
  function startScan() {
    resetScanUI();
    navigate('scan');
  }
  function simulateScan() {
    const btn = $('#scanSimulateBtn');
    btn.disabled = true;
    btn.innerHTML = '正在识别二维码…';
    $('#scanTip').textContent = '正在识别，请保持手机稳定…';
    state.scanTimer = setTimeout(() => {
      $('#scanPlaceholder').hidden = true;
      $('#scanDetected').hidden = false;
      $('#scanTip').textContent = '识别成功，正在连接线下装置…';
      state.scanTimer = setTimeout(() => {
        state.deviceConnected = true;
        resetScanUI();
        navigate('device-connected', { force: true });
        toast('已连接慢邮局线下装置');
      }, 900);
    }, 1000);
  }
  function disconnectDevice() {
    state.deviceConnected = false;
    toast('已断开线下装置连接');
    navigate('home', { tab: true });
  }
  function showScanHelp() {
    openModal(
      '<div class="modal-icon">' + icon('i-device') + '</div><h2>如何连接线下装置</h2>' +
      '<div class="modal-list">' +
      '<div>' + icon('i-check') + '<span>打开慢邮局线下装置，屏幕会显示一个登录二维码。</span></div>' +
      '<div>' + icon('i-check') + '<span>在首页右上角点「扫一扫」，将二维码对准取景框。</span></div>' +
      '<div>' + icon('i-check') + '<span>识别后即可登录你的匿名账号，在装置上写信、录音和投递。</span></div>' +
      '<div>' + icon('i-check') + '<span>装置上的操作会同步到你的账号，回到手机也能继续查看。</span></div>' +
      '</div><p>扫码登录不会获取你的真实身份信息。</p>' +
      '<div class="modal-actions"><button class="btn btn-primary btn-block" data-modal-act="close">我知道了</button></div>'
    );
  }

  /* ---------------- 事件委托 ---------------- */
  document.addEventListener('click', function (e) {
    const t = e.target;

    // 版本选择卡片（启动页 / 切换入口）
    const modeCard = t.closest('[data-mode]');
    if (modeCard) { chooseMode(modeCard.dataset.mode); return; }

    // 弹窗动作
    const ma = t.closest('[data-modal-act]');
    if (ma) {
      const act = ma.dataset.modalAct;
      if (act === 'close') closeModal();
      else if (act === 'retry') { const r = state.pendingRetry; closeModal(); if (r === 'submit') submitLetter(); else if (r === 'voice') submitVoice(); else toast('请重试'); }
      else if (act === 'onboard-next') window.__onboard.next();
      else if (act === 'onboard-prev') window.__onboard.prev();
      else if (act === 'start-onboard') { closeModal(); startOnboarding(); }
      else if (act === 'skip-onboard') { closeModal(); state.onboarded = true; doNavigate('home', { tab: true }); }
      else if (act === 'go-mailbox') { closeModal(); doNavigate('mailbox', { tab: true }); }
      else if (act === 'confirm-clear') { if (window.__confirmClear) window.__confirmClear(); }
      else if (act === 'grant-mic') { state.micGranted = true; closeModal(); beginRecording(); }
      else if (act === 'confirm-logout') { closeModal(); state.onboarded = false; doNavigate('welcome', { tab: true }); toast('已退出登录'); }
      else if (act === 'confirm-letter') submitLetter();
      else if (act === 'draft-save') { saveDraft(); applyPendingNav(); }
      else if (act === 'draft-keep') { state.pendingNav = null; closeModal(); }
      else if (act === 'draft-drop') { if (state.current === 'compose-text') $('#composeText').value = ''; if (state.current === 'reply') $('#replyText').value = ''; resetVoice(); applyPendingNav(); }
      else if (act === 'go-fav-story') { closeModal(); openStory(ma.dataset.id); }
      else if (act === 'clear-drafts') { state.drafts = []; updateBadges(); closeModal(); renderDraftList(); toast('草稿箱已清空'); }
      else if (act === 'clear-drafts-page-confirm') { state.drafts = []; updateBadges(); closeModal(); renderDraftList(); toast('草稿箱已清空'); }
      else if (act === 'demo-states') showStateDemo();
      else if (act === 'demo-empty') { closeModal(); state.mailFilter = 'unread'; state.letters.forEach((l) => { l.unread = false; }); $$('#mailSeg .seg').forEach((s) => s.classList.toggle('active', s.dataset.mailFilter === 'unread')); renderLetters(); updateBadges(); doNavigate('mailbox', { tab: true }); toast('已展示空状态'); }
      else if (act === 'demo-network') showError('网络连接失败', '暂时无法连接到慢邮局，请检查网络后重试。', 'retry-network');
      else if (act === 'demo-upload') showError('语音上传失败', '录音已保留在本地，可以稍后重新投递。', 'retry-voice');
      else if (act === 'demo-expired') showError('登录状态失效', '为了安全起见，请重新进入慢邮局。');
      else if (act === 'demo-draftsaved') toast('草稿保存成功');
      else if (act === 'demo-submitfail') showError('提交失败', '信件暂时没能寄出，内容已为你保留，请重新尝试。', 'submit');
      return;
    }

    // 遮罩点击关闭
    if (t.id === 'overlay') { closeModal(); return; }

    // 返回
    if (t.closest('[data-back]')) { goBack(); return; }

    // 信箱分类
    const mf = t.closest('[data-mail-filter]');
    if (mf) {
      state.mailFilter = mf.dataset.mailFilter;
      $$('#mailSeg .seg').forEach((s) => s.classList.toggle('active', s === mf));
      renderLetters();
      return;
    }

    // 故事分类
    const sf = t.closest('[data-story-filter]');
    if (sf) {
      state.storyFilter = sf.dataset.storyFilter;
      state.storyLimit = 4;
      $$('#storySeg .seg').forEach((s) => s.classList.toggle('active', s === sf));
      renderStories();
      return;
    }

    // 收藏分类
    const ff = t.closest('[data-fav-filter]');
    if (ff) {
      state.favFilter = ff.dataset.favFilter;
      $$('#favSeg .seg').forEach((s) => s.classList.toggle('active', s === ff));
      renderFavList();
      return;
    }

    // 心情标签
    const mood = t.closest('[data-mood]');
    if (mood) {
      const v = mood.dataset.mood;
      if (state.moods.has(v)) { state.moods.delete(v); mood.classList.remove('selected'); }
      else { state.moods.add(v); mood.classList.add('selected'); }
      return;
    }

    // 回信引导语
    const prompt = t.closest('.prompt-chip');
    if (prompt) {
      const ta = $('#replyText');
      const add = prompt.textContent.trim();
      ta.value = ta.value ? ta.value.replace(/\s+$/, '') + '\n' + add : add;
      $('#replyCount').textContent = ta.value.length + ' / 500';
      return;
    }

    // 寄出的信件卡片
    const sl = t.closest('[data-sentletter]');
    if (sl) { openSentLetter(sl.dataset.sentletter); return; }

    // 草稿卡片
    const dr = t.closest('[data-draft]');
    if (dr) { openDraft(dr.dataset.draft); return; }

    // 故事卡片（首页精选 / 故事列表 / 收藏）
    const story = t.closest('[data-story]');
    if (story) { openStory(story.dataset.story); return; }

    // 信件卡片
    const letter = t.closest('[data-letter]');
    if (letter) { openLetter(letter.dataset.letter); return; }

    // 导航
    const nav = t.closest('[data-nav]');
    if (nav) { navigate(nav.dataset.nav, { tab: true }); return; }

    // 跳转
    const go = t.closest('[data-go]');
    if (go) {
      const dest = go.dataset.go;
      if (dest === 'home' && state.current === 'welcome' && !state.onboarded) {
        openModal(
          '<div class="modal-icon">' + icon('i-shield') + '</div><h2>关于你的隐私</h2>' +
          '<p>慢邮局是一个匿名书信空间。开始之前，想先让你知道：</p>' +
          '<div class="modal-list"><div>' + icon('i-check') + '<span>不需要填写真实姓名和手机号。</span></div>' +
          '<div>' + icon('i-check') + '<span>心事默认私密，只有你和回信者可见。</span></div>' +
          '<div>' + icon('i-check') + '<span>只有你主动选择分享，内容才会进入故事信箱。</span></div></div>' +
          '<div class="modal-actions"><button class="btn btn-primary btn-block" data-modal-act="start-onboard">知道了，继续</button>' +
          '<button class="btn btn-text btn-block" data-modal-act="skip-onboard">先看看</button></div>'
        );
      } else if (state.current === 'welcome' && dest === 'home') {
        navigate(dest, { tab: true });
      } else {
        navigate(dest);
      }
      return;
    }

    // 动作
    const actEl = t.closest('[data-action]');
    if (actEl) {
      const a = actEl.dataset.action;
      switch (a) {
        case 'privacy-note': showPrivacy(); break;
        case 'brand-info': navigate('about'); break;
        case 'switch-mode':
          ttsStop(true);
          disarmElder();
          clearStoredMode();
          applyMode('');
          state.stack = ['mode-select'];
          doNavigate('mode-select', { tab: true });
          break;
        case 'scan': startScan(); break;
        case 'scan-simulate': simulateScan(); break;
        case 'scan-help': showScanHelp(); break;
        case 'device-disconnect': disconnectDevice(); break;
        case 'notifications':
          openModal(
            '<div class="modal-icon">' + icon('i-bell') + '</div><h2>消息提醒</h2>' +
            '<p>你有 <strong>' + state.letters.filter((l) => l.unread).length + '</strong> 封回信还没有读。</p>' +
            '<p>最新一封：《' + esc(state.letters.find((l) => l.unread) ? state.letters.find((l) => l.unread).title : '暂无') + '》</p>' +
            '<div class="modal-actions"><button class="btn btn-primary btn-block" data-modal-act="go-mailbox">去信箱看看</button>' +
            '<button class="btn btn-text btn-block" data-modal-act="close">稍后再说</button></div>'
          );
          break;
        case 'save-draft': case 'save-voice-draft': case 'save-reply-draft': saveDraft(); break;
        case 'clear-compose':
          if ($('#composeText').value) {
            openModal('<div class="modal-icon">' + icon('i-trash') + '</div><h2>清空信纸？</h2><p>当前写下的内容会被清除，此操作无法撤销。</p>' +
              '<div class="modal-actions row"><button class="btn btn-outline" data-modal-act="close">保留内容</button>' +
              '<button class="btn btn-primary" data-modal-act="confirm-clear">确认清空</button></div>');
            window.__confirmClear = function () { $('#composeText').value = ''; $('#composeCount').textContent = '0 / 1000'; closeModal(); toast('信纸已清空'); };
          } else toast('信纸已经是空的');
          break;
        case 'submit-letter': confirmSubmitLetter(); break;
        case 'submit-voice': submitVoice(); break;
        case 'submit-reply': submitReply(); break;
        case 'skip-reply': goBack(); break;
        case 'record-toggle':
          if (state.voiceState === 'recording') { stopVoice(); }
          else if (state.voiceState === 'paused') { pauseVoice(); }
          else if (!state.micGranted) {
            openModal('<div class="modal-icon">' + icon('i-mic') + '</div><h2>需要麦克风权限</h2>' +
              '<p>慢邮局想访问你的麦克风，用于录制这段心事。录音只会在你确认后上传。</p>' +
              '<div class="modal-list"><div>' + icon('i-check') + '<span>你可以随时停止或删除录音。</span></div>' +
              '<div>' + icon('i-check') + '<span>不确认投递，内容不会离开你的手机。</span></div></div>' +
              '<div class="modal-actions"><button class="btn btn-primary btn-block" data-modal-act="grant-mic">允许并使用</button>' +
              '<button class="btn btn-text btn-block" data-modal-act="close">暂不允许</button></div>');
          } else beginRecording();
          break;
        case 'voice-pause': pauseVoice(); break;
        case 'voice-stop': stopVoice(); break;
        case 'voice-restart': beginRecording(); toast('已重新开始录音'); break;
        case 'voice-delete': resetVoice(); toast('录音已删除'); break;
        case 'voice-play': toast(state.voiceSeconds ? '正在试听录音…（演示）' : '还没有录音'); break;
        case 'transcript-toggle': {
          const box = $('#transcriptBox');
          box.hidden = !box.hidden;
          actEl.innerHTML = (box.hidden ? '查看语音转写内容 ' : '收起转写内容 ') + '<svg class="icon icon-xs"><use href="#i-arrow"/></svg>';
          break;
        }
        case 'audio-toggle': toast('正在播放语音回信…（演示）'); break;
        case 'read-letter': {
          const segs = [];
          const t = $('#letterDetailTitle').textContent.trim();
          if (t) segs.push({ text: t, el: null });
          $$('#letterDetailBody p').forEach((el) => segs.push({ text: el.textContent.trim(), el: el }));
          const sign = $('#letterDetailSign').textContent.trim();
          if (sign) segs.push({ text: sign, el: null });
          ttsToggle(segs, { btn: actEl, status: $('#letterReadStatus'), highlight: true, label: '听这封信' });
          break;
        }
        case 'read-story': {
          const segs = [];
          const t = $('#storyDetailTitle').textContent.trim();
          if (t) segs.push({ text: t, el: null });
          $$('#storyDetailBody p').forEach((el) => segs.push({ text: el.textContent.trim(), el: el }));
          const sign = $('#storyDetailSign').textContent.trim();
          if (sign) segs.push({ text: sign, el: null });
          ttsToggle(segs, { btn: actEl, status: $('#storyReadStatus'), highlight: true, label: '听这个故事' });
          break;
        }
        case 'read-thread-original': {
          // 我写下的信：原信标题 + 原信正文 + 原信信息，逐段高亮
          const segs = [];
          const ot = $('#threadOriginalTitle').textContent.trim();
          if (ot) segs.push({ text: ot, el: null });
          $$('#threadOriginalBody p').forEach((el) => segs.push({ text: el.textContent.trim(), el: el }));
          const om = $('#threadOriginalMeta').textContent.trim();
          if (om) segs.push({ text: om, el: null });
          ttsToggleForBtn(segs, { btn: actEl, status: $('#threadOriginalReadStatus'), highlight: true, label: '朗读我写下的信' });
          break;
        }
        case 'read-thread-reply': {
          // 回信：来源 + 回信正文 + 署名，逐段高亮
          const segs = [];
          const src = $('#threadSource').textContent.trim();
          if (src) segs.push({ text: src, el: null });
          $$('#threadReplyBody p').forEach((el) => segs.push({ text: el.textContent.trim(), el: el }));
          const sign = $('#threadReplySign').textContent.trim();
          if (sign) segs.push({ text: sign, el: null });
          ttsToggleForBtn(segs, { btn: actEl, status: $('#threadReplyReadStatus'), highlight: true, label: '朗读回信' });
          break;
        }
        case 'view-thread': openThread(); break;
        case 'favorite-letter':
          if (!state.currentLetterId) break;
          if (state.favLetters.has(state.currentLetterId)) { state.favLetters.delete(state.currentLetterId); toast('已取消收藏'); }
          else { state.favLetters.add(state.currentLetterId); toast('已收藏这封信'); }
          renderFavList(); updateBadges();
          break;
        case 'favorite-story':
          if (!state.currentStoryId) break;
          if (state.favStories.has(state.currentStoryId)) { state.favStories.delete(state.currentStoryId); toast('已取消收藏'); }
          else { state.favStories.add(state.currentStoryId); toast('已收藏这个故事'); }
          updateStoryFavBtn(); renderFavList(); updateBadges();
          break;
        case 'go-reply': {
          const s = state.stories.find((x) => x.id === state.currentStoryId);
          if (s) {
            $('#originTitle').textContent = '《' + s.title + '》';
            $('#originPreview').textContent = s.preview;
          }
          navigate('reply');
          break;
        }
        case 'sort-stories':
          state.storySort = state.storySort === 'latest' ? 'random' : 'latest';
          $('#sortBtn').innerHTML = icon('i-refresh', 'icon-sm') + ' ' + (state.storySort === 'latest' ? '最新发布' : '随机阅读');
          state.storyLimit = 4; renderStories();
          toast(state.storySort === 'latest' ? '已按最新发布排序' : '已切换为随机阅读');
          break;
        case 'load-more':
          state.storyLimit += 4;
          state.loadMoreCount++;
          renderStories();
          if (state.loadMoreCount >= 2) toast('已经读到这里啦，慢慢来');
          break;
        case 'reset-story-filter':
          state.storyFilter = '全部'; state.storyQuery = ''; state.storyLimit = 4;
          $('#storySearch').value = '';
          $$('#storySeg .seg').forEach((s) => s.classList.toggle('active', s.dataset.storyFilter === '全部'));
          renderStories();
          break;
        case 'my-favorites': navigate('favorites'); break;
        case 'my-drafts': navigate('drafts'); break;
        case 'clear-drafts-page':
          if (!state.drafts.length) { toast('草稿箱已经是空的'); break; }
          openModal('<div class="modal-icon">' + icon('i-trash') + '</div><h2>清空草稿箱？</h2><p>所有未寄出的草稿将被删除，此操作无法撤销。</p>' +
            '<div class="modal-actions row"><button class="btn btn-outline" data-modal-act="close">取消</button>' +
            '<button class="btn btn-primary" data-modal-act="clear-drafts-page-confirm">确认清空</button></div>');
          break;
        case 'privacy-settings': showPrivacy(); break;
        case 'help': showHelp(); break;
        case 'logout':
          openModal('<div class="modal-icon">' + icon('i-user') + '</div><h2>退出登录？</h2><p>退出后仍可匿名进入慢邮局，你的信件与收藏会保存在本机。</p>' +
            '<div class="modal-actions"><button class="btn btn-outline btn-block" data-modal-act="close">取消</button>' +
            '<button class="btn btn-primary btn-block" data-modal-act="confirm-logout">确认退出</button></div>');
          break;
        default: break;
      }
      return;
    }

    // 弹窗内自定义按钮（二次确认类）
    if (t.id === 'confirm-clear' && window.__confirmClear) { window.__confirmClear(); return; }
    if (t.id === 'grant-mic') { state.micGranted = true; closeModal(); beginRecording(); return; }
    if (t.id === 'confirm-logout') { closeModal(); state.onboarded = false; doNavigate('welcome', { tab: true }); toast('已退出登录'); return; }
  });

  // 文本输入监听
  $('#composeText').addEventListener('input', function () {
    $('#composeCount').textContent = this.value.length + ' / 1000';
  });
  $('#replyText').addEventListener('input', function () {
    $('#replyCount').textContent = this.value.length + ' / 500';
  });
  $('#storySearch').addEventListener('input', function () {
    state.storyQuery = this.value;
    state.storyLimit = 4;
    renderStories();
  });

  // 单选卡：点击 label 时浏览器会去聚焦里面隐藏的 radio 并把滚动容器顶上去
  // （表现为“页面上跳，只剩三分之一”）。这里阻止默认的聚焦行为，用代码维护选中态。
  $$('.radio-card input[type="radio"]').forEach((input) => { input.tabIndex = -1; });
  $$('.radio-card').forEach((card) => {
    const noFocus = (e) => e.preventDefault();
    card.addEventListener('mousedown', noFocus);
    card.addEventListener('touchstart', noFocus, { passive: false });
  });
  // 分享方式单选卡
  $$('.radio-card[data-share]').forEach((card) => {
    card.addEventListener('click', function (e) {
      if (e.cancelable) e.preventDefault();
      state.share = this.dataset.share;
      const input = this.querySelector('input[type="radio"]');
      if (input) input.checked = true;
      $$('.radio-card[data-share]').forEach((r) => r.classList.toggle('checked', r === this));
    });
  });
  // 回信偏好单选卡
  $$('.radio-card[data-replypref]').forEach((card) => {
    card.addEventListener('click', function (e) {
      if (e.cancelable) e.preventDefault();
      state.replyPref = this.dataset.replypref;
      const input = this.querySelector('input[type="radio"]');
      if (input) input.checked = true;
      $$('.radio-card[data-replypref]').forEach((r) => r.classList.toggle('checked', r === this));
    });
  });

  // 在线状态
  window.addEventListener('offline', () => toast('网络连接已断开，请检查网络'));
  window.addEventListener('online', () => toast('网络已恢复'));

  /* ---------------- 无障碍：语音朗读（双引擎：原生 / 在线） ----------------
     有些手机浏览器（尤其部分安卓内置浏览器）没有 Web Speech API，
     这时自动改用在线语音合成播放音频，保证都能"听得到"。
     朗读时逐段高亮正文，并在页面内显示播放进度。 */
  let ttsToken = 0;        // 作废旧回调，防止切页后继续朗读
  let ttsPlaying = false;
  let ttsEngine = 'native';
  let ttsCtx = null;       // {segments, idx, opts, ...}
  let ttsNativeUtter = null;
  let ttsAudio = null;

  function hasNativeTTS() {
    return ('speechSynthesis' in window) && (typeof SpeechSynthesisUtterance !== 'undefined');
  }

  function pickVoice() {
    try {
      const voices = window.speechSynthesis.getVoices() || [];
      return voices.find((v) => /zh[-_]?CN/i.test(v.lang))
        || voices.find((v) => /^zh/i.test(v.lang)) || null;
    } catch (e) { return null; }
  }

  // 从整页收集可朗读文字（供右下角悬浮按钮使用）
  function collectReadText() {
    const page = $('.page.active');
    if (!page) return [];
    const sel = 'h1,h2,h3,h4,h5,h6,p,li,button,.brand-cn,.brand-en,.topbar-title,.letter-title,.story-title,label,.chip,.radio-card strong,.feature-text h2,.feature-text p,.soft-note p,.about-step h3,.about-step p';
    const out = [];
    const seen = new Set();
    $$(sel, page).forEach((el) => {
      if (el.closest('svg,[aria-hidden="true"],.read-fab')) return;
      if (el.closest('.avatar,[data-no-read]')) return;
      const cs = window.getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') return;
      if (el.querySelector(sel)) return;
      let t = (el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim();
      t = t.replace(/[\u200b-\u200d\ufeff]/g, '');
      if (!t || seen.has(t)) return;
      seen.add(t);
      out.push({ text: t, el: null });
    });
    return out;
  }

  function ttsClearUI(ctx, statusText) {
    if (!ctx) return;
    const o = ctx.opts || {};
    if (ctx.btn) {
      ctx.btn.classList.remove('playing');
      const l = ctx.btn.querySelector('.read-play-label');
      if (l) l.textContent = o.label || '朗读';
      const ic = ctx.btn.querySelector('use');
      if (ic) ic.setAttribute('href', '#i-volume');
    }
    if (ctx.fab) {
      ctx.fab.classList.remove('reading');
      ctx.fab.setAttribute('aria-label', '朗读当前页面文字');
      ctx.fab.title = '朗读当前页面文字';
    }
    if (ctx.highlight) $$('.letter-body p.reading').forEach((el) => el.classList.remove('reading'));
    if (ctx.status) {
      ctx.status.textContent = statusText || '';
      ctx.status.classList.remove('on');
    }
  }

  function ttsStop(silent) {
    ttsToken++;
    ttsPlaying = false;
    ttsNativeUtter = null;
    if (ttsAudio) { try { ttsAudio.pause(); } catch (e) {} }
    if (hasNativeTTS()) { try { window.speechSynthesis.cancel(); } catch (e) {} }
    const ctx = ttsCtx;
    ttsCtx = null;
    ttsClearUI(ctx, silent ? '' : '已停止朗读');
  }

  function ttsShowStep(ctx) {
    if (ctx.status) ctx.status.textContent = '正在朗读 ' + (ctx.idx + 1) + ' / ' + ctx.segments.length + ' 段…';
    if (ctx.highlight) {
      $$('.letter-body p.reading').forEach((el) => el.classList.remove('reading'));
      const seg = ctx.segments[ctx.idx];
      if (seg && seg.el) seg.el.classList.add('reading');
    }
  }

  function ttsFinish(token) {
    const ctx = ttsCtx;
    if (!ctx || token !== ttsToken) return;
    ttsPlaying = false;
    ttsCtx = null;
    ttsClearUI(ctx, '朗读完成');
  }

  // 原生语音失败/超时 → 切换到在线引擎，从当前段继续
  function ttsFallbackOnline(token) {
    const ctx = ttsCtx;
    if (!ctx || token !== ttsToken || !ttsPlaying) return;
    try { window.speechSynthesis.cancel(); } catch (e) {}
    ttsEngine = 'online';
    ttsOnlinePlay(token);
  }

  function ttsNativeSpeak(token) {
    const ctx = ttsCtx;
    if (!ctx || token !== ttsToken || !ttsPlaying) return;
    if (ctx.idx >= ctx.segments.length) { ttsFinish(token); return; }
    ttsShowStep(ctx);
    const text = ctx.segments[ctx.idx].text;
    let u;
    try { u = new SpeechSynthesisUtterance(text); }
    catch (e) { ttsFallbackOnline(token); return; }
    u.lang = 'zh-CN'; u.rate = 0.92; u.pitch = 1; u.volume = 1;
    const v = pickVoice();
    if (v) u.voice = v;
    ttsNativeUtter = u;
    let advanced = false;
    const advance = () => {
      if (advanced) return; advanced = true;
      if (token !== ttsToken || !ttsPlaying) return;
      ctx.idx++;
      setTimeout(() => ttsNativeSpeak(token), 120);
    };
    u.onend = advance;
    u.onerror = () => { if (!advanced && token === ttsToken && ttsPlaying) { advanced = true; ttsFallbackOnline(token); } };
    try { window.speechSynthesis.speak(u); }
    catch (e) { if (!advanced) { advanced = true; ttsFallbackOnline(token); } }
    // 兜底：有的 WebView 调用 speak 后既不 onend 也不 onerror（静默失败），超时改走在线
    setTimeout(() => {
      if (token === ttsToken && ttsPlaying && !advanced && ttsEngine === 'native') {
        advanced = true; ttsFallbackOnline(token);
      }
    }, Math.max(5000, text.length * 500));
  }

  // 复用同一个 audio 元素：iOS/微信只允许在用户手势里首次解锁播放，
  // 之后对同一元素换 src 才能继续播；每段都 new Audio() 会被拦截。
  function ttsGetAudio(token) {
    if (ttsAudio) return ttsAudio;
    const audio = new Audio();
    audio.preload = 'auto';
    audio.onended = () => {
      const ctx = ttsCtx;
      if (!ctx || token !== ttsToken || !ttsPlaying) return;
      if (ctx.onAudioDone) ctx.onAudioDone();
    };
    audio.onerror = () => {
      const ctx = ttsCtx;
      if (!ctx || token !== ttsToken || !ttsPlaying) return;
      if (ctx.onAudioError) ctx.onAudioError();
    };
    ttsAudio = audio;
    return audio;
  }

  function ttsOnlinePlay(token) {
    const ctx = ttsCtx;
    if (!ctx || token !== ttsToken || !ttsPlaying) return;
    if (ctx.idx >= ctx.segments.length) { ttsFinish(token); return; }
    ttsShowStep(ctx);
    const raw = (ctx.segments[ctx.idx].text || '').replace(/\s+/g, ' ').trim();
    const text = raw.length > 150 ? raw.slice(0, 150) : raw; // 单次请求控制长度
    const url = 'https://fanyi.baidu.com/gettts?lan=zh&spd=2&source=web&text=' + encodeURIComponent(text) + '&t=' + Date.now();
    let advanced = false;
    const next = () => {
      if (advanced) return; advanced = true;
      if (token !== ttsToken || !ttsPlaying) return;
      ctx.idx++;
      setTimeout(() => ttsOnlinePlay(token), 120);
    };
    ctx.onAudioDone = next;
    ctx.onAudioError = () => {
      if (advanced || token !== ttsToken || !ttsPlaying) return;
      advanced = true;
      if (ctx.status) ctx.status.textContent = '这句没读出来，继续下一句…';
      setTimeout(next, 400);
    };
    const audio = ttsGetAudio(token);
    try {
      audio.src = url;
      const p = audio.play();
      if (p && typeof p.catch === 'function') p.catch(() => {
        if (!advanced && token === ttsToken && ttsPlaying) {
          advanced = true;
          if (ctx.status) ctx.status.textContent = '轻点文字可重试朗读';
        }
      });
    } catch (e) { if (!advanced) { advanced = true; setTimeout(next, 300); } }
    // 兜底：网络慢或接口无响应时不卡住
    setTimeout(() => { if (token === ttsToken && ttsPlaying && !advanced) { advanced = true; next(); } }, 15000);
  }

  function ttsPlay(segments, opts) {
    opts = opts || {};
    ttsStop(true);
    segments = (segments || []).filter((s) => s && (s.text || '').trim());
    if (!segments.length) {
      if (opts.status) opts.status.textContent = '没有可朗读的内容';
      return;
    }
    const token = ++ttsToken;
    ttsCtx = {
      segments: segments, idx: 0, opts: opts,
      btn: opts.btn || null, fab: opts.fab || null,
      status: opts.status || null, highlight: !!opts.highlight
    };
    ttsPlaying = true;
    if (ttsCtx.btn) {
      ttsCtx.btn.classList.add('playing');
      const l = ttsCtx.btn.querySelector('.read-play-label');
      if (l) l.textContent = '停止朗读';
      const ic = ttsCtx.btn.querySelector('use');
      if (ic) ic.setAttribute('href', '#i-stop');
    }
    if (ttsCtx.fab) {
      ttsCtx.fab.classList.add('reading');
      ttsCtx.fab.setAttribute('aria-label', '停止朗读');
      ttsCtx.fab.title = '停止朗读';
    }
    if (ttsCtx.status) ttsCtx.status.classList.add('on');
    ttsEngine = hasNativeTTS() ? 'native' : 'online';
    if (ttsEngine === 'native') {
      // 手机浏览器（iOS 微信 / 安卓 WebView）在 cancel() 后马上 speak() 会吞掉第一个字。
      // 先在用户手势内同步播一条静音短句“唤醒”引擎并吃掉吞字，再读真正内容。
      // 用静音句的结束事件驱动正文，并加超时兜底，防止个别 WebView 不触发 onend。
      let kicked = false;
      const kick = function () {
        if (kicked) return; kicked = true;
        if (token === ttsToken && ttsPlaying) ttsNativeSpeak(token);
      };
      try {
        const warm = new SpeechSynthesisUtterance('\u3000');
        warm.volume = 0; warm.rate = 10; warm.lang = 'zh-CN';
        warm.onend = kick;
        warm.onerror = kick;
        window.speechSynthesis.speak(warm);
        setTimeout(kick, 240); // onend 不触发时的兜底
      } catch (e) { kick(); }
    } else {
      ttsOnlinePlay(token);
    }
  }

  function ttsToggle(segments, opts) {
    if (ttsPlaying) ttsStop();
    else ttsPlay(segments, opts);
  }

  // 同一页面有多个朗读按钮时：点当前正在播放的按钮=停止；点另一个按钮=直接切换过去播放
  function ttsToggleForBtn(segments, opts) {
    if (ttsPlaying && ttsCtx && ttsCtx.btn === (opts && opts.btn)) ttsStop();
    else ttsPlay(segments, opts);
  }

  // 右下角悬浮按钮：朗读当前整页
  function toggleRead() {
    ttsToggle(collectReadText(), { fab: $('#readFab') });
  }

  const readFab = $('#readFab');
  if (readFab) readFab.addEventListener('click', toggleRead);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden && ttsPlaying) ttsStop(true);
  });

  /* ---------------- 初始化 ---------------- */
  $$('.radio-card[data-share]').forEach((r) => r.classList.toggle('checked', r.dataset.share === 'private'));
  $$('.radio-card[data-replypref]').forEach((r) => r.classList.toggle('checked', r.dataset.replypref === 'accept'));
  renderLetters();
  renderStories();
  renderSentLetters();
  renderMyReplies();
  renderFavList();
  renderDraftList();
  setVoiceUI();
  updateBadges();
  // 初始进入：先判断版本。未选择过 → 显示版本选择页；已选择 → 直接进入欢迎页
  const savedMode = normalizeMode(readStoredMode());
  const initialPage = savedMode ? 'welcome' : 'mode-select';
  applyMode(savedMode);
  state.stack = [initialPage];
  renderPage(initialPage);
  // 欢迎页/选择页写入历史，并预置一条哨兵，保证第一次侧滑也有页可退
  try {
    history.replaceState({ _spPage: initialPage }, '', pageHash(initialPage));
    history.pushState({ _spPage: initialPage }, '', pageHash(initialPage));
  } catch (e) {}
})();
