"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["2sl"],{Q3k(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),t=r.r("A");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"nmap-tracker",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#nmap-tracker",children:"#"}),"Nmap Tracker"]}),`
`,(0,n.jsxs)(s.p,{children:["作为基于路由器的设备追踪的替代方案，可以使用 Nmap 直接扫描网络中的设备。要扫描的 IP 地址可以用 Nmap 能理解的任何格式指定，包括网络前缀表示法（",(0,n.jsx)(s.code,{children:"192.168.1.1/24"}),"）和范围表示法（",(0,n.jsx)(s.code,{children:"192.168.1.1-255"}),"）。"]}),`
`,(0,n.jsx)(t.P,{type:"note",title:"Note",children:(0,n.jsx)(s.p,{children:`
请记住，现代智能手机在空闲时通常会关闭 WiFi。像这样简单的追踪器单独使用时可能并不可靠。`})}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Nmap Tracker integration 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=nmap_tracker",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=nmap_tracker",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Nmap Tracker"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:[`一个自定义 Nmap 扫描器的示例：
`,(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/nmap/nmap_customization_example.png",alt:"nmap customization example"})]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Network addresses to scan"})}),"：使用 ",(0,n.jsx)(s.a,{href:"https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing",rel:"noopener noreferrer",target:"_blank",children:"CIDR 表示法"}),"指定要扫描的网络范围。在上面的示例中，将扫描从 ",(0,n.jsx)(s.code,{children:"192.168.100.0"})," 到 ",(0,n.jsx)(s.code,{children:"192.168.103.255"})," 的地址。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Minimum number of minutes between scans of active devices"})}),"：扫描的频率。数值越小，检测设备连接和断开的速度越快，但通常以设备电池续航为代价。上面的示例将每分钟扫描一次。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Network addresses to exclude from scanning"})}),"：不扫描的 IP 地址列表，以逗号分隔。上面的示例将跳过 ",(0,n.jsx)(s.code,{children:"192.168.100.150"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Raw configurable scan options for Nmap"})}),"：Nmap 命令行参数，可用于配置 Nmap 扫描网络的方式。更多详情请参阅 ",(0,n.jsx)(s.a,{href:"https://nmap.org/book/man.html",rel:"noopener noreferrer",target:"_blank",children:"Nmap 参考指南"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["有关如何配置要追踪的人员的说明，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/device_tracker/index.html",children:"设备追踪器集成页面"}),"。"]})]})}function c(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fnmap_tracker.md"]={toc:[{id:"配置",text:"配置",depth:2}],title:"Nmap Tracker",headingTitle:"Nmap Tracker",frontmatter:{title:"Nmap Tracker",ha_release:.7,ha_domain:"nmap_tracker",ha_category:["Network presence"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_platforms:["device_tracker","diagnostics"],description:"将 Nmap 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Nmap 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:c})}}]);