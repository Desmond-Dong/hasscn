"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["oj"],{x0I(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"advantage-air",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#advantage-air",children:"#"}),"Advantage Air"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Advantage Air"})," 集成 允许您在 Home Assistant 中控制 ",(0,i.jsx)(s.a,{href:"https://www.advantageair.com.au/",rel:"noopener noreferrer",target:"_blank",children:"Advantage Air"})," 空调控制器。"]}),`
`,(0,i.jsxs)(s.h2,{id:"先决条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#先决条件",children:"#"}),"先决条件"]}),`
`,(0,i.jsxs)(s.p,{children:["运行 ",(0,i.jsx)(s.a,{href:"https://play.google.com/store/apps/details?id=com.air.advantage.myair5",rel:"noopener noreferrer",target:"_blank",children:"MyPlace"}),"、",(0,i.jsx)(s.a,{href:"https://play.google.com/store/apps/details?id=com.air.advantage.ezone",rel:"noopener noreferrer",target:"_blank",children:"e-zone"})," 或 ",(0,i.jsx)(s.a,{href:"https://play.google.com/store/apps/details?id=com.air.advantage.zone10",rel:"noopener noreferrer",target:"_blank",children:"zone10e"})," 的墙挂式 Android 平板电脑必须具有静态 IP，您将在 Home Assistant 的集成页面中输入该 IP。"]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Advantage Air hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=advantage_air",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["转到 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[`在右下角，选择
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=advantage_air",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Advantage Air"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体",children:"#"}),"实体"]}),`
`,(0,i.jsxs)(s.h3,{id:"温控",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#温控",children:"#"}),"温控"]}),`
`,(0,i.jsxs)(s.p,{children:["该集成将为找到的每个空调系统以及每个受温度控制的区域创建温控实体。主温控实体将为其支持的每种 ",(0,i.jsx)(s.a,{href:"https://www.advantageair.com.au/wp-content/uploads/2019/10/MyComfort.pdf",rel:"noopener noreferrer",target:"_blank",children:"MyComfort"})," 温度模式提供一个预设。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"MyZone（默认）- 使用 MyZone 选择平台选择将用于温度控制的区域。将其设置为“Inactive”将使用回风口温度。e-zone 系统不支持任何 MyComfort 温度模式，因此将始终处于 MyZone 预设，且 MyZone 设置为“Inactive”。"}),`
`,(0,i.jsx)(s.li,{children:"MyTemp - 使用主温控实体在制冷、制热和关闭之间切换。使用区域温控实体设置每个区域的目标温度。"}),`
`,(0,i.jsx)(s.li,{children:"MyAuto - 使用所有区域的平均温度进行温度控制。设置为制热/制冷模式时，可以分别调整制热和制冷目标温度，MyAir 系统将根据需要自动在制热和制冷之间切换。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"遮盖",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#遮盖",children:"#"}),"遮盖"]}),`
`,(0,i.jsx)(s.p,{children:"该集成将为每个不受温度控制的空调区域创建遮盖实体（cover），允许您以 5% 的增量手动将开度从 0% 调整到 100%。"}),`
`,(0,i.jsx)(s.p,{children:"使用 MyPlace 时，任何百叶窗和/或车库门都将创建为遮盖实体。"}),`
`,(0,i.jsxs)(s.h3,{id:"传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsx)(s.p,{children:"该集成将为多个方面创建传感器实体："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"空气滤网传感器显示是否需要更换。"}),`
`,(0,i.jsxs)(s.li,{children:["将为“time to on”和“time to off”功能创建两个传感器实体。使用 ",(0,i.jsx)(s.code,{children:"advantage_air.set_time_to"})," 动作更改这些设置。"]}),`
`,(0,i.jsxs)(s.li,{children:["每个受温度控制的区域都将有一个传感器来显示温度（",(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"），以及风阀的开度。"]}),`
`,(0,i.jsx)(s.li,{children:"每个带有无线温度传感器或运动传感器的区域都将有一个报告其无线 RSSI 的传感器。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"二进制传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,i.jsx)(s.p,{children:"该集成将为每个带有运动传感器的区域创建二进制传感器。"}),`
`,(0,i.jsxs)(s.h3,{id:"开关",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,i.jsx)(s.p,{children:"该集成将创建开关实体，用于切换 MyFan/ezFan 设置、切换空调新风模式，以及切换 MySleep$aver（如果您的硬件支持）。"}),`
`,(0,i.jsx)(s.p,{children:"使用 MyPlace 时，任何继电器都将创建为开关实体。"}),`
`,(0,i.jsxs)(s.h3,{id:"选择",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择",children:"#"}),"选择"]}),`
`,(0,i.jsx)(s.p,{children:"MyZone 选择实体，允许您更改用于“MyZone”功能的区域。将其设置为“Inactive”以使用回风口温度。"}),`
`,(0,i.jsxs)(s.h3,{id:"更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新",children:"#"}),"更新"]}),`
`,(0,i.jsx)(s.p,{children:"更新平台显示控制器应用是否需要更新。"}),`
`,(0,i.jsxs)(s.h3,{id:"灯光",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯光",children:"#"}),"灯光"]}),`
`,(0,i.jsx)(s.p,{children:"使用 MyLights 或 MyPlace 时，将为每个灯创建灯光实体。"}),`
`,(0,i.jsxs)(s.h2,{id:"动作列表",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(s.p,{children:"该集成每 15 秒 轮询 一次墙挂式平板电脑。"}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。无需额外步骤。"}),`
`,(0,i.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(s.strong,{children:"删除"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"设备"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"集线器"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"服务"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["要确认，请选择",(0,i.jsx)(s.strong,{children:"删除"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(s.strong,{children:"移除"}),"或",(0,i.jsx)(s.strong,{children:"保留"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(a,{...e})}):a(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fadvantage_air.md"]={toc:[{id:"先决条件",text:"先决条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"实体",text:"实体",depth:2},{id:"温控",text:"温控",depth:3},{id:"遮盖",text:"遮盖",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"开关",text:"开关",depth:3},{id:"选择",text:"选择",depth:3},{id:"更新",text:"更新",depth:3},{id:"灯光",text:"灯光",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Advantage Air",headingTitle:"Advantage Air",frontmatter:{title:"Advantage Air",ha_release:.117,ha_domain:"advantage_air",ha_integration_type:"hub",ha_category:["Heat pumps & air conditioning"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@Bre77"],ha_platforms:["binary_sensor","climate","cover","diagnostics","light","select","sensor","switch","update"],description:"将 Advantage Air 空调控制器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Advantage Air 空调控制器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);