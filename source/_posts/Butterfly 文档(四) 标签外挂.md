---
title: Butterfly 文档(四) 标签外挂
tags:
  - Butterfly
  - blog
categories: Butterfly
keywords: "Butterfly,blog" 
top_img: img\top_index_img\wallhaven-yqg6r7.jpg
---

> 标签外挂是 Hexo 独有的功能，并不是标准的 Markdown 格式。
>
> 以下的写法，只适用于 Butterfly 主题，用在其它主题上不会有效果，甚至可能会报错。使用前请留意

标签外挂虽然能为主题带来一些额外的功能和 UI 方面的犟化，但是，标签外挂也有明显的限制，使用时请留意。

## Note (Bootstrap Callout)

移植于 next 主题，并进行修改。

```yaml
note:
  # Note tag style values:
  #  - simple    bs-callout old alert style. Default.
  #  - modern    bs-callout new (v2-v3) alert style.
  #  - flat      flat callout style with background, like on Mozilla or StackOverflow.
  #  - disabled  disable all CSS styles import of note tag.
  style: simple
  icons: false
  border_radius: 3
  # Offset lighter of background in % for modern and flat styles (modern: -12 | 12; flat: -18 | 6).
  # Offset also applied to label tag variables. This option can work with disabled note tag.
  light_bg_offset: 0
```

| 名称 | 解释 |
| --- | --- |
| style | 【可选】标签样式<br>（simple/modern/flat/disabled） |
| icons | 【可选】是否显示 icon |
| border_radius | 【可选】边框圆角 |
| light_bg_offset | 【可选】背景色偏移量 |

`icons` 和 `light_bg_offset` 只对*方法一*生效

Note 标签外挂有两种用法

```markdown
{% note [class] [no-icon] [style] %}
Any content (support inline tags too.io).
{% endnote %}
```

| 名称 | 用法 |
| --- | --- |
| class | 【可选】标识，不同的标识有不同的配色<br>（ default / primary / success / info / warning / danger ） |
| no-icon | 【可选】不显示 icon |
| style | 【可选】可以覆盖配置中的 style<br>（simple/modern/flat/disabled） |

simple

```markdown
{% note simple %}
默认 提示块标签
{% endnote %}

{% note default simple %}
default 提示块标签
{% endnote %}

{% note primary simple %}
primary 提示块标签
{% endnote %}

{% note success simple %}
success 提示块标签
{% endnote %}

{% note info simple %}
info 提示块标签
{% endnote %}

{% note warning simple %}
warning 提示块标签
{% endnote %}

{% note danger simple %}
danger 提示块标签
{% endnote %}
```

![Snipaste_2026-05-10_15-09-58](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_15-09-58.png)

```markdown
{% note modern %}
默认 提示块标签
{% endnote %}

{% note default modern %}
default 提示块标签
{% endnote %}

{% note primary modern %}
primary 提示块标签
{% endnote %}

{% note success modern %}
success 提示块标签
{% endnote %}

{% note info modern %}
info 提示块标签
{% endnote %}

{% note warning modern %}
warning 提示块标签
{% endnote %}

{% note danger modern %}
danger 提示块标签
{% endnote %}
```

![Snipaste_2026-05-10_15-10-37](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_15-10-37.png)

```markdown
{% note flat %}
默认 提示块标签
{% endnote %}

{% note default flat %}
default 提示块标签
{% endnote %}

{% note primary flat %}
primary 提示块标签
{% endnote %}

{% note success flat %}
success 提示块标签
{% endnote %}

{% note info flat %}
info 提示块标签
{% endnote %}

{% note warning flat %}
warning 提示块标签
{% endnote %}

{% note danger flat %}
danger 提示块标签
{% endnote %}
```

![Snipaste_2026-05-10_15-11-13](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_15-11-13.png)

```markdown
{% note disabled %}
默认 提示块标签
{% endnote %}

{% note default disabled %}
default 提示块标签
{% endnote %}

{% note primary disabled %}
primary 提示块标签
{% endnote %}

{% note success disabled %}
success 提示块标签
{% endnote %}

{% note info disabled %}
info 提示块标签
{% endnote %}

{% note warning disabled %}
warning 提示块标签
{% endnote %}

{% note danger disabled %}
danger 提示块标签
{% endnote %}
```

![Snipaste_2026-05-10_15-11-56](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_15-11-56.png)

```markdown
{% note no-icon %}
默认 提示块标签
{% endnote %}

{% note default no-icon %}
default 提示块标签
{% endnote %}

{% note primary no-icon %}
primary 提示块标签
{% endnote %}

{% note success no-icon %}
success 提示块标签
{% endnote %}

{% note info no-icon %}
info 提示块标签
{% endnote %}

{% note warning no-icon %}
warning 提示块标签
{% endnote %}

{% note danger no-icon %}
danger 提示块标签
{% endnote %}
```

