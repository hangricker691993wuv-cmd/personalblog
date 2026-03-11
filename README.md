

# Personal Blog

一个基于 Hexo 静态站点生成器的个人博客主题。

## 简介

这是一个使用 Hexo 框架搭建的个人博客项目，采用 Glassy 玻璃拟态风格主题。主题设计现代简洁，具有流畅的动画效果和良好的用户体验。

## 特性

- 🎨 玻璃拟态（Glassmorphism）设计风格
- ✨ 流畅的动画效果（打字机特效、粒子背景）
- 📱 响应式设计，适配各种设备
- 💬 留言板（集成 Waline 评论系统）
- 📖 文章分类与标签
- 👥 友链页面
- 📊 文章归档
- 🎯 技能展示
- 🌈 代码高亮

## 技术栈

- **静态站点生成器**: Hexo
- **主题**: Glassy (自定义)
- **评论系统**: Waline
- **包管理器**: pnpm

## 快速开始

### 安装依赖

```bash
# 安装 pnpm（如果未安装）
npm install -g pnpm

# 安装项目依赖
pnpm install
```

### 本地预览

```bash
pnpm server
# 或
hexo server
```

启动后访问 `http://localhost:4000` 查看博客。

### 生成静态文件

```bash
pnpm build
# 或
hexo generate
```

## 项目结构

```
├── scaffolds/          # 博客文章模板
│   ├── draft.md        # 草稿模板
│   ├── page.md         # 页面模板
│   └── post.md         # 文章模板
├── source/             # 博客内容
│   ├── _data/          # 数据文件
│   ├── about/          # 关于页面
│   ├── essays/         # 随笔页面
│   ├── friends/        # 友链页面
│   └── message/        # 留言板
├── themes/             # 主题目录
│   └── glassy/         # Glassy 主题
│       ├── layout/     # 模板文件
│       └── source/     # 静态资源
├── _config.yml         # Hexo 配置
└── package.json        # 项目依赖
```

## 页面说明

| 页面  | 路径          | 说明          |
| --- | ----------- | ----------- |
| 首页  | `/`         | 博客主页，展示文章列表 |
| 关于  | `/about/`   | 个人简介页面      |
| 随笔  | `/essays/`  | 随笔文章列表      |
| 友链  | `/friends/` | 朋友链接页面      |
| 留言  | `/message/` | 留言板         |
| 归档  | `/archive/` | 文章归档        |

## 配置说明

### Hexo 配置

编辑 `_config.yml` 文件修改博客基本信息：

```yaml
title: 博客标题
subtitle: 博客副标题
description: 博客描述
author: 作者名称
```

### 主题配置

编辑 `themes/glassy/_config.yml` 文件自定义主题样式。

## 写作指南

### 创建新文章

```bash
hexo new "文章标题"
```

### 创建新页面

```bash
hexo new page "页面名称"
```

### 添加友链

在 `source/friends/index.md` 中添加友链信息。

## 部署

### 部署到 Gitee

```bash
pnpm deploy
# 或
hexo deploy
```

## 主题自定义

### CSS 样式

主题样式文件位于 `themes/glassy/source/css/style.css`。

### JavaScript 脚本

主题脚本文件位于 `themes/glassy/source/js/main.js`。

## 笔记内容展示

你只需要将笔记的md文档放到hexo-blog\source\_posts下如果相对应的笔记有图片只需放到hexo-blog\source\images下,然后修改对应md文档的图片路径即可，如果想修改页面结构，比如文章页面的笔记分类、技术标签等，只需修改在source下的essays中的md文档即可，同理其他内容也只需修改对应文件夹中的md文档



## 域名配置

在personalblog/source/message/index.md文档中查找serverURL替换vercel中生成的域名或自己更换的，评论系统即可生效

## 许可证

本项目仅供个人学习使用。

## 贡献

欢迎提交 Issue 和 Pull Request！

## 联系

如有问题，请提交 Issue 或通过 邮箱1104219140@qq.com与作者联系。
