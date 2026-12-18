"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["5d"],{N7(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),l=r.r("A");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"smlight-slzb",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#smlight-slzb",children:"#"}),"SMLIGHT SLZB"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"SMLIGHT SLZB"})," 集成 允许您直接从 Home Assistant 监控和管理您的 ",(0,i.jsx)(s.a,{href:"https://smlight.tech/",rel:"noopener noreferrer",target:"_blank",children:"SLZB"})," 设备。该集成提供了对 SLZB 设备 Web UI 中许多功能的直接访问，例如管理固件更新、通过诊断传感器监控设备健康状况，以及控制 LED 模式或重启设备等设置。"]}),`
`,(0,i.jsxs)(s.h2,{id:"使用场景",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,i.jsx)(s.p,{children:"以下是一些在智能家居中使用 SMLIGHT 集成的示例："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"自动非高峰时段升级：设置一个自动化，在非高峰时段（例如周二凌晨 3:00）自动安装 SMLIGHT 核心或 Zigbee 固件更新，确保您的协调器始终保持最新，无需人工干预，也不会中断网络。"}),`
`,(0,i.jsxs)(s.li,{children:["状态 LED 睡眠计划：使用自动化，在夜间房间有人或您的房屋进入“睡眠”模式时，通过切换 ",(0,i.jsx)(s.strong,{children:"Disable LEDs"})," 开关来关闭状态 LED。"]}),`
`,(0,i.jsxs)(s.li,{children:["硬件健康警报：创建一个自动化，当 ",(0,i.jsx)(s.strong,{children:"Core temperature"})," 或 ",(0,i.jsx)(s.strong,{children:"Zigbee temperature"})," 超过阈值（例如 65°C）时发送警报，这在设备安装在炎热的阁楼、服务器机柜或电气间时尤其有用。"]}),`
`,(0,i.jsx)(s.li,{children:"红外（IR）控制：通过红外集成将 SLZB-Ultima 设备的红外发射器实体连接到媒体播放器或气候平台，在检测到房间有人时自动控制旧款电视或空调。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsx)(s.p,{children:"您需要一个受支持的 SLZB 适配器。"}),`
`,(0,i.jsx)(s.p,{children:"该集成已在以下设备上测试通过。这些型号较新的“U”变体也受支持。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"https://smlight.tech/product/slzb-06",rel:"noopener noreferrer",target:"_blank",children:"SLZB-06"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"https://smlight.tech/product/slzb-06m",rel:"noopener noreferrer",target:"_blank",children:"SLZB-06M"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"https://smlight.tech/product/slzb-06mg24",rel:"noopener noreferrer",target:"_blank",children:"SLZB-06Mg24"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"https://smlight.tech/product/slzb-06p7",rel:"noopener noreferrer",target:"_blank",children:"SLZB-06p7"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"https://smlight.tech/product/slzb-06p10/",rel:"noopener noreferrer",target:"_blank",children:"SLZB-06p10"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"https://smlight.tech/global/slzb06mg26",rel:"noopener noreferrer",target:"_blank",children:"SLZB-06Mg26"})}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["多射频设备 - 将为第二个 Zigbee 射频创建额外的实体，包括 Zigbee 固件更新、温度传感器、路由器重新连接按钮和固件类型。（注意：Zigbee 重启和刷机模式按钮在两个射频之间共享。）需要核心固件 ",(0,i.jsx)(s.code,{children:"v2.8.x"})," 或更高版本。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"https://smlight.tech/product/slzb-mr1/",rel:"noopener noreferrer",target:"_blank",children:"SLZB-MR1"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"https://smlight.tech/product/slzb-mr2/",rel:"noopener noreferrer",target:"_blank",children:"SLZB-MR2"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"https://smlight.tech/product/slzb-mr3/",rel:"noopener noreferrer",target:"_blank",children:"SLZB-MR3"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"https://smlight.tech/product/slzb-mr4/",rel:"noopener noreferrer",target:"_blank",children:"SLZB-MR4"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"https://smlight.tech/product/slzb-mr5/",rel:"noopener noreferrer",target:"_blank",children:"SLZB-MR5"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"https://smlight.tech/global/slzb-ultima",rel:"noopener noreferrer",target:"_blank",children:"SLZB-Ultima3"})}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["您的 SLZB 设备上的核心固件必须为 ",(0,i.jsx)(s.code,{children:"v2.3.6"})," 或更新版本。如果您使用的是较旧的 ",(0,i.jsx)(s.code,{children:"v2.x.x"})," 版本，可以在 Home Assistant 中进行更新。如果您使用的是 ",(0,i.jsx)(s.code,{children:"v0.9.9"}),"，请在安装此集成之前使用 ",(0,i.jsx)(s.a,{href:"https://smlight.tech/flasher/#SLZB-06",rel:"noopener noreferrer",target:"_blank",children:"SMLIGHT 网页刷机工具"})," 进行更新。"]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 SMLIGHT SLZB device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=smlight",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=smlight",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"SMLIGHT SLZB"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Host"})}),"：您的 SLZB 设备的主机名或 IP 地址"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Username"})}),"：登录您的 SLZB 设备 Web 界面的用户名"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Password"})}),"：登录您的 SLZB 设备 Web 界面的密码"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"SMLIGHT"})," 集成 将每 5 分钟轮询一次传感器更新，但互联网连接传感器除外，该传感器每 15 分钟检查一次。核心和 Zigbee 固件更新每天检查一次。"]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(s.h3,{id:"传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsx)(s.p,{children:"将创建以下传感器："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Core temperature"})," - 核心 ESP32 的温度"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Zigbee temperature"})," - Zigbee CC2652 或 EFR32 芯片的温度"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Core uptime"})," - 核心设备的运行时间"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Zigbee uptime"})," - 与 ZHA/Z2M 的 Zigbee 连接运行时间"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"RAM usage"})," - 监控 RAM 使用情况"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"PSRAM usage"})," - 监控 PSRAM 使用情况（仅限 U 系列设备）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"FS usage"})," - 监控文件系统使用情况"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Connection mode"})," - 连接模式 - 以太网、Wi-Fi 或 USB"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Ethernet"})," - 以太网连接状态"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Internet"})," - 互联网连接状态"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"VPN"})," - WireGuard VPN 客户端连接状态"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Wi-Fi"})," - Wi-Fi 连接状态"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Firmware channel"})," - 更新通道：稳定版或开发版固件，或当前安装的固件。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Zigbee type"})," - Zigbee 芯片的当前模式：协调器、路由器或 Thread。仅适用于通过 SMLIGHT Web UI 通过 OTA 安装的官方固件。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"按钮",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,i.jsx)(s.p,{children:"将创建以下按钮："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Core restart"})," - 重启核心 ESP32"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Zigbee restart"})," - 重启 Zigbee CC2652 或 EFR32 芯片"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Zigbee flash mode"})," - 将 Zigbee 芯片触发进入引导加载程序刷机模式，以便进行刷机。激活后，可以通过网络套接字刷写 Zigbee 固件。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Reconnect Zigbee router"})," - 将路由器置于配对模式以加入新的 Zigbee 网络。仅当 SLZB 设备处于 Zigbee 路由器模式时才会创建此按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"开关",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,i.jsx)(s.p,{children:"将创建以下开关："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Auto Zigbee update"})," - 允许 SLZB 上的核心固件管理 Zigbee 固件更新，并在更新发布时自动安装。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Disable LEDs"})," - 禁用 SLZB 设备上的所有 LED。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"LED night mode"})," - 启用夜间模式，根据 SLZB Web UI 中设置的时间在夜间关闭 LED。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Enable VPN"})," - 启用 WireGuard VPN 客户端（需要通过 SMLIGHT Web UI 进行配置）。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"如果从 SLZB 设备 Web 界面更改设置，开关将实时更新。"}),`
`,(0,i.jsxs)(s.h3,{id:"更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新",children:"#"}),"更新"]}),`
`,(0,i.jsx)(s.p,{children:"将创建以下更新实体："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Core firmware"})," - SLZB 固件的核心固件更新"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Zigbee firmware"})," - Zigbee 芯片的固件更新"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Z-Wave firmware"})," - Z-Wave 芯片的固件更新（适用于带有 Z-Wave 射频的设备）"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant 中提供的更新将与您当前安装的固件相匹配。这基于固件通道（dev、release），对于 Zigbee 还基于固件类型（协调器、路由器、Thread）。如果您希望切换通道，请在 SMLIGHT Web UI 中安装不同的固件类型。当有新的固件更新可供安装时，您将收到通知。"}),`
`,(0,i.jsxs)(s.h4,{id:"安装特定固件版本",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装特定固件版本",children:"#"}),"安装特定固件版本"]}),`
`,(0,i.jsx)(s.p,{children:"默认情况下，更新实体会安装最新固件。您也可以安装特定版本，例如在更新后回退到之前的版本。"}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["转到 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["搜索并选择 ",(0,i.jsx)(s.strong,{children:"Update: Install update"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["作为目标，选择您的 SLZB 设备的 ",(0,i.jsx)(s.strong,{children:"Core firmware"}),"、",(0,i.jsx)(s.strong,{children:"Zigbee firmware"})," 或 ",(0,i.jsx)(s.strong,{children:"Z-Wave firmware"})," 更新实体。"]}),`
`,(0,i.jsxs)(s.li,{children:["启用 ",(0,i.jsx)(s.strong,{children:"Version"})," 并输入您要安装的版本。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"Perform action"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["您还可以在自动化或脚本中使用带版本的 ",(0,i.jsx)(s.strong,{children:"Install update"})," 动作。"]}),`
`,(0,i.jsxs)(s.p,{children:["对于核心固件，版本类似于 ",(0,i.jsx)(s.code,{children:"v3.4.3.dev1"}),"。对于 Zigbee 固件，则是固件发布日期，例如 ",(0,i.jsx)(s.code,{children:"20250212"}),"。您只能安装 SMLIGHT 在您设备当前固件通道上提供的版本，对于 Zigbee，还须匹配其当前固件类型。如果版本不可用或已安装，Home Assistant 会显示错误。安装核心固件会重启 SLZB 设备。"]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"安装指定核心固件版本的 YAML 示例"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: update.install"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: update.slzb_ultima3_core_firmware"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    version: "v3.4.3.dev1"'})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["更多详情，请参阅 ",(0,i.jsx)(s.a,{href:"/home-assistant/actions/update.install/index.html",children:(0,i.jsx)(s.strong,{children:"Install update"})})," 动作。"]}),`
`,(0,i.jsxs)(s.h3,{id:"外设",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#外设",children:"#"}),"外设"]}),`
`,(0,i.jsx)(s.p,{children:"SLZB-Ultima 设备支持其他 SLZB 适配器所没有的额外外设，包括 Ambilight LED 灯带、红外遥控器和蜂鸣器。对这些外设的支持正在逐步添加。目前提供以下实体。"}),`
`,(0,i.jsxs)(s.h4,{id:"灯",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯",children:"#"}),"灯"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Ambilight"})," - 控制 Ultima 设备正面的 LED 灯带，包括选择内置效果。某些效果使用的 ",(0,i.jsx)(s.code,{children:"color2"}),"、",(0,i.jsx)(s.code,{children:"speed"})," 和 ",(0,i.jsx)(s.code,{children:"direction"})," 属性尚不支持。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"红外",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#红外",children:"#"}),"红外"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Infrared emitter"})," - 允许其他集成发送红外命令。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Infrared receiver"})," - 允许其他集成接收红外信号。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["更多详情，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/infrared/index.html",children:"红外集成"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"蓝牙远程适配器代理",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#蓝牙远程适配器代理",children:"#"}),"蓝牙远程适配器（代理）"]}),`
`,(0,i.jsx)(s.p,{children:"运行 SLZB-OS 的 SMLIGHT SLZB U 系列设备可以充当蓝牙远程适配器（代理）。它们扫描蓝牙广播数据并将其转发给 Home Assistant。"}),`
`,(0,i.jsx)(s.p,{children:"要使用蓝牙远程适配器，您需要："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["一台运行 SLZB-OS ",(0,i.jsx)(s.code,{children:"v3.3.3.dev7"})," 或更高版本的 SLZB U 系列设备。"]}),`
`,(0,i.jsxs)(s.li,{children:["Home Assistant ",(0,i.jsx)(s.code,{children:"2026.8"})," 或更高版本。"]}),`
`,(0,i.jsx)(s.li,{children:"在 Home Assistant 中设置好的 SMLIGHT SLZB 集成。"}),`
`,(0,i.jsx)(s.li,{children:"蓝牙集成。SMLIGHT 集成会将其作为依赖项加载。"}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["您还必须在 SMLIGHT 集成选项中选择一种",(0,i.jsx)(s.a,{href:"/home-assistant/connectivity/bluetooth/index.html#scanning-modes",children:"扫描模式"}),"："]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["转到 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"SMLIGHT SLZB"})," 集成卡片上，选择选项（齿轮）图标。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择一种 ",(0,i.jsx)(s.strong,{children:"Bluetooth scanning mode"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["扫描模式默认为 ",(0,i.jsx)(s.strong,{children:"Disabled"}),"。选择 ",(0,i.jsx)(s.strong,{children:"Disabled"})," 以外的模式即可启用蓝牙扫描和远程适配器。"]}),`
`,(0,i.jsxs)(s.p,{children:["更多信息，请参阅 ",(0,i.jsx)(s.a,{href:"https://smlight.tech/support/manuals/books/slzb-os/page/bluetooth-low-energy",rel:"noopener noreferrer",target:"_blank",children:"SMLIGHT 蓝牙低功耗文档"}),"。"]}),`
`,(0,i.jsx)(l.P,{type:"important",title:"Important",children:(0,i.jsxs)(s.p,{children:[`
将模式从 `,(0,i.jsx)(s.strong,{children:"Disabled"})," 更改为其他模式，或更改回 ",(0,i.jsx)(s.strong,{children:"Disabled"}),"，会重启 SLZB 设备以应用更改。在重启期间，其 Zigbee 或 Thread 射频不可用。连接到它们的应用程序（例如 ZHA、Zigbee2MQTT 或 OpenThread 边界路由器）会失去连接，并且可能无法自动重新连接。请在方便的时候进行此更改，并在之后检查这些应用程序。在其他模式之间切换不会重启设备。"]})}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsx)(s.p,{children:`
SMLIGHT 设备_不_支持代理活动（GATT）连接。`})}),`
`,(0,i.jsxs)(s.p,{children:["更多详情，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/bluetooth.html",children:"蓝牙集成"}),"中的",(0,i.jsx)(s.a,{href:"/home-assistant/connectivity/bluetooth/index.html#remote-adapters-bluetooth-proxies",children:"远程适配器（蓝牙代理）"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"动作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作",children:"#"}),"动作"]}),`
`,(0,i.jsxs)(s.h2,{id:"动作列表",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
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
`]}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsx)(s.p,{children:"某些高级功能无法直接在此集成中支持，必须通过 SLZB 设备的 Web UI 进行配置："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"切换固件更新通道（例如稳定版或开发版）。"}),`
`,(0,i.jsx)(s.li,{children:"更改固件模式（例如 Zigbee 协调器、Zigbee 路由器或 OpenThread）。"}),`
`,(0,i.jsx)(s.li,{children:"配置安全设置。"}),`
`,(0,i.jsx)(s.li,{children:"调整网络设置。"}),`
`,(0,i.jsx)(s.li,{children:"设置 WireGuard VPN 客户端。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["在极少数情况下，如果您在固件更新后遇到问题，可以按照",(0,i.jsx)(s.a,{href:"#installing-a-specific-firmware-version",children:"安装特定固件版本"}),"中所述从 Home Assistant 回退到之前的固件版本，或从设备的 Web UI 进行回退。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"如果您需要通过 IPv6 访问 SLZB 设备，可以在设备的 Web UI 中启用此功能。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["如果集成出现任何问题，请",(0,i.jsx)(s.a,{href:"https://github.com/home-assistant/core/issues/new?template=bug_report.yml",rel:"noopener noreferrer",target:"_blank",children:"在 GitHub 上提交 issue"}),"，并附上 SMLIGHT 集成页面中的设备诊断信息。包含诊断信息将有助于更高效地识别和解决问题。"]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fsmlight.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"按钮",text:"按钮",depth:3},{id:"开关",text:"开关",depth:3},{id:"更新",text:"更新",depth:3},{id:"安装特定固件版本",text:"安装特定固件版本",depth:4},{id:"外设",text:"外设",depth:3},{id:"灯",text:"灯",depth:4},{id:"红外",text:"红外",depth:4},{id:"蓝牙远程适配器代理",text:"蓝牙远程适配器（代理）",depth:2},{id:"动作",text:"动作",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2}],title:"SMLIGHT SLZB",headingTitle:"SMLIGHT SLZB",frontmatter:{title:"SMLIGHT SLZB",ha_release:2024.9,ha_domain:"smlight",ha_integration_type:"device",ha_category:["Wireless protocols"],ha_iot_class:"Local Push",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@tl-sl"],ha_platforms:["binary_sensor","button","diagnostics","infrared","light","sensor","switch","update"],description:"SMLIGHT SLZB 集成允许用户直接在 Home Assistant 中监控和管理其 SMLIGHT SLZB 设备。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"SMLIGHT SLZB 集成允许用户直接在 Home Assistant 中监控和管理其 SMLIGHT SLZB 设备。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:h})}}]);