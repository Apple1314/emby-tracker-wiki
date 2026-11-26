import { defineConfig } from 'vitepress'

/** 中文分词：整词 + 二元组，解决本地搜索对中文不友好的问题 */
const cjkTokenize = (text: string): string[] => {
  const words = String(text)
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean)
  const out: string[] = []
  for (const w of words) {
    const chars = Array.from(w)
    if (chars.length <= 2) {
      out.push(w)
      continue
    }
    out.push(w)
    for (let i = 0; i < chars.length - 1; i++) out.push(chars[i] + chars[i + 1])
  }
  return out
}

/** 群组与作者联系方式：改这一处就能全站生效 */
const LINKS = {
  group: 'https://t.me/+FmehUCdz1Tc0NDVh',
  telegram: 'https://t.me/sixianxiaozhushoubot',
  mail: 'mailto:srd521zd@gmail.com'
}

/**
 * GitHub Pages 上的站点根路径。
 * - 仓库名是 `xxx.github.io` → 根路径 `/`
 * - 普通仓库 → `/仓库名/`
 * 本地跑（没有 GITHUB_REPOSITORY）时也是 `/`。
 */
const REPO = (process.env.GITHUB_REPOSITORY ?? '').split('/')[1] ?? ''
const BASE = REPO && !REPO.endsWith('.github.io') ? `/${REPO}/` : '/'

export default defineConfig({
  lang: 'zh-CN',
  title: 'Emby管家 Pro',
  description: '小型 Emby 服务器的追剧日历、用户管理与并发限制后台',
  base: BASE,
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ['meta', { name: 'theme-color', content: '#0A84FF' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }]
  ],

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Emby管家 Pro',

    nav: [
      { text: '指南', link: '/guide/', activeMatch: '/guide/' },
      { text: '功能', link: '/features/', activeMatch: '/features/' },
      { text: '配置', link: '/config/env', activeMatch: '/config/' },
      { text: '常见问题', link: '/faq', activeMatch: '/faq' },
      {
        text: '官方群组',
        activeMatch: '/support',
        items: [
          { text: 'Telegram 群组', link: LINKS.group },
          { text: '提问前先看这些', link: '/support#先自查这三步' }
        ]
      },
      {
        text: '联系作者',
        items: [
          { text: 'Telegram 私聊', link: LINKS.telegram },
          { text: '邮箱', link: LINKS.mail },
          { text: '授权与换绑', link: '/support#授权相关' }
        ]
      }
    ],

    sidebar: {
      '/guide/': [
        {
          text: '开始使用',
          items: [
            { text: '阅读指引', link: '/guide/' },
            { text: '部署安装', link: '/guide/install' },
            { text: '首次登录', link: '/guide/first-run' },
            { text: '系统设置', link: '/guide/settings' },
            { text: '数据与备份', link: '/guide/backup' },
            { text: '支持与联系', link: '/support' }
          ]
        }
      ],
      '/features/': [
        {
          text: '功能总览',
          items: [{ text: '菜单地图', link: '/features/' }]
        },
        {
          text: '后台菜单（按左侧顺序）',
          items: [
            { text: '1 · 仪表盘', link: '/features/dashboard' },
            { text: '2 · 用户管理', link: '/features/users' },
            { text: '3 · 播放历史', link: '/features/playback' },
            { text: '4 · 观看排行', link: '/features/ranking' },
            { text: '5 · 追剧排期', link: '/features/calendar' },
            { text: '6 · 数据洞察', link: '/features/insights' },
            { text: '7 · 缺集查询', link: '/features/missing' },
            { text: '8 · 实时监控', link: '/features/simulplay' },
            {
              text: '9 · Emby 设置',
              link: '/features/emby-settings',
              collapsed: false,
              items: [
                { text: '9.1 推送通知', link: '/features/emby-settings/push' },
                { text: '9.2 推送变量', link: '/features/emby-settings/push-vars' },
                { text: '9.3 封面美化', link: '/features/emby-settings/beautify' },
                { text: '9.4 客户端管控', link: '/features/emby-settings/client-block' }
              ]
            },
            { text: '10 · 工单大厅', link: '/features/tickets' },
            { text: '11 · 代理测试', link: '/features/proxy-test' },
            { text: '12 · 系统日志', link: '/features/syslog' },
            { text: '13 · 系统设置', link: '/guide/settings' }
          ]
        },
        {
          text: '其他入口',
          items: [
            { text: '用户前台（8888）', link: '/features/frontend' },
            { text: 'Telegram 机器人', link: '/features/telegram' }
          ]
        }
      ],
      '/config/': [
        {
          text: '配置参考',
          items: [
            { text: '环境变量', link: '/config/env' },
            { text: '数据引擎', link: '/config/engine' },
            { text: '网络与代理', link: '/config/proxy' },
            { text: 'Telegram 配置', link: '/config/telegram' }
          ]
        }
      ]
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
          modal: {
            noResultsText: '没有找到结果',
            resetButtonTitle: '清空',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭'
            }
          }
        },
        miniSearch: {
          options: {
            tokenize: cjkTokenize
          }
        }
      }
    },

    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色',
    darkModeSwitchTitle: '切换到深色',
    sidebarMenuLabel: '目录',
    returnToTopLabel: '回到顶部',
    lastUpdatedText: '最后更新',
    externalLinkIcon: true,

    footer: {
      message: 'Emby管家 Pro · 文档随版本更新',
      copyright: '镜像 suyuzhi/emby-tracker'
    }
  }
})
