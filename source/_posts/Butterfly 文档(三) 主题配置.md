---
title: Butterfly 文档(三) 主题配置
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

## 配置文件速读

你可以快速了解到所有配置的注解，让你配置文件更加方便。
如果遇到不太清楚的配置，可以在这篇文章找到更加详细的资讯。

```yaml
# --------------------------------------
# 导航设置
# --------------------------------------

nav:
  # 导航栏 Logo 图片
  logo:
  # 是否显示标题
  display_title: true
  # 是否在磙动时显示文章标题
  display_post_title: true
  # 是否固定导航栏
  fixed: false

menu:
  # 首页: / || fas fa-home
  # 列表||fas fa-list:
  #   音乐: /music/ || fas fa-music
  #   电影: /movies/ || fas fa-video

# --------------------------------------
# 代码块设置
# --------------------------------------

code_blocks:
  # 代码块主题: darker / pale night / light / ocean / false
  theme: light
  # 是否使用 Mac 风格
  macStyle: false
  # 代码块高度限制（单位: px）
  height_limit: false
  # 是否自动换行
  word_wrap: false

  # 工具栏
  # 是否显示复制按钮
  copy: true
  # 是否显示语言标签
  language: true
  # true: 收缩代码块 | false: 展开代码块 | none: 展开代码块并隐藏按钮
  shrink: false
  # 是否显示全屏显示代码块按钮
  fullpage: false

# 社交媒体链接
# 格式:
#   icon: 链接 || 描述 || 颜色
social:

# --------------------------------------
# 图片设置
# --------------------------------------

# 网站的 favicon 图标
favicon: /img/favicon.png

# 头像设置
avatar:
  # 头像图片链接
  img: https://i.loli.net/2021/02/24/5O1day2nriDzjSu.png
  # 是否启用头像效果
  effect: false

# 禁用所有横幅图片
disable_top_img: false

# 如果页面未设置横幅，则显示默认的横幅图片
default_top_img:

# 主页的横幅图片
index_img:

# 归档页的横幅图片
archive_img:

# 注意: 是标签页（单个标签），不是标签页面（所有标签）
tag_img:

# 标签页的横幅图片，可以为每个标签设置横幅图片
# 格式:
#  - 标签名: 图片链接
tag_per_img:

# 注意: 是分类页（单个分类），不是分类页面（所有分类）
category_img:

# 分类页的横幅图片，可以为每个分类设置横幅图片
# 格式:
#  - 分类名: 图片链接
category_per_img:

# 页脚的背景图片
footer_img: false

# 网站背景
# 可以设置为颜色或图片
# 图片格式: url(http://xxxxxx.com/xxx.jpg)
background:

# 封面设置
cover:
  # 是否禁用封面
  index_enable: true
  aside_enable: true
  archives_enable: true
  # 主页封面的位置
  # 选择: left/right/both
  position: both
  # 当未设置封面时，显示默认封面
  default_cover:
    # - https://i.loli.net/2020/05/01/gkihqEjXxJ5UZ1C.jpg

# 替换损坏的图片
error_img:
  # 友链页面的错误图片
  flink: /img/friend_404.gif
  # 文章页面的错误图片
  post_page: /img/404.jpg

# 简单的 404 页面
error_404:
  # 是否启用 404 页面
  enable: false
  # 404 页面的副标题
  subtitle: 'Page Not Found'
  # 404 页面的卡片背景图片
  background: https://i.loli.net/2020/05/19/aKOcLiyPl2JQdFD.png

# 文章元数据设置
post_meta:
  # 主页页面
  page:
    # 日期类型: created / updated / both
    date_type: created
    # 日期格式: date / relative
    date_format: date
    # 是否显示分类
    categories: true
    # 是否显示标签
    tags: false
    # 是否显示文字标签
    label: true
  # 文章页面
  post:
    # 元数据位置: left / center
    position: left
    # 日期类型: created / updated / both
    date_type: both
    # 日期格式: date / relative
    date_format: date
    # 是否显示分类
    categories: true
    # 是否显示标签
    tags: true
    # 是否显示文字标签
    label: true

# --------------------------------------
# 首页设置
# --------------------------------------

# 首页头图的设置
# 默认: 头图全屏，站点信息在中间
# 站点信息的位置，例如: 300px/300em/300rem/10%
index_site_info_top:
# 头图的高度，例如: 300px/300em/300rem
index_top_img_height:

# 首页的副标题设置
subtitle:
  # 是否启用副标题
  enable: false
  # 是否启用打字机效果
  effect: true
  # 自定义 typed.js
  # https://github.com/mattboldt/typed.js/#customization
  typed_option:
  # 来源 - 调用第三方服务 API（仅限中文）
  # 它将首先显示来源，然后显示副标题内容
  # 选择: false/1/2/3
  # false - 禁用此功能
  # 1 - hitokoto.cn
  # 2 - yijuzhan.com
  # 3 - jinrishici.com
  source: false
  # 如果关闭打字机效果，副标题将仅显示 sub 的第一行内容
  sub:

# 首页文章佈局
# 1: 行佈局
# 2: 列布局
index_layout: 1

# 在首页显示文章简介
# 1: 描述
# 2: 两者（如果存在描述，将显示描述，否则显示自动摘要）
# 3: 自动摘要（默认）
# false: 不显示文章简介
index_post_content:
  method: 3
  # 如果设置 method 为 2 或 3，需要配置长度
  length: 500

# --------------------------------------
# 文章设置
# --------------------------------------

toc:
  # 是否在文章中显示目录
  post: true
  # 是否在页面中显示目录
  page: false
  # 是否显示目录编号
  number: true
  # 是否默认展开目录
  expand: false
  # 是否使用简洁风格（仅适用于文章）
  style_simple: false
  # 是否显示磙动百分比
  scroll_percent: true

post_copyright:
  # 是否启用版权声明
  enable: true
  # 是否进行文章 URL 解码
  decode: false
  # 作者链接
  author_href:
  # 许可证类型
  license: CC BY-NC-SA 4.0
  # 许可证链接
  license_url: https://creativecommons.org/licenses/by-nc-sa/4.0/

# 贊助/打赏
reward:
  # 是否启用打赏
  enable: false
  # 打赏案例文本
  text:
  QR_code:
    # - img: /img/wechat.jpg
    #   link:
    #   text: 微信
    # - img: /img/alipay.jpg
    #   link:
    #   text: 支付宝

# 文章编辑
# 轻鬆在缐浏览和编辑博客源代码
post_edit:
  # 是否启用在缐编辑
  enable: false
  # url: https://github.com/用户名/仓库名/edit/分支名/子目录名/
  # 例如: https://github.com/jerryc127/butterfly.js.org/edit/main/source/
  url:

# 相关文章
related_post:
  # 是否显示相关文章
  enable: true
  # 显示的文章数量
  limit: 6
  # 选择: created / updated
  date_type: created

# 选择: 1 / 2 / false
# 1: “下一篇文章”将链接到旧文章
# 2: “下一篇文章”将链接到新文章
# false: 禁用分页
post_pagination: 1

# 显示文章过期通知
noticeOutdate:
  # 是否启用过期通知
  enable: false
  # 样式: simple / flat
  style: flat
  # 多少天后显示通知
  limit_day: 365
  # 位置: top / bottom
  position: top
  message_prev: 已经过了
  message_next: 天自上次更新，文章内容可能已过时。

# --------------------------------------
# 页脚设置
# --------------------------------------
footer:
  # 页脚导航栏配置
  nav:
  owner:
    # 是否启用所有者显示
    enable: true
    # 网站创建年份
    since: 2019
  # 自定义文本
  custom_text:
  # 主题和框架的版权声明
  copyright:
    enable: true
    # 显示版本号
    version: true

# --------------------------------------
# 侧边栏设置
# --------------------------------------

aside:
  # 是否启用侧边栏
  enable: true
  # 是否默认隐藏侧边栏
  hide: false
  # 是否在右下角显示隐藏侧边栏的按钮
  button: true
  # 移动设备上是否启用侧边栏
  mobile: true
  # 侧边栏位置：left / right
  position: right
  display:
    # 归档页面是否显示侧边栏
    archive: true
    # 标签页面是否显示侧边栏
    tag: true
    # 分类页面是否显示侧边栏
    category: true
  card_author:
    # 是否显示作者信息卡片
    enable: true
    # 作者描述
    description:
    button:
      # 是否显示按钮
      enable: true
      # 按钮图标
      icon: fab fa-github
      # 按钮文本
      text: Follow Me
      # 按钮链接
      link: https://github.com/xxxxxx
  card_announcement:
    # 是否显示公告卡片
    enable: true
    # 公告内容
    content: This is my Blog
  card_recent_post:
    # 是否显示最近文章卡片
    enable: true
    # 显示文章数量，0 表示显示所有
    limit: 5
    # 排序方式：date / updated
    sort: date
    sort_order:
  card_newest_comments:
    # 是否显示最新评论卡片
    enable: false
    sort_order:
    # 显示评论数量
    limit: 6
    # 单位：分钟，保存数据到 localStorage
    storage: 10
    # 是否显示头像
    avatar: true
  card_categories:
    # 是否显示分类卡片
    enable: true
    # 显示分类数量，0 表示显示所有
    limit: 8
    # 选择：none / true / false
    expand: none
    sort_order:
  card_tags:
    # 是否显示标签卡片
    enable: true
    # 显示标签数量，0 表示显示所有
    limit: 40
    # 是否启用颜色
    color: false
    # 标签排序方式：random/name/length
    orderby: random
    # 排序顺序：1 表示升序，-1 表示降序
    order: 1
    sort_order:
  card_archives:
    # 是否显示归档卡片
    enable: true
    # 归档类型：monthly / yearly
    type: monthly
    # 日期格式，例如：YYYY年MM月
    format: MMMM YYYY
    # 排序顺序：1 表示升序，-1 表示降序
    order: -1
    # 显示归档数量，0 表示显示所有
    limit: 8
    sort_order:
  card_post_series:
    # 是否显示系列文章卡片
    enable: true
    # 标题显示系列名称
    series_title: false
    # 排序方式：title 或 date
    orderBy: 'date'
    # 排序顺序：1 表示升序，-1 表示降序
    order: -1
  card_webinfo:
    # 是否显示网站信息卡片
    enable: true
    # 是否显示文章数量
    post_count: true
    # 是否显示最后推送日期
    last_push_date: true
    sort_order:
    # 发佈日期与当前日期的时间差
    # 格式：Month/Day/Year Time 或 Year/Month/Day Time
    # 如果不启用此功能，请留空
    runtime_date:

# --------------------------------------
# 右下角按钮设置
# --------------------------------------

# 右下角按钮与底部的距离（默认单位：px）
rightside_bottom:

# 简繁转换设置
translate:
  # 是否启用简繁转换
  enable: false
  # 按钮文本
  default: 繁
  # 网站语言（1 - 繁体中文 / 2 - 简体中文）
  defaultEncoding: 2
  # 转换延迟
  translateDelay: 0
  # 按钮在简体中文时的文本
  msgToTraditionalChinese: '繁'
  # 按钮在繁体中文时的文本
  msgToSimplifiedChinese: '简'

# 閲读模式
readmode: true

# 暗黑模式设置
darkmode:
  # 是否启用暗黑模式
  enable: true
  # 切换暗黑/明亮模式的按钮
  button: true
  # 是否自动切换暗黑/明亮模式
  # autoChangeMode: 1  跟随系统设置，如果系统不支持暗黑模式，则在晚上 6 点到早上 6 点之间切换暗黑模式
  # autoChangeMode: 2  在晚上 6 点到早上 6 点之间切换暗黑模式
  # autoChangeMode: false  不自动切换
  autoChangeMode: false
  # 设置明亮模式时间，值在 0 到 24 之间。如果未设置，默认值为 6 和 18
  start:
  end:

# 在返回顶部按钮中显示磙动百分比
rightside_scroll_percent: false

# 不要修改以下设置，除非你知道它们的工作原理
# 选择：readmode,translate,darkmode,hideAside,toc,chat,comment
# 不要重复相同的值
rightside_item_order:
  # 是否启用右侧项目顺序
  enable: false
  # 隐藏的默认项目：readmode,translate,darkmode,hideAside
  hide:
  # 显示的默认项目：toc,chat,comment
  show:

# 右下角配置按钮动画效果
rightside_config_animation: true

# --------------------------------------
# 全局设置
# --------------------------------------

# 锚点设置
anchor:
  # 磙动时，URL 将根据标题 ID 更新
  auto_update: false
  # 点击标题磙动并更新锚点
  click_to_scroll: false

# 图片标题
photofigcaption: false

# 复制设置
copy:
  # 是否启用复制功能
  enable: true
  # 在复制的内容后添加版权信息
  copyright:
    enable: false
    # 当复制字符数超过 limit_count 时添加版权信息
    limit_count: 150

# 需要安装 hexo-wordcount 插件
wordcount:
  # 是否启用字数统计
  enable: false
  # 在文章元信息中显示字数统计
  post_wordcount: true
  # 在文章元信息中显示閲读时间
  min2read: true
  # 在侧边栏网站信息中显示总字数
  total_wordcount: true

# 不蒜子 PV / UV 统计
busuanzi:
  # 网站 UV 统计
  site_uv: true
  # 网站 PV 统计
  site_pv: true
  # 页面 PV 统计
  page_pv: true

# --------------------------------------
# 数学公式设置
# --------------------------------------

# 关于 per_page
# 如果设置为 true，将在每个页面加载 mathjax/katex 脚本
# 如果设置为 false，将根据你的设置加载 mathjax/katex 脚本（在页面的 front-matter 中添加 'mathjax: true' 或者 'katex: true'）
math:
  # 选择：mathjax, katex
  # 如果不需要数学公式，保持为空
  use:
  per_page: true
  hide_scrollbar: false

  mathjax:
    # 启用上下文菜单
    enableMenu: true
    # 选择：all / ams / none，这控制是否对公式编号以及如何编号
    tags: none

  katex:
    # 启用复制 KaTeX 公式
    copy_tex: false

# --------------------------------------
# 搜索设置
# --------------------------------------

search:
  # 选择：algolia_search / local_search / docsearch
  # 如果不需要搜索功能，保持为空
  use:
  placeholder:

  # Algolia 搜索
  algolia_search:
    # 每页搜索结果数量
    hitsPerPage: 6

  # 本地搜索
  local_search:
    # 页面加载时预加载搜索数据
    preload: false
    # 每篇文章显示的顶部 n 个搜索结果，设置为 -1 显示所有结果
    top_n_per_article: 1
    # 将 HTML 字符串反转义为可读内容
    unescape: false
    CDN:

  # Docsearch
  # https://docsearch.algolia.com/
  docsearch:
    appId:
    apiKey:
    indexName:
    option:

# --------------------------------------
# 分享系统
# --------------------------------------

share:
  # 选择：sharejs / addtoany
  # 如果不需要分享功能，保持为空
  use: sharejs

  # Share.js
  # https://github.com/overtrue/share.js
  sharejs:
    sites: facebook,twitter,wechat,weibo,qq

  # AddToAny
  # https://www.addtoany.com/
  addtoany:
    item: facebook,twitter,wechat,sina_weibo,facebook_messenger,email,copy_link

# --------------------------------------
# 评论系统
# --------------------------------------

comments:
  # 最多两个评论系统，第一个将作为默认显示
  # 如果不需要评论功能，保持为空
  # 选择：Disqus/Disqusjs/Livere/Gitalk/Valine/Waline/Utterances/Facebook Comments/Twikoo/Giscus/Remark42/Artalk
  # 两个评论系统的格式：Disqus,Waline
  use:
  # 按钮旁边显示评论系统名称
  text: true
  # 懒加载：评论系统将在评论元素进入浏览器视口时加载
  # 如果设置为 true，评论计数将无效
  lazyload: false
  # 在文章顶部图片中显示评论计数
  count: false
  # 在主页显示评论计数
  card_post_count: false

# Disqus 评论插件配置
# 官方文档：https://disqus.com/
disqus:
  # Disqus 的 shortname
  shortname:
  # 最新评论小部件的 API 密钥
  apikey:

# 使用 Disqus API 渲染评论的替代方案
# 官方文档：https://github.com/SukkaW/DisqusJS
disqusjs:
  # Disqus 的 shortname
  shortname:
  # API 密钥
  apikey:
  # 其他可选配置
  option:

# Livere 评论插件配置
# 官方文档：https://www.livere.com/
livere:
  # Livere 的用户 ID
  uid:

# Gitalk 评论插件配置
# 官方文档：https://github.com/gitalk/gitalk
gitalk:
  # GitHub 应用的客户端 ID
  client_id:
  # GitHub 应用的客户端密钥
  client_secret:
  # 存储评论的仓库名称
  repo:
  # 仓库拥有者的用户名
  owner:
  # 管理员用户名列表
  admin:
  # 其他可选配置
  option:

# Valine 评论插件配置
# 官方文档：https://valine.js.org
valine:
  # LeanCloud 应用的 appId
  appId:
  # LeanCloud 应用的 appKey
  appKey:
  # 评论者头像样式
  avatar: monsterid
  # 该配置适用于国内自定义域名用户，海外版本将自动检测（无需手动填写）
  serverURLs:
  # 评论框背景图片
  bg:
  # 使用 Valine 的访客计数作为页面的访客量
  visitor: false
  # 其他可选配置
  option:

# Waline 评论插件配置，一个简单的评论系统，基于 Valine 开发，支持后端
# 官方文档：https://waline.js.org/
waline:
  # 服务器 URL
  serverURL:
  # 评论框背景图片
  bg:
  # 使用 Waline 的访客计数作为页面的访客量
  pageview: false
  # 其他可选配置
  option:

# Utterances 评论插件配置
# 官方文档：https://utteranc.es/
utterances:
  # 存储评论的 GitHub 仓库
  repo:
  # 问题映射方式，可选值：pathname/url/title/og:title
  issue_term: pathname
  # 浅色主题，可选值：github-light
  light_theme: github-light
  # 深色主题，可选值：photon-dark
  dark_theme: photon-dark

# Facebook 评论插件配置
# 官方文档：https://developers.facebook.com/docs/plugins/comments/
facebook_comments:
  # 应用 ID
  app_id:
  # 用户 ID，可选
  user_id:
  # 每页显示评论数
  pageSize: 10
  # 评论排序方式，可选值：social / time / reverse_time
  order_by: social
  # 语言设置
  lang: zh_TW

# Twikoo 评论插件配置
# 官方文档：https://github.com/imaegoo/twikoo
twikoo:
  # 环境 ID
  envId:
  # 区域
  region:
  # 使用 Twikoo 的访客计数作为页面的访客量
  visitor: false
  # 其他可选配置
  option:

# Giscus 评论插件配置
# 官方文档：https://giscus.app/
giscus:
  # 仓库地址
  repo:
  # 仓库 ID
  repo_id:
  # 分类 ID
  category_id:
  # 主题配置，light 为浅色主题，dark 为深色主题
  theme:
    light: light
    dark: dark
  # 其他可选配置
  option:

# Remark42 评论插件配置
# 官方文档：https://remark42.com/docs/configuration/frontend/
remark42:
  # 服务器地址
  host:
  # 站点 ID
  siteId:
  # 其他可选配置
  option:

# Artalk 评论插件配置
# 官方文档：https://artalk.js.org/guide/frontend/config.html
artalk:
  # 服务器地址
  server:
  # 站点名
  site:
  # 使用 Artalk 的访客计数作为页面的访客量
  visitor: false
  # 其他可选配置
  option:

# --------------------------------------
# 聊天服务配置
# --------------------------------------

chat:
  # 聊天服务类型，可选值：chatra/tidio/crisp，如果不需要聊天功能则留空
  use:
  # 推荐使用聊天按钮，会在网站右下角创建一个按钮，并隐藏原始按钮
  rightside_button: false
  # 原始聊天按钮在向上磙动时显示，向下磙动时隐藏
  button_hide_show: false

# Chatra 聊天服务配置
# 官方网站：https://chatra.io/
chatra:
  # Chatra 服务 ID
  id:

# Tidio 聊天服务配置
# 官方网站：https://www.tidio.com/
tidio:
  # Tidio 公钥
  public_key:

# Crisp 聊天服务配置
# 官方网站：https://crisp.chat/en/
crisp:
  # Crisp 网站 ID
  website_id:

# --------------------------------------
# 分析服务配置
# --------------------------------------

# 百度统计配置
# 官方网站：https://tongji.baidu.com/web/welcome/login
baidu_analytics:

# 谷歌分析配置
# 官方网站：https://analytics.google.com/analytics/web/
google_analytics:

# Cloudflare 分析配置
# 官方网站：https://www.cloudflare.com/zh-tw/web-analytics/
cloudflare_analytics:

# Microsoft Clarity 分析配置
# 官方网站：https://clarity.microsoft.com/
microsoft_clarity:

# https://umami.is/
umami_analytics:
  enable: false
  # 给自託管的 Umami 实例配置主机名
  serverURL:
  website_id:
  option:
  UV_PV:
    site_uv: false
    site_pv: false
    page_pv: false
    # Umami Cloud (API key) / self-hosted Umami (token)
    token:

# https://www.googletagmanager.com/
google_tag_manager:
  tag_id:
  # 可选配置
  domain:

# --------------------------------------
# 广告配置
# --------------------------------------

# Google Adsense 广告配置
google_adsense:
  # 是否启用
  enable: false
  # 是否自动投放广告
  auto_ads: true
  # 广告脚本 URL
  js: https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js
  # 客户 ID
  client:
  # 是否启用页面级广告
  enable_page_level_ads: true

# 手动插入广告配置，如果不需要广告则留空
ad:
  # 在首页每三个帖子后插入广告
  index:
  # 在侧边栏插入广告
  aside:
  # 在文章分页前插入广告
  post:

# --------------------------------------
# 站点验证配置
# --------------------------------------

site_verification:
  # 示例：
  # - name: google-site-verification
  #   content: xxxxxx
  # - name: baidu-site-verification
  #   content: xxxxxxx

# --------------------------------------
# 美化 / 效果
# --------------------------------------

# 主题颜色自定义
# 注意：颜色值必须用双引号，如 "#000"，否则可能会导致错误！

# 主题颜色配置
# theme_color:
#   是否启用主题颜色
#   enable: true
#   主颜色
#   main: "#49B1F5"
#   分页器颜色
#   paginator: "#00c4b6"
#   按钮悬停颜色
#   button_hover: "#FF7242"
#   文本选择颜色
#   text_selection: "#00c4b6"
#   链接颜色
#   link_color: "#99a9bf"
#   元数据颜色
#   meta_color: "#858585"
#   水平缐颜色
#   hr_color: "#A4D8FA"
#   代码前景色
#   code_foreground: "#F47466"
#   代码背景色
#   code_background: "rgba(27, 31, 35, .05)"
#   目录颜色
#   toc_color: "#00c4b6"
#   引用块填充颜色
#   blockquote_padding_color: "#49b1f5"
#   引用块背景颜色
#   blockquote_background_color: "#49b1f5"
#   磙动条颜色
#   scrollbar_color: "#49b1f5"
#   浅色模式下的主题颜色
#   meta_theme_color_light: "ffffff"
#   深色模式下的主题颜色
#   meta_theme_color_dark: "#0d0d0d"

# 分类和标签页面的用户界面设置
# 选择：index - 与主页 UI 相同 / default - 与归档 UI 相同
# 留空或设置为 index
category_ui:
tag_ui:

# 拉伸行使每行宽度相等
text_align_justify: false

# 为页眉和页脚添加遮罩
mask:
  header: true
  footer: true

# 加载动画
preloader:
  # 是否启用加载动画
  enable: false
  # 资源
  # 1. 全屏加载
  # 2. 进度条
  source: 1
  # pace 主题 (参见 https://codebyzach.github.io/pace/)
  pace_css_url:

# 页面过渡效果
enter_transitions: true

# 默认显示模式 - light (默认) / dark
display_mode: light

# 美化文章内容的配置
beautify:
  # 是否启用美化
  enable: false
  # 指定美化的范围 (site 或 post)
  field: post
  # 指定标题前缀图标，如 '\f0c1'
  title-prefix-icon:
  # 指定标题前缀图标的颜色，如 '#F47466'
  title-prefix-icon-color:

# 全局字体设置
# 除非您知道它们的工作原理，否则不要修改以下设置
font:
  global-font-size:
  code-font-size:
  font-family:
  code-font-family:

# 网站标题和副标题的字体设置
blog_title_font:
  font_link:
  font-family:

# 分隔符图标的设置
hr_icon:
  # 是否启用分隔符图标
  enable: true
  # Font Awesome 图标的 unicode 值，如 '\3423'
  icon:
  icon-top:

# 打字机效果
# https://github.com/disjukr/activate-power-mode
activate_power_mode:
  # 是否启用打字机效果
  enable: false
  # 是否启用彩色效果
  colorful: true
  # 是否启用震动效果
  shake: true
  # 是否在移动设备上启用
  mobile: false

# 背景效果
# --------------------------------------

# canvas_ribbon
# 参见: https://github.com/hustcc/ribbon.js
canvas_ribbon:
  # 是否启用 canvas_ribbon
  enable: false
  # ribbon 的大小
  size: 150
  # ribbon 的不透明度 (0 ~ 1)
  alpha: 0.6
  zIndex: -1
  # 是否点击更改颜色
  click_to_change: false
  # 是否在移动设备上启用
  mobile: false

# Fluttering Ribbon
canvas_fluttering_ribbon:
  # 是否启用 Fluttering Ribbon
  enable: false
  # 是否在移动设备上启用
  mobile: false

# canvas_nest
# https://github.com/hustcc/canvas-nest.js
canvas_nest:
  # 是否启用 canvas_nest
  enable: false
  # 缐条颜色，默认: '0,0,0'; RGB 值: (R,G,B).(注意: 使用 ',' 分隔.)
  color: '0,0,255'
  # 缐条的不透明度 (0~1)
  opacity: 0.7
  # 背景的 z-index 属性
  zIndex: -1
  # 缐条数量
  count: 99
  # 是否在移动设备上启用
  mobile: false

# 鼠标点击效果: 烟花
fireworks:
  # 是否启用烟花效果
  enable: false
  zIndex: 9999
  # 是否在移动设备上启用
  mobile: false

# 鼠标点击效果: 心形符号
click_heart:
  # 是否启用心形符号效果
  enable: false
  # 是否在移动设备上启用
  mobile: false

# 鼠标点击效果: 文字
clickShowText:
  # 是否启用文字效果
  enable: false
  text:
    # - I
    # - LOVE
    # - YOU
  fontSize: 15px
  # 是否随机显示文字
  random: false
  # 是否在移动设备上启用
  mobile: false

# --------------------------------------
# 灯箱设置
# --------------------------------------

# 选择: fancybox / medium_zoom
# https://github.com/francoischalifour/medium-zoom
# https://fancyapps.com/fancybox/
# 如果不需要灯箱效果，请留空
lightbox:

# --------------------------------------
# 标签外挂设置
# --------------------------------------

# 系列
series:
  # 是否启用系列
  enable: false
  # 按标题或日期排序
  orderBy: 'title'
  # 排序方式。1, asc 为升序; -1, desc 为降序
  order: 1
  # 是否显示编号
  number: true

# ABCJS - ABC 音乐符号插件
# https://github.com/paulrosen/abcjs
abcjs:
  # 是否启用 ABCJS
  enable: false
  # 是否每页启用
  per_page: true

# Mermaid
# https://github.com/mermaid-js/mermaid
mermaid:
  # 是否启用 Mermaid
  enable: false
  # 使用代码块编写 Mermaid 图表
  code_write: false
  # 内置主题: default / forest / dark / neutral
  theme:
    light: default
    dark: dark

# chartjs
# 参见 https://www.chartjs.org/docs/latest/
chartjs:
  enable: false
  # 除非你瞭解它们的工作原理，否则不要修改。
  # 默认设置仅在未指定 MD 语法时使用。
  # 图表的字体颜色
  fontColor:
    light: "rgba(0, 0, 0, 0.8)"
    dark: "rgba(255, 255, 255, 0.8)"
  # 图表的边框颜色
  borderColor:
    light: "rgba(0, 0, 0, 0.1)"
    dark: "rgba(255, 255, 255, 0.2)"
  # 雷达图和极区图的刻度标签背景颜色
  scale_ticks_backdropColor:
    light: "transparent"
    dark: "transparent"

# Note - Bootstrap 提示框
note:
  # Note 标签样式值:
  #  - simple    bs-callout 旧警告样式。默认。
  #  - modern    bs-callout 新 (v2-v3) 警告样式。
  #  - flat      扁平提示框样式，带背景，如 Mozilla 或 StackOverflow。
  #  - disabled  禁用所有 Note 标签的 CSS 样式。
  style: flat
  # 是否显示图标
  icons: true
  # 边框半径
  border_radius: 3
  # 背景颜色偏移百分比 (modern: -12 | 12; flat: -18 | 6)。
  # 也应用于标签变量。此选项可与禁用的 Note 标签一起使用。
  light_bg_offset: 0

# --------------------------------------
# 其他设置
# --------------------------------------

# https://github.com/MoOx/pjax
pjax:
  # 是否启用 pjax
  enable: false
  # 排除指定页面不使用 pjax，如 '/music/'
  exclude:
    # - /xxxxxx/

# 注入 CSS 和脚本 (aplayer/meting)
aplayerInject:
  # 是否启用注入
  enable: false
  # 是否每页启用
  per_page: true

# Snackbar - Toast 通知
# https://github.com/polonel/SnackBar
# 位置: top-left / top-center / top-right / bottom-left / bottom-center / bottom-right
snackbar:
  # 是否启用 Snackbar
  enable: false
  # 通知位置
  position: bottom-left
  # 浅色模式和深色模式下的通知背景颜色
  bg_light: '#49b1f5'
  bg_dark: '#1f1f1f'

# Instant.page
# https://instant.page/
instantpage: false

# Lazyload
# https://github.com/verlok/vanilla-lazyload
lazyload:
  # 是否启用 Lazyload
  enable: false
  # 使用浏览器的原生 lazyload 而不是 vanilla-lazyload
  native: false
  # 指定使用 Lazyload 的范围 (site 或 post)
  field: site
  placeholder:
  blur: false

# PWA
# 参见 https://github.com/JLHwung/hexo-offline
# ---------------
pwa:
  # 是否启用 PWA
  enable: false
  # PWA manifest 文件路径
  manifest:
  # Apple Touch 图标路径
  apple_touch_icon:
  # 32x32 像素的 favicon 图标路径
  favicon_32_32:
  # 16x16 像素的 favicon 图标路径
  favicon_16_16:
  # mask 图标路径
  mask_icon:

# Open graph meta tags
# 参见 https://hexo.io/docs/helpers#open-graph
Open_Graph_meta:
  # 是否启用 Open Graph meta 标签
  enable: true
  option:
    # twitter_card:
    # twitter_image:
    # twitter_id:
    # twitter_site:
    # google_plus:
    # fb_admins:
    # fb_app_id:

# 结构化数据
# https://developers.google.com/search/docs/guides/intro-structured-data
structured_data: true

# 添加供应商前缀以确保兼容性
# 是否启用 CSS 前缀
css_prefix: true

# Inject
# 插入代码到 head（在 '</head>' 标签之前）和底部（在 '</body>' 标签之前）
inject:
  head:
    # - <link rel="stylesheet" href="/xxx.css">
  bottom:
    # - <script src="xxxx"></script>

# CDN 设置
# 除非你知道它们的工作原理，否则不要修改以下设置
CDN:
  # 内部和第三方脚本的 CDN 提供商
  # 两者的选项：local/jsdelivr/unpkg/cdnjs/custom
  # 注意： Dev 版本只能使用 'local' 作为内部脚本
  # 注意：将第三方脚本设置为 'local' 时，需要安装 hexo-butterfly-extjs
  internal_provider: local
  third_party_provider: jsdelivr

  # 是否在 URL 中添加版本号，true 或 false
  version: false

  # 自定义格式
  # 例如：https://cdn.staticfile.org/${cdnjs_name}/${version}/${min_cdnjs_file}
  custom_format:

  option:
```

