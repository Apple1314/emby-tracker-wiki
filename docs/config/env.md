# 环境变量

`.env` 里能填的所有项。**只有卡密是必填**，其余留空也能启动，装好后在后台补。

::: tip 预填机制
`EMBY_URL` / `EMBY_API` / `TMDB_API_KEY` / `TG_*` / `PROXY_*` / `DATA_ENGINE` 这些会在**首次启动**时写入数据库，之后就以管理后台的修改为准 —— 再改 `.env` 不会覆盖已有配置。

所以：装的时候填，或者装好后在后台填，二选一。别指望改了 `.env` 重启就生效。
:::

## 授权

| 变量 | 必填 | 说明 |
| --- | --- | --- |
| `LICENSE_KEY` | **是** | 授权卡密。缺失或失效时所有接口拒绝访问 |
| `LICENSE_REQUIRE_SIG` | 否 | 是否强制校验授权响应的签名，`1` 强制（默认）/ `0` 关闭。**只用于排障，日常保持 1** |

## Emby

| 变量 | 必填 | 说明 |
| --- | --- | --- |
| `EMBY_URL` | 建议 | Emby 地址，如 `http://192.168.1.10:8096`，结尾不加斜杠 |
| `EMBY_API` | 建议 | Emby 系统 API 密钥 |
| `EMBY_DATA_PATH` | 可选 | 宿主机上 Emby 的 `config/data` 路径，仅直读模式需要 |
| `DATA_ENGINE` | 可选 | `direct` 直读挂载库（默认）/ `api` 接口穿透 |

## TMDB

| 变量 | 必填 | 说明 |
| --- | --- | --- |
| `TMDB_API_KEY` | 可选 | 追剧排期、海报、探索发现需要。themoviedb.org 免费申请 |

## Telegram

| 变量 | 必填 | 说明 |
| --- | --- | --- |
| `TG_BOT_TOKEN` | 可选 | 通用 Bot，负责命令查询 |
| `TG_CHAT_ID` | 可选 | 接收推送的会话 ID，频道以 `-100` 开头 |
| `PUSH_TG_BOT_TOKEN` | 可选 | 独立推送 Bot，负责入库与排行推送 |
| `PUSH_TG_CHAT_ID` | 可选 | 推送目标 |
| `LIMIT_TG_BOT_TOKEN` | 可选 | 独立限制 Bot，负责并发与封禁通知 |
| `LIMIT_TG_CHAT_ID` | 可选 | 限制通知目标 |

专用 Bot 留空时自动回退到通用 Bot。详见 [Telegram 配置](/config/telegram)。

## 网络

| 变量 | 必填 | 说明 |
| --- | --- | --- |
| `PROXY_ENABLED` | 可选 | `1` 启用 / `0` 关闭 |
| `PROXY_PROTOCOL` | 可选 | `socks5` 或 `http` |
| `PROXY_ADDRESS` | 可选 | 代理地址 |
| `PROXY_PORT` | 可选 | 代理端口 |
| `PROXY_USER` | 可选 | 代理认证用户名，无认证留空 |
| `PROXY_PASS` | 可选 | 代理认证密码 |
| `CORS_ORIGINS` | 可选 | 跨域白名单。同源部署不用填 |

## 其他

| 变量 | 必填 | 说明 |
| --- | --- | --- |
| `TZ` | 可选 | 时区，默认 `Asia/Shanghai` |
| `SSL_VERIFY` | 可选 | 是否校验 HTTPS 证书，`1` 开启（默认） |

::: danger `SSL_VERIFY=0` 有风险
关掉证书校验后，配合 `LICENSE_REQUIRE_SIG=0` 就存在被伪造授权服务器绕过的可能。只在网络环境确实有证书问题时临时用。
:::

::: warning `CORS_ORIGINS` 不是必填项
管理后台（8080）和用户前台（8888）都是「页面 + 接口同源」，默认不需要跨域。填了反而是主动放开。
:::
