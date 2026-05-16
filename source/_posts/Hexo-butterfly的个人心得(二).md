---
title: Hexo-butterfly的个人心得(二)
date:
updated:
tags:
  - Butterfly
  - blog
categories: 
  - 工具
  - Butterfly
keywords: "Butterfly,blog,工具"
description: 这个文件是书写的第一个Hexo-butterfly博客的构建过程二，主要是配置文件的配置过程
top_img: img\top_index_img\wallhaven-7jw8ly.jpg
cover: img\top_index_img\wallhaven-7jw53o.png

---

# Hexo-butterfly的个人心得(二)

{% post_link Hexo-butterfly的个人心得 %}

## 配置

### _config.butterfly.yml处理

#### nav 导航栏

```python
nav:
  logo: https://cdn.jsdelivr.net/gh/Killer-89757/PicBed/images/2024%2F03%2Ffavicon-35c3d0.png
  display_title: true
  display_post_title: true
  fixed: true
```

![Snipaste_2026-05-12_14-55-23](img\2026_05\2026_05_11\2026_05_11_123456\Snipaste_2026-05-12_14-55-23.png)

![Snipaste_2026-05-12_14-55-54](img\2026_05\2026_05_11\2026_05_11_123456\Snipaste_2026-05-12_14-55-54.png)

#### menu 菜单栏

```python
menu:
  首页: / || iconfont icon-icon_857
  文章: /archives/ || iconfont icon-wenzhang
  标签: /tags/ || iconfont icon-biaoqian
  分类: /categories/ || iconfont icon-fenlei
  爱好||iconfont icon-a-111_aihaohuihua:
    音乐: /music/ || iconfont icon-yinle1
    图片: /grallery/ || iconfont icon-icon-
    电影: /movies/ || iconfont icon-dianyingpiaoiocn
  友链: /link/ || iconfont icon-lianjie1
  关于: /about/ || iconfont icon-guanyu
```

![Snipaste_2026-05-12_15-10-00](img\2026_05\2026_05_11\2026_05_11_123456\Snipaste_2026-05-12_15-10-00.png)

这个地方刚开始设置的时候没有小图标，解决方法看这个{% post_link 自定义butterfly小图标 %}

#### 代码块的配置

```python
code_blocks:
  # Code block theme: darker / pale night / light / ocean / false
  theme: pale night
  macStyle: false
  # Code block height limit (unit: px)
  height_limit: 400
  word_wrap: false

  # Toolbar
  copy: true
  language: true
  # 是否收缩代码块
  shrink: false
  fullpage: true
```

![Snipaste_2026-05-12_15-15-26](img\2026_05\2026_05_11\2026_05_11_123456\Snipaste_2026-05-12_15-15-26.png)

#### 头像

```python
social:
  iconfont icon-github: https://github.com/Killer-89757 || Github || '#24292e'
  iconfont icon-youxiang: mailto:16601203140@163.com || Email || '#4a7dbe'

# --------------------------------------
# Image Settings
# --------------------------------------

favicon: https://cdn.jsdelivr.net/gh/Killer-89757/PicBed/images/2024%2F03%2Ffavicon-35c3d0.png

avatar:
  img: https://cdn.jsdelivr.net/gh/Killer-89757/PicBed/images/2024%2F03%2Ffavicon-35c3d0.png
  effect: false
```

![Snipaste_2026-05-12_15-19-39](img\2026_05\2026_05_11\2026_05_11_123456\Snipaste_2026-05-12_15-19-39.png)



#### 各种图片

```python
# Disable all banner images
disable_top_img: false

# 默认的 top_img，当页面的 top_img 没有配置时，会显示 default_top_img
default_top_img: 

# 主页的 top_img
index_img: /img/wallhaven-8gd2gy.jpg

# 归档页面的 top_img
archive_img: /img/wallhaven-xejx2l.jpg

# 标签页图片
tag_img: 

tag_per_img:

# 分类页面
category_img:

category_per_img:

# 页脚图片
footer_img: /img/wallhaven-5yk6k9.jpg

# 背景图
background: /img/wallhaven-5yk6k9.jpg
```