## 语言

修改 Hexo 的配置文件 `_config.yml`

默认语言是 `en`

主题支持

- default(en)
- zh-CN (简体中文)
- zh-TW (台湾繁体中文)
- zh-HK (香港繁体中文)
- ja (日语)
- ko (韩语)

## 网站资料

修改网站各种资料，例如标题、副标题和邮箱等个人资料，请修改 Hexo 的`_config.yml`

![butterfly-docs-hexo-config.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_001.png)

## 导航

### 参数设置

```yaml
nav:
  # Navigation bar logo image
  logo: /xxxx.png
  display_title: true
  display_post_title: true
  # Whether to fix navigation bar
  fixed: false
```

| 参数 | 解释 |
| --- | --- |
| logo | 网站的 logo，支持图片，直接填入图片链接 |
| display_title | 是否显示网站标题，填写 true 或者 false |
| display_post_title | 是否在磙动时显示文章标题，填写 true 或者 false |
| fixed | 是否固定状态栏，填写 true 或者 false |

### 目录

```yaml
Home: / || fas fa-home
Archives: /archives/ || fas fa-archive
Tags: /tags/ || fas fa-tags
Categories: /categories/ || fas fa-folder-open
List||fas fa-list:
  Music: /music/ || fas fa-music
  Movie: /movies/ || fas fa-video
Link: /link/ || fas fa-link
About: /about/ || fas fa-heart
```

