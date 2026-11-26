<template>
  <section class="et-hero">
    <div class="et-hero-inner">
      <div class="et-hero-copy">
        <span class="et-kicker">Emby Ops Automation</span>

        <h1 class="et-title">
          给小型 Emby 服务器打造的
          <span class="et-title-grad">追剧日历与运维后台</span>
        </h1>

        <p class="et-lead">
          几个人的小服，或者十几个人的家庭服，最合适。今天该更哪部、缺了哪集，一屏看完；
          开号、控并发、推通知，也在同一个后台。
        </p>

        <div class="et-actions">
          <a class="et-primary" href="/guide/install">部署安装</a>
          <a class="et-ghost" href="/features/calendar">看看追剧日历</a>
          <a class="et-ghost" href="https://t.me/+FmehUCdz1Tc0NDVh" target="_blank" rel="noopener">官方群组</a>
        </div>

        <ul class="et-tags">
          <li>追剧日历</li>
          <li>TMDB 智能联动</li>
          <li>Docker 一键部署</li>
          <li>amd64 / arm64</li>
        </ul>
      </div>

      <div class="et-hero-visual" aria-hidden="true">
        <div class="cal">
          <div class="cal-top">
            <span class="cal-ico">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="5" width="18" height="16" rx="3" />
                <path d="M8 3v4M16 3v4M3 11h18" />
              </svg>
            </span>
            <span class="cal-name">追剧排期</span>
            <span class="cal-sub">TMDB 智能联动</span>
            <span class="cal-range">11/23 – 11/29</span>
          </div>

          <div class="cal-scroll">
            <div class="cal-grid">
              <div v-for="(d, i) in days" :key="'d' + i" class="cal-d">
                <span>{{ d.w }}</span>
                <b :class="{ today: d.n === 26 }">{{ d.n }}</b>
              </div>

              <div
                v-for="(c, i) in cells"
                :key="'c' + i"
                class="cal-cell"
                :class="{ 'is-off': c.state === 'off', 'is-today': c.state === 'today' }"
              >
                <div class="cal-p" :style="{ background: c.bg }">
                  <i class="cal-dot" :class="'dot-' + c.state" />
                  <span class="cal-ep">{{ c.ep }}</span>
                </div>
                <span class="cal-t">{{ c.name }}</span>
              </div>
            </div>
          </div>

          <div class="cal-leg">
            <span><i class="dot-in" />已入库</span>
            <span><i class="dot-today" />今日更新</span>
            <span><i class="dot-off" />未播出</span>
            <em>本周 12 部在追</em>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const days = [
  { w: '周一', n: 23 },
  { w: '周二', n: 24 },
  { w: '周三', n: 25 },
  { w: '周四', n: 26 },
  { w: '周五', n: 27 },
  { w: '周六', n: 28 },
  { w: '周日', n: 29 }
]

type Cell = {
  name: string
  ep: string
  state: 'in' | 'today' | 'off'
  bg: string
}

const cells: Cell[] = [
  // 第一排：本周已更新的
  { name: '独一无二的浪漫', ep: 'E05-06', state: 'in', bg: 'linear-gradient(165deg,#4a5c9e 0%,#2b2f5e 60%,#1b1c3a 100%)' },
  { name: '两京十五日', ep: 'E11-12', state: 'in', bg: 'linear-gradient(165deg,#8c3a2a 0%,#5c2318 62%,#2c1310 100%)' },
  { name: '朝九晚六', ep: 'E01', state: 'in', bg: 'linear-gradient(165deg,#2f5a6b 0%,#1c3a48 62%,#0f2129 100%)' },
  { name: '沧元图', ep: 'E01', state: 'today', bg: 'linear-gradient(165deg,#7a3f9e 0%,#472663 62%,#241335 100%)' },
  { name: '大王饶命', ep: 'E11', state: 'in', bg: 'linear-gradient(165deg,#3f6b8e 0%,#264358 62%,#142430 100%)' },
  { name: '非常律师', ep: 'E09', state: 'in', bg: 'linear-gradient(165deg,#8e6a3f 0%,#584326 62%,#2c2214 100%)' },
  { name: '黑袍纠察队', ep: 'E05', state: 'off', bg: 'linear-gradient(165deg,#5c3a6b 0%,#362240 62%,#1c1224 100%)' },

  // 第二排：下周待更新的
  { name: '凡人修仙传', ep: 'E01-02', state: 'in', bg: 'linear-gradient(165deg,#2f6b5a 0%,#1c483c 62%,#0f2922 100%)' },
  { name: '仙逆', ep: 'E45', state: 'in', bg: 'linear-gradient(165deg,#6b3f8e 0%,#3f2658 62%,#22142c 100%)' },
  { name: '剑来', ep: 'E12', state: 'in', bg: 'linear-gradient(165deg,#8e4a3f 0%,#582c26 62%,#2c1714 100%)' },
  { name: '吞噬星空', ep: 'E88', state: 'today', bg: 'linear-gradient(165deg,#3f5c8e 0%,#263958 62%,#141e2c 100%)' },
  { name: '完美世界', ep: 'E156', state: 'off', bg: 'linear-gradient(165deg,#6b6b3f 0%,#424226 62%,#212114 100%)' },
  { name: '遮天', ep: 'E62', state: 'off', bg: 'linear-gradient(165deg,#3a6b6b 0%,#224242 62%,#112121 100%)' },
  { name: '斗罗大陆', ep: 'E264', state: 'off', bg: 'linear-gradient(165deg,#6b3f5c 0%,#42263a 62%,#21131d 100%)' }
]
</script>

