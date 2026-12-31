"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["84y"],{U33(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l");function t(s){let e={a:"a",br:"br",em:"em",h1:"h1",h2:"h2",li:"li",p:"p",strong:"strong",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"安装方法与社区指南-wiki",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装方法与社区指南-wiki",children:"#"}),"安装方法与社区指南 Wiki"]}),`
`,(0,r.jsx)(e.p,{children:"我们最近宣布希望弃用通用的 Home Assistant 安装程序。我们发现这种安装方法比预期的更受欢迎，因此我们暂停了该计划。"}),`
`,(0,r.jsx)(e.p,{children:"对我们公告的反馈还包括：首选的安装方法文档不完善，而且令人困惑，因为 home-assistant.io 上还有许多其他安装指南，有些很棒，有些已过时、不再正确，甚至缺失。"}),`
`,(0,r.jsx)(e.p,{children:'今天我想退一步，从整体上审视各种安装方法。作为项目，我们支持哪些安装方法？"支持"又意味着什么。'}),`
`,(0,r.jsxs)(e.h2,{id:"文档的现状",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#文档的现状",children:"#"}),"文档的现状"]}),`
`,(0,r.jsx)(e.p,{children:"如果你查看我们的文档，会发现它杂乱无章。可以安装在 Docker 中、虚拟机中、NAS 上，或者众多 Linux 发行版之一上。"}),`
`,(0,r.jsx)(e.p,{children:"我们之所以有这么多指南，是因为自 Home Assistant 网站创建以来，我们一直乐于接受每一个让 Home Assistant 在任何平台上运行的贡献。多多益善！"}),`
`,(0,r.jsx)(e.p,{children:"然而，软件从来都不是一成不变的。所有软件都会通过更新来修复错误、修复安全漏洞、提升性能或添加新功能。作为一个软件应用，你需要随之成长，否则你就会被困在一个不安全的系统上。"}),`
`,(0,r.jsx)(e.p,{children:"因此，随着 Home Assistant 的成长和演进，其中一些安装指南已经过时并停止工作。甚至直到用户提出问题，我们才知道它坏了。而当他们提出时，除非能联系到原始贡献者，否则我们也不知道如何修复。"}),`
`,(0,r.jsx)(e.p,{children:"这可能令人沮丧。我们官方网站上的任何指南都应该能引导你搭建一个可用的系统。一个不仅今天可用、明天也可用的系统。在这方面我们做得不好，对此我想道歉。"}),`
`,(0,r.jsxs)(e.h2,{id:"官方支持的安装方法的定义",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#官方支持的安装方法的定义",children:"#"}),'"官方支持的安装方法"的定义']}),`
`,(0,r.jsx)(e.p,{children:'今天我们引入了"官方支持"与"社区支持"之间的分类。在 Home Assistant 语境中，官方支持的安装方法意味着：'}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.em,{children:'"一种由 Home Assistant 项目官方支持的安装和运行 Home Assistant 的方式。这意味着该安装方法已在官方文档中经过测试并记录在案。使用这种受支持的方法运行 Home Assistant，无论现在还是将来，都能带来最佳的用户体验。"'})}),`
`,(0,r.jsx)(e.p,{children:"Home Assistant 团队不会阻止你使用非官方方法运行 Home Assistant。但是，我们无法帮助你解决遇到的问题。我们欢迎那些能提升与社区支持方法兼容性的贡献，前提是它们不影响官方支持的方法，不会添加大量代码例外，也不会给 Home Assistant 开发团队带来未来的维护负担。"}),`
`,(0,r.jsxs)(e.h2,{id:"受支持的安装方法",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#受支持的安装方法",children:"#"}),"受支持的安装方法"]}),`
`,(0,r.jsx)(e.p,{children:"以下是四种官方支持的安装方法："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Home Assistant"}),(0,r.jsx)(e.br,{}),`
完整安装我们的一体化智能家居自动化系统。一流的家居自动化还配备了一个用于配置系统、进行备份以及带自动回滚的安全更新的用户界面。`]}),`
`,(0,r.jsx)(e.p,{children:'这种方法以前称为"Hass.io"，包括我们的操作系统（HassOS）、Supervisor 和附加组件。它可以运行在各种单板计算机或虚拟机上。'}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Home Assistant Container"}),(0,r.jsx)(e.br,{}),`
在原生的 OCI 兼容容器化系统（如 Docker）上仅运行 Home Assistant Core 应用程序。它不提供完整的 Supervisor 体验，因此不提供 Supervisor 面板和附加组件。`]}),`
`,(0,r.jsx)(e.p,{children:'这种方法有了一个新名称，以前称为"Home Assistant Core on Docker"。'}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Home Assistant Supervised"}),(0,r.jsx)(e.br,{}),`
在常规 Linux 操作系统上获得完整的 Home Assistant 体验。这种方法以前称为"Hass.io on generic Linux"，安装在例如 Debian 之上。`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Home Assistant Core"}),(0,r.jsx)(e.br,{}),`
直接在 Python 上运行 Home Assistant Core 应用程序。它不提供完整的 Supervisor 体验，因此不提供 Supervisor 面板和附加组件。`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"如你所见，Home Assistant Supervised 方法将继续存在。"}),`
`,(0,r.jsx)(e.p,{children:"上面列出的每种方法还缺少具体细节，例如 Supervised 安装支持的操作系统，或完整 Home Assistant 安装支持的硬件。我们希望尽快提供这些细节。"}),`
`,(0,r.jsxs)(e.h2,{id:"社区指南-wiki",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#社区指南-wiki",children:"#"}),"社区指南 Wiki"]}),`
`,(0,r.jsx)(e.p,{children:"Home Assistant 是一个开源项目，你可以以任何你想要的方式使用它，即使它不受 Home Assistant 团队的官方支持。我们欢迎这些替代性的尝试，并为我们的社区创建了一个提供、分享和共同维护额外文档的场所。"}),`
`,(0,r.jsxs)(e.p,{children:['我们在论坛中新增了一个名为"',(0,r.jsx)(e.a,{href:"https://community.home-assistant.io/c/community-guides/",rel:"noopener noreferrer",target:"_blank",children:"Community Guides"}),'"的版块。每个帖子都会自动变成一篇 wiki 文章，其他成员可以帮助维护，并可以在文章下方直接讨论。这个版块不仅限于安装方法，而是任何指南、操作方法或教程。']}),`
`,(0,r.jsx)(e.p,{children:'我们已经将几篇指南从官方文档迁移到社区指南中。这些指南之前已被标记为"社区提供"的指南，或者是针对极其特定的配置环境。'}),`
`,(0,r.jsxs)(e.h2,{id:"结语",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#结语",children:"#"}),"结语"]}),`
`,(0,r.jsx)(e.p,{children:"今天的博客文章是为了澄清我们对 Supervised 安装的立场，同时也为我们目前正在解决的问题和解决方案提供更多背景信息。清理和整理我们的官方文档是这一过程中的重要第一步。"}),`
`,(0,r.jsx)(e.p,{children:"意识到我们尚未完成每种安装方法的具体细节，你可能仍然想知道你的配置环境今后是否会受到支持。这些细节预计很快会公布。我们无意阻止 Home Assistant 在社区支持的方法下运行。"}),`
`,(0,r.jsx)(e.p,{children:"感谢充满热情的社区，你们发声并对此提供了反馈。我们将在不久的将来分享更多具体细节，敬请期待。"}),`
`,(0,r.jsx)(e.p,{children:"Paulus"})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(t,{...s})}):t(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2020-05-26-installation-methods-and-community-guides-wiki.md"]={toc:[{id:"文档的现状",text:"文档的现状",depth:2},{id:"官方支持的安装方法的定义",text:'"官方支持的安装方法"的定义',depth:2},{id:"受支持的安装方法",text:"受支持的安装方法",depth:2},{id:"社区指南-wiki",text:"社区指南 Wiki",depth:2},{id:"结语",text:"结语",depth:2}],title:"安装方法与社区指南 Wiki",headingTitle:"安装方法与社区指南 Wiki",frontmatter:{title:"安装方法与社区指南 Wiki",description:"概述我们将如何改进文档。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"概述我们将如何改进文档。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},i.d(e,{},{default:d})}}]);