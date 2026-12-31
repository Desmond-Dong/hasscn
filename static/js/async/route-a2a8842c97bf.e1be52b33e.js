"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["f14"],{HgX(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l"),a=i.r("A");function t(e){let s={a:"a",abbr:"abbr",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"ubiquiti-airos",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ubiquiti-airos",children:"#"}),"Ubiquiti airOS"]}),`
`,(0,r.jsxs)(s.p,{children:["Ubiquiti ",(0,r.jsx)(s.abbr,{title:"Ubiquity Internet Service Provider",children:"UISP"})," 系列的",(0,r.jsx)(s.a,{href:"https://techspecs.ui.com/uisp/wireless",rel:"noopener noreferrer",target:"_blank",children:"无线"}),"产品提供了一套全面的设备，专门用于互连不同的地点。只要这些 airOS 设备之间能够相互“看到”，且中间没有（或仅有少量）建筑物或树木等障碍物，就可以建立稳定、高带宽的“波束”。即使是他们最具性价比的设备，也能实现高达 450 Mbps 的真实 TCP/IP 吞吐量，并在长达 10 公里的范围内保持可靠的链路！"]}),`
`,(0,r.jsxs)(s.p,{children:["一个常见的用例是在建筑物、远程站点、邻居之间，甚至您的小屋之间建立无线 ",(0,r.jsx)(s.abbr,{title:"Point-to-Point",children:"PtP"}),"（点对点）或 ",(0,r.jsx)(s.abbr,{title:"Point-to-Multi-Point",children:"PtMP"}),"（点对多点）链路。当传统的光纤或铜缆网络布线不切实际，或者距离对铜缆来说太远时，这具有极大的优势。只要 airOS 设备之间存在",(0,r.jsx)(s.abbr,{title:"Line-of-sight",children:"LoS"}),"（视距），就可以建立稳定、高带宽的“波束”，无需任何额外的基础设施。相比通过接入点（Access Point）网状组网来扩展 WiFi 覆盖范围，这可能是一种改进，因为网状组网可能会降低您 WiFi 网络的容量和性能。"]}),`
`,(0,r.jsx)(s.p,{children:"Home Assistant 目前支持以下平台："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"#binary-sensor",children:"二进制传感器"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"#button",children:"按钮"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"#sensor",children:"传感器"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"#update",children:"更新"})}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"此集成允许用户将网络指标和状态直接拉取到他们的 Home Assistant 仪表盘中，从而在智能家居生态系统中实现高级自动化、通知以及全面的网络监控。"}),`
`,(0,r.jsx)(a.P,{type:"note",title:"Note",children:(0,r.jsxs)(s.p,{children:[`
Ubiquiti UISP 产品无法通过其广受欢迎的 `,(0,r.jsx)(s.a,{href:"/home-assistant/integrations/unifi/index.html",children:"UniFi"})," 软件进行管理。它们通常使用网页浏览器、UISP 移动应用或 UISP 平台（云端或",(0,r.jsx)(s.a,{href:"https://help.uisp.com/hc/en-us/articles/22591008678039-UISP-First-Time-Setup-Installation",rel:"noopener noreferrer",target:"_blank",children:"自托管"}),"）进行配置。"]})}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(s.p,{children:"此集成仅支持运行 airOS 6 或 8，并且已经使用浏览器或 UISP 应用配置过的设备。"}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Ubiquiti airOS device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=airos",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=airos",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Ubiquiti airOS"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"支持的设备",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,r.jsx)(s.p,{children:"虽然对于支持哪些运行 airOS 固件版本 6 或 8 的设备没有已知限制，但以下列出的设备已有成功使用的报告。"}),`
`,(0,r.jsxs)(s.p,{children:["您有可以正常使用的设备吗？我们非常乐意听取",(0,r.jsx)(s.a,{href:"#feedback_section",children:"您的使用体验"}),"，以便将其添加到此列表中！"]}),`
`,(0,r.jsxs)(s.h3,{id:"airos-固件-6",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#airos-固件-6",children:"#"}),"airOS 固件 6"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"NanoStation M5 (NSM5)"}),`
`,(0,r.jsx)(s.li,{children:"NanoStation M5 loco (LocoM5)"}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"airos-固件-8",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#airos-固件-8",children:"#"}),"airOS 固件 8"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"LiteAP GPS (LAP-GPS)"}),`
`,(0,r.jsx)(s.li,{children:"LiteBeam 5AC (LBE-5AC-GEN2)"}),`
`,(0,r.jsx)(s.li,{children:"NanoBeam 5AC (NBE-5AC-Gen2)"}),`
`,(0,r.jsx)(s.li,{children:"NanoStation 5AC Loco (Loco5AC)"}),`
`,(0,r.jsx)(s.li,{children:"PowerBeam 5AC：620 (PBE-5AC-620) 和 Gen2 (PBE-5AC-Gen2)"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"运行角色",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#运行角色",children:"#"}),"运行角色"]}),`
`,(0,r.jsx)(s.p,{children:"根据设备的放置位置，它将被配置为作为中心设备的“接入点”（AP），或作为客户端连接的“工作站”（Station）。一个 AP 可以连接多个工作站，而一个工作站通常只连接到一个 AP。"}),`
`,(0,r.jsx)(s.p,{children:"特别是对于工作站，它们可以以“桥接”（Bridge）或“路由”（Router）角色运行："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"在“桥接”模式下，这是默认且最常见的配置"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["airOS 设备只是桥接无线和有线连接。简单来说，它就像一根透明的网线，对工作站和 ",(0,r.jsx)(s.abbr,{title:"Access Point",children:"AP"})," 两侧的设备都是不可见的。"]}),`
`,(0,r.jsx)(s.li,{children:"此模式非常适合扩展网络的覆盖范围，而无需引入新的子网或管理额外的路由。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"在“路由”模式下，airOS 设备"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["充当一个小型路由器，执行 ",(0,r.jsx)(s.abbr,{title:"Network Address Translation",children:"NAT"}),"（网络地址转换），并为连接到其 ",(0,r.jsx)(s.abbr,{title:"Local Area Network",children:"LAN"}),"（局域网）端口的设备提供 ",(0,r.jsx)(s.abbr,{title:"Dynamic Host Configuration Protocol",children:"DHCP"})," 服务。"]}),`
`,(0,r.jsxs)(s.li,{children:["还可以配置为 ",(0,r.jsx)(s.abbr,{title:"Point-to-Point Protocol over Ethernet",children:"PPPoE"})," 客户端，通过中央 ",(0,r.jsx)(s.abbr,{title:"Point-to-Point Protocol over Ethernet",children:"PPPoE"})," 服务器进行身份验证，以获取其 IP 地址、网关和其他网络设置。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"在桥接模式和路由模式之间进行选择取决于网络架构，以及该设备是用于扩展现有网络（桥接）还是创建新的子网（路由）。"}),`
`,(0,r.jsxs)(s.h2,{id:"按钮",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,r.jsxs)(s.h3,{id:"重启",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重启",children:"#"}),"重启"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"，可以启用以提供一个重启设备的按钮。"]}),`
`,(0,r.jsxs)(s.h2,{id:"传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsxs)(s.h3,{id:"网络角色",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#网络角色",children:"#"}),"网络角色"]}),`
`,(0,r.jsxs)(s.p,{children:["指示设备在您网络中的角色，即“bridge”（桥接）或“router”（路由）（更多信息请参阅",(0,r.jsx)(s.a,{href:"#operating-roles",children:"运行角色"}),"）。"]}),`
`,(0,r.jsxs)(s.h3,{id:"无线频率",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无线频率",children:"#"}),"无线频率"]}),`
`,(0,r.jsx)(s.p,{children:"为此设备设置的基础频率。"}),`
`,(0,r.jsxs)(s.h3,{id:"无线-ssid",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无线-ssid",children:"#"}),"无线 SSID"]}),`
`,(0,r.jsxs)(s.p,{children:["此设备使用的 ",(0,r.jsx)(s.abbr,{title:"Service Set Identifier",children:"SSID"}),"（即无线网络名称）。"]}),`
`,(0,r.jsxs)(s.h3,{id:"下载容量与上传容量",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#下载容量与上传容量",children:"#"}),"下载容量与上传容量"]}),`
`,(0,r.jsx)(s.p,{children:"指示设备之间下载和上传的估计最大链路容量（带宽）。"}),`
`,(0,r.jsxs)(s.h3,{id:"接收吞吐量与发送吞吐量",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#接收吞吐量与发送吞吐量",children:"#"}),"接收吞吐量与发送吞吐量。"]}),`
`,(0,r.jsx)(s.p,{children:"这些传感器显示此设备的实际数据传输速率（接收和发送）。"}),`
`,(0,r.jsxs)(s.h3,{id:"天线增益",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#天线增益",children:"#"}),"天线增益"]}),`
`,(0,r.jsxs)(s.p,{children:["设备天线的性能，单位为 ",(0,r.jsx)(s.abbr,{title:"decibels",children:"dB"}),"（分贝）。请参阅 Wikipedia 上的 ",(0,r.jsx)(s.a,{href:"https://en.wikipedia.org/wiki/Gain_(antenna)",rel:"noopener noreferrer",target:"_blank",children:"Gain"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"更新",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新",children:"#"}),"更新"]}),`
`,(0,r.jsx)(s.p,{children:"支持为运行固件 v8 的设备进行固件更新。会提供指向发行说明的链接，我们强烈建议您查阅这些说明，以避免出现不可预见的后果。从 Home Assistant 启动更新将下载可用的固件并开始在设备上安装。"}),`
`,(0,r.jsx)(a.P,{type:"important",title:"Important",children:(0,r.jsx)(s.p,{children:`
更新固件会中断连接。请务必查阅发行说明以确认兼容性，并遵循 Ubiquiti 为您的本地和远程设备推荐的任何升级顺序。
请先更新正确的一侧，以避免失去对远程设备的访问权限，尤其是当它在物理上距离很远或难以现场排查时。`})}),`
`,(0,r.jsxs)(s.h2,{id:"数据更新",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(s.p,{children:"设备数据每 60 秒轮询一次。固件可用性每天检查一次。"}),`
`,(0,r.jsxs)(s.h2,{id:"示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,r.jsxs)(s.h3,{id:"检测链路劣化",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#检测链路劣化",children:"#"}),"检测链路劣化"]}),`
`,(0,r.jsxs)(s.p,{children:["由于两个工作站之间需要保持",(0,r.jsx)(s.abbr,{title:"Line-of-Sight",children:"LoS"}),"（视距），它们之间的距离越远，路径偶尔被遮挡的可能性就越大。建筑工地的起重机可能会挡住路径，或者您当地的窗户清洁工可能轻微碰到了您的接入点，导致其天线错位。虽然链路可能仍在运行，但它肯定无法提供之前的容量。此自动化示例将在您链路的容量带宽发生意外变化时通知您。"]}),`
`,(0,r.jsx)(s.p,{children:"当您的 NanoStation 报告的下载或上传容量显著低于其预期性能水平时，此自动化将被触发。"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  alias"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'UISP NanoStation Link Capacity Warning'"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" numeric_state"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"sensor.nanostation_5ac_access_point_download_capacity"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"sensor.nanostation_5ac_access_point_upload_capacity"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    for"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      hours"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      minutes"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 5"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      seconds"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    above"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 360000"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  conditions"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" []"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.send_message"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      metadata"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {}"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      data"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        message"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Point-to-Point capacity loss, please check your wireless links"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      target"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.notifier"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:["上面的示例目前针对的是 450 Mbit/s 的 25% 劣化。如果您想以动态方式考虑实际容量，我们建议研究 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/statistics/index.html",children:"Statistics"})," 集成。"]}),`
`,(0,r.jsxs)(s.h2,{id:"故障排除",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(s.h3,{id:"访问本地设备",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#访问本地设备",children:"#"}),"访问本地设备"]}),`
`,(0,r.jsx)(s.p,{children:"如果您需要直接配置设备，可以通过以下方式找到您设备的链接："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，选择您的集成和设备。"]}),`
`,(0,r.jsx)(s.li,{children:"在设备条目上，选择为配置 URL 提供的链接（通常位于 [mdi:dots-vertical] 图标旁边）。"}),`
`,(0,r.jsxs)(s.li,{children:["按照设备网页界面上的说明操作，或查阅 ",(0,r.jsx)(s.a,{href:"https://dl.ubnt.com/guides/airOS/airOS_UG_V80.pdf",rel:"noopener noreferrer",target:"_blank",children:"airOS 8 手册 (PDF)"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"调整更新间隔",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#调整更新间隔",children:"#"}),"调整更新间隔"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"#data-updates",children:"默认间隔"}),"被认为是最佳实践。更新过于频繁可能会给您的桥接设备带来相当大的负载，导致意外结果或数据缺失。"]}),`
`,(0,r.jsx)(s.p,{children:"如果您想定义设备轮询数据的特定时间间隔，可以禁用默认的轮询间隔，并创建自己的轮询自动化。"}),`
`,(0,r.jsx)(s.p,{children:"要关闭默认轮询并创建自己的轮询自动化，请按照以下步骤操作："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，并选择您的集成。"]}),`
`,(0,r.jsxs)(s.li,{children:["在集成条目上，选择三个点 [mdi:dots-vertical] 菜单，然后选择",(0,r.jsx)(s.strong,{children:"系统选项"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["关闭",(0,r.jsx)(s.strong,{children:"启用变更轮询"}),"，然后选择",(0,r.jsx)(s.strong,{children:"更新"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"如果 Home Assistant 要求您重启，请重启它。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，并选择",(0,r.jsx)(s.strong,{children:"创建自动化"})," > ",(0,r.jsx)(s.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,r.jsx)(s.li,{children:"添加您希望轮询数据时的触发器和条件。"}),`
`,(0,r.jsxs)(s.li,{children:["选择",(0,r.jsx)(s.strong,{children:"添加动作"}),"，选择",(0,r.jsx)(s.strong,{children:"按类型"}),"，选择",(0,r.jsx)(s.strong,{children:"执行动作"}),"，然后选择",(0,r.jsx)(s.strong,{children:"执行动作"}),"旁边的 ",(0,r.jsx)(s.strong,{children:"+"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在",(0,r.jsx)(s.strong,{children:"动作"}),"下，搜索并选择",(0,r.jsx)(s.a,{href:"/home-assistant/actions/homeassistant.update_entity/index.html",children:(0,r.jsx)(s.strong,{children:"更新实体"})}),"动作。"]}),`
`,(0,r.jsxs)(s.li,{children:["在",(0,r.jsx)(s.strong,{children:"要更新的实体"}),`下，选择您想要轮询的实体。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"您只能选择实体。不支持区域、设备和标签。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["选择",(0,r.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"许多集成最多每 10 秒更新一次数据。如果您更频繁地轮询，Home Assistant 会等到 10 秒过后才会再次更新数据。"}),`
`,(0,r.jsxs)(s.h3,{id:"诊断数据",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#诊断数据",children:"#"}),"诊断数据"]}),`
`,(0,r.jsx)(s.p,{children:"如果您需要创建 issue 来报告错误，或者想要检查诊断数据，请使用以下方法检索诊断信息："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，选择您的集成和设备。"]}),`
`,(0,r.jsxs)(s.li,{children:[`在集成条目上，选择 [mdi:dots-vertical]。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["然后，选择 ",(0,r.jsx)(s.strong,{children:"Download diagnostics"}),"（下载诊断数据），将会下载一个 JSON 文件。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.li,{children:"您可以检查下载的文件，或者在需要时将其上传到您的 issue 报告中。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"移除集成",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。在 Home Assistant 或运行 airOS 的设备上无需任何额外步骤。"}),`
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
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fairos.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"airos-固件-6",text:"airOS 固件 6",depth:3},{id:"airos-固件-8",text:"airOS 固件 8",depth:3},{id:"运行角色",text:"运行角色",depth:2},{id:"按钮",text:"按钮",depth:2},{id:"重启",text:"重启",depth:3},{id:"传感器",text:"传感器",depth:2},{id:"网络角色",text:"网络角色",depth:3},{id:"无线频率",text:"无线频率",depth:3},{id:"无线-ssid",text:"无线 SSID",depth:3},{id:"下载容量与上传容量",text:"下载容量与上传容量",depth:3},{id:"接收吞吐量与发送吞吐量",text:"接收吞吐量与发送吞吐量。",depth:3},{id:"天线增益",text:"天线增益",depth:3},{id:"更新",text:"更新",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"示例",text:"示例",depth:2},{id:"检测链路劣化",text:"检测链路劣化",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"访问本地设备",text:"访问本地设备",depth:3},{id:"调整更新间隔",text:"调整更新间隔",depth:3},{id:"诊断数据",text:"诊断数据",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Ubiquiti airOS",headingTitle:"Ubiquiti airOS",frontmatter:{title:"Ubiquiti airOS",ha_release:2025.8,ha_domain:"airos",ha_integration_type:"device",ha_category:["Routers & network"],ha_iot_class:"Local Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@CoMPaTech"],ha_platforms:["binary_sensor","button","diagnostics","sensor","update"],description:"Ubiquiti UISP airOS 集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"Ubiquiti UISP airOS 集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:l})}}]);