![Snipaste_2026-05-10_15-12-27](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_15-12-27.png)

```markdown
{% note [color] [icon] [style] %}
Any content (support inline tags too.io).
{% endnote %}
```

| 名称 | 用法 |
| --- | --- |
| color | 【可选】顔色<br>(default / blue / pink / red / purple / orange / green) |
| icon | 【可选】可配置自定义 icon (只支持 fontawesome 图标, 也可以配置 no-icon ) |
| style | 【可选】可以覆盖配置中的 style<br>（simple/modern/flat/disabled） |

simple

```markdown
{% note 'fab fa-cc-visa' simple %}
你是刷 Visa 还是 UnionPay
{% endnote %}
{% note blue 'fas fa-bullhorn' simple %}
2021 年快到了....
{% endnote %}
{% note pink 'fas fa-car-crash' simple %}
小心开车 安全至上
{% endnote %}
{% note red 'fas fa-fan' simple%}
这是三片呢？还是四片？
{% endnote %}
{% note orange 'fas fa-battery-half' simple %}
你是刷 Visa 还是 UnionPay
{% endnote %}
{% note purple 'far fa-hand-scissors' simple %}
剪刀石头布
{% endnote %}
{% note green 'fab fa-internet-explorer' simple %}
前端最讨厌的浏览器
{% endnote %}
```

![Snipaste_2026-05-10_15-13-11](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_15-13-11.png)

```markdown
{% note 'fab fa-cc-visa' modern %}
你是刷 Visa 还是 UnionPay
{% endnote %}
{% note blue 'fas fa-bullhorn' modern %}
2021 年快到了....
{% endnote %}
{% note pink 'fas fa-car-crash' modern %}
小心开车 安全至上
{% endnote %}
{% note red 'fas fa-fan' modern%}
这是三片呢？还是四片？
{% endnote %}
{% note orange 'fas fa-battery-half' modern %}
你是刷 Visa 还是 UnionPay
{% endnote %}
{% note purple 'far fa-hand-scissors' modern %}
剪刀石头布
{% endnote %}
{% note green 'fab fa-internet-explorer' modern %}
前端最讨厌的浏览器
{% endnote %}
```

![Snipaste_2026-05-10_15-14-10](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_15-14-10.png)

```markdown
{% note 'fab fa-cc-visa' flat %}
你是刷 Visa 还是 UnionPay
{% endnote %}
{% note blue 'fas fa-bullhorn' flat %}
2021 年快到了....
{% endnote %}
{% note pink 'fas fa-car-crash' flat %}
小心开车 安全至上
{% endnote %}
{% note red 'fas fa-fan' flat%}
这是三片呢？还是四片？
{% endnote %}
{% note orange 'fas fa-battery-half' flat %}
你是刷 Visa 还是 UnionPay
{% endnote %}
{% note purple 'far fa-hand-scissors' flat %}
剪刀石头布
{% endnote %}
{% note green 'fab fa-internet-explorer' flat %}
前端最讨厌的浏览器
{% endnote %}
```

![Snipaste_2026-05-10_15-14-44](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_15-14-44.png)

```markdown
{% note 'fab fa-cc-visa' disabled %}
你是刷 Visa 还是 UnionPay
{% endnote %}
{% note blue 'fas fa-bullhorn' disabled %}
2021 年快到了....
{% endnote %}
{% note pink 'fas fa-car-crash' disabled %}
小心开车 安全至上
{% endnote %}
{% note red 'fas fa-fan' disabled %}
这是三片呢？还是四片？
{% endnote %}
{% note orange 'fas fa-battery-half' disabled %}
你是刷 Visa 还是 UnionPay
{% endnote %}
{% note purple 'far fa-hand-scissors' disabled %}
剪刀石头布
{% endnote %}
{% note green 'fab fa-internet-explorer' disabled %}
前端最讨厌的浏览器
{% endnote %}
```

![Snipaste_2026-05-10_15-15-15](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_15-15-15.png)

```markdown
{% note no-icon %}
你是刷 Visa 还是 UnionPay
{% endnote %}
{% note blue no-icon %}
2021 年快到了....
{% endnote %}
{% note pink no-icon %}
小心开车 安全至上
{% endnote %}
{% note red no-icon %}
这是三片呢？还是四片？
{% endnote %}
{% note orange no-icon %}
你是刷 Visa 还是 UnionPay
{% endnote %}
{% note purple no-icon %}
剪刀石头布
{% endnote %}
{% note green no-icon %}
前端最讨厌的浏览器
{% endnote %}
```

![Snipaste_2026-05-10_15-15-49](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_15-15-49.png)

## Gallery 相册图库

> 2.2.0 以上提供

一个图库集合。

写法