![Snipaste_2026-05-12_15-28-56](img\2026_05\2026_05_11\2026_05_11_123456\Snipaste_2026-05-12_15-28-56.png)

#### 文章封面

```python
cover:
  # Disable the cover or not
  index_enable: true
  aside_enable: true
  archives_enable: true
  # When cover is not set, the default cover is displayed
  default_cover:
    - /img/wallhaven-xejx2l.jpg
```

![Snipaste_2026-05-12_15-37-34](img\2026_05\2026_05_11\2026_05_11_123456\Snipaste_2026-05-12_15-37-34.png)

文章的 `markdown` 文档上,在 `Front-matter` 添加 `cover` ,并填上要显示的图片地址。

如果不配置 cover,可以设置显示默认的 cover。

如果不想在首页显示 cover, 可以设置为 false。

{% note info simple %}
文章封面的获取顺序 Front-matter 的 cover > 配置文件的 default_cover > false

{% endnote %}

#### 文章及排布

```python
post_meta:
  # Home Page
  page:
    # Choose: created / updated / both
    date_type: created
    # Choose: date / relative
    date_format: date
    categories: true
    tags: true
    label: true
  post:
    # Choose: left / center
    position: left
    # Choose: created / updated / both
    date_type: both
    # Choose: date / relative
    date_format: date
    categories: true
    tags: true
    label: true
```

![Snipaste_2026-05-12_15-45-56](img\2026_05\2026_05_11\2026_05_11_123456\Snipaste_2026-05-12_15-45-56.png)

#### 主页面设置

```python
subtitle:
  enable: true
  # Typewriter Effect
  effect: true
  # Customize typed.js
  # https://github.com/mattboldt/typed.js/#customization
  typed_option:
  # Source - Call the third-party service API (Chinese only)
  # It will show the source first, then show the content of sub
  # Choose: false/1/2/3
  # false - disable the function
  # 1 - hitokoto.cn
  # 2 - https://api.aa1.cn/doc/yiyan.html
  # 3 - jinrishici.com
  source: false
  # If you close the typewriter effect, the subtitle will only show the first line of sub
  sub:
    - 今日事;今日毕
    - Never put off till tomorrow what you can do today
```

![Snipaste_2026-05-12_15-56-14](img\2026_05\2026_05_11\2026_05_11_123456\Snipaste_2026-05-12_15-56-14.png)

#### 主页布局

```python
index_layout: 3

# Display the article introduction on homepage
# 1: description
# 2: both (if the description exists, it will show description, or show the auto_excerpt)
# 3: auto_excerpt (default)
# false: do not show the article introduction
index_post_content:
  method: 3
  # If you set method to 2 or 3, the length need to config
  length: 500
```

{% note info simple %}
index_layout: 3 就是左右布局

{% endnote %}

![Snipaste_2026-05-12_15-58-29](img\2026_05\2026_05_11\2026_05_11_123456\Snipaste_2026-05-12_15-58-29.png)

#### 目录

```python
toc:
  post: true
  page: true
  number: true
  expand: false
  # Only for post
  style_simple: false
  scroll_percent: true
```

![Snipaste_2026-05-12_16-03-39](img\2026_05\2026_05_11\2026_05_11_123456\Snipaste_2026-05-12_16-03-39.png)

#### 相关推荐

```python
# Related Articles
related_post:
  enable: true
  # Number of posts displayed
  limit: 6
  # Choose: created / updated
  date_type: created
```

![Snipaste_2026-05-12_16-05-02](img\2026_05\2026_05_11\2026_05_11_123456\Snipaste_2026-05-12_16-05-02.png)

上下页文章

```python
# Choose: 1 / 2 / false
# 1: The 'next post' will link to old post
# 2: The 'next post' will link to new post
# false: disable pagination
post_pagination: 1
```

