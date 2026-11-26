---
layout: home
---

<HomeHero />

<section class="et-sec">
  <div class="et-center">
    <span class="et-eyebrow">Core Engine</span>
    <h2 class="et-h2">为真实运维场景设计</h2>
    <p class="et-sub">不追求大而全。几个人到十几个人的小服，天天要处理的就那几件事——今天更了没、谁在超并发、新片推没推出去。</p>
  </div>
  <div class="et-grid">
    <div class="et-card et-card--hero">
      <span class="et-num">01</span>
      <h3><a href="/features/calendar">追剧日历</a></h3>
      <p>接 TMDB 排期，把在追的剧摊开成一整周日历：今天该更哪部、缺了哪集，一眼看完，不用再翻群聊。</p>
    </div>
    <div class="et-card">
      <span class="et-num">02</span>
      <h3><a href="/features/users">用户管理</a></h3>
      <p>批量开号、套用模板权限、账号到期自动封禁、家长控制、一键换头像。</p>
    </div>
    <div class="et-card">
      <span class="et-num">03</span>
      <h3><a href="/features/simulplay">并发限制</a></h3>
      <p>每 5 秒巡检 Emby 会话，按账号统计并发路数，超限记录并提醒，可定时封禁自动解封。</p>
    </div>
    <div class="et-card">
      <span class="et-num">04</span>
      <h3><a href="/features/emby-settings/push">入库推送</a></h3>
      <p>接 Emby Webhook，新片入库自动推 Telegram，自动带海报，同剧多集合并成一条。</p>
    </div>
    <div class="et-card">
      <span class="et-num">05</span>
      <h3><a href="/features/ranking">播放排行</a></h3>
      <p>日 / 周 / 月 / 年榜单，按用户或全站统计，可定时生成图片推送到频道。</p>
    </div>
    <div class="et-card">
      <span class="et-num">06</span>
      <h3><a href="/features/tickets">求片工单</a></h3>
      <p>用户在前台提交求片与反馈，后台统一处理、标记状态，不用在群里刷消息。</p>
    </div>
  </div>
</section>

<section class="et-sec">
  <div class="et-center">
    <span class="et-eyebrow">Quick Start</span>
    <h2 class="et-h2">三步跑起来</h2>
    <p class="et-sub">需要一台装了 Docker 的机器，群晖、飞牛、威联通或普通 Linux 服务器都行。</p>
  </div>
  <div class="et-steps">
    <div class="et-step">
      <span class="k">1</span>
      <h4>准备配置</h4>
      <p>填好 <code>.env</code>，只有授权卡密是必填项，其余装好后在后台补。</p>
    </div>
    <div class="et-step">
      <span class="k">2</span>
      <h4>启动容器</h4>
      <p><code>docker compose up -d</code>，镜像自动匹配 amd64 / arm64。</p>
    </div>
    <div class="et-step">
      <span class="k">3</span>
      <h4>登录配置</h4>
      <p>打开 8080 改密码，填 Emby 地址与 API 密钥，首页就有数据了。</p>
    </div>
  </div>
</section>

<section class="et-sec et-sec--tight">
  <div class="et-support">
    <div class="et-support-txt">
      <h3>装的时候卡住了？</h3>
      <p>常见坑位都在 FAQ 里：machine-id 挂载、Playback Reporting 插件、data 目录权限、代理 DNS 污染。群里提问前先搜一遍，多半已经有答案。</p>
    </div>
    <div class="et-support-act">
      <a class="et-btn" href="/guide/install">部署指南</a>
      <a class="et-btn et-btn--ghost" href="/support">官方群组</a>
    </div>
  </div>
</section>
