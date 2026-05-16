# waws_blog
这个是我使用hexo和butterfly构建的博客系统，将框架上传留作，其中的配置都是已经配置完成，直接使用

### 使用方式

- 下载后进入waws_blog文件夹中

```cmd
cd waws_blog
```

- 安装需要的包

```cmd
npm install
```

- 执行hexo-run.bat文件，即可使用

```cmd
hexo-run.bat
```

### 下载blog

使用codex完成博客的下载，替换其中的网址即可

```python
将这个网址 中https://juejin.cn/post/7637372855350788132 保存成html文件，根据这个html文件，将文章的主体部分保存成md文件，生成的md文件的名称为 文章标题.md ， 拿到图片资源后，我可以自动： 下载并整理所有图片 生成当天时间 YYYY_MM_DD_ +6位随机数/ 目录 自动替换 Markdown 图片链接 将所有的繁体中文转化成简体中文 打包成完整可离线查看的 文章标题.md + 图片目录  生成一个新文件夹，名字用标题命名，将生成的图片文件夹和文章标题.md文件放入其中，并删除其他生成的文件
```

使用waws_tools中的工具`publish-sibling-folders-and-delete.bat` ，将图片和md文件放在blog的目录中。