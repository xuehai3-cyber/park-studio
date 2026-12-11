/* 官号监控 · 游戏官号数据中控（框架版）
   一级：游戏列表；二级：单游戏各官号数据面板
   数据先留空态，接入后填真数据 */
(function () {
  'use strict';
  const PS = window.PS;

  const CHANNELS = ['公众号', '微博', '抖音', '小红书', 'B站', '官网'];

  const GAMES = [
    {
      id: 'zhuxian2', name: '诛仙2手游', studio: '完美世界', role: '自研',
      note: '当前主项目', accounts: [
        { ch: '公众号', handle: '诛仙2手游', fans: null, delta7: null, posts30: null, inter: null, state: '待接入' },
        { ch: '微博', handle: '@诛仙2手游', fans: null, delta7: null, posts30: null, inter: null, state: '待接入' },
        { ch: '抖音', handle: '诛仙2手游', fans: null, delta7: null, posts30: null, inter: null, state: '待接入' },
        { ch: '小红书', handle: '诛仙2手游', fans: null, delta7: null, posts30: null, inter: null, state: '待接入' },
        { ch: 'B站', handle: '诛仙2手游', fans: null, delta7: null, posts30: null, inter: null, state: '待接入' },
        { ch: '官网', handle: 'zx2.wanmei.com', fans: null, delta7: null, posts30: null, inter: null, state: '待接入' },
      ],
    },
    {
      id: 'td', name: '天涯明月刀手游', studio: '腾讯·北极光', role: '竞品',
      note: 'P3 拆解对象', accounts: [
        { ch: '公众号', handle: '天涯明月刀手游', fans: null, delta7: null, posts30: null, inter: null, state: '待接入' },
        { ch: '微博', handle: '@天涯明月刀手游', fans: null, delta7: null, posts30: null, inter: null, state: '待接入' },
        { ch: '抖音', handle: '天涯明月刀手游', fans: null, delta7: null, posts30: null, inter: null, state: '待接入' },
        { ch: 'TapTap', handle: '天涯明月刀手游', fans: null, delta7: null, posts30: null, inter: null, state: '待接入' },
        { ch: 'B站', handle: '天涯明月刀手游', fans: null, delta7: null, posts30: null, inter: null, state: '待接入' },
        { ch: '官网', handle: 'wuxia.qq.com', fans: null, delta7: null, posts30: null, inter: null, state: '待接入' },
      ],
    },
    {
      id: 'nsh', name: '逆水寒手游', studio: '网易', role: '竞品',
      note: '同品类对照', accounts: [
        { ch: '公众号', handle: '逆水寒手游', fans: null, delta7: null, posts30: null, inter: null, state: '待接入' },
        { ch: '微博', handle: '@逆水寒手游', fans: null, delta7: null, posts30: null, inter: null, state: '待接入' },
        { ch: '抖音', handle: '逆水寒手游', fans: null, delta7: null, posts30: null, inter: null, state: '待接入' },
        { ch: 'B站', handle: '逆水寒手游', fans: null, delta7: null, posts30: null, inter: null, state: '待接入' },
      ],
    },
  ];

  const DEFS = [
    ['粉丝规模', '各渠道粉丝/关注数，按渠道分别统计，不跨渠道相加成"总粉丝"误导判断'],
    ['7日净增', '近 7 天粉丝变化，判断增长质量：发布会带来涨粉，掉粉看口碑事件'],
    ['30天发布数', '近 30 天发帖/发文条数，看官号活跃度与节奏是否稳定'],
    ['平均互动', '（赞 + 评 + 转）/ 条数，衡量内容质量而非粉丝量'],
    ['爆款率', '互动 ≥ 渠道均值 2 倍的帖数占比，判断内容上限'],
    ['内容类型分布', '爆料 / 活动 / 外观 / 剧情 / 福利 五类占比，对照竞品打法'],
    ['活动节奏', '近 90 天活动帖发布时间线，看竞品的活动密度与节点'],
    ['评论情绪', '评论正负向分布与高频词，发现舆情与玩家诉求'],
  ];

  function ensureCss() {
    if (document.getElementById('watchCss')) return;
    const s = document.createElement('style');
    s.id = 'watchCss';
    s.textContent = `
      .gw-head{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex-wrap:wrap;margin:6px 0 22px}
      .gw-head h1{font-size:26px;margin:0 0 6px}
      .gw-head .sub{margin:0}
      .gw-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px}
      .gw-card{background:#fffdf9;border:1px solid #e7dfcf;border-radius:14px;padding:20px;display:flex;flex-direction:column;gap:10px;color:#1f2328}
      .gw-card h3{margin:0;font-size:17px;color:#1f2328}
      .gw-meta{display:flex;gap:8px;flex-wrap:wrap;font-size:12px;color:#6b7280}
      .gw-role{font-size:11px;padding:2px 8px;border-radius:999px;border:1px solid var(--line-soft,#e5e5e5)}
      .gw-role.self{border-color:#d8b9b1;color:#a8402f}
      .gw-acc{font-size:12px;color:#6b7280;display:flex;gap:6px;flex-wrap:wrap}
      .gw-acc span{border:1px dashed var(--line-soft,#ddd);border-radius:6px;padding:2px 7px}
      .gw-foot{margin-top:auto;display:flex;justify-content:space-between;align-items:center}
      .gw-kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;border:1px solid var(--line-soft,#e5e5e5);border-radius:12px;overflow:hidden;margin:18px 0 26px;background:var(--line-soft,#e5e5e5)}
      .gw-kpi{background:#fffdf9;padding:16px 18px;color:#1f2328}
      .gw-kpi b{display:block;font-size:24px;line-height:1.3;color:#1f2328}
      .gw-kpi span{font-size:12px;color:#6b7280}
      .gw-table{width:100%;border-collapse:collapse}
      .gw-table th,.gw-table td{padding:10px 12px;border-bottom:1px solid #eee;font-size:13px;text-align:left;color:#1f2328}
      .gw-table th{font-size:12px;color:#6b7280;font-weight:600}
      .gw-defs{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}
      .gw-def{border:1px solid rgba(255,255,255,.12);border-radius:10px;padding:12px 14px;color:var(--ink,#e8e8e8);background:rgba(255,255,255,.03)}
      .gw-def b{font-size:13px;color:var(--ink,#e8e8e8)}
      .gw-def p{margin:4px 0 0;font-size:12.5px;color:var(--sub,#9aa3ad);line-height:1.6}
      @media(max-width:800px){.gw-kpis{grid-template-columns:repeat(2,1fr)}.gw-defs{grid-template-columns:1fr}}
    `;
    document.head.appendChild(s);
  }

  const f = v => v == null ? '—' : v.toLocaleString('zh-CN');
  const chip = s => `<span class="pill" style="font-size:11px">${PS.esc ? PS.esc(s) : s}</span>`;
  const stateChip = st => `<span style="font-size:12px;color:${st === '待接入' ? '#9b9386' : '#2f6f68'}">${st === '待接入' ? '○' : '●'} ${st}</span>`;

  function listView() {
    ensureCss();
    const card = g => `
      <div class="gw-card">
        <div class="gw-meta"><span class="gw-role ${g.role === '自研' ? 'self' : ''}">${g.role}</span><span>${g.studio}</span></div>
        <h3>${g.name}</h3>
        <div class="gw-acc">${g.accounts.map(a => `<span>${a.ch}</span>`).join('')}</div>
        <div class="gw-meta"><span>${g.accounts.length} 个官号</span><span>·</span><span>${g.note}</span></div>
        <div class="gw-foot">
          ${stateChip('待接入')}
          <a class="btn s" href="#watch/${g.id}">进入监控 ›</a>
        </div>
      </div>`;
    return `
      <div class="stack" style="padding:4px 0 40px">
        <div class="gw-head">
          <div>
            <h1>官号监控</h1>
            <p class="sub">按游戏查看各官方账号的数据面板。先建框架，数据接入后自动填充。</p>
          </div>
          <a class="btn s" href="#dashboard">← 返回中控</a>
        </div>
        <div class="gw-grid">${GAMES.map(card).join('')}</div>
        <div class="card" style="margin-top:22px;padding:18px 20px">
          <b style="font-size:14px">监控什么（定义先行）</b>
          <p class="sub" style="margin:6px 0 12px;font-size:12.5px">数据接入前先把指标口径定死，避免各渠道口径不一。</p>
          <div class="gw-defs">${DEFS.map(([k, d]) => `<div class="gw-def"><b>${k}</b><p>${d}</p></div>`).join('')}</div>
        </div>
      </div>`;
  }

  function gameView(g) {
    ensureCss();
    const rows = g.accounts.map(a => `
      <tr>
        <td><b>${a.ch}</b></td>
        <td>${a.handle}</td>
        <td>${f(a.fans)}</td>
        <td>${f(a.delta7)}</td>
        <td>${f(a.posts30)}</td>
        <td>${f(a.inter)}</td>
        <td>${stateChip(a.state)}</td>
      </tr>`).join('');
    return `
      <div class="stack" style="padding:4px 0 40px">
        <div class="gw-head">
          <div>
            <a class="sub" href="#watch" style="text-decoration:none">← 全部游戏</a>
            <h1 style="margin-top:8px">${g.name} · 官号监控</h1>
            <p class="sub">${g.studio} · ${g.role} · ${g.accounts.length} 个官号</p>
          </div>
          <span class="pill">框架版 · 待接入数据</span>
        </div>
        <div class="gw-kpis">
          <div class="gw-kpi"><b>—</b><span>全渠道粉丝</span></div>
          <div class="gw-kpi"><b>—</b><span>30 天发布</span></div>
          <div class="gw-kpi"><b>—</b><span>平均互动</span></div>
          <div class="gw-kpi"><b>—</b><span>爆款率</span></div>
        </div>
        <div class="card" style="padding:6px 10px 10px">
          <table class="gw-table">
            <thead><tr><th>渠道</th><th>账号</th><th>粉丝</th><th>7日净增</th><th>30天发布</th><th>平均互动</th><th>状态</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
        <div class="card" style="padding:18px 20px">
          <b style="font-size:14px">这个游戏要监控什么</b>
          <div class="gw-defs" style="margin-top:12px">${DEFS.map(([k, d]) => `<div class="gw-def"><b>${k}</b><p>${d}</p></div>`).join('')}</div>
        </div>
        <div class="card" style="padding:18px 20px">
          <b style="font-size:14px">数据接入方式（待实现）</b>
          <p class="sub" style="margin:6px 0 0;font-size:12.5px">
            平台开放接口（公众号后台 / 微博开放平台 / B站开放数据 · 需授权）· 各平台官方创作中心导出 · 手动导入 CSV。
            接入后由后端定时采集写入 SQLite，前端只读展示，不伪造任何数字。
          </p>
        </div>
      </div>`;
  }

  PS.pages.watch = function (sub) {
    if (!sub) {
      PS.shell('watch', [['官号监控', '#watch']], listView());
      return;
    }
    const g = GAMES.find(x => x.id === sub);
    if (!g) {
      PS.shell('watch', [['官号监控', '#watch'], ['未找到', '#watch']],
        `<div class="card" style="padding:20px">未找到该游戏。<a href="#watch">返回列表</a></div>`);
      return;
    }
    PS.shell('watch', [['官号监控', '#watch'], [g.name, '#watch/' + g.id]], gameView(g));
  };
})();
