"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["dfk"],{nwU(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l");function l(s){let e={a:"a",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"楼层",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#楼层",children:"#"}),"楼层"]}),`
`,(0,n.jsx)(e.p,{children:"Home Assistant 中的楼层是 区域 的逻辑分组，用于对应您家中的实际楼层。"}),`
`,(0,n.jsx)(e.p,{children:"设备和实体（entity）不能直接分配给楼层，只能分配给区域。楼层可以在 自动化 和 脚本 中用作 动作 的目标。例如，在您上床睡觉时关闭楼下所有灯光。"}),`
`,(0,n.jsxs)(e.h2,{id:"创建楼层",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建楼层",children:"#"}),"创建楼层"]}),`
`,(0,n.jsx)(e.p,{children:"按照以下步骤创建新楼层。"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/areas/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/areas.svg",alt:"Open Settings > Areas, labels & zones in your Home Assistant instance."})})," 并选择 ",(0,n.jsx)(e.strong,{children:"Add"})," > ",(0,n.jsx)(e.strong,{children:"Create floor"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"在对话框中，输入楼层详细信息："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["为楼层输入",(0,n.jsx)(e.strong,{children:"名称"}),"（必填）。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"层级"}),`下，输入楼层级别。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"数字可以为负数。例如，用于地下楼层。"}),`
`,(0,n.jsxs)(e.li,{children:["层级决定了默认的楼层图标。它不会改变楼层的排序。要更改排序，请参阅",(0,n.jsx)(e.a,{href:"#reordering-floors-on-built-in-dashboards",children:"在内置仪表盘上重新排序楼层"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"图标"}),"下，从 ",(0,n.jsx)(e.a,{href:"https://pictogrammers.com/library/mdi/",rel:"noopener noreferrer",target:"_blank",children:"Material Design Icons (MDI)"})," 中选择一个图标。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"区域"}),"下，选择 ",(0,n.jsx)(e.strong,{children:"Add area"})," 以添加位于此楼层的区域。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"别名"}),`下，添加替代名称。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["别名是",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/aliases/index.html",children:"语音助手"}),"用来指代实体、区域或楼层的替代名称。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["选择 ",(0,n.jsx)(e.strong,{children:"Create"}),"。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：新楼层已创建。"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/organizing/create_floor_02.png",alt:"区域页面上的楼层"})}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["您也可以稍后",(0,n.jsx)(e.a,{href:"/home-assistant/docs/organizing/areas/index.html#assigning-areas-to-floors-and-adding-labels",children:"将区域分配给该楼层"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"在内置仪表盘上重新排序楼层",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在内置仪表盘上重新排序楼层",children:"#"}),"在内置仪表盘上重新排序楼层"]}),`
`,(0,n.jsxs)(e.p,{children:["请按照以下步骤在内置仪表盘（例如 ",(0,n.jsx)(e.strong,{children:"概览"}),"、",(0,n.jsx)(e.strong,{children:"灯光"})," 和 ",(0,n.jsx)(e.strong,{children:"安全"}),"）上重新排列楼层和区域。"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/areas/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/areas.svg",alt:"Open Settings > Areas, labels & zones in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[`通过以下方式之一重新排列楼层和区域：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"拖放楼层和区域。"}),`
`,(0,n.jsxs)(e.li,{children:["在楼层旁边，或 ",(0,n.jsx)(e.strong,{children:"其他区域"})," 部分旁边，选择 ",(0,n.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical] > ",(0,n.jsx)(e.strong,{children:"重新排序"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"在对话框中，移动楼层或区域。"}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"删除楼层",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#删除楼层",children:"#"}),"删除楼层"]}),`
`,(0,n.jsx)(e.p,{children:"按照以下步骤删除楼层。分配给楼层的区域将变为未分配状态。使用楼层作为目标的 自动化、脚本 或语音助手将不再工作，因为它们不再有目标。"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/areas/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/areas.svg",alt:"Open Settings > Areas, labels & zones in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在楼层旁边，选择 ",(0,n.jsx)(e.strong,{children:"Menu"})," [mdi:dots-vertical] > ",(0,n.jsx)(e.strong,{children:"Delete floor"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["要确认，请选择 ",(0,n.jsx)(e.strong,{children:"Delete"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：楼层已删除。其区域不再分配给任何楼层。"}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.li,{children:"如果您有使用楼层作为目标的 自动化、脚本 或语音助手，则需要更新它们。"}),`
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(l,{...s})}):l(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Forganizing%2Ffloors.md"]={toc:[{id:"创建楼层",text:"创建楼层",depth:2},{id:"在内置仪表盘上重新排序楼层",text:"在内置仪表盘上重新排序楼层",depth:2},{id:"删除楼层",text:"删除楼层",depth:2}],title:"楼层",headingTitle:"楼层",frontmatter:{title:"楼层",description:"按楼层对区域进行分组 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/docs/organizing/areas/"},{title:"区域"},{docs:"/docs/organizing/"},{docs:"/docs/organizing/labels/"},{title:"标签"},{docs:"/template-functions/#floor"},{title:"在模板中使用楼层"},{docs:"/voice_control/aliases/"},{title:"为语音助手使用楼层别名"}],search:!1},description:"按楼层对区域进行分组 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:t})}}]);