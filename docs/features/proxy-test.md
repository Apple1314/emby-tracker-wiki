# 11 · 代理测试

位置：左侧菜单「代理测试」。给容器常访问的 9 个外部服务做一次连通性体检。

## 前提

代理本身要在[系统设置](/guide/settings)里配好，这一页只负责检测，不负责配置。

## 检测的 9 个目标

| 服务 | 用在哪 |
| --- | --- |
| `api.themoviedb.org` | TMDB 主接口（排期、探索、搜索） |
| `api.tmdb.org` | TMDB 备用域名 |
| `www.themoviedb.org` | TMDB 网页 |
| `image.tmdb.org` | 海报图床 |
| `api.thetvdb.com` | TVDB（剧集补充信息） |
| `webservice.fanart.tv` | Fanart 背景图 |
| `api.telegram.org` | Telegram Bot 接口 |
| `telegram.me` | Telegram 短链 |
| `github.com` | 更新与素材 |

## 结果怎么看

| 状态 | 含义 |
| --- | --- |
| 连通 | 正常，附带毫秒延迟 |
| 可达（需要认证，HTTP 401/403） | 网络通了，只是没带密钥 —— **这是好事** |
| 可达（根路径无资源，HTTP 404） | 通了，只是根路径没内容 |
| FAIL | 真不通，后面附具体错误 |

::: tip 看到 401 不要慌
401 和 403 说明请求已经到达目标服务器，属于网络层正常。真正有问题的是 `FAIL` 和超时。
:::

::: warning 全部 FAIL
说明代理没生效。先确认代理地址端口对不对，再确认代理本身在跑。见[网络与代理](/config/proxy)。
:::

## 一个容易误判的情况

如果 TMDB 几个域名显示「连通」，但用户前台「发现片库」还是空的，那不是代理问题，是域名解析的事。见[网络与代理的已知问题](/config/proxy#tmdb-dns)。