<style scoped>
/* ============ Hero 容器（全宽深色） ============ */
.et-hero {
  position: relative;
  isolation: isolate;
  margin-left: var(--vp-offset, calc(50% - 50vw));
  margin-right: var(--vp-offset, calc(50% - 50vw));
  padding: 84px 24px 92px;
  background:
    radial-gradient(760px 460px at 82% 4%, rgba(122, 92, 255, 0.26), transparent 68%),
    radial-gradient(680px 420px at 6% -6%, rgba(10, 132, 255, 0.24), transparent 66%),
    linear-gradient(178deg, #07060e 0%, #0a0916 46%, #0b0a18 100%);
  overflow: hidden;
}

.et-hero::before {
  content: '';
  position: absolute;
  inset: 0 0 auto 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(122, 92, 255, 0.5), rgba(10, 132, 255, 0.5), transparent);
}

.et-hero-inner {
  display: grid;
  grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
  align-items: center;
  gap: 50px;
  max-width: 1230px;
  margin: 0 auto;
}

/* ============ 左侧文案 ============ */
.et-kicker {
  display: inline-block;
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  background: linear-gradient(96deg, #7fd3ff, #a48bff 62%, #e07bff);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  margin-bottom: 18px;
}

.et-title {
  margin: 0 0 20px;
  font-size: clamp(26px, 2.85vw, 40px);
  line-height: 1.2;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: #f3f4f9;
  border: 0;
  padding: 0;
}

.et-title-grad {
  display: block;
  background: linear-gradient(96deg, #ffffff 0%, #bcd9ff 42%, #a48bff 78%, #c98bff 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.et-lead {
  margin: 0 0 28px;
  max-width: 480px;
  font-size: 15.5px;
  line-height: 1.82;
  font-weight: 500;
  color: #a3a3b4;
}

.et-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 24px;
}

.et-primary,
.et-ghost {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 44px;
  padding: 0 20px;
  border-radius: 11px;
  font-size: 14.5px;
  font-weight: 600;
  text-decoration: none;
  transition: transform 0.18s ease, box-shadow 0.18s ease, background 0.18s ease, border-color 0.18s ease;
  white-space: nowrap;
}

.et-primary {
  color: #fff;
  background: linear-gradient(135deg, #7a5cff 0%, #4aa8ff 100%);
  box-shadow: 0 8px 24px rgba(94, 92, 230, 0.32);
}

.et-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 12px 30px rgba(94, 92, 230, 0.44);
}

.et-ghost {
  color: #dcdce6;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.04);
}

.et-ghost:hover {
  color: #fff;
  border-color: rgba(255, 255, 255, 0.28);
  background: rgba(255, 255, 255, 0.08);
  transform: translateY(-1px);
}

.et-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.et-tags li {
  padding: 5px 12px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.035);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.01em;
  color: #9c9cae;
}

/* ============ 右侧：追剧日历 ============ */
.et-hero-visual {
  position: relative;
  min-width: 0;
}

.et-hero-visual::before {
  content: '';
  position: absolute;
  inset: -10% -8% -6% -8%;
  background: radial-gradient(closest-side, rgba(122, 92, 255, 0.22), transparent 72%);
  filter: blur(14px);
  z-index: 0;
}

.cal {
  position: relative;
  z-index: 1;
  padding: 15px 15px 13px;
  border-radius: 18px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  background: linear-gradient(170deg, #13121f 0%, #0c0b17 100%);
  box-shadow: 0 28px 70px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.06);
}

.cal-top {
  display: flex;
  align-items: center;
  gap: 9px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
}