![Snipaste_2026-05-12_16-06-15](img\2026_05\2026_05_11\2026_05_11_123456\Snipaste_2026-05-12_16-06-15.png)

#### 页脚

```python
footer:
  nav:
  owner:
    enable: true
    since: 2025
  # Copyright of theme and framework
  copyright:
    enable: true
    version: true
  custom_text: Hi, welcome to my <a href="https://waws2024.icu">blog</a>!
```

![Snipaste_2026-05-12_16-07-11](img\2026_05\2026_05_11\2026_05_11_123456\Snipaste_2026-05-12_16-07-11.png)

#### 侧边栏

```python
aside:
  enable: true
  hide: false
  # Show the button to hide the aside in bottom right button
  button: true
  mobile: false
  # Position: left / right
  position: right
  display:
    archive: true
    tag: true
    category: true
  card_author:
    enable: true
    description: 我命由我不由天
    button:
      enable: true
      icon: fab fa-github
      text: Follow Me
      link: https://github.com/Killer-89757
  card_announcement:
    enable: false
    content: 如果你在使用中遇到問題，請到 <a href="https://github.com/jerryc127/hexo-theme-butterfly/issues" style="color:#49b1f5">Github Issues</a> 或者 <a href="/messageboard/" style="color:#49b1f5">留言板</a> 進行反饋，你也可以加入 QQ 群（由於 QQ 群只能有 500 人，會定時清理潛水的人，不要同時申請 2 个 QQ 群）<div class="social-button"><a class="button--animated" href="https://jq.qq.com/?_wv=1027&k=KU9105XR" target="_blank">QQ 1 群 👍</a><a class="button--animated" href="https://jq.qq.com/?_wv=1027&k=r1nK0DQz" target="_blank">QQ 2 群 👍</a><a class="button--animated" href="https://t.me/bu2fly" target="_blank">Telegram 👍</a></div>
  card_recent_post:
    enable: true
    # If set 0 will show all
    limit: 5
    # Sort: date / updated
    sort: date
    sort_order:
  card_newest_comments:
    enable: false
    sort_order:
    limit: 6
    # Unit: mins, save data to localStorage
    storage: 10
    avatar: true
  card_categories:
    enable: true
    # If set 0 will show all
    limit: 0
    # Choose: none / true / false
    expand: none
    sort_order:
  card_tags:
    enable: true
    # If set 0 will show all
    limit: 40
    color: true
    custom_colors:
    # Order of tags, random/name/length
    orderby: random
    # Sort of order. 1, asc for ascending; -1, desc for descending
    order: 1
    sort_order:
  card_archives:
    enable: true
    # Type: monthly / yearly
    type: monthly
    # Eg: YYYY年MM月
    format: MMMM YYYY
    # Sort of order. 1, asc for ascending; -1, desc for descending
    order: -1
    # If set 0 will show all
    limit: 8
    sort_order:
  card_post_series:
    enable: true
    # The title shows the series name
    series_title: false
    # Order by title or date
    orderBy: 'date'
    # Sort of order. 1, asc for ascending; -1, desc for descending
    order: -1
  card_webinfo:
    enable: true
    post_count: true
    last_push_date: true
    sort_order:
    # Time difference between publish date and now
    # Formal: Month/Day/Year Time or Year/Month/Day Time
    # Leave it empty if you don't enable this feature
    runtime_date: 2026/05/11 00:00:00
```

![Snipaste_2026-05-12_16-08-56](img\2026_05\2026_05_11\2026_05_11_123456\Snipaste_2026-05-12_16-08-56.png)



![Snipaste_2026-05-12_16-09-18](img\2026_05\2026_05_11\2026_05_11_123456\Snipaste_2026-05-12_16-09-18.png)

#### 词数

```python
# Need to install the hexo-wordcount plugin
wordcount:
  enable: true
  # Display the word count of the article in post meta
  post_wordcount: true
  # Display the time to read the article in post meta
  min2read: true
  # Display the total word count of the website in aside's webinfo
  total_wordcount: true
```

