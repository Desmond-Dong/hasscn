"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["5q"],{fo(e,r,s){s.N(r);var a=s.r("X1"),n=s.r("l");function l(e){let r={a:"a",div:"div",h1:"h1",h2:"h2",iframe:"iframe",li:"li",p:"p",sup:"sup",ul:"ul",...n.R(),...e.components};return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)(r.h1,{id:"lovelace-ui-released",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#lovelace-ui-released",children:"#"}),"Lovelace UI released!"]}),`
`,(0,a.jsxs)(r.p,{children:["今天，我们很高兴地宣布，在过去 8 个月里一直处于测试阶段的新 Lovelace UI，将成为 ",(0,a.jsx)(r.a,{href:"/home-assistant/blog/2019-01-23-release-86/index.html",children:"Home Assistant 0.86"})," 的新默认界面。借助 Lovelace，我们为 Home Assistant 采用了构建用户界面的全新方式。我们不再将您 UI 的外观和风格存储在 configuration.yaml 中，也不再需要为更改而重启。借助 Lovelace，我们将 UI 相关的事务保留在 UI",(0,a.jsx)(r.sup,{children:"1"})," 中，从而解锁了一整套全新的功能："]}),`
`,(0,a.jsxs)(r.ul,{children:[`
`,(0,a.jsxs)(r.li,{children:[(0,a.jsx)(r.a,{href:"/home-assistant/dashboards/alarm-panel/index.html",children:"24 种卡片"}),"，供您随心放置和配置。"]}),`
`,(0,a.jsx)(r.li,{children:"UI 编辑器。一个用于管理 Lovelace UI 的配置界面，编辑卡片时还支持实时预览。"}),`
`,(0,a.jsx)(r.li,{children:"快速。使用静态配置让我们只需构建一次 UI。"}),`
`,(0,a.jsxs)(r.li,{children:[`可定制。
`,(0,a.jsxs)(r.ul,{children:[`
`,(0,a.jsx)(r.li,{children:"卡片拥有众多选项，用于配置数据的呈现方式。"}),`
`,(0,a.jsx)(r.li,{children:"主题；甚至可以针对单个卡片进行设置。"}),`
`,(0,a.jsx)(r.li,{children:"能够覆盖实体的名称和图标。"}),`
`,(0,a.jsx)(r.li,{children:"完全支持来自我们出色社区的自定义卡片。"}),`
`]}),`
`]}),`
`]}),`
`,(0,a.jsxs)(r.div,{className:"videoWrapper",children:[`
`,(0,a.jsx)(r.iframe,{width:"560",height:"315",src:"https://www.youtube.com/embed/XY3R0xI45wA",frameBorder:"0",allowFullScreen:!0}),`
`]}),`
`,(0,a.jsxs)(r.p,{children:["如果您正在阅读本文并想立即体验：我们已更新了 ",(0,a.jsx)(r.a,{href:"https://demo.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant 演示"}),"。它现在包含多个 Lovelace 配置示例。该演示完全可交互，包括配置 UI（可通过右上角的菜单访问）。您也可以通过更新到 Home Assistant 0.86 来访问它。"]}),`
`,(0,a.jsxs)(r.p,{children:["欲深入了解所有新功能，请收听 ",(0,a.jsx)(r.a,{href:"https://hasspodcast.io/ha042/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant 播客的最新一期"}),"，其中包含对来自 Lovelace 团队的 ",(0,a.jsx)(r.a,{href:"https://github.com/zsarnett",rel:"noopener noreferrer",target:"_blank",children:"Zack Arnett"})," 的采访。"]}),`
`,(0,a.jsxs)(r.p,{children:["有关所有不同功能的概览，请查看 ",(0,a.jsx)(r.a,{href:"/home-assistant/dashboards/index.html",children:"Lovelace 文档"}),"。"]}),`
`,(0,a.jsxs)(r.p,{children:[(0,a.jsx)(r.sup,{children:"1"}),"：如果您更喜欢以 YAML 编写仪表盘配置，Home Assistant 还提供了一个可选的 ",(0,a.jsx)(r.a,{href:"/home-assistant/dashboards/dashboards/index.html",children:"YAML 模式"}),"。"]}),`
`,(0,a.jsxs)(r.h2,{id:"迁移到-lovelace",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#迁移到-lovelace",children:"#"}),"迁移到 Lovelace"]}),`
`,(0,a.jsx)(r.p,{children:"您需要做的……就是什么都不用做！如果未进行配置，Lovelace 将使用与旧 UI 相同的算法来构建 UI。"}),`
`,(0,a.jsxs)(r.h2,{id:"历史",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#历史",children:"#"}),"历史"]}),`
`,(0,a.jsx)(r.p,{children:"借助 Lovelace，我们构建了一个基础，它不仅提供了精简而优雅的界面，还将使我们未来能够添加许多令人兴奋的新功能。与旧 UI 的主要区别在于，我们不再在状态机中存储任何与 UI 相关的内容。"}),`
`,(0,a.jsx)(r.p,{children:"Home Assistant 诞生之初，我设计了一种算法，它会自动将可用实体整理到徽章、卡片和标签页中，然后显示在屏幕上。用户希望拥有更多的影响力；因此随着时间的推移，我们添加了许多后端组件和功能，它们的主要甚至唯一目的就是影响 UI 中算法显示和整理实体的方式。"}),`
`,(0,a.jsx)(r.p,{children:"随着这些内容不断增长，我意识到我们走错了方向。不可能存在一种能满足所有需求的算法，而且后端也不应该感知前端的任何内容。后端应该只负责提供实体，而前端应该与用户一起决定如何展示这些内容。"}),`
`,(0,a.jsxs)(r.p,{children:["与此同时，我们还就前端的开发进行了一些讨论。用户希望对显示什么内容、何时显示以及如何显示拥有更多控制权。最终，",(0,a.jsx)(r.a,{href:"https://github.com/andrey-git",rel:"noopener noreferrer",target:"_blank",children:"@andrey-git"})," 为旧界面开发了 Custom UI。这让用户可以随心所欲地进行定制。然而，它仅限于高级用户使用。"]}),`
`,(0,a.jsxs)(r.p,{children:["Lovelace ",(0,a.jsx)(r.a,{href:"https://github.com/home-assistant/architecture/issues/14",rel:"noopener noreferrer",target:"_blank",children:"从一开始"}),'就是为解决这些问题而构建的。初始版本完全摒弃了算法，要求用户将每张卡片都添加到自己的配置中。我们从完全自动化的 UI 变成了什么都没有。我们以"实验性 UI"的名义发布了它，它迅速获得了关注。人们喜爱这种控制能力，以及随意注入自定义卡片或实体行的能力。']}),`
`,(0,a.jsx)(r.p,{children:"高级用户们的热情非常高涨，然而，由于放弃了自动化 UI，我们不再对新手友好。新用户打开 Home Assistant 时，会看到一个空白且未配置的 UI。我们意识到，如果要让 Lovelace 成为默认界面，就必须解决这个问题。"}),`
`,(0,a.jsx)(r.p,{children:"为了解决这个问题，我们重新引入了自动算法。不过，这一次算法生成的是 Lovelace 配置。如果用户不喜欢自动生成的配置，可以接管控制权，并按照自己的喜好进行配置。当您接管控制后，Home Assistant 将不再更新自动生成的配置，从而允许用户修改每一个细节。"}),`
`,(0,a.jsx)(r.p,{children:"为了让配置 UI 尽可能简单，Lovelace UI 允许（自定义）卡片包含配置编辑器。这样，用户就可以快速编辑卡片，同时实时预览会显示更改后的效果。如果卡片（尚）未包含编辑器，用户将看到浏览器中的文本编辑器。"}),`
`,(0,a.jsxs)(r.p,{children:["由于定制和分享定制内容非常方便，我们已经看到围绕 Lovelace 形成了一个庞大的社区。他们在 ",(0,a.jsx)(r.a,{href:"https://www.home-assistant.io/join-chat/",rel:"noopener noreferrer",target:"_blank",children:"我们的聊天室"})," 的 #lovelace 频道中非常活跃，并在 ",(0,a.jsx)(r.a,{href:"https://sharethelove.io/",rel:"noopener noreferrer",target:"_blank",children:"ShareTheLove.io"})," 和 ",(0,a.jsx)(r.a,{href:"https://www.awesome-ha.com/#lovelace-ui",rel:"noopener noreferrer",target:"_blank",children:"Awesome HA 的 Lovelace 版块"})," 上分享作品。"]}),`
`,(0,a.jsxs)(r.h2,{id:"致谢",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#致谢",children:"#"}),"致谢"]}),`
`,(0,a.jsx)(r.p,{children:"Lovelace UI 的开发历时 8 个月，是一项浩大的工程。我们付出了辛勤的努力，并为能够发布第一个版本而感到自豪。如果没有以下 Lovelace 团队现任和前任成员，Lovelace UI 不可能问世："}),`
`,(0,a.jsxs)(r.ul,{children:[`
`,(0,a.jsxs)(r.li,{children:[(0,a.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," / Paulus Schoutsen"]}),`
`,(0,a.jsxs)(r.li,{children:[(0,a.jsx)(r.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"@bramkragten"})," / Bram Kragten"]}),`
`,(0,a.jsx)(r.li,{children:(0,a.jsx)(r.a,{href:"https://github.com/c727",rel:"noopener noreferrer",target:"_blank",children:"@c727"})}),`
`,(0,a.jsxs)(r.li,{children:[(0,a.jsx)(r.a,{href:"https://github.com/ciotlosm",rel:"noopener noreferrer",target:"_blank",children:"@ciotlosm"})," / Marius Ciotloș"]}),`
`,(0,a.jsxs)(r.li,{children:[(0,a.jsx)(r.a,{href:"https://github.com/iantrich",rel:"noopener noreferrer",target:"_blank",children:"@iantrich"})," / Ian Richardson"]}),`
`,(0,a.jsxs)(r.li,{children:[(0,a.jsx)(r.a,{href:"https://github.com/jeradM",rel:"noopener noreferrer",target:"_blank",children:"@jeradM"})," / Jerad Meisner"]}),`
`,(0,a.jsxs)(r.li,{children:[(0,a.jsx)(r.a,{href:"https://github.com/thomasloven",rel:"noopener noreferrer",target:"_blank",children:"@thomasloven"})," / Thomas Lovén"]}),`
`,(0,a.jsxs)(r.li,{children:[(0,a.jsx)(r.a,{href:"https://github.com/zsarnett",rel:"noopener noreferrer",target:"_blank",children:"@zsarnett"})," / Zack Arnett"]}),`
`]}),`
`,(0,a.jsx)(r.p,{children:"我还要感谢社区如此热情地接纳它，构建了大量实用的工具和示例，并互相帮助为自己的家庭创建漂亮的 UI。"}),`
`,(0,a.jsxs)(r.h2,{id:"旧-ui",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#旧-ui",children:"#"}),"旧 UI"]}),`
`,(0,a.jsxs)(r.p,{children:["对大多数用户来说，迁移到 Lovelace 应该是无痛的。如果您遇到问题，请 ",(0,a.jsx)(r.a,{href:"https://github.com/home-assistant/home-assistant-polymer/issues",rel:"noopener noreferrer",target:"_blank",children:"告诉我们"}),"。目前，您仍然可以针对每台设备切换回旧的用户界面，方法是前往 info 开发者工具并按照说明操作。"]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...n.R(),...e.components};return r?(0,a.jsx)(r,{...e,children:(0,a.jsx)(l,{...e})}):l(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2019-01-23-lovelace-released.md"]={toc:[{id:"迁移到-lovelace",text:"迁移到 Lovelace",depth:2},{id:"历史",text:"历史",depth:2},{id:"致谢",text:"致谢",depth:2},{id:"旧-ui",text:"旧 UI",depth:2}],title:"Lovelace UI released!",headingTitle:"Lovelace UI released!",frontmatter:{title:"Lovelace UI released!",description:"经过 8 个月的开发，我们自豪地发布全新的 Lovelace UI。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"经过 8 个月的开发，我们自豪地发布全新的 Lovelace UI。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},s.d(r,{},{default:t})}}]);