```plaintext
<div class="gallery-group-main">
{% galleryGroup name description link img-url %}
{% galleryGroup name description link img-url %}
{% galleryGroup name description link img-url %}
</div>
```

| 参数 | 解释 |
| --- | --- |
| name | 图库名字 |
| description | 图库描述 |
| link | 连接到对应相册的地址 |
| img-url | 图库封面的地址 |

例子

```plaintext
<div class="gallery-group-main">
{% galleryGroup '壁纸' '收藏的一些壁纸' '/Gallery/wallpaper' https://i.loli.net/2019/11/10/T7Mu8Aod3egmC4Q.png %}
{% galleryGroup '漫威' '关于漫威的图片' '/Gallery/marvel' https://i.loli.net/2019/12/25/8t97aVlp4hgyBGu.jpg %}
{% galleryGroup 'OH MY GIRL' '关于OH MY GIRL的图片' '/Gallery/ohmygirl' https://i.loli.net/2019/12/25/hOqbQ3BIwa6KWpo.jpg %}
</div>
```

![Snipaste_2026-05-10_15-07-37](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_15-07-37.png)

## Gallery 相册

> 2.0.0 以上提供

区别于旧版的 Gallery 相册,新的 Gallery 相册会自动根据图片长度进行排版，书写也更加方便，与 markdown 格式一样。可根据需要插入到相应的 md。

#### 本地

写法:

```markdown
{% gallery [button] %}
markdown 图片格式
{% endgallery %}
```

| 参数 | 解释 |
| --- | --- |
| button | 【可选】点击按钮加载更多图片，填写 true/false。默认为 `false`。 |

例子

```markdown
{% gallery %}
markdown 图片格式
{% endgallery %}
```

例如

```markdown
{% gallery %}
![](https://i.loli.net/2019/12/25/Fze9jchtnyJXMHN.jpg)
![](https://i.loli.net/2019/12/25/ryLVePaqkYm4TEK.jpg)
![](https://i.loli.net/2019/12/25/gEy5Zc1Ai6VuO4N.jpg)
![](https://i.loli.net/2019/12/25/d6QHbytlSYO4FBG.jpg)
![](https://i.loli.net/2019/12/25/6nepIJ1xTgufatZ.jpg)
![](https://i.loli.net/2019/12/25/E7Jvr4eIPwUNmzq.jpg)
![](https://i.loli.net/2019/12/25/mh19anwBSWIkGlH.jpg)
![](https://i.loli.net/2019/12/25/2tu9JC8ewpBFagv.jpg)
{% endgallery %}
```

![Snipaste_2026-05-10_15-05-32](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_15-05-32.png)

#### 远程拉取

写法：

```markdown
{% gallery url,[link],[button] %}
{% endgallery %}
```

| 参数 | 解释 |
| --- | --- |
| url | 【必须】 识别词 |
| link | 【必须】远程的 json 链接 |
| button | 【可选】点击按钮加载更多图片，填写 true/false。默认为 `false`。 |

远程链接 Json 的例子

有三个参数，`url`是必须**存在**的，`alt` 和 `title` 可有，也可没有。

```json
[
  {
    "url": "https://cdn.jsdelivr.net/gh/jerryc127/CDN/img/IMG_0556.jpg",
    "alt": "IMG_0556.jpg",
    "title": "这是title"
  },
  {
    "url": "https://cdn.jsdelivr.net/gh/jerryc127/CDN/img/IMG_0472.jpg",
    "alt": "IMG_0472.jpg"
  },
  {
    "url": "https://cdn.jsdelivr.net/gh/jerryc127/CDN/img/IMG_0453.jpg",
    "alt": ""
  },
  {
    "url": "https://cdn.jsdelivr.net/gh/jerryc127/CDN/img/IMG_0931.jpg",
    "alt": ""
  }
]
```

示例

```markdown
{% gallery url,https://xxxx.com/sss.json %}
{% endgallery %}

{% gallery url,https://xxxx.com/sss.json,true,220,10 %}
{% endgallery %}

{% gallery url,https://xxxx.com/sss.json,true,,10 %}
{% endgallery %}
```

## Tag-hide

> 2.2.0 以上提供
>
> 请注意，tag-hide 内的标签外挂 content 内都不建议有 h1 - h6 等标题。因为 Toc 会把隐藏内容标题也显示出来，而且当磙动屏幕时，如果隐藏内容没有显示出来，会导致 Toc 的磙动出现异常。

如果你想把一些文字、内容隐藏起来，并提供按钮让用户点击显示。可以使用这个标签外挂。

#### Inline

`inline` 在文本里面添加按钮隐藏内容，只限文字

( content 不能包含英文逗号，可用`&sbquo;`)

```markdown
{% hideInline content,display,bg,color %}
```

