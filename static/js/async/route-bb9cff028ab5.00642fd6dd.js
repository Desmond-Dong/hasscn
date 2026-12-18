"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["w1"],{Sw(s,e,t){t.N(e);var n=t.r("X1"),i=t.r("l"),r=t.r("A");function l(s){let e={a:"a",code:"code",h1:"h1",li:"li",p:"p",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"回顾过去",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#回顾过去",children:"#"}),"回顾过去"]}),`
`,(0,n.jsx)(e.p,{children:"自 Home Assistant 发布以来，你一直能够跟踪房屋的状态。但视图始终仅限于当前状态，而不是过去的状态。今天，我们将通过引入两个全新组件来改变这一点："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"记录器组件（Recorder component），会将每个事件记录到 SQLite 数据库"}),`
`,(0,n.jsx)(e.li,{children:"历史记录组件（History component），会查询并汇总已记录的事件"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"通过加入这一面向过去的视图，我们为房屋状态增加了额外维度。这为未来功能带来了许多全新的可能性。今天发布版本的重点是将记录组件交付给你，让你开始记录并获取一些数据。为了展示正在记录的内容，新增了一个显示你房屋过去 24 小时情况的视图。未来将提供更丰富的工具来探索你的历史记录。"}),`
`,(0,n.jsx)(e.p,{children:"将历史记录添加到用户界面（UI）本身就是一个挑战，因为旧版 UI 不支持便捷导航。因此，为了让本次发布更出色，Home Assistant 也进行了界面焕新。"}),`
`,(0,n.jsxs)(e.p,{children:["历史记录组件将默认对新用户启用。对于现有用户，请运行 ",(0,n.jsx)(e.code,{children:"scripts/update"})," 升级到最新版本，并将 ",(0,n.jsx)(e.code,{children:"[history]"})," 添加到你的 ",(0,n.jsx)(e.code,{children:"home-assistant.conf"})," 文件中。"]}),`
`,(0,n.jsx)(r.P,{type:"note",title:"Note",children:(0,n.jsx)(e.p,{children:`
事件保存在本地数据库中。Google Graphs 用于绘制图表。绘制过程 100% 在你的浏览器中进行——任何时候都不会将数据传输给任何人。`})}),`
`,`
`,(0,n.jsx)(e.p,{children:"跟踪历史记录是 Home Assistant 令人兴奋的下一步，并将为下一代功能提供支持。以下是现在可以构建的一些很酷的功能列表："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"时间机器：探索你房屋在过去任意时间点的状态"}),`
`,(0,n.jsx)(e.li,{children:"智能家居：分析行为并利用它来自动化你的房屋"}),`
`,(0,n.jsx)(e.li,{children:"汇总房屋中不同组件的使用情况"}),`
`]})]})}function c(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(l,{...s})}):l(s)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2015-02-07-looking-at-the-past.md"]={toc:[],title:"回顾过去",headingTitle:"回顾过去",frontmatter:{title:"回顾过去",description:"为 Home Assistant 引入历史记录跟踪。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"为 Home Assistant 引入历史记录跟踪。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},t.d(e,{},{default:c})}}]);