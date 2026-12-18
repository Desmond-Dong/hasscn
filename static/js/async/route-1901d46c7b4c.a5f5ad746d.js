"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["n0"],{R6t(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l"),t=i.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"mta-new-york-city-transit",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mta-new-york-city-transit",children:"#"}),"MTA New York City Transit"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"MTA New York City Transit"})," 集成使用来自",(0,r.jsx)(e.a,{href:"https://new.mta.info/",rel:"noopener noreferrer",target:"_blank",children:"大都会运输署（MTA）"}),"的 GTFS-RT 数据，为纽约市交通线路提供实时的地铁和公交到站预测。"]}),`
`,(0,r.jsxs)(e.h2,{id:"前提条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"地铁追踪"}),"：无需 API 密钥。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"公交追踪"}),"：需要 ",(0,r.jsx)(e.a,{href:"https://bustime.mta.info/wiki/Developers/Index",rel:"noopener noreferrer",target:"_blank",children:"MTA Bus Time API 密钥"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 MTA New York City Transit service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=mta",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["转到 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[`在右下角，选择
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=mta",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"MTA New York City Transit"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"API key"})}),"：您的 MTA Bus Time API 密钥。公交追踪必需，仅追踪地铁时可选。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"添加地铁站",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加地铁站",children:"#"}),"添加地铁站"]}),`
`,(0,r.jsx)(e.p,{children:"要添加地铁到站传感器："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择 ",(0,r.jsx)(e.strong,{children:"MTA New York City Transit"})," 集成。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"Add subway stop"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"从下拉菜单中选择要监控的地铁线路。"}),`
`,(0,r.jsx)(e.li,{children:"选择车站和方向（以 N/S 后缀表示北行/南行）。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"添加公交站",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加公交站",children:"#"}),"添加公交站"]}),`
`,(0,r.jsx)(e.p,{children:"要添加公交到站传感器："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择 ",(0,r.jsx)(e.strong,{children:"MTA New York City Transit"})," 集成。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"Add bus stop"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["输入公交线路（例如 ",(0,r.jsx)(e.code,{children:"M15"}),"、",(0,r.jsx)(e.code,{children:"B46"}),"、",(0,r.jsx)(e.code,{children:"Q10"}),"）。"]}),`
`,(0,r.jsx)(e.li,{children:"从列表中选择车站。每个车站都附带方向信息。"}),`
`]}),`
`,(0,r.jsx)(t.P,{type:"note",title:"Note",children:(0,r.jsx)(e.p,{children:`
公交追踪需要 API 密钥。如果您在初始设置时未提供，则在尝试添加公交站时会提示您输入。`})}),`
`,(0,r.jsxs)(e.h2,{id:"支持的功能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsx)(e.p,{children:"该集成会为每个车站创建一个设备，包含 9 个传感器，覆盖接下来的 3 班即将到站的车辆。"}),`
`,(0,r.jsxs)(e.h3,{id:"传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsx)(e.p,{children:"对于接下来的 3 班到站车辆，将创建以下传感器："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Arrival"}),"：显示预测到达时间的时间戳传感器。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Arrival destination"}),"：列车或公交车的最终目的地。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Arrival route"}),"：列车或公交车的线路标识。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"定义自定义轮询间隔",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#定义自定义轮询间隔",children:"#"}),"定义自定义轮询间隔"]}),`
`,(0,r.jsx)(e.p,{children:"如果您想定义设备轮询数据的特定时间间隔，可以禁用默认的轮询间隔，并创建自己的轮询自动化。"}),`
`,(0,r.jsx)(e.p,{children:"要关闭默认轮询并创建自己的轮询自动化，请按照以下步骤操作："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，并选择您的集成。"]}),`
`,(0,r.jsxs)(e.li,{children:["在集成条目上，选择三个点 [mdi:dots-vertical] 菜单，然后选择",(0,r.jsx)(e.strong,{children:"系统选项"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["关闭",(0,r.jsx)(e.strong,{children:"启用变更轮询"}),"，然后选择",(0,r.jsx)(e.strong,{children:"更新"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"如果 Home Assistant 要求您重启，请重启它。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，并选择",(0,r.jsx)(e.strong,{children:"创建自动化"})," > ",(0,r.jsx)(e.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"添加您希望轮询数据时的触发器和条件。"}),`
`,(0,r.jsxs)(e.li,{children:["选择",(0,r.jsx)(e.strong,{children:"添加动作"}),"，选择",(0,r.jsx)(e.strong,{children:"按类型"}),"，选择",(0,r.jsx)(e.strong,{children:"执行动作"}),"，然后选择",(0,r.jsx)(e.strong,{children:"执行动作"}),"旁边的 ",(0,r.jsx)(e.strong,{children:"+"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"动作"}),"下，搜索并选择",(0,r.jsx)(e.a,{href:"/home-assistant/actions/homeassistant.update_entity/index.html",children:(0,r.jsx)(e.strong,{children:"更新实体"})}),"动作。"]}),`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"要更新的实体"}),`下，选择您想要轮询的实体。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"您只能选择实体。不支持区域、设备和标签。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["选择",(0,r.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"许多集成最多每 10 秒更新一次数据。如果您更频繁地轮询，Home Assistant 会等到 10 秒过后才会再次更新数据。"}),`
`,(0,r.jsx)(e.p,{children:"默认的 轮询间隔为 30 秒。"}),`
`,(0,r.jsxs)(e.h2,{id:"数据更新",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(e.p,{children:"该集成每 30 秒 轮询一次 MTA 的实时数据源。"}),`
`,(0,r.jsxs)(e.h2,{id:"移除集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(e.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
`,(0,r.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,r.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"设备"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集线器"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"服务"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["要确认，请选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,r.jsx)(e.strong,{children:"移除"}),"或",(0,r.jsx)(e.strong,{children:"保留"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,r.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function h(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(a,{...s})}):a(s)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fmta.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"添加地铁站",text:"添加地铁站",depth:2},{id:"添加公交站",text:"添加公交站",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"定义自定义轮询间隔",text:"定义自定义轮询间隔",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"MTA New York City Transit",headingTitle:"MTA New York City Transit",frontmatter:{title:"MTA New York City Transit",ha_release:2026.3,ha_domain:"mta",ha_integration_type:"service",ha_category:["Public transport"],ha_iot_class:"Cloud Polling",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@OnFreund"],ha_platforms:["sensor"],description:"关于如何在 Home Assistant 中集成纽约市地铁和公交实时到站信息的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中集成纽约市地铁和公交实时到站信息的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:h})}}]);