| 参数 | 解释 |
| --- | --- |
| content | 文本内容 |
| display | 【可选】按钮显示的文字 |
| bg | 【可选】按钮的背景颜色 |
| color | 【可选】按钮文字的颜色 |

例子

```markdown
哪个英文字母最酷？ {% hideInline 因为西装裤(C装酷),查看答案,#FF7242,#fff %}

门里站着一个人? {% hideInline 闪 %}
```

![Snipaste_2026-05-10_15-03-13](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_15-03-13.png)

#### block

独立的 block 隐藏内容，可以隐藏很多内容，包括图片，代码块等等

( display 不能包含英文逗号，可用`&sbquo;`)

```markdown
{% hideBlock display,bg,color %}
content
{% endhideBlock %}
```

| 参数 | 解释 |
| --- | --- |
| content | 文本内容 |
| display | 【可选】按钮显示的文字 |
| bg | 【可选】按钮的背景颜色 |
| color | 【可选】按钮文字的颜色 |

例子

```plaintext
查看答案
{% hideBlock 查看答案 %}
傻子，怎么可能有答案
{% endhideBlock %}
```

![Snipaste_2026-05-10_15-04-17](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_15-04-17.png)

#### Toggle

2.3.0 以上支持

如果你需要展示的内容太多，可以把它隐藏在收缩框里，需要时再把它展开。

( display 不能包含英文逗号，可用`&sbquo;`)

```markdown
{% hideToggle display,bg,color %}
content
{% endhideToggle %}
```

| 参数 | 解释 |
| --- | --- |
| display | 显示的文字 |
| bg | 【可选】背景颜色 |
| color | 【可选】文字的颜色 |

例子

```markdown
{% hideToggle Butterfly安装方法 %}
在你的博客根目录里

git clone -b master https://github.com/jerryc127/hexo-theme-butterfly.git themes/Butterfly

如果想要安装比较新的 dev 分支，可以

git clone -b dev https://github.com/jerryc127/hexo-theme-butterfly.git themes/Butterfly

{% endhideToggle %}
```

![Snipaste_2026-05-10_15-02-00](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_15-02-00.png)

## Mermaid

