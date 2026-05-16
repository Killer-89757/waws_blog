---
title: Hexo-butterfly的个人心得
date:
updated:
tags:
  - Butterfly
  - blog
categories: 
  - 工具
  - Butterfly
keywords: "Butterfly,blog,工具"
description: 这个文件是书写的第一个Hexo-butterfly博客的构建过程，主要是安装和安排配置文件的过程
top_img: img\top_index_img\wallhaven-3q5jl6.png
cover: img\top_index_img\wallhaven-5yrdz5.jpg
---

# Hexo-butterfly的个人心得

## 安装

### 安装hexo

**本地安装环境**
先安装：

- Node.js

然后安装 Hexo：

```bash
npm install -g hexo-cli 
```

创建博客：

```bash
hexo init my-blog 
cd my-blog 
npm install 
```

本地预览：

```bash
hexo server 
```

打开：

```bash
http://localhost:4000
```

### 安装hexo-butterfly

一般换主题流程是：

在你的 Hexo 根目录

```bash
npm install hexo-theme-butterfly 
```

然后改 Hexo 根目录的 _config.yml：

```bash
theme: butterfly 
```

最后运行：

```bash
hexo clean 
hexo generate 
hexo server 
```

如果想博客看起来更“精装修”，就试 **Butterfly**。

## 配置

### 配置文件处理

安装好hexo-butterfly后，会在node_modules中存在这个文件夹

![Snipaste_2026-05-12_13-39-02](img\2026_05\2026_05_11\2026_05_11_123456\Snipaste_2026-05-12_13-39-02.png)

将这个文件复制到themes中

![Snipaste_2026-05-12_13-41-55](img\2026_05\2026_05_11\2026_05_11_123456\Snipaste_2026-05-12_13-41-55.png)

将这个文件中的`_config.yml`复制到根目录下，更名为`_config.butterfly.yml`

![Snipaste_2026-05-12_13-42-39](img\2026_05\2026_05_11\2026_05_11_123456\Snipaste_2026-05-12_13-42-39.png)

在 hexo 的根目录创建一個文件 `_config.butterfly.yml`，并把主题目录的 `_config.yml` 內容复制到 `_config.butterfly.yml` 去。

> 复制的是{% label 主题 red %}的 _config.yml ，而不是 {% label hexo blue %} 的 _config.yml
>
> 不要把主题目录的 _config.yml 刪掉
>
> 以後只需要在 _config.butterfly.yml 進行配置就行。如果使用了 _config.butterfly.yml， 配置主题的 _config.yml 將不會有效果。

Hexo 会{% label 自动合并 green %}主题中的 `_config.yml` 和 `_config.butterfly.yml` 里的配置，如果存在同名配置，会使用 `_config.butterfly.yml` 的配置，其优先度较高。

