"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["1wf"],{NYB(e,r,s){s.N(r);var i=s.r("X1"),n=s.r("l"),a=s.r("A");function t(e){let r={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(r.h1,{id:"freebox",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#freebox",children:"#"}),"Freebox"]}),`
`,(0,i.jsxs)(r.p,{children:[(0,i.jsx)(r.strong,{children:"Freebox"})," 集成 集成（integration）允许您观察和控制 ",(0,i.jsx)(r.a,{href:"https://www.free.fr/freebox/",rel:"noopener noreferrer",target:"_blank",children:"Freebox 路由器"}),"。"]}),`
`,(0,i.jsx)(r.p,{children:"目前 Home Assistant 支持以下设备类型："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.a,{href:"#sensor",children:"传感器（sensor）"}),"，提供连接速度、内部温度、可用分区空间、未接来电和 LAN 端口等指标"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.a,{href:"#binary-sensor",children:"二进制传感器（binary sensor）"}),"，用于监控 RAID 阵列健康状况和 LAN 端口连接"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.a,{href:"#presence-detection",children:"设备追踪器（device tracker）"}),"，用于追踪已连接的设备"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.a,{href:"#switch",children:"开关（switch）"}),"，用于控制 Wi-Fi"]}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#camera",children:"摄像头（camera）"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#binary",children:"二进制传感器"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#alarm-control-panel",children:"警报控制面板（alarm_control_panel）"})}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"配置",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(r.p,{children:"要将 Freebox device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=freebox",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(r.details,{children:[`
`,(0,i.jsx)(r.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(r.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["转到 ",(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:[`在右下角，选择
`,(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=freebox",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["搜索 ",(0,i.jsx)(r.strong,{children:"Freebox"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.p,{children:["您可以在浏览器中打开 ",(0,i.jsx)(r.a,{href:"http://mafreebox.freebox.fr/api_version",rel:"noopener noreferrer",target:"_blank",children:"http://mafreebox.freebox.fr/api_version"}),` 来查看您的 Freebox 主机和端口。
返回的 JSON 应包含 `,(0,i.jsx)(r.code,{children:"api_domain"}),"（",(0,i.jsx)(r.code,{children:"host"}),"）和 ",(0,i.jsx)(r.code,{children:"https_port"}),"（",(0,i.jsx)(r.code,{children:"port"}),`）。
更多信息请查阅 `,(0,i.jsx)(r.a,{href:"https://dev.freebox.fr/sdk/os/",rel:"noopener noreferrer",target:"_blank",children:"API 文档"}),"。"]}),`
`,(0,i.jsx)(a.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(r.p,{children:[`
`,(0,i.jsx)(r.a,{href:"http://mafreebox.freebox.fr/api_version",rel:"noopener noreferrer",target:"_blank",children:"http://mafreebox.freebox.fr/api_version"})," 返回的 ",(0,i.jsx)(r.code,{children:"host"}),"（例如：xxxxxxxx.fbxos.fr）和 ",(0,i.jsx)(r.code,{children:"port"})," 指向您的 Freebox 公网 IP 地址，如果您的 Home Assistant 服务器位于本地局域网内，则可能无法使用。对于本地 API 访问，您可以改用 ",(0,i.jsx)(r.code,{children:"host"})," = ",(0,i.jsx)(r.em,{children:"mafreebox.freebox.fr"})," 和 ",(0,i.jsx)(r.code,{children:"port"})," = ",(0,i.jsx)(r.em,{children:"443"}),"。"]})}),`
`,(0,i.jsxs)(r.h3,{id:"初始设置",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#初始设置",children:"#"}),"初始设置"]}),`
`,(0,i.jsx)(a.P,{type:"important",title:"Important",children:(0,i.jsx)(r.p,{children:`
您必须已为 Freebox 路由器的网页管理页面设置密码。启用“Permettre les nouvelles demandes d'associations”选项，并在“Gestion des ports” > “Connexions entrantes”中确认“Acc\xe8s \xe0 distance s\xe9curis\xe9 \xe0 Freebox OS”选项已激活。`})}),`
`,(0,i.jsx)(r.p,{children:"Home Assistant 首次连接您的 Freebox 时，您需要在提示时按下 Freebox 正面的右箭头键进行授权。"}),`
`,(0,i.jsx)(r.p,{children:"要使 Wi-Fi 开关和重启按钮正常工作，您需要在“Paramètres de la Freebox” > “Gestion des accès” > “Applications”中为 Home Assistant 应用添加“Modification des réglages de la Freebox”权限。"}),`
`,(0,i.jsx)(r.p,{children:"要使用 Freebox Delta 的摄像头，您需要在“Paramètres de la Freebox” > “Gestion des accès” > “Applications”中为 Home Assistant 应用添加“Gestion de l'alarme et maison connectée”权限。"}),`
`,(0,i.jsxs)(r.h3,{id:"支持的路由器",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的路由器",children:"#"}),"支持的路由器"]}),`
`,(0,i.jsx)(r.p,{children:"仅支持运行 Freebox OS 的路由器："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"Freebox V9，也称为 Freebox Ultra"}),`
`,(0,i.jsx)(r.li,{children:"Freebox V8，也称为 Freebox Pop"}),`
`,(0,i.jsx)(r.li,{children:"Freebox V7，也称为 Freebox Delta"}),`
`,(0,i.jsx)(r.li,{children:"Freebox V6，也称为 Freebox Revolution"}),`
`,(0,i.jsx)(r.li,{children:"Freebox mini 4k"}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"在线状态检测",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在线状态检测",children:"#"}),"在线状态检测"]}),`
`,(0,i.jsxs)(r.p,{children:["此平台通过追踪连接到 ",(0,i.jsx)(r.a,{href:"https://www.free.fr/freebox/",rel:"noopener noreferrer",target:"_blank",children:"Freebox"})," 路由器的设备来提供在线状态检测。"]}),`
`,(0,i.jsxs)(r.h3,{id:"注意事项",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#注意事项",children:"#"}),"注意事项"]}),`
`,(0,i.jsxs)(r.p,{children:["请注意，Freebox 会等待一段时间才将设备标记为不活跃，这意味着从您断开设备到它在 Home Assistant 中显示为“离开”之间会有短暂延迟（1 到 2 分钟）。在指定 ",(0,i.jsx)(r.code,{children:"consider_home"}),` 参数时应考虑这一点。
相反，Freebox 会立即报告新连接的设备，因此只要 Home Assistant 刷新设备状态，它们几乎会立即显示为“在家”。`]}),`
`,(0,i.jsxs)(r.h2,{id:"按钮",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"重启"}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：重启您的 Freebox 路由器。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"传感器",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsx)(r.p,{children:`此平台为您提供监控 Freebox 路由器的传感器。
监控的指标包括：`}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"内部温度"}),`
`,(0,i.jsx)(r.li,{children:"上传和下载速率（单位为 kB/s）"}),`
`,(0,i.jsx)(r.li,{children:"已使用磁盘的可用分区空间"}),`
`,(0,i.jsx)(r.li,{children:"未接来电数量"}),`
`,(0,i.jsx)(r.li,{children:"每个 LAN 端口的链路速度，单位为 Mbit/s"}),`
`,(0,i.jsx)(r.li,{children:"每个 LAN 端口的接收和发送速率，单位为 kB/s（默认禁用）"}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"二进制传感器",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,i.jsxs)(r.p,{children:["每个 RAID 阵列的健康状态可以通过一个反映 ",(0,i.jsx)(r.code,{children:"degraded"})," 状态的诊断二进制传感器进行监控（OK 表示未降级，PROBLEM 表示已降级）。"]}),`
`,(0,i.jsxs)(r.p,{children:["每个 LAN 端口还有一个诊断链路二进制传感器。当有设备插入该端口且链路已建立时，它为 ",(0,i.jsx)(r.code,{children:"on"}),"。"]}),`
`,(0,i.jsxs)(r.h2,{id:"摄像头",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#摄像头",children:"#"}),"摄像头"]}),`
`,(0,i.jsx)(r.p,{children:"摄像头仅在 Freebox V7（也称为 Freebox Delta）上可用。"}),`
`,(0,i.jsxs)(r.h2,{id:"二进制传感器-1",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器-1",children:"#"}),"二进制传感器"]}),`
`,(0,i.jsx)(r.p,{children:"此平台为您提供监控以下设备的传感器："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"运动传感器"}),`
`,(0,i.jsx)(r.li,{children:"开门器"}),`
`,(0,i.jsx)(r.li,{children:"塑料盖"}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"警报控制面板",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#警报控制面板",children:"#"}),"警报控制面板"]}),`
`,(0,i.jsx)(r.p,{children:"此集成允许您查看和控制 Freebox 警报控制面板。"}),`
`,(0,i.jsxs)(r.h2,{id:"开关",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,i.jsx)(r.p,{children:"此平台为您提供一个开关，用于打开或关闭 Wi-Fi。这将切换路由器的所有 Wi-Fi 接口（所有 SSID 和所有频段）。"}),`
`,(0,i.jsxs)(r.h2,{id:"窗帘",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#窗帘",children:"#"}),"窗帘"]}),`
`,(0,i.jsx)(r.p,{children:"此平台允许您观察和控制与 Freebox Delta 配对的卷帘（Somfy RTS 和 io-homecontrol）。"})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...n.R(),...e.components};return r?(0,i.jsx)(r,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ffreebox.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"初始设置",text:"初始设置",depth:3},{id:"支持的路由器",text:"支持的路由器",depth:3},{id:"在线状态检测",text:"在线状态检测",depth:2},{id:"注意事项",text:"注意事项",depth:3},{id:"按钮",text:"按钮",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:2},{id:"摄像头",text:"摄像头",depth:2},{id:"二进制传感器-1",text:"二进制传感器",depth:2},{id:"警报控制面板",text:"警报控制面板",depth:2},{id:"开关",text:"开关",depth:2},{id:"窗帘",text:"窗帘",depth:2}],title:"Freebox",headingTitle:"Freebox",frontmatter:{title:"Freebox",ha_release:.85,ha_domain:"freebox",ha_integration_type:"device",ha_category:["Routers & network","Network presence","Alarm systems"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@Quentame"],ha_platforms:["alarm_control_panel","binary_sensor","button","camera","cover","device_tracker","diagnostics","sensor","switch"],description:"将 Freebox 路由器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Freebox 路由器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(r,{},{default:d})}}]);