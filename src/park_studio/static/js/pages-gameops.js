/* 游戏运营中控 · 游戏工作台框架（版本情报 / 素材工坊 / 渠道发布 / 活动运营 / 复盘）
   统一原则：先定指标与字段口径 → 空态诚实标注 → 写明接入方式 */
(function () {
  'use strict';
  const PS = window.PS;

  function ensureCss() {
    if (document.getElementById('gopsCss')) return;
    const s = document.createElement('style');
    s.id = 'gopsCss';
    s.textContent = `
      .gp-head{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex-wrap:wrap;margin:6px 0 22px}
      .gp-head h1{font-size:26px;margin:0 0 6px}
      .gp-head .sub{margin:0}
      .gp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px}
      .gp-card{background:#fffdf9;border:1px solid #e7dfcf;border-radius:14px;padding:20px;color:#1f2328;display:flex;flex-direction:column;gap:10px}
      .gp-card h3{margin:0;font-size:16px;color:#1f2328}
      .gp-card p{margin:0;font-size:12.5px;color:#6b7280;line-height:1.6}
      .gp-card .row-end{margin-top:auto;display:flex;justify-content:space-between;align-items:center}
      .gp-tag{font-size:11px;padding:2px 8px;border-radius:999px;border:1px solid #e7dfcf;color:#9b9386}
      .gp-panel{background:var(--card,#161b22);border:1px solid rgba(255,255,255,.1);border-radius:12px;padding:18px 20px;color:var(--ink,#e8e8e8)}
      .gp-panel b{color:var(--ink,#e8e8e8)}
      .gp-defs{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-top:12px}
      .gp-def{border:1px solid rgba(255,255,255,.1);border-radius:10px;padding:12px 14px;background:rgba(255,255,255,.03)}
      .gp-def b{font-size:13px}.gp-def p{margin:4px 0 0;font-size:12.5px;color:var(--sub,#9aa3ad);line-height:1.6}
      .gp-empty{border:1px dashed rgba(255,255,255,.16);border-radius:12px;padding:36px 20px;text-align:center;color:var(--sub,#9aa3ad)}
      .gp-table{width:100%;border-collapse:collapse}
      .gp-table th,.gp-table td{padding:10px 12px;border-bottom:1px solid rgba(255,255,255,.08);font-size:13px;text-align:left;color:var(--ink,#e8e8e8)}
      .gp-table th{font-size:12px;color:var(--sub,#9aa3ad);font-weight:600}
      .gp-checks{list-style:none;margin:10px 0 0;padding:0;columns:2;column-gap:26px}
      .gp-checks li{font-size:13px;padding:6px 0;color:var(--ink,#e8e8e8);break-inside:avoid}
      .gp-checks li:before{content:"☐ ";color:var(--accent,#e0603f)}
      .gp-steps{display:flex;gap:10px;flex-wrap:wrap;margin:14px 0}
      .gp-step{flex:1;min-width:120px;border:1px solid rgba(255,255,255,.1);border-radius:10px;padding:12px;text-align:center}
      .gp-step b{display:block;font-size:22px;margin-bottom:4px}
      .gp-week{display:grid;grid-template-columns:repeat(7,1fr);gap:8px}
      .gp-day{border:1px solid rgba(255,255,255,.1);border-radius:8px;min-height:74px;padding:8px;font-size:11px;color:var(--sub,#9aa3ad)}
      @media(max-width:800px){.gp-defs{grid-template-columns:1fr}.gp-week{grid-template-columns:repeat(2,1fr)}.gp-checks{columns:1}}
    `;
    document.head.appendChild(s);
  }

  const head = (title, desc, extra = '') => `
    <div class="gp-head">
      <div><h1>${title}</h1><p class="sub">${desc}</p></div>
      ${extra}
    </div>`;

  const defs = (arr) => `<div class="gp-defs">${arr.map(([k, d]) => `<div class="gp-def"><b>${k}</b><p>${d}</p></div>`).join('')}</div>`;

  // ================= 版本情报 =================
  PS.pages.intel = function () {
    ensureCss();
    const sources = [
      ['官网公告页', '竞品官网新闻列表，按日期归档版本公告与活动公告', '待接入'],
      ['微信公众号', '竞品官号推文，按栏目归类（爆料/活动/外观/剧情）', '待接入'],
      ['TapTap / 社区', '官方帖与玩家讨论，作为公告之外的补充信号', '待接入'],
    ];
    PS.shell('intel', [['版本情报', '#intel']], `
      <div class="stack" style="padding:4px 0 40px">
        ${head('版本情报', '竞品与公开情报的归档与追踪。自有版本以内部一手消息为准，这里不抓自家。')}
        <div class="gp-grid">
          ${sources.map(([n, d, st]) => `<div class="gp-card"><h3>${n}</h3><p>${d}</p>
            <div class="row-end"><span class="gp-tag">○ ${st}</span><a class="btn s" href="#" onclick="PS.toast('采集器待接入');return false;">配置 ›</a></div></div>`).join('')}
        </div>
        <div class="gp-panel" style="margin-top:16px">
          <b style="font-size:14px">情报流</b><span class="sub" style="font-size:12px;margin-left:8px">类型：版本公告 / 活动 / 外观 / 福利</span>
          <div class="gp-empty" style="margin-top:12px">尚未接入情报源。接入后按游戏与类型归档，支持跳转原文。</div>
        </div>
        <div class="gp-panel" style="margin-top:16px">
          <b style="font-size:14px">字段口径（先定死，再采集）</b>
          ${defs([
            ['游戏', '所属游戏，与官号监控的游戏列表一致'],
            ['情报类型', '版本公告 / 活动 / 外观 / 福利，四类互斥'],
            ['发布时间', '以原文时间为准，不用抓取时间'],
            ['原文链接', '必须可回溯，摘要不能替代原文'],
            ['关联版本', '能对应到版本号的标注版本号，方便做版本时间线'],
            ['摘要', '只写原文说了什么，不写推断'],
          ])}
        </div>
      </div>`);
  };

  // ================= 素材工坊 =================
  PS.pages.studio = function () {
    ensureCss();
    const entries = [
      ['AI 二创工坊', '写大白话生成游戏风格图（免费引擎在线体验）', '进入工坊 ›', 'https://xuehai3-cyber.github.io/community-ops-portfolio/workshop.html'],
      ['高清版工坊', 'CogView-4 高清引擎，带作品墙与水印闭环', '打开高清版 ›', 'https://zx2-workshop.streamlit.app/'],
      ['官方美术参考', '7 张官网公开美术图，作为风格参考锚', '查看素材库 ›', '#'],
    ];
    PS.shell('studio', [['素材工坊', '#studio']], `
      <div class="stack" style="padding:4px 0 40px">
        ${head('素材工坊', '宣发与二创素材的生产入口和归档库。生成自带水印，授权链留在官方手里。')}
        <div class="gp-grid">
          ${entries.map(([n, d, a, href]) => `<div class="gp-card"><h3>${n}</h3><p>${d}</p>
            <div class="row-end"><span class="gp-tag">可用</span><a class="btn s" href="${href}" ${href.startsWith('http') ? 'target="_blank" rel="noopener"' : ''} onclick="${href === '#' ? "PS.toast('素材库待导入');return false;" : ''}">${a}</a></div></div>`).join('')}
        </div>
        <div class="gp-panel" style="margin-top:16px">
          <b style="font-size:14px">二创作品记录</b>
          <div class="gp-empty" style="margin-top:12px">尚未接入生成记录。接入后每条作品带生成引擎、时间、投稿状态与水印版本。</div>
        </div>
        <div class="gp-panel" style="margin-top:16px">
          <b style="font-size:14px">素材字段口径</b>
          ${defs([
            ['素材类型', '场景概念图 / 外观立绘 / 四格漫画 / 封面'],
            ['来源', 'AI 生成 / 官方素材 / 玩家投稿，三类分别归档'],
            ['授权状态', '带水印可展示 / 已授权商用 / 不可用，任何素材必须标注'],
            ['关联版本', '素材服务哪一期版本或活动'],
          ])}
        </div>
      </div>`);
  };

  // ================= 渠道发布（自动填表发布，复用上游 CDP 能力） =================
  PS.pages.publish = function (sub) {
    ensureCss();
    const queue = (PS.S.publishEpisodes || []);
    const online = PS.backendOnline !== false;
    const rows = queue.map(ep => {
      const tasks = Object.entries(ep.tasks || {});
      const done = tasks.filter(([k, t]) => t.state === 'published').length;
      return `<tr>
        <td>EP${ep.episode}</td>
        <td>${tasks.length ? tasks.map(([k]) => k).join('、') : '—'}</td>
        <td>${done}/${tasks.length} 已发</td>
        <td>${ep.videoPath ? '有素材' : '待备'}</td>
        <td><a class="btn s" href="#pub-confirm">进入发布 ›</a></td>
      </tr>`;
    }).join('');
    const channels = ['公众号', '微博', 'B站', '抖音', '小红书', '官网', 'TapTap', '游戏圈'];
    const body = `
      <div class="stack" style="padding:4px 0 40px">
        ${head('渠道发布', '同一份信息表分发到多渠道。自动填表由专用 Chrome + CDP 完成，发布前过 8 项合规检查，最终发送前人工确认。')}
        <div class="gp-panel">
          <b style="font-size:14px">发布流水线（对接上游自动填表）</b>
          ${online ? `<table class="gp-table" style="margin-top:10px">
            <thead><tr><th>任务</th><th>渠道</th><th>进度</th><th>素材</th><th></th></tr></thead>
            <tbody>${rows || '<tr><td colspan="5" class="sub" style="text-align:center;padding:18px">暂无发布任务。在中控新建内容后进入发布流水线。</td></tr>'}</tbody>
          </table>
          <div class="gp-empty" style="margin-top:10px">自动填表流程：稿件定稿 → 平台草稿由专用 Chrome 自动填充（标题/封面/正文/话题）→ 人工最终确认 → 发布 → 自动回采阅读与互动数据。</div>` :
          `<div class="cmp-empty">后端未连接：启动 park-studio serve 后可使用自动填表发布。</div>`}
        </div>
        <div class="gp-panel" style="margin-top:16px">
          <b style="font-size:14px">渠道清单与自动化程度</b>
          <table class="gp-table" style="margin-top:10px">
            <thead><tr><th>渠道</th><th>自动填表</th><th>说明</th></tr></thead>
            <tbody>
              <tr><td>公众号</td><td>自动（CDP）</td><td>草稿箱自动填充，人工群发</td></tr>
              <tr><td>微博</td><td>自动（CDP）</td><td>自动填充正文与图，人工确认发送</td></tr>
              <tr><td>B站 / 抖音 / 小红书</td><td>自动（CDP）</td><td>标题封面正文自动填，人工点发布</td></tr>
              <tr><td>官网 / TapTap / 游戏圈</td><td>手动</td><td>提供排版稿与素材包，人工粘贴</td></tr>
            </tbody>
          </table>
        </div>
        <div class="gp-panel" style="margin-top:16px">
          <b style="font-size:14px">发布前合规检查单（8 项，勾完才允许确认发送）</b>
          <ul class="gp-checks">
            <li>概率/保底/次数与公告、游戏内公示一致</li>
            <li>抽奖：参与≤3步、开奖时间、奖品数量、发放方式</li>
            <li>广告法：无绝对化用语</li>
            <li>未成年人：无诱导充值，含适龄提示</li>
            <li>充值返利：只写规则不承诺收益</li>
            <li>二创：授权范围与侵权处理条款</li>
            <li>品牌口径与法务签字</li>
            <li>数值、日期、道具名与信息表逐条复核</li>
          </ul>
        </div>
      </div>`;
    PS.shell('publish', [['渠道发布', '#publish']], body);
  };

  // ================= 活动运营 =================
  PS.pages.activity = function () {
    ensureCss();
    const days = ['一', '二', '三', '四', '五', '六', '日'];
    PS.shell('activity', [['活动运营', '#activity']], `
      <div class="stack" style="padding:4px 0 40px">
        ${head('活动运营', '活动日历、二创活动全流程与参与漏斗。')}
        <div class="gp-panel">
          <b style="font-size:14px">本周活动日历</b>
          <div class="gp-week" style="margin-top:12px">
            ${days.map(d => `<div class="gp-day">周${d}<br><span style="opacity:.5">—</span></div>`).join('')}
          </div>
        </div>
        <div class="gp-grid" style="margin-top:16px">
          <div class="gp-card">
            <h3>九尾天狐 · 二创征集</h3>
            <p>主题征集：新手组（平台直接生成）+ 进阶组（生成+深度加工），分组评选，投了就有奖。</p>
            <div class="row-end"><span class="gp-tag">方案就绪</span>
              <a class="btn s" href="https://github.com/xuehai3-cyber/community-ops-portfolio/tree/main/P2-%E4%BA%8C%E5%88%9B%E5%B9%B3%E5%8F%B0%E4%B8%8E%E6%96%B9%E6%A1%88/%E6%96%B9%E6%A1%88%E5%8C%85" target="_blank" rel="noopener">查看方案包 ›</a></div>
          </div>
          <div class="gp-card">
            <h3>活动数据</h3>
            <p>活动上线后自动汇总：参与人数、投稿数、生成次数、转化率。</p>
            <div class="row-end"><span class="gp-tag">○ 待接入</span></div>
          </div>
        </div>
        <div class="gp-panel" style="margin-top:16px">
          <b style="font-size:14px">参与漏斗</b>
          <div class="gp-steps">
            <div class="gp-step"><b>—</b>曝光</div>
            <div class="gp-step"><b>—</b>参与</div>
            <div class="gp-step"><b>—</b>投稿</div>
            <div class="gp-step"><b>—</b>获奖</div>
          </div>
        </div>
        <div class="gp-panel" style="margin-top:16px">
          <b style="font-size:14px">奖励库（数量待配置）</b>
          <table class="gp-table" style="margin-top:10px">
            <thead><tr><th>奖励</th><th>用途</th><th>库存</th><th>发放记录</th></tr></thead>
            <tbody>
              <tr><td>仙钞</td><td>参与奖 / 优选奖</td><td>—</td><td>—</td></tr>
              <tr><td>仙衣令</td><td>金银奖</td><td>—</td><td>—</td></tr>
              <tr><td>头像框 / 气泡框</td><td>参与奖</td><td>—</td><td>—</td></tr>
            </tbody>
          </table>
        </div>
      </div>`);
  };

  // ================= 复盘 =================
  PS.pages.review2 = function () {
    ensureCss();
    PS.shell('review2', [['复盘', '#review2']], `
      <div class="stack" style="padding:4px 0 40px">
        ${head('版本复盘', '版本结束后看渠道表现、内容归因与下周动作。')}
        <div class="gp-panel">
          <b style="font-size:14px">复盘指标</b>
          <table class="gp-table" style="margin-top:10px">
            <thead><tr><th>指标</th><th>目标</th><th>实际</th><th>差异</th></tr></thead>
            <tbody>
              ${['渠道曝光', '互动量', '官号涨粉', '活动参与率', '内容生产成本'].map(m => `<tr><td>${m}</td><td>—</td><td>—</td><td>—</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
        <div class="gp-panel" style="margin-top:16px">
          <b style="font-size:14px">三问归因（写能改的，不写空话）</b>
          ${defs([
            ['超出预期的是什么', '落到具体渠道或内容，说明为什么有效'],
            ['低于预期的是什么', '归因到具体环节：入口曝光 / 等待时长 / 奖励吸引力 / 主题'],
            ['重做改哪三件事', '每条：改什么 → 改成多少 → 依据哪条数据'],
          ])}
        </div>
        <div class="gp-panel" style="margin-top:16px">
          <b style="font-size:14px">联动</b>
          <p class="sub" style="font-size:12.5px;margin:6px 0 0">复盘模板与周报流程见作品集 P4 规划；本期数据接入后自动汇总到这里。</p>
        </div>
      </div>`);
  };
})();
