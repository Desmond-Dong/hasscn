"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["dkn"],{QDl(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),d=r.r("A");function h(e){let s={a:"a",abbr:"abbr",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"串行",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#串行",children:"#"}),"串行"]}),`
`,(0,i.jsx)(s.p,{children:"串行是一种有线连接，用于在两个设备之间一次一个比特地发送数据。它已经存在了几十年，许多设备仍然带有串行端口，你可以用它来控制设备或读取设备数据。例如 AV 接收机、投影仪、电视、带 P1 端口的智能电表和太阳能逆变器。Home Assistant 通过串行连接与这些设备通信。"}),`
`,(0,i.jsxs)(s.p,{children:["串行本身不需要单独设置。你需要把设备连接到 Home Assistant 能够访问的",(0,i.jsx)(s.a,{href:"#serial-port",children:"串行端口"}),"，然后添加适用于该设备的 集成。当集成询问使用哪个串行端口时，你选择该端口。"]}),`
`,(0,i.jsx)(s.p,{children:"本页说明连接串行设备的各种方式，以及如何设置和检查连接。"}),`
`,(0,i.jsxs)(s.h2,{id:"连接串行设备的方式",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#连接串行设备的方式",children:"#"}),"连接串行设备的方式"]}),`
`,(0,i.jsxs)(s.p,{children:["Home Assistant 可以通过三种方式访问设备的串行端口：串行代理、USB 转串行适配器，或串行设备服务器。无论选择哪种方式，端口类型都必须与设备的端口匹配：TTL、",(0,i.jsx)(s.abbr,{title:"Recommended Standard 232",children:"RS-232"})," 或 ",(0,i.jsx)(s.abbr,{title:"Recommended Standard 485",children:"RS-485"}),"。请查看设备的文档。"]}),`
`,(0,i.jsxs)(s.h3,{id:"串行代理",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#串行代理",children:"#"}),"串行代理"]}),`
`,(0,i.jsx)(s.p,{children:"串行代理是一个小型设备，放置在你的设备旁边。它通过网络与 Home Assistant 共享其串行端口。当你的设备不在运行 Home Assistant 的系统旁边时，这是推荐的方式。直连串行线缆的长度有限，而且会把你的设备绑定在系统所在的位置。使用串行代理时，剩余的距离由你的网络来覆盖。建议使用有线网络连接代理。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/connect/aux-2/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Connect AUX-2"})," 是一个带两个 ",(0,i.jsx)(s.abbr,{title:"Recommended Standard 232",children:"RS-232"})," 端口的串行代理。每个端口都作为独立的串行代理端口与 Home Assistant 共享。若要连接 ",(0,i.jsx)(s.abbr,{title:"Recommended Standard 485",children:"RS-485"})," 设备，例如 Modbus 设备，请将受支持的 USB 转 RS-485 适配器插入其 USB 端口。该适配器会作为另一个串行代理端口共享。"]}),`
`,(0,i.jsxs)(s.li,{children:["任何其他带有空闲且类型正确的串行端口的 ESPHome 设备都可以作为串行代理。对于某些设备，有现成的串行代理项目，可以直接从浏览器安装。要查看有哪些可用项目，请参阅 ",(0,i.jsx)(s.a,{href:"https://esphome.io/projects/?type=serial",rel:"noopener noreferrer",target:"_blank",children:"ESPHome 串行代理项目"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["ESPHome 设备不仅可以代理串行，还可以代理其他内容，例如蓝牙。有关概览，请参阅 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/esphome/index.html#about-esphome-remote-adapters-proxies",children:"ESPHome 远程适配器（代理）"}),"。"]}),`
`,(0,i.jsxs)(s.h3,{id:"usb-转串行适配器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#usb-转串行适配器",children:"#"}),"USB 转串行适配器"]}),`
`,(0,i.jsx)(s.p,{children:"USB 转串行适配器是一种插入运行 Home Assistant 的系统的适配器。当你的设备距离该系统足够近、可以用线缆连接时，请使用它。USB 转串行适配器按它们增加的串行端口类型出售，例如 USB 转 RS-232 或 USB 转 RS-485 适配器。请选择与设备端口匹配的适配器。"}),`
`,(0,i.jsxs)(s.h3,{id:"串行设备服务器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#串行设备服务器",children:"#"}),"串行设备服务器"]}),`
`,(0,i.jsxs)(s.p,{children:["串行设备服务器是一种已经在你网络上共享串行端口的设备或计算机。由于与串行设备服务器的连接未加密，因此不建议使用串行设备服务器。若要通过网络连接设备，请改用 ",(0,i.jsx)(s.a,{href:"#serial-proxies",children:"ESPHome 串行代理"}),"。Home Assistant 使用串行设备服务器上端口的方式也与串行代理略有不同。有关详细信息，请参阅",(0,i.jsx)(s.a,{href:"#serial-device-server",children:"串行设备服务器"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"在-home-assistant-中设置串行连接",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-home-assistant-中设置串行连接",children:"#"}),"在 Home Assistant 中设置串行连接"]}),`
`,(0,i.jsx)(s.p,{children:"要使用带串行端口的设备，请将其连接到 Home Assistant 能够访问的串行端口。然后添加适用于该设备的集成，并选择该端口。"}),`
`,(0,i.jsx)(s.p,{children:"前提条件："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"一台带串行端口的设备，例如 AV 接收机、投影仪，或带 P1 端口的智能电表。"}),`
`,(0,i.jsxs)(s.li,{children:["适用于该设备的 集成。请在文档的",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/index.html",children:"集成"}),"中搜索你的设备或其品牌。"]}),`
`,(0,i.jsxs)(s.li,{children:["一种让 Home Assistant 能够访问该设备串行端口的方式：",(0,i.jsx)(s.a,{href:"#serial-proxy",children:"串行代理"}),"、",(0,i.jsx)(s.a,{href:"#usb-to-serial-adapter",children:"USB 转串行适配器"}),"或",(0,i.jsx)(s.a,{href:"#serial-device-server",children:"串行设备服务器"}),"。如需选择方面的帮助，请参阅",(0,i.jsx)(s.a,{href:"#ways-to-connect-a-serial-device",children:"连接串行设备的方式"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["设备所期望的连接设置，例如",(0,i.jsx)(s.a,{href:"#baud-rate",children:"波特率"}),"。请查看设备的文档。"]}),`
`]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`将你的设备连接到 Home Assistant 能够访问的串行端口。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Serial proxy"}),"：将设备连接到 ESPHome 设备的其中一个串行端口。然后添加 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/esphome/index.html",children:"ESPHome"})," 集成。ESPHome 设备共享的串行端口将可供 Home Assistant 使用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"USB-to-serial adapter"}),"：将设备连接到适配器，然后将适配器插入运行 Home Assistant 的系统。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Serial device server"}),"：将设备连接到设备服务器的其中一个串行端口。在设备服务器上，将该端口共享到某个 TCP 端口，并设置设备所期望的",(0,i.jsx)(s.a,{href:"#baud-rate",children:"波特率"}),"和其他连接设置。该端口的 URL 由设备服务器的 IP 地址和该 TCP 端口组成，例如 ",(0,i.jsx)(s.code,{children:"socket://192.168.1.10:4001"}),"。你在第 3 步需要这个 URL。在此之前，该端口不会列在 ",(0,i.jsx)(s.strong,{children:"Serial"})," 面板中，因此你可以跳过第 2 步。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["可选：检查 Home Assistant 是否能看到该端口。前往 ",(0,i.jsx)(s.strong,{children:"Settings"})," > ",(0,i.jsx)(s.strong,{children:"Connectivity"})," > ",(0,i.jsx)(s.strong,{children:"Serial"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"只要适配器或串行代理可用，端口就会被列出，无论你的设备是否已连接到它。"}),`
`,(0,i.jsx)(s.li,{children:"串行代理共享的端口仅在 ESPHome 设备在线时才会列出。"}),`
`,(0,i.jsxs)(s.li,{children:["如果端口未列出，请选择右上角的 ",(0,i.jsx)(s.strong,{children:"Refresh"})," [mdi:refresh]。"]}),`
`,(0,i.jsxs)(s.li,{children:["有关更多详细信息，请参阅",(0,i.jsx)(s.a,{href:"#viewing-your-serial-ports",children:"查看串行端口"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["为你的设备添加 集成，例如 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/denon_rs232/index.html",children:"Denon RS-232"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"要添加集成，请按照集成文档中的步骤操作。"}),`
`,(0,i.jsxs)(s.li,{children:["当系统询问使用哪个串行端口时，请选择你的设备所连接的端口。本地端口和串行代理端口会一起列出，并按类型分组。适合你正在设置的集成的端口会优先列出，位于 ",(0,i.jsx)(s.strong,{children:"Recommended for"})," 该集成之下。当你选择端口时，Home Assistant 会为其存储可用的最稳定标识符。"]}),`
`,(0,i.jsxs)(s.li,{children:["由串行代理共享的端口会列在 ",(0,i.jsx)(s.strong,{children:"Serial proxies"})," 下，并附带共享该端口的 ESPHome 设备的名称。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果你自己输入本地设备路径，请使用 ",(0,i.jsx)(s.code,{children:"/dev/serial/by-id/..."})," 链接，而不是 ",(0,i.jsx)(s.code,{children:"/dev/ttyUSB0"})," 或 ",(0,i.jsx)(s.code,{children:"/dev/ttyACM0"})," 之类的路径，因为这些路径可能会发生变化。要查找该链接，请在 ",(0,i.jsx)(s.strong,{children:"Serial"})," 面板中为该端口选择 ",(0,i.jsx)(s.strong,{children:"Port information"}),"，然后复制 ",(0,i.jsx)(s.strong,{children:"Device"})," 字段。"]}),`
`,(0,i.jsxs)(s.li,{children:["该列表显示 Home Assistant 在你的系统和串行代理上找到的端口。串行设备服务器上的端口不会被自动找到。要使用这样的端口，请选择 ",(0,i.jsx)(s.strong,{children:"Enter manually"})," 并输入其 URL，例如 ",(0,i.jsx)(s.code,{children:"socket://192.168.1.10:4001"}),"。有关更多详细信息，请参阅",(0,i.jsx)(s.a,{href:"#device-path",children:"设备路径"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"查看串行端口",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#查看串行端口",children:"#"}),"查看串行端口"]}),`
`,(0,i.jsxs)(s.p,{children:["你可以在一个地方看到 Home Assistant 检测到的串行端口，即 ",(0,i.jsx)(s.strong,{children:"Serial"})," 面板。你也可以在这里查找端口的设备路径，例如在设置过程中集成要求提供该路径时。"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["前往 ",(0,i.jsx)(s.strong,{children:"Settings"})," > ",(0,i.jsx)(s.strong,{children:"Connectivity"})," > ",(0,i.jsx)(s.strong,{children:"Serial"}),"。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"在顶部，状态摘要会显示你有多少已连接的端口正在使用，以及是否有端口断开连接。"}),`
`,(0,i.jsxs)(s.li,{children:[`端口分为三个列表：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Connected"}),"：至少由一个集成或 应用 使用的端口。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Available"}),"：已连接但未被任何集成或 应用 使用的端口。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Disconnected"}),"：由集成或 应用 使用，但当前未连接的端口。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["如果 Home Assistant 未找到任何串行端口，该面板会显示 ",(0,i.jsx)(s.strong,{children:"No serial ports found"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["要再次查找端口（例如在插入 USB 转串行适配器之后），请选择右上角的 ",(0,i.jsx)(s.strong,{children:"Refresh"})," [mdi:refresh]。"]}),`
`]}),`
`,(0,i.jsx)(d.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(s.p,{children:[`
仅由 Modbus 使用的串行端口不会被记录为有使用者。如果 Home Assistant 检测到这样的本地端口，它会出现在 `,(0,i.jsx)(s.strong,{children:"Available"})," 部分，而不是 ",(0,i.jsx)(s.strong,{children:"Connected"})," 部分。Home Assistant 无法发现的网络端口（例如 ",(0,i.jsx)(s.code,{children:"socket://"})," 端口）如果仅由 Modbus 使用，则完全不会出现在该面板中。"]})}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"在每个端口下方，你会看到它的用途："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["每个使用该端口的 应用 和每个在 UI 中设置的集成都会列在其下方。选择其中之一可转到其设置。当前未运行的集成或应用会标记为 ",(0,i.jsx)(s.strong,{children:"not running"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Discovered by"}),"：指明识别出该端口上的设备并准备进行设置的集成。选择此行可开始设置。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Used by Modbus"}),"：当 Modbus 连接使用此端口时显示。选择此行可打开 ",(0,i.jsx)(s.strong,{children:"Modbus"})," 页面，你可以在其中查看该连接及其上的单元。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Can be used with"}),"：列出支持该端口上设备的集成。仅在端口尚未被使用时显示。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["要查看端口的更多详细信息，请选择其旁边的 ",(0,i.jsx)(s.strong,{children:"Port information"})," [mdi:information-outline]。",(0,i.jsx)(s.strong,{children:"Port information"})," 对话框会显示设备路径，以及设备的描述、制造商和序列号等详细信息。此选项适用于当前已连接的端口。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["要将端口用于需要设备路径的集成，例如 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/zha/index.html",children:"Zigbee Home Automation"}),"，请复制 ",(0,i.jsx)(s.strong,{children:"Device"})," 字段的值。例如 ",(0,i.jsx)(s.code,{children:"/dev/ttyAMA0"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"serial-面板中的端口类型",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#serial-面板中的端口类型",children:"#"}),"Serial 面板中的端口类型"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Serial"})," 面板按类型对端口进行分组："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"USB"}),"：连接到 USB 端口的设备，例如 USB 转串行适配器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Built-in"}),"：属于你的系统硬件的串行端口。例如，",(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/yellow/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Yellow"})," 上的 Zigbee 无线电模块。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Serial proxies"}),"：由 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/esphome/index.html",children:"ESPHome"})," 设备通过你的网络共享的串行端口。这些端口与连接到你的系统的端口一起列出，因此你可以用同样的方式使用它们。有关更多信息，请参阅",(0,i.jsx)(s.a,{href:"#serial-proxy",children:"串行代理"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Integration-provided"}),"：使用 URL 而不是设备路径来寻址的串行端口，例如你用 ",(0,i.jsx)(s.code,{children:"ser2net"})," 或 ",(0,i.jsx)(s.code,{children:"socat"})," 暴露的远程系统上的端口。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Other"}),"：Home Assistant 无法进一步识别的串行端口。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"串行术语",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#串行术语",children:"#"}),"串行术语"]}),`
`,(0,i.jsx)(s.p,{children:"本节说明 Home Assistant 文档在描述串行连接时使用的关键术语。"}),`
`,(0,i.jsxs)(s.h3,{id:"串行端口",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#串行端口",children:"#"}),"串行端口"]}),`
`,(0,i.jsxs)(s.p,{children:["一种按顺序一次一个比特发送数据的接口。串行端口可以内置于你的系统中，通过 ",(0,i.jsx)(s.a,{href:"#usb-to-serial-adapter",children:"USB 转串行适配器"}),"添加，或由",(0,i.jsx)(s.a,{href:"#serial-proxy",children:"串行代理"}),"或",(0,i.jsx)(s.a,{href:"#serial-device-server",children:"串行设备服务器"}),"通过网络共享。"]}),`
`,(0,i.jsx)(s.p,{children:"“串行”是一个宽泛的标签，可能指 RS-232、RS-422、RS-485 或 TTL 串行。"}),`
`,(0,i.jsxs)(s.h3,{id:"设备路径",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备路径",children:"#"}),"设备路径"]}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant 用来寻址串行端口的标识符。当集成询问使用哪个串行端口时，你选择或输入它。"}),`
`,(0,i.jsxs)(s.p,{children:["对于通过 USB 暴露的串行端口，在可用时请使用 ",(0,i.jsx)(s.code,{children:"/dev/serial/by-id/..."})," 路径。当你将适配器移到另一个 USB 端口，或将你的 Home Assistant 安装迁移到另一系统时，此路径保持不变。请避免使用 ",(0,i.jsx)(s.code,{children:"/dev/ttyUSB0"})," 和 ",(0,i.jsx)(s.code,{children:"/dev/ttyACM0"})," 之类的路径，因为它们是在检测到适配器时分配的，可能会发生变化。如果没有 ",(0,i.jsx)(s.code,{children:"by-id"})," 链接（例如对于内置端口），请使用 ",(0,i.jsx)(s.code,{children:"/dev/ttyS0"})," 之类的路径。"]}),`
`,(0,i.jsxs)(s.p,{children:["通过网络连接的串行端口则使用 URL 来标识，例如你用 ",(0,i.jsx)(s.code,{children:"ser2net"})," 暴露的端口为 ",(0,i.jsx)(s.code,{children:"socket://192.168.1.10:4001"}),"。由串行代理共享的端口，其 URL 以 ",(0,i.jsx)(s.code,{children:"esphome-hass://"})," 开头。"]}),`
`,(0,i.jsxs)(s.h3,{id:"串行代理-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#串行代理-1",children:"#"}),"串行代理"]}),`
`,(0,i.jsxs)(s.p,{children:["一种远程适配器，通过你的网络与 Home Assistant 共享串行端口。串行代理是一种 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/esphome/index.html",children:"ESPHome"})," 设备，它使用 ",(0,i.jsx)(s.a,{href:"https://esphome.io/components/serial_proxy/",rel:"noopener noreferrer",target:"_blank",children:"serial proxy"})," 组件来共享其一个或多个串行端口，使 Home Assistant 可以像使用连接到你的系统的端口一样使用它们。当 集成 要求你选择串行端口时，这些共享端口会列在你自己的系统端口旁边。"]}),`
`,(0,i.jsxs)(s.p,{children:["要选择串行代理，请参阅",(0,i.jsx)(s.a,{href:"#serial-proxies",children:"串行代理"}),"。"]}),`
`,(0,i.jsxs)(s.h3,{id:"usb-转串行适配器-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#usb-转串行适配器-1",children:"#"}),"USB 转串行适配器"]}),`
`,(0,i.jsxs)(s.p,{children:["一种通过 USB 为你的系统增加串行端口的设备。要选择一个，请参阅 ",(0,i.jsx)(s.a,{href:"#usb-to-serial-adapters",children:"USB 转串行适配器"}),"。"]}),`
`,(0,i.jsxs)(s.h3,{id:"串行设备服务器-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#串行设备服务器-1",children:"#"}),"串行设备服务器"]}),`
`,(0,i.jsxs)(s.p,{children:["另一种将串行端口放到网络上的方式，不使用串行代理。它可以是带一个或多个串行端口的硬件，也可以是你网络上另一台使用 ",(0,i.jsx)(s.a,{href:"https://ser2net.sourceforge.net/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.code,{children:"ser2net"})})," 或 ",(0,i.jsx)(s.a,{href:"http://www.dest-unreach.org/socat/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.code,{children:"socat"})})," 共享端口的计算机。"]}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant 使用此类端口的方式与串行代理不同："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Home Assistant 不会自行找到该端口。只有在你在 UI 中添加的集成使用该端口后，它才会列在 ",(0,i.jsx)(s.strong,{children:"Serial"})," 面板中。此时它会列在 ",(0,i.jsx)(s.strong,{children:"Connected"})," 下，即使设备服务器离线也是如此，因为 Home Assistant 无法检查它。仅由 Modbus 使用的端口不会被列出。"]}),`
`,(0,i.jsxs)(s.li,{children:["使用 ",(0,i.jsx)(s.code,{children:"socket://"})," URL 时，Home Assistant 只发送和接收数据。集成的",(0,i.jsx)(s.a,{href:"#baud-rate",children:"波特率"}),"和其他连接设置不会被传递，因此请在设备服务器本身上设置它们。如果你的设备服务器支持 ",(0,i.jsx)(s.abbr,{title:"Request for Comments",children:"RFC"})," 2217，你可以改用 ",(0,i.jsx)(s.code,{children:"rfc2217://"})," URL。此时 Home Assistant 会将这些设置传递给设备服务器。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["Home Assistant 与设备服务器之间的连接未加密。你网络上的任何人都可以截获通过该连接发送的数据。因此，不建议使用串行设备服务器。若要通过网络连接设备，请改用",(0,i.jsx)(s.a,{href:"#serial-proxies",children:"串行代理"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["如果你仍然想使用串行设备服务器，请在集成设置期间选择 ",(0,i.jsx)(s.strong,{children:"Enter manually"})," 并输入其端口的 URL，例如 ",(0,i.jsx)(s.code,{children:"socket://192.168.1.10:4001"}),"。有关更多详细信息，请参阅",(0,i.jsx)(s.a,{href:"#device-path",children:"设备路径"}),"。"]}),`
`,(0,i.jsxs)(s.h3,{id:"通过串行连接的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通过串行连接的设备",children:"#"}),"通过串行连接的设备"]}),`
`,(0,i.jsxs)(s.p,{children:["你想与 Home Assistant 一起使用的设备，例如 AV 接收机、投影仪，或带 P1 端口的智能电表。它通过串行连接而不是你的网络进行通信，因此 Home Assistant 通过",(0,i.jsx)(s.a,{href:"#serial-port",children:"串行端口"}),"访问它。"]}),`
`,(0,i.jsxs)(s.h3,{id:"波特率",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#波特率",children:"#"}),"波特率"]}),`
`,(0,i.jsx)(s.p,{children:"串行连接的速度，以比特每秒为单位。Home Assistant 和所连接的设备必须使用相同的波特率，否则到达的数据将无法读取。常见值为 9600 和 115200。请查看设备的文档以了解其所使用的值。"}),`
`,(0,i.jsxs)(s.h3,{id:"rs-232",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#rs-232",children:"#"}),"RS-232"]}),`
`,(0,i.jsxs)(s.p,{children:["一种串行连接标准，常见于接收机、投影仪和电视等设备。要使用带 ",(0,i.jsx)(s.abbr,{title:"Recommended Standard 232",children:"RS-232"})," 端口的设备，通常通过 USB 转串行适配器或串行代理来连接它。"]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排查",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排查",children:"#"}),"故障排查"]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"端口列表中缺少串口"}),`
`,(0,i.jsxs)(s.h3,{id:"症状你的设备端口未列出",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状你的设备端口未列出",children:"#"}),"症状：你的设备端口未列出"]}),`
`,(0,i.jsxs)(s.p,{children:["你寻找设备所连接的端口，但它没有列出。这可能发生在 ",(0,i.jsx)(s.strong,{children:"Settings"})," > ",(0,i.jsx)(s.strong,{children:"Connectivity"})," > ",(0,i.jsx)(s.strong,{children:"Serial"})," 下的 ",(0,i.jsx)(s.strong,{children:"Serial"})," 面板中，或在你设置集成时的端口列表中。"]}),`
`,(0,i.jsxs)(s.h4,{id:"说明",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明",children:"#"}),"说明"]}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant 仅在能够找到端口时才会列出该端口。没有 集成 使用的端口在不可用期间不会被列出。Home Assistant 找到端口的方式取决于它的连接方式："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"#usb-to-serial-adapter",children:"USB 转串行适配器"}),"上的端口在插入适配器时被找到。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"#serial-proxy",children:"串行代理"}),"共享的端口仅在 ESPHome 设备在线时被找到。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"#serial-device-server",children:"串行设备服务器"}),"上的端口永远不会被自动找到。当你设置集成时，它永远不会出现在端口列表中。在 ",(0,i.jsx)(s.strong,{children:"Serial"})," 面板中，只有在你在 UI 中添加的集成使用它之后，它才会被列出。如果这样的端口仅由 Modbus 使用，则根本不会列出。这与本地端口不同，在这种情况下本地端口会列在 ",(0,i.jsx)(s.strong,{children:"Available"})," 下。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["要再次查找端口，请选择 ",(0,i.jsx)(s.strong,{children:"Serial"})," 面板右上角的 ",(0,i.jsx)(s.strong,{children:"Refresh"})," [mdi:refresh]。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果你使用 USB 转串行适配器，请确保它已插入。然后再次选择 ",(0,i.jsx)(s.strong,{children:"Refresh"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"如果你使用串行代理，请确保 ESPHome 设备已通电并连接到你的网络。"}),`
`,(0,i.jsxs)(s.li,{children:["如果你使用串行设备服务器，则不需要该端口被列出。请在集成设置期间选择 ",(0,i.jsx)(s.strong,{children:"Enter manually"})," 并输入该端口的 URL，例如 ",(0,i.jsx)(s.code,{children:"socket://192.168.1.10:4001"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"使用串口设备服务器的集成无法完成设置"}),`
`,(0,i.jsxs)(s.h3,{id:"症状集成设置失败但端口列在-connected-下",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状集成设置失败但端口列在-connected-下",children:"#"}),"症状：集成设置失败，但端口列在 Connected 下"]}),`
`,(0,i.jsxs)(s.p,{children:["某个集成使用",(0,i.jsx)(s.a,{href:"#serial-device-server",children:"串行设备服务器"}),"上的端口。你看到的内容取决于该集成。例如："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 下，集成显示 ",(0,i.jsx)(s.strong,{children:"Failed setup, will retry"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"该集成的实体不可用。"}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["同时，",(0,i.jsx)(s.strong,{children:"Serial"})," 面板将该端口列在 ",(0,i.jsx)(s.strong,{children:"Connected"})," 下。"]}),`
`,(0,i.jsxs)(s.h4,{id:"说明-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-1",children:"#"}),"说明"]}),`
`,(0,i.jsxs)(s.p,{children:["Home Assistant 无法检查串行设备服务器是否可达。只要某个集成使用该端口，Home Assistant 就会将其列在 ",(0,i.jsx)(s.strong,{children:"Connected"})," 下，即使设备服务器离线也是如此。当设备服务器离线或无法访问时，集成无法连接到你的设备。"]}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"确保设备服务器已通电并连接到你的网络。"}),`
`,(0,i.jsx)(s.li,{children:"确保集成使用的 URL 与设备服务器的 IP 地址和 TCP 端口匹配。"}),`
`,(0,i.jsx)(s.li,{children:"确保你的设备已连接到设备服务器在该 TCP 端口上共享的串行端口。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"设备无法通过串口设备服务器响应"}),`
`,(0,i.jsxs)(s.h3,{id:"症状设备无响应或其数据无法读取",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设备无响应或其数据无法读取",children:"#"}),"症状：设备无响应，或其数据无法读取"]}),`
`,(0,i.jsx)(s.p,{children:"串行设备服务器可达，但你的设备似乎没有响应。你看到的内容取决于该集成。例如："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["设置集成失败并出现错误，例如 ",(0,i.jsx)(s.strong,{children:"Failed to connect"}),"，或提示你的设备未响应。"]}),`
`,(0,i.jsx)(s.li,{children:"该集成的实体始终不可用，或显示无法读取的值。"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"说明-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-2",children:"#"}),"说明"]}),`
`,(0,i.jsxs)(s.p,{children:["使用 ",(0,i.jsx)(s.code,{children:"socket://"})," URL 时，Home Assistant 只发送和接收数据。你在集成中设置的",(0,i.jsx)(s.a,{href:"#baud-rate",children:"波特率"}),"和其他连接设置不会传递给设备服务器。如果设备服务器使用的设置与你的设备不同，数据就无法正确传输。"]}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"查看设备的文档，了解它期望的连接设置，例如波特率。"}),`
`,(0,i.jsx)(s.li,{children:"在设备服务器上，将该端口设置为相同的设置。"}),`
`,(0,i.jsxs)(s.li,{children:["如果你的设备服务器支持 ",(0,i.jsx)(s.abbr,{title:"Request for Comments",children:"RFC"})," 2217，你可以改用 ",(0,i.jsx)(s.code,{children:"rfc2217://"})," URL，例如 ",(0,i.jsx)(s.code,{children:"rfc2217://192.168.1.10:4001"}),"。此时 Home Assistant 会将集成的连接设置传递给设备服务器。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"集成在重启或移动适配器后停止工作"}),`
`,(0,i.jsxs)(s.h3,{id:"症状集成在重启后或移动适配器后设置失败",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状集成在重启后或移动适配器后设置失败",children:"#"}),"症状：集成在重启后或移动适配器后设置失败"]}),`
`,(0,i.jsx)(s.p,{children:"某个集成之前工作正常，但在你重启系统或将 USB 转串行适配器插入另一个 USB 端口后，它停止工作。你看到的内容取决于该集成。例如："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 下，集成显示 ",(0,i.jsx)(s.strong,{children:"Failed setup, will retry"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"该集成的实体不可用。"}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["同时，",(0,i.jsx)(s.strong,{children:"Serial"})," 面板将该集成使用的端口列在 ",(0,i.jsx)(s.strong,{children:"Disconnected"})," 下。"]}),`
`,(0,i.jsxs)(s.h4,{id:"说明-3",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-3",children:"#"}),"说明"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"/dev/ttyUSB0"})," 或 ",(0,i.jsx)(s.code,{children:"/dev/ttyACM0"})," 之类的路径是在检测到适配器时分配的，因此可能会发生变化。重启之后，或当你以不同顺序连接适配器时，你的适配器可能会获得另一个路径，集成便无法再通过旧路径找到它。适配器的 ",(0,i.jsx)(s.code,{children:"/dev/serial/by-id/..."})," 链接保持不变。有关更多详细信息，请参阅",(0,i.jsx)(s.a,{href:"#device-path",children:"设备路径"}),"。"]}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法-3",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-3",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.strong,{children:"Settings"})," > ",(0,i.jsx)(s.strong,{children:"Connectivity"})," > ",(0,i.jsx)(s.strong,{children:"Serial"}),"，在 ",(0,i.jsx)(s.strong,{children:"Available"})," 下找到你的适配器端口。"]}),`
`,(0,i.jsxs)(s.li,{children:[`将集成的串行端口更改为该端口。更改方式取决于该集成。请参阅该集成的文档。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["从列表中选择端口，而不是输入 ",(0,i.jsx)(s.code,{children:"/dev/ttyUSB0"})," 之类的路径。此时 Home Assistant 会为该端口存储可用的最稳定标识符。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果你自己输入路径，请使用 ",(0,i.jsx)(s.code,{children:"/dev/serial/by-id/..."})," 链接。要查找它，请在 ",(0,i.jsx)(s.strong,{children:"Serial"})," 面板中为该端口选择 ",(0,i.jsx)(s.strong,{children:"Port information"})," [mdi:information-outline]，然后复制 ",(0,i.jsx)(s.strong,{children:"Device"})," 字段。"]}),`
`]}),`
`]}),`
`]}),`
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(h,{...e})}):h(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fconnectivity%2Fserial.md"]={toc:[{id:"连接串行设备的方式",text:"连接串行设备的方式",depth:2},{id:"串行代理",text:"串行代理",depth:3},{id:"usb-转串行适配器",text:"USB 转串行适配器",depth:3},{id:"串行设备服务器",text:"串行设备服务器",depth:3},{id:"在-home-assistant-中设置串行连接",text:"在 Home Assistant 中设置串行连接",depth:2},{id:"查看串行端口",text:"查看串行端口",depth:2},{id:"serial-面板中的端口类型",text:"Serial 面板中的端口类型",depth:3},{id:"串行术语",text:"串行术语",depth:2},{id:"串行端口",text:"串行端口",depth:3},{id:"设备路径",text:"设备路径",depth:3},{id:"串行代理-1",text:"串行代理",depth:3},{id:"usb-转串行适配器-1",text:"USB 转串行适配器",depth:3},{id:"串行设备服务器-1",text:"串行设备服务器",depth:3},{id:"通过串行连接的设备",text:"通过串行连接的设备",depth:3},{id:"波特率",text:"波特率",depth:3},{id:"rs-232",text:"RS-232",depth:3},{id:"故障排查",text:"故障排查",depth:2},{id:"症状你的设备端口未列出",text:"症状：你的设备端口未列出",depth:3},{id:"说明",text:"说明",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"症状集成设置失败但端口列在-connected-下",text:"症状：集成设置失败，但端口列在 Connected 下",depth:3},{id:"说明-1",text:"说明",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"症状设备无响应或其数据无法读取",text:"症状：设备无响应，或其数据无法读取",depth:3},{id:"说明-2",text:"说明",depth:4},{id:"解决方法-2",text:"解决方法",depth:4},{id:"症状集成在重启后或移动适配器后设置失败",text:"症状：集成在重启后或移动适配器后设置失败",depth:3},{id:"说明-3",text:"说明",depth:4},{id:"解决方法-3",text:"解决方法",depth:4}],title:"串行",headingTitle:"串行",frontmatter:{title:"串行",connectivity:"serial",description:"串行是一种有线连接，一次发送一个比特的数据。AV 接收机、投影仪和智能电表等设备使用串行连接。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/integrations/esphome/#about-esphome-remote-adapters-proxies"},{title:"ESPHome 远程适配器（代理）"},{url:"https://esphome.io/projects/?type=serial"},{title:"ESPHome 串行代理项目"},{url:"https://esphome.io/components/serial_proxy/"},{title:"ESPHome 串行代理组件"}],search:!1},description:"串行是一种有线连接，一次发送一个比特的数据。AV 接收机、投影仪和智能电表等设备使用串行连接。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);