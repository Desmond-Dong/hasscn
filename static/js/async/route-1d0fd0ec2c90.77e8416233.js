"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["bqo"],{Ejv(e,r,t){t.N(r);var s=t.r("X1"),o=t.r("l");function n(e){let r={a:"a",code:"code",em:"em",h1:"h1",h3:"h3",h4:"h4",img:"img",li:"li",p:"p",ul:"ul",...o.R(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(r.h1,{id:"使用-jupyter-notebooks-探索-iot-数据",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-jupyter-notebooks-探索-iot-数据",children:"#"}),"使用 Jupyter Notebooks 探索 IoT 数据"]}),`
`,(0,s.jsx)(r.p,{children:(0,s.jsx)(r.em,{children:"这是 Anton Kireyeu 的第一篇博客文章。他是 Home Assistant 的新贡献者，将专注于探索和可视化 Home Assistant 数据。"})}),`
`,(0,s.jsxs)(r.p,{children:["正如我们在 Fabian 最近的[博客文章]中所了解到的，Home Assistant 应用的所有运行数据都存储在本地，可供探索。我们的第一步是使用 ",(0,s.jsx)(r.a,{href:"https://sqlitebrowser.org/",rel:"noopener noreferrer",target:"_blank",children:"DB Browser for SQLite"})," 查询数据，将数据提取导出为 CSV 文件，并在 LibreOffice 中绘制图表。但是这些数据还能做些什么，又有哪些可用的工具呢？"]}),`
`,(0,s.jsx)(r.p,{children:"本文将帮助您使用几款流行的数据科学工具进行设置，以便在本地处理您的数据："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[" ",(0,s.jsx)(r.a,{href:"https://pandas.pydata.org/",rel:"noopener noreferrer",target:"_blank",children:"Pandas"}),"：一个用于 Python 数据分析的开源工具"]}),`
`,(0,s.jsxs)(r.li,{children:[" ",(0,s.jsx)(r.a,{href:"https://matplotlib.org/",rel:"noopener noreferrer",target:"_blank",children:"matplotlib"}),"：一个 Python 绘图库"]}),`
`,(0,s.jsxs)(r.li,{children:[" ",(0,s.jsx)(r.a,{href:"https://jupyter.org/",rel:"noopener noreferrer",target:"_blank",children:"Jupyter notebook"}),"：用于创建和共享包含实时代码、可视化和说明文字的文档的应用程序"]}),`
`]}),`
`,(0,s.jsxs)(r.p,{className:"img",children:[`
`,(0,s.jsx)(r.img,{src:"/home-assistant/images/blog/2016-07-data-exploration/graph.png"}),`
本教程创建的图表之一。
`]}),`
`,(0,s.jsx)(r.p,{children:(0,s.jsxs)(r.em,{children:["TL; DR：使用",(0,s.jsx)(r.a,{href:"https://nbviewer.org/github/home-assistant/home-assistant-notebooks/blob/master/other/DataExploration-1/DataExploration-1.ipynb",rel:"noopener noreferrer",target:"_blank",children:"这个 Jupyter Notebook"})," 来可视化您的数据"]})}),`
`,`
`,(0,s.jsxs)(r.h3,{id:"依赖项",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#依赖项",children:"#"}),"依赖项"]}),`
`,(0,s.jsx)(r.p,{children:"要运行提供的 Jupyter notebook，请确保您的计算机上已安装以下应用程序/库："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"Pandas"}),`
`,(0,s.jsx)(r.li,{children:"NumPy"}),`
`,(0,s.jsx)(r.li,{children:"Matplotlib"}),`
`,(0,s.jsx)(r.li,{children:"SQLAlchemy"}),`
`,(0,s.jsx)(r.li,{children:"Jupyter"}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:["作为一名 Windows 用户，我发现安装所有这些依赖项最简单、最快捷、最省事的方法是使用 ",(0,s.jsx)(r.a,{href:"https://winpython.github.io/",rel:"noopener noreferrer",target:"_blank",children:"WinPython"}),"。这个免费的开源便携发行版包含了此 notebook 所需的所有依赖项，以及您将来进行数据探索时可能需要的其他一些重要的 Python 库。"]}),`
`,(0,s.jsxs)(r.h4,{id:"为什么选择-jupyter",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为什么选择-jupyter",children:"#"}),"为什么选择 Jupyter？"]}),`
`,(0,s.jsx)(r.p,{children:"虽然所有 Home Assistant 的部署在设置、组件和脚本上可能各不相同，但底层数据结构是标准化且定义明确的。这使我们能够编写与环境无关的 Python 代码。将其封装在 Jupyter notebook 中，可以确保代码、可视化和说明保持易于理解且打包整洁。Jupyter 的一个惊人特性是能够随时修改代码，即时自定义所有输出和可视化！"}),`
`,(0,s.jsxs)(r.h4,{id:"从哪里开始",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从哪里开始",children:"#"}),"从哪里开始？"]}),`
`,(0,s.jsx)(r.p,{children:"本教程基于我们创建的一个带有大量注释的 Jupyter Notebook。要开始使用，您需要打开它："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://nbviewer.org/github/home-assistant/home-assistant-notebooks/blob/master/other/DataExploration-1/DataExploration-1.ipynb",rel:"noopener noreferrer",target:"_blank",children:"下载教程 Jupyter Notebook"}),"（会跳转到预览页面，从那里点击右上角的下载）"]}),`
`,(0,s.jsx)(r.li,{children:"启动 Jupyter Notebook 应用程序"}),`
`,(0,s.jsx)(r.li,{children:'点击"upload"按钮，将下载的 notebook 添加到 Jupyter'}),`
`,(0,s.jsxs)(r.li,{children:["调整 notebook 开头的 ",(0,s.jsx)(r.code,{children:"DB_URL"}),"，使其指向您的 Home Assistant 数据库"]}),`
`,(0,s.jsx)(r.li,{children:"在顶部菜单中选择：Cell -> Run All"}),`
`]}),`
`,(0,s.jsx)(r.p,{children:"就是这样！其中包含的代码将引导您导入所需的库，展示如何对本地数据库运行原始 SQL，绘制 states 表中的基本数据，最后输出系统中每个实体（entity）的变化图表，以及过去 20 天的每日平均值。"}),`
`,(0,s.jsx)(r.p,{children:"只需这几个步骤，您就会看到如下精美格式的数据："}),`
`,(0,s.jsxs)(r.p,{className:"img",children:[`
`,(0,s.jsx)(r.img,{src:"/home-assistant/images/blog/2016-07-data-exploration/graph.png"}),`
本教程创建的图表之一。
`]}),`
`,(0,s.jsxs)(r.h4,{id:"接下来做什么",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#接下来做什么",children:"#"}),"接下来做什么？"]}),`
`,(0,s.jsx)(r.p,{children:"得益于 Jupyter 的魔力，所有代码都是可定制的：想要有选择地显示数据，只涵盖特定实体？没问题！想要更改图表的属性？小菜一碟！"}),`
`,(0,s.jsx)(r.p,{children:"在您学习和探索 IoT 数据的同时，我们将继续提供更多开箱即用的 Jupyter Notebooks。欢迎随时提问或提供建议。您想看到某种特定的可视化吗？您对数据的某个特定方面感兴趣吗？让我们一起来讨论，一起深入数据的世界吧！"})]})}function i(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...o.R(),...e.components};return r?(0,s.jsx)(r,{...e,children:(0,s.jsx)(n,{...e})}):n(e)}i.__RSPRESS_PAGE_META={},i.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2016-07-23-internet-of-things-data-exploration-with-jupyter-notebooks.md"]={toc:[{id:"依赖项",text:"依赖项",depth:3},{id:"为什么选择-jupyter",text:"为什么选择 Jupyter？",depth:4},{id:"从哪里开始",text:"从哪里开始？",depth:4},{id:"接下来做什么",text:"接下来做什么？",depth:4}],title:"使用 Jupyter Notebooks 探索 IoT 数据",headingTitle:"使用 Jupyter Notebooks 探索 IoT 数据",frontmatter:{title:"使用 Jupyter Notebooks 探索 IoT 数据",description:"关于如何使用 Jupyter Notebooks、Pandas 和 Matplotlib 开始探索数据的入门教程。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"关于如何使用 Jupyter Notebooks、Pandas 和 Matplotlib 开始探索数据的入门教程。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},t.d(r,{},{default:i})}}]);