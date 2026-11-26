# 数据与备份

所有数据都在挂载的 `./data` 里。迁移就是把这个目录搬走。

## 目录里都是什么

| 路径 | 内容 | 重要性 |
| --- | --- | --- |
| `data/config.db` | 主库：配置、用户备注与到期、推送模板、排行、工单、美化与管控 | 核心，必须备份 |
| `data/backups/` | 系统自动/手动生成的备份包（`.zip`） | 看情况清理 |
| `data/system.log*` | 系统日志，5MB 滚动两份 | 排查用 |
| `data/beautify_cache/` | 封面美化生成缓存 | 可重建 |
| `data/image_cache/` | 海报图片缓存 | 可重建 |
| `data/tg_bot_offset.json` | TG 轮询偏移量，防重启后重复处理 | 建议保留 |
| `data/playback_db_cache.json` | 直读模式下播放库的寻址缓存 | 可重建 |

## 系统自带的备份（先看这个）

不用敲命令，后台就有：

| 方式 | 位置 | 说明 |
| --- | --- | --- |
| 手动备份 | 系统设置 → 手动备份 · 下载到电脑 | 当场生成一份，直接下载 |
| 自动备份 | 系统设置 → 自动备份 · 存到 NAS | 设频率和保留份数，自动存到 `data/backups/` |
| 恢复 | 系统设置 → 选择备份包恢复 | **覆盖恢复**，会覆盖当前配置 |

::: danger 恢复是覆盖
点「覆盖恢复」后，当前的配置会被备份包里的内容整个替换掉。恢复前先手动备份一份现在的状态，否则出问题没有回头路。
:::

## 整目录备份（保险做法）

自动备份只备份配置，不含缓存和日志。想整份搬走：

```bash
docker compose stop
tar -czf emby-tracker-data-$(date +%Y%m%d).tar.gz data/
docker compose start
```

停容器是为了保证 SQLite 一致性 —— 热拷出来的 `.db` 有概率损坏。

::: warning 升级前一定先备份
`config.db` 启动时会自动加列升级，一般能兼容新版本，但数据库没有后悔药。
:::

## 升级

改 compose 里的版本号，然后：

```bash
docker compose pull
docker compose up -d
```

数据目录不动，配置不会丢。

## 迁移到别的机器

1. 把整个项目目录（含 `data/`）拷过去
2. 改好 `.env` 和 compose 里的挂载路径
3. `docker compose up -d`

换了机器要重新绑一次设备：设备码跟着 `/etc/machine-id` 走，新机器就是新设备码。