必须是 `/xxx/`，后面`||`分开，然后写图标名。

如果不希望显示图标，图标名可不写。

默认子目录是展开的，如果你想要隐藏，在子目录裡添加 `hide` 。

```yaml
List||fas fa-list||hide:
  Music: /music/ || fas fa-music
  Movie: /movies/ || fas fa-video
```

**注意：** 导航的文字可自行更改

例如：

```markdown
menu:
首页: / || fas fa-home
时间轴: /archives/ || fas fa-archive
标签: /tags/ || fas fa-tags
分类: /categories/ || fas fa-folder-open
清单||fa fa-heartbeat:
音乐: /music/ || fas fa-music
照片: /Gallery/ || fas fa-images
电影: /movies/ || fas fa-video
友链: /link/ || fas fa-link
关于: /about/ || fas fa-heart
```

![hexo-theme-butterfly-doc-menu.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_002.png)

## 代码块

代码块中的所有功能只适用于 Hexo 自带的代码渲染

如果使用第三方的渲染器，不一定会有效

```yaml
code_blocks:
  # Code block theme: darker / pale night / light / ocean / false
  theme: light
  macStyle: false
  # Code block height limit (unit: px)
  height_limit: false
  word_wrap: false

  # Toolbar
  copy: true
  language: true
  # true: shrink the code blocks | false: expand the code blocks | none: expand code blocks and hide the button
  shrink: false
  fullpage: false
```

| 参数 | 解释 |
| --- | --- |
| theme | 代码高亮主题，可选 darker / pale night / light / ocean / false |
| macStyle | 是否使用 Mac 风格 |
| height_limit | 代码块高度限制（单位: px）, 可填写 数字 或者 false |
| word_wrap | 是否自动换行 |
| copy | 是否显示复制按钮 |
| language | 是否显示语言标签 |
| shrink | true: 收缩代码块 / false: 展开代码块 / none: 展开代码块并隐藏按钮 |
| fullpage | 是否全屏显示代码块 |

### 代码高亮主题

`Butterfly` 支持 6 种代码高亮样式：

- darker
- pale night
- light
- ocean

如果你需要 MacOS 风格的代码高亮样式，可以把`macStyle` 设为 `true`。

darker

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_003.png)

pale night

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_004.png)

light

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_005.png)

ocean

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_006.png)

macStyle

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_007.png)

主题从 3.0 开始，支持使用自定义的代码顔色。

如何自定义主题，请查看下面这篇文章。

[自定义代码配色](https://butterfly.js.org/posts/b37b5fe3/)

### 代码框展开/关闭

在默认情况下，代码框自动展开，可设置是否所有代码框都关闭状态，点击`>`可展开代码

- true 全部代码框不展开，需点击`>`打开
- false 代码框展开，有`>`点击按钮
- none 不显示`>`按钮

```yaml
highlight_shrink: true #代码框不展开，需点击 '>' 打开
```

你也可以在 post/page 页对应的 markdown 文件 front-matter 添加 highlight_shrink 来独立配置。

当**主题配置文件中**的 `highlight_shrink` 设为 true 时，可在 front-matter 添加`highlight_shrink: false`来单独配置文章展开代码框。

当**主题配置文件中**的 `highlight_shrink` 设为 false 时，可在 front-matter 添加`highlight_shrink: true`来单独配置文章收缩代码框。

`highlight_shrink: true`

![hexo-theme-butterfly-doc-highlight-shrink-true.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_008.png)

`highlight_shrink: false`

![hexo-theme-butterfly-doc-highlight-shrink-false.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_009.png)

`highlight_shrink: none`

![hexo-theme-butterfly-docs-highlight-shirk-none.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_010.png)

### 代码换行

在默认情况下，Hexo 在编译的时候不会实现代码自动换行。如果你不希望在代码块的区域裡有横向磙动条的话，那么你可以考虑开启这个功能。

```yaml
code_word_wrap: true
```

如果你是使用 highlight 渲染，需要找到你站点的 Hexo 配置文件`_config.yml`，将`line_number`改成`false`:

```yaml
highlight:
  enable: true
  line_number: false # <- 改这裡
  auto_detect: false
  tab_replace:
```

如果你是使用 prismjs 渲染，需要找到你站点的 Hexo 配置文件`_config.yml`，将`line_number`改成`false`:

```yaml
prismjs:
  enable: false
  preprocess: true
  line_number: false # <- 改这裡
  tab_replace: ''
```

设置`code_word_wrap`之前

![hexo-theme-butterfly-doc-code-word-wrap-before.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_011.png)

设置`code_word_wrap`之后

![hexo-theme-butterfly-doc-code-word-wrap-after.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_012.png)

### 代码高度限制

3.7.0 及以上支持

可配置代码高度限制，超出的部分会隐藏，并显示展开按钮。

```yaml
highlight_height_limit: false # unit: px
```

注意：

1. 单位是 `px`，直接添加数字，如 200
2. 实际限制高度为 `highlight_height_limit + 30 px` ，多增加 30px 限制，目的是避免代码高度只超出 highlight_height_limit 一点时，出现展开按钮，展开没内容。
3. 不适用于隐藏后的代码块（ css 设置 display: none）

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_013.gif)

## 社交图标

Butterfly 支持 [font-awesome v6](https://fontawesome.com/icons?from=io) 图标.

书写格式 `图标名：url || 描述性文字 || color`

```yaml
social:
  fab fa-github: https://github.com/xxxxx || Github || "#hdhfbb"
  fas fa-envelope: mailto:xxxxxx@gmail.com || Email || "#000000"
```

图标名可在这寻找

![hexo-theme-butterfly-doc-fontawesome.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_014.png)

PC:

!![hexo-theme-butterfly-doc-fontawesome.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_014.png)

Mobile:

![hexo-theme-butterfly-doc-socila-icon-mobile.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_015.png)

## 图片设置

### 头像

```yaml
avatar:
  img: /img/avatar.png
  effect: true # 头像会一直转圈
```

![hexo-theme-butterfly-doc-avatar.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_016.png)

### 顶部图

如果不要显示顶部图，可直接配置 `disable_top_img: true`

顶部图的获取顺序，如果都没有配置，则不显示顶部图。

1. 页面顶部图的获取顺序：`各自配置的 top_img` > `配置文件的 default_top_img`
2. 文章页顶部图的获取顺序：`各自配置的 top_img` > `cover` > `配置文件的 default_top_img`

配置中的值：

| 配置 | 解释 |
| --- | --- |
| index_img | 主页的 top_img |
| default_top_img | 默认的 top_img，当页面的 top_img 没有配置时，会显示 default_top_img |
| archive_img | 归档页面的 top_img |
| tag_img | tag 子页面 的 默认 top_img |
| tag_per_img | tag 子页面的 top_img，可配置每个 tag 的 top_img |
| category_img | category 子页面 的 默认 top_img |
| category_per_img | category 子页面的 top_img，可配置每个 category 的 top_img |

其它页面 （tags/categories/自建页面）和 文章页 的 `top_img` ，请到对应的 md 页面设置`front-matter`中的`top_img`

以上所有的 top_img 可配置以下值

| 配置的值 | 效果 |
| --- | --- |
| 留空 | 显示默认的 top_img（如有），否则显示默认的顔色<br>（文章页 top_img 留空的话，会显示 cover 的值） |
| img 链接 | 图片的链接，显示所配置的图片 |
| 顔色(<br>HEX 值 - #0000FF<br>RGB 值 - rgb(0,0,255)<br>顔色单词 - orange<br>渐变色 - linear-gradient( 135deg, #E2B0FF 10%, #9F44D3 100%)<br>） | 对应的顔色 |
| transparent | 透明 |
| false | 不显示 top_img |

`tag_per_img` 和 `category_per_img` 是 3.2.0 新增的内容，可对 tag 和 category 进行单独的配置

并不推荐为每个 tag 和每个 category 都配置不同的顶部图，因为配置太多会拖慢生成速度

```yaml
tag_per_img:
  aplayer: https://xxxxxx.png
  android: ddddddd.png

category_per_img：
  随想: hdhdh.png
  推荐: ddjdjdjd.png
```

top_img: false

![theme-butterfly-docs-page-top-img-false.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_017.png)

![theme-butterfly-docs-post-top-img-false-new.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_018.png)

top_img: orange

![theme-butterfly-docs-top-img-orange.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_019.png)

top_img: 'linear-gradient(20deg, #0062be, #925696, #cc426e, #fb0347)'

![theme-butterfly-docs-top-img-color.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_020.png)

### 页脚背景图

```yaml
# footer是否显示图片背景(与top_img一致)
footer_img: true
```

| 配置的值 | 效果 |
| --- | --- |
| 留空/false | 显示默认的顔色 |
| img 链接 | 图片的链接，显示所配置的图片 |
| 顔色(<br>HEX 值 - #0000FF<br>RGB 值 - rgb(0,0,255)<br>顔色单词 - orange<br>渐变色 - linear-gradient( 135deg, #E2B0FF 10%, #9F44D3 100%)<br>） | 对应的顔色 |
| transparent | 透明 |
| true | 显示跟 top_img 一样 |

true

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_021.png)

### 网站背景

默认显示白色，可设置图片或者颜色

```yaml
# 颜色（HEX值/RGB值/顔色单词/渐变色)
# 留空 不显示背景
background:
```

*留意:* 如果你的网站根目录不是'/',使用本地图片时，需加上你的根目录。
例如：网站是 `https://yoursite.com/blog`,引用一张`img/xx.png`图片，则设置 background 为 `/blog/img/xx.png`

background:'#49B202'

![hexo-theme-butterfly-doc-set-body-background-color.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_022.png)

background: [https://i.loli.net/2019/09/09/5oDRkWVKctx2b6A.png](https://i.loli.net/2019/09/09/5oDRkWVKctx2b6A.png)

![hexo-theme-butterfly-doc-set-body-background-img.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_023.png)

## 文章封面

文章的 markdown 文档上,在 `Front-matter` 添加 `cover` ,并填上要显示的图片地址。

如果不配置 `cover`,可以设置显示默认的 cover。

如果不想在首页显示 cover, 可以设置为 `false`。

文章封面的获取顺序 `Front-matter 的 cover` > `配置文件的 default_cover` > `false`

```yaml
cover:
  # 是否显示文章封面
  index_enable: true
  aside_enable: true
  archives_enable: true
  default_cover:
```

| 参数 | 解释 |
| --- | --- |
| index_enable | 主页是否显示文章封面图 |
| aside_enable | 侧栏是否显示文章封面图 |
| archives_enable | 归档页面是否显示文章封面图 |
| default_cover | 默认的 cover, 可配置图片链接/顔色/渐变色等 |

当配置多张图片时,会随机选择一张作为 cover.此时写法应为

```yaml
default_cover:
  - https://jsd.012700.xyz/gh/jerryc127/CDN@latest/cover/default_bg.png
  - https://jsd.012700.xyz/gh/jerryc127/CDN@latest/cover/default_bg2.png
  - https://jsd.012700.xyz/gh/jerryc127/CDN@latest/cover/default_bg3.png
```

![hexo-theme-butterfly-doc-post-cover.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_024.png)

![hexo-theme-butterfly-doc-post-cover-show.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_025.png)

![hexo-theme-butterfly-docs-cover-false.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_026.png)

## 页面 meta 显示

这个选项是用来显示文章的相关信息的。

```yaml
post_meta:
  # Home Page
  page:
    # Choose: created / updated / both
    date_type: created
    # Choose: date / relative
    date_format: date
    categories: true
    tags: false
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

主页：

| 参数 | 解释 |
| --- | --- |
| date_type | 显示文章的时间，可选 created / updated / both |
| date_format | 配置时间显示明确时间还是相对时间，可选 date / relative |
| categories | 是否显示文章的分类 |
| tags | 是否显示文章的标签 |
| label | 是否显示文字标签 |

文章页：

| 参数 | 解释 |
| --- | --- |
| position | 文章页 meta 显示的位置，可选 left / center |
| date_type | 显示文章的时间，可选 created / updated / both |
| date_format | 配置时间显示明确时间还是相对时间，可选 date / relative |
| categories | 是否显示文章的分类 |
| tags | 是否显示文章的标签 |
| label | 是否显示文字标签 |

主页

![hexo-theme-butterfly-docs-page-meta.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_027.png)

文章页

![hexo-theme-butterfly-doc-post-info.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_028.png)

![hexo-theme-butterfly-doc-post-tag.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_029.png)

`date_format` 是 3.2.0 新增的内容，配置时间显示明确时间还是相对时间

相对时间

![theme-butterfly-docs-relative-time.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_030.png)

明确时间

![theme-butterfly-docs-full-date.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_031.png)

## 首页

### 首页顶部图大小

默认的显示为全屏，网站信息会居中显示

```yaml
# 主页设置
# 默认top_img全屏，site_info在中间
# 使用默认, 都无需填写（建议默认）
index_site_info_top: # 主页标题距离顶部距离  例如 300px/300em/300rem/10%
index_top_img_height: #主页top_img高度 例如 300px/300em/300rem  不能使用百分比
```

注意：`index_top_img_height`的值不能使用百分比。
2 个都不填的话，会使用默认值

举例，当

```yaml
index_top_img_height: 400px
```

效果

![hexo-theme-butterfly-doc-index-top-img-setting.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_032.png)

### 网站副标题

可设置主页中显示的网站副标题或者喜欢的座右铭。

```yaml
# 主页subtitle
subtitle:
  enable: false
  # Typewriter Effect (打字效果)
  effect: true
  # Customize typed.js
  # https://github.com/mattboldt/typed.js/#customization
  typed_option:
  # source 调用第三方服务
  # false 关闭调用
  # 1  调用一言网的一句话（简体） https://hitokoto.cn/
  # 2  调用一句网（简体） http://yijuzhan.com/
  # 3  调用今日诗词（简体） https://www.jinrishici.com/
  # subtitle 会先显示 source , 再显示 sub 的内容
  source: false
  # 如果关闭打字效果，subtitle 只会显示 sub 的第一行文字
  sub:
    - 今日事&#44;今日毕
    - Never put off till tomorrow what you can do today
```

![hexo-theme-butterfly-doc-index-subtitle.gif](img\2026_05\2026_05_11\2026_05_11_345678\blog_033.gif)

### 首页卡片佈局

主题文章卡片支持 7 种佈局

```yaml
index_layout: 3
```

配置解释：

| 配置值 | 解释 |
| --- | --- |
| 1 | 封面在左，信息在右 |
| 2 | 封面在右，信息在左 |
| 3 | 封面和信息左右交替显示 |
| 4 | 封面在上，信息在下 |
| 5 | 信息显示在封面上 |
| 6 | 瀑布流佈局 - 封面在上，信息在下 |
| 7 | 瀑布流佈局 - 信息显示在封面上 |

填写`数字序号`即可，默认为 3

1: 封面在左，信息在右

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_034.png)

2: 封面在右，信息在左

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_035.png)

3: 封面和信息左右交替显示

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_036.png)

4: 封面在上，信息在下

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_037.png)

5: 信息显示在封面上

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_038.png)

6: 瀑布流佈局 - 封面在上，信息在下

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_039.png)

7: 瀑布流佈局 - 信息显示在封面上

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_040.png)

### 主页文章节选

因为主题 UI 的关係，`主页文章节选`只支持`自动节选`和`文章页description`。

```yaml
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

| 参数 | 解释 |
| --- | --- |
| method | 显示文章内容的方式，有四种可供选择<br>1 - 只显示 description<br>2 - 优先选择 description，如果没有配置 description，则显示自动节选的内容<br>3 - 只显示自动节选<br>4 - 不显示文章内容 |
| length | 自动节选的长度，只有在 method 为 2 或者 3 的时候才需要配置 length |

`description`在 front-matter 裡添加

![hexo-theme-butterfly-doc-post-description.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_041.png)

## 文章页

### TOC 目录

在侧边栏显示 TOC（文章目录）

```yaml
toc:
  post: true
  page: false
  number: true
  expand: false
  # Only for post
  style_simple: false
  scroll_percent: true
```

| 属性 | 解释 |
| --- | --- |
| post | 文章页是否显示 TOC |
| page | 普通页面是否显示 TOC |
| number | 是否显示章节数 |
| expand | 是否展开 TOC |
| style_simple | 简洁模式（侧边栏**只**显示 TOC, 只对文章页有效 ） |
| scroll_percent | 是否显示磙动进度百分比 |

Toc PC

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_042.png)

Toc Mobile

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_043.png)

style_simple: true

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_044.png)

