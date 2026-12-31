"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["hvp"],{wzb(e,r,t){t.N(r);var a=t.r("X1"),s=t.r("l");function h(e){let r={a:"a",abbr:"abbr",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...s.R(),...e.components};return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)(r.h1,{id:"thread",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#thread",children:"#"}),"Thread"]}),`
`,(0,a.jsx)(r.p,{children:"Thread 是一种面向物联网（IoT）设备的低功耗网状网络标准。低功耗这一特性对电池供电的智能家居设备非常重要。不过它的带宽也很低，因此非常适合那些不需要发送大量数据的应用场景，例如开关或运动传感器。"}),`
`,(0,a.jsxs)(r.p,{children:["Thread 使用与 Zigbee 相同的 ",(0,a.jsx)(r.abbr,{title:"radio frequency",children:"RF"}),"（射频）技术（IEEE 802.15.4），但提供类似 Wi-Fi 的 IP 连接能力。与 Zigbee 不同的是，Thread 本身并不能控制设备：它只是一种通信协议。要控制 Thread 设备，需要一个更高层的协议：Matter 或 Apple HomeKit。Thread 设备使用 IPv6 标准在网状网络内部和外部进行通信。"]}),`
`,(0,a.jsxs)(r.p,{children:["本页面介绍如何识别和添加 Thread 设备，以及可以使用哪些 Thread 边界路由器。要将 Home Assistant 变成 Thread 边界路由器，请参阅 ",(0,a.jsx)(r.a,{href:"/home-assistant/integrations/thread/index.html",children:"Thread"})," 集成。"]}),`
`,(0,a.jsxs)(r.h2,{id:"基于-thread-的智能家居设备上的标志",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#基于-thread-的智能家居设备上的标志",children:"#"}),"基于 Thread 的智能家居设备上的标志"]}),`
`,(0,a.jsx)(r.p,{children:"如果你有一款基于 Thread 的消费类设备，通常会在包装上看到 Thread 标志。"}),`
`,(0,a.jsx)(r.p,{className:"img",children:(0,a.jsx)(r.img,{width:"200",src:"/home-assistant/images/integrations/thread/thread-requires-border-router.png"})}),`
`,(0,a.jsx)(r.p,{children:'"Built on Thread: requires border router"（基于 Thread 构建：需要边界路由器）标志表示 Thread 是该设备唯一支持的网络协议。你无法通过 Wi-Fi 与该设备通信。'}),`
`,(0,a.jsx)(r.p,{children:"此外，你还会在包装上看到 Matter 或 Apple HomeKit 标志。"}),`
`,(0,a.jsx)(r.p,{children:"Matter 和 Apple HomeKit 是智能家居协议。它们负责处理 Thread 凭据，并将你的 Thread 设备连接到 Thread 网络。要控制你的设备，需要一个智能家居协议。这两种家居自动化标准都受到 Home Assistant 的原生支持。"}),`
`,(0,a.jsxs)(r.h2,{id:"将基于-thread-的设备添加到-home-assistant",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将基于-thread-的设备添加到-home-assistant",children:"#"}),"将基于 Thread 的设备添加到 Home Assistant"]}),`
`,(0,a.jsx)(r.p,{children:"基于 Thread 的设备如何添加到 Home Assistant，取决于它所使用的家居自动化标准。"}),`
`,(0,a.jsxs)(r.ol,{children:[`
`,(0,a.jsxs)(r.li,{children:[`
`,(0,a.jsxs)(r.p,{children:["如果你在设备包装上看到 Matter 标志，请按照",(0,a.jsx)(r.a,{href:"/home-assistant/integrations/matter/index.html#adding-a-matter-device-to-home-assistant",children:"将 Matter 设备添加到 Home Assistant"})," 的步骤操作。"]}),`
`,(0,a.jsx)(r.img,{src:"/home-assistant/images/integrations/thread/matter_onpackbadge_logo.png",width:"200"}),`
`]}),`
`,(0,a.jsxs)(r.li,{children:[`
`,(0,a.jsxs)(r.p,{children:["如果你在设备包装上看到 Apple HomeKit 标志，请按照",(0,a.jsx)(r.a,{href:"/home-assistant/integrations/homekit_controller/index.html#adding-a-homekit-device-through-thread",children:"将 HomeKit 设备添加到 Home Assistant"})," 的步骤操作。"]}),`
`,(0,a.jsx)(r.img,{src:"/home-assistant/images/integrations/thread/apple-works-with-homekit-logo.png",width:"200"}),`
`]}),`
`]}),`
`,(0,a.jsxs)(r.h2,{id:"关于-thread-边界路由器",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于-thread-边界路由器",children:"#"}),"关于 Thread 边界路由器"]}),`
`,(0,a.jsx)(r.p,{children:"Thread 边界路由器是一种网络设备，它将 Thread 网状网络（由低功耗 IoT 设备组成）连接到其他 IP 网络，例如以太网或 Wi-Fi。"}),`
`,(0,a.jsxs)(r.p,{children:["IoT 设备使用 Thread 边界路由器与网状网络之外的任何支持 IPv6 的设备通信。Thread 边界路由器通过 Wi-Fi 或以太网连接到你的网络，并使用其 ",(0,a.jsx)(r.abbr,{title:"radio frequency",children:"RF"})," 射频芯片与 Thread 网状网络通信。",(0,a.jsx)(r.abbr,{title:"Thread border router",children:"TBR"})," 在你的本地网络和 Thread 网状网络之间路由数据包。边界路由器不会查看这些数据包的内容，只是转发它们。"]}),`
`,(0,a.jsx)(r.p,{children:"Thread 边界路由器不控制设备。设备控制由应用层协议（如 Matter 或 Apple HomeKit）处理。"}),`
`,(0,a.jsx)(r.p,{children:(0,a.jsx)(r.img,{src:"/home-assistant/images/integrations/matter/matter_thread_infographic.png",alt:"image"})}),`
`,(0,a.jsxs)(r.p,{children:["图片来自 Thread Group 的 ",(0,a.jsx)(r.a,{href:"https://www.threadgroup.org/support#Resources",rel:"noopener noreferrer",target:"_blank",children:"Thread Smart Home Fact Sheet"}),"。它展示了 Matter、Thread 和边界路由器的整体格局。除了 Matter，这里也可能是其他协议，例如 HomeKit。"]}),`
`,(0,a.jsx)(r.p,{children:"与其他协议不同，Thread 可以在单个网络中使用多个边界路由器。这可以扩大无线覆盖范围，并降低单点故障的风险。对于设备数量可能很多且分布范围较广的家居自动化场景来说，这非常理想。"}),`
`,(0,a.jsxs)(r.h3,{id:"openthread-边界路由器",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#openthread-边界路由器",children:"#"}),"OpenThread 边界路由器"]}),`
`,(0,a.jsxs)(r.p,{children:["OpenThread 是 Thread 的开源实现，最初由 Google 发布。几乎所有市售的 Thread 边界路由器都基于该开源实现。然而，",(0,a.jsx)(r.abbr,{title:"Thread border routers",children:"TBR"})," 的配置并不属于 Thread 标准的一部分。这意味着 Google 和 Apple 的 ",(0,a.jsx)(r.abbr,{title:"Thread border routers",children:"TBR"})," 实现由各自各自的生态系统进行设置和配置。"]}),`
`,(0,a.jsxs)(r.p,{children:["虽然 Home Assistant 可以",(0,a.jsx)(r.em,{children:"使用"}),"任何边界路由器，但它只能",(0,a.jsx)(r.em,{children:"配置"}),"和",(0,a.jsx)(r.em,{children:"控制"}),"基于开源实现中提供的 REST API 构建的 OpenThread 边界路由器。",(0,a.jsx)(r.strong,{children:"OpenThread Border Router"})," 应用就是基于这个开源 OpenThread 代码构建的，并且启用了 REST API。"]}),`
`,(0,a.jsxs)(r.h2,{id:"thread-边界路由器设备列表",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#thread-边界路由器设备列表",children:"#"}),"Thread 边界路由器设备列表"]}),`
`,(0,a.jsx)(r.p,{children:"Home Assistant 可以充当 Thread 边界路由器。但它也支持第三方边界路由器。通常，Thread 边界路由只是智能家居设备的一项辅助功能。例如，Nest Hub（第 2 代）是一个智能显示屏、一个 Google Home 控制器和一个 Chromecast 目标设备，但同时也内置了 Thread 边界路由器。"}),`
`,(0,a.jsxs)(r.p,{children:["目前，以下 ",(0,a.jsx)(r.abbr,{title:"Thread border router",children:"TBR"}),` 设备已知可与 Home Assistant 配合使用。
这些边界路由器可能需要 iPhone 或 Android 手机进行初始设置。具体要求取决于你的设备所使用的家居自动化协议（Matter 或 Apple HomeKit）。在购买边界路由器之前，请查看相应流程中的前提条件：`]}),`
`,(0,a.jsxs)(r.ul,{children:[`
`,(0,a.jsx)(r.li,{children:(0,a.jsx)(r.a,{href:"/home-assistant/integrations/matter/index.html#adding-a-matter-device-to-home-assistant",children:"将 Matter 设备添加到 Home Assistant"})}),`
`,(0,a.jsx)(r.li,{children:(0,a.jsx)(r.a,{href:"/home-assistant/integrations/homekit_controller/index.html#adding-a-homekit-device-through-thread",children:"通过 Thread 添加 Apple HomeKit 设备"})}),`
`]}),`
`,(0,a.jsxs)(r.h3,{id:"home-assistant",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant",children:"#"}),"Home Assistant"]}),`
`,(0,a.jsxs)(r.p,{children:["开箱即用时，Home Assistant Connect ZBT-1、",(0,a.jsx)(r.a,{href:"https://www.home-assistant.io/connect/zbt-2/",rel:"noopener noreferrer",target:"_blank",children:"Connect ZBT-2"})," 和 Yellow 运行的是 Zigbee，而不是 Thread。"]}),`
`,(0,a.jsxs)(r.ul,{children:[`
`,(0,a.jsxs)(r.li,{children:["如果你拥有 Home Assistant Yellow、Connect ZBT-1 或 ",(0,a.jsx)(r.a,{href:"https://www.home-assistant.io/connect/zbt-2/",rel:"noopener noreferrer",target:"_blank",children:"Connect ZBT-2"}),"，你可以使用它们的 Thread 射频。按照以下步骤",(0,a.jsx)(r.a,{href:"/home-assistant/integrations/thread/index.html#turning-home-assistant-into-a-thread-border-router",children:"将 Home Assistant 变成 Thread 边界路由器"}),"。"]}),`
`]}),`
`,(0,a.jsxs)(r.h3,{id:"google",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#google",children:"#"}),"Google"]}),`
`,(0,a.jsxs)(r.ul,{children:[`
`,(0,a.jsxs)(r.li,{children:[(0,a.jsx)(r.strong,{children:"显示屏"}),"：Nest Hub（第 2 代）、Nest Hub Max"]}),`
`,(0,a.jsxs)(r.li,{children:[(0,a.jsx)(r.strong,{children:"Wi-Fi 路由器"}),"：Nest Wifi Pro（Wi-Fi 6E）、Nest Wifi"]}),`
`,(0,a.jsxs)(r.li,{children:[(0,a.jsx)(r.strong,{children:"电视"}),"：Google TV Streamer（4K）"]}),`
`]}),`
`,(0,a.jsxs)(r.h3,{id:"apple",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#apple",children:"#"}),"Apple"]}),`
`,(0,a.jsxs)(r.ul,{children:[`
`,(0,a.jsxs)(r.li,{children:[(0,a.jsx)(r.strong,{children:"音箱"}),"：HomePod（第 2 代）、HomePod mini"]}),`
`,(0,a.jsxs)(r.li,{children:[(0,a.jsx)(r.strong,{children:"电视"}),"：Apple TV 4K（第 3 代）Wi-Fi + Ethernet、Apple TV 4K（第 2 代）"]}),`
`]}),`
`,(0,a.jsxs)(r.h3,{id:"其他",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他",children:"#"}),"其他"]}),`
`,(0,a.jsx)(r.p,{children:"还有一些其他公司也提供具备边界路由器功能的设备，例如 Nanoleaf 或 Amazon。"})]})}function i(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...s.R(),...e.components};return r?(0,a.jsx)(r,{...e,children:(0,a.jsx)(h,{...e})}):h(e)}i.__RSPRESS_PAGE_META={},i.__RSPRESS_PAGE_META["home-assistant%2Fconnectivity%2Fthread.md"]={toc:[{id:"基于-thread-的智能家居设备上的标志",text:"基于 Thread 的智能家居设备上的标志",depth:2},{id:"将基于-thread-的设备添加到-home-assistant",text:"将基于 Thread 的设备添加到 Home Assistant",depth:2},{id:"关于-thread-边界路由器",text:"关于 Thread 边界路由器",depth:2},{id:"openthread-边界路由器",text:"OpenThread 边界路由器",depth:3},{id:"thread-边界路由器设备列表",text:"Thread 边界路由器设备列表",depth:2},{id:"home-assistant",text:"Home Assistant",depth:3},{id:"google",text:"Google",depth:3},{id:"apple",text:"Apple",depth:3},{id:"其他",text:"其他",depth:3}],title:"Thread",headingTitle:"Thread",frontmatter:{title:"Thread",icon:"cbi:thread-net",description:"Thread 是一种面向传感器和开关等设备的低功耗无线网状网络技术。设备使用 Matter 或 Apple HomeKit 等协议进行控制。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/integrations/thread/"},{title:"Thread 集成"},{docs:"/connectivity/matter/"},{title:"关于 Matter"},{docs:"/integrations/homekit_controller/#adding-a-homekit-device-through-thread"},{title:"通过 Thread 添加 Apple HomeKit 设备"}],search:!1},description:"Thread 是一种面向传感器和开关等设备的低功耗无线网状网络技术。设备使用 Matter 或 Apple HomeKit 等协议进行控制。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},t.d(r,{},{default:i})}}]);