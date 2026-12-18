"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["mmt"],{Kpc(e,s,n){n.N(s);var r=n.r("X1"),i=n.r("l"),t=n.r("A");function d(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"asuswrt",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#asuswrt",children:"#"}),"ASUSWRT"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"ASUSWRT"})," 集成 可以将 Home Assistant 连接到运行 ASUSWRT 固件的 ASUS 路由器。"]}),`
`,(0,r.jsx)(s.p,{children:"目前 Home Assistant 支持以下设备类型："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"在线检测（Presence Detection）"})," - ASUSWRT 平台通过查看连接到基于 ASUSWRT 的路由器的设备来提供在线检测。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"传感器（Sensor）"})," - ASUSWRT 传感器平台允许您在 Home Assistant 中从 ASUS 路由器获取信息。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 ASUSWRT hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=asuswrt",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=asuswrt",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"ASUSWRT"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(t.P,{type:"important",title:"Important",children:(0,r.jsxs)(s.p,{children:[`
如果您选择使用 `,(0,r.jsx)(s.code,{children:"protocol: telnet"}),"，则需要在路由器上启用 telnet。"]})}),`
`,(0,r.jsxs)(s.h3,{id:"传感器配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器配置",children:"#"}),"传感器配置"]}),`
`,(0,r.jsx)(s.p,{children:"这些传感器会自动创建并关联到路由器设备："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"已连接设备传感器"}),`
`,(0,r.jsxs)(s.li,{children:["下载传感器（unit_of_measurement: Gigabyte - ",(0,r.jsx)(s.em,{children:"每日累计"}),"）"]}),`
`,(0,r.jsx)(s.li,{children:"下载速度传感器（unit_of_measurement: Mbit/s）"}),`
`,(0,r.jsxs)(s.li,{children:["上传传感器（unit_of_measurement: Gigabyte - ",(0,r.jsx)(s.em,{children:"每日累计"}),"）"]}),`
`,(0,r.jsx)(s.li,{children:"上传速度传感器（unit_of_measurement: Mbit/s）"}),`
`,(0,r.jsx)(s.li,{children:"负载平均值传感器（1分钟、5分钟、15分钟）"}),`
`,(0,r.jsx)(s.li,{children:"温度传感器（2 GHz、5 GHz、6 GHz、CPU）。只会创建您的路由器上可用的温度传感器。"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"如果集成配置为使用 http(s) 协议，还将提供以下传感器："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"CPU 使用率传感器（总体和单核的百分比）"}),`
`,(0,r.jsx)(s.li,{children:"内存使用率传感器（百分比）"}),`
`,(0,r.jsx)(s.li,{children:"可用内存传感器（Megabyte）"}),`
`,(0,r.jsx)(s.li,{children:"已用内存传感器（Megabyte）"}),`
`,(0,r.jsx)(s.li,{children:"上次启动传感器（Timestamp）"}),`
`,(0,r.jsx)(s.li,{children:"运行时间传感器（HH:MM:SS）"}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["默认情况下，集成会为 HA 已通过其他集成了解的设备创建",(0,r.jsx)(s.strong,{children:"已启用"}),"的设备追踪器（Device Tracker）实体。ASUSWRT 集成会为网络上的其他设备创建",(0,r.jsx)(s.strong,{children:"已禁用"}),"的 device_tracker 实体，用户可以在 Home Assistant 图形界面中手动启用它们：前往 设置 > 设备与服务 > 实体。按 集成 = ASUSWRT 过滤。按 状态 = 已禁用 过滤。现在您应该能看到已禁用的 device_tracker 实体，并可以根据需要逐个启用它们。"]}),`
`,(0,r.jsxs)(s.h2,{id:"选项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,r.jsx)(s.p,{children:"要为 ASUSWRT 定义选项，请按照以下步骤操作："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["在 Home Assistant 中，前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"如果配置了多个 ASUSWRT 实例，请选择要配置的实例。"}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"在卡片上，选择齿轮图标 [mdi:cog-outline]。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"如果卡片上没有齿轮图标，则该集成不支持此设备的选项。"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{src:"/home-assistant/images/screenshots/device-options.png",alt:'屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标'})}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["编辑选项，然后选择 ",(0,r.jsx)(s.strong,{children:"提交"})," 以保存更改。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Consider home"})}),"：在将已断开连接的设备视为 ",(0,r.jsx)(s.code,{children:"not at home"}),"（不在家）之前必须经过的秒数。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Track unknown"})}),"：启用此选项以同时追踪没有名称的设备。名称将被 MAC 地址取代。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Interface"})}),"：您想要获取统计信息的接口（例如 eth0、eth1 等）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Dnsmasq"})}),"：路由器中 ",(0,r.jsx)(s.code,{children:"dnsmasq.leases"})," 文件的位置。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Require IP"})}),"：设备是否必须具有 IP（此选项仅适用于接入点模式）。"]}),`
`]}),`
`,(0,r.jsx)(t.P,{type:"note",title:"Note",children:(0,r.jsxs)(s.p,{children:[`
如果您不想自动追踪新检测到的设备，请禁用集成系统选项 `,(0,r.jsx)(s.code,{children:"Enable new added entities"})]})}),`
`,(0,r.jsxs)(s.h2,{id:"padavan-自定义固件rt-n56u-项目",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#padavan-自定义固件rt-n56u-项目",children:"#"}),"Padavan 自定义固件（rt-n56u 项目）"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"https://bitbucket.org/padavan/rt-n56u",rel:"noopener noreferrer",target:"_blank",children:"rt-n56u 项目"})," 并不会将 ",(0,r.jsx)(s.code,{children:"dnsmasq.leases"})," 存储在 ",(0,r.jsx)(s.code,{children:"/var/lib/misc/"})," 中，而 ",(0,r.jsx)(s.code,{children:"asuswrt"})," 是在该位置存储用于追踪已连接设备的文件。不过，通过将 ",(0,r.jsx)(s.code,{children:"dnsmasq"})," 选项设置为 ",(0,r.jsx)(s.code,{children:"/tmp"}),"，此集成仍然可以与 rt-n56u 项目一起使用。"]}),`
`,(0,r.jsxs)(s.p,{children:["要收集 ",(0,r.jsx)(s.code,{children:"WAN"})," 端口的统计信息，请将 ",(0,r.jsx)(s.code,{children:"interface"})," 选项设置为 ",(0,r.jsx)(s.code,{children:"eth3"}),"，这是 rt-n56u 项目使用的接口。"]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(d,{...e})}):d(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fasuswrt.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"传感器配置",text:"传感器配置",depth:3},{id:"选项",text:"选项",depth:2},{id:"padavan-自定义固件rt-n56u-项目",text:"Padavan 自定义固件（rt-n56u 项目）",depth:2}],title:"ASUSWRT",headingTitle:"ASUSWRT",frontmatter:{title:"ASUSWRT",ha_release:.83,ha_domain:"asuswrt",ha_integration_type:"hub",ha_category:["Routers & network","Network presence"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@kennedyshead","@ollo69","@Vaskivskyi"],ha_platforms:["device_tracker","diagnostics","sensor"],description:"如何将 ASUSWRT 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何将 ASUSWRT 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:l})}}]);