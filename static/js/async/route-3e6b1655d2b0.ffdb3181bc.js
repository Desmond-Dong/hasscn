"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["xbu"],{e2R(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l"),t=r.r("A");function a(s){let e={a:"a",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"fluss",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#fluss",children:"#"}),"Fluss+"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Fluss+"})," 集成 允许您通过 Home Assistant 控制 ",(0,n.jsx)(e.a,{href:"https://fluss.io/",rel:"noopener noreferrer",target:"_blank",children:"Fluss+"})," 设备。Fluss 将您的手机变成一把远程钥匙，可以打开您的车库、大门、房门，甚至办公室的停车场——让您完全掌控。Home Assistant 集成允许您通过 Wi-Fi 触发 Fluss+ 设备，以打开或关闭已连接的电机设备。"]}),`
`,(0,n.jsxs)(e.h2,{id:"先决条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#先决条件",children:"#"}),"先决条件"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["一个已",(0,n.jsx)(e.a,{href:"https://support.fluss.io/portal/en/kb/articles/fluss-installation-guide",rel:"noopener noreferrer",target:"_blank",children:"物理连接到您的电器"}),"的 Fluss+ 设备，例如车库门开门器。"]}),`
`,(0,n.jsxs)(e.li,{children:["一个已",(0,n.jsx)(e.a,{href:"https://support.fluss.io/portal/en/kb/articles/claiming-a-fluss",rel:"noopener noreferrer",target:"_blank",children:"认领"}),"并",(0,n.jsx)(e.a,{href:"https://support.fluss.io/portal/en/kb/articles/how-to-connect-the-fluss-to-wi-fi",rel:"noopener noreferrer",target:"_blank",children:"连接到 Wi-Fi"}),"的 Fluss+ 设备。"]}),`
`,(0,n.jsxs)(e.li,{children:["用于您的 Fluss+ 设备的 ",(0,n.jsx)(e.a,{href:"https://support.fluss.io/portal/en/kb/articles/how-to-get-an-api-key-on-fluss-plus",rel:"noopener noreferrer",target:"_blank",children:"API 密钥"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["一个已设置并运行的 ",(0,n.jsx)(e.a,{href:"/home-assistant/installation/index.html",children:"Home Assistant 实例"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.em,{children:"（可选）"})," ",(0,n.jsx)(e.a,{href:"https://www.home-assistant.io/link/",rel:"noopener noreferrer",target:"_blank",children:"远程访问"}),"，以便从任何地方访问您的 Fluss+ 设备。"]}),`
`]}),`
`,(0,n.jsxs)(t.P,{type:"important",title:"Important",children:[(0,n.jsx)(e.p,{children:`
为您的 Home Assistant 实例启用远程访问——无论是通过端口转发、隧道、DuckDNS 还是任何其他方法——都会将您的系统暴露到互联网。这会增加未经授权访问、安全入侵或已连接设备（包括您的 Fluss+ 控制装置）遭到入侵的风险。`}),(0,n.jsx)(e.p,{children:"对于因配置不当、漏洞、弱凭据或外部攻击而可能导致的任何安全问题、数据丢失、设备未经授权控制、财产损失、人身伤害或其他后果，我们概不负责。"}),(0,n.jsxs)(e.p,{children:["只有在您完全了解风险并已实施强安全措施（例如 HTTPS、多因素认证、IP 封禁、定期更新，并且最好使用 VPN 或 ",(0,n.jsx)(e.a,{href:"https://www.home-assistant.io/link/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Link"})," 而不是直接暴露）时，才应设置远程访问。"]}),(0,n.jsx)(e.p,{children:"请完全自行承担风险。如有疑问，请让 Home Assistant 仅在本地运行，避免将其暴露到远程。"})]}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 Fluss+ integration 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=fluss",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[`在右下角，选择
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=fluss",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"Fluss+"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"支持的功能",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsxs)(e.p,{children:["每个 Fluss+ 设备都会呈现为一个 ",(0,n.jsx)(e.a,{href:"#button",children:"按钮"}),"。如果该设备还安装了开/关状态传感器，则会在按钮旁边添加一个 ",(0,n.jsx)(e.a,{href:"#cover",children:"cover"})," 实体。"]}),`
`,(0,n.jsxs)(e.h3,{id:"按钮",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,n.jsx)(e.p,{children:"Home Assistant 中的按钮代表您有权访问的 Fluss 设备。您可以通过 Wi-Fi 按下某个设备对应的按钮，然后它会向已连接的设备（例如车库门开门器）发送命令。"}),`
`,(0,n.jsxs)(e.h4,{id:"示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,n.jsx)(e.p,{children:"如果您在 Fluss+ 应用中有权访问三个设备，名称分别为“Home Garage Door”、“Front Gate”和“Office Park”，Home Assistant 将显示三个按钮，每个按钮都用对应的设备名称标注。按下“Home Garage Door”按钮会向连接到您的车库门开门器的 Fluss+ 设备发送命令，然后该设备会触发电机打开/关闭。其他设备也是如此。"}),`
`,(0,n.jsxs)(e.h3,{id:"cover",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#cover",children:"#"}),"Cover"]}),`
`,(0,n.jsxs)(e.p,{children:["如果您的 Fluss+ 设备上报状态传感器（已连接电机的打开或关闭状态），Home Assistant 会为其创建一个带有 ",(0,n.jsx)(e.strong,{children:"Garage"})," 设备类别的 cover 实体。您可以从 Home Assistant UI 或自动化中打开和关闭该 cover，并查看其当前状态。"]}),`
`,(0,n.jsxs)(e.p,{children:["如果您尚未安装传感器，并希望查看设备的打开或关闭状态，请参阅 ",(0,n.jsx)(e.a,{href:"https://support.fluss.io/portal/en/kb/articles/sensor-set-up-instructions",rel:"noopener noreferrer",target:"_blank",children:"Fluss+ 传感器安装指南"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"数据更新",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(e.p,{children:"该集成 轮询 Fluss+ 云 API，每 30 分钟获取一次更新的设备状态。在您打开或关闭某个 cover 后，该集成还会安排一次额外的状态刷新，因此实体状态无需等待下一次计划轮询即可跟上。这确保实体无需等待下一次计划轮询即可反映其新位置。"}),`
`,(0,n.jsxs)(e.h2,{id:"移除集成",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。"}),`
`,(0,n.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"设备"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集线器"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"服务"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["要确认，请选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(e.strong,{children:"移除"}),"或",(0,n.jsx)(e.strong,{children:"保留"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(a,{...s})}):a(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ffluss.md"]={toc:[{id:"先决条件",text:"先决条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"按钮",text:"按钮",depth:3},{id:"示例",text:"示例",depth:4},{id:"cover",text:"Cover",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Fluss+",headingTitle:"Fluss+",frontmatter:{title:"Fluss+",ha_release:2026.1,ha_domain:"fluss",ha_category:["Blinds & curtains","Locks & access"],ha_iot_class:"Cloud Polling",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@fluss","@Marcello17"],ha_platforms:["button","cover"],description:"如何在 Home Assistant 中集成 Fluss+ 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何在 Home Assistant 中集成 Fluss+ 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:l})}}]);