#### 为特定的文章配置

在你的文章`md`文件的头部，加入`toc_number`和`toc`，并配置`true`或者`false`即可。

主题会优先判断文章 Markdown 的 Front-matter 是否有配置，如有，则以 Front-matter 的配置为准。否则，以**主题配置文件中**的配置为准。

### 文章版权

为你的博客文章展示文章版权和许可协议。

```yaml
post_copyright:
  # 是否启用版权声明
  enable: true
  # 是否进行文章 URL 解码
  decode: false
  # 作者链接
  author_href:
  # 许可证类型
  license: CC BY-NC-SA 4.0
  # 许可证链接
  license_url: https://creativecommons.org/licenses/by-nc-sa/4.0/
```

由于`Hexo 4.1`开始，默认对网址进行解码，以至于如果是中文网址，会被解码，可设置`decode: true`来显示中文网址。

如果有文章（例如：转载文章）不需要显示版权，可以在文章 Front-matter 单独设置

```yaml
copyright: false
```

从`3.0.0`开始，支持对单独文章设置版权信息，可以在文章 Front-matter 单独设置

```markdown
copyright_author: xxxx
copyright_author_href: https://xxxxxx.com
copyright_url: https://xxxxxx.com
copyright_info: 此文章版权归 xxxxx 所有，如有转载，请注明来自原作者
```

**版权显示截图**

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_045.png)

### 文章打赏/贊助

在你每篇文章的结尾，可以添加贊助按钮。相关二维码可以自行配置。

对于没有提供二维码的，可配置一张软件的 icon 图片，然后在 link 上添加相应的贊助链接。用户点击图片就会跳转到链接去。

link 可以不写，会默认为图片的链接。

```yaml
reward:
  enable: true
  text:
  QR_code:
    - img: /img/wechat.jpg
      link:
      text: 微信
    - img: /img/alipay.jpg
      link:
      text: 支付宝
```

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_046.png)

### 文章编辑按钮

在文章标题旁边显示一个编辑按钮，点击会跳转到对应的链接去。

```yaml
# Post edit
# Easily browse and edit blog source code online.
post_edit:
  enable: false
  # url: https://github.com/user-name/repo-name/edit/branch-name/subdirectory-name/
  # For example: https://github.com/jerryc127/butterfly.js.org/edit/main/source/
  url:
```

![hexo-theme-butterfly-docs-post-edit.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_047.png)

![hexo-theme-butterfly-docs-post-edit-2.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_048.png)

### 相关文章

当文章封面设置为 false 时，或者没有获取到封面配置，相关文章背景将会显示主题色。

相关文章推荐的原理是根据文章 tags 的比重来推荐

```yaml
related_post:
  enable: true
  limit: 6 # 显示推荐文章数目
  date_type: created # or created or updated 文章日期显示创建日或者更新日
```

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_049.png)

### 文章分页按钮

当文章封面设置为 false 时，或者没有获取到封面配置，分页背景将会显示主题色。

可设置分页的逻辑，也可以关闭分页显示

```yaml
# post_pagination (分页)
# value: 1 || 2 || false
# 1: The 'next post' will link to old post
# 2: The 'next post' will link to new post
# false: disable pagination
post_pagination: false
```

| 参数 | 解释 |
| --- | --- |
| post_pagination: false | 关闭分页按钮 |
| post_pagination: 1 | 下一篇显示的是旧文章 |
| post_pagination: 2 | 下一篇显示的是新文章 |

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_050.png)

### 文章过期提醒

如果你想单独关闭某些文章的过期提醒，你可以在对应文章页的 `front-matter` 中配置 `noticeOutdate: false` 来关闭。

可设置是否显示文章过期提醒，以更新时间为基准。

```yaml
# Displays outdated notice for a post
noticeOutdate:
  enable: false
  # Style: simple / flat
  style: flat
  # When will it be shown
  limit_day: 365
  # Position: top / bottom
  position: top
  message_prev: It has been
  message_next: days since the last update, the content of the article may be outdated.
```

| 配置 | 解释 |
| --- | --- |
| enable | 是否开启文章过期提醒 |
| style | 提醒样式, simple / flat |
| limit_day | 设置多少天后提醒，默认 365 天 |
| position | 提醒位置 top / bottom |
| message_prev | 提示文字 |
| message_next | 提示文字 |

style: flat

![hexo-theme-butteffly-docs-outdate-flat.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_051.png)

style: simple

![hexo-theme-butterfly-docs-outdated-simple.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_052.png)

## 页脚

### 页脚导航栏

页脚导航栏可以配置为显示在页脚的顶部，或者不显示。

> 你可以配置或者留空
> 留空则显示旧版页脚

以下是示例：

```yaml
nav:
  - width:
    content:
      - title: 文档
        item:
          - title: 🚀 快速开始
            url: /posts/21cfbf15/
          - title: 📑 主题页面
            url: /posts/dc584b87/
          - title: 📌 主题配置
            url: /posts/4aa8abbe/
          - title: ⚔️ 标签外挂
            url: /posts/ceeb73f/
          - title: ❓ 主题问答
            url: /posts/98d20436/
          - title: ⚡️ 进阶教程
            url: /posts/4073eda/
  - content:
    - title: 其他
      item:
        - title: 图库
          url: /Gallery/
        - title: 留言板
          url: /messageboard/
        - title: 说说
          url: /talking/
        - title: 示例
          url: /link/
        - title: 友链
          url: /links/
  - content:
    - title: 框架
      item:
        - title: Hexo
          url: https://hexo.io/zh-cn/
        - title: Butterfly
          url: https://butterfly.js.org/
  - content:
    - title: 贊助
      item:
        - title: 支付宝
          url: https://jsd.012700.xyz/gh/jerryc127/CDN/Photo/alipay.jpg
          html: "<img src='https://jsd.012700.xyz/gh/jerryc127/CDN/Photo/alipay.jpg' alt='JerryC' width='100px' height='100px'>"
```

配置解释

| 配置 | 解释 |
| --- | --- |
| width | 设置宽度，建议不配置（可不写） |
| content | 页脚导航栏的内容，支持多个内容，每个内容可以有多个项目 |
| title | 页脚导航栏的标题 |
| item | 页脚导航栏的项目，支持多个项目，每个项目可以有标题和链接 |
| title | 页脚导航栏项目的标题 |
| url | 页脚导航栏项目的链接 |
| html | 页脚导航栏项目的 HTML 内容，支持图片等其他内容 |

### 博客年份

`since`是一个来展示你站点起始时间的选项。它位于页面的最底部。

```yaml
footer:
  owner:
    enable: true
    since: 2018
```

![hexo-theme-butterfly-doc-since.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_053.png)

### 页脚自定义文本

`custom_text`是一个给你用来在页脚自定义文本的选项。通常你可以在这裡写声明文本等,支持 HTML。

```yaml
custom_text: Hi, welcome to my <a href="https://butterfly.js.org/">blog</a>!
```

![hexo-theme-butterfly-doc-footer-text.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_054.png)

对于部分人需要写 ICP 的，也可以写在 `custom_text`裡

```yaml
custom_text: <a href="icp链接"><img class="icp-icon" src="icp图片"><span>备案号：xxxxxx</span></a>
```

## Aside

### 配置

侧边栏的配置

```yaml
aside:
  enable: true
  hide: false
  # Show the button to hide the aside in bottom right button
  button: true
  mobile: true
  # Position: left / right
  position: right
  display:
    archive: true
    tag: true
    category: true
  card_author:
    enable: true
    description:
    button:
      enable: true
      icon: fab fa-github
      text: Follow Me
      link: https://github.com/xxxxxx
  card_announcement:
    enable: true
    content: This is my Blog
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
    limit: 8
    # Choose: none / true / false
    expand: none
    sort_order:
  card_tags:
    enable: true
    # If set 0 will show all
    limit: 40
    color: false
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
    runtime_date:
```

`sort_order` 是给每个卡片配置的排序，如果不配置，则按照主题配置文件的排序。数字越小，越靠前。