![Snipaste_2026-05-12_16-12-19](img\2026_05\2026_05_11\2026_05_11_123456\Snipaste_2026-05-12_16-12-19.png)

#### 搜索

```python
search:
  # Choose: algolia_search / local_search / docsearch
  # leave it empty if you don't need search
  use: local_search
  placeholder:

  # Algolia Search
  algolia_search:
    # Number of search results per page
    hitsPerPage: 6

  # Local Search
  local_search:
    # Preload the search data when the page loads.
    preload: false
    # Show top n results per article, show all results by setting to -1
    top_n_per_article: 1
    # Unescape html strings to the readable one.
    unescape: false
    # Enable pagination for search results
    pagination:
      enable: false
      # Number of search results per page
      hitsPerPage: 8
    CDN:

  # Docsearch
  # https://docsearch.algolia.com/
  docsearch:
    appId:
    apiKey:
    indexName:
    option:
```

搜索使用的是本地搜索的方式，配置过程见 {% post_link Hexo-butterfly的中搜索配置 %}

![Snipaste_2026-05-12_16-48-47](img\2026_05\2026_05_11\2026_05_11_123456\Snipaste_2026-05-12_16-48-47.png)

#### 字体

```python
font:
  global_font_size: 16px
  code_font_size: 16px
  font_family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", Lato, Roboto, "PingFang SC", "Microsoft JhengHei", "Microsoft YaHei", sans-serif
  code_font_family: consolas, Menlo, "PingFang SC", "Microsoft JhengHei", "Microsoft YaHei", sans-serif
```

#### 彩带效果

```python
canvas_nest:
  enable: true
  # Color of lines, default: '0,0,0'; RGB values: (R,G,B).(note: use ',' to separate.)
  color: '0,0,255'
  # The opacity of line (0~1)
  opacity: 0.7
  # The z-index property of the background
  zIndex: -1
  # The number of lines
  count: 99
  mobile: false
```

### _config.yml处理

#### 设置主题

```python
# Extensions
## Plugins: https://hexo.io/plugins/
## Themes: https://hexo.io/themes/
theme: butterfly
```

#### 网站信息

```python
title: Killer-89757
subtitle: 全栈式程序、爬虫、逆向开发技术博客
description: 主攻方向:全栈、爬虫，技术包括python后端、爬虫、vue、深度学习等, 涉及领域包括但不限于全栈开发、web逆向、APP逆向、深度学习等开发.
keywords: python,html,css,js,vue,深度学习pytorch,逆向
author: Killer-89757
language: zh-CN
timezone: Asia/Shanghai
```

![Snipaste_2026-05-12_17-35-29](img\2026_05\2026_05_11\2026_05_11_123456\Snipaste_2026-05-12_17-35-29.png)

#### 链接

```python
url: http://waws520.com
permalink: :year/:month/:day/:title/
permalink_defaults:
pretty_urls:
  trailing_index: true # Set to false to remove trailing 'index.html' from permalinks
  trailing_html: true # Set to false to remove trailing '.html' from permalinks
```

![Snipaste_2026-05-12_17-38-09](img\2026_05\2026_05_11\2026_05_11_123456\Snipaste_2026-05-12_17-38-09.png)

生成的方式就是按照年月日标题的方式进行生成的

#### 首页分页

```python
index_generator:
  path: ''
  per_page: 10
  order_by: -date
```

![Snipaste_2026-05-12_17-41-41](img\2026_05\2026_05_11\2026_05_11_123456\Snipaste_2026-05-12_17-41-41.png)

#### 文章分页

```python
# Pagination
## Set per_page to 0 to disable pagination
per_page: 20
pagination_dir: page
```

![Snipaste_2026-05-12_17-43-18](img\2026_05\2026_05_11\2026_05_11_123456\Snipaste_2026-05-12_17-43-18.png)