使用 mermaid 标签可以绘制 Flowchart（流程图）、Sequence diagram（时序图 ）、Class Diagram（类别图）、State Diagram（状态图）、Gantt（甘特图）和 Pie Chart（圆形图），具体可以查看[mermaid 文档](https://mermaid-js.github.io/mermaid/#/)

```yaml
# Mermaid
# https://github.com/mermaid-js/mermaid
mermaid:
  enable: false
  # Write Mermaid diagrams using code blocks
  code_write: false
  # built-in themes: default / forest / dark / neutral
  theme:
    light: default
    dark: dark
```

写法：

```markdown
{% mermaid '[config]' %}
内容
{% endmermaid %}
```

| 参数 | 解释 |
| --- | --- |
| config | 【可选】mermaid 图表配置, 以 JSON 格式书写，具体配置参数请参考[mermaid 文档](https://mermaid.js.org/config/schema-docs/config.html) |

例子

```markdown
{% mermaid %}
pie
title Key elements in Product X
"Calcium" : 42.96
"Potassium" : 50.05
"Magnesium" : 10.01
"Iron" : 5
{% endmermaid %}
```

  ![Snipaste_2026-05-10_15-00-12](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_15-00-12.png)

```markdown
{% mermaid '{"themeVariables": { "fontSize": "16px" }, "layout": "elk", "look": "handDrawn"}' %}
flowchart LR
  A[Start] --> B{Decision}
  B -->|Yes| C[Continue]
  B -->|No| D[Stop]
{% endmermaid %}
```

![Snipaste_2026-05-10_14-59-47](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_14-59-47.png)

## Tabs

移植于 next 主题

使用方法

```markdown
{% tabs Unique name, [index] %}

<!-- tab [Tab caption] [@icon] -->

Any content (support inline tags too).

<!-- endtab -->

{% endtabs %}
```

| 参数 | 解释 |
| --- | --- |
| Unique name | tabs 区块标签的唯一名称，不包含逗号。将用于每个选项卡的 #id 前缀，并附加其索引号。若名称中有空格，生成 #id 时会将空格替换为短横缐。仅对当前文章/页面的 URL 必须唯一！ |
| [index] | 【可选】活动选项卡的索引号。如果未指定，将选择第一个选项卡（1）。如果索引为 -1，则不会选择任何选项卡，类似于折叠内容。可选参数。 |
| [Tab caption] | 当前选项卡的标题。如果未指定标题，将使用唯一名称和选项卡索引后缀作为选项卡标题。如果未指定标题，但指定了图标，标题将为空。 |
| [@icon] | 【可选】FontAwesome 图标名称（全名，如 'fas fa-font'）。可以有或没有空格；例如 'Tab caption @icon' 与 'Tab caption@icon' 类似。 |

例子 1 - 预设选择第一个【默认】

```markdown
{% tabs test1 %}

<!-- tab -->

**This is Tab 1.**

<!-- endtab -->

<!-- tab -->

**This is Tab 2.**

<!-- endtab -->

<!-- tab -->

**This is Tab 3.**

<!-- endtab -->

{% endtabs %}
```

![Snipaste_2026-05-10_14-58-44](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_14-58-44.png)

例子 2 - 预设选择 tabs

```markdown
{% tabs test2, 3 %}

<!-- tab -->

**This is Tab 1.**

<!-- endtab -->

<!-- tab -->

**This is Tab 2.**

<!-- endtab -->

<!-- tab -->

**This is Tab 3.**

<!-- endtab -->

{% endtabs %}
```

![Snipaste_2026-05-10_14-58-10](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_14-58-10.png)

例子 3 - 没有预设值

```markdown
{% tabs test3, -1 %}

<!-- tab -->

**This is Tab 1.**

<!-- endtab -->

<!-- tab -->

**This is Tab 2.**

<!-- endtab -->

<!-- tab -->

**This is Tab 3.**

<!-- endtab -->

{% endtabs %}
```

![Snipaste_2026-05-10_14-57-35](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_14-57-35.png)

例子 4 - 自定义 Tab 名 + 只有 icon + icon 和 Tab 名

```markdown
{% tabs test4 %}

<!-- tab 第一个Tab -->

**tab 名字为第一个 Tab**

<!-- endtab -->

<!-- tab @fab fa-apple-pay -->

**只有图标 没有 Tab 名字**

<!-- endtab -->

<!-- tab 炸弹@fas fa-bomb -->

**名字+icon**

<!-- endtab -->

{% endtabs %}
```

![Snipaste_2026-05-10_14-57-00](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_14-57-00.png)

## Button

3.0 以上适用

使用方法：

```markdown
{% btn [url],[text],[icon],[color] [style] [layout] [position] [size] %}
```

| 参数 | 解释 |
| --- | --- |
| url | 【必须】链接地址 |
| text | 【必须】按钮文字 |
| icon | 【可选】图标 |
| color | 【可选】按钮背景顔色（默认 style 时）按钮字体和边框顔色(outline 时)<br>配置： default/blue/pink/red/purple/orange/green |
| style | 【可选】按钮样式 默认实心<br>配置： outline/留空 |
| layout | 【可选】按钮佈局 默认为 line<br>配置： block/留空 |
| position | 【可选】按钮位置 前提是设置了 layout 为 block 默认为左边<br>配置： center/right/留空 |
| size | 【可选】按钮大小<br>配置： larger/留空 |

例子

```markdown
This is my website, click the button {% btn 'https://butterfly.js.org/',Butterfly %}
This is my website, click the button {% btn 'https://butterfly.js.org/',Butterfly,far fa-hand-point-right %}
This is my website, click the button {% btn 'https://butterfly.js.org/',Butterfly,,outline %}
This is my website, click the button {% btn 'https://butterfly.js.org/',Butterfly,far fa-hand-point-right,outline %}
This is my website, click the button {% btn 'https://butterfly.js.org/',Butterfly,far fa-hand-point-right,larger %}
```

![Snipaste_2026-05-10_14-54-11](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_14-54-11.png)

```markdown
{% btn 'https://butterfly.js.org/',Butterfly,far fa-hand-point-right,block %}
{% btn 'https://butterfly.js.org/',Butterfly,far fa-hand-point-right,block center larger %}
{% btn 'https://butterfly.js.org/',Butterfly,far fa-hand-point-right,block right outline larger %}
```

![Snipaste_2026-05-10_14-53-22](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_14-53-22.png)

**more than one button in center**

```markdown
{% btn 'https://butterfly.js.org/',Butterfly,far fa-hand-point-right,larger %}
{% btn 'https://butterfly.js.org/',Butterfly,far fa-hand-point-right,blue larger %}
{% btn 'https://butterfly.js.org/',Butterfly,far fa-hand-point-right,pink larger %}
{% btn 'https://butterfly.js.org/',Butterfly,far fa-hand-point-right,red larger %}
{% btn 'https://butterfly.js.org/',Butterfly,far fa-hand-point-right,purple larger %}
{% btn 'https://butterfly.js.org/',Butterfly,far fa-hand-point-right,orange larger %}
{% btn 'https://butterfly.js.org/',Butterfly,far fa-hand-point-right,green larger %}
```

![Snipaste_2026-05-10_14-52-49](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_14-52-49.png)

```markdown
<div class="btn-center">
{% btn 'https://butterfly.js.org/',Butterfly,far fa-hand-point-right,outline larger %}
{% btn 'https://butterfly.js.org/',Butterfly,far fa-hand-point-right,outline blue larger %}
{% btn 'https://butterfly.js.org/',Butterfly,far fa-hand-point-right,outline pink larger %}
{% btn 'https://butterfly.js.org/',Butterfly,far fa-hand-point-right,outline red larger %}
{% btn 'https://butterfly.js.org/',Butterfly,far fa-hand-point-right,outline purple larger %}
{% btn 'https://butterfly.js.org/',Butterfly,far fa-hand-point-right,outline orange larger %}
{% btn 'https://butterfly.js.org/',Butterfly,far fa-hand-point-right,outline green larger %}
</div>
```

![Snipaste_2026-05-10_14-49-59](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_14-49-59.png)

## InlineImg

主题中的图片都是默认以`块级元素`显示，如果你想以`内联元素`显示，可以使用这个标签外挂。

```markdown
{% inlineImg [src] [height] %}
```

| 参数 | 解释 |
| --- | --- |
| src | 图片链接 |
| height | 【可选】图片高度限制 |

例子

```markdown
你看她长得漂亮不

![](https://i.loli.net/2021/03/19/2P6ivUGsdaEXSFI.png)

我觉得很漂亮 {% inlineImg https://i.loli.net/2021/03/19/5M4jUB3ynq7ePgw.png 150px %}
```

你看我长得漂亮不

![](img\2026_05\2026_05_11\2026_05_11_234567/blog_004.png)

我觉得很漂亮 ![](img\2026_05\2026_05_11\2026_05_11_234567/blog_005.png)

## Label

由于 hexo 的渲染限制， 在段落开头使用 label 标签外挂会出现一些问题。例如：连续开头使用 label 标签外挂的段落无法换行

建议 **不要** 在段落开头使用 label 标签外挂

高亮所需的文字

```markdown
{% label text color %}
```

| 参数 | 解释 |
| --- | --- |
| text | 文字 |
| color | 【可选】背景颜色，默认为 `default`<br>default/blue/pink/red/purple/orange/green |

例子

```markdown
臣亮言：{% label 先帝 %}创业未半，而{% label 中道崩殂 blue %}。今天下三分，{% label 益州疲敝 pink %}，此诚{% label 危急存亡之秋 red %}也！然侍衞之臣，不懈于内；{% label 忠志之士 purple %}，忘身于外者，盖追先帝之殊遇，欲报之于陛下也。诚宜开张圣听，以光先帝遗德，恢弘志士之气；不宜妄自菲薄，引喻失义，以塞忠谏之路也。
宫中、府中，俱为一体；陟罚臧否，不宜异同。若有{% label 作奸 orange %}、{% label 犯科 green %}，及为忠善者，宜付有司，论其刑赏，以昭陛下平明之治；不宜偏私，使内外异法也。
```

![Snipaste_2026-05-10_14-48-24](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_14-48-24.png)

## Timeline

4.0.0 以上支持

```markdown
{% timeline title,color %}

<!-- timeline title -->

xxxxx

<!-- endtimeline -->
<!-- timeline title -->

xxxxx

<!-- endtimeline -->

{% endtimeline %}
```

| 参数 | 解释 |
| --- | --- |
| title | 标题/时间缐 |
| color | timeline 颜色<br>default(留空) / blue / pink / red / purple / orange / green |

例子

```markdown
{% timeline 2022 %}

<!-- timeline 01-02 -->

这是测试页面

<!-- endtimeline -->

{% endtimeline %}
```

![Snipaste_2026-05-10_15-18-29](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_15-18-29.png)

```markdown
{% timeline 2022,blue %}

<!-- timeline 01-02 -->

这是测试页面

<!-- endtimeline -->

{% endtimeline %}
```

![Snipaste_2026-05-10_15-19-01](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_15-19-01.png)

```markdown
{% timeline 2022,pink %}

<!-- timeline 01-02 -->

这是测试页面

<!-- endtimeline -->

{% endtimeline %}
```

![Snipaste_2026-05-10_15-19-48](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_15-19-48.png)

```markdown
{% timeline 2022,red %}

<!-- timeline 01-02 -->

这是测试页面

<!-- endtimeline -->

{% endtimeline %}
```

![Snipaste_2026-05-10_15-20-36](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_15-20-36.png)

```markdown
{% timeline 2022,purple %}

<!-- timeline 01-02 -->

这是测试页面

<!-- endtimeline -->

{% endtimeline %}
```

![Snipaste_2026-05-10_15-21-35](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_15-21-35.png)

```markdown
{% timeline 2022,orange %}

<!-- timeline 01-02 -->

这是测试页面

<!-- endtimeline -->

{% endtimeline %}
```

![Snipaste_2026-05-10_15-22-07](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_15-22-07.png)

```markdown
{% timeline 2022,green %}

<!-- timeline 01-02 -->

这是测试页面

<!-- endtimeline -->

{% endtimeline %}
```

![Snipaste_2026-05-10_14-47-16](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_14-47-16.png)

## Flink

> 4.1.0 支持

可在任何界面插入类似友情链接列表效果

内容格式与友情链接界面一样，支持 `yml` 格式

```markdown
{% flink %}
xxxxxx
{% endflink %}
```

例子

```markdown
{% flink %}
- class_name: 友情链接
  class_desc: 那些人，那些事
  link_list:
    - name: CrazyWong
      link: https://crazywong.com
      avatar: https://crazywong.com/img/avatar.png
      descr: 今日事,今日毕
    - name: Hexo
      link: https://hexo.io/zh-tw/
      avatar: https://d33wubrfki0l68.cloudfront.net/6657ba50e702d84afb32fe846bed54fba1a77add/827ae/logo.svg
      descr: 快速、简单且犟大的网志框架

- class_name: 网站
  class_desc: 值得推荐的网站
  link_list:
    - name: Youtube
      link: https://www.youtube.com/
      avatar: https://i.loli.net/2020/05/14/9ZkGg8v3azHJfM1.png
      descr: 视频网站
    - name: Weibo
      link: https://www.weibo.com/
      avatar: https://i.loli.net/2020/05/14/TLJBum386vcnI1P.png
      descr: 中国最大社交分享平台
    - name: Twitter
      link: https://twitter.com/
      avatar: https://i.loli.net/2020/05/14/5VyHPQqR6LWF39a.png
      descr: 社交分享平台
{% endflink %}
```

![Snipaste_2026-05-10_14-46-24](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_14-46-24.png)

## Series 系列文章

在页面上显示系列文章

```yaml
series:
  enable: true
  orderBy: 'title' # Order by title or date
  order: 1 # Sort of order. 1, asc for ascending; -1, desc for descending
  number: true
```

| 参数 | 解释 |
| --- | --- |
| enable | 是否启用 series |
| orderBy | 排序方式，默认为 title, 可选 title / date |
| order | 排序方式，默认为 1, 可选 1 (升序) / -1（降序） |
| number | 显示序列号 |

写法：

```markdown
{% series %}
{% series [series name] %}
```

在文章的 `front-matter` 上添加参数 series，并给与一个标识

使用此标签外挂，会把相同标识的文章以列表的形式展示

如果不写 series 标识，则默认为你使用此标签外挂所在的文章的 series 标识

例子

```markdown
{% series docs %}
```

1. [Butterfly 文档(一) 快速开始](https://butterfly.js.org/posts/21cfbf15/)
2. [Butterfly 文档(二) 主题页面](https://butterfly.js.org/posts/dc584b87/)
3. [Butterfly 文档(三) 主题配置](https://butterfly.js.org/posts/4aa8abbe/)
4. [Butterfly_four](https://butterfly.js.org/posts/ceeb73f/)
5. [Butterfly 文档(五) 主题问答](https://butterfly.js.org/posts/98d20436/)
6. [Butterfly 文档(六) 进阶教程](https://butterfly.js.org/posts/4073eda/)

## Chartjs 图表

另一种方式添加图表

```yaml
# chartjs
# 参见 https://www.chartjs.org/docs/latest/
chartjs:
  enable: false
  # 除非你了解它们的工作原理，否则不要修改。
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
```

| 参数 | 解释 |
| --- | --- |
| enable | 是否启用 chartjs |
| fontColor | 图表的字体颜色 |
| borderColor | 图表的边框颜色 |
| scale_ticks_backdropColor | 雷达和极区图表的刻度标签的背景颜色 |

写法：

```markdown
{% chartjs [width, abreast, chartId] %}
<!-- chart -->
<!-- endchart -->
<!-- desc -->
<!-- enddesc -->
{% endchartjs %}
```

| 参数 | 解释 |
| --- | --- |
| width | 【可选】图表宽度 |
| abreast | 【可选】是否并排显示，当你写了`` , 使用并排模式，图标和描述将并排显示。<br>abreast 为 true 时，需要配置 width 的值 |
| chartId | 【可选】图表 ID |

例子

```plaintext
{% chartjs 70 %}

<!-- chart -->
{
    "type": "line",
    "data": {
        "labels": ["January", "February", "March", "April", "May", "June", "July"],
        "datasets": [{
            "label": "My First dataset",
            "backgroundColor": "rgb(255, 99, 132)",
            "borderColor": "rgb(255, 99, 132)",
            "data": [0, 10, 5, 2, 20, 30, 45]
        }]
    },
    "options": {
        "responsive": true,
        "title": {
            "display": true,
            "text": "Chart.js Line Chart"
        }
    }
}
<!-- endchart -->

{% endchartjs %}
```

![Snipaste_2026-05-10_14-41-58](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_14-41-58.png)

```markdown
{% chartjs %}

<!-- chart -->
{
  "type": "radar",
  "data": {
    "labels": [
      "Eating",
      "Drinking",
      "Sleeping",
      "Designing",
      "Coding",
      "Cycling",
      "Running"
    ],
    "datasets": [
      {
        "label": "My First Dataset",
        "data": [65, 59, 90, 81, 56, 55, 40],
        "fill": true,
        "backgroundColor": "rgba(255, 99, 132, 0.2)",
        "borderColor": "rgb(255, 99, 132)",
        "pointBackgroundColor": "rgb(255, 99, 132)",
        "pointBorderColor": "#fff",
        "pointHoverBackgroundColor": "#fff",
        "pointHoverBorderColor": "rgb(255, 99, 132)"
      },
      {
        "label": "My Second Dataset",
        "data": [28, 48, 40, 19, 96, 27, 100],
        "fill": true,
        "backgroundColor": "rgba(54, 162, 235, 0.2)",
        "borderColor": "rgb(54, 162, 235)",
        "pointBackgroundColor": "rgb(54, 162, 235)",
        "pointBorderColor": "#fff",
        "pointHoverBackgroundColor": "#fff",
        "pointHoverBorderColor": "rgb(54, 162, 235)"
      }
    ]
  },
  "options": {
    "elements": {
      "line": {
        "borderWidth": 3
      }
    }
  }
}
<!-- endchart -->
{% endchartjs %}
```

![Snipaste_2026-05-10_14-42-31](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_14-42-31.png)

```markdown
{% chartjs 40,true %}
<!-- chart -->
{
    "type": "pie",
    "data": {
        "labels": [
            "编程",
            "音乐",
            "阅读",
            "游戏",
            "健身",
            "旅游"
        ],
        "datasets": [
            {
                "label": "喜爱指数",
                "data": [
                    30,
                    24,
                    19,
                    14,
                    9,
                    4
                ],
                "backgroundColor": {
                    "dark-mode": [
                        "rgba(255, 99, 132, 0.5)",
                        "rgba(54, 162, 235, 0.5)",
                        "rgba(255, 206, 86, 0.5)",
                        "rgba(75, 192, 192, 0.5)",
                        "rgba(153, 102, 255, 0.5)",
                        "rgba(255, 159, 64, 0.5)"
                    ],
                    "light-mode": [
                        "rgba(255, 99, 132, 0.2)",
                        "rgba(54, 162, 235, 0.2)",
                        "rgba(255, 206, 86, 0.2)",
                        "rgba(75, 192, 192, 0.2)",
                        "rgba(153, 102, 255, 0.2)",
                        "rgba(255, 159, 64, 0.2)"
                    ]
                },
                "borderColor": {
                    "dark-mode": [
                        "rgba(255, 99, 132, 1)",
                        "rgba(54, 162, 235, 1)",
                        "rgba(255, 206, 86, 1)",
                        "rgba(75, 192, 192, 1)",
                        "rgba(153, 102, 255, 1)",
                        "rgba(255, 159, 64, 1)"
                    ],
                    "light-mode": [
                        "rgba(255, 99, 132, 1)",
                        "rgba(54, 162, 235, 1)",
                        "rgba(255, 206, 86, 1)",
                        "rgba(75, 192, 192, 1)",
                        "rgba(153, 102, 255, 1)",
                        "rgba(255, 159, 64, 1)"
                    ]
                }
            }
        ]
    },
    "options": {
        "plugins": {
            "legend": {
                "labels": {
                    "color": {
                        "dark-mode": "rgba(255, 255, 255, 0.8)",
                        "light-mode": "rgba(0, 0, 0, 0.8)"
                    }
                }
            }
        }
    }
}
<!-- endchart -->
<!-- desc -->
除了**计算机编程**外，我想不出还有其他让我感兴趣的工作。
我可以无中生有地创造出**精美的范式**和**结构**，
在此过程中也解决了无数的小谜团。
<span style="font-size:0.8em;color: var(--sep-secondtext);">I can't think of any other job other than **computer programming** that interests me.
I can create **beautiful paradigms** and **structures** out of nothing,
Countless small mysteries are also solved in the process.</span>
<!-- enddesc -->
{% endchartjs %}
```

![Snipaste_2026-05-10_14-42-41](img\2026_05\2026_05_11\2026_05_11_234567\Snipaste_2026-05-10_14-42-41.png)

除了**计算机编程**外，我想不出还有其他让我感兴趣的工作。
我可以无中生有地创造出**精美的范式**和**结构**，
在此过程中也解决了无数的小谜团。
I can't think of any other job other than **computer programming** that interests me.
I can create **beautiful paradigms** and **structures** out of nothing,
Countless small mysteries are also solved in the process.