"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["d"],{b6Z(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),t=r.r("A");function a(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"tado",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#tado",children:"#"}),"Tado"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Tado"})," 集成 平台用作 ",(0,n.jsx)(s.a,{href:"https://my.tado.com/",rel:"noopener noreferrer",target:"_blank",children:"my.tado.com"})," 网站的接口。"]}),`
`,(0,n.jsx)(s.p,{children:"Home Assistant 目前支持以下设备类型："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"二进制传感器（Binary sensor）- 用于地理区域（zone）的一些附加信息。"}),`
`,(0,n.jsx)(s.li,{children:"温控（Climate）- 用于每个 Tado 地理区域。"}),`
`,(0,n.jsx)(s.li,{children:"热水器（Water heater）- 用于热水器地理区域。"}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#presence-detection",children:"在线检测"})}),`
`,(0,n.jsx)(s.li,{children:"传感器（Sensor）- 用于地理区域的一些附加信息。"}),`
`,(0,n.jsx)(s.li,{children:"天气（Weather）- 用于 Tado 家庭所在位置的当前天气信息。"}),`
`,(0,n.jsx)(s.li,{children:"开关（Switch）- 用于控制受支持设备的童锁。"}),`
`,(0,n.jsx)(s.li,{children:"选择（Select）- 用于选择为某个地理区域服务的供暖回路。"}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["Tado 温控器是联网温控器。",(0,n.jsx)(s.a,{href:"https://my.tado.com/",rel:"noopener noreferrer",target:"_blank",children:"my.tado.com"})," 上有一个非官方 API，其网站以及本组件都在使用该 API。"]}),`
`,(0,n.jsxs)(s.p,{children:["它目前支持显示当前温度、设定温度和当前运行模式。运行模式可以设置为手动、自动和关闭。如果不再有用户在家，所有 Tado 地理区域都会显示离家状态（仅限 Tado Auto-Assist）。相关步骤请参阅",(0,n.jsx)(s.a,{href:"#changing-the-presence-mode",children:"更改在家模式"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Tado hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=tado",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["转到 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[`在右下角，选择
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=tado",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Tado"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"连接-tado",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#连接-tado",children:"#"}),"连接 Tado"]}),`
`,(0,n.jsxs)(s.p,{children:["自 ",(0,n.jsx)(s.strong,{children:"2025 年 3 月 21 日"}),"起，Tado 更改了身份验证方式。这意味着需要执行以下几个额外步骤才能登录："]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"设置此集成时，集成会生成一个“设备代码”（Device Code），并提供一个指向 Tado 身份验证服务器的 URL。"}),`
`,(0,n.jsx)(s.li,{children:"访问该 URL 并确认“设备代码”（通常它会自动复制）。"}),`
`,(0,n.jsx)(s.li,{children:"按照步骤登录并验证您的账户。"}),`
`,(0,n.jsx)(s.li,{children:"身份验证完成后，返回 Home Assistant。等待几秒钟让加载界面完成。现在您已连接到 Tado！"}),`
`]}),`
`,(0,n.jsxs)(t.P,{type:"important",title:"Important",children:[(0,n.jsxs)(s.p,{children:[`
自 `,(0,n.jsx)(s.strong,{children:"2026 年 1 月 1 日"}),"起，Tado 对 API 实施了严格的速率限制。该速率限制基于每日配额，且因订阅类型而异。如果受到影响，Tado 集成将无法进行身份验证和/或接收新数据。这将导致集成无法正常工作。重置时间为欧洲中部时间（CET）12:00。"]}),(0,n.jsxs)(s.p,{children:["建议根据您的需要使用",(0,n.jsx)(s.a,{href:"#defining-a-custom-polling-interval",children:"自定义轮询间隔"}),"。"]})]}),`
`,(0,n.jsxs)(s.h3,{id:"迁移到新的身份验证方式",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#迁移到新的身份验证方式",children:"#"}),"迁移到新的身份验证方式"]}),`
`,(0,n.jsxs)(s.p,{children:["默认情况下，当需要使用新的登录方式进行重新身份验证时，集成会检测到并提示重新身份验证操作。请按照",(0,n.jsx)(s.a,{href:"#connect-with-tado",children:"连接 Tado"})," 中描述的步骤操作。"]}),`
`,(0,n.jsxs)(s.h2,{id:"不支持的设备类型",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的设备类型",children:"#"}),"不支持的设备类型"]}),`
`,(0,n.jsxs)(s.p,{children:["新的 Tado X 设备不受此集成支持。Tado X 使用不同的 API，而 Tado 不允许第三方访问该 API，因此无法添加云端支持。要在 Home Assistant 中使用 Tado X 设备，请通过 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/matter.html",children:"Matter 集成"}),"连接它们，这需要一个 Thread 边界路由器。"]}),`
`,(0,n.jsxs)(s.h2,{id:"更改在家模式",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改在家模式",children:"#"}),"更改在家模式"]}),`
`,(0,n.jsx)(s.p,{children:"您可以从任意 Tado 温控实体更改整个 Tado 家庭的在家模式："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.strong,{children:"设置"})," > ",(0,n.jsx)(s.strong,{children:"设备与服务"})," > ",(0,n.jsx)(s.strong,{children:"Tado"}),"，然后选择一个 Tado 温控实体以打开其对话框。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"预设"}),"（Preset）控件。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"在家"}),"（Home）或 ",(0,n.jsx)(s.strong,{children:"离家"}),"（Away）。如果您的 Tado 账户支持自动地理围栏（Tado Auto-Assist），您还可以选择 ",(0,n.jsx)(s.strong,{children:"自动"}),"（Auto）。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"所选的在家模式适用于整个 Tado 家庭，而不仅仅是该温控实体所代表的地理区域。"}),`
`,(0,n.jsxs)(s.h2,{id:"在线检测",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在线检测",children:"#"}),"在线检测"]}),`
`,(0,n.jsxs)(s.p,{children:["Tado 设备追踪器使用 ",(0,n.jsx)(s.a,{href:"https://www.tado.com/",rel:"noopener noreferrer",target:"_blank",children:"Tado 智能温控器"}),"及其基于智能手机地理位置围栏的人员在线检测功能。"]}),`
`,(0,n.jsx)(s.p,{children:"此追踪器使用 Tado API 来确定移动设备是否在家。"}),`
`,(0,n.jsxs)(s.p,{children:["默认情况下，Tado 设备追踪器会追踪 Tado 已知的与您的家庭关联的所有设备。Tado 应用需要为设备启用 ",(0,n.jsx)(s.code,{children:"Geolocation"}),"（地理位置）权限才能被追踪。"]}),`
`,(0,n.jsxs)(s.p,{children:["您的设备必须至少在家一次，之后才会显示为 ",(0,n.jsx)(s.em,{children:"在家"}),"（home）或 ",(0,n.jsx)(s.em,{children:"离家"}),`（away）。
对 Tado API 进行在线信息轮询的频率最多为每 30 秒一次。`]}),`
`,(0,n.jsxs)(s.p,{children:["请注意，Tado (v2) API 不提供设备的 GPS 位置，只提供方位，因此 Home Assistant 仅使用 ",(0,n.jsx)(s.code,{children:"home"}),"/",(0,n.jsx)(s.code,{children:"not-home"})," 状态。"]}),`
`,(0,n.jsxs)(s.h2,{id:"数据更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(s.p,{children:"该集成通常每五分钟更新一次。有关如何定义自定义轮询间隔的更详细步骤，请按照以下步骤操作。"}),`
`,(0,n.jsxs)(s.h3,{id:"定义自定义轮询间隔",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#定义自定义轮询间隔",children:"#"}),"定义自定义轮询间隔"]}),`
`,(0,n.jsx)(s.p,{children:"如果您想定义设备轮询数据的特定时间间隔，可以禁用默认的轮询间隔，并创建自己的轮询自动化。"}),`
`,(0,n.jsx)(s.p,{children:"要关闭默认轮询并创建自己的轮询自动化，请按照以下步骤操作："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，并选择您的集成。"]}),`
`,(0,n.jsxs)(s.li,{children:["在集成条目上，选择三个点 [mdi:dots-vertical] 菜单，然后选择",(0,n.jsx)(s.strong,{children:"系统选项"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["关闭",(0,n.jsx)(s.strong,{children:"启用变更轮询"}),"，然后选择",(0,n.jsx)(s.strong,{children:"更新"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果 Home Assistant 要求您重启，请重启它。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，并选择",(0,n.jsx)(s.strong,{children:"创建自动化"})," > ",(0,n.jsx)(s.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"添加您希望轮询数据时的触发器和条件。"}),`
`,(0,n.jsxs)(s.li,{children:["选择",(0,n.jsx)(s.strong,{children:"添加动作"}),"，选择",(0,n.jsx)(s.strong,{children:"按类型"}),"，选择",(0,n.jsx)(s.strong,{children:"执行动作"}),"，然后选择",(0,n.jsx)(s.strong,{children:"执行动作"}),"旁边的 ",(0,n.jsx)(s.strong,{children:"+"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在",(0,n.jsx)(s.strong,{children:"动作"}),"下，搜索并选择",(0,n.jsx)(s.a,{href:"/home-assistant/actions/homeassistant.update_entity/index.html",children:(0,n.jsx)(s.strong,{children:"更新实体"})}),"动作。"]}),`
`,(0,n.jsxs)(s.li,{children:["在",(0,n.jsx)(s.strong,{children:"要更新的实体"}),`下，选择您想要轮询的实体。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"您只能选择实体。不支持区域、设备和标签。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["选择",(0,n.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"许多集成最多每 10 秒更新一次数据。如果您更频繁地轮询，Home Assistant 会等到 10 秒过后才会再次更新数据。"}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ftado.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"连接-tado",text:"连接 Tado",depth:2},{id:"迁移到新的身份验证方式",text:"迁移到新的身份验证方式",depth:3},{id:"不支持的设备类型",text:"不支持的设备类型",depth:2},{id:"更改在家模式",text:"更改在家模式",depth:2},{id:"在线检测",text:"在线检测",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"定义自定义轮询间隔",text:"定义自定义轮询间隔",depth:3},{id:"动作列表",text:"动作列表",depth:2}],title:"Tado",headingTitle:"Tado",frontmatter:{title:"Tado",ha_release:.41,ha_domain:"tado",ha_integration_type:"hub",ha_category:["Thermostats & heating","Heat pumps & air conditioning"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@erwindouna"],ha_platforms:["binary_sensor","climate","diagnostics","select","sensor","switch","water_heater"],description:"将 Tado 设备与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Tado 设备与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:d})}}]);