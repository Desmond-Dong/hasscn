"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["r32"],{RuL(s,e,r){r.N(e);var i=r.r("X1"),n=r.r("l");function t(s){let e={a:"a",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"launch-library",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#launch-library",children:"#"}),"Launch Library"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Launch Library"})," 集成 集成提供即将进行的太空飞行的信息，包括下一次计划中的火箭发射、下一次 SpaceX Starship 发射，以及下一个 SpaceX Starship 事件。"]}),`
`,(0,i.jsx)(e.p,{children:"您可以用它在仪表盘上关注下一次发射、在发射即将发生时收到通知，或通过媒体播放器播报即将进行的发射。"}),`
`,(0,i.jsxs)(e.p,{children:["数据来自 The Space Devs 的 ",(0,i.jsx)(e.a,{href:"https://thespacedevs.com/llapi",rel:"noopener noreferrer",target:"_blank",children:"Launch Library 2 API"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"前提条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsx)(e.p,{children:"没有前提条件。该集成使用公开的数据源，因此您无需账户或 API 密钥。"}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 Launch Library service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=launch_library",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=launch_library",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"Launch Library"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"此集成只能添加一次。它提供的是全球下一次发射的信息，而不是针对特定地点或提供商的信息。"}),`
`,(0,i.jsxs)(e.h2,{id:"支持的功能",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsx)(e.p,{children:"该集成会创建以下 传感器 实体："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Next launch（下一次发射）"}),"：下一次即将进行的火箭发射的名称。附加属性显示发射提供商、发射台、设施以及提供商的国家代码。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Launch time（发射时间）"}),"：下一次发射的计划日期和时间。附加属性显示发射窗口的开始和结束时间。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Launch probability（发射概率）"}),"：发射发生的估计概率，以百分比表示。当提供商未提供概率时，此项不可用。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Launch status（发射状态）"}),"：下一次发射的当前状态，例如是否已确认、暂停或正在飞行中。附加属性在存在时显示暂停原因。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Launch mission（发射任务）"}),"：下一次发射的任务名称。附加属性显示任务类型、目标轨道以及任务描述。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Next Starship launch（下一次 Starship 发射）"}),"：下一次 SpaceX Starship 发射的计划日期和时间。附加属性显示任务标题、状态、目标轨道和描述。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Next Starship event（下一个 Starship 事件）"}),"：下一个 SpaceX Starship 事件的计划日期和时间。附加属性显示事件标题、地点、直播链接和描述。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"数据更新",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(e.p,{children:"该集成每小时 轮询 一次 Launch Library 2 API 以获取最新信息。"}),`
`,(0,i.jsxs)(e.h2,{id:"移除集成",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(e.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
`,(0,i.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"设备"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集线器"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"服务"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["要确认，请选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(e.strong,{children:"移除"}),"或",(0,i.jsx)(e.strong,{children:"保留"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(t,{...s})}):t(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Flaunch_library.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Launch Library",headingTitle:"Launch Library",frontmatter:{title:"Launch Library",ha_release:.83,ha_domain:"launch_library",ha_integration_type:"service",ha_category:["News & social media"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@ludeeus","@DurgNomis-drol"],ha_platforms:["diagnostics","sensor"],description:"在 Home Assistant 中集成太空发射信息的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中集成太空发射信息的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:a})}}]);