
---
title: Docker
date: 2026-03-10 00:00:00
categories:
  - 容器
tags:
  - Docker
  - 容器
  - 运维
---

# Docker

# 1.创建容器命令解读

![](/images/Docker/image4.png)

![](/images/Docker/image1.png)

![](/images/Docker/image2.png)

# 2.常用命令镜像相关命令

## 2.1镜像相关命令

### 拉取镜像

（从镜像仓库到本地）

```bash
docker pull <镜像名:标签>
```

### 推送镜像

（从本地到镜像仓库）

```bash
docker push <镜像名:标签>
```



### 构建镜像

（从 Dockerfile 生成镜像）

```bash
docker build -t <镜像名:标签> <Dockerfile路径>
```



查看本地镜像

```bash
docker images
```



删除本地镜像

```bash
docker rmi <镜像名:标签>
```



保存镜像为文件

```bash
docker save -o <文件名.tar> <镜像名:标签>
```



从文件加载镜像

```bash
docker load -i <文件名.tar>
```

## 2.2容器相关命令



### 创建并启动容器

（从本地镜像）

```bash
docker run -d --name <容器名> <镜像名:标签>
```



启动已停止的容器

```bash
docker start <容器名/容器ID>
```



停止中的容器

```bash
docker stop <容器名/容器ID>
```



查看中的容器

```bash
docker ps
```



查看所有容器（包括已停止）

```bash
docker ps -a
```



进入运行中的容器

```bash
docker exec -it <容器名/容器ID> <要执行的命令(bash/sh)>
```



退出容器

在交互式终端里输入 `exit` 回车，就会退出容器，**不会影响容器运行**（容器仍在后台正常跑）；也可以按 `Ctrl + D` 快捷键退出，效果和 `exit` 一样。

查看容器日志

```bash
docker logs <容器名/容器ID>
```



### 删除容器

（需先停止）

```bash
docker rm <容器名/容器ID>
```

# 3.数据卷

## 3.1数据卷作用

![](/images/Docker/image24.png)

![](/images/Docker/image25.png)

## 3.2挂载的另一种方式（本地目录）

![](/images/Docker/image26.png)

# 4.自定义镜像

![](/images/Docker/image27.png)

## 4.1镜像结构

![](/images/Docker/image28.png)

## 4.2示例：部署java程序

![](/images/Docker/image29.png)

一般步骤

![](/images/Docker/image30.png)

## 4.3总结

![](/images/Docker/image31.png)

# 5.容器网络连接

## 5.1默认方式

![](/images/Docker/image32.png)

## 5.2自定义网络（部署项目容器网络互连）

![](/images/Docker/image33.png)

使用自定义网络使容器内可以相互访问，一般步骤

（1）先创建一个网络
![](/images/Docker/image34.png)

（2）让容器加入网络（此时包括默认和自定义网络）

```bash
docker network connect <网络名> <容器名/容器ID>
```

（3）可以选择在创建容器时就加入自定义网络，但此时就没有默认网络了

```bash
docker run -d --name <容器名> -p <宿主机端口>:<容器端口> --network <网络名> <镜像名>
```

# 6.DockerCompose一键化部署

## 6.1介绍

![](/images/Docker/image37.png)

## 6.2命令

![](/images/Docker/image38.png)

启动所有服务（后台运行）

```jsx
docker compose up -d
```

停止并删除所有容器、网络

```jsx
docker compose down
```

查看正在运行的容器

```jsx
docker compose ps
```

查看服务日志

```jsx
docker compose logs <服务名>
```

停止服务

```jsx
docker compose stop
```

启动服务

```jsx
docker compose start
```
