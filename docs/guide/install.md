# 部署安装

装完这一章，能打开后台登录进去，其他都往后放。

## 准备清单

开始之前，先备齐三样东西：

| 需要 | 说明 |
| --- | --- |
| Emby 地址 + API 密钥 | 地址如 `http://192.168.1.10:8096`。密钥在 Emby 后台 → 设置 → 高级 → API 密钥，用管理员账号生成 |
| 授权卡密 | 购买时发放的 `LICENSE_KEY`，必填。缺失或失效时所有接口都会拒绝访问 |
| 两个 Emby 插件 | **Playback Reporting**（播放数据）和 **Webhooks**（入库推送）。不装也能跑，但对应功能是空的 |

::: danger Playback Reporting 必须装
播放历史、观看排行、数据洞察的数据全部来自这个插件生成的 `playback_reporting.db`。没装插件就没有这个文件，后面怎么配都是空表。
:::

另外先决定一件事：**容器和 Emby 是不是同一台机器**。同机用直读模式（快），跨机用 API 模式（通用）。

## 使用 Docker Compose（推荐）

### 第 1 步：建目录

```bash
mkdir -p /vol1/1000/emby-tracker
cd /vol1/1000/emby-tracker
```

### 第 2 步：写 `.env`

只有卡密是必填项，其余可以留空，装好后在后台补。

```ini
LICENSE_KEY=你的授权卡密
EMBY_URL=http://192.168.1.10:8096
EMBY_API=Emby后台生成的API密钥
TMDB_API_KEY=可选，追剧排期与海报用
DATA_ENGINE=direct
TZ=Asia/Shanghai
```

### 第 3 步：写 `docker-compose.yml`

::: code-group

```yaml [同机 · 直读模式]
services:
  emby-tracker:
    image: suyuzhi/emby-tracker:1.0.0
    container_name: emby-tracker
    restart: unless-stopped
    ports:
      - "8080:8080"   # 管理后台
      - "8888:8888"   # 用户前台
    volumes:
      - ./data:/app/data
      - /你的Emby配置路径/config/data:/emby-data:ro
      - /etc/machine-id:/etc/machine-id:ro
    env_file:
      - .env
    environment:
      - TZ=Asia/Shanghai
```

```yaml [跨机 · API 模式]
services:
  emby-tracker:
    image: suyuzhi/emby-tracker:1.0.0
    container_name: emby-tracker
    restart: unless-stopped
    ports:
      - "8080:8080"   # 管理后台
      - "8888:8888"   # 用户前台
    volumes:
      - ./data:/app/data
      - /etc/machine-id:/etc/machine-id:ro
    env_file:
      - .env
    environment:
      - TZ=Asia/Shanghai
```

:::

API 模式下 `.env` 里要写 `DATA_ENGINE=api`。

::: danger `/etc/machine-id` 这一行不能删
它是授权用的机器码。不挂的话，重建容器会被判定成换了设备，需要重新绑定。
:::

### 第 4 步：启动

```bash
docker compose pull
docker compose up -d
```

## 不用 Compose：docker run

```bash
docker run -d \
  --name emby-tracker \
  --restart unless-stopped \
  -p 8080:8080 \
  -p 8888:8888 \
  -v $(pwd)/data:/app/data \
  -v /你的Emby配置目录/data:/emby-data:ro \
  -v /etc/machine-id:/etc/machine-id:ro \
  --env-file .env \
  suyuzhi/emby-tracker:1.0.0
```

API 模式请删掉 `-v .../emby-data` 那一行。

## 验证装成功了

```bash
docker compose ps
docker compose logs --tail=60 emby-tracker
```

日志里出现这两行，说明两个端口都起来了：

- `[System] 管理后台核心服务已在 8080 端口启动`
- `[System] 用户社区服务已在 8888 端口启动`
- 再看到 `[授权系统] 验证通过`，说明卡密正常

浏览器打开：

| 地址 | 是什么 |
| --- | --- |
| `http://服务器IP:8080` | 管理后台 |
| `http://服务器IP:8888` | 用户前台 |
| `http://服务器IP:8080/healthz` | 健康检查，返回 `ok` 即正常 |

::: tip 刚启动的几秒里接口会返回 403
那是授权还在校验，不是故障。刷新一下就好。
:::

## 装不上？先看这两种

- **日志提示 data 目录没权限**：容器以 uid 1000 运行，执行 `chown -R 1000:1000 ./data`
- **端口被占用**：改 compose 左边那个端口，比如 `"18080:8080"`，容器内部不用动

## 下一步

装好后请继续[首次登录](/guide/first-run)。