| 配置 | 解释 |
| --- | --- |
| enable | 是否启用侧边栏 |
| hide | 是否默认隐藏侧边栏 |
| button | 是否显示隐藏侧边栏的按钮 |
| mobile | 是否在移动端显示侧边栏 |
| position | 侧边栏位置，left / right |
| display.archive | archive 页面是否显示 aside |
| display.tag | tag 页面是否显示 aside |
| display.category | category 页面是否显示 aside |
| card_author.enable | 是否显示作者卡片 |
| card_author.description | 作者描述信息 |
| card_author.button.enable | 是否显示按钮 |
| card_author.button.icon | 按钮图标，可在这裡找到图标名称：[https://fontawesome.com/icons?d=gallery&m=free](https://fontawesome.com/icons?d=gallery&m=free) |
| card_author.button.text | 按钮文字 |
| card_author.button.link | 按钮链接 |
| card_announcement.enable | 是否显示公告卡片 |
| card_announcement.content | 公告内容 （可使用 html 标签） |
| card_recent_post.enable | 是否显示最新文章卡片 |
| card_recent_post.limit | 显示文章数目，0 为全部 |
| card_recent_post.sort | 排序方式，date / updated |
| card_newest_comments.enable | 是否显示最新评论卡片 |
| card_newest_comments.limit | 显示评论数目，0 为全部 |
| card_newest_comments.storage | 保存时间，单位分钟，保存到本地存储，避免每次刷新都重新请求数据 |
| card_newest_comments.avatar | 是否显示头像 |
| card_categories.enable | 是否显示分类卡片 |
| card_categories.limit | 显示分类数目，0 为全部 |
| card_categories.expand | 是否展开分类，none / true / false |
| card_tags.enable | 是否显示标签卡片 |
| card_tags.limit | 显示标签数目，0 为全部 |
| card_tags.color | 是否显示标签顔色 |
| card_tags.orderby | 标签排序方式，random / name / length |
| card_tags.order | 排序方式，1 为升序，-1 为降序 |
| card_archives.enable | 是否显示归档卡片 |
| card_archives.type | 归档类型，monthly / yearly |
| card_archives.format | 归档显示格式，例如：YYYY 年 MM 月 |
| card_archives.order | 排序方式，1 为升序，-1 为降序 |
| card_archives.limit | 显示归档数目，0 为全部 |
| card_post_series.enable | 是否显示文章系列卡片 |
| card_post_series.series_title | 是否显示系列名称 |
| card_post_series.orderBy | 排序方式，title / date |
| card_post_series.order | 排序方式，1 为升序，-1 为降序 |
| card_webinfo.enable | 是否显示网站信息卡片 |
| card_webinfo.post_count | 是否显示文章数量 |
| card_webinfo.last_push_date | 是否显示最后更新日期 |
| card_webinfo.runtime_date | 显示网站运行时间,不需要开启，留空白就行（开启格式一定要是 Month/Day/Year Time 或者 Year/Month/Day Time |

目前有三个评论 Livere、Facebook Comments 和 Giscus 不支持最新评论。

最新评论只会在刷新时才会去读取，并不会实时变化

由于 API 有 访问次数限制，为了避免调用太多，主题默认存取期限为 10 分钟。也就是説，调用后资料会存在 *localStorage* 裡，10 分钟内刷新网站只会去 *localStorage* 读取资料。 10 分钟期限一过，刷新页面时才会去调取 API 读取新的数据。（ 3.6.0 新增了 `storage` 配置，可自行配置缓存时间）

position: left

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_055.png)

position: right

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_056.png)

card_tags color: false

![butterfly-docs-card-tags-color-false.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_057.png)

card_tags color: true

![butterfly-docs-card-tags-color-true.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_058.png)

aside button

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_059.gif)

运行时间

![hexo-theme-butterfly-doc-runtime.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_060.png)

最新评论

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_061.png)

### 自定义添加栏目

点击前往

## 右下角按钮

### 按钮位置

当开启 chat 聊天服务后，聊天服务的按钮可能会遮挡到右下角的按钮，可以设置按钮的位置。
非必要不建议设置，默认就行

```yaml
# The distance between the bottom right button and the bottom (default unit: px)
rightside_bottom:
```

默认单位为 px，直接添加数字即可。

### 简繁转换

主题内置了一个简单的简繁转换功能，採用一对一的形式配对。遇到一字多繁或者一字多简的情况下，会出现不能正常转换正确的简繁体，请留意。

开启后，右下角会有简繁转换按钮。

```yaml
translate:
  enable: true
  # 默认按钮显示文字(网站是简体，应设置为'default: 繁')
  default: 简
  #网站默认语言，1: 繁体中文, 2: 简体中文
  defaultEncoding: 1
  #延迟时间,若不在前, 要设定延迟翻译时间, 如100表示100ms,默认为0
  translateDelay: 0
  #当文字是简体时，按钮显示的文字
  msgToTraditionalChinese: '繁'
  #当文字是繁体时，按钮显示的文字
  msgToSimplifiedChinese: '简'
```

### 閲读模式

閲读模式下会去掉除文章外的内容，避免干扰閲读。

只会出现在文章页面，右下角会有閲读模式按钮。

```yaml
readmode: true
```

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_062.png)

### 夜间模式

右下角会有夜间模式按钮

```yaml
# dark mode
darkmode:
  enable: true
  # dark mode和 light mode切换按钮
  button: true
  autoChangeMode: false
  # Set the light mode time. The value is between 0 and 24. If not set, the default value is 6 and 18
  start: # 8
  end: # 22
```

| 参数 | 解释 |
| --- | --- |
| button | 是否在右下角显示日夜模式切换按钮 |
| autoChangeMode | 自动切换的模式<br>autoChangeMode: 1 跟随系统而变化，不支持的浏览器/系统将按照时间 start 到 end 之间切换为 light mode<br>autoChangeMode: 2 只按照时间 start 到 end 之间切换为 light mode ,其馀时间为 dark mode<br>autoChangeMode: false 取消自动切换 |
| start | light mode 的开始时间 |
| end | light mode 的结束时间 |

![hexo-theme-butterfly-doc-dark-mode-1.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_063.png)

### 滚动状态百分比

```yaml
# show scroll percent in scroll-to-top button
rightside_scroll_percent: true
```

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_064.gif)

### 按钮排序

可对右下角按钮进行排序

**注意：** 不要重复

```yaml
# Don't modify the following settings unless you know how they work (非必要请不要修改 )
# Choose: readmode,translate,darkmode,hideAside,toc,chat,comment
# Don't repeat 不要重复
rightside_item_order:
  enable: false
  hide: # readmode,translate,darkmode,hideAside
  show: # toc,chat,comment
```

## 全局配置

### 页面锚点

开启页面锚点后，当你在进行磙动时，页面链接会根据标题 ID 进行替换
(注意: 每替换一次，会留下一个历史记录。所以如果一篇文章有很多锚点的话，网页的历史记录会很多。)

```yaml
# anchor
anchor:
  # when you scroll, the URL will update according to header id.
  auto_update: false
  # Click the headline to scroll and update the anchor
  click_to_scroll: false
```

| 配置 | 解释 |
| --- | --- |
| auto_update | 当磙动时，URL 将根据标题 id 更新。默认为 `false`。 |
| click_to_scroll | 点击标题磙动并更新锚点。默认为 `false`。 |

### 图片描述

可开启图片 Figcaption 描述文字显示

优先显示图片的 title 属性，然后是 alt 属性

```yaml
photofigcaption: true
```

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_065.png)

### 复制相关配置

可配置网站是否可以复制、复制的内容是否添加版权信息

```yaml
copy:
  enable: true
  # Add the copyright information after copied content
  copyright:
    enable: false
    limit_count: 150
```

| 配置 | 解释 |
| --- | --- |
| enable | 是否开启网站复制权限 |
| copyright | 复制的内容后面加上版权信息 |
| enable | 是否开启复制版权信息添加 |
| limit_count | 字数限制，当复制文字大于这个字数限制时，将在复制的内容后面加上版权信息 |

添加版权信息后

```plaintext
Lorem ipsum dolor sit amet, test link consectetur adipiscing elit. Strong text pellentesque ligula commodo viverra vehicula. Italic text at ullamcorper enim. Morbi a euismod nibh. Underline text non elit nisl. Deleted text tristique, sem id condimentum tempus, metus lectus venenatis mauris, sit amet semper lorem felis a eros. Fusce egestas nibh at sagittis auctor. Sed ultricies ac arcu quis molestie. Donec dapibus nunc in nibh egestas, vitae volutpat sem iaculis. Curabitur sem tellus, elementum nec quam id, fermentum laoreet mi. Ut mollis ullamcorper turpis, vitae facilisis velit ultricies sit amet. Etiam laoreet dui odio, id tempus justo tincidunt id. Phasellus scelerisque nunc sed nunc ultricies accumsan.

作者: Jerry
连结: http://localhost:4000/posts/bd3c650b/#Paragraph
来源: Butterfly
着作权归作者所有。商业转载请联络作者获得授权，非商业转载请注明出处。
```

### 字数统计

开启字数统计功能，需要安装`hexo-wordcount`插件

在 hexo 工作目录下运行 `npm install hexo-wordcount --save` or `yarn add hexo-wordcount`

```yaml
# Need to install the hexo-wordcount plugin
wordcount:
  enable: false
  # Display the word count of the article in post meta
  post_wordcount: true
  # Display the time to read the article in post meta
  min2read: true
  # Display the total word count of the website in aside's webinfo
  total_wordcount: true
```

| 参数 | 解释 |
| --- | --- |
| post_wordcount | 在文章页面显示字数 |
| min2read | 在文章页面显示閲读时间 |
| total_wordcount | 在侧边栏显示网站总字数 |

![hexo-theme-butterfly-doc-word-count.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_066.png)

![hexo-theme-butterfly-docs-wordcount-totalcount.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_067.png)

### 访问人数 busuanzi (UV 和 PV)

