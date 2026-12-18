"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["aek"],{bv(e,s,t){t.N(s);var a=t.r("X1"),r=t.r("l");function n(e){let s={a:"a",em:"em",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r.R(),...e.components};return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)(s.h1,{id:"z-wave",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#z-wave",children:"#"}),"Z-Wave"]}),`
`,(0,a.jsxs)(s.p,{children:["Z-Wave 是一种无线技术，许多智能家居设备都在使用，例如门锁、灯开关和传感器。Z-Wave 设备通过 ",(0,a.jsx)(s.a,{href:"#z-wave-adapters",children:"Z-Wave 适配器"})," 连接到 Home Assistant。Z-Wave 有两种类型："]}),`
`,(0,a.jsxs)(s.ul,{children:[`
`,(0,a.jsxs)(s.li,{children:[(0,a.jsx)(s.strong,{children:"Z-Wave Classic"}),"：设备组成一个网状网络。持续供电的设备会为其他设备转发消息，从而扩展网络的覆盖范围。"]}),`
`,(0,a.jsxs)(s.li,{children:[(0,a.jsx)(s.strong,{children:"Z-Wave Long Range"}),"：每个设备在更长的距离上直接连接到 Z-Wave 适配器。Z-Wave Long Range 不是网状网络。"]}),`
`]}),`
`,(0,a.jsxs)(s.p,{children:["当您添加同时支持两种类型的设备时，可以选择使用哪种类型。具体步骤请参阅",(0,a.jsx)(s.a,{href:"/home-assistant/integrations/zwave_js/index.html#adding-a-new-device-to-the-z-wave-network",children:"将新设备添加到 Z-Wave 网络"}),"。"]}),`
`,(0,a.jsxs)(s.p,{children:["Home Assistant 通过内置的 ",(0,a.jsx)(s.a,{href:"/home-assistant/integrations/zwave_js/index.html",children:"Z-Wave"})," 集成来控制您的 Z-Wave 网络。要进行设置并添加设备，请参阅其文档。"]}),`
`,(0,a.jsxs)(s.h2,{id:"z-wave-适配器",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#z-wave-适配器",children:"#"}),"Z-Wave 适配器"]}),`
`,(0,a.jsxs)(s.p,{children:[(0,a.jsx)(s.a,{href:"https://www.home-assistant.io/connect/zwa-2/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Connect ZWA-2"})," 是推荐的 Z-Wave 适配器。有关其他所有受支持的适配器，请参阅 ",(0,a.jsx)(s.a,{href:"/home-assistant/docs/z-wave/controllers/index.html",children:"Z-Wave 适配器"}),"。"]}),`
`,(0,a.jsxs)(s.h3,{id:"将适配器放置在家中的其他位置",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将适配器放置在家中的其他位置",children:"#"}),"将适配器放置在家中的其他位置"]}),`
`,(0,a.jsx)(s.p,{children:"您的 Z-Wave 适配器不必插在 Home Assistant 服务器上。您可以将其放置在家中的任何位置，并通过网络将其连接到 Home Assistant。"}),`
`,(0,a.jsxs)(s.p,{children:["推荐的方式是将 ",(0,a.jsx)(s.a,{href:"https://www.home-assistant.io/connect/zwa-2",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Connect ZWA-2"})," 插入 ",(0,a.jsx)(s.a,{href:"https://www.home-assistant.io/connect/aux-2/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Connect AUX-2"}),"，并使用以太网供电（PoE）为 Connect AUX-2 供电。这样，一根以太网线即可同时提供电源和网络连接。"]}),`
`,(0,a.jsxs)(s.p,{children:["您也可以在 Connect ZWA-2 本身上安装 ",(0,a.jsx)(s.a,{href:"/home-assistant/blog/2025-10-13-portable-z-wave-with-wifi-and-poe/index.html",children:"Portable Z-Wave"})," 固件。此时适配器将通过其内置的 Wi-Fi 连接到 Home Assistant。要安装该固件，请使用 ",(0,a.jsx)(s.a,{href:"https://toolbox.openhomefoundation.org/home-assistant-connect-zwa-2/",rel:"noopener noreferrer",target:"_blank",children:"Open Home Foundation toolbox"}),"。"]}),`
`,(0,a.jsx)(s.p,{children:"通过网络连接时，Z-Wave 设备的响应会比通过 USB 连接时稍慢一些。在大多数家庭网络中，您不会注意到这种差异。但在繁忙的网络或 Wi-Fi 信号较弱的情况下，延迟可能会变得明显。"}),`
`,(0,a.jsxs)(s.p,{children:["要设置通过网络连接的适配器，请参阅 ",(0,a.jsx)(s.a,{href:"/home-assistant/integrations/zwave_js/index.html#using-a-z-wave-adapter-connected-to-an-esphome-device",children:"Z-Wave 集成中的设置步骤"}),"。"]}),`
`,(0,a.jsxs)(s.h2,{id:"z-wave-安全性",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#z-wave-安全性",children:"#"}),"Z-Wave 安全性"]}),`
`,(0,a.jsx)(s.p,{children:"Z-Wave 有两种安全类型：Security S2 和 Security S0。两者都会加密 Home Assistant 与您的设备之间的消息，并检测在传输过程中损坏的消息。"}),`
`,(0,a.jsx)(s.p,{children:"现代 Z-Wave 设备支持 Security S2。要添加此类设备，您需要扫描设备上的二维码，或输入印在其旁边的 PIN 码。这可以确认您添加的设备就是您手中的那台，而不是附近伪装成它的其他设备。添加设备后，设备与 Home Assistant 之间的所有消息都会被加密。Z-Wave Long Range 设备始终使用 Security S2。"}),`
`,(0,a.jsx)(s.p,{children:"当您添加支持 Security S2 的设备时，Home Assistant 会自动使用它，因为它是更好的选择。Security S2 不会给您的网络增加额外的流量，并且还提供额外的好处。例如，使用 Security S2 的设备会要求 Home Assistant 确认其已接收并理解设备发送的报告。"}),`
`,(0,a.jsx)(s.p,{children:"只有当设备需要加密才能工作但不支持 Security S2 时，Home Assistant 才会使用 Security S0。某些较旧的设备（例如门锁）就是这种情况。Security S0 会给您的网络增加大量额外流量。"}),`
`,(0,a.jsxs)(s.h2,{id:"z-wave-术语",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#z-wave-术语",children:"#"}),"Z-Wave 术语"]}),`
`,(0,a.jsx)(s.p,{children:"本节介绍您可能会在 Z-Wave 产品文档中遇到的一些 Z-Wave 术语和概念。"}),`
`,(0,a.jsxs)(s.h3,{id:"关联组association-group",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关联组association-group",children:"#"}),"关联组（Association group）"]}),`
`,(0,a.jsxs)(s.p,{children:["在 Z-Wave 术语中，",(0,a.jsx)(s.em,{children:"关联（association）"})," 是指两个或多个 Z-Wave 产品直接通信。这使设备之间无需通过集线器即可相互通信，或者向中央集线器发送未经请求的报告。"]}),`
`,(0,a.jsxs)(s.p,{children:["在 Z-Wave 术语中，",(0,a.jsx)(s.em,{children:"关联组（association group）"})," 是指另一台设备在某些情况下会向其发送命令的一组设备。关联组及其功能因发送命令的设备而异。详情请参阅设备手册。"]}),`
`,(0,a.jsxs)(s.h3,{id:"经典包含classic-inclusion与-smartstart",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#经典包含classic-inclusion与-smartstart",children:"#"}),"经典包含（Classic inclusion）与 SmartStart"]}),`
`,(0,a.jsxs)(s.p,{children:["Home Assistant 同时支持_经典包含（classic inclusion）_和 ",(0,a.jsx)(s.em,{children:"SmartStart"}),"。",(0,a.jsx)(s.em,{children:"经典包含"})," 是指您将集线器和设备都设置为进入相应的包含模式。另一种方式是 ",(0,a.jsx)(s.em,{children:"SmartStart"}),"，即集线器持续监听想要加入网络的设备发出的包含请求。"]}),`
`,(0,a.jsxs)(s.h3,{id:"smartstart",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#smartstart",children:"#"}),"SmartStart"]}),`
`,(0,a.jsxs)(s.p,{children:[`支持 SmartStart 的产品可以通过使用支持 SmartStart 包含的适配器扫描产品上的 Z-Wave 二维码来添加到 Z-Wave 网络中。
无需进一步操作，SmartStart 产品会在网络附近通电后的 10 分钟内自动添加。并非所有设备都支持 SmartStart。某些设备需要`,(0,a.jsx)(s.em,{children:"经典包含"}),"。有关将设备添加到 Home Assistant 的文档，请参阅",(0,a.jsx)(s.a,{href:"/home-assistant/integrations/zwave_js/index.html#adding-a-new-device-to-the-z-wave-network",children:"将新设备添加到 Z-Wave 网络"}),"。"]}),`
`,(0,a.jsxs)(s.h3,{id:"术语对照表",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#术语对照表",children:"#"}),"术语对照表"]}),`
`,(0,a.jsx)(s.p,{children:"本文档通篇使用 Home Assistant 术语。对于其中一些概念，其术语与 Z-Wave 文档中使用的术语并不对应。下表提供了其中一些术语的对应关系。"}),`













































`,(0,a.jsxs)(s.table,{children:[(0,a.jsx)(s.thead,{children:(0,a.jsxs)(s.tr,{children:[(0,a.jsx)(s.th,{children:"Z-Wave 功能"}),(0,a.jsx)(s.th,{children:"Home Assistant"}),(0,a.jsx)(s.th,{children:"定义"})]})}),(0,a.jsxs)(s.tbody,{children:[(0,a.jsxs)(s.tr,{children:[(0,a.jsx)(s.td,{children:"barrier operator"}),(0,a.jsx)(s.td,{children:"遮挡物（cover）"}),(0,a.jsx)(s.td,{})]}),(0,a.jsxs)(s.tr,{children:[(0,a.jsx)(s.td,{children:"controller"}),(0,a.jsx)(s.td,{children:"适配器（adapter），指提供 Z-Wave 功能的硬件设备时。在指网络角色（例如主控制器、从控制器）时仍使用 controller 一词"}),(0,a.jsx)(s.td,{})]}),(0,a.jsxs)(s.tr,{children:[(0,a.jsx)(s.td,{children:"exclusion"}),(0,a.jsx)(s.td,{children:"移除"}),(0,a.jsx)(s.td,{children:"将节点从 Z-Wave 网络中移除的过程"})]}),(0,a.jsxs)(s.tr,{children:[(0,a.jsx)(s.td,{children:(0,a.jsx)(s.a,{href:"#classic-inclusion-versus-smartstart",children:"inclusion"})}),(0,a.jsx)(s.td,{children:"添加"}),(0,a.jsx)(s.td,{children:"将节点添加到 Z-Wave 网络的过程"})]}),(0,a.jsxs)(s.tr,{children:[(0,a.jsx)(s.td,{children:"multilevel switch"}),(0,a.jsx)(s.td,{children:"由不同的实体类型表示，例如灯或风扇。"}),(0,a.jsx)(s.td,{})]}),(0,a.jsxs)(s.tr,{children:[(0,a.jsx)(s.td,{children:"replication"}),(0,a.jsx)(s.td,{children:"复制（Home Assistant 不支持）"}),(0,a.jsx)(s.td,{children:"将网络信息从一个适配器复制到另一个适配器的过程。Home Assistant 不支持此功能。"})]}),(0,a.jsxs)(s.tr,{children:[(0,a.jsx)(s.td,{children:"window covering"}),(0,a.jsx)(s.td,{children:"遮挡物（cover）"}),(0,a.jsx)(s.td,{})]})]})]}),`
`,(0,a.jsxs)(s.h2,{id:"故障排除",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,a.jsxs)(s.h3,{id:"如何解决干扰问题",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如何解决干扰问题",children:"#"}),"如何解决干扰问题？"]}),`
`,(0,a.jsx)(s.p,{children:"许多用户反映，当适配器直接连接到设备（距离过近）时会出现干扰问题。如果您遇到问题，请尝试使用一根短的 USB 2.0 A（公对母）延长线。"})]})}function i(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,a.jsx)(s,{...e,children:(0,a.jsx)(n,{...e})}):n(e)}i.__RSPRESS_PAGE_META={},i.__RSPRESS_PAGE_META["home-assistant%2Fconnectivity%2Fz-wave.md"]={toc:[{id:"z-wave-适配器",text:"Z-Wave 适配器",depth:2},{id:"将适配器放置在家中的其他位置",text:"将适配器放置在家中的其他位置",depth:3},{id:"z-wave-安全性",text:"Z-Wave 安全性",depth:2},{id:"z-wave-术语",text:"Z-Wave 术语",depth:2},{id:"关联组association-group",text:"关联组（Association group）",depth:3},{id:"经典包含classic-inclusion与-smartstart",text:"经典包含（Classic inclusion）与 SmartStart",depth:3},{id:"smartstart",text:"SmartStart",depth:3},{id:"术语对照表",text:"术语对照表",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"如何解决干扰问题",text:"如何解决干扰问题？",depth:3}],title:"Z-Wave",headingTitle:"Z-Wave",frontmatter:{title:"Z-Wave",connectivity:"zwave",description:"Z-Wave 是一种面向智能门锁、开关和传感器等智能家居设备的无线技术。它支持网状网络和直接的 Long Range 连接。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/integrations/zwave_js/"},{title:"Z-Wave 集成"},{docs:"/docs/z-wave/controllers/"},{title:"Z-Wave 适配器"},{docs:"/connect/zwa-2/"},{title:"Home Assistant Connect ZWA-2"}],search:!1},description:"Z-Wave 是一种面向智能门锁、开关和传感器等智能家居设备的无线技术。它支持网状网络和直接的 Long Range 连接。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},t.d(s,{},{default:i})}}]);