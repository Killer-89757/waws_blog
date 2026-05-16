---
title: Butterfly 文档(一) 快速开始
tags:
  - Butterfly
  - blog
categories: Butterfly
keywords: "Butterfly,blog" 	
---

# Butterfly 文档(一) 快速开始

## 安装

一般换主题流程是：

在你的 Hexo 根目录

```
npm install hexo-theme-butterfly 
```

然后改 Hexo 根目录的 _config.yml：

```
theme: butterfly 
```

最后运行：

```
hexo clean 
hexo generate 
hexo server 
```

如果想博客看起来更“精装修”，就试 **Butterfly**。

## 更新配置

在 hexo 的根目录创建一個文件 _config.butterfly.yml，并把主题目录的 _config.yml 內容复制到 _config.butterfly.yml 去。

> 复制的是主题的 _config.yml ，而不是 hexo 的 _config.yml
>
> 不要把主题目录的 _config.yml 刪掉
>
> 以後只需要在 _config.butterfly.yml 進行配置就行。如果使用了 _config.butterfly.yml， 配置主题的 _config.yml 將不會有效果。
>

Hexo 會自動合併主题中的 _config.yml 和 _config.butterfly.yml 裏的配置，如果存在同名配置，會使用 _config.butterfly.yml 的配置，其優先度較高。

![image-20260510132301622](img\2026_05\2026_05_10\2026_05_10_123456\image-20260510132301622.png)