"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["hne"],{qh(s,e,r){r.N(e);var i=r.r("X1"),n=r.r("l"),t=r.r("A");function d(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"risco",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#risco",children:"#"}),"Risco"]}),`
`,(0,i.jsx)(e.p,{children:"此集成通过以下两种方式之一连接 Risco 报警主机："}),`
`,(0,i.jsxs)(e.h2,{id:"risco-云端推荐",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#risco-云端推荐",children:"#"}),"Risco 云端（推荐）"]}),`
`,(0,i.jsxs)(e.p,{children:["该集成将通过 ",(0,i.jsx)(e.a,{href:"https://riscocloud.com/",rel:"noopener noreferrer",target:"_blank",children:"Risco Cloud"}),` 连接您的报警主机。
这种方式配置最简单，支持范围广，但基于云端，且需要轮询。`]}),`
`,(0,i.jsx)(t.P,{type:"important",title:"Important",children:(0,i.jsx)(e.p,{children:`
自 2021 年 1 月起，Risco 对其云功能的使用开始收费。`})}),`
`,(0,i.jsx)(t.P,{type:"tip",title:"Tip",children:(0,i.jsx)(e.p,{children:`
建议在 Risco 应用/网站中使用普通（非所有者）账户，并在集成中使用另一个不同的普通账户。Risco 对不同用户的并发使用有限制，尤其是当他们的权限级别不同时。`})}),`
`,(0,i.jsx)(e.p,{children:`将根据类别（Status、Alarm、Trouble 和 Other）创建 4 个传感器来存储事件。每个传感器
以事件时间戳作为状态，并在属性中包含其他事件信息。`}),`
`,(0,i.jsx)(e.p,{children:"如果您有多个站点，则只会使用第一个站点。"}),`
`,(0,i.jsxs)(e.h2,{id:"本地",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#本地",children:"#"}),"本地"]}),`
`,(0,i.jsx)(e.p,{children:`该集成将在本地连接您的系统。
不依赖云端，更新即时，但设置更复杂。
您需要系统的面板访问码（默认为 5678），此访问码与安装商/分包安装商码不同，对于较旧的型号，
您可能需要将系统与云端断开连接，或者设置一个代理，使您可以同时通过本地和云端连接。`}),`
`,(0,i.jsxs)(e.p,{children:["本地版本的集成不支持事件和 ",(0,i.jsx)(e.code,{children:"arming"})," 状态，但会为每个防区提供一个额外的二进制传感器（带有 ",(0,i.jsx)(e.code,{children:"_alarmed"})," 后缀），用于指示该防区当前是否正在触发报警。"]}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 Risco integration 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=risco",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["转到 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[`在右下角，选择
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=risco",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"Risco"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,i.jsxs)(e.p,{children:["您可以在集成面板中相应框内点击 ",(0,i.jsx)(e.strong,{children:"Options"})," 来配置其他行为："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Require pin code to arm"})}),"：勾选后，通过 Home Assistant 布防时需要输入您的 PIN 码。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Require pin code to disarm"})}),"：勾选后，通过 Home Assistant 撤防时需要输入您的 PIN 码。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Maximum concurrent requests in Risco local"})}),"：数值越低，集成加载越慢。数值越高可能导致错误。仅在使用本地模式时可用。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:`除了这些选项之外，您还可以在 Home Assistant 报警状态与 Risco 布防模式之间定义自定义映射。
这是可选的，除非您使用分组布防，否则默认映射可能是最佳选择。
这是一个双向映射，意味着您可以映射：`}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"当 Risco 以特定模式布防时，您的分区实体将报告的 Home Assistant 状态。"}),`
`,(0,i.jsx)(e.li,{children:"从 Home Assistant 使用其某种模式布防时使用哪种布防模式。请注意，在此步骤中，您只能选择在上一步中相互映射的组合。"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"默认映射："}),`

































`,(0,i.jsxs)(e.table,{children:[(0,i.jsx)(e.thead,{children:(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.th,{children:"Risco 布防模式"}),(0,i.jsx)(e.th,{children:"Home Assistant 状态"})]})}),(0,i.jsxs)(e.tbody,{children:[(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"Arm (AWAY)"}),(0,i.jsx)(e.td,{children:"Armed Away"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"Partial Arm (STAY)"}),(0,i.jsx)(e.td,{children:"Armed Home"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"Group A"}),(0,i.jsx)(e.td,{children:"Armed Home"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"Group B"}),(0,i.jsx)(e.td,{children:"Armed Home"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"Group C"}),(0,i.jsx)(e.td,{children:"Armed Home"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"Group D"}),(0,i.jsx)(e.td,{children:"Armed Home"})]})]})]}),`
`,(0,i.jsx)(e.p,{children:"反向映射："}),`

















`,(0,i.jsxs)(e.table,{children:[(0,i.jsx)(e.thead,{children:(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.th,{children:"Home Assistant 模式"}),(0,i.jsx)(e.th,{children:"Risco 布防模式"})]})}),(0,i.jsxs)(e.tbody,{children:[(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"Arm Away"}),(0,i.jsx)(e.td,{children:"Arm"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"Arm Home"}),(0,i.jsx)(e.td,{children:"Partial Arm"})]})]})]}),`
`,(0,i.jsxs)(e.h2,{id:"支持的平台",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的平台",children:"#"}),"支持的平台"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/alarm_control_panel/index.html",children:"报警控制面板"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/binary_sensor/index.html",children:"二进制传感器"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/sensor/index.html",children:"传感器"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/switch/index.html",children:"开关"})}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"动作列表",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"数据更新",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(e.p,{children:"通过 Risco Cloud 连接时，该集成每 30 秒轮询一次云端获取报警状态，每 60 秒获取一次事件。本地连接则会在事件发生时从面板接收更新。"})]})}function h(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(d,{...s})}):d(s)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Frisco.md"]={toc:[{id:"risco-云端推荐",text:"Risco 云端（推荐）",depth:2},{id:"本地",text:"本地",depth:2},{id:"配置",text:"配置",depth:2},{id:"选项",text:"选项",depth:2},{id:"支持的平台",text:"支持的平台",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"数据更新",text:"数据更新",depth:2}],title:"Risco",headingTitle:"Risco",frontmatter:{title:"Risco",ha_release:.115,ha_domain:"risco",ha_category:["Alarm systems"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@OnFreund"],ha_platforms:["alarm_control_panel","binary_sensor","sensor","switch"],description:"通过 Risco Cloud 将 Risco 报警主机集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"通过 Risco Cloud 将 Risco 报警主机集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:h})}}]);