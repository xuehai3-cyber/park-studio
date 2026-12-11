/* 竞品情况 · 一级按游戏，二级看新闻与各渠道官号动态
   框架版：数据结构与页面骨架先搭好，数据待接入 */
(function () {
  'use strict';
  const PS = window.PS;

  // 竞品游戏列表：不强制存在，可空；示例条目标注「示例」
  const GAMES = [
    { id: 'td', name: '天涯明月刀手游', studio: '腾讯·北极光', sample: true },
    { id: 'nsh', name: '逆水寒手游', studio: '网易', sample: true },
  ];

  const SUBTABS = [
    { key: 'news', name: '新闻', hint: '官网新闻、版本公告、活动公告' },
    { key: 'wechat', name: '公众号', hint: '推文列表、栏目归类、发布节奏' },
    { key: 'weibo', name: '微博', hint: '公告长文、抽奖、转发互动' },
    { key: 'douyin', name: '抖音', hint: '短视频发布与互动数据' },
    { key: 'xhs', name: '小红书', hint: '笔记、种草内容与互动' },
    { key: 'bili', name: 'B站', hint: '官方账号视频与播放数据' },
  ];

  const FIELDS = {
    news: [['标题', '原文标题'], ['类型', '版本公告 / 活动 / 外观 / 福利'], ['发布时间', '以原文时间为准'], ['原文链接', '必须可回溯'], ['摘要', '只写原文说了什么']],
    wechat: [['标题', '推文标题'], ['栏目', '爆料 / 活动 / 外观 / 剧情 / 福利'], ['发布时间', '推文时间'], ['原文链接', '公众号文章链接']],
    weibo: [['类型', '公告长文 / 抽奖 / 日常'], ['发布时间', '微博时间'], ['互动', '转发 / 评论 / 点赞'], ['原文链接', '微博链接']],
    douyin: [['视频标题', '视频文案或标题'], ['发布时间', '发布时间'], ['互动', '点赞 / 评论 / 分享'], ['原文链接', '视频链接']],
    xhs: [['笔记标题', '笔记标题'], ['发布时间', '发布时间'], ['互动', '点赞 / 收藏 / 评论'], ['原文链接', '笔记链接']],
    bili: [['视频标题', '视频标题'], ['发布时间', '发布时间'], ['播放', '播放量'], ['原文链接', '视频链接']],
  };

  function ensureCss() {
    if (document.getElementById('cmpCss')) return;
    const s = document.createElement('style');
    s.id = 'cmpCss';
    s.textContent = `
      .cmp-head{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex-wrap:wrap;margin:6px 0 22px}
      .cmp-head h1{font-size:26px;margin:0 0 6px}.cmp-head .sub{margin:0}
      .cmp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px}
      .cmp-card{background:#fffdf9;border:1px solid #e7dfcf;border-radius:14px;padding:20px;color:#1f2328;display:flex;flex-direction:column;gap:10px}
      .cmp-card h3{margin:0;font-size:16px;color:#1f2328}
      .cmp-card .meta{font-size:12px;color:#6b7280;display:flex;gap:8px;flex-wrap:wrap}
      .cmp-card .foot{margin-top:auto;display:flex;justify-content:space-between;align-items:center}
      .cmp-tag{font-size:11px;padding:2px 8px;border-radius:999px;border:1px solid #e7dfcf;color:#9b9386}
      .cmp-tabs{display:flex;gap:6px;flex-wrap:wrap;margin:4px 0 18px}
      .cmp-tab{font-size:13px;padding:7px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.14);color:var(--sub,#9aa3ad);text-decoration:none}
      .cmp-tab.on{border-color:var(--accent,#e0603f);color:var(--accent,#e0603f);font-weight:600}
      .cmp-panel{background:var(--card,#161b22);border:1px solid rgba(255,255,255,.1);border-radius:12px;padding:18px 20px;color:var(--ink,#e8e8e8)}
      .cmp-empty{border:1px dashed rgba(255,255,255,.16);border-radius:12px;padding:40px 20px;text-align:center;color:var(--sub,#9aa3ad);margin-top:12px}
      .cmp-defs{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-top:12px}
      .cmp-def{border:1px solid rgba(255,255,255,.1);border-radius:10px;padding:12px 14px;background:rgba(255,255,255,.03)}
      .cmp-def b{font-size:13px}.cmp-def p{margin:4px 0 0;font-size:12.5px;color:var(--sub,#9aa3ad);line-height:1.6}
      @media(max-width:800px){.cmp-defs{grid-template-columns:1fr}}
    `;
    document.head.appendChild(s);
  }

  PS.pages.competitor = function (sub, arg) {
    ensureCss();
    if (!sub) {
      const cards = GAMES.map(g => `
        <div class="cmp-card">
          <div class="meta"><span class="cmp-tag">${g.sample ? '示例' : '竞品'}</span><span>${g.studio}</span></div>
          <h3>${g.name}</h3>
          <div class="meta">新闻 · 公众号 · 微博 · 抖音 · 小红书 · B站</div>
          <div class="foot"><span class="cmp-tag">○ 待接入</span>
            <a class="btn s" href="#competitor/${g.id}">查看 ›</a></div>
        </div>`).join('');
      PS.shell('competitor', [['竞品情况', '#competitor']], `
        <div class="stack" style="padding:4px 0 40px">
          <div class="cmp-head">
            <div><h1>竞品情况</h1>
              <p class="sub">按游戏查看竞品的新闻与各渠道官号动态。先搭框架，数据接入后填充。</p></div>
            <a class="btn s" href="#" onclick="PS.toast('添加竞品：后续接入游戏配置');return false;">＋ 添加竞品游戏</a>
          </div>
          <div class="cmp-panel" style="margin-bottom:16px;display:flex;gap:18px;flex-wrap:wrap;align-items:center">
            <span style="font-size:13px">每日检测：<b style="color:var(--sub,#9aa3ad)">待接入</b></span>
            <span style="font-size:13px">今日新增：<b style="color:var(--sub,#9aa3ad)">— 条</b></span>
            <span style="font-size:13px">上次检查：<b style="color:var(--sub,#9aa3ad)">—</b></span>
            <span class="sub" style="font-size:12px">有新增就贴进列表，没有就保留之前的（不空页）</span>
          </div>
          ${GAMES.length ? `<div class="cmp-grid">${cards}</div>` :
            `<div class="cmp-panel"><div class="cmp-empty">还没有竞品游戏。点右上角「添加竞品游戏」，填游戏名与官方渠道即可开始监控。</div></div>`}
          <div class="cmp-panel" style="margin-top:16px">
            <b style="font-size:14px">每个竞品看什么</b>
            <div class="cmp-defs">
              <div class="cmp-def"><b>新闻</b><p>官网新闻与版本/活动公告，按发布时间归档，可回溯原文。</p></div>
              <div class="cmp-def"><b>公众号动态</b><p>推文列表与栏目归类，看内容类型占比和发布节奏。</p></div>
              <div class="cmp-def"><b>微博动态</b><p>公告长文、抽奖、互动数据，看活动打法。</p></div>
              <div class="cmp-def"><b>短视频/笔记</b><p>抖音、小红书、B站的发布与互动，看素材方向。</p></div>
            </div>
          </div>
        </div>`);
      return;
    }

    const g = GAMES.find(x => x.id === sub);
    if (!g) {
      PS.shell('competitor', [['竞品情况', '#competitor'], ['未找到', '#competitor']],
        `<div class="cmp-panel">未找到该游戏。<a href="#competitor">返回列表</a></div>`);
      return;
    }
    const tab = SUBTABS.some(t => t.key === arg) ? arg : 'news';
    const t = SUBTABS.find(x => x.key === tab);
    const tabs = SUBTABS.map(x => `<a class="cmp-tab ${x.key === tab ? 'on' : ''}" href="#competitor/${g.id}/${x.key}">${x.name}</a>`).join('');
    const fields = FIELDS[tab] || [];
    PS.shell('competitor', [['竞品情况', '#competitor'], [g.name, '#competitor/' + g.id], [t.name, '#competitor/' + g.id + '/' + tab]], `
      <div class="stack" style="padding:4px 0 40px">
        <div class="cmp-head">
          <div><a class="sub" href="#competitor" style="text-decoration:none">← 全部竞品</a>
            <h1 style="margin-top:8px">${g.name}</h1>
            <p class="sub">${g.studio} · ${g.sample ? '示例条目' : '竞品'}</p></div>
          <span class="cmp-tag">框架版 · 待接入数据</span>
        </div>
        <div class="cmp-tabs">${tabs}</div>
        <div class="cmp-panel">
          <b style="font-size:14px">${t.name} · ${t.hint}</b>
          <div class="cmp-empty">${t.name}数据尚未接入。<br>接入后按下方字段口径列表展示，支持跳转原文。</div>
          <b style="font-size:13px;display:block;margin-top:18px">字段口径</b>
          <div class="cmp-defs">${fields.map(([k, d]) => `<div class="cmp-def"><b>${k}</b><p>${d}</p></div>`).join('')}</div>
        </div>
      </div>`);
  };
})();
