"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["oxz"],{oPJ(s,e,d){d.N(e);var r=d.r("X1"),i=d.r("l"),n=d.r("A");function t(s){let e={a:"a",abbr:"abbr",code:"code",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"modbus",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#modbus",children:"#"}),"Modbus"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"https://www.modbus.org/",rel:"noopener noreferrer",target:"_blank",children:"Modbus"})," 是一种通信协议，设备使用它来共享数据并接受命令。它起源于工业设备，现在常见于太阳能逆变器、热泵和通风设备等设备中。Modbus 可以通过有线串行连接（通常是 ",(0,r.jsx)(e.abbr,{title:"Recommended Standard 485",children:"RS-485"}),"）或通过网络工作。Home Assistant 可以从这些设备读取数据并控制它们。"]}),`
`,(0,r.jsxs)(e.p,{children:["您无需单独设置 Modbus。相反，您需要为您的设备添加集成，并输入 Home Assistant 如何访问其 Modbus 接口。要了解您的设备是否有可用的集成，请在 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 中添加集成时搜索您设备的品牌。"]}),`
`,(0,r.jsx)(e.p,{children:"本页面介绍了连接 Modbus 设备的各种方式，以及如何设置和检查连接。"}),`
`,(0,r.jsxs)(e.h2,{id:"连接-modbus-设备的方式",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#连接-modbus-设备的方式",children:"#"}),"连接 Modbus 设备的方式"]}),`
`,(0,r.jsx)(e.p,{children:"Home Assistant 可以通过网络或串行连接访问设备的 Modbus 接口。"}),`
`,(0,r.jsxs)(e.h3,{id:"通过网络modbus-tcp",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通过网络modbus-tcp",children:"#"}),"通过网络（Modbus TCP）"]}),`
`,(0,r.jsxs)(e.p,{children:["设备或转换为 Modbus TCP 的 ",(0,r.jsx)(e.a,{href:"#modbus-gateway",children:"Modbus 网关"})," 位于您的网络中。Home Assistant 连接到其网络地址。"]}),`
`,(0,r.jsx)(n.P,{type:"warning",title:"Warning",children:(0,r.jsx)(e.p,{children:`
Modbus TCP 不会对客户端进行身份验证，也不会加密流量。任何能够访问 Modbus TCP 端口的其他设备都可以读取数据并写入设备接受的值，而无需经过 Home Assistant。请将您的 Modbus TCP 设备保持在受信任的网络段中。`})}),`
`,(0,r.jsxs)(e.h3,{id:"通过串行连接modbus-rtu",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通过串行连接modbus-rtu",children:"#"}),"通过串行连接（Modbus RTU）"]}),`
`,(0,r.jsxs)(e.p,{children:["设备的 ",(0,r.jsx)(e.abbr,{title:"Recommended Standard 485",children:"RS-485"})," 线缆连接到 Home Assistant 可以访问的串行端口："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.a,{href:"https://www.home-assistant.io/connect/aux-2/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Connect AUX-2"}),"，其 USB 端口中插入受支持的 USB 转 RS-485 适配器。该适配器作为串行代理端口与 Home Assistant 共享。"]}),`
`,(0,r.jsxs)(e.li,{children:["另一个带有 RS-485 端口的",(0,r.jsx)(e.a,{href:"/home-assistant/connectivity/serial/index.html#serial-proxies",children:"串行代理"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["连接到您的 Home Assistant 系统的 ",(0,r.jsx)(e.a,{href:"/home-assistant/connectivity/serial/index.html#usb-to-serial-adapters",children:"USB 转 RS-485 适配器"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/connectivity/serial/index.html#serial-device-servers",children:"串行设备服务器"})," 也可以使用，但不推荐。有关连接串行端口的这些方式的详细信息，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/connectivity/serial/index.html",children:"串行"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"设置使用-modbus-的设备集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置使用-modbus-的设备集成",children:"#"}),"设置使用 Modbus 的设备集成"]}),`
`,(0,r.jsx)(e.p,{children:"前提条件："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"您拥有管理员权限。"}),`
`,(0,r.jsx)(e.li,{children:"您拥有一台带有 Modbus 接口的设备。"}),`
`,(0,r.jsxs)(e.li,{children:["Home Assistant 可以通过网络或串行连接访问设备的 Modbus 接口。有关连接方式，请参阅",(0,r.jsx)(e.a,{href:"#ways-to-connect-a-modbus-device",children:"连接 Modbus 设备的方式"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[`如有需要，请打开设备的 Modbus 接口。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["许多设备默认关闭 Modbus TCP。设备的文档或应用程序会说明如何打开 Modbus TCP。一些集成页面也描述了相关步骤，例如 ",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/fronius/index.html#modbus-tcp",children:"Fronius"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["为您的设备添加集成，例如 ",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/solaredge_modbus/index.html",children:"SolarEdge Modbus"})," 或 ",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/stiebel_eltron/index.html",children:"STIEBEL ELTRON"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"要添加集成，请按照集成文档中的步骤操作。"}),`
`,(0,r.jsxs)(e.li,{children:[`在设置过程中，输入 Home Assistant 如何访问设备：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["对于网络连接，输入主机和端口。使用集成文档中的端口。许多设备使用 ",(0,r.jsx)(e.code,{children:"502"}),"，但有些设备使用其他端口。"]}),`
`,(0,r.jsxs)(e.li,{children:["对于串行连接，选择",(0,r.jsx)(e.a,{href:"/home-assistant/connectivity/serial/index.html#serial-port",children:"串行端口"}),"，并输入",(0,r.jsx)(e.a,{href:"/home-assistant/connectivity/serial/index.html#baud-rate",children:"波特率"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"ESPHome 串行代理共享的端口会列在串行端口中。"}),`
`,(0,r.jsxs)(e.li,{children:["对于串行设备服务器，选择",(0,r.jsx)(e.strong,{children:"手动输入"}),"并输入其 URL。使用 ",(0,r.jsx)(e.code,{children:"socket://"})," URL 时，波特率不会被传递，因此需要在串行设备服务器本身上设置波特率。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["一些集成还会要求输入设备的单元 ID。单元 ID 用于标识 Modbus 连接上的设备。一些集成将其称为",(0,r.jsx)(e.strong,{children:"设备 ID"}),"，而设备手册通常使用较旧的术语从站 ID。大多数设备使用 ",(0,r.jsx)(e.code,{children:"1"}),"。除非多台设备共享同一连接，否则通常可以保留 ",(0,r.jsx)(e.code,{children:"1"}),"。在 YAML 中，它是 ",(0,r.jsx)(e.code,{children:"device_address"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"结果：您的设备实体将出现在 Home Assistant 中。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["可选：要检查连接，请前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_modbus/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_modbus.svg",alt:"Open Settings > Connectivity > Modbus in your Home Assistant instance."})}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["有关详细信息，请参阅",(0,r.jsx)(e.a,{href:"#viewing-your-modbus-connections",children:"查看您的 Modbus 连接"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"查看您的-modbus-连接",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#查看您的-modbus-连接",children:"#"}),"查看您的 Modbus 连接"]}),`
`,(0,r.jsxs)(e.p,{children:["您可以在 ",(0,r.jsx)(e.strong,{children:"Modbus"})," 配置面板中的一个位置查看与 Modbus 设备的连接。该面板列出了您在 YAML 中配置的 Modbus 集线器，以及通过 Modbus 集成连接的集成。例如，",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/solaredge_modbus/index.html",children:"SolarEdge Modbus"})," 和 ",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/stiebel_eltron/index.html",children:"STIEBEL ELTRON"})," 会被列出。管理自己 Modbus 连接的集成（例如 ",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/nibe_heatpump/index.html",children:"Nibe Heat Pump"})," 和 ",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/neopool/index.html",children:"NeoPool"}),"）不会出现在该面板中。"]}),`
`,(0,r.jsx)(e.p,{children:"前提条件："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"您拥有管理员权限。"}),`
`,(0,r.jsxs)(e.li,{children:["您已设置了通过 Modbus 集成连接的集成，或在 YAML 中配置了 Modbus 集线器。否则，",(0,r.jsx)(e.strong,{children:"Connectivity"})," 下不会显示 ",(0,r.jsx)(e.strong,{children:"Modbus"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_modbus/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_modbus.svg",alt:"Open Settings > Connectivity > Modbus in your Home Assistant instance."})}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"顶部的摘要显示有多少单元（Modbus 设备）位于多少个连接上。"}),`
`,(0,r.jsxs)(e.li,{children:["如果尚未打开任何连接，面板会显示 ",(0,r.jsx)(e.strong,{children:"No Modbus connections"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["要重新加载列表，请选择右上角的",(0,r.jsx)(e.strong,{children:"刷新"})," [mdi:refresh]。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"Connections"})," 下，您可以看到每个连接对应的一个条目。连接是设备或 Modbus 网关的网络地址，或者是串行端口，例如带有 RS-485 总线的端口。一个连接可以访问多个单元，即其背后的 Modbus 设备。面板中使用相同地址或端口的集成共享一个连接。"]}),`
`,(0,r.jsxs)(e.li,{children:["仍在 ",(0,r.jsx)(e.strong,{children:"Connections"}),` 下，对于每个连接条目，您可以看到：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["网络地址，或串行端口的",(0,r.jsx)(e.a,{href:"/home-assistant/connectivity/serial/index.html#device-path",children:"设备路径"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["连接类型：",(0,r.jsx)(e.strong,{children:"TCP"}),"、",(0,r.jsx)(e.strong,{children:"UDP"})," 或 ",(0,r.jsx)(e.strong,{children:"Serial"}),"。您在 YAML 中配置的集线器也会被标记为 ",(0,r.jsx)(e.strong,{children:"Configured in YAML"}),"。这样的集线器保持自己的连接，因此同一设备可能会被列出两次。"]}),`
`,(0,r.jsxs)(e.li,{children:[`连接当前是否处于打开状态：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["网络连接显示 ",(0,r.jsx)(e.strong,{children:"Connected"})," 或 ",(0,r.jsx)(e.strong,{children:"Not connected"}),"。串行端口显示 ",(0,r.jsx)(e.strong,{children:"Open"})," 或 ",(0,r.jsx)(e.strong,{children:"Closed"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Connected"})," 或 ",(0,r.jsx)(e.strong,{children:"Open"}),"：连接当前处于打开状态。对于串行端口，",(0,r.jsx)(e.strong,{children:"Open"})," 仅表示端口已打开，并不表示设备有响应。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Not connected"})," 或 ",(0,r.jsx)(e.strong,{children:"Closed"}),"：连接当前未打开。下次集成从设备读取数据时，连接会再次打开。设备也可能会关闭未使用的连接。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.li,{children:"使用该连接的集成，以及它们使用的单元 ID。选择一个集成可前往其设置。您在 YAML 中配置的集线器会显示其名称，且无法被选择。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["对于串行连接，要在 ",(0,r.jsx)(e.strong,{children:"Serial"})," 面板中查看该端口，请选择 ",(0,r.jsx)(e.strong,{children:"View this port under Serial"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"modbus-术语",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#modbus-术语",children:"#"}),"Modbus 术语"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"https://www.modbus.org/",rel:"noopener noreferrer",target:"_blank",children:"Modbus"})," 是一种用于工业设备的通信协议，例如供暖、通风和太阳能系统中的控制器。设备手册和集成页面使用以下术语。一些手册对同一事物使用较旧或不同的名称。这些名称已在每个术语下列出。"]}),`
`,(0,r.jsxs)(e.h3,{id:"连接方式",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#连接方式",children:"#"}),"连接方式"]}),`
`,(0,r.jsxs)(e.h4,{id:"modbus-tcp",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#modbus-tcp",children:"#"}),"Modbus ",(0,r.jsx)(e.abbr,{title:"Transmission Control Protocol",children:"TCP"})]}),`
`,(0,r.jsxs)(e.p,{children:["通过网络进行的 Modbus 通信。大多数带有网络接口的设备使用端口 ",(0,r.jsx)(e.code,{children:"502"}),"。"]}),`
`,(0,r.jsxs)(e.h4,{id:"modbus-rtu",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#modbus-rtu",children:"#"}),"Modbus ",(0,r.jsx)(e.abbr,{title:"Remote Terminal Unit",children:"RTU"})]}),`
`,(0,r.jsxs)(e.p,{children:["通过串行连接（通常是 ",(0,r.jsx)(e.abbr,{title:"Recommended Standard 485",children:"RS-485"})," 总线）进行的 Modbus 通信。数据以二进制形式发送。"]}),`
`,(0,r.jsxs)(e.h4,{id:"modbus-rtu-over-tcp",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#modbus-rtu-over-tcp",children:"#"}),"Modbus RTU over TCP"]}),`
`,(0,r.jsx)(e.p,{children:"通过网络原样发送的 Modbus RTU 数据。串行设备服务器或透明模式下的 Modbus 网关会使用它。一些手册将其称为 TCP-RTU。"}),`
`,(0,r.jsxs)(e.h4,{id:"rs-485",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#rs-485",children:"#"}),"RS-485"]}),`
`,(0,r.jsx)(e.p,{children:"大多数 Modbus RTU 设备使用的物理有线连接的电气标准。多台设备可以共享一条 RS-485 总线。"}),`
`,(0,r.jsxs)(e.h3,{id:"home-assistant-与您的设备之间的设备",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-与您的设备之间的设备",children:"#"}),"Home Assistant 与您的设备之间的设备"]}),`
`,(0,r.jsxs)(e.h4,{id:"modbus-网关",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#modbus-网关",children:"#"}),"Modbus 网关"]}),`
`,(0,r.jsx)(e.p,{children:"将串行总线（例如 RS-485）连接到您的网络的设备。一些手册将其称为桥接器或转换器。Modbus 网关以以下两种方式之一工作："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"它在 Modbus TCP 和 Modbus RTU 之间进行转换。此时 Home Assistant 使用 Modbus TCP 与网关通信。输入其主机和端口。"}),`
`,(0,r.jsxs)(e.li,{children:["它原样转发 Modbus RTU 数据，通常称为透明模式。此时 Home Assistant 通过 TCP 向其发送 Modbus RTU。作为串行端口，选择",(0,r.jsx)(e.strong,{children:"手动输入"}),"并输入其 ",(0,r.jsx)(e.code,{children:"socket://"}),` URL。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"这仅适用于提供串行连接的集成，例如 Flexit 和 SolarEdge Modbus。对于仅通过网络连接的集成（例如 Fronius、KACO Modbus 或 STIEBEL ELTRON），请将网关设置为转换模式。YAML 中的 Modbus 集线器则两种模式都支持。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"许多网关可以同时支持两种模式。请根据网关上设置的模式来配置连接。"}),`
`,(0,r.jsx)(e.p,{children:"带有自己网络接口的设备（例如提供 Modbus TCP 的逆变器）不是网关。Home Assistant 直接连接到它。"}),`
`,(0,r.jsxs)(e.h4,{id:"串行设备服务器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#串行设备服务器",children:"#"}),"串行设备服务器"]}),`
`,(0,r.jsxs)(e.p,{children:["一种设备或软件（例如 ",(0,r.jsx)(e.code,{children:"ser2net"})," 或 ",(0,r.jsx)(e.code,{children:"socat"}),"），它使串行端口可通过您的网络访问，并原样传递数据。对于 Modbus，它的工作方式类似于原样转发数据的网关，具有相同的限制：只有提供串行连接的集成才能使用它。有关详细信息，请参阅串行页面上的",(0,r.jsx)(e.a,{href:"/home-assistant/connectivity/serial/index.html#serial-device-server",children:"串行设备服务器"}),"。"]}),`
`,(0,r.jsxs)(e.h4,{id:"usb-转-rs-485-适配器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#usb-转-rs-485-适配器",children:"#"}),"USB 转 RS-485 适配器"]}),`
`,(0,r.jsxs)(e.p,{children:["将 RS-485 总线连接到 Home Assistant 系统 USB 端口的适配器。有关详细信息，请参阅串行页面上的 ",(0,r.jsx)(e.a,{href:"/home-assistant/connectivity/serial/index.html#usb-to-serial-adapter",children:"USB 转串行适配器"}),"。"]}),`
`,(0,r.jsxs)(e.h4,{id:"esphome-串行代理",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#esphome-串行代理",children:"#"}),"ESPHome 串行代理"]}),`
`,(0,r.jsxs)(e.p,{children:["带有 RS-485 端口的 ESPHome 设备。它使该总线可通过您的网络供 Home Assistant 使用。有关详细信息，请参阅串行页面上的",(0,r.jsx)(e.a,{href:"/home-assistant/connectivity/serial/index.html#serial-proxies",children:"串行代理"}),"。"]}),`
`,(0,r.jsxs)(e.h3,{id:"连接上的设备",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#连接上的设备",children:"#"}),"连接上的设备"]}),`
`,(0,r.jsxs)(e.h4,{id:"连接",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#连接",children:"#"}),"连接"]}),`
`,(0,r.jsxs)(e.p,{children:["设备或 Modbus 网关的网络地址，或串行端口。一个连接可以访问多个单元。在 ",(0,r.jsx)(e.strong,{children:"Modbus"})," 面板中，使用相同地址或端口的集成共享一个连接。"]}),`
`,(0,r.jsxs)(e.h4,{id:"单元",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#单元",children:"#"}),"单元"]}),`
`,(0,r.jsx)(e.p,{children:"连接背后的一个 Modbus 设备。"}),`
`,(0,r.jsxs)(e.h4,{id:"单元-id",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#单元-id",children:"#"}),"单元 ID"]}),`
`,(0,r.jsxs)(e.p,{children:["在连接上标识单元的编号。大多数设备使用 ",(0,r.jsx)(e.code,{children:"1"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["在串行总线上，以及在 Modbus 网关之后，",(0,r.jsx)(e.code,{children:"0"})," 是广播地址。写入 ",(0,r.jsx)(e.code,{children:"0"})," 会到达所有单元，但没有任何单元会回复，因此您无法使用 ",(0,r.jsx)(e.code,{children:"0"})," 进行读取。带有自己网络接口的设备可以以不同的方式使用 ",(0,r.jsx)(e.code,{children:"0"}),"。有关详细信息，请查看其手册。"]}),`
`,(0,r.jsxs)(e.p,{children:["设备手册通常使用较旧的术语从站 ID 或设备地址。一些集成将其称为",(0,r.jsx)(e.strong,{children:"设备 ID"}),"。"]})]})}function h(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(t,{...s})}):t(s)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fconnectivity%2Fmodbus.md"]={toc:[{id:"连接-modbus-设备的方式",text:"连接 Modbus 设备的方式",depth:2},{id:"通过网络modbus-tcp",text:"通过网络（Modbus TCP）",depth:3},{id:"通过串行连接modbus-rtu",text:"通过串行连接（Modbus RTU）",depth:3},{id:"设置使用-modbus-的设备集成",text:"设置使用 Modbus 的设备集成",depth:2},{id:"查看您的-modbus-连接",text:"查看您的 Modbus 连接",depth:2},{id:"modbus-术语",text:"Modbus 术语",depth:2},{id:"连接方式",text:"连接方式",depth:3},{id:"modbus-tcp",text:"Modbus TCP",depth:4},{id:"modbus-rtu",text:"Modbus RTU",depth:4},{id:"modbus-rtu-over-tcp",text:"Modbus RTU over TCP",depth:4},{id:"rs-485",text:"RS-485",depth:4},{id:"home-assistant-与您的设备之间的设备",text:"Home Assistant 与您的设备之间的设备",depth:3},{id:"modbus-网关",text:"Modbus 网关",depth:4},{id:"串行设备服务器",text:"串行设备服务器",depth:4},{id:"usb-转-rs-485-适配器",text:"USB 转 RS-485 适配器",depth:4},{id:"esphome-串行代理",text:"ESPHome 串行代理",depth:4},{id:"连接上的设备",text:"连接上的设备",depth:3},{id:"连接",text:"连接",depth:4},{id:"单元",text:"单元",depth:4},{id:"单元-id",text:"单元 ID",depth:4}],title:"Modbus",headingTitle:"Modbus",frontmatter:{title:"Modbus",connectivity:"modbus",description:"Modbus 是一种通过网络或串行连接交换数据和命令的协议。它常见于太阳能逆变器、热泵和通风设备中。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/integrations/modbus/"},{title:"Modbus 集成"},{docs:"/connectivity/serial/"},{title:"关于串行连接"}],search:!1},description:"Modbus 是一种通过网络或串行连接交换数据和命令的协议。它常见于太阳能逆变器、热泵和通风设备中。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},d.d(e,{},{default:h})}}]);