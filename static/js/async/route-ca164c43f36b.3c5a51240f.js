"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["hs"],{Pr(s,e,t){t.N(e);var i=t.r("X1"),n=t.r("l");function a(s){let e={a:"a",em:"em",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"100000-installations-in-analytics",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#100000-installations-in-analytics",children:"#"}),"100,000 installations in analytics!"]}),`
`,(0,i.jsx)(e.img,{src:"/home-assistant/images/blog/2021-11-analytics/social.png",style:{border:"0",boxShadow:"none"}}),`
`,(0,i.jsxs)(e.p,{children:["今天，",(0,i.jsx)(e.a,{href:"https://analytics.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Analytics"})," 迎来了一个重要的里程碑：已有 100,000 位用户选择加入！"]}),`
`,(0,i.jsx)(e.p,{children:"这是一件大事，因为该功能默认并不启用，需要用户主动选择加入，而且 Home Assistant Analytics 去年四月才刚刚上线。我们在发布博客文章和直播中宣传过它，但从未在界面上反复提醒现有用户。新用户则会在引导流程中被询问是否选择加入。"}),`
`,(0,i.jsx)(e.p,{children:"这 100,000 个安装并不是 Home Assistant 用户的总数。事实上，我们并不知道安装总数，因为 Home Assistant 从设计上就注重隐私。我们估计，实际安装数量是选择加入分析的用户数的 4-5 倍。"}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsxs)(e.em,{children:["如需查看本文中图表的最新版本，请访问 ",(0,i.jsx)(e.a,{href:"https://analytics.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Analytics"})]})}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.img,{src:"/home-assistant/images/blog/2021-11-analytics/active-installations.png",alt:"折线图，显示活跃安装数随时间增长，达到 100000 个安装。"})}),`
`,`
`,(0,i.jsxs)(e.h2,{id:"我们为什么要收集数据",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我们为什么要收集数据",children:"#"}),"我们为什么要收集数据"]}),`
`,(0,i.jsx)(e.p,{children:"首先最好说明一下，为什么我们允许用户选择加入并与我们分享一些数据。"}),`
`,(0,i.jsx)(e.p,{children:"物联网产品的制造商生活在他们自己的世界里，我们在其中几乎没有存在感。我们不参加 CES 或其他贸易展会。相反，制造商看到我们是开源项目，就以为用户群体很小。他们认为，与 Home Assistant 及其他平台集成的能力不足以带来足够的利润，因而不愿投入资源添加必要的 API 来实现集成。"}),`
`,(0,i.jsx)(e.p,{children:"借助 Home Assistant Analytics 收集的数据，我们可以证明，提供 API 能够在全球范围内拓展他们的市场。"}),`
`,(0,i.jsxs)(e.p,{className:"img",children:[`
`,(0,i.jsx)(e.img,{src:"/home-assistant/images/blog/2021-11-analytics/onboarding-analytics.png"}),`
Home Assistant 引导流程中的分析页面截图
`]}),`
`,(0,i.jsxs)(e.h2,{id:"人们如何运行-home-assistant",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#人们如何运行-home-assistant",children:"#"}),"人们如何运行 Home Assistant"]}),`
`,(0,i.jsx)(e.p,{children:"收集的数据还能让我们这些 Home Assistant 开发者了解 Home Assistant 的安装方式，以及我们应该改进哪些方面。正如你在安装方式细分中所看到的，操作系统安装类型遥遥领先，是最受欢迎的。这很合理，因为它是我们推荐的安装类型，也是最易于使用的。它提供完整的 Home Assistant 体验，并且可以完全通过用户界面进行管理。无需文本编辑器、Linux 经验或计算机科学学位。"}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.img,{src:"/home-assistant/images/blog/2021-11-analytics/installation-types.png",alt:"安装类型的饼图。操作系统占 66.9%。容器占 17.9%。Supervised 占 10.2%。Core 占 5%。"})}),`
`,(0,i.jsx)(e.p,{children:"下面的硬件板细分仅适用于操作系统安装类型。Raspberry Pi 系列设备是运行 Home Assistant 最受欢迎的方式，其次是在虚拟机中运行。在虚拟机中运行 Home Assistant 之所以流行，是因为对于家中已有服务器的用户来说，这是我们推荐的方式。"}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.img,{src:"/home-assistant/images/blog/2021-11-analytics/board-breakdown.png",alt:"显示所用硬件板的饼图。Raspberry Pi 4 占 38.8%（32 位和 64 位合计）。虚拟机占 32.9%。"})}),`
`,(0,i.jsxs)(e.h2,{id:"追踪更新情况",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#追踪更新情况",children:"#"}),"追踪更新情况"]}),`
`,(0,i.jsx)(e.p,{children:"我们花费了大量时间，确保更新 Home Assistant Core 和 Home Assistant Operating System 都十分简单。更新的便捷性非常重要，因为当出现严重错误或安全问题时，用户应该能够放心地按下更新按钮。"}),`
`,(0,i.jsx)(e.p,{children:"Home Assistant 只需在界面中单击一下即可更新，如果更新失败或系统随后无法上线，则会自动回滚。这让我们的用户有信心进行更新，从每月新版本发布后用户更新的速度中也能看出这一点："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.img,{src:"/home-assistant/images/blog/2021-11-analytics/version-history.png",alt:"version-history"})}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.img,{src:"/home-assistant/images/blog/2021-11-analytics/os-breakdown.png",alt:"os-breakdown"})}),`
`,(0,i.jsxs)(e.h2,{id:"世界各地的-home-assistant",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#世界各地的-home-assistant",children:"#"}),"世界各地的 Home Assistant"]}),`
`,(0,i.jsx)(e.p,{children:"我们的目标是让注重隐私的智能家居成为每个人、在任何地方都可行的选择。这就是为什么 Home Assistant 免费且开源，被翻译成 60 种不同的语言，也是为什么我们与来自世界各地的产品集成，而不仅仅是那些大到足以进军美国或欧洲的产品。"}),`
`,(0,i.jsxs)(e.p,{children:["正如你在地图上所看到的，我们的足迹遍布全球。有些国家只有少数用户，例如尼泊尔有 13 个安装。然而，对于开源项目来说，我们只需要 1 位贡献者帮助把用户界面翻译成他们的母语，就能让该语言的使用者更容易使用。想了解更多关于帮助翻译 Home Assistant 的信息，请",(0,i.jsx)(e.a,{href:"https://developers.home-assistant.io/docs/translations",rel:"noopener noreferrer",target:"_blank",children:"查阅文档"}),"。"]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.img,{src:"/home-assistant/images/blog/2021-11-analytics/map.png",alt:"按各国 Home Assistant 用户数量着色的世界地图"})}),`
`,(0,i.jsxs)(e.h2,{id:"集成",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成",children:"#"}),"集成"]}),`
`,(0,i.jsx)(e.p,{children:"用户可以选择加入多个级别的分析。基础级别是关于你如何运行 Home Assistant，但你也可以分享你使用了哪些集成。"}),`
`,(0,i.jsx)(e.p,{children:"当用户浏览各种集成时，这些数据会呈现在 Home Assistant 网站上。它有时会突出显示某些实现了自身用途但受众不大的集成，例如都柏林公交时刻表的集成："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.img,{src:"/home-assistant/images/blog/2021-11-analytics/dublin-bus-stats.png",alt:"dublin-bus-stats"})}),`
`,(0,i.jsx)(e.p,{children:"不过，当然更有意思的是最受欢迎的集成。我总是惊讶于 MQTT 在这份榜单上的排名如此之高，也很高兴看到 ESPHome 表现如此出色。"}),`




























































`,(0,i.jsxs)(e.table,{children:[(0,i.jsx)(e.thead,{children:(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.th,{children:"排名"}),(0,i.jsx)(e.th,{children:"集成"}),(0,i.jsx)(e.th,{children:"安装数"})]})}),(0,i.jsxs)(e.tbody,{children:[(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"1"}),(0,i.jsxs)(e.td,{children:[(0,i.jsx)(e.img,{src:"https://brands.home-assistant.io/_/ffmpeg/icon.png",height:"32",style:{border:"0",boxShadow:"0"}})," ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/ffmpeg/index.html",children:"FFmpeg"})]}),(0,i.jsx)(e.td,{children:"35151 (43.5 %)"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"2"}),(0,i.jsxs)(e.td,{children:[(0,i.jsx)(e.img,{src:"https://brands.home-assistant.io/_/cast/icon.png",height:"32",style:{border:"0",boxShadow:"0"}})," ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/cast/index.html",children:"Google Cast"})]}),(0,i.jsx)(e.td,{children:"33252 (41.2 %)"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"3"}),(0,i.jsxs)(e.td,{children:[(0,i.jsx)(e.img,{src:"https://brands.home-assistant.io/_/mqtt/icon.png",height:"32",style:{border:"0",boxShadow:"0"}})," ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/mqtt/index.html",children:"MQTT"})]}),(0,i.jsx)(e.td,{children:"30338 (37.5 %)"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"4"}),(0,i.jsxs)(e.td,{children:[(0,i.jsx)(e.img,{src:"https://brands.home-assistant.io/_/upnp/icon.png",height:"32",style:{border:"0",boxShadow:"0"}})," ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/upnp/index.html",children:"UPnP/IGD"})]}),(0,i.jsx)(e.td,{children:"22771 (28.2 %)"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"5"}),(0,i.jsxs)(e.td,{children:[(0,i.jsx)(e.img,{src:"https://brands.home-assistant.io/_/google_assistant/icon.png",height:"32",style:{border:"0",boxShadow:"0"}})," ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/google_assistant/index.html",children:"Google Assistant"})]}),(0,i.jsx)(e.td,{children:"16422 (20.3 %)"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"6"}),(0,i.jsxs)(e.td,{children:[(0,i.jsx)(e.img,{src:"https://brands.home-assistant.io/_/esphome/icon.png",height:"32",style:{border:"0",boxShadow:"0"}})," ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/esphome/index.html",children:"ESPHome"})]}),(0,i.jsx)(e.td,{children:"14315 (17.7 %)"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"7"}),(0,i.jsxs)(e.td,{children:[(0,i.jsx)(e.img,{src:"https://brands.home-assistant.io/_/homekit/icon.png",height:"32",style:{border:"0",boxShadow:"0"}})," ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/homekit/index.html",children:"HomeKit"})]}),(0,i.jsx)(e.td,{children:"13705 (17.0 %)"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"8"}),(0,i.jsxs)(e.td,{children:[(0,i.jsx)(e.img,{src:"https://brands.home-assistant.io/_/hue/icon.png",height:"32",style:{border:"0",boxShadow:"0"}})," ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/hue/index.html",children:"Philips Hue"})]}),(0,i.jsx)(e.td,{children:"12592 (15.6 %)"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"9"}),(0,i.jsxs)(e.td,{children:[(0,i.jsx)(e.img,{src:"https://brands.home-assistant.io/_/system_monitor/icon.png",height:"32",style:{border:"0",boxShadow:"0"}})," System Monitor"]}),(0,i.jsx)(e.td,{children:"12110 (15.0 %)"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"10"}),(0,i.jsxs)(e.td,{children:[(0,i.jsx)(e.img,{src:"https://brands.home-assistant.io/_/spotify/icon.png",height:"32",style:{border:"0",boxShadow:"0"}})," ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/spotify/index.html",children:"Spotify"})]}),(0,i.jsx)(e.td,{children:"11533 (14.3 %)"})]})]})]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsxs)(e.em,{children:["完整列表请参见 ",(0,i.jsx)(e.a,{href:"https://analytics.home-assistant.io/#integrations",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Analytics"}),"。"]})}),`
`,(0,i.jsx)(e.p,{children:"我们发现，提供自动发现的集成表现非常好。这很合理，因为一旦被发现，我们就会提示用户进行设置："}),`
`,(0,i.jsxs)(e.p,{className:"img",children:[`
`,(0,i.jsx)(e.img,{src:"/home-assistant/images/blog/2021-11-analytics/onboarding-discovery.png"}),`
Home Assistant 引导流程中设置集成的截图
`]}),`
`,(0,i.jsxs)(e.h2,{id:"统计数据",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#统计数据",children:"#"}),"统计数据"]}),`
`,(0,i.jsx)(e.p,{children:"你还可以分享关于你安装的一些基本统计数据，例如你有多少状态和用户。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"平均自动化数量：24"}),`
`,(0,i.jsx)(e.li,{children:"平均集成数量：74"}),`
`,(0,i.jsx)(e.li,{children:"平均已安装附加组件数量：7.01"}),`
`,(0,i.jsx)(e.li,{children:"平均实体数量：204"}),`
`,(0,i.jsx)(e.li,{children:"平均用户数量：1.87"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"看到 Home Assistant 中使用的集成和实体数量如此之高，令人印象深刻。我们的用户真的很热爱家庭自动化！"}),`
`,(0,i.jsxs)(e.h2,{id:"选择加入分析吧",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择加入分析吧",children:"#"}),"选择加入分析吧！"]}),`
`,(0,i.jsx)(e.p,{children:"如果你还没有加入，请点击下方按钮选择加入 Home Assistant Analytics，帮助我们和制造商更好地了解我们的影响力。"}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/general/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/general.svg",alt:"Open Settings > System > General in your Home Assistant instance."})})})]})}function r(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(a,{...s})}):a(s)}r.__RSPRESS_PAGE_META={},r.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2021-11-12-100k-analytics.md"]={toc:[{id:"我们为什么要收集数据",text:"我们为什么要收集数据",depth:2},{id:"人们如何运行-home-assistant",text:"人们如何运行 Home Assistant",depth:2},{id:"追踪更新情况",text:"追踪更新情况",depth:2},{id:"世界各地的-home-assistant",text:"世界各地的 Home Assistant",depth:2},{id:"集成",text:"集成",depth:2},{id:"统计数据",text:"统计数据",depth:2},{id:"选择加入分析吧",text:"选择加入分析吧！",depth:2}],title:"100,000 installations in analytics!",headingTitle:"100,000 installations in analytics!",frontmatter:{title:"100,000 installations in analytics!",description:"我们的自愿启用分析功能已达成首个里程碑：10 万用户。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"我们的自愿启用分析功能已达成首个里程碑：10 万用户。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},t.d(e,{},{default:r})}}]);