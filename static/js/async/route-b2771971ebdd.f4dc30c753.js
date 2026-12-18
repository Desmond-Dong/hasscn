"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["8l8"],{bFA(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l"),t=i.r("A");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"pterodactyl",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pterodactyl",children:"#"}),"Pterodactyl"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"https://www.pterodactyl.io",rel:"noopener noreferrer",target:"_blank",children:"Pterodactyl"})," 是一个游戏服务器管理面板，旨在简化游戏服务器的管理。它提供了用户友好的界面，允许用户通过单个仪表盘管理多个游戏服务器，支持 Minecraft 等热门游戏。其主要功能包括直观的基于 Web 的控制面板、自动化服务器安装、实时服务器监控、计划备份等。每个游戏服务器都运行在隔离的 Docker 容器中，确保安全性和稳定性。"]}),`
`,(0,r.jsx)(s.p,{children:"Pterodactyl 集成允许您从 Home Assistant 监控和控制 Pterodactyl 服务器上的游戏服务器。"}),`
`,(0,r.jsxs)(s.h2,{id:"使用场景",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"检查您的游戏服务器是否正在运行。"}),`
`,(0,r.jsx)(s.li,{children:"跟踪 CPU、内存和磁盘等资源使用情况随时间的变化。"}),`
`,(0,r.jsx)(s.li,{children:"启动、停止或重启您的游戏服务器。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(s.p,{children:"要访问您的 Pterodactyl 服务器，需要一个账户 API 密钥。请按照以下步骤创建一个新的密钥："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["访问您的 ",(0,r.jsx)(s.strong,{children:"Pterodactyl Panel"})," 并使用您的用户账户登录。"]}),`
`,(0,r.jsxs)(s.li,{children:["在主仪表盘中，选择右上角的您的",(0,r.jsx)(s.strong,{children:"用户名"}),"或",(0,r.jsx)(s.strong,{children:"个人资料图标"}),"，然后选择 ",(0,r.jsx)(s.strong,{children:"API Credentials"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["输入一个",(0,r.jsx)(s.strong,{children:"描述"}),"以标识该密钥（例如，",(0,r.jsx)(s.code,{children:"Home Assistant"}),"）。"]}),`
`,(0,r.jsxs)(s.li,{children:["可选：指定",(0,r.jsx)(s.strong,{children:"允许的 IP"})," 以限制该密钥的使用范围（留空表示允许所有 IP）。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"Create"}),"。面板将生成并显示您的新账户 API 密钥。"]}),`
`,(0,r.jsxs)(s.li,{children:["立即复制",(0,r.jsx)(s.strong,{children:"账户 API 密钥"}),"并妥善保存。离开该页面后您将无法再次查看它。"]}),`
`]}),`
`,(0,r.jsx)(t.P,{type:"important",title:"Important",children:(0,r.jsx)(s.p,{children:`
Pterodactyl 有两种不同类型的 API 密钥：账户（Account）密钥和应用程序（Application）密钥。不支持应用程序 API 密钥，需要使用如上所述的账户 API 密钥。`})}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Pterodactyl service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=pterodactyl",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["转到 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[`在右下角，选择
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=pterodactyl",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Pterodactyl"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["在设置过程中，系统会提示您输入服务器的 ",(0,r.jsx)(s.strong,{children:"URL"})," 和",(0,r.jsx)(s.strong,{children:"账户 API 密钥"}),"。"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"URL"})}),"：您的 Pterodactyl 服务器的 URL，包括协议（",(0,r.jsx)(s.code,{children:"http://"})," 或 ",(0,r.jsx)(s.code,{children:"https://"}),"）以及可选的端口号。例如：",(0,r.jsx)(s.code,{children:"http://192.168.0.123:8080"})]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Account API key"})}),"：用于访问您的 Pterodactyl 服务器的账户 API 密钥（参见前提条件）。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"支持的功能",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsx)(s.p,{children:"此集成为您的 Pterodactyl 服务器上的每个游戏服务器提供以下实体（entity）。"}),`
`,(0,r.jsxs)(s.h3,{id:"二进制传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["状态：",(0,r.jsx)(s.code,{children:"Running"})," 或 ",(0,r.jsx)(s.code,{children:"Not running"})]}),`
`,(0,r.jsxs)(s.li,{children:["已暂停：",(0,r.jsx)(s.code,{children:"On"})," 或 ",(0,r.jsx)(s.code,{children:"Off"})]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"按钮",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"启动服务器"}),`
`,(0,r.jsx)(s.li,{children:"停止服务器"}),`
`,(0,r.jsx)(s.li,{children:"重启服务器"}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["还提供以下按钮，但",(0,r.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"强制停止服务器"}),`
`]}),`
`,(0,r.jsx)(t.P,{type:"warning",title:"Warning",children:(0,r.jsxs)(s.p,{children:[`
使用`,(0,r.jsx)(s.strong,{children:"强制停止"}),"将立即终止服务器，并可能导致游戏服务器文件损坏。"]})}),`
`,(0,r.jsx)(t.P,{type:"note",title:"Note",children:(0,r.jsx)(s.p,{children:`
当服务器被暂停时，所有按钮均不可用。`})}),`
`,(0,r.jsxs)(s.h3,{id:"传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"CPU 利用率"}),`
`,(0,r.jsx)(s.li,{children:"内存使用量"}),`
`,(0,r.jsx)(s.li,{children:"磁盘使用量"}),`
`,(0,r.jsx)(s.li,{children:"运行时间"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"还提供以下传感器，但默认禁用："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"CPU 限制"}),`
`,(0,r.jsx)(s.li,{children:"内存限制"}),`
`,(0,r.jsx)(s.li,{children:"磁盘限制"}),`
`,(0,r.jsx)(s.li,{children:"网络入站"}),`
`,(0,r.jsx)(s.li,{children:"网络出站"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"数据更新",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(s.p,{children:"此集成每 60 秒轮询一次您的 Pterodactyl 服务器上的每个游戏服务器。如果对某个游戏服务器的请求失败，所有游戏服务器的实体都将变为不可用，直到刷新成功。"}),`
`,(0,r.jsxs)(s.h2,{id:"移除集成",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外的步骤。"}),`
`,(0,r.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,r.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,r.jsx)(s.strong,{children:"删除"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"设备"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"集线器"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"服务"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["要确认，请选择",(0,r.jsx)(s.strong,{children:"删除"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,r.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,r.jsx)(s.strong,{children:"移除"}),"或",(0,r.jsx)(s.strong,{children:"保留"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,r.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(l,{...e})}):l(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fpterodactyl.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"按钮",text:"按钮",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Pterodactyl",headingTitle:"Pterodactyl",frontmatter:{title:"Pterodactyl",ha_release:2025.4,ha_domain:"pterodactyl",ha_integration_type:"service",ha_category:["Gaming"],ha_iot_class:"Local Polling",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@elmurato"],ha_platforms:["binary_sensor","button","sensor"],description:"将 Pterodactyl 服务器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Pterodactyl 服务器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:d})}}]);