"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["6ec"],{ptJ(e,s,i){i.N(s);var n=i.r("X1"),r=i.r("l"),a=i.r("A");function d(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"tp-link-omada",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#tp-link-omada",children:"#"}),"TP-Link Omada"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"TP-Link Omada"})," 集成 允许您控制 ",(0,n.jsx)(s.a,{href:"https://www.tp-link.com/omada-sdn/",rel:"noopener noreferrer",target:"_blank",children:"TP-Link Omada SDN 设备"}),"，例如网络交换机、接入点和互联网网关。"]}),`
`,(0,n.jsx)(s.p,{children:"该集成提供由控制器管理的 Omada 设备的基本配置和状态。所有连接到控制器的受支持设备都将被添加到 Home Assistant 中。"}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"您需要一个本地 TP-Link Omada SDN 基础设施"}),`
`,(0,n.jsxs)(s.li,{children:[`一个本地 Omada 控制器
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"不支持 TP-Link Omada 云管理 SaaS 平台"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`建议为 Home Assistant 创建一个专用账户
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"该用户需要具有查看和配置您要管理的站点的权限"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(a.P,{type:"note",title:"Note",children:(0,n.jsx)(s.p,{children:`
必须使用本地账户登录。请勿为本地账户开启双因素认证，否则集成将无法登录。`})}),`
`,(0,n.jsxs)(s.h3,{id:"支持的控制器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的控制器",children:"#"}),"支持的控制器"]}),`
`,(0,n.jsx)(s.p,{children:"TP-Link Omada 控制器："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"OC200"}),`
`,(0,n.jsx)(s.li,{children:"OC220"}),`
`,(0,n.jsx)(s.li,{children:"OC300"}),`
`,(0,n.jsx)(s.li,{children:"软件控制器"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"支持 5.1.0 及更高版本的控制器。"}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 TP-Link Omada hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=tplink_omada",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=tplink_omada",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"TP-Link Omada"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Host"})}),"：输入 Omada 管理界面的 URL，例如 ",(0,n.jsx)(s.code,{children:"https://192.168.1.10"})," 或 ",(0,n.jsx)(s.code,{children:"https://omada.example.com"}),"。如果您的控制器使用自定义端口，请在地址后加上端口，例如 ",(0,n.jsx)(s.code,{children:"https://192.168.1.10:8043"}),"。仅使用地址，不要包含页面路径，例如 ",(0,n.jsx)(s.code,{children:"/login"}),"。如果省略 ",(0,n.jsx)(s.code,{children:"http://"})," 或 ",(0,n.jsx)(s.code,{children:"https://"}),"，Home Assistant 将使用 ",(0,n.jsx)(s.code,{children:"https://"}),"。您可以从 Omada Web 管理界面获取此地址。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Verify SSL Certificates"})}),"：如果您使用 HTTPS URL 且尚未为 Omada 控制器安装匹配的设备证书，请取消勾选此框。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Username"})}),"：输入供 Home Assistant 连接的 Omada 控制器用户的用户名。请确保该用户具有管理 Omada 网络的足够权限。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Password"})}),"：输入该用户的密码。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Site"})}),"：如果您的控制器管理多个站点，您需要从下拉菜单中选择要管理的站点。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"多站点",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#多站点",children:"#"}),"多站点"]}),`
`,(0,n.jsx)(s.p,{children:"该集成管理一个 Omada 站点中的所有设备。如果您的控制器管理多个站点，您可以根据需要为每个站点设置一个集成实例。"}),`
`,(0,n.jsxs)(s.h2,{id:"支持的-omada-设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的-omada-设备",children:"#"}),"支持的 Omada 设备"]}),`
`,(0,n.jsx)(s.p,{children:"所有被采用的 Omada 设备都会提供："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"设备状态传感器"}),`
`,(0,n.jsx)(s.li,{children:"CPU 和内存百分比传感器"}),`
`,(0,n.jsx)(s.li,{children:"固件更新"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"网络交换机",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#网络交换机",children:"#"}),"网络交换机"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"支持按端口启用/禁用以太网供电（Power over Ethernet）"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"互联网网关",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#互联网网关",children:"#"}),"互联网网关"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"WAN/LAN 端口连接传感器"}),`
`,(0,n.jsx)(s.li,{children:"WAN 端口在线检测传感器"}),`
`,(0,n.jsx)(s.li,{children:"WAN 端口连接/断开开关"}),`
`,(0,n.jsx)(s.li,{children:"LAN 端口 PoE 活动传感器"}),`
`,(0,n.jsx)(s.li,{children:"VPN 策略开关"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"vpn-策略开关",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#vpn-策略开关",children:"#"}),"VPN 策略开关"]}),`
`,(0,n.jsx)(s.p,{children:"如果您的站点有 Omada 网关，则在控制器上配置的每个 VPN 策略都会作为开关 实体 添加到网关设备上。这包括 VPN 服务器、VPN 客户端和站点到站点策略。打开或关闭开关会在控制器上启用或禁用该 VPN 策略。"}),`
`,(0,n.jsx)(s.p,{children:"VPN 策略每 5 分钟轮询一次。在控制器上添加的新策略会被自动获取，已删除策略的开关将变为不可用。"}),`
`,(0,n.jsxs)(s.h2,{id:"设备追踪器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备追踪器",children:"#"}),"设备追踪器"]}),`
`,(0,n.jsx)(s.p,{children:"该集成可以追踪连接到由 TP-Link Omada 控制器管理的接入点的 Wi-Fi 设备。所有已知的 Wi-Fi 客户端最初都会以禁用状态创建。然后您需要启用要追踪的实体。"}),`
`,(0,n.jsxs)(s.h3,{id:"数据更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsxs)(s.p,{children:["TP-Link Omada 集成默认每 5 分钟从 Omada 控制器获取一次数据。如果您想提高客户端更新的轮询频率，请按照",(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/general/index.html#defining-a-custom-polling-interval",children:"这些说明"}),"操作。您只需要请求刷新其中一个被追踪的设备，所有被追踪的设备都会同时刷新。"]}),`
`,(0,n.jsx)(s.p,{children:"注意：即使有更频繁的轮询更新，TP-Link Omada 控制器也需要几分钟才能检测到客户端从 Wi-Fi 网络断开。"}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
`,(0,n.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"设备"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集线器"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"服务"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["要确认，请选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(s.strong,{children:"移除"}),"或",(0,n.jsx)(s.strong,{children:"保留"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"如果您在 Omada 控制器上为该集成创建了用户账户，可以将其删除。"})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(d,{...e})}):d(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ftplink_omada.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"支持的控制器",text:"支持的控制器",depth:3},{id:"配置",text:"配置",depth:2},{id:"多站点",text:"多站点",depth:3},{id:"支持的-omada-设备",text:"支持的 Omada 设备",depth:2},{id:"网络交换机",text:"网络交换机",depth:3},{id:"互联网网关",text:"互联网网关",depth:3},{id:"vpn-策略开关",text:"VPN 策略开关",depth:3},{id:"设备追踪器",text:"设备追踪器",depth:2},{id:"数据更新",text:"数据更新",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"TP-Link Omada",headingTitle:"TP-Link Omada",frontmatter:{title:"TP-Link Omada",ha_release:2023.3,ha_domain:"tplink_omada",ha_integration_type:"hub",ha_category:["Routers & network"],ha_iot_class:"Local Polling",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@MarkGodwin"],ha_platforms:["binary_sensor","device_tracker","diagnostics","sensor","switch","update"],description:"将 TP-Link Omada SDN 网络设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 TP-Link Omada SDN 网络设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:t})}}]);