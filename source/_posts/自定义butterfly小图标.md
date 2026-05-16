---
title: 自定义butterfly小图标
date:
updated:
tags:
  - Butterfly
  - blog
categories: 
  - 工具
  - Butterfly
keywords: "Butterfly,blog,iconfont"
description: 这个文件是书写的第一个Hexo-butterfly博客的构建过程二，主要是菜单自我介绍中的小图标的使用过程
top_img: img\top_index_img\wallhaven-7jw8ly.jpg
cover: img\top_index_img\wallhaven-7jw53o.png
---

# 自定义butterfly小图标

## Icon

Butterfly 主题内置了[Font Awesome V5](https://fontawesome.com/) 图标，目前已更新到 5.13.0，总共有 1,588 个免费图标。由于是国外的图标网站，对于国内的一些网站 Icon 并不支持。如有需要，你可以引入其它的图标服务商。

### iconfont

国内最出名的莫过于[iconfont](https://www.iconfont.cn/),功能很犟大且图标内容很丰富的矢量图标库。很多 `Font Awesome` 不支持的图标都可以在这里找到。同时，[iconfont](https://www.iconfont.cn/)支持选择需要的图标生成 css 链接，减少不必要的 CSS 加载。

#### 注册账号

打开[iconfont](https://www.iconfont.cn/)的网站，点击导航栏的`人像`图标，会跳出注册界面，按要求注册账号。

![butterfly-iconfont.png](img\2026_05\2026_05_11\2026_05_11_123456\blog_001.png)

#### 添加图标入库

选择自己需要的图标，把鼠标移到图标上，会显示三个按钮（依次是添加入库、收藏和下载），而我们需要的是把图标添加入库

![butterfly-iconfont-add.png](img\2026_05\2026_05_11\2026_05_11_123456\blog_002.png)

添加入库后，你可以看到网站右上角`购物车`图标显示了`1`字，代表图标已经添加入库，点击`购物车`图标，会弹出侧边栏显示详情。

![butterfly-iconfont-check.png](img\2026_05\2026_05_11\2026_05_11_123456\blog_003.png)

![butterfly-iconfont-detail.png](img\2026_05\2026_05_11\2026_05_11_123456\blog_004.png)

已选择的图标会显示在上面，你可以重复上面的操作，把需要的图标添加入库，然后点击`添加到项目`。

接下来会要求选择项目名称，没有的自己创建一个。

![butterfly-iconfont-create.png](img\2026_05\2026_05_11\2026_05_11_123456\blog_005.png)

#### 生成 CSS 链接

在添加到项目之后，会跳到项目的详情界面。点击 `Font class`，然后再点击 `暂无代码，点击生成` 文字。网站会自动生成 CSS 链接，我们只需要复制链接就行。

![butterfly-iconfont-link.png](img\2026_05\2026_05_11\2026_05_11_123456\blog_006.png)

#### 添加链接进主题配置文件

打开`主题配置文件`，找到`inject`配置，按要求把链接填入

![butterfly-iconfont-setting.png](img\2026_05\2026_05_11\2026_05_11_123456\blog_007.png)

在我们需要使用的地方填入 icon，例如`Menu`，图片使用格式为`iconfont icon名字`

![butterfly-iconfont-setting-menu.png](img\2026_05\2026_05_11\2026_05_11_123456\blog_008.png)

运行 Butterfly 之后，你就可以看到 menu 的图标生效了

![butterfly-iconfont-show.png](img\2026_05\2026_05_11\2026_05_11_123456\blog_009.png)