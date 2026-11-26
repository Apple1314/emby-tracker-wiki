# 数据引擎

系统有两种取播放数据的方式，装的时候选一个，装好后也能在后台改。

## 直读挂载库（`direct`）

直接读挂载进容器的数据库文件，秒级全量扫描，最快。

**前提**：

1. Emby 装了 **Playback Reporting** 插件
2. 宿主机上 Emby 的 `config/data` 目录挂到容器的 `/emby-data`（只读）

```yaml
volumes:
  - /你的Emby配置路径/config/data:/emby-data:ro
```

## API 穿透（`api`）

通过 Emby 的接口取数，跨物理机也能用，通用性强，速度慢一些。

**前提**：Emby 装了 Playback Reporting 插件（数据源还是那个插件的接口）。

## 怎么选

| 情况 | 选哪个 |
| --- | --- |
| 容器和 Emby 在同一台机器，能挂目录 | `direct` |
| 容器和 Emby 在不同机器 | `api` |
| 挂载权限搞不定（比如 Emby 在别的容器里） | `api` |
| 数据量很大，要秒开 | `direct` |

::: tip 判断直读有没有生效
日志里搜 `命中持久化直读数据库路径`，出现类似这一行就说明读到了：

```
[播放数据] 命中持久化直读数据库路径: /emby-data/playback_reporting.db
```

数据洞察页如果提示「直读模式失败」，说明路径没覆盖到，改挂载或换 `api`。
:::

::: warning 换了引擎要重启
后台改 `DATA_ENGINE` 后会重建连接；如果发现数据没变，重启一下容器最稳。
:::