.cal-ico {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  width: 26px;
  height: 26px;
  border-radius: 8px;
  background: linear-gradient(140deg, #4aa8ff, #7a5cff);
  box-shadow: 0 4px 12px rgba(94, 92, 230, 0.35);
}

.cal-name {
  font-size: 14px;
  font-weight: 800;
  color: #eceef6;
  letter-spacing: 0.01em;
}

.cal-sub {
  font-size: 13px;
  font-weight: 500;
  color: #7f7f92;
}

.cal-range {
  margin-left: auto;
  font-size: 13px;
  font-weight: 600;
  color: #a9aab9;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.cal-scroll {
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
}

.cal-scroll::-webkit-scrollbar {
  display: none;
}

.cal-grid {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 10px 8px;
  padding-top: 6px;
}

.cal-d {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 8px 0 10px;
}

.cal-d span {
  font-size: 13px;
  font-weight: 600;
  color: #7f7f92;
}

.cal-d b {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  font-size: 13px;
  font-weight: 700;
  color: #cfd0dd;
  font-variant-numeric: tabular-nums;
}

.cal-d b.today {
  color: #fff;
  background: linear-gradient(140deg, #4aa8ff, #7a5cff);
  box-shadow: 0 4px 14px rgba(94, 92, 230, 0.5);
}

.cal-cell {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding-bottom: 4px;
  transition: opacity 0.2s ease;
}

.cal-cell.is-off {
  opacity: 0.45;
}

.cal-p {
  position: relative;
  aspect-ratio: 2 / 3;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  overflow: hidden;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.04);
}

/* 左上角一层柔光，让纯色块看起来像封面而不是色卡 */
.cal-p::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 0;
  background:
    radial-gradient(130% 85% at 18% 0%, rgba(255, 255, 255, 0.2), transparent 58%),
    linear-gradient(180deg, rgba(255, 255, 255, 0.05), transparent 38%);
}

/* 海报底部压一层暗色，让集数看得清 */
.cal-p::after {
  content: '';
  position: absolute;
  inset: auto 0 0 0;
  height: 62%;
  z-index: 1;
  background: linear-gradient(180deg, transparent, rgba(5, 5, 12, 0.88));
}

.cal-cell.is-today .cal-p {
  box-shadow: 0 0 0 1.5px rgba(74, 168, 255, 0.9), 0 10px 26px rgba(74, 168, 255, 0.24);
}

.cal-ep {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 6px;
  z-index: 2;
  text-align: center;
  font-size: 13px;
  font-weight: 700;
  color: #fff;
  letter-spacing: 0.02em;
  font-variant-numeric: tabular-nums;
}

.cal-dot {
  position: absolute;
  top: 5px;
  right: 5px;
  z-index: 2;
  width: 7px;
  height: 7px;
  border-radius: 50%;
}

.dot-in {
  background: #30d158;
  box-shadow: 0 0 0 3px rgba(48, 209, 88, 0.16);
}

.dot-today {
  background: #4aa8ff;
  box-shadow: 0 0 0 3px rgba(74, 168, 255, 0.2);
}

.dot-off {
  background: rgba(255, 255, 255, 0.3);
}

.cal-t {
  margin-top: 7px;
  height: 2.7em;
  overflow: hidden;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.35;
  color: #c2c3d2;
  text-align: center;
}

.cal-cell.is-today .cal-t {
  color: #eaf2ff;
}

.cal-leg {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 12px;
  padding-top: 11px;
  border-top: 1px solid rgba(255, 255, 255, 0.07);
}

.cal-leg span {
  display: inline-flex;
  align-items: center;
  font-size: 13px;
  font-weight: 600;
  color: #888a9c;
}

.cal-leg i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  margin-right: 6px;
}

.cal-leg em {
  margin-left: auto;
  font-style: normal;
  font-size: 13px;
  font-weight: 600;
  color: #a9aab9;
  white-space: nowrap;
}

/* ============ 响应式 ============ */
@media (max-width: 1000px) {
  .et-hero-inner {
    grid-template-columns: 1fr;
    gap: 40px;
    max-width: 720px;
  }
  .et-lead {
    max-width: 640px;
  }
  .et-hero {
    padding-top: calc(var(--vp-nav-height, 64px) + 52px);
    padding-bottom: 64px;
  }
}

@media (max-width: 560px) {
  .et-title {
    font-size: 27px;
  }
  .et-lead {
    font-size: 15px;
  }
  .et-primary,
  .et-ghost {
    height: 42px;
    padding: 0 16px;
    font-size: 14px;
  }
  /* 56px 上下口径：500~560 宽度七列全放得下，再窄才本地横滑 */
  .cal-grid {
    grid-template-columns: repeat(7, minmax(52px, 1fr));
  }
  .cal-leg em {
    display: none;
  }
}
</style>
