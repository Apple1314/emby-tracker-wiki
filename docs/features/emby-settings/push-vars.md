# 9.2 推送变量

模板里可直接使用的变量。后台「查看变量」按钮里也有同一份列表，点一下即可插入。

## 电影模板

| 变量 | 说明 |
| --- | --- |
| `{{movieTitle}}` | 电影标题 |
| `{{movieTypeYear}}` | 类型与年份 |
| `{{moviePremiereDateLine}}` | 上映日期整行 |
| `{{movieRatingLine}}` | 评分整行 |
| `{{movieGenresLine}}` | 类型整行 |
| `{{movieTmdbLine}}` | TMDB 编号整行 |
| `{{movieImdbLine}}` | IMDb 编号整行 |
| `{{movieLinksLine}}` | TMDB / IMDb 链接整行 |
| `{{movieActorsLine}}` | 主演整行 |
| `{{movieVideoSpecLine}}` | 资源规格：分辨率、压制组、编码、音轨 |
| `{{movieOverviewBlock}}` | 简介块，截断 260 字 |
| `{{movieTime}}` | 推送时间 |

## 电视模板

| 变量 | 说明 |
| --- | --- |
| `{{tvTitle}}` | 剧名 |
| `{{tvEpisodeCountLine}}` | 本次入库集数 |
| `{{tvEpisodeAirDateLine}}` | 本次更新日期 |
| `{{tvEpisodeDetailLine}}` | 集数明细，如 `S01E01-S01E04` |
| `{{tvTypeYear}}` | 类型与年份 |
| `{{tvRatingLine}}` | 评分整行 |
| `{{tvGenresLine}}` | 类型整行 |
| `{{tvTmdbLine}}` | TMDB 编号整行 |
| `{{tvImdbLine}}` | IMDb 编号整行 |
| `{{tvTvdbLine}}` | TVDB 编号整行 |
| `{{tvLinksLine}}` | 三方链接整行 |
| `{{tvStudiosLine}}` | 出品平台 |
| `{{tvActorsLine}}` | 主演整行 |
| `{{tvOverviewBlock}}` | 简介块 |
| `{{tvTime}}` | 推送时间 |

::: tip `xxxLine` 和 `xxxBlock` 的区别
`Line` 结尾的是一整行（已含标签与换行），直接放模板里就是一行完整信息；`Block` 是段落块，适合放在结尾。

所以模板里不用再自己加「评分：」这类前缀，否则会重复。
:::
