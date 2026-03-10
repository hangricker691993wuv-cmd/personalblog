---
title: Docker部署实战
date: 2026-03-10 00:00:00
categories:
  - 容器
tags:
  - Docker
  - 部署
  - 容器技术
  - 服务器
---

# Docker部署实战

# 一、概览

![](/images/Docker部署实战/image.png)

# 二、使用xshell连接服务器

![](/images/Docker部署实战/image1.png)

# 三、配置相关环境

## 3.1 配置docker commpose（一般自带）

安装 Docker Compose

```bash
sudo apt update
sudo apt install docker-compose-plugin -y
```

验证

```bash
docker compose version
```

## 3.2 配置portainer（管理docker中的服务,一般不用）

```bash
# 创建数据卷（用于保存配置）
docker volume create portainer_data

# 启动 Portainer 容器
docker run -d \
-p 9000:9000 \
--name portainer \
--restart always \
-v /var/run/docker.sock:/var/run/docker.sock \
-v portainer_data:/data \
portainer/portainer-ce:latest
```

配置端口允许访问portainer

![](/images/Docker部署实战/image2.png)

访问[http://自己的公网ip:9000]

![](/images/Docker部署实战/image3.png)

# 四、部署项目

## 4.1 三种方式

| 方案 | 描述 | 优点 | 缺点 |
| --- | --- | --- | --- |
| 1. 本地打包 Jar + 云上构建镜像 | 在本地编译项目 → 打包成 `jar` → 上传到服务器 → 在服务器上用 Docker 构建镜像 | ✅ 无需暴露源码✅ 可复用已编译文件✅ 成本低 | ⚠️ 需要上传 jar 文件 |
| 2. 云上打包 Jar + 云上构建镜像 | 在服务器上直接运行 Maven/Gradle 编译 → 构建镜像 | ✅ 无需本地环境✅ 操作简单 | ❌ 源码暴露在服务器❌ 构建慢（依赖下载）❌ 安全风险高 |
| 3. 本地打包 Jar + 本地构建镜像 + 上传到阿里云仓库 + 云上拉取构建 | 本地构建完镜像 → 推送到阿里云镜像仓库 → 服务器从仓库拉取 → 运行 | ✅ 完全自动化✅ 适合 CI(**Continuous Integration（持续集成）**)/CD(**Continuous Delivery / Deployment（持续交付 / 持续部署）**) | ❌ 复杂❌ 需要配置仓库❌ 多一步上传 |

## 4.2 本地打包-项目目录结构

```
b2b-project/
├── docker-compose.yml              # Docker Compose 编排文件（所有服务配置）
├── b2b_electronic_commerce_system.sql  # 数据库初始化文件
├── uploads/                        # 上传文件目录（如头像等静态资源）
│
├── java/                           # Java 后端服务
│   ├── app.jar                     # 打包好的可执行 JAR 文件
│   └── Dockerfile                  # Java 镜像构建文件
│
├── python/                         # Python AI 服务
│   ├── B2BAgent/                   # Python 项目代码
│   │   ├── app.py                  # 主应用入口
│   │   ├── requirements.txt        # Python 依赖列表
│   │   └── ...                     # 其他业务代码
│   └── Dockerfile                  # Python 镜像构建文件
│
└── frontend/                       # Vue 前端服务
    ├── dist/                       # 构建后的静态文件（npm run build 产物）
    │   ├── assets/ 
		|		|   |—— index.css
		|   |   |—— index.js            # 静态资源（CSS、JS、图片等）
    │   └── index.html              # 入口 HTML
    ├── Dockerfile                  # 前端镜像构建文件（基于 Nginx）
    └── nginx.conf                  # Nginx 配置文件（反向代理配置）
```

**关键说明：**

- **docker-compose.yml**：统一管理所有容器（MySQL、Redis、Java、Python、Vue）的启动、网络、数据卷
- **java/**：只需上传编译好的 `app.jar` + `Dockerfile`，无需上传源码
- **python/**：需上传整个项目代码 + `requirements.txt` + `Dockerfile`
- **frontend/**：只需上传构建后的 `dist` 文件夹 + `Dockerfile` + `nginx.conf`
- **uploads/**：用于存储用户上传的头像等文件，需要在 docker-compose.yml 中挂载数据卷

## 4.3 上传至服务器

![](/images/Docker部署实战/image4.png)

## 4.4 进入项目

```bash
cd /root/dev-ops/b2b-project
```

## 4.5 构建镜像

```bash
# 构建所有服务-镜像
docker compose build
```

```bash
# 构建单个服务-镜像
docker compose build <容器名称>
```

```bash
# 强制重建（不缓存）
docker compose build --no-cache <容器名称>
# --no-cache 不使用缓存
```

## 4.6 启动所有服务

```bash
# -d后台运行
docker compose up -d
```

## 4.7 查看日志

```bash
docker compose logs <容器名称>
```

## 4.8 导入数据库

### 4.8.1 方式一 自动导入

**步骤 1：准备 SQL 文件**

将你的 SQL 文件放在项目目录中，例如：

```html
b2b-project/
├── docker-compose.yml
├── java/
├── vue/
└── init-db/
    └── b2b_ecommerce.sql  ← 你的数据库脚本
```

步骤 2：在docker-compose.yml文件中配置

```bash
services:
  mysql-db:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: rootpassword
      MYSQL_DATABASE: b2b_ecommerce
    volumes:
      - ./init-db:/docker-entrypoint-initdb.d  # 关键！挂载初始化目录
      - mysql_data:/var/lib/mysql
    ports:
      - "3306:3306"
```

### 4.8.2 方式二 手动导入

**步骤 1：将 SQL 文件复制到容器（只需进入sql文件存在的目录）**

```bash
docker cp b2b_ecommerce.sql b2b-project-mysql-db-1:/tmp/
```

**步骤 2：执行导入命令**

```bash
docker exec -i b2b-project-mysql-db-1 mysql -uroot -prootpassword b2b_ecommerce < /tmp/b2b_ecommerce.sql
```

### 4.8.3 验证导入

```bash
# 进入MySQL容器
docker exec -it b2b-project-mysql-db-1 mysql -uroot -prootpassword

# 在MySQL命令行中
SHOW DATABASES;
USE b2b_ecommerce;
SHOW TABLES;
#出现表结构即为成功
```

## 4.9 **停止并清理服务**

```bash
docker compose down
```

| 操作 | 说明 |
| --- | --- |
| 1. 停止所有容器 | 发送 SIGTERM 信号优雅停止服务 |
| 2. 删除容器 | 移除 `docker-compose.yml` 中定义的容器 |
| 3. 删除网络 | 移除 Compose 自动创建的默认网络（如 `b2b-project_default`） |
| 4. （可选）删除卷 | 加 `-v` 参数会同时删除声明的 volumes |

# 五、文件模版

## 5.1 整个项目镜像构建总文件

[docker-compose.yml](/images/Docker部署实战//docker-compose.yml)

## 5.2 项目中单个镜像文件

[Dockerfile](/images/Docker部署实战/Dockerfile.txt)

## 5.3 数据库文件

[b2b_electronic_commerce_system.sql](/images/Docker部署实战/b2b_electronic_commerce_system.sql)

## 5.4 其他文件

### 5.4.1 Java

**jar包** - 整个程序

打包失败需在pom文件中加上skipTest：

```xml
<plugin>
    <groupId>org.apache.maven.plugins</groupId>
    <artifactId>maven-surefire-plugin</artifactId>
    <version>3.5.4</version>
    <configuration>
        <!-- 打包跳过测试 -->
        <skipTests>true</skipTests>
    </configuration>
</plugin>
```

### 5.4.2 Python

**requirements.txt文件**（整个项目依赖）+ 整个项目

```python
# 命令
pip freeze > requirements.txt
```

### 5.4.3 Vue

**dist文件夹**

```python
# 命令
npm run build
```

# 六、问题

## 6.1 Java

### 6.1.1 环境变量

![](/images/Docker部署实战/image5.png)

### 6.1.2 数据库连接`allowPublicKeyRetrieval`

![](/images/Docker部署实战/image6.png)

**解决的问题：**

MySQL 8.0 默认使用 `caching_sha2_password` 身份验证插件，而某些 JDBC 驱动版本可能不支持直接从服务器获取公钥，所以解决 MySQL 8.0+ 的身份验证问题。

### 6.1.3 数据加密`useSSL=false`

`useSSL=false`：**禁用 SSL/TLS 加密**

**理由**：本地开发时网络环境相对可控，简化配置 + **证书配置复杂**

### 6.1.4 头像等静态资源存储

![](/images/Docker部署实战/image7.png)

存储路径要与数据卷挂载路径一致

## 6.2 Python

### 6.2.1 InvalidApiKey

即使在docker-compose.yml配置了api_key，但由于导入包的先后顺序，所以在实际应用启动时，dashscope.api_key 全局变量没有被正确设置（尽管 os.environ 有值，但 langchain tongyi 内部依赖这个全局变量，且在某些导入/进程时机没自动设置成功）。

例如：

| 场景 | 为什么环境变量没起作用 | 结果 |
| --- | --- | --- |
| 模块导入顺序问题 | dashscope 模块在别的地方先被 import，且那时 env 还没准备好 | 全局被设置为 None 或空字符串 |

解决方法：

因为底层 SDK（dashscope 包）**所有接口最终都只认 dashscope.api_key 这个全局变量**，不管你是直接用 Generation.call，还是通过 langchain tongyi 封装。

所以只要你在**最早的启动阶段**（在任何 ChatTongyi 实例被创建之前）把全局变量设置好，例如在 app.py的最开头（所有 import 之后，FastAPI app 创建之前，或 ReactAgent 初始化之前）添加全局设置 dashscope.api_key 的代码是最合适的位置,这样后续所有调用都会走通。

```python
import dashscope
import os
#DASHSCOPE_API_KEY的值通过docker-compose.yml文件配置后，在容器内部自动获取
dashscope_api_key = os.getenv("DASHSCOPE_API_KEY")
if dashscope_api_key:
    dashscope.api_key = dashscope_api_key.strip()
    print("DashScope 全局 API Key 已设置:", 
    dashscope.api_key[:10] + "..." + dashscope.api_key[-6:])
else:
    print("❌ 警告: DASHSCOPE_API_KEY 环境变量未设置！后续模型调用将失败")
```

### 6.2.2 注意细节requirements.txt

![](/images/Docker部署实战/image8.png)

依赖文件需去除windows中的依赖项，linux会报错，打包失败

## 6.3 Vue

### 6.3.1 开发和生产环境的反向代理

Vite 开发服务器的反向代理

```jsx
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:8080',
      changeOrigin: true,
      rewrite: (path) => path.replace(/^\/api/, '')
    }
  }
}
```

这个配置**只在开发阶段（npm run dev / vite dev）生效**，它的主要作用是：

- 解决开发时的 **CORS 跨域问题**（浏览器不允许前端 localhost:5173 直接访问后端 localhost:8080）
- 让前端代码里写 /api/xxx 就能转发到后端，而不用写完整的 http://localhost:8080/xxx
- changeOrigin: true 让后端以为请求来自它自己（修改 Host 头）
- rewrite 把 /api 前缀去掉，避免后端收到多余的 /api

因为 **Vite 的 proxy 只存在于开发服务器里**，**生产环境没有 Vite dev server**。

生产构建流程通常是：

1. npm run build → Vite 把前端打包成静态文件（index.html + js/css/assets）
2. 把这些静态文件扔给一个真正的 Web 服务器（如 Nginx、Apache、Caddy、云服务等）来提供服务
3. **生产环境没有 Vite dev server**，所以 vite.config.js 里的 server.proxy 完全不起作用

此时浏览器请求流程变成：

- 用户访问 [https://yourdomain.com/](https://yourdomain.com/)
- Nginx 返回静态 index.html + js/css
- 前端 JS 发起 /api/xxx 请求 → 因为没有 proxy，它会直接请求 [https://yourdomain.com/api/xxx](https://yourdomain.com/api/xxx)
- 如果后端 API 也在同一个域名下（或配置了 CORS），可以直接通
- 但大多数实际项目中，后端 API 跑在不同端口/域名/容器里（如你的 8080），就会出现：
    - CORS 错误（浏览器不允许）
    - 或路径不对（/api/xxx 被 Nginx 当成静态文件路径去找，404）

Nginx反向代理

[nginx.conf](nginx.conf)

- 这样前端请求 /api/users → Nginx 转发到后端 /users（或保持 /api/users，看你后端怎么设计）
- 同时解决了 CORS（因为前后端同域，并且后端无需再配置跨域）
- 还能加 HTTPS、负载均衡、缓存、限流、安全头等生产级功能

## 6.4 创建frontend镜像

创建镜像时需在Dockerfile中配置删除默认配置文件

```docker
# 删除默认的 Nginx 配置文件
RUN rm /etc/nginx/conf.d/default.conf

# 复制我们的自定义 Nginx 配置
COPY nginx.conf /etc/nginx/conf.d/
```

## 6.5 容器启动顺序问题

在docker-compose.yml文件中，有这样一段

```yaml
depends_on:
  mysql-db:
    condition: service_healthy  # 等待 MySQL 健康检查通过
  redis-cache:
    condition: service_healthy  # 等待 Redis 健康检查通过
```

- depends_on 本身的意思是：“java-app 依赖于 mysql-db 和 redis-cache”
- 默认情况下（不写 condition），Docker Compose 只保证**容器启动顺序**：先启动 mysql-db 和 redis-cache，再启动 java-app。
    - 但这**不保证** mysql-db 已经能接受连接（比如 MySQL 还在初始化数据库、加载数据、创建表）。
    - Redis 同理，可能容器起来了，但还没完全 ready（比如还在加载持久化文件）。
    - 结果：java-app 启动后立刻去连数据库/缓存 → 经常报连接失败、超时、拒绝连接 → 应用反复重启或崩溃。
- 加了 condition: service_healthy 后，行为变成：
    - Docker Compose 会**等待** mysql-db 的健康检查（healthcheck）返回 “healthy” 状态，才允许 java-app 启动。
    - 同理等待 redis-cache 健康检查通过。

## 6.6 云服务器配置问题

允许别人访问你的网站

![](/images/Docker部署实战/image9.png)