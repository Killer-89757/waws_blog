---
title: Hexo-butterfly的中搜索配置
date:
updated:
tags:
  - Butterfly
  - blog
categories: 
  - 工具
  - Butterfly
keywords: "Butterfly,blog,工具,搜索"
description: 这个文件是书写的Hexo-butterfly博客的构建过程中的搜索配置
top_img: img\top_index_img\wallhaven-7jw8ly.jpg
cover: img\top_index_img\wallhaven-7jw53o.png


---

# Hexo-butterfly的中搜索配置

### 安装

```bash
npm install hexo-generator-search --save
```

### 配置

在根目录下的`_config.yml`文件中加上

```xml
search:
  path: search.xml
  field: post
  content: true
  template: ./search.xml
```

![Snipaste_2026-05-12_17-07-47](img\2026_05\2026_05_11\2026_05_11_123456\Snipaste_2026-05-12_17-07-47.png)

因为他是按照`search.xml`中的文件进行底层搜索逻辑的，所以需要找到安装包中的`search.xml`文件

![Snipaste_2026-05-12_17-09-51](img\2026_05\2026_05_11\2026_05_11_123456\Snipaste_2026-05-12_17-09-51.png)

![Snipaste_2026-05-12_17-10-52](img\2026_05\2026_05_11\2026_05_11_123456\Snipaste_2026-05-12_17-10-52.png)

![Snipaste_2026-05-12_17-11-10](img\2026_05\2026_05_11\2026_05_11_123456\Snipaste_2026-05-12_17-11-10.png)

我们在配置`_config.butterfly.yml`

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
    # 搜索到的结果完成分页
    pagination:
      enable: true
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

### 结果

![Snipaste_2026-05-12_16-48-47](img\2026_05\2026_05_11\2026_05_11_123456\Snipaste_2026-05-12_16-48-47.png)