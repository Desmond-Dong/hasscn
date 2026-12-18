"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ebv"],{G0N(e,s,n){n.N(s);var r=n.r("X1"),i=n.r("l"),l=n.r("A");function d(e){let s={a:"a",abbr:"abbr",br:"br",code:"code",details:"details",em:"em",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.p,{children:["将 ",(0,r.jsx)(s.a,{href:"https://shelly.com",rel:"noopener noreferrer",target:"_blank",children:"Shelly 设备"}),"集成到 Home Assistant 中。"]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Shelly device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=shelly",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=shelly",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Shelly"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Host"})}),"：Shelly 设备的主机名或 IP 地址。您可以在路由器中找到它。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Port"})}),"：设备的自定义 TCP 端口。仅当设备通过 Shelly Range Extender 连接时才需要更改。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Verify SSL"})}),"：通过 HTTPS（端口 443，Gen2+）连接时验证 SSL/TLS 证书。仅当设备使用的证书由您的 Home Assistant 实例信任的证书颁发机构签名时才启用此选项。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"选项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,r.jsx)(s.p,{children:"要为 Shelly 定义选项，请按照以下步骤操作："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["在 Home Assistant 中，前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"如果配置了多个 Shelly 实例，请选择要配置的实例。"}),`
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
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Bluetooth scanner mode"})}),"：选择 Shelly 扫描蓝牙设备的方式。",(0,r.jsx)(s.br,{})," 大多数情况下推荐使用 ",(0,r.jsx)(s.strong,{children:"Auto"}),"。Shelly 被动监听，仅在需要时短暂切换到主动扫描，可为您蓝牙设备节省约 95% 的扫描相关电量消耗，同时仍能快速发现设备和更新。",(0,r.jsx)(s.br,{})," ",(0,r.jsx)(s.strong,{children:"Active"})," 持续向设备请求完整信息。更新最快，但会消耗您周围设备更多的电量。",(0,r.jsx)(s.br,{})," ",(0,r.jsx)(s.strong,{children:"Passive"})," 仅监听，从不向设备请求额外信息。对您的设备电量消耗最少，但某些细节可能缺失，因为部分集成需要主动扫描才能工作。",(0,r.jsx)(s.br,{})," ",(0,r.jsx)(s.strong,{children:"Disabled"})," 关闭 Shelly 蓝牙扫描器。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"shelly-设备世代",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#shelly-设备世代",children:"#"}),"Shelly 设备世代"]}),`
`,(0,r.jsx)(s.p,{children:"共有四个世代的设备，本集成支持所有世代。不同世代之间在设备配置方式以及实体和设备的命名上存在一些差异。"}),`
`,(0,r.jsx)(s.p,{children:"Shelly BLU 系列设备（例如 Shelly BLU H&T）不受支持；请使用 BTHome 集成将此类设备配置到 Home Assistant。例外情况是 Shelly BLU TRV，它可通过 Shelly BLU Gateway Gen3 或 Shelly IR Controller Gen4 由本集成支持。"}),`
`,(0,r.jsxs)(s.h2,{id:"shelly-增强安全性enhanced-security",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#shelly-增强安全性enhanced-security",children:"#"}),"Shelly 增强安全性（Enhanced Security）"]}),`
`,(0,r.jsxs)(s.p,{children:["增强安全性是 Gen2+ 设备的 2.0.0 版固件功能，可启用符合欧盟无线电设备指令（RED）合规要求所需的额外安全措施。启用后，设备将使用 HTTPS 并强制安全通信。出厂预装 2.0.0+ 固件的设备已默认启用 HTTPS，使用由 Shelly 内部 PKI 签发的证书。升级到 2.0.0+ 固件的设备（出厂时并非预装该固件）没有出厂预置的证书，默认仅提供纯 HTTP 服务，因此您必须手动启用增强安全性并上传自己的证书才能启用 HTTPS。有关创建和安装证书的说明，请参阅",(0,r.jsx)(s.a,{href:"https://shelly-api-docs.shelly.cloud/gen2/General/CustomHTTPSCertificates/",rel:"noopener noreferrer",target:"_blank",children:"官方指南"}),"。增强安全性也可以在不上传 HTTPS 证书的情况下启用，从而保持与仅支持 HTTP 的第三方集成的兼容性。"]}),`
`,(0,r.jsxs)(s.p,{children:["Shelly 集成会自动检测设备上是否配置了 HTTPS，并始终通过端口 443 使用 HTTPS 与该设备通信。如果您上传了由您的 Home Assistant 实例信任的证书颁发机构签名的证书，请启用 ",(0,r.jsx)(s.strong,{children:"Verify SSL"}),"；否则请保持禁用。"]}),`
`,(0,r.jsxs)(s.h2,{id:"数据更新",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(s.p,{children:"Shelly 设备会在设备所有主要功能发生变化时向 Home Assistant 推送更新。为了使推送更新正常工作，某些设备需要额外配置："}),`
`,(0,r.jsxs)(s.h3,{id:"shelly-设备配置第-1-代",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#shelly-设备配置第-1-代",children:"#"}),"Shelly 设备配置（第 1 代）"]}),`
`,(0,r.jsxs)(s.p,{children:["第 1 代设备使用 ",(0,r.jsx)(s.code,{children:"CoIoT"})," 协议与集成通信。必须在设备设置中启用 ",(0,r.jsx)(s.code,{children:"CoIoT"}),"。导航到 Shelly 设备的本地 IP 地址，进入 ",(0,r.jsx)(s.strong,{children:"Internet & Security"})," > ",(0,r.jsx)(s.strong,{children:"ADVANCED - DEVELOPER SETTINGS"}),"，并勾选 ",(0,r.jsx)(s.strong,{children:"Enable CoIoT"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["我们建议使用 ",(0,r.jsx)(s.code,{children:"unicast"})," 进行通信。要启用此功能，请在 ",(0,r.jsx)(s.strong,{children:"CoIoT peer"})," 字段中输入 Home Assistant 服务器的本地 IP 地址和端口 ",(0,r.jsx)(s.code,{children:"5683"}),"，然后点击 ",(0,r.jsx)(s.strong,{children:"SAVE"})," 按钮。",(0,r.jsx)(s.strong,{children:"对于电池供电的设备这是必须的"}),"（即使通过 USB 供电）。更改 ",(0,r.jsx)(s.strong,{children:"CoIoT peer"})," 后，需要手动重启 Shelly 设备。"]}),`
`,(0,r.jsx)(s.p,{children:"如果来自该设备的推送更新未到达 Home Assistant 服务器，Home Assistant 将为该 Shelly 设备显示修复问题。"}),`
`,(0,r.jsx)(s.p,{children:"以下列表可帮助您诊断和解决问题："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["检查您的 Shelly 设备是否正确配置了 ",(0,r.jsx)(s.code,{children:"CoIoT peer"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果在设备的网页面板中找不到 ",(0,r.jsx)(s.code,{children:"CoIoT peer"})," 设置，则设备可能使用的是非常旧的固件版本，您应将其更新到当前版本。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果 Shelly 设备与 Home Assistant 服务器位于不同的子网中，您应确保这些子网之间在 ",(0,r.jsx)(s.code,{children:"UDP"})," 端口 ",(0,r.jsx)(s.code,{children:"5683"})," 上可以通信。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果 Home Assistant 作为虚拟机或服务运行在 Home Assistant OS 以外的操作系统上，您应在设备的防火墙上打开 ",(0,r.jsx)(s.code,{children:"UDP"})," 端口 ",(0,r.jsx)(s.code,{children:"5683"}),"，并/或确保来自该端口的通信被重定向到 Home Assistant 服务。"]}),`
`,(0,r.jsxs)(s.li,{children:["推送更新缺失可能与 WiFi 网络覆盖范围有关。如果使用具有多个接入点的 WiFi 网络，请启用 ",(0,r.jsx)(s.strong,{children:"Internet & Security"})," >> ",(0,r.jsx)(s.strong,{children:"WiFi Client AP Roaming"})," 选项。考虑将 Shelly 设备移近 WiFi 接入点。考虑添加另一个 WiFi 接入点，以改善与设备的连接质量。"]}),`
`,(0,r.jsx)(s.li,{children:"如果您认为您的 Shelly 设备工作正常，且不想更改网络/配置，可以忽略该修复问题。但您必须知道，这意味着您放弃了在 Home Assistant 中使用第一代 Shelly 设备的最佳体验。"}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"shelly-设备配置第-2-代及以后",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#shelly-设备配置第-2-代及以后",children:"#"}),"Shelly 设备配置（第 2 代及以后）"]}),`
`,(0,r.jsxs)(s.p,{children:["第 2 代及以后的设备使用 ",(0,r.jsx)(s.code,{children:"RPC"})," 协议与 Home Assistant 通信。默认情况下无需额外配置。"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"仅电池供电的设备"}),"（即使通过 USB 供电）可能需要手动配置出站 WebSocket，如果 Home Assistant 无法正确确定您实例的内部 URL，或者出站 WebSocket 之前是为另一个 Home Assistant 实例配置的。在这种情况下，导航到 Shelly 设备的本地 IP 地址，进入 ",(0,r.jsx)(s.strong,{children:"Settings"})," > ",(0,r.jsx)(s.strong,{children:"Connectivity"})," > ",(0,r.jsx)(s.strong,{children:"Outbound WebSocket"}),"，并选择 ",(0,r.jsx)(s.strong,{children:"Enable Outbound WebSocket"}),"。在 ",(0,r.jsx)(s.strong,{children:"Server"})," 下输入以下地址："]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"ws://"})," + ",(0,r.jsx)(s.code,{children:"Home_Assistant_local_ip_address:Port"})," + ",(0,r.jsx)(s.code,{children:"/api/shelly/ws"}),"（例如：",(0,r.jsx)(s.code,{children:"ws://192.168.1.100:8123/api/shelly/ws"}),"），点击 ",(0,r.jsx)(s.strong,{children:"Apply"}),` 保存设置。
如果您的安装配置为使用 SSL 加密（带证书的 HTTP`,(0,r.jsx)(s.strong,{children:"S"}),"），则还需要在 WebSocket 协议中添加一个 ",(0,r.jsx)(s.code,{children:"s"}),"，使其变为 ",(0,r.jsx)(s.code,{children:"wss://"}),"（例如：",(0,r.jsx)(s.code,{children:"wss://192.168.1.100:8123/api/shelly/ws"}),"）。"]}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsx)(s.p,{children:`
集成直接与设备通信；无需云连接。`})}),`
`,(0,r.jsxs)(s.h3,{id:"从设备轮询数据的-shelly-实体第-1-代",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从设备轮询数据的-shelly-实体第-1-代",children:"#"}),"从设备轮询数据的 Shelly 实体（第 1 代）"]}),`
`,(0,r.jsx)(s.p,{children:"以下默认禁用的实体每 60 秒轮询一次设备数据："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"云连接传感器"}),`
`,(0,r.jsx)(s.li,{children:"RSSI 传感器"}),`
`,(0,r.jsx)(s.li,{children:"运行时间传感器"}),`
`,(0,r.jsx)(s.li,{children:"固件更新"}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"从设备轮询数据的-shelly-实体第-2-代及以后",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从设备轮询数据的-shelly-实体第-2-代及以后",children:"#"}),"从设备轮询数据的 Shelly 实体（第 2 代及以后）"]}),`
`,(0,r.jsx)(s.p,{children:"以下默认禁用的实体每 60 秒轮询一次设备数据："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"设备温度传感器"}),`
`,(0,r.jsx)(s.li,{children:"RSSI 传感器"}),`
`,(0,r.jsx)(s.li,{children:"运行时间传感器"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"蓝牙支持",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#蓝牙支持",children:"#"}),"蓝牙支持"]}),`
`,(0,r.jsx)(s.p,{children:"Shelly Gen 2 及更新设备（电池供电型号除外）可以充当蓝牙代理，转发广播数据。您可以通过设备的选项流程启用主动或被动监听。"}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(s.p,{children:[`
Shelly 设备`,(0,r.jsx)(s.strong,{children:"不"}),"支持代理主动（GATT）连接。"]})}),`
`,(0,r.jsxs)(s.p,{children:["更多详情，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/bluetooth.html",children:"蓝牙集成"}),"中的",(0,r.jsx)(s.a,{href:"/home-assistant/connectivity/bluetooth/index.html#remote-adapters-bluetooth-proxies",children:"远程适配器"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"range-extender-支持",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#range-extender-支持",children:"#"}),"Range Extender 支持"]}),`
`,(0,r.jsx)(s.p,{children:`非电池供电的 Shelly 第 2 代及以后设备可以充当 Range Extender。
相同世代的设备可以通过这些 Range Extender 进行配置，在配置流程中指定自定义 TCP 端口。
目前，主设备仅支持静态 IP 或 DHCP 保留 IP。`}),`
`,(0,r.jsxs)(s.h2,{id:"实体命名第-1-代",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体命名第-1-代",children:"#"}),"实体命名（第 1 代）"]}),`
`,(0,r.jsx)(s.p,{children:"如果设备只有一个继电器（通道）或没有继电器，集成将使用以下策略为其设备和实体命名："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["如果设备中设置了 ",(0,r.jsx)(s.code,{children:"Device Name"}),"，集成将使用它生成设备名称和实体名称。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果未设置 ",(0,r.jsx)(s.code,{children:"Device Name"}),"，集成将使用 ",(0,r.jsx)(s.code,{children:"Device ID"})," 生成设备名称和实体名称。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"如果设备有多个继电器，集成会为每个继电器（通道）创建一个子设备。多通道灯具（如白色模式下的 Shelly RGBW2）以及电能表通道也是如此。子设备是父设备的一部分，例如多继电器开关中的一个继电器。子设备共享父设备的型号和固件，并跟随其所在区域，除非您为它们分配自己的区域。如果设备不在区域中，子设备的实体 ID 将以父设备名称开头。集成使用以下策略为设备和实体命名："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["如果设备中设置了 ",(0,r.jsx)(s.code,{children:"Device Name"}),"，集成将使用它生成父设备名称和分配给父设备的实体名称。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果未设置 ",(0,r.jsx)(s.code,{children:"Device Name"}),"，集成将使用 ",(0,r.jsx)(s.code,{children:"Device ID"})," 生成父设备名称和分配给父设备的实体名称。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果设备中设置了 ",(0,r.jsx)(s.code,{children:"Channel Name"}),"，集成将使用它生成子设备名称和分配给该子设备（通道/继电器）的实体名称。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果设备中未设置 ",(0,r.jsx)(s.code,{children:"Channel Name"}),"，集成将使用通道/继电器编号（例如 ",(0,r.jsx)(s.code,{children:"Channel 1"}),"）生成子设备名称和分配给该子设备（通道/继电器）的实体名称。在 Shelly 3EM 上，子设备以相位命名，例如 ",(0,r.jsx)(s.code,{children:"Phase A"}),"。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"示例："}),`













































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Device Name"}),(0,r.jsx)(s.th,{children:"Channel Name"}),(0,r.jsx)(s.th,{children:"Parent Device Name"}),(0,r.jsx)(s.th,{children:"Child Device Name"}),(0,r.jsx)(s.th,{children:"Entity Name"}),(0,r.jsx)(s.th,{children:"Entity ID"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"Not set"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"Not Set"})}),(0,r.jsx)(s.td,{children:"shellyswitch25-ABC123"}),(0,r.jsx)(s.td,{children:"Channel 1"}),(0,r.jsx)(s.td,{children:"Channel 1"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"switch.shellyswitch25_abc123_channel_1"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"Not set"})}),(0,r.jsx)(s.td,{children:"Kids Room Bulb"}),(0,r.jsx)(s.td,{children:"shellyswitch25-ABC123"}),(0,r.jsx)(s.td,{children:"Kids Room Bulb"}),(0,r.jsx)(s.td,{children:"Kids Room Bulb"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"switch.shellyswitch25_abc123_kids_room_bulb"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Kitchen"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"Not Set"})}),(0,r.jsx)(s.td,{children:"Kitchen"}),(0,r.jsx)(s.td,{children:"Channel 1"}),(0,r.jsx)(s.td,{children:"Channel 1"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"switch.kitchen_channel_1"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Bedroom"}),(0,r.jsx)(s.td,{children:"Round Bulb"}),(0,r.jsx)(s.td,{children:"Bedroom"}),(0,r.jsx)(s.td,{children:"Round Bulb"}),(0,r.jsx)(s.td,{children:"Round Bulb"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"switch.bedroom_round_bulb"})})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"名称可在设备网页上设置："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["设备名称可在 ",(0,r.jsx)(s.strong,{children:"Settings"})," >> ",(0,r.jsx)(s.strong,{children:"DEVICE NAME"})," 中设置"]}),`
`,(0,r.jsxs)(s.li,{children:["单通道设备的通道名称可在 ",(0,r.jsx)(s.strong,{children:"Settings"})," >> ",(0,r.jsx)(s.strong,{children:"CHANNEL NAME"})," 中设置"]}),`
`,(0,r.jsxs)(s.li,{children:["多通道设备的通道名称可在选择通道后，点击通道名称，在 ",(0,r.jsx)(s.strong,{children:"Settings"})," >> ",(0,r.jsx)(s.strong,{children:"CHANNEL NAME"})," 中设置"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"实体命名第-2-代及以后",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体命名第-2-代及以后",children:"#"}),"实体命名（第 2 代及以后）"]}),`
`,(0,r.jsx)(s.p,{children:"如果设备只有一个继电器（通道）或没有继电器，集成将使用以下策略为其设备和实体命名："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["如果设备中设置了 ",(0,r.jsx)(s.code,{children:"Device Name"}),"，集成将使用它生成设备名称和实体名称。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果未设置 ",(0,r.jsx)(s.code,{children:"Device Name"}),"，集成将使用 ",(0,r.jsx)(s.code,{children:"Device ID"})," 生成设备名称和实体名称。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果设备中设置了 ",(0,r.jsx)(s.code,{children:"Channel Name"}),"，集成会将其作为后缀添加到实体名称中。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"示例："}),`



































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Device Name"}),(0,r.jsx)(s.th,{children:"Channel Name"}),(0,r.jsx)(s.th,{children:"Integration Device Name"}),(0,r.jsx)(s.th,{children:"Entity Name"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"Not set"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"Not Set"})}),(0,r.jsx)(s.td,{children:"shelly1g3-aabbccddeeff"}),(0,r.jsx)(s.td,{children:"shelly1g3-aabbccddeeff"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"Not set"})}),(0,r.jsx)(s.td,{children:"Kids Room Bulb"}),(0,r.jsx)(s.td,{children:"shelly1g3-aabbccddeeff"}),(0,r.jsx)(s.td,{children:"shelly1g3-aabbccddeeff Kids Room Bulb"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Kitchen"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"Not Set"})}),(0,r.jsx)(s.td,{children:"Kitchen"}),(0,r.jsx)(s.td,{children:"Kitchen"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Bedroom"}),(0,r.jsx)(s.td,{children:"Round Bulb"}),(0,r.jsx)(s.td,{children:"Bedroom"}),(0,r.jsx)(s.td,{children:"Bedroom Round Bulb"})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"如果设备有多个继电器，集成会为每个继电器（通道）创建一个子设备。其他多通道组件也是如此，例如卷帘、灯具、电能表、电能表相位和灌溉区域。子设备是父设备的一部分，例如插线板上的一个输出。子设备共享父设备的型号和固件，并跟随其所在区域，除非您为它们分配自己的区域。如果设备不在区域中，子设备的实体 ID 将以父设备名称开头。集成使用以下策略为设备和实体命名："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["如果设备中设置了 ",(0,r.jsx)(s.code,{children:"Device Name"}),"，集成将使用它生成父设备名称和分配给父设备的实体名称。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果未设置 ",(0,r.jsx)(s.code,{children:"Device Name"}),"，集成将使用 ",(0,r.jsx)(s.code,{children:"Device ID"})," 生成父设备名称和分配给父设备的实体名称。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果设备中设置了 ",(0,r.jsx)(s.code,{children:"Channel Name"}),"，集成将使用它生成子设备名称和分配给该子设备（通道/继电器）的实体名称。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果设备中未设置 ",(0,r.jsx)(s.code,{children:"Channel Name"}),"，集成将使用组件类型和通道编号（例如 ",(0,r.jsx)(s.code,{children:"Output 0"}),"）生成子设备名称和分配给该子设备（通道/继电器）的实体名称。"]}),`
`,(0,r.jsxs)(s.li,{children:["电能表相位始终以相位命名，例如 ",(0,r.jsx)(s.code,{children:"Phase A"}),"，即使在设备中为电能表设置了名称。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"示例："}),`













































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Device Name"}),(0,r.jsx)(s.th,{children:"Channel Name"}),(0,r.jsx)(s.th,{children:"Parent Device Name"}),(0,r.jsx)(s.th,{children:"Child Device Name"}),(0,r.jsx)(s.th,{children:"Entity Name"}),(0,r.jsx)(s.th,{children:"Entity ID"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"Not set"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"Not Set"})}),(0,r.jsx)(s.td,{children:"shelly2pmg3-aabbccddeeff"}),(0,r.jsx)(s.td,{children:"Output 0"}),(0,r.jsx)(s.td,{children:"Output 0"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"switch.shelly2pmg3_aabbccddeeff_output_0"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"Not set"})}),(0,r.jsx)(s.td,{children:"Kids Room Bulb"}),(0,r.jsx)(s.td,{children:"shelly2pmg3-aabbccddeeff"}),(0,r.jsx)(s.td,{children:"Kids Room Bulb"}),(0,r.jsx)(s.td,{children:"Kids Room Bulb"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"switch.shelly2pmg3_aabbccddeeff_kids_room_bulb"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Kitchen"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"Not Set"})}),(0,r.jsx)(s.td,{children:"Kitchen"}),(0,r.jsx)(s.td,{children:"Output 0"}),(0,r.jsx)(s.td,{children:"Output 0"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"switch.kitchen_output_0"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Bedroom"}),(0,r.jsx)(s.td,{children:"Round Bulb"}),(0,r.jsx)(s.td,{children:"Bedroom"}),(0,r.jsx)(s.td,{children:"Round Bulb"}),(0,r.jsx)(s.td,{children:"Round Bulb"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"switch.bedroom_round_bulb"})})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["集成还会为每个 IR 设备创建一个子设备，即使只有一个。子设备以 IR 设备命名，如果 IR 设备没有名称，则命名为 ",(0,r.jsx)(s.code,{children:"IR Device"})," 加上其 ID。"]}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsx)(s.p,{children:`
Shelly BLU TRV 设备不是子设备。BLU TRV 是一个独立的物理设备，Home Assistant 通过 Shelly BLU Gateway Gen3 或 Shelly IR Controller Gen4 访问它。集成将其创建为通过该 Shelly 设备连接的子设备。与子设备不同，BLU TRV 拥有自己的型号和固件，并且不会继承其所连接的 Shelly 设备的区域。`})}),`
`,(0,r.jsxs)(s.h2,{id:"卷帘实体",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#卷帘实体",children:"#"}),"卷帘实体"]}),`
`,(0,r.jsxs)(s.p,{children:["Shelly 2PM Gen3 支持 ",(0,r.jsx)(s.code,{children:"cover"})," 实体的 ",(0,r.jsx)(s.code,{children:"tilt"}),"。要启用此功能，您需要配置设备："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["将设备配置文件更改为 ",(0,r.jsx)(s.code,{children:"Cover"}),"（",(0,r.jsx)(s.strong,{children:"Settings"})," > ",(0,r.jsx)(s.strong,{children:"Device profile"}),"）"]}),`
`,(0,r.jsxs)(s.li,{children:["校准卷帘（",(0,r.jsx)(s.strong,{children:"Home"})," > ",(0,r.jsx)(s.strong,{children:"Cover"})," > ",(0,r.jsx)(s.strong,{children:"Calibration"})," > ",(0,r.jsx)(s.strong,{children:"Start"}),"）"]}),`
`,(0,r.jsxs)(s.li,{children:["启用并配置 ",(0,r.jsx)(s.strong,{children:"Slat control"}),"（",(0,r.jsx)(s.strong,{children:"Home"})," > ",(0,r.jsx)(s.strong,{children:"Cover"})," > ",(0,r.jsx)(s.strong,{children:"Slat control"}),"）"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["要通过单条命令将卷帘及其倾斜角度移动到目标位置，请使用 ",(0,r.jsx)(s.a,{href:"/home-assistant/actions/shelly.set_cover_position_and_tilt/index.html",children:(0,r.jsx)(s.strong,{children:"Set cover position and tilt"})})," 动作。"]}),`
`,(0,r.jsxs)(s.h2,{id:"风扇实体",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#风扇实体",children:"#"}),"风扇实体"]}),`
`,(0,r.jsxs)(s.p,{children:["带有风扇组件的第二代及更新设备会创建一个 ",(0,r.jsx)(s.code,{children:"fan"})," 实体。"]}),`
`,(0,r.jsx)(s.p,{children:"风扇实体允许您打开或关闭风扇，并以百分比设置其速度。它还有两种预设模式："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Manual"}),"：您自己控制风扇，通过打开或关闭风扇并设置速度。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Auto"}),"：设备自动控制风扇。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["从 Home Assistant 打开或关闭风扇，或设置速度，会将其切换到 ",(0,r.jsx)(s.strong,{children:"Manual"})," 模式。要让设备重新控制风扇，请选择 ",(0,r.jsx)(s.strong,{children:"Auto"})," 预设模式。当您从 ",(0,r.jsx)(s.strong,{children:"Auto"})," 切换到 ",(0,r.jsx)(s.strong,{children:"Manual"})," 时，风扇会保持当前的开关状态和速度，直到您进行更改。"]}),`
`,(0,r.jsx)(s.p,{children:"该集成还会为风扇创建以下实体："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Boost"}),"：一个 ",(0,r.jsx)(s.code,{children:"switch"})," 实体，用于打开或关闭设备的增强功能。仅在风扇处于 ",(0,r.jsx)(s.strong,{children:"Auto"})," 模式时可用。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Illuminance level"}),"：一个 ",(0,r.jsx)(s.code,{children:"sensor"})," 实体，具有 ",(0,r.jsx)(s.strong,{children:"Dark"}),"、",(0,r.jsx)(s.strong,{children:"Twilight"})," 和 ",(0,r.jsx)(s.strong,{children:"Bright"})," 状态。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Humidity level"}),"：一个 ",(0,r.jsx)(s.code,{children:"sensor"})," 实体，具有 ",(0,r.jsx)(s.strong,{children:"Low"}),"、",(0,r.jsx)(s.strong,{children:"Medium"}),"、",(0,r.jsx)(s.strong,{children:"High"})," 和 ",(0,r.jsx)(s.strong,{children:"Very high"})," 状态。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Energy"}),"：一个 ",(0,r.jsx)(s.code,{children:"sensor"})," 实体，显示风扇消耗的总能量，默认单位为 kWh。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"二进制输入传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制输入传感器",children:"#"}),"二进制输入传感器"]}),`
`,(0,r.jsxs)(s.h3,{id:"二进制输入传感器第一代",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制输入传感器第一代",children:"#"}),"二进制输入传感器（第一代）"]}),`
`,(0,r.jsxs)(s.p,{children:["根据设备按钮类型的配置方式，集成会创建与这些输入对应的二进制传感器。当按钮类型为 ",(0,r.jsx)(s.code,{children:"momentary"})," 或 ",(0,r.jsx)(s.code,{children:"momentary_on_release"})," 时，不会创建二进制传感器；对于这些类型，您需要在自动化中使用事件。"]}),`
`,(0,r.jsxs)(s.h3,{id:"二进制输入传感器第二代及更新",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制输入传感器第二代及更新",children:"#"}),"二进制输入传感器（第二代及更新）"]}),`
`,(0,r.jsxs)(s.p,{children:["对于第二代及更新的硬件，可以选择设备的输入连接的是按钮还是开关。仅当 ",(0,r.jsx)(s.strong,{children:"Input Mode"})," 设置为 ",(0,r.jsx)(s.code,{children:"Switch"})," 时才会创建二进制传感器。当 ",(0,r.jsx)(s.strong,{children:"Input Mode"})," 设置为 ",(0,r.jsx)(s.code,{children:"Button"})," 时，您需要在自动化中使用事件。"]}),`
`,(0,r.jsxs)(s.h2,{id:"输入锁定",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#输入锁定",children:"#"}),"输入锁定"]}),`
`,(0,r.jsxs)(s.p,{children:["带有物理输入的第二代及更新设备提供一个 ",(0,r.jsx)(s.strong,{children:"Input lock"})," 开关。当它开启时，设备会忽略对其物理输入的所有更改。输出仍然可以从 Home Assistant、Shelly 应用和自动化中进行控制。"]}),`
`,(0,r.jsxs)(s.p,{children:["该开关会为每个支持此功能的开关或卷帘通道创建。此实体",(0,r.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"。在 Shelly 应用或网页界面中所做的更改也会反映到 Home Assistant 中。"]}),`
`,(0,r.jsxs)(s.h2,{id:"开关使用计数器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关使用计数器",children:"#"}),"开关使用计数器"]}),`
`,(0,r.jsx)(s.p,{children:"报告使用计数器的第二代及更新开关通道会获得以下诊断传感器："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Total runtime"}),"：输出已开启的时长。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Switching cycles"}),"：输出被开启的次数。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Runtime above power threshold"}),"：输出在功率高于设备上设置的阈值时保持开启的时长。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["运行时长传感器默认以小时显示。集成只会创建设备固件报告的传感器。这些实体",(0,r.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"插座和插排的-led-模式",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#插座和插排的-led-模式",children:"#"}),"插座和插排的 LED 模式"]}),`
`,(0,r.jsxs)(s.p,{children:["带有 LED 设置的第二代及更新插座和插排提供一个 ",(0,r.jsx)(s.strong,{children:"LED mode"})," 选择实体。使用它来选择 LED 显示的内容："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Power consumption"}),"：LED 显示功耗。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Switch state"}),"：LED 显示输出是开启还是关闭。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Off"}),"：LED 关闭。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"在 Shelly 应用或网页界面中所做的更改会反映到 Home Assistant 中，无需重新加载设备。"}),`
`,(0,r.jsxs)(s.h2,{id:"媒体播放器实体",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体播放器实体",children:"#"}),"媒体播放器实体"]}),`
`,(0,r.jsx)(s.p,{children:"固件版本为 2.2 或更新版本的 Wall Display 设备可以用作媒体播放器。集成会为它们创建媒体播放器实体。"}),`
`,(0,r.jsx)(s.p,{children:"Wall Display 媒体播放器可以播放以下音频格式："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"上传到 Wall Display 媒体库的本地音频文件"}),`
`,(0,r.jsx)(s.li,{children:"添加到您收藏夹的网络电台"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"这些音频文件和您收藏的电台在 Home Assistant 媒体浏览器中可见。"}),`
`,(0,r.jsxs)(s.h3,{id:"使用-media_playerplay_media-动作播放媒体",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-media_playerplay_media-动作播放媒体",children:"#"}),"使用 ",(0,r.jsx)(s.code,{children:"media_player.play_media"})," 动作播放媒体"]}),`
`,(0,r.jsxs)(s.p,{children:["此动作将开始播放 ID 为 ",(0,r.jsx)(s.code,{children:"2"})," 的您收藏的电台："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.play_media"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  media"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    media_content_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 2"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    media_content_type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" radio"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"target"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.shelly_wall_display"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:["此动作将开始播放 ID 为 ",(0,r.jsx)(s.code,{children:"15"})," 的您的音频文件："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.play_media"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  media"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    media_content_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 15"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    media_content_type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" audio"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"target"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.shelly_wall_display"})]})]})})}),`
`,(0,r.jsxs)(s.h2,{id:"wall-display-亮度",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#wall-display-亮度",children:"#"}),"Wall Display 亮度"]}),`
`,(0,r.jsx)(s.p,{children:"固件版本为 2.6.2 或更新版本的 Wall Display 设备提供用于控制屏幕亮度的实体："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Auto display brightness"})," 开关：开启时，设备会根据环境光线自动调节亮度。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Display brightness"}),"（0–100%）：自动亮度关闭时的屏幕亮度。当自动亮度开启时，此实体不可用，因为设备会自行设置亮度。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Minimum auto display brightness"}),"（1–50%）：自动亮度使用的最低亮度。此实体仅在设备报告支持该功能时可用。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"事件实体",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件实体",children:"#"}),"事件实体"]}),`
`,(0,r.jsxs)(s.h3,{id:"事件实体第一代",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件实体第一代",children:"#"}),"事件实体（第一代）"]}),`
`,(0,r.jsxs)(s.p,{children:["如果连接到设备的开关的 ",(0,r.jsx)(s.strong,{children:"BUTTON TYPE"})," 设置为 ",(0,r.jsx)(s.code,{children:"Momentary"})," 或 ",(0,r.jsx)(s.code,{children:"Detached Switch"}),"，集成会为该开关创建一个事件实体。您可以在自动化中使用此实体。"]}),`
`,(0,r.jsxs)(s.h3,{id:"事件实体第二代及更新",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件实体第二代及更新",children:"#"}),"事件实体（第二代及更新）"]}),`
`,(0,r.jsxs)(s.p,{children:["如果连接到设备的开关的 ",(0,r.jsx)(s.strong,{children:"Input Mode"})," 设置为 ",(0,r.jsx)(s.code,{children:"Button"}),"，集成会为该开关创建一个事件实体。您可以在自动化中使用此实体。"]}),`
`,(0,r.jsxs)(s.p,{children:["每个使用 ",(0,r.jsx)(s.a,{href:"https://shelly-api-docs.shelly.cloud/gen2/Scripts/ShellyScriptLanguageFeatures#shellyemitevent",rel:"noopener noreferrer",target:"_blank",children:"Shelly.emitEvent()"})," 生成事件的脚本也会获得一个对应的事件实体。此实体",(0,r.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"。更改脚本后，需要手动重新加载设备，新的事件类型才会显示。"]}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsx)(s.p,{children:`
为避免启动时间增加，脚本仅下载并分析前 5 KB。如果您的脚本超过 5 KB，请将事件发送函数放在开头，以确保它被处理。`})}),`
`,(0,r.jsx)(s.p,{children:"例如，以下脚本会在设备上的输入（按钮或开关）每次发生变化时发送一个事件。"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"javascript",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"// Example shelly script"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"function"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" eventHandler"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"(event"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" userdata) {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ("})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    typeof"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" event"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:".component "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"==="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "string"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" &&"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"    event"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"."}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"component"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:".substring"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"0"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 5"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"==="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "input"'})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  ) {"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    let"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" id "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" Number"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"event"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"."}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"component"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:".substring"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"6"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"));"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"    Shelly"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:".emitEvent"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"input_event"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" id });"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"Shelly"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:".addEventHandler"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"(eventHandler);"})]})]})})}),`
`,(0,r.jsxs)(s.h2,{id:"事件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件",children:"#"}),"事件"]}),`
`,(0,r.jsxs)(s.p,{children:["当开关被使用时，如果满足以下条件，集成会以 ",(0,r.jsx)(s.code,{children:"shelly.click"})," 类型触发事件："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["连接到设备的开关的 ",(0,r.jsx)(s.strong,{children:"BUTTON TYPE"})," 设置为 ",(0,r.jsx)(s.code,{children:"Momentary"})," 或 ",(0,r.jsx)(s.code,{children:"Detached Switch"})," —— 适用于第一代设备。"]}),`
`,(0,r.jsxs)(s.li,{children:["连接到设备的开关的 ",(0,r.jsx)(s.strong,{children:"Input Mode"})," 设置为 ",(0,r.jsx)(s.code,{children:"Button"})," —— 适用于第二代及更新设备。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"您可以在自动化中使用这些事件。"}),`
`,(0,r.jsxs)(s.p,{children:["此外，有些设备不会为按钮/开关添加实体。例如，Shelly Button1 只有一个电池电量实体，没有按钮本身的实体。要基于按钮按压触发自动化，请使用 ",(0,r.jsx)(s.code,{children:"shelly.click"})," 事件。"]}),`
`,(0,r.jsxs)(s.h3,{id:"监听事件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#监听事件",children:"#"}),"监听事件"]}),`
`,(0,r.jsxs)(s.p,{children:["您可以在",(0,r.jsx)(s.a,{href:"/home-assistant/docs/tools/dev-tools/index.html",children:"工具"}),"的 ",(0,r.jsx)(s.strong,{children:"Events"})," 标签页中订阅 ",(0,r.jsx)(s.code,{children:"shelly.click"})," 事件类型，以查看事件数据 JSON，从而找到在自动化中使用的正确参数。例如，当您按下 Shelly Button1 时，",(0,r.jsx)(s.code,{children:"shelly.click"})," 返回的事件数据 JSON 类似于以下内容。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"Event "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"0"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" fired "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"9"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"53"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" AM:"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "event_type"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "shelly.click"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "data"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "device_id"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "e09c64a22553484d804353ef97f6fcd6"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "device"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "shellybutton1-A4C12A45174"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "channel"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "click_type"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "single"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "generation"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "origin"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "LOCAL"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "time_fired"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2021-04-28T08:53:12.755729+00:00"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "context"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "id"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "e0f379706563aaa0c2c1fda5174b5a0e"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "parent_id"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" null"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "user_id"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" null"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"generation"})," 值表示作为事件来源的设备的代数。"]}),`
`,(0,r.jsxs)(s.h3,{id:"自动化",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化",children:"#"}),"自动化"]}),`
`,(0,r.jsx)(s.p,{children:"创建自动化最简单的方法是使用 Home Assistant 自动化编辑器。例如，要设置一个由特定 Shelly Button1 双击触发的自动化："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["在自动化的触发器部分，将触发器类型设置为 ",(0,r.jsx)(s.code,{children:"Device"}),"。"]}),`
`,(0,r.jsx)(s.li,{children:"在设备下拉菜单中，找到 Shelly Button1。"}),`
`,(0,r.jsxs)(s.li,{children:["在触发器下拉菜单中，选择 ",(0,r.jsx)(s.code,{children:"Button double clicked"}),"。"]}),`
`,(0,r.jsx)(s.li,{children:"设置任意条件和动作以完成您的自动化。"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"您也可以使用 YAML 创建自动化，例如："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Toggle living room light"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" shelly.click"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_data"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        device"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" shellyswitch25-AABBCC"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        channel"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        click_type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" single"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.toggle"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      target"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.living_room"})]}),`
`,(0,r.jsx)(s.span,{className:"line"}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Toggle living room lamp"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" shelly.click"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_data"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        device"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" shellyswitch25-AABBCC"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        channel"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 2"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        click_type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" long"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.toggle"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      target"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.lamp_living_room"})]})]})})}),`
`,(0,r.jsxs)(s.h3,{id:"click_type-的可能值",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#click_type-的可能值",children:"#"}),(0,r.jsx)(s.code,{children:"click_type"})," 的可能值"]}),`

































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Shelly 输入事件"}),(0,r.jsx)(s.th,{children:"Click Type"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"S"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"single"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"SS"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"double"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"SSS"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"triple"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"L"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"long"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"SL"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"single_long"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"LS"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"long_single"})})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["第二代和第三代设备使用 ",(0,r.jsx)(s.code,{children:"btn_down"}),"、",(0,r.jsx)(s.code,{children:"btn_up"}),"、",(0,r.jsx)(s.code,{children:"single_push"}),"、",(0,r.jsx)(s.code,{children:"double_push"}),"、",(0,r.jsx)(s.code,{children:"triple_push"})," 和 ",(0,r.jsx)(s.code,{children:"long_push"})," 作为 ",(0,r.jsx)(s.code,{children:"click_type"}),"。"]}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsxs)(s.p,{children:[`
并非所有设备都支持所有输入事件。您可以在 `,(0,r.jsx)(s.a,{href:"https://shelly-api-docs.shelly.cloud/",rel:"noopener noreferrer",target:"_blank",children:"Shelly API Reference"})," 网站上查看您的设备支持哪些类型的 Shelly 输入事件。"]})}),`
`,(0,r.jsxs)(s.h2,{id:"电器类型第一代",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电器类型第一代",children:"#"}),"电器类型（第一代）"]}),`
`,(0,r.jsxs)(s.p,{children:["Shelly 设备继电器默认作为 ",(0,r.jsx)(s.code,{children:"switch"})," 实体添加到 Home Assistant。如果设备 WebUI 中 ",(0,r.jsx)(s.strong,{children:"Settings"})," >> ",(0,r.jsx)(s.strong,{children:"APPLIANCE TYPE"})," 的值设置为 ",(0,r.jsx)(s.code,{children:"light"}),"，继电器可以作为 ",(0,r.jsx)(s.code,{children:"light"})," 实体添加。"]}),`
`,(0,r.jsxs)(s.h2,{id:"用电类型第二代及更新",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用电类型第二代及更新",children:"#"}),"用电类型（第二代及更新）"]}),`
`,(0,r.jsxs)(s.p,{children:["Shelly 设备继电器默认作为 ",(0,r.jsx)(s.code,{children:"switch"})," 实体添加到 Home Assistant。如果设备 WebUI 中 ",(0,r.jsx)(s.strong,{children:"EXTERNAL CONSUMPTION TYPE"})," 的值设置为 ",(0,r.jsx)(s.code,{children:"light"}),"，继电器可以作为 ",(0,r.jsx)(s.code,{children:"light"})," 实体添加。"]}),`
`,(0,r.jsxs)(s.h2,{id:"灯光过渡",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯光过渡",children:"#"}),"灯光过渡"]}),`
`,(0,r.jsx)(s.p,{children:"支持灯光过渡的 Shelly 灯具："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Shelly Bulb RGBW"}),`
`,(0,r.jsx)(s.li,{children:"Shelly DUO"}),`
`,(0,r.jsx)(s.li,{children:"Shelly Dimmer"}),`
`,(0,r.jsx)(s.li,{children:"Shelly Dimmer 2"}),`
`,(0,r.jsx)(s.li,{children:"Shelly RGBW2"}),`
`,(0,r.jsx)(s.li,{children:"Shelly Vintage"}),`
`]}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsx)(s.p,{children:`
固件将过渡时间限制为 5 秒。`})}),`
`,(0,r.jsxs)(s.h2,{id:"设备动作",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备动作",children:"#"}),"设备动作"]}),`
`,(0,r.jsx)(s.p,{children:"该集成提供可通过配置按钮触发的设备动作。"}),`
`,(0,r.jsxs)(s.h3,{id:"ota-固件更新",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ota-固件更新",children:"#"}),"OTA 固件更新"]}),`
`,(0,r.jsx)(s.p,{children:"触发设备 OTA 固件更新。"}),`
`,(0,r.jsxs)(s.h4,{id:"更新实体",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新实体",children:"#"}),"更新实体"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`固件更新
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"触发 OTA 固件更新过程，更新到最新稳定版本"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["Beta 固件更新（",(0,r.jsx)(s.em,{children:"默认禁用"}),`）
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"触发 OTA 固件更新过程，更新到最新 beta 版本"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"重启",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重启",children:"#"}),"重启"]}),`
`,(0,r.jsx)(s.p,{children:"触发设备重启。"}),`
`,(0,r.jsxs)(s.h4,{id:"按钮",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`Reboot
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"触发重启"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"动作列表",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"shelly-摄像头",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#shelly-摄像头",children:"#"}),"Shelly 摄像头"]}),`
`,(0,r.jsx)(s.p,{children:"该集成为每个可用的流创建一个摄像头实体。流 1 默认禁用。"}),`
`,(0,r.jsxs)(s.p,{children:["该集成使用 ",(0,r.jsx)(s.abbr,{title:"real-time streaming protocol",children:"RTSP"})," 流。要使用它们，请在设备网页面板的 ",(0,r.jsx)(s.strong,{children:"Camera"})," > ",(0,r.jsx)(s.strong,{children:"Settings"})," 下启用 ",(0,r.jsx)(s.strong,{children:"RTSP Streaming"}),"。"]}),`
`,(0,r.jsxs)(s.h3,{id:"浏览录像和快照",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#浏览录像和快照",children:"#"}),"浏览录像和快照"]}),`
`,(0,r.jsx)(s.p,{children:"您可以在 Home Assistant 媒体浏览器中浏览保存在摄像头存储上的录像和快照，并从那里播放或查看它们。"}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["在侧边栏中，转到 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/media_browser/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/media_browser.svg",alt:"Open Media in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"Shelly"}),"，然后选择您的摄像头。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择一个视频或图像进行播放或查看。要在浏览器中查看，请选择 ",(0,r.jsx)(s.strong,{children:"Web browser"})," 作为播放器。更多详情，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/media_source/index.html#browsing-your-media",children:"浏览您的媒体"}),"。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"每个摄像头显示为一个以设备命名的文件夹。只有当设备报告其存储（例如 microSD 卡）已挂载并就绪时，才会列出该摄像头。"}),`
`,(0,r.jsx)(s.p,{children:"文件夹中列出视频（录像）和图像（快照），最新的排在最前面。它最多显示最近的 500 个项目，如果设备提供缩略图则会显示缩略图。"}),`
`,(0,r.jsxs)(s.p,{children:["每个项目的标题显示 Home Assistant 时区的日期和时间、设备报告的触发事件，以及设备报告时的持续时间（以秒为单位）。例如，",(0,r.jsx)(s.code,{children:"2025-06-15 15:13:40 - motion_detected - 5s"}),"。没有触发事件的项目显示 ",(0,r.jsx)(s.code,{children:"manual"}),"。"]}),`
`,(0,r.jsx)(s.p,{children:'如果 Home Assistant 无法读取存储，媒体浏览器会显示错误 "Storage unavailable for"，后跟设备名称。'}),`
`,(0,r.jsxs)(s.h2,{id:"shelly-断路器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#shelly-断路器",children:"#"}),"Shelly 断路器"]}),`
`,(0,r.jsxs)(s.p,{children:["Shelly 断路器会创建一个 ",(0,r.jsx)(s.code,{children:"switch"})," 实体，让您可以控制断路器。当设备的安全开关被锁定时，此实体显示为 ",(0,r.jsx)(s.code,{children:"unavailable"}),"。"]}),`
`,(0,r.jsx)(s.p,{children:"该集成还会创建两个二进制传感器："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"安全开关锁定状态。锁定时，设备无法被远程控制。"}),`
`,(0,r.jsx)(s.li,{children:"输出状态。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"shelly-ir-controller-gen4",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#shelly-ir-controller-gen4",children:"#"}),"Shelly IR Controller Gen4"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"https://kb.shelly.cloud/knowledge-base/shelly-ir-controller-gen4",rel:"noopener noreferrer",target:"_blank",children:"Shelly IR Controller Gen4"}),` 发送红外（IR）信号以控制电视、空调和音响系统等电器。
它还可以从您现有的手持遥控器学习红外代码。`]}),`
`,(0,r.jsxs)(s.h3,{id:"ir-设备和-ir-代码",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ir-设备和-ir-代码",children:"#"}),"IR 设备和 IR 代码"]}),`
`,(0,r.jsxs)(s.p,{children:[`在 Shelly 应用或设备的网页界面中，您可以添加 IR 设备（例如电视），并为每个设备存储 IR 代码。
集成会为每个 IR 设备创建一个子设备，并为该 IR 设备存储的每个 IR 代码创建一个 `,(0,r.jsx)(s.code,{children:"button"}),` 实体。
按下按钮会将 IR 代码发送到您的电器。`]}),`
`,(0,r.jsx)(s.p,{children:"当您在 Shelly 设备上添加、重命名或删除 IR 设备或 IR 代码时，Home Assistant 会自动更新子设备和按钮。"}),`
`,(0,r.jsxs)(s.h3,{id:"红外实体",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#红外实体",children:"#"}),"红外实体"]}),`
`,(0,r.jsx)(s.p,{children:"该集成还会为 Shelly IR Controller Gen4 创建红外实体："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Infrared emitter"}),"：允许其他集成通过 Shelly 设备发送 IR 命令。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Infrared receiver"}),"：允许其他集成接收 Shelly 设备拾取的 IR 信号，例如来自手持遥控器的信号。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["借助这些实体，您可以将 Shelly IR Controller Gen4 用作",(0,r.jsx)(s.a,{href:"/home-assistant/connectivity/infrared/index.html#infrared-remote-adapters",children:"红外遥控适配器"}),"，供控制红外设备的集成使用，例如 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/lg_infrared/index.html",children:"LG Infrared"})," 或 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/samsung_infrared/index.html",children:"Samsung Infrared"}),`。
更多详情，请参阅 `,(0,r.jsx)(s.a,{href:"/home-assistant/integrations/infrared/index.html",children:"Infrared"})," 集成。"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Infrared receiver"}),` 实体仅在 Shelly 设备上启用 RAW 接收时才会创建。
如果 RAW 接收被禁用且设备运行最新固件，Home Assistant 会为该设备显示一个修复问题。
要从 Home Assistant 启用 RAW 接收，请打开修复问题并选择 `,(0,r.jsx)(s.strong,{children:"Enable RAW receive"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"shelly-温控阀trv",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#shelly-温控阀trv",children:"#"}),"Shelly 温控阀（TRV）"]}),`
`,(0,r.jsxs)(s.p,{children:["Shelly TRV 生成 2 个可用于控制设备行为的实体：",(0,r.jsx)(s.code,{children:"climate"})," 和 ",(0,r.jsx)(s.code,{children:"number"}),`。
前者允许指定温度，后者用于指定阀门位置的百分比。`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"注意"}),`：如果您更改了阀门位置，自动温度控制将被禁用。
一旦您更改温度，它将重新启用。`]}),`
`,(0,r.jsxs)(s.h2,{id:"带阀门附加组件的-shelly-gas",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#带阀门附加组件的-shelly-gas",children:"#"}),"带阀门附加组件的 Shelly Gas"]}),`
`,(0,r.jsxs)(s.p,{children:["如果您将阀门加载项连接到 Shelly Gas，该集成将为阀门创建两个实体。",(0,r.jsx)(s.code,{children:"valve"})," 实体允许您控制阀门，",(0,r.jsx)(s.code,{children:"sensor"})," 实体显示阀门的精确状态。"]}),`
`,(0,r.jsxs)(s.h2,{id:"coap-端口第-1-代",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#coap-端口第-1-代",children:"#"}),"CoAP 端口（第 1 代）"]}),`
`,(0,r.jsxs)(s.p,{children:["在某些情况下，可能需要自定义 Home Assistant 实例监听的 CoAP UDP 端口（默认：",(0,r.jsx)(s.code,{children:"5683"}),"）。"]}),`
`,(0,r.jsxs)(s.p,{children:["要更改它，请将以下键添加到您的 ",(0,r.jsx)(s.code,{children:"configuration.yaml"}),"："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"shelly"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  coap_port"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 12345"})]})]})})}),`
`,(0,r.jsxs)(s.h2,{id:"虚拟组件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#虚拟组件",children:"#"}),"虚拟组件"]}),`
`,(0,r.jsxs)(s.p,{children:["Shelly 第 2 代设备（固件为 1.4.0 或更高版本的 Pro 型号）和第 3 代设备（固件为 1.2.0 或更高版本）允许创建虚拟组件。虚拟组件是一组特殊的组件，它们最初并不存在于设备上，而是由用户动态创建以与 Shelly 脚本交互。您可以在设备 Web 面板的 ",(0,r.jsx)(s.strong,{children:"Components"})," 部分将虚拟组件添加到设备配置中。"]}),`
`,(0,r.jsx)(s.p,{children:"该集成支持以下虚拟组件："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"toggle"})," 模式的 ",(0,r.jsx)(s.code,{children:"boolean"}),"，会为其创建一个 ",(0,r.jsx)(s.code,{children:"switch"})," 平台实体"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"label"})," 模式的 ",(0,r.jsx)(s.code,{children:"boolean"}),"，会为其创建一个 ",(0,r.jsx)(s.code,{children:"binary_sensor"})," 平台实体"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"button"})," 模式的 ",(0,r.jsx)(s.code,{children:"button"}),"，会为其创建一个 ",(0,r.jsx)(s.code,{children:"button"})," 平台实体"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"dropdown"})," 模式的 ",(0,r.jsx)(s.code,{children:"enum"}),"，会为其创建一个 ",(0,r.jsx)(s.code,{children:"select"})," 平台实体"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"label"})," 模式的 ",(0,r.jsx)(s.code,{children:"enum"}),"，会为其创建一个 ",(0,r.jsx)(s.code,{children:"sensor"})," 平台实体"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"field"})," 模式的 ",(0,r.jsx)(s.code,{children:"number"}),"，会为其创建一个 ",(0,r.jsx)(s.code,{children:"box"})," 模式的 ",(0,r.jsx)(s.code,{children:"number"})," 平台实体"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"slider"})," 模式的 ",(0,r.jsx)(s.code,{children:"number"}),"，会为其创建一个 ",(0,r.jsx)(s.code,{children:"slider"})," 模式的 ",(0,r.jsx)(s.code,{children:"number"})," 平台实体"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"label"})," 模式的 ",(0,r.jsx)(s.code,{children:"number"}),"，会为其创建一个 ",(0,r.jsx)(s.code,{children:"sensor"})," 平台实体"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"field"})," 模式的 ",(0,r.jsx)(s.code,{children:"text"}),"，会为其创建一个 ",(0,r.jsx)(s.code,{children:"text"})," 平台实体"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"label"})," 模式的 ",(0,r.jsx)(s.code,{children:"text"}),"，会为其创建一个 ",(0,r.jsx)(s.code,{children:"sensor"})," 平台实体"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"脚本第-2-代及更高版本",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#脚本第-2-代及更高版本",children:"#"}),"脚本（第 2 代及更高版本）"]}),`
`,(0,r.jsxs)(s.p,{children:["对于每个设备脚本，该集成都会创建一个 ",(0,r.jsx)(s.code,{children:"switch"})," 实体，允许您控制该脚本。这些实体默认处于禁用状态。"]}),`
`,(0,r.jsxs)(s.h2,{id:"附加信息",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#附加信息",children:"#"}),"附加信息"]}),`
`,(0,r.jsxs)(s.p,{children:["Shelly 设备依赖 ",(0,r.jsx)(s.a,{href:"https://en.wikipedia.org/wiki/Network_Time_Protocol#SNTP",rel:"noopener noreferrer",target:"_blank",children:"SNTP"}),` 来实现功率测量等功能。
请从设备 Web UI 检查所配置的服务器是否可访问。`]}),`
`,(0,r.jsxs)(s.h2,{id:"故障排除",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(s.h3,{id:"收集调试日志",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#收集调试日志",children:"#"}),"收集调试日志"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#enabling-debug-logging",children:"启用调试日志记录"}),"。"]}),`
`,(0,r.jsx)(s.li,{children:"采取必要的步骤/操作来重现该问题。"}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#disable-debug-logging-and-download-logs",children:"禁用调试日志记录并下载日志"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"Unsupported firmware"}),`
`,(0,r.jsxs)(s.h3,{id:"症状unsupported-firmware-for-device",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状unsupported-firmware-for-device",children:"#"}),'症状："Unsupported firmware for device"']}),`
`,(0,r.jsxs)(s.p,{children:["Home Assistant 显示一个名为 ",(0,r.jsx)(s.strong,{children:"Unsupported firmware for device"})," 的修复问题，后跟设备名称。您可以在 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/repairs/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/repairs.svg",alt:"Open Settings > System > Repairs in your Home Assistant instance."})})," 中找到它。"]}),`
`,(0,r.jsxs)(s.h4,{id:"描述",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,r.jsx)(s.p,{children:"每个 Shelly 型号都需要最低固件版本才能与 Home Assistant 配合使用，而您的设备运行的是较旧的固件。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"对于始终在线的设备，该集成仅创建固件更新实体。"}),`
`,(0,r.jsx)(s.li,{children:"对于电池供电的设备，在固件更新之前，实体不会接收新数据。"}),`
`]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["对于始终在线的设备，打开该修复问题并选择 ",(0,r.jsx)(s.strong,{children:"Submit"}),"。设备将更新到最新的稳定固件。如果设备未提供更新，请检查它是否可以访问互联网，包括其网关、DNS 服务器和时间设置，然后重启设备。"]}),`
`,(0,r.jsx)(s.li,{children:"电池供电的设备大部分时间处于休眠状态，因此 Home Assistant 无法为它们启动更新。请从 Shelly 应用或设备的 Web 界面更新固件。"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"在设备运行受支持的固件后，该集成会自动完成设备设置并创建所有实体。您无需执行任何其他操作。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"已知问题和限制",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知问题和限制",children:"#"}),"已知问题和限制"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"第 1 代设备仅支持固件 1.9 及更高版本"}),`
`,(0,r.jsx)(s.li,{children:"第 2 代设备仅支持固件 1.0 及更高版本"}),`
`,(0,r.jsxs)(s.li,{children:[`以下第 1 代设备仅支持固件 1.11 及更高版本（由于 API 不兼容）：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Shelly DUO"}),`
`,(0,r.jsx)(s.li,{children:"Shelly Bulb RGBW"}),`
`,(0,r.jsx)(s.li,{children:"Shelly Dimmer"}),`
`,(0,r.jsx)(s.li,{children:"Shelly Dimmer 2"}),`
`,(0,r.jsx)(s.li,{children:"Shelly RGBW2"}),`
`,(0,r.jsx)(s.li,{children:"Shelly Vintage"}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.li,{children:"不支持第 1 代的 Shelly 4Pro 和 Shelly Sense（基于旧 CoAP v1 协议的设备）。"}),`
`,(0,r.jsx)(s.li,{children:"不支持 Shelly AZ H&T（该设备不支持 Outbound WebSocket，而这是与集成进行实时通信所必需的）。"}),`
`,(0,r.jsx)(s.li,{children:"在设置之前，必须通过按下设备上的按钮来唤醒电池供电的设备。"}),`
`,(0,r.jsxs)(s.li,{children:["对于电池供电的设备，",(0,r.jsx)(s.code,{children:"update"})," 平台实体仅告知固件更新的可用性，但无法触发更新过程。"]}),`
`,(0,r.jsxs)(s.li,{children:["无法对属于电池供电设备的实体使用 ",(0,r.jsx)(s.code,{children:"homeassistant.update_entity"})," 动作，因为这些设备大部分时间处于休眠状态（离线）。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"移除集成",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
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
`]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(d,{...e})}):d(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fshelly.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"选项",text:"选项",depth:2},{id:"shelly-设备世代",text:"Shelly 设备世代",depth:2},{id:"shelly-增强安全性enhanced-security",text:"Shelly 增强安全性（Enhanced Security）",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"shelly-设备配置第-1-代",text:"Shelly 设备配置（第 1 代）",depth:3},{id:"shelly-设备配置第-2-代及以后",text:"Shelly 设备配置（第 2 代及以后）",depth:3},{id:"从设备轮询数据的-shelly-实体第-1-代",text:"从设备轮询数据的 Shelly 实体（第 1 代）",depth:3},{id:"从设备轮询数据的-shelly-实体第-2-代及以后",text:"从设备轮询数据的 Shelly 实体（第 2 代及以后）",depth:3},{id:"蓝牙支持",text:"蓝牙支持",depth:2},{id:"range-extender-支持",text:"Range Extender 支持",depth:2},{id:"实体命名第-1-代",text:"实体命名（第 1 代）",depth:2},{id:"实体命名第-2-代及以后",text:"实体命名（第 2 代及以后）",depth:2},{id:"卷帘实体",text:"卷帘实体",depth:2},{id:"风扇实体",text:"风扇实体",depth:2},{id:"二进制输入传感器",text:"二进制输入传感器",depth:2},{id:"二进制输入传感器第一代",text:"二进制输入传感器（第一代）",depth:3},{id:"二进制输入传感器第二代及更新",text:"二进制输入传感器（第二代及更新）",depth:3},{id:"输入锁定",text:"输入锁定",depth:2},{id:"开关使用计数器",text:"开关使用计数器",depth:2},{id:"插座和插排的-led-模式",text:"插座和插排的 LED 模式",depth:2},{id:"媒体播放器实体",text:"媒体播放器实体",depth:2},{id:"使用-media_playerplay_media-动作播放媒体",text:"使用 `media_player.play_media` 动作播放媒体",depth:3},{id:"wall-display-亮度",text:"Wall Display 亮度",depth:2},{id:"事件实体",text:"事件实体",depth:2},{id:"事件实体第一代",text:"事件实体（第一代）",depth:3},{id:"事件实体第二代及更新",text:"事件实体（第二代及更新）",depth:3},{id:"事件",text:"事件",depth:2},{id:"监听事件",text:"监听事件",depth:3},{id:"自动化",text:"自动化",depth:3},{id:"click_type-的可能值",text:"`click_type` 的可能值",depth:3},{id:"电器类型第一代",text:"电器类型（第一代）",depth:2},{id:"用电类型第二代及更新",text:"用电类型（第二代及更新）",depth:2},{id:"灯光过渡",text:"灯光过渡",depth:2},{id:"设备动作",text:"设备动作",depth:2},{id:"ota-固件更新",text:"OTA 固件更新",depth:3},{id:"更新实体",text:"更新实体",depth:4},{id:"重启",text:"重启",depth:3},{id:"按钮",text:"按钮",depth:4},{id:"动作列表",text:"动作列表",depth:2},{id:"shelly-摄像头",text:"Shelly 摄像头",depth:2},{id:"浏览录像和快照",text:"浏览录像和快照",depth:3},{id:"shelly-断路器",text:"Shelly 断路器",depth:2},{id:"shelly-ir-controller-gen4",text:"Shelly IR Controller Gen4",depth:2},{id:"ir-设备和-ir-代码",text:"IR 设备和 IR 代码",depth:3},{id:"红外实体",text:"红外实体",depth:3},{id:"shelly-温控阀trv",text:"Shelly 温控阀（TRV）",depth:2},{id:"带阀门附加组件的-shelly-gas",text:"带阀门附加组件的 Shelly Gas",depth:2},{id:"coap-端口第-1-代",text:"CoAP 端口（第 1 代）",depth:2},{id:"虚拟组件",text:"虚拟组件",depth:2},{id:"脚本第-2-代及更高版本",text:"脚本（第 2 代及更高版本）",depth:2},{id:"附加信息",text:"附加信息",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"收集调试日志",text:"收集调试日志",depth:3},{id:"症状unsupported-firmware-for-device",text:'症状："Unsupported firmware for device"',depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"已知问题和限制",text:"已知问题和限制",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Shelly",headingTitle:"",frontmatter:{title:"Shelly",ha_release:.115,ha_domain:"shelly",featured:!0,ha_integration_type:"device",ha_category:["Plugs & switches","Bulbs & lamps","Meters & monitoring"],ha_iot_class:"Local Push",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@bieniu","@thecode","@chemelli74","@bdraco"],ha_platforms:["binary_sensor","button","camera","climate","cover","diagnostics","event","fan","infrared","light","media_player","number","select","sensor","switch","text","update","valve"],description:"集成 Shelly 设备 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"集成 Shelly 设备 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:h})}}]);