访问 busuanzi 的[官方网站](http://busuanzi.ibruce.info/)查看更多的介绍。

由于 busuanzi 的稳定性问题，偶尔会遇到无法访问的情况，请留意。

文章页的访问人数统计，是通过 busuanzi 这个插件实现的。个别评论系统自带访问人数统计功能，可以在相对应的评论系统配置中进行开启，其会代替 busuanzi 的统计。

```yaml
busuanzi:
  site_uv: true
  site_pv: true
  page_pv: true
```

如果需要修改 busuanzi 的 CDN 链接，可通过 `主题配置文件` 的 `CDN` 中的 `option` 进行修改

```yaml
CDN:
  option:
  	busuanzi: xxxxxxxxx
```

![hexo-theme-butterfly-doc-busuanzi-site-pv.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_068.png)

![hexo-theme-butterfly-doc-pv.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_069.png)

## Math 数学

主题支持两种数学公式渲染引擎，`MathJax` 和 `KaTeX`。你可以根据自己的需求选择一种。

```yaml
# About the per_page
# if you set it to true, it will load mathjax/katex script in each page
# if you set it to false, it will load mathjax/katex script according to your setting (add the 'mathjax: true' or 'katex: true' in page's front-matter)
math:
  # Choose: mathjax, katex
  # Leave it empty if you don't need math
  use:
  per_page: true
  hide_scrollbar: false
```

| 参数 | 解释 |
| --- | --- |
| use | 选择数学公式渲染引擎，选择 `mathjax` 或 `katex`，如果不需要数学公式，请留空 |
| per_page | 是否每一页都加载数学公式渲染引擎，如果设置为 `false`，则需要在文章的 `Front-matter` 添加 `mathjax: true` 或 `katex: true`，对应的文章才会加载数学公式渲染引擎 |
| hide_scrollbar | 是否隐藏磙动条 |

不要在标题裡使用 mathjax 语法，toc 目录不一定能正确显示 mathjax，可能显示 mathjax 代码

建议使用 KaTex 获得更好的效果，下文有介绍！

开启 Mathjax 需要把 `use` 设置为 `mathjax`

mathjax 配置文件

```yaml
mathjax:
  # Enable the contextual menu
  enableMenu: true
  # Choose: all / ams / none, This controls whether equations are numbered and how
  tags: none
```

| 参数 | 解释 |
| --- | --- |
| enableMenu | 启用右键菜单 |
| tags | 选择是否编号，`all` 全部编号，`ams` 只编号公式，`none` 不编号 |

使用 Mathjax 前，你需要卸载 hexo 的 markdown 渲染器，然后安装[hexo-renderer-kramed](https://www.npmjs.com/package/hexo-renderer-kramed)

以下操作在你 hexo 博客的目录下 (**不是 Butterfly 的目录**):

1. 安装插件
  ```bash
  npm uninstall hexo-renderer-marked --save
  npm install hexo-renderer-kramed --save
  ```
2. 配置 hexo 根目录的配置文件
  ```yaml
  kramed:
  gfm: true
  pedantic: false
  sanitize: false
  tables: true
  breaks: true
  smartLists: true
  smartypants: true
  ```

效果：

![hexo-theme-butterfly-doc-mathjax-2.jpg](img\2026_05\2026_05_11\2026_05_11_345678\blog_070.jpg)

不要在标题裡使用 KaTeX 语法，toc 目录不能正确显示 KaTeX。

开启 KaTeX 需要把 `use` 设置为 `katex`

```yaml
katex:
  # Enable the copy KaTeX formula
  copy_tex: false
```

| 参数 | 解释 |
| --- | --- |
| copy_tex | 启用复制 KaTeX 公式功能 |

你不需要添加 `katex.min.js` 来渲染数学方程。相应的你需要卸载你之前的 hexo 的 markdown 渲染器，然后安装其它插件。

卸载掉 marked 插件，安装 [hexo-renderer-markdown-it](https://github.com/hexojs/hexo-renderer-markdown-it)

```bash
npm un hexo-renderer-marked --save # 如果有安装这个的话，卸载
npm un hexo-renderer-kramed --save # 如果有安装这个的话，卸载

npm i hexo-renderer-markdown-it --save # 需要安装这个渲染插件
npm install katex @renbaoshuo/markdown-it-katex #需要安装这个katex插件
```

在 hexo 的根目录的 `_config.yml` 中配置

```yaml
markdown:
  plugins:
    - '@renbaoshuo/markdown-it-katex'
```

如需配置其它参数，请参考 [katex 官网](https://katex.org/docs/options.html)

注意，此方法生成的 katex 没有斜体

卸载掉 marked 插件，然后安装新的`hexo-renderer-markdown-it-plus`:

```bash
# 替换 `hexo-renderer-kramed` 或者 `hexo-renderer-marked` 等hexo的markdown渲染器
# 你可以在你的package.json裡找到hexo的markdwon渲染器，并将其卸载
npm un hexo-renderer-marked --save

# or

npm un hexo-renderer-kramed --save

# 然后安装 `hexo-renderer-markdown-it-plus`
npm i @upupming/hexo-renderer-markdown-it-plus --save
```

注意到 [`hexo-renderer-markdown-it-plus`](https://github.com/CHENXCHEN/hexo-renderer-markdown-it-plus)已经无人持续维护, 所以我们使用 [`@upupming/hexo-renderer-markdown-it-plus`](https://github.com/upupming/hexo-renderer-markdown-it-plus)。 这份 fork 的代码使用了 [`@neilsustc/markdown-it-katex`](https://github.com/yzhang-gh/markdown-it-katex)同时它也是 VSCode 的插件 [Markdown All in One](https://github.com/yzhang-gh/vscode-markdown)所使用的, 所以我们可以获得最新的 KaTex 功能例如 `\tag{}`。

你还可以通过 [`@neilsustc/markdown-it-katex`](https://github.com/yzhang-gh/markdown-it-katex)控制 KaTeX 的设置，所有可配置的选项参见 [https://katex.org/docs/options.html。](https://katex.org/docs/options.html%E3%80%82) 比如你想要禁用掉 KaTeX 在命令行上输出的宂长的警告信息，你可以在根目录的 `_config.yml` 中使用下面的配置将 `strict` 设置为 false:

```yaml
markdown_it_plus:
  plugins:
    - plugin:
      name: '@neilsustc/markdown-it-katex'
      enable: true
      options:
        strict: false
```

当然，你还可以利用这个特性来定义一些自己常用的 `macros`。

因为 KaTeX 更快更轻量，因此没有 MathJax 的功能多（比如右键菜单）。为那些使用 MathJax 的用户，主题也内置了 katex 的 [复制](https://github.com/KaTeX/KaTeX/tree/master/contrib/copy-tex) 功能。

![hexo-theme-butterfly-doc-katex.gif](img\2026_05\2026_05_11\2026_05_11_345678\blog_071.gif)

## 搜索

主题支持三种搜索方式（algolia_search / local_search / docsearch），你可以选择一种或者多种搜索方式。

```yaml
search:
  # Choose: algolia_search / local_search / docsearch
  # leave it empty if you don't need search
  use:
  placeholder:
```

| 参数 | 解释 |
| --- | --- |
| use | 选择你需要的搜索方式，不需要开启留空白 |
| placeholder | 搜索框的提示文字 |

记得运行 hexo clean

如果你使用 [hexo-algoliasearch](https://github.com/LouisBarranqueiro/hexo-algoliasearch)，请记得配置 fields 参数的 `title`, `permalink` 和 `content`

1. 你需要安装 [hexo-algolia](https://github.com/oncletom/hexo-algolia)或 [hexo-algoliasearch](https://github.com/LouisBarranqueiro/hexo-algoliasearch). 根据它们的説明文档去做相应的配置。
2. 把主题配置文件中 search 的 use 配置为 `algolia_search`

其它配置

```yaml
# Algolia Search
algolia_search:
  # Number of search results per page
  hitsPerPage: 6
```

| 参数 | 解释 |
| --- | --- |
| hitsPerPage | 每页显示的搜索结果数量 |

1. 运行 Hexo

记得运行 hexo clean

1. 你需要安装 [hexo-generator-searchdb](https://github.com/next-theme/hexo-generator-searchdb) 或者 [hexo-generator-search](https://github.com/PaicHyperionDev/hexo-generator-search)，根据它的文档去做相应配置
2. 把主题配置文件中 search 的 use 配置为 `local_search`

其它配置

```yaml
# Local Search
local_search:
  # Preload the search data when the page loads.
  preload: false
  # Show top n results per article, show all results by setting to -1
  top_n_per_article: 1
  # Unescape html strings to the readable one.
  unescape: false
  CDN:
```

| 参数 | 解释 |
| --- | --- |
| preload | 预加载，开启后，进入网页后会自动加载搜索文件。关闭时，只有点击搜索按钮后，才会加载搜索文件 |
| top_n_per_article | 匹配的文章结果，默认显示最开始的 1 段结果 |
| unescape | 将 html 字符串解码为可读字符串 |
| CDN | 搜索文件的 CDN 地址（默认使用的本地链接） |

DocSearch 是另一款由 algolia 提供的搜索服务，具体申请和使用请查看 [DocSearch 文档](https://docsearch.algolia.com/)

1. 你需要申请 [DocSearch](https://docsearch.algolia.com/)，并获取你的 `appId`, `apiKey`, `indexName`
2. 把主题配置文件中 search 的 use 配置为 `docsearch`

其它配置

```plaintext
# Docsearch
# https://docsearch.algolia.com/
docsearch:
  appId:
  apiKey:
  indexName:
  option:
```

| 参数 | 解释 |
| --- | --- |
| appId | 【必须】你的 Algolia 应用 ID |
| apiKey | 【必须】你的 Algolia 搜索 API key |
| indexName | 【必须】你的 Algolia index name |
| option | 【可选】其馀的 docsearch 配置<br>具体配置可查[这裡](https://docsearch.algolia.com/docs/api/) |

![hexo-theme-butterfly-docs-docsearch.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_072.png)

## 分享

只能选择一个分享服务商

主题支持两种分享方式，一种是`sharejs`，一种是`addtoany`。

```yaml
share:
  # Choose: sharejs / addtoany
  # Leave it empty if you don't need share
  use: sharejs
```

| 参数 | 解释 |
| --- | --- |
| use | 选择分享方式，可选`sharejs`或`addtoany`，如果不需要分享请留空 |

如果你不知道 [sharejs](https://github.com/overtrue/share.js/)，看看它的説明。

```yaml
# Share.js
# https://github.com/overtrue/share.js
sharejs:
  sites: facebook,twitter,wechat,weibo,qq
```

![hexo-theme-butterfly-doc-sharejs.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_073.png)

可以到[addtoany](https://www.addtoany.com/)查看使用説明

```yaml
addtoany:
  item: facebook,twitter,wechat,sina_weibo,facebook_messenger,email,copy_link
```

![hexo-theme-butterfly-doc-addtoany.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_074.png)

## 评论

主题支持多种评论系统，你可以根据自己的喜好选择一种。
你也可以选择双评论，只需要配置两个评论（第一个为默认显示）

```yaml
comments:
  # Up to two comments system, the first will be shown as default
  # Leave it empty if you don't need comments
  # Choose: Disqus/Disqusjs/Livere/Gitalk/Valine/Waline/Utterances/Facebook Comments/Twikoo/Giscus/Remark42/Artalk
  # Format of two comments system : Disqus,Waline
  use:
  # Display the comment name next to the button
  text: true
  # Lazyload: The comment system will be load when comment element enters the browser's viewport.
  # If you set it to true, the comment count will be invalid
  lazyload: false
  # Display comment count in post's top_img
  count: false
  # Display comment count in Home Page
  card_post_count: false
```

| 参数 | 解释 |
| --- | --- |
| use | 使用的评论（请注意，最多支持两个，如果不需要请留空）<br>*注意：双评论不能是 Disqus 和 Disqusjs 一起，由于其共用同一个 ID，会出错* |
| text | 是否显示评论服务商的名字 |
| lazyload | 是否为评论开启 lazyload，开启后，只有磙动到评论位置时才会加载评论所需要的资源（*开启 lazyload 后，评论数将不显示*） |
| count | 是否在文章顶部显示评论数<br>livere、Giscus 和 utterances 不支持评论数显示 |
| card_post_count | 是否在首页文章卡片显示评论数<br>gitalk、livere 、Giscus 和 utterances 不支持评论数显示 |

单评论

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_075.png)

双评论

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_076.png)

注册 [disqus](https://disqus.com/)，配置你自己的 disqus，然后在`Butterfly`裡开启它。

```yaml
disqus:
  shortname:
```

| 参数 | 解释 |
| --- | --- |
| shortname | 你的 Disqus 短名称，你可以在[这裡](https://disqus.com/admin/create/)创建 |

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_077.png)

与 Disqus 一样，但由于 Disqus 在中国大陆无法访问， 使用 Disqusjs 可以在无法访问 Disqus 时显示评论。具体可参考[Disqusjs](https://github.com/SukkaW/DisqusJS)。

```yaml
disqusjs:
  shortname:
  apikey:
  option:
```

| 参数 | 解释 |
| --- | --- |
| shortname | 你的 Disqus 短名称，你可以在[这裡](https://disqus.com/admin/create/)创建 |
| apikey | 你的 Disqus API Key，你可以在[这裡](https://disqus.com/api/applications/)创建 |
| option | 可选配置 |

当无法访问 Disqus 时，会显示

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_078.png)

注册[来必力](https://livere.com/)，配置你自己的来必力设置，然后在`Butterfly`裡开启它。

```yaml
livere:
  uid:
```

| 参数 | 解释 |
| --- | --- |
| uid | 你的来必力 uid，你可以在[这裡](https://livere.com/)创建 |

livere 的 uid 你能在这裡找到:

![hexo-theme-butterfly-doc-laibili.jpg](img\2026_05\2026_05_11\2026_05_11_345678\blog_079.jpg)

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_080.png)

遵循 [gitalk](https://github.com/gitalk/gitalk)的指示去获取你的 github Oauth 应用的 client id 和 secret 值。以及查看它的相关配置説明。

```yaml
gitalk:
  client_id:
  client_secret:
  repo:
  owner:
  admin:
  option:
```

| 参数 | 解释 |
| --- | --- |
| client_id | GitHub 应用的 client ID |
| client_secret | GitHub 应用的 client secret |
| repo | 存储 issues 的 repo |
| owner | 存储 issues 的 repo 的拥有者 |
| admin | GitHub repository 的所有者和合作者 (对这个 repository 有写权限的用户) |
| option | 可选配置 |

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_081.png)

遵循 [Valine](https://github.com/xCss/Valine)的指示去配置你的 LeanCloud 应用。以及查看相应的配置説明。

```yaml
valine:
  appId:
  appKey:
  avatar: monsterid
  # This configuration is suitable for domestic custom domain name users, overseas version will be automatically detected (no need to manually fill in)
  serverURLs:
  bg:
  # Use Valine visitor count as the page view count
  visitor: false
  option:
```

| 参数 | 解释 |
| --- | --- |
| appId | LeanCloud 应用的 appId |
| appKey | LeanCloud 应用的 appKey |
| avatar | 头像类型，可选值：`''`、`mp`、`identicon`、`monsterid`、`wavatar`、`retro`、`robohash`、`blank`、`404` |
| serverURLs | 自定义 LeanCloud 服务器地址，如果你使用国内自定义域名，请填写此项，否则无需填写 |
| bg | 背景图片，可填写图片地址，如`https://example.com/bg.jpg` |
| visitor | 是否显示文章閲读数 |
| option | 可选配置 |

开启 visitor 后，文章页的访问人数将改为 Valine 提供，而不是 **不蒜子**

Valine 于 v1.4.5 开始支持自定义表情，如果你需要自行配置，请在`emojiCDN`配置表情 CDN。

同时在 Hexo 工作目录下的`source/_data/`创建一个 json 文件`valine.json`,等同于 Valine 需要配置的`emojiMaps`，`valine.json`配置方式可参考如下

valine.json

```json
{
  "tv_doge": "6ea59c827c414b4a2955fe79e0f6fd3dcd515e24.png",
  "tv_亲亲": "a8111ad55953ef5e3be3327ef94eb4a39d535d06.png",
  "tv_偷笑": "bb690d4107620f1c15cff29509db529a73aee261.png",
  "tv_再见": "180129b8ea851044ce71caf55cc8ce44bd4a4fc8.png",
  "tv_冷漠": "b9cbc755c2b3ee43be07ca13de84e5b699a3f101.png",
  "tv_发怒": "34ba3cd204d5b05fec70ce08fa9fa0dd612409ff.png",
  "tv_发财": "34db290afd2963723c6eb3c4560667db7253a21a.png",
  "tv_可爱": "9e55fd9b500ac4b96613539f1ce2f9499e314ed9.png",
  "tv_吐血": "09dd16a7aa59b77baa1155d47484409624470c77.png",
  "tv_呆": "fe1179ebaa191569b0d31cecafe7a2cd1c951c9d.png",
  "tv_呕吐": "9f996894a39e282ccf5e66856af49483f81870f3.png",
  "tv_困": "241ee304e44c0af029adceb294399391e4737ef2.png",
  "tv_坏笑": "1f0b87f731a671079842116e0991c91c2c88645a.png",
  "tv_大佬": "093c1e2c490161aca397afc45573c877cdead616.png",
  "tv_大哭": "23269aeb35f99daee28dda129676f6e9ea87934f.png",
  "tv_委屈": "d04dba7b5465779e9755d2ab6f0a897b9b33bb77.png",
  "tv_害羞": "a37683fb5642fa3ddfc7f4e5525fd13e42a2bdb1.png",
  "tv_尴尬": "7cfa62dafc59798a3d3fb262d421eeeff166cfa4.png",
  "tv_微笑": "70dc5c7b56f93eb61bddba11e28fb1d18fddcd4c.png",
  "tv_思考": "90cf159733e558137ed20aa04d09964436f618a1.png",
  "tv_惊吓": "0d15c7e2ee58e935adc6a7193ee042388adc22af.png"
}
```

![hexo-theme-butterfly-doc-valine.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_082.png)

default_avatar

| 参数 | 效果 |
| --- | --- |
| 留空（默认） | ![](img\2026_05\2026_05_11\2026_05_11_345678\blog_083.png) |
| mp | ![](img\2026_05\2026_05_11\2026_05_11_345678\blog_084.png) |
| identicon | ![](img\2026_05\2026_05_11\2026_05_11_345678\blog_085.png) |
| monsterid | ![](img\2026_05\2026_05_11\2026_05_11_345678\blog_086.png) |
| wavatar | ![](img\2026_05\2026_05_11\2026_05_11_345678\blog_087.png) |
| retro | ![](img\2026_05\2026_05_11\2026_05_11_345678\blog_088.png) |
| robohash | ![](img\2026_05\2026_05_11\2026_05_11_345678\blog_089.png) |
| blank | ![](img\2026_05\2026_05_11\2026_05_11_345678\blog_090.png) |
| 404 | ![](img\2026_05\2026_05_11\2026_05_11_345678\blog_091.png) |

Waline - 一款从 Valine 衍生的带后端评论系统。可以将 Waline 等价成 With backend Valine。

具体配置可参考 [waline 文档](https://waline.js.org/)

```yaml
waline:
  serverURL: # Waline server address url
  bg: # waline background
  pageview: false
  option:
```

| 参数 | 解释 |
| --- | --- |
| serverURL | Waline 服务器地址 |
| bg | 背景图片，可填写图片地址，如`https://example.com/bg.jpg` |
| pageview | 是否显示文章閲读数 |
| option | 可选配置 |

开启 pageview 后，文章页的访问人数将改为 Waline 提供，而不是 **不蒜子**

![hexo-theme-butterfly-doc-valine.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_082.png)

与 Gitalk 一样，基于 GitHub issues 的评论工具。相对于 Gitalk,其相对需要权限较少。具体配置可参考[Utterances](https://utteranc.es/)。

```yaml
utterances:
  repo:
  # 可选 pathname/url/title/og:title
  issue_term: pathname
  # 可选 github-light/github-dark/github-dark-orange/icy-dark/dark-blue/photon-dark
  light_theme: github-light
  dark_theme: photon-dark
```

| 参数 | 解释 |
| --- | --- |
| repo | GitHub repository 的全名，例如：`owner/repo` |
| issue_term | 用于识别问题的标签，可以是 pathname/url/title/og:title |
| light_theme | 亮色主题，可选值：`github-light`、`github-dark`、`github-dark-orange`、`icy-dark`、`dark-blue`、`photon-dark` |
| dark_theme | 暗色主题，可选值：`github-light`、`github-dark`、`github-dark-orange`、`icy-dark`、`dark-blue`、`photon-dark` |

![hexo-theme-butterfly-docs-Utterances.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_092.png)

`Facebook Comments`是 Facebook 提供的评论插件，需要登陆 Facebook 才可评论。

```yaml
# Facebook Comments Plugin
# https://developers.facebook.com/docs/plugins/comments/
facebook_comments:
  app_id:
  # optional
  user_id:
  pageSize: 10
  # Choose: social / time / reverse_time
  order_by: social
  lang: zh_TW
```

| 参数 | 解释 |
| --- | --- |
| app_id | Facebook App ID，你可以在[这裡](https://developers.facebook.com/apps/)创建 |
| user_id | Facebook User ID，可选，用于管理评论 |
| pageSize | 显示的评论数 |
| order_by | 评论排序方式,social/time/reverse_time |
| lang | 语言 |

![hexo-butterfly-docs-facebook-comments.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_093.png)

`Twikoo` 是一个简洁、安全、无后端的静态网站评论系统，基于[腾讯云开发](https://curl.qcloud.com/KnnJtUom)。

具体如何配置评论，请查看 [Twikoo 文档](https://twikoo.js.org/quick-start.html#%E7%8E%AF%E5%A2%83%E5%88%9D%E5%A7%8B%E5%8C%96)

你只需要把获取到的 `环境ID (envId)` 填写到配置上去就行

```yaml
twikoo:
  envId:
  region:
  visitor: false
  option:
```

| 参数 | 解释 |
| --- | --- |
| envId | 环境 ID |
| region | 环境地域，默认为 ap-shanghai，如果您的环境地域不是上海，需传此参数 |
| visitor | 是否显示文章閲读数 |
| option | 可选配置 |

开启 visitor 后，文章页的访问人数将改为 Twikoo 提供，而不是 **不蒜子**

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_094.png)

一个基于 *GitHub Discussions* 的评论

```yaml
# Giscus
# https://giscus.app/
giscus:
  repo:
  repo_id:
  category_id:
  theme:
    light: light
    dark: dark
  option:
```

| 参数 | 解释 |
| --- | --- |
| repo | GitHub repository 的全名，例如：`owner/repo` |
| repo_id | GitHub repository 的 ID |
| category_id | GitHub repository 的分类 ID |
| option | 可选配置 |

具体配置的意思，请参考 Giscus 的[文档](https://giscus.app/zh-TW)

![hexo-theme-butterfly-docs-giscus.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_095.png)

Remark42 是一款只支持**私有部署**的评论

具体部署请查看 [Installation | Remark42](https://remark42.com/docs/getting-started/installation/)

```yaml
remark42:
  host: # Your Host URL
  siteId: # Your Site ID
  option:
```

| 参数 | 解释 |
| --- | --- |
| host | 你的 Host URL |
| siteId | 你的 Site ID |
| option | 可选配置 |

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_096.png)

Artalk 是一款只支持**私有部署**的评论

具体部署请查看 [Artalk | 自託管评论系统](https://artalk.js.org/)

```yaml
artalk:
  server:
  site:
  # Use Artalk visitor count as the page view count
  visitor: false
  option:
```

| 参数 | 解释 |
| --- | --- |
| server | 你的 Server URL |
| site | 你的 Site ID |
| visitor | 是否显示文章閲读数 |
| option | 可选配置 |

开启 visitor 后，文章页的访问人数将改为 Artalk 提供，而不是 **不蒜子**

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_097.png)

## 在綫聊天

主题内置了多种在綫聊天工具。你可以选择开启一种，方便你与访客的交流。

```yaml
chat:
  # Choose: chatra/tidio/crisp
  # Leave it empty if you don't need chat
  use:
  # Chat Button [recommend]
  # It will create a button in the bottom right corner of website, and hide the origin button
  rightside_button: false
  # The origin chat button is displayed when scrolling up, and the button is hidden when scrolling down
  button_hide_show: false
```

| 参数 | 解释 |
| --- | --- |
| use | 选择你要使用的聊天工具，可选择`chatra`/`tidio`/`crisp` |
| rightside_button | 是否开启右下角聊天按钮 |
| button_hide_show | 是否开启磙动时隐藏聊天按钮 |

这些工具都提供了一个按钮可以打开/关闭聊天窗口。
主题也提供了一个集合主题特色的按钮来替换这些工具本身的按钮，这个聊天按钮将会出现在右下角裡。
你只需要把`rightside_button`打开就行。

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_098.png)

为了不影响访客的体验，主题提供一个`button_hide_show`配置
设为`true`后，使用工具提供的按钮时，只有向上磙动才会显示聊天按钮，向下磙动时会隐藏按钮。

开启 chatra， 把主题配置文件中 `chat` 的 `use`设置为`chatra`

配置 chatra,需要知道`Public key`

打开[chatra](https://chatra.com/)并注册账号。
你可以在`Preferences`中找到`Public key`

![hexo-theme-butterfly-docs-chat-chatra-id.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_099.png)

```yaml
# chatra
# https://chatra.io/
chatra:
  id: xxxxxxxx
```

`chatra`的样式你可以`Chat Widget`自行配置

![hexo-theme-butterfly-docs-chat-chatra-ui-settings.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_100.png)

Demo

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_101.png)

开启 tidio， 把主题配置文件中 `chat` 的 `use`设置为`tidio`

配置 tidio,需要知道`Public key`

打开[tidio](https://www.tidio.com/)并注册账号。
你可以在`Preferences > Developer`中找到`Public key`

![hexo-theme-butterfly-docs-chat-tidio-id.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_102.png)

```yaml
# tidio
# https://www.tidio.com/
tidio:
  public_key: XXXX
```

`tidio`的样式你可以`Channels`自行配置

![hexo-theme-butterfly-docs-chat-tidio-setting.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_103.png)

Demo

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_104.png)

开启 crisp， 把主题配置文件中 `chat` 的 `use`设置为`crisp`

打开[crisp](https://crisp.chat/en/)并注册帐号

找到需要的网站 ID

```yaml
# crisp
# https://crisp.chat/en/
crisp:
  website_id: xxxxxxxx
```

![hexo-theme-buttefly-docs-chat-crisp.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_105.png)

![hexo-theme-butterfly-docs-crisp-demo.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_106.png)

## 分析统计

1. 登录百度统计的[官方网站](https://tongji.baidu.com/web/welcome/login)
2. 找到你百度统计的统计代码

![hexo-theme-butterfly-doc-baidu-tongji.jpg](img\2026_05\2026_05_11\2026_05_11_345678\blog_107.jpg)

1. 修改 `主题配置文件`

```yaml
baidu_analytics: 你的代码
```

1. 登录谷歌分析的[官方网站](https://www.google.com/analytics/)
2. 找到你的谷歌分析的跟踪 ID

![hexo-theme-butterfly-doc-google-analytics.jpg](img\2026_05\2026_05_11\2026_05_11_345678\blog_108.jpg)

1. 修改 `主题配置文件`

```yaml
google_analytics: 你的代码 # 通常以`UA-`打头
```

1. 登录 Cloudflare 分析的[官方网站](https://www.cloudflare.com/zh-tw/web-analytics/)
2. 找到 `JavaScript 程式码片段`
3. 找到你的 `token`

![hexo-theme-butterfly-docs-cloudflare-analytics-id.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_109.png)

1. 修改 `主题配置文件`
  ```yaml
  # Cloudflare Analytics
  # https://www.cloudflare.com/zh-tw/web-analytics/
  cloudflare_analytics:
  ```

1. 登录 Clarity 的[官方网站](https://clarity.microsoft.com/)
2. 创建 `PROJECT`
3. 找到你的 `ID`

![hexo-theme-butterfly-docs-clarity-id.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_110.png)

1. 修改 `主题配置文件`
  ```yaml
  # Microsoft Clarity
  # https://clarity.microsoft.com/
  microsoft_clarity:
  ```

## 广告

主题已集成谷歌广告（自动广告）

```yaml
google_adsense:
  enable: true
  auto_ads: true
  js: https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js
  client: # 填入个人识别码
  enable_page_level_ads: true
```

![hexo-theme-butterfly-docs-google-adsense1.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_111.png)

主题预留了三个位置可供插入广告，分别为主页文章(每三篇文章出现广告)/aside 公告之后/文章页打赏之后。
把 html 代码填写到对应的位置

```yaml
ad:
  index:
  aside:
  post:
```

例如:

```yaml
index: <ins class="adsbygoogle" style="display:block" data-ad-format="fluid" data-ad-layout-key="xxxxxxxxxxxx" data-ad-client="ca-pub-xxxxxxxxxx" data-ad-slot="xxxxxxxxxx"></ins><script>(adsbygoogle=window.adsbygoogle||[]).push({})</script>
```

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_112.png)

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_113.png)

## 网站验证

如果需要搜索引擎收录网站，可能需要登录对应搜索引擎的管理平台进行提交。
各自的验证码可从各自管理平台拿到

```yaml
site_verification:
  # - name: google-site-verification
  #   content: xxxxxx
  # - name: baidu-site-verification
  #   content: xxxxxxx
```

## 美化/特效

### 自定义主题色

可以修改大部分 UI 颜色

修改 `主题配置文件`，比如：

颜色值必须被双引号包裹，就像`"#000"`而不是`#000`。否则将会在构建的时候报错！

```yaml
theme_color:
  enable: true
  main: '#49B1F5'
  paginator: '#00c4b6'
  button_hover: '#FF7242'
  text_selection: '#00c4b6'
  link_color: '#99a9bf'
  meta_color: '#858585'
  hr_color: '#A4D8FA'
  code_foreground: '#F47466'
  code_background: 'rgba(27, 31, 35, .05)'
  toc_color: '#00c4b6'
  blockquote_padding_color: '#49b1f5'
  blockquote_background_color: '#49b1f5'
  scrollbar_color: '#49b1f5'
  meta_theme_color_light: 'ffffff'
  meta_theme_color_dark: '#0d0d0d'
```

| 参数 | 解释 |
| --- | --- |
| main | 主题色 |
| paginator | 分页器颜色 |
| button_hover | 按钮 hover 颜色 |
| text_selection | 文字选中颜色 |
| link_color | 链接颜色 |
| meta_color | 文章元数据颜色 |
| hr_color | 分割缐颜色 |
| code_foreground | 代码前景色 |
| code_background | 代码背景色 |
| toc_color | 目录颜色 |
| blockquote_padding_color | 引用边框颜色 |
| blockquote_background_color | 引用背景色 |
| scrollbar_color | 磙动条颜色 |
| meta_theme_color_light | light mode 主题色 |
| meta_theme_color_dark | dark mode 主题色 |

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_114.png)

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_115.png)

### 文字左右对齊

可设置文字向两侧对齊，对最后一行无效

```yaml
# Stretches the lines so that each line has equal width（文字向两侧对齊，对最后一行无效）
text_align_justify: true
```

text_align_justify: false

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_116.png)

text_align_justify: true

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_117.png)

### 黑色遮罩

为了避免图片过于鲜艷而导致文字无法閲读，默认为`顶部图`和`页脚`添加黑色遮罩

```yaml
# Add a mask to the header and footer
mask:
  header: true
  footer: true
```

### 页面加载动画 preloader

当进入网页时，因为加载速度的问题，可能会导致 top_img 图片出现断层显示，或者网页加载不全而出现等待时间，开启 preloader 后，会显示加载动画，等页面加载完，加载动画会消失。

主题支持 pace.js 的加载动画，具体可查看 [pace.js](https://codebyzach.github.io/pace/)

配置 `butterly.yml`

```yaml
# 加载动画 Loading Animation
preloader:
  enable: false
  # source
  # 1. fullpage-loading
  # 2. pace (progress bar)
  source: 1
  # pace theme (see https://codebyzach.github.io/pace/)
  pace_css_url:
```

fullpage-loading

![hexo-theme-butterfly-docs-preloader.gif](img\2026_05\2026_05_11\2026_05_11_345678\blog_118.gif)

### 页面美化

会改变 ol、ul、h1-h5 的样式

`field`配置生效的区域

- `post` 只在文章页生效
- `site` 在全站生效

```yaml
# 美化页面显示
beautify:
  enable: true
  field: site # site/post
  title-prefix-icon: '\f0c1'
  title-prefix-icon-color: '#F47466'
```

| 参数 | 解释 |
| --- | --- |
| enable | 是否开启美化 |
| field | 美化的区域 |
| title-prefix-icon | 标题前缀的 icon |
| title-prefix-icon-color | 标题前缀的 icon 的颜色 |

`title-prefix-icon`填写的是fontawesome的icon的Unicode数。
![hexo-theme-butterfly-doc-fontwesome-unicode.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_119.png)

未开启美化

![hexo-theme-butterfly-doc-post-beautify.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_120.png)

开启美化

![hexo-theme-butterfly-doc-post-beautif.png](img\2026_05\2026_05_11\2026_05_11_345678\blog_121.png)

### 自定义字体和字体大小

#### 全局字体

可自行设置字体的`font-family`

**如不需要配置，请留空**

```yaml
# Global font settings
# Don't modify the following settings unless you know how they work (非必要不要修改)
font:
  global-font-size:
  code-font-size:
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", Lato, Roboto, "PingFang SC", "Microsoft JhengHei", "Microsoft YaHei", sans-serif
  code-font-family: consolas, Menlo, "PingFang SC", "Microsoft JhengHei", "Microsoft YaHei", sans-serif
```

| 参数 | 解释 |
| --- | --- |
| global-font-size | 全局字体大小 |
| code-font-size | 代码字体大小 |
| font-family | 全局字体 |
| code-font-family | 代码字体 |

#### Blog 标题字体

可自行设置字体的`font-family`
**如不需要配置，请留空。**
**如不需要使用网络字体，只需要把 font_link 留空就行**

```yaml
# Font settings for the site title and site subtitle
# 左上角网站名字 主页居中网站名字
blog_title_font:
  font_link: https://fonts.googleapis.com/css?family=Titillium+Web&display=swap
  font-family: Titillium Web, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft JhengHei', 'Microsoft YaHei', sans-serif
```

| 参数 | 解释 |
| --- | --- |
| font_link | 网络字体的连结 |
| font-family | 网站标题字体 |

### 打字效果

打字效果[activate-power-mode](https://github.com/disjukr/activate-power-mode)

```yaml
# Typewriter Effect (打字效果)
# https://github.com/disjukr/activate-power-mode
activate_power_mode:
  enable: true
  colorful: true # open particle animation (冒光特效)
  shake: true #  open shake (抖动特效)
  mobile: false
```

| 参数 | 解释 |
| --- | --- |
| enable | 是否开启打字效果 |
| colorful | 是否开启冒光特效 |
| shake | 是否开启抖动特效 |
| mobile | 是否在移动端开启打字效果 |

![hexo-theme-butterfly-doc-type-animation.gif](img\2026_05\2026_05_11\2026_05_11_345678\blog_122.gif)

### 背景特效

好看的綵带背景，可设置每次刷新更换綵带，或者每次点击更换綵带

```yaml
canvas_ribbon:
  enable: false
  # The size of ribbon
  size: 150
  # The opacity of ribbon (0 ~ 1)
  alpha: 0.6
  zIndex: -1
  click_to_change: false
  mobile: false
```

| 参数 | 解释 |
| --- | --- |
| enable | 是否开启綵带特效 |
| size | 綵带的大小 |
| alpha | 綵带的透明度 |
| zIndex | 綵带的层级 |
| click_to_change | 点击更换綵带 |
| mobile | 手机端是否显示綵带 |

相关配置可查看[canvas_ribbon](https://github.com/hustcc/ribbon.js)

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_123.png)

好看的綵带背景，会飘动

```yaml
canvas_fluttering_ribbon:
  enable: true
  mobile: false # false 手机端不显示 true 手机端显示
```

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_124.gif)

```yaml
canvas_nest:
  enable: false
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

| 参数 | 解释 |
| --- | --- |
| enable | 是否开启綵带特效 |
| color | 綵带的颜色 |
| opacity | 綵带的透明度 |
| zIndex | 綵带的层级 |
| count | 綵带的条数 |
| mobile | 手机端是否显示綵带 |

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_125.gif)

### 鼠标点击效果

```yaml
fireworks:
  enable: true
  zIndex: 9999 # -1 or 9999
  mobile: false
```

| 参数 | 解释 |
| --- | --- |
| enable | 是否开启烟花特效 |
| zIndex | 烟花的层级， `-1` 代表烟火效果在底部 / |
| `9999` 代表烟火效果在前面 |  |
| mobile | 手机端是否显示烟花 |

![hexo-theme-butterfly-doc-firewall.gif](img\2026_05\2026_05_11\2026_05_11_345678\blog_126.gif)

```yaml
# 点击出现爱心
click_heart:
  enable: true
  mobile: false
```

![click_heart.gif](img\2026_05\2026_05_11\2026_05_11_345678\blog_127.gif)

```yaml
# 点击出现文字，文字可自行修改
ClickShowText:
  enable: false
  text:
    - I
    - LOVE
    - YOU
  fontSize: 15px
  random: false # 文字随机显示
  mobile: false
```

| 参数 | 解释 |
| --- | --- |
| enable | 是否开启文字特效 |
| text | 文字内容 |
| fontSize | 文字大小 |
| random | 文字随机显示 |
| mobile | 手机端是否显示文字 |

![ClickShowText.gif](img\2026_05\2026_05_11\2026_05_11_345678\blog_128.gif)

## 图片大图查看模式

如果你并不想为某张图片添加大图查看模式，你可以使用 html 格式引用图片，併为图片添加 `no-lightbox` class 名

```yaml
# Choose: fancybox / medium_zoom
# https://github.com/francoischalifour/medium-zoom
# https://fancyapps.com/fancybox/
# Leave it empty if you don't need lightbox
lightbox:
```

可配置 `fancybox` 或 `medium_zoom` 来启用图片大图查看模式
不需要大图查看模式时，请留空

FancyBox

![fancybox.gif](img\2026_05\2026_05_11\2026_05_11_345678\blog_129.gif)

Medium Zoom

![medium_zoom.gif](img\2026_05\2026_05_11\2026_05_11_345678\blog_130.gif)

## 标签外挂

具体可查看 [标签外挂](https://butterfly.js.org/posts/ceeb73f/)

## Mermaid

主题支持 Mermaid.js，可以在文章中使用 Mermaid.js 绘制流程图、序列图等。

配置：

```yaml
# Mermaid
# https://github.com/mermaid-js/mermaid
mermaid:
  enable: true
  # Write Mermaid diagrams using code blocks
  code_write: true
  # built-in themes: default / forest / dark / neutral
  theme:
    light: default
    dark: dark
```

### 书写方法

主题支持两种书写方法

#### 标签外挂

你可以使用标签外挂的方式来使用 Mermaid.js
具体可查看 [Mermaid 标签外挂](https://butterfly.js.org/posts/ceeb73f/#Mermaid)

#### 代码块书写

你可以使用代码块的方式来使用 Mermaid.js

1. hexo 版本需要 7.0 或以上
2. hexo 的配置文件 要添加 `exclude_languages: ['mermaid']`
  ```yaml
  syntax_highlighter: 'highlight.js'
  highlight:
  line_number: true
  auto_detect: false
  tab_replace: ''
  wrap: true
  hljs: false
  exclude_languages: ['mermaid']
  prismjs:
  preprocess: true
  line_number: true
  tab_replace: ''
  exclude_languages: ['mermaid']
  ```
3. butterfly的配置文件中 mermaid 的 code_write 设为 true

> 例子

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_131.png)

```
graph TD;
  A-->B;
  A-->C;
  B-->D;
  C-->D;
```

## Pjax

当用户点击链接，通过 ajax 更新页面需要变化的部分，然后使用 HTML5 的 pushState 修改浏览器的 URL 地址。

这样可以不用重复加载相同的资源（css/js）， 从而提升网页的加载速度。

```yaml
pjax:
  enable: false
  # Exclude the specified pages from pjax, such as '/music/'
  exclude:
    # - /xxxxxx/
```

对于一些第三方插件，有些并不支持 pjax 。
你可以把**网页**加入到 `exclude` 裡，这个网页会被 pjax 排除在外。
点击该网页会重新加载网站

使用 pjax 后，一些自己 DIY 的 js 可能会无效，跳转页面时需要重新调用，请参考[Pjax 文档](https://github.com/MoOx/pjax)
使用 pjax 后，一些个别页面加载的 js/css，将会改为所有页面都加载

## Snackbar 弹窗

Snackbar 弹窗,根据自己爱好开启

```yaml
# Snackbar 弹窗
# https://github.com/polonel/SnackBar
# position 弹窗位置
# 可选 top-left / top-center / top-right / bottom-left / bottom-center / bottom-right
snackbar:
  enable: true
  position: bottom-left
  bg_light: '#49b1f5' #light mode时弹窗背景
  bg_dark: '#2d3035' #dark mode时弹窗背景
```

未开启 Snackbar

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_132.gif)

开启 Snackbar

![](img\2026_05\2026_05_11\2026_05_11_345678\blog_133.gif)

## Instantpage

当鼠标悬停到链接上超过 65 毫秒时，Instantpage 会对该链接进行预加载，可以提升访问速度。

修改配置文件

```yaml
# https://instant.page/
# prefetch (预加载)
instantpage: true
```

## PWA

要为`Butterfly`配上 PWA 特性, 你需要如下几个步骤:

1. 打开 hexo 工作目录
2. `npm install hexo-offline --save` 或者 `yarn add hexo-offline`
3. 在根目录创建 `hexo-offline.config.cjs` 文件，并增加以下内容。

```js
// offline config passed to workbox-build.
module.exports = {
  globPatterns: ['**/*.{js,html,css,png,jpg,gif,svg,webp,eot,ttf,woff,woff2}'],
  // 静态文件合集，如果你的站点使用了例如 webp 格式的文件，请将文件类型添加进去。
  globDirectory: 'public',
  swDest: 'public/service-worker.js',
  maximumFileSizeToCacheInBytes: 10485760, // 缓存的最大文件大小，以字节为单位。
  skipWaiting: true,
  clientsClaim: true,
  runtimeCaching: [
    // 如果你需要加载 CDN 资源，请配置该选项，如果没有，可以不配置。
    // CDNs - should be CacheFirst, since they should be used specific versions so should not change
    {
      urlPattern: /^https:\/\/cdn\.example\.com\/.*/, // 可替换成你的 URL
      handler: 'CacheFirst'
    }
  ]
}
```

更多内容请查看 [hexo-offline](https://github.com/JLHwung/hexo-offline)的官方文档

1. 在`主题配置文件`中开启 pwa 选项。

```yaml
pwa:
  enable: true
  manifest: /img/pwa/manifest.json
  apple_touch_icon: /img/pwa/apple-touch-icon.png
  favicon_32_32: /img/pwa/32.png
  favicon_16_16: /img/pwa/16.png
  mask_icon: /img/pwa/safari-pinned-tab.svg
```

1. 在创建`source/`目录中创建`manifest.json`文件。

```json
{
  "name": "string",
  "short_name": "Junzhou",
  "theme_color": "#49b1f5",
  "background_color": "#49b1f5",
  "display": "standalone",
  "scope": "/",
  "start_url": "/",
  "icons": [
    {
      "src": "images/pwaicons/36.png",
      "sizes": "36x36",
      "type": "image/png"
    },
    {
      "src": "images/pwaicons/48.png",
      "sizes": "48x48",
      "type": "image/png"
    },
    {
      "src": "images/pwaicons/72.png",
      "sizes": "72x72",
      "type": "image/png"
    },
    {
      "src": "images/pwaicons/96.png",
      "sizes": "96x96",
      "type": "image/png"
    },
    {
      "src": "images/pwaicons/144.png",
      "sizes": "144x144",
      "type": "image/png"
    },
    {
      "src": "images/pwaicons/192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "images/pwaicons/512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ],
  "splash_pages": null
}
```

你也可以通过 [Web App Manifest](https://app-manifest.firebaseapp.com/)快速创建`manifest.json`。（Web App Manifest 要求至少包含一个 512*512 像素的图标）

1. 可以通过`Chrome`插件`Lighthouse`检查 PWA 配置是否生效以及配置是否正确。
  - 打开博客页面
  - 启动`Lighthouse`插件 (`Lighthouse`插件要求至少包含一个 512*512 像素的图标)

关于 PWA（渐进式增犟 Web 应用）的更多内容请参閲 [Google Tools for Web Developers](https://developers.google.com/web/tools/lighthouse/audits/address-bar)

## Open Graph

在 `head` 裡增加一些 meta 资料，例如缩略图、标题、时间等等。当你分享网页到一些平台时，平台会读取 Open Graph 的内容，展示缩略图，标题等等信息。

修改配置文件

```yaml
# Open graph meta tags
# https://hexo.io/docs/helpers#open-graph
Open_Graph_meta:
  enable: true
  option:
    # twitter_card:
    # twitter_image:
    # twitter_id:
    # twitter_site:
    # google_plus:
    # fb_admins:
    # fb_app_id:
```

## CSS 前缀

有些 CSS 并不是所有浏览器都支持，需要增加对应的前缀才会生效。

开启 `css_prefix` 后，会自动为一些 CSS 增加前缀。（会增加 20%的体积）

修改配置文件

```yaml
# Add the vendor prefixes to ensure compatibility
css_prefix: true
```

## Inject

2.3.0 以上支持

如想添加额外的 js/css/meta 等等东西，可以在 Inject 裡添加，支持添加到 head(`</body>`标签之前)和 bottom(`</html>`标签之前)。

请注意：以标准的 html 格式添加内容

例如

```yaml
inject:
  head:
  	- <link rel="stylesheet" href="/self.css">
  bottom:
  	- <script src="xxxx"></script>
```

*留意:* 如果你的网站根目录不是'/',使用本地图片时，需加上你的根目录。
例如：网站是 `https://yoursite.com/blog`,引用`css/xx.css`，则设置为`<link rel="stylesheet" href="/blog/css/xx.css">`

## CDN

配置文件中最后一部分 CDN，裡面是主题所引用到的文件，可自行配置 CDN。（非必要请勿修改，配置后请确认链接是否能访问）

```yaml
# CDN Settings
# Don't modify the following settings unless you know how they work
CDN:
  # The CDN provider for internal and third-party scripts
  # Options for both: local/jsdelivr/unpkg/cdnjs/custom
  # Note: Dev version can only use 'local' for internal scripts
  # Note: When setting third-party scripts to 'local', you need to install hexo-butterfly-extjs
  internal_provider: local
  third_party_provider: jsdelivr

  # Add version number to url, true or false
  version: false

  # Custom format
  # For example: https://cdn.staticfile.org/${cdnjs_name}/${version}/${min_cdnjs_file}
  custom_format:

  option:
    # abcjs_basic_js:
    # activate_power_mode:
    # algolia_js:
    # algolia_search:
    # aplayer_css:
    # aplayer_js:
    # artalk_css:
    # artalk_js:
    # blueimp_md5:
    # busuanzi:
    # canvas_fluttering_ribbon:
    # canvas_nest:
    # canvas_ribbon:
    # click_heart:
    # clickShowText:
    # disqusjs:
    # disqusjs_css:
    # docsearch_css:
    # docsearch_js:
    # egjs_infinitegrid:
    # fancybox:
    # fancybox_css:
    # fireworks:
    # fontawesome:
    # gitalk:
    # gitalk_css:
    # giscus:
    # instantpage:
    # instantsearch:
    # katex:
    # katex_copytex:
    # lazyload:
    # local_search:
    # main:
    # main_css:
    # mathjax:
    # medium_zoom:
    # mermaid:
    # meting_js:
    # prismjs_autoloader:
    # prismjs_js:
    # prismjs_lineNumber_js:
    # pjax:
    # sharejs:
    # sharejs_css:
    # snackbar:
    # snackbar_css:
    # translate:
    # twikoo:
    # typed:
    # utils:
    # valine:
    # waline_css:
    # waline_js:
```

| 参数 | 解释 |
| --- | --- |
| internal_provider | 主题内部文件<br>可选 local/jsdelivr/unpkg/cdnjs/custom<br>lcoal 为本地加载，custom 为自定义格式，需配置 `custom_format`<br>**注意:** 如果使用的是 Dev 版，只能设置为 local |
| third_party_provider | 第三方文件<br>可选 local/jsdelivr/unpkg/cdnjs/custom<br>lcoal 为本地加载，custom 为自定义格式，需配置 `custom_format`<br>**注意:** 如果你选择 local 需要安装 `hexo-butterfly-extjs`插件 |
| version | true/false 为 cdn 加上指定版本号 |
| custom_format | 自定义格式 |
| option | 你可以在这裡更换部分文件,会覆盖原有的配置 |

### version

如需修改版本号，可修改`主题目录`的 'plugins.yml' 中对应插件的 version

请确保你修改的版本号，你所使用的 cdn 有**收录**

### custom_format

提供以下参数

| 参数 | 解释 |
| --- | --- |
| name | npm 上的包名 |
| file | npm 上的文件路径 |
| min_file | npm 上的文件路径（压缩过的文件） |
| cdnjs_name | cdnjs 上的包名 |
| cdnjs_file | cdnjs 上的文件路径 |
| min_cdnjs_file | cdnjs 上的文件路径（压缩过的文件） |
| version | 插件版本号 |

部分可用的第三方 CDN 列表

请确保你选择的 CDN 有收录主题使用的第三方插件

| 提供商 | 格式 | 备注 |
| --- | --- | --- |
| [Staticfile（七牛云）](https://www.staticfile.org/) | [https://cdn.staticfile.org/${cdnjs_name}/${version}/${min_cdnjs_file}](https://cdn.staticfile.org/$%7Bcdnjs_name%7D/$%7Bversion%7D/$%7Bmin_cdnjs_file%7D) | 同步 cdnjs |
| [BootCDN](https://www.bootcdn.cn/) | [https://cdn.bootcdn.net/ajax/libs/${cdnjs_name}/${version}/${min_cdnjs_file}](https://cdn.bootcdn.net/ajax/libs/$%7Bcdnjs_name%7D/$%7Bversion%7D/$%7Bmin_cdnjs_file%7D) | 同步 cdnjs |
| Elemecdn | 最新版本： [https://npm.elemecdn.com/${name}@latest/${file}](https://npm.elemecdn.com/$%7Bname%7D@latest/$%7Bfile%7D)<br>指定版本： [https://npm.elemecdn.com/${name}@${version}/${file}](https://npm.elemecdn.com/$%7Bname%7D@$%7Bversion%7D/$%7Bfile%7D) | 同步 npm |
