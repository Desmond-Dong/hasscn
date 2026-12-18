"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["xbd"],{lkD(e,s,r){r.N(s);var a=r.r("X1"),n=r.r("l");function t(e){let s={a:"a",br:"br",div:"div",em:"em",h1:"h1",h2:"h2",h3:"h3",iframe:"iframe",img:"img",p:"p",...n.R(),...e.components};return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)(s.h1,{id:"home-assistant-中的能源管理",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-中的能源管理",children:"#"}),"Home Assistant 中的能源管理"]}),`
`,(0,a.jsx)(s.p,{children:(0,a.jsxs)(s.em,{children:["TL; DR：我们正在添加能源管理功能，",(0,a.jsx)(s.a,{href:"https://demo.home-assistant.io/#/energy",rel:"noopener noreferrer",target:"_blank",children:"它非常棒"}),"。我们创建了两款用于读取电表的产品：适用于 P1 端口的 ",(0,a.jsx)(s.a,{href:"https://www.slimmelezer.nl",rel:"noopener noreferrer",target:"_blank",children:"SlimmeLezer"})," 和适用于活动指示灯的 ",(0,a.jsx)(s.a,{href:"https://github.com/klaasnicolaas/home-assistant-glow",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Glow"}),"。大多数",(0,a.jsx)(s.a,{href:"/home-assistant/integrations/index.html#energy",children:"现有的能源集成"}),"都已升级以兼容此功能。"]})}),`
`,(0,a.jsx)(s.img,{src:"/home-assistant/images/blog/2021-08-energy/social.png",style:{border:"0",boxShadow:"none"}}),`
`,(0,a.jsx)(s.p,{children:"世界正处于气候危机之中。全球变暖已成为现实，天气也变得越来越难以预测。我们的生活方式需要改变，在各个层面上都需要改变。我担心的是，世界会在不可逆转的损害已经造成之后，才迟迟着手解决气候危机。"}),`
`,(0,a.jsx)(s.p,{children:"因此，我们希望借助 Home Assistant 尽自己的一份力量来应对气候危机，并帮助你也这样做。应对气候危机的一部分，就是确保我们的住宅具有能源效率，并使用低碳能源。"}),`
`,(0,a.jsx)(s.p,{children:"从今天开始，Home Assistant 将正式支持家庭能源管理。我们的能源管理功能将帮助用户监控能源使用情况、向可持续能源过渡并节省开支。"}),`
`,(0,a.jsxs)(s.p,{className:"img",children:[`
`,(0,a.jsx)(s.img,{src:"/home-assistant/images/blog/2021-08-energy/architecture.png",alt:"Diagram how both home automation and energy management use the same data."}),`
家庭自动化和能源管理都建立在了解设备运行状况的基础之上
`]}),`
`,(0,a.jsxs)(s.h2,{id:"能源管理与-home-assistant-的背景",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能源管理与-home-assistant-的背景",children:"#"}),"能源管理与 Home Assistant 的背景"]}),`
`,(0,a.jsx)(s.p,{children:"Bill Gates 最近接受了 Marques Brownlee（MKBHD）的采访，谈到了为什么需要智能住宅来打造智慧城市，以及这一切如何始于家庭中的能源管理。这段采访只有 3 分钟，值得一看："}),`
`,(0,a.jsxs)(s.div,{className:"videoWrapper",children:[`
  `,(0,a.jsx)(s.iframe,{width:"853",height:"480",src:"https://www.youtube-nocookie.com/embed/ccnlAVDXd7k?start=978",frameBorder:"0",allow:"autoplay; encrypted-media",allowFullScreen:!0}),`
`]}),`
`,(0,a.jsx)(s.p,{children:"在能源管理方面，Home Assistant 不会拥有所有答案，至少不会马上拥有。但我们有两个关键优势，使我们成为你进行能源管理的完美平台选择："}),`
`,(0,a.jsxs)(s.p,{children:["第一，我们完全开放。这意味着任何人都可以使用 Home Assistant 的",(0,a.jsx)(s.a,{href:"https://github.com/home-assistant/core",rel:"noopener noreferrer",target:"_blank",children:"源代码"}),"或",(0,a.jsx)(s.a,{href:"https://data.home-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"其收集的数据"}),"，并以此构建任何东西。我们已经看到这种情况正在发生：",(0,a.jsx)(s.a,{href:"https://www.rescoop.eu/",rel:"noopener noreferrer",target:"_blank",children:"欧洲公民能源合作社联合会"}),"正在使用 Home Assistant 构建",(0,a.jsx)(s.a,{href:"https://www.rescoopvpp.eu/blog/presenting-the-cofy-box",rel:"noopener noreferrer",target:"_blank",children:"为社区量身定制的能源管理软件"}),"。我们是一个丰富生态系统的一部分，其中有许多不同的方式，全都与 Home Assistant 相连。"]}),`
`,(0,a.jsx)(s.p,{children:"第二，我们拥有一个充满热情的全球社区，社区成员希望把自己的家打造成最好的样子。这个社区围绕构建和分享自己的软硬件而运转，以实现他们的目标。通过实验和迭代，我们将能够随着时间推移不断改进能源管理，使其符合我们的需求——没有需要讨好的投资者。"}),`
`,(0,a.jsx)(s.p,{children:"说到你的家，Home Assistant 是管理它、弄清楚什么有效什么无效的最佳平台。"}),`
`,`
`,(0,a.jsxs)(s.h2,{id:"能源仪表盘",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能源仪表盘",children:"#"}),"能源仪表盘"]}),`
`,(0,a.jsxs)(s.p,{children:["今天发布的 ",(0,a.jsx)(s.a,{href:"/home-assistant/blog/2021-08-04-release-20218/index.html",children:"Home Assistant Core 2021.8"})," 包含了一个新的能源仪表盘（",(0,a.jsx)(s.a,{href:"https://demo.home-assistant.io/#/energy",rel:"noopener noreferrer",target:"_blank",children:"演示"}),"）。其目标是让用户能够非常轻松地了解自己的能源使用情况。该仪表盘的设计让你可以一目了然地查看今天的用电情况，还可以按小时细分，查看什么时间发生了什么。它还包含一些指标，帮助你了解自己对电网的依赖程度，以及添加储能设备是否能改善你的情况。"]}),`
`,(0,a.jsxs)(s.p,{className:"img",children:[`
`,(0,a.jsx)(s.img,{src:"/home-assistant/images/blog/2021-08-energy/sidebar-widgets.png"}),`
（上图）从不同角度查看你的用电情况，有助于你更好地了解自己的能源使用`,(0,a.jsx)(s.br,{}),`
（下图）能源使用图表按小时显示你从电网使用了多少能源、你生产了多少能源，以及其中多少能源回馈到了电网。
`,(0,a.jsx)(s.img,{src:"/home-assistant/images/blog/2021-08-energy/energy-usage.png"}),`
`]}),`
`,(0,a.jsxs)(s.p,{children:["用户将能够一目了然地看到家中使用了哪些能源。这些信息包括从电网获取的电力的碳强度，这要感谢 ",(0,a.jsx)(s.a,{href:"https://www.electricitymap.org/",rel:"noopener noreferrer",target:"_blank",children:"electricityMap"}),"。"]}),`
`,(0,a.jsxs)(s.p,{children:["如果用户拥有太阳能电池板，他们可以设置 ",(0,a.jsx)(s.a,{href:"https://www.forecast.solar",rel:"noopener noreferrer",target:"_blank",children:"Forecast.Solar"})," 集成，从而一目了然地看到今天的发电量情况。这使用户能够安排何时为电动汽车充电或额外加热水。"]}),`
`,(0,a.jsxs)(s.p,{children:[(0,a.jsx)(s.img,{src:"/home-assistant/images/blog/2021-08-energy/solar-production.png",style:{border:"0",boxShadow:"none"}}),(0,a.jsx)(s.br,{})]}),`
`,(0,a.jsxs)(s.p,{children:["能源管理很复杂，因此我们确保能源设置尽可能简单易用。我们还提供了",(0,a.jsx)(s.a,{href:"/home-assistant/docs/energy/index.html",children:"文档"}),"，进一步解释各种不同的概念。"]}),`
`,(0,a.jsx)(s.p,{children:"用户只需配置自己的用电和发电情况，剩下的就交给 Home Assistant。Home Assistant 可以从任何受支持的硬件（如智能电表、逆变器、CT 钳形表、脉冲监测器和智能插座）获取能源数据。"}),`
`,(0,a.jsxs)(s.p,{className:"img",children:[`
`,(0,a.jsx)(s.img,{src:"/home-assistant/images/blog/2021-08-energy/config-dialogs.png"}),`
配置分为不同的部分。
`]}),`
`,(0,a.jsxs)(s.h2,{id:"硬件",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#硬件",children:"#"}),"硬件"]}),`
`,(0,a.jsxs)(s.p,{children:["Home Assistant 不依赖任何厂商，也不存在厂商锁定。你可以使用任何你想要的硬件。我们已经升级了许多",(0,a.jsx)(s.a,{href:"/home-assistant/integrations/index.html#energy",children:"现有的能源监控集成"}),"，使其可以与能源管理开箱即用。"]}),`
`,(0,a.jsx)(s.p,{children:"除了支持现有集成之外，我们还创建了两个开源硬件项目，帮助你将能源数据接入 Home Assistant。"}),`
`,(0,a.jsxs)(s.h3,{id:"slimme-lezer",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#slimme-lezer",children:"#"}),"Slimme Lezer"]}),`
`,(0,a.jsx)(s.p,{children:"荷兰、比利时和卢森堡的大多数电表上都有一个 P1 端口。该端口提供实时的用电统计数据。"}),`
`,(0,a.jsxs)(s.p,{children:["我们与 ",(0,a.jsx)(s.a,{href:"https://www.zuidwijk.com",rel:"noopener noreferrer",target:"_blank",children:"Marcel Zuidwijk"})," 合作设计并开发了 ",(0,a.jsx)(s.a,{href:"https://www.slimmelezer.nl",rel:"noopener noreferrer",target:"_blank",children:"SlimmeLezer"}),"。这款基于 ",(0,a.jsx)(s.a,{href:"https://esphome.io",rel:"noopener noreferrer",target:"_blank",children:"ESPHome"})," 的产品可以让所有 P1 数据即时在 Home Assistant 中可用。使用 DSMR v5 协议的 P1 端口还可以直接为该设备供电，因此你不需要外部电源。SlimmeLezer 的固件完全开源。"]}),`
`,(0,a.jsx)(s.p,{children:(0,a.jsx)(s.a,{href:"https://www.slimmelezer.nl",rel:"noopener noreferrer",target:"_blank",children:"购买 SlimmeLezer"})}),`
`,(0,a.jsx)(s.p,{children:(0,a.jsx)(s.a,{href:"https://www.github.com/zuidwijk/dsmr/",rel:"noopener noreferrer",target:"_blank",children:"GitHub 上的 SlimmeLezer"})}),`
`,(0,a.jsx)(s.p,{children:(0,a.jsx)(s.img,{src:"/home-assistant/images/docs/energy/slimmelezer.jpg",alt:"SlimmeLezer 连接到智能电表的照片"})}),`
`,(0,a.jsxs)(s.h3,{id:"home-assistant-glow",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-glow",children:"#"}),"Home Assistant Glow"]}),`
`,(0,a.jsx)(s.p,{children:"大多数电表在消耗固定数量的电能时会闪烁一盏小灯。Home Assistant Glow 会监测这盏灯，并将其作为用电传感器接入 Home Assistant。"}),`
`,(0,a.jsxs)(s.p,{children:["Home Assistant Glow 由 ",(0,a.jsx)(s.a,{href:"https://esphome.io",rel:"noopener noreferrer",target:"_blank",children:"ESPHome"})," 驱动。固件和外壳都完全开源，按照随附的指南自己动手制作也相对简单。"]}),`
`,(0,a.jsxs)(s.p,{children:["Home Assistant Glow 由 ",(0,a.jsx)(s.a,{href:"https://github.com/klaasnicolaas",rel:"noopener noreferrer",target:"_blank",children:"Klaas Schoute"})," 设计和开发，是他在 ",(0,a.jsx)(s.a,{href:"https://www.nabucasa.com",rel:"noopener noreferrer",target:"_blank",children:"Nabu Casa"})," 实习期间的工作成果之一。"]}),`
`,(0,a.jsx)(s.p,{children:(0,a.jsx)(s.a,{href:"https://github.com/klaasnicolaas/home-assistant-glow",rel:"noopener noreferrer",target:"_blank",children:"GitHub 上的 Home Assistant Glow"})}),`
`,(0,a.jsx)(s.p,{children:(0,a.jsx)(s.img,{src:"/home-assistant/images/docs/energy/home-assistant-glow.jpg",alt:"Home Assistant Glow 连接到电表的照片"})}),`
`,(0,a.jsxs)(s.h3,{id:"这仅仅是个开始",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#这仅仅是个开始",children:"#"}),"这仅仅是个开始"]}),`
`,(0,a.jsx)(s.p,{children:"今天，我们随 Home Assistant 2021.8 发布了能源管理的第一个版本。我们有许多想法，将在接下来的几个版本中陆续添加。"}),`
`,(0,a.jsxs)(s.p,{children:["如果你有兴趣提供帮助，欢迎随时到",(0,a.jsx)(s.a,{href:"https://www.home-assistant.io/join-chat",rel:"noopener noreferrer",target:"_blank",children:"我们的 Discord 服务器"}),"上的新频道 #devs_energy 看看。"]}),`
`,(0,a.jsxs)(s.h3,{id:"为高级用户带来的新可能",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为高级用户带来的新可能",children:"#"}),"为高级用户带来的新可能"]}),`
`,(0,a.jsxs)(s.p,{children:["每个家庭都不同，每个用户的需求也各不相同。Home Assistant 的能源管理功能是使用现有的 Home Assistant 构建模块创建的：Lovelace 和数据存储。这意味着我们的高级用户可以选择构建自己的仪表盘，并使用能源仪表盘中",(0,a.jsx)(s.a,{href:"/home-assistant/dashboards/energy/index.html",children:"他们喜欢的组件"}),"。"]}),`
`,(0,a.jsxs)(s.p,{children:["除此之外，高级用户还可以使用 Home Assistant 新增的",(0,a.jsx)(s.a,{href:"/home-assistant/dashboards/statistics-graph/index.html",children:"长期统计数据"}),"。这些数据让你可以轻松地长期监控大多数传感器数据，而不仅仅是能源数据。"]}),`
`,(0,a.jsxs)(s.h3,{id:"感谢社区",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#感谢社区",children:"#"}),"感谢社区"]}),`
`,(0,a.jsx)(s.p,{children:"我们的家庭能源管理功能已经开发了六个多月，世界各地许多人和公司都为它的成功做出了贡献。"}),`
`,(0,a.jsx)(s.p,{children:"我们升级了 Home Assistant 存储数据和渲染图表的方式，并改进了许多其他部分。我们还扩展了 ESPHome 中的传感器模型，并添加了新功能，使创建能够与能源管理开箱即用的设备成为可能。这是许多人付出大量努力的成果，我为我们所取得的成就感到非常自豪。"}),`
`,(0,a.jsx)(s.p,{children:"这证明了开源是有效的：当你把一群对某件事充满热情的人聚集在一起时，就能创造出伟大的东西。"}),`
`,(0,a.jsxs)(s.p,{children:["我要特别感谢 ",(0,a.jsx)(s.a,{href:"https://github.com/klaasnicolaas",rel:"noopener noreferrer",target:"_blank",children:"Klaas Schoute"}),"，他在 ",(0,a.jsx)(s.a,{href:"https://www.nabucasa.com",rel:"noopener noreferrer",target:"_blank",children:"Nabu Casa"})," 实习期间启动了最初的研究。他调研了现有的解决方案，创建了自己的解决方案（",(0,a.jsx)(s.a,{href:"https://github.com/klaasnicolaas/home-assistant-glow",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Glow"}),"），对 20 位 Home Assistant 用户进行了深入访谈，创建了仪表盘的最初迭代版本，并将新的数据源集成到 Home Assistant 中（",(0,a.jsx)(s.a,{href:"/home-assistant/integrations/forecast_solar/index.html",children:"forecast.solar"}),"）。谢谢你，Klaas！"]}),`
`,(0,a.jsx)(s.p,{children:(0,a.jsx)(s.img,{src:"/home-assistant/images/blog/2021-08-energy/klaas-prototype.png",alt:"Klaas 的草图之一"})}),`
`,(0,a.jsxs)(s.h3,{id:"支持我们的工作",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持我们的工作",children:"#"}),"支持我们的工作"]}),`
`,(0,a.jsxs)(s.p,{children:["如果你喜欢我们正在做的事情，并希望为我们的工作提供资金支持，请订阅 ",(0,a.jsx)(s.a,{href:"https://www.nabucasa.com",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Link"}),"（前身为 Home Assistant Cloud）。"]})]})}function i(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,a.jsx)(s,{...e,children:(0,a.jsx)(t,{...e})}):t(e)}i.__RSPRESS_PAGE_META={},i.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2021-08-04-home-energy-management.md"]={toc:[{id:"能源管理与-home-assistant-的背景",text:"能源管理与 Home Assistant 的背景",depth:2},{id:"能源仪表盘",text:"能源仪表盘",depth:2},{id:"硬件",text:"硬件",depth:2},{id:"slimme-lezer",text:"Slimme Lezer",depth:3},{id:"home-assistant-glow",text:"Home Assistant Glow",depth:3},{id:"这仅仅是个开始",text:"这仅仅是个开始",depth:3},{id:"为高级用户带来的新可能",text:"为高级用户带来的新可能",depth:3},{id:"感谢社区",text:"感谢社区",depth:3},{id:"支持我们的工作",text:"支持我们的工作",depth:3}],title:"Home Assistant 中的能源管理",headingTitle:"Home Assistant 中的能源管理",frontmatter:{title:"Home Assistant 中的能源管理",description:"监控您的能源使用情况，转向可持续能源并节省开支。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"监控您的能源使用情况，转向可持续能源并节省开支。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},r.d(s,{},{default:i})}}]);