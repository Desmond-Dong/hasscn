"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ylx"],{HxI(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l"),l=i.r("A");function d(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"neopool",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#neopool",children:"#"}),"NeoPool"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"NeoPool"})," 集成 集成将基于 ",(0,r.jsx)(s.strong,{children:"NeoPool 控制系统"}),"（最初由 ",(0,r.jsx)(s.strong,{children:"Sugar Valley"})," 开发，2016 年被 ",(0,r.jsx)(s.strong,{children:"Hayward"})," 收购）构建的泳池控制器接入 Home Assistant。它完全通过 Modbus 在本地通信，可以通过您的网络（Modbus TCP）或直接串口连接（Modbus RTU），实时监控水质、过滤和水解，无需任何云服务依赖。"]}),`
`,(0,r.jsxs)(s.p,{children:["同一套控制系统在全球以许多品牌名称销售，包括 ",(0,r.jsx)(s.strong,{children:"Hidrolife"}),"、",(0,r.jsx)(s.strong,{children:"Aquascenic"}),"、",(0,r.jsx)(s.strong,{children:"Oxilife"}),"、",(0,r.jsx)(s.strong,{children:"Bionet"}),"、",(0,r.jsx)(s.strong,{children:"Hidroniser"}),"、",(0,r.jsx)(s.strong,{children:"UVScenic"}),"、",(0,r.jsx)(s.strong,{children:"Station"})," 和 ",(0,r.jsx)(s.strong,{children:"Aquarite"}),"，由 ",(0,r.jsx)(s.strong,{children:"Hayward"}),"、",(0,r.jsx)(s.strong,{children:"Brilix"}),"（Albixon）、",(0,r.jsx)(s.strong,{children:"Bayrol"}),"、",(0,r.jsx)(s.strong,{children:"Certikin"}),"、",(0,r.jsx)(s.strong,{children:"Poolstar"}),"、",(0,r.jsx)(s.strong,{children:"GrupAquadirect"}),"、",(0,r.jsx)(s.strong,{children:"Pentair"}),"、",(0,r.jsx)(s.strong,{children:"ProducPool"}),"、",(0,r.jsx)(s.strong,{children:"Pool Technologie"}),"、",(0,r.jsx)(s.strong,{children:"Kripsol"})," 等公司分销。"]}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsxs)(s.p,{children:[`
`,(0,r.jsx)(s.em,{children:"VistaPool"})," 是 Hayward 用于云端泳池管理的移动/网页应用名称。",(0,r.jsx)(s.strong,{children:"NeoPool"})," 集成完全通过 Modbus 在本地工作，不需要也不使用 VistaPool 应用或任何云服务。如果您更希望使用云 API，请参阅 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/vistapool/index.html",children:"Vistapool 集成"}),"。"]})}),`
`,(0,r.jsxs)(s.h2,{id:"使用场景",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,r.jsx)(s.p,{children:"NeoPool 集成将您的泳池控制器接入 Home Assistant，提供全面的数据和控制能力。出现哪些实体取决于控制器报告了哪些模块和选项；不可用的实体会自动隐藏。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"监控水质"}),"：跟踪 pH、氧化还原电位（Redox/ORP）、游离氯、电导率和水温。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"监控水解/电解"}),"：读取当前产氯强度、电解槽电压、极性状态和电解槽磨损计数器。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"监控离子化"}),"：读取当前离子化水平和极性。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"监控过滤"}),"：读取当前模式、变频百分比和智能（Intelligent）模式的调度数据。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"跟踪反冲洗周期"}),"：当 Besgo 自动过滤阀正在运行周期时，读取剩余时间。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"呈现泳池控制器的问题"}),"：将报警状态作为传感器读数公开，并在控制器的 GPIO 配置寄存器损坏时提出修复问题。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"控制泳池灯"}),"：当继电器定时器处于手动模式时，打开和关闭泳池灯继电器。需通过集成选项启用。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"控制过滤和继电器"}),"：手动运行过滤泵、启动和停止反冲洗、驱动辅助继电器，以及切换控制器的配置标志。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"支持的设备",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,r.jsx)(s.p,{children:"该集成支持任何基于 NeoPool / Sugar Valley 平台构建、并公开标准 Modbus 寄存器集的泳池控制器，包括："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Hayward"}),"：Aquarite（带 NeoPool 选项）、Hidroniser、UVScenic、Station"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Sugar Valley"}),"：Hidrolife、Aquascenic、Oxilife、Bionet"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Brilix"}),"（Albixon）、",(0,r.jsx)(s.strong,{children:"Bayrol"}),"、",(0,r.jsx)(s.strong,{children:"Certikin"}),"、",(0,r.jsx)(s.strong,{children:"Poolstar"}),"、",(0,r.jsx)(s.strong,{children:"GrupAquadirect"}),"、",(0,r.jsx)(s.strong,{children:"Pentair"}),"、",(0,r.jsx)(s.strong,{children:"ProducPool"}),"、",(0,r.jsx)(s.strong,{children:"Pool Technologie"}),"、",(0,r.jsx)(s.strong,{children:"Kripsol"}),"，以及同一控制系统的其他区域性贴牌产品"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["此处实现的 Modbus 协议遵循 Sugar Valley 官方的 ",(0,r.jsx)(s.em,{children:"NeoPool Control System MODBUS Register description"})," 文档。"]}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(s.p,{children:["您的 NeoPool 控制器可以通过网络经由 Modbus TCP 网关访问，或通过直接串口（RS-485）连接访问。无论哪种方式，RS-485 接线都连接到控制器的 ",(0,r.jsx)(s.code,{children:"WIFI"})," 或 ",(0,r.jsx)(s.code,{children:"EXTERNAL"})," 端口（除非内部 LCD 已断开，",(0,r.jsx)(s.strong,{children:"不要"}),"使用 ",(0,r.jsx)(s.code,{children:"DISPLAY"}),"）。引脚排列（从上到下）为："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:".  ___"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"1 |*  |– +12V (from internal power supply)"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"2 |*  |– NC (not connected)"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"3 |*  |– Modbus A+"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"4 |*  |– Modbus B-"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"5 |*__|– GND"})})]})})}),`
`,(0,r.jsx)(s.p,{children:"该连接器是标准的 2.54 mm 5 针 PCB 母排。NeoPool 总线运行在 19200 波特率、1 个停止位、无校验、Modbus RTU。"}),`
`,(0,r.jsxs)(s.p,{children:["对于",(0,r.jsx)(s.strong,{children:"网络"}),"连接，请确保："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"您的 NeoPool 控制器已连接到家庭网络上的 Modbus TCP 网关（任何 RS-485 转 TCP 转换器，例如 USR-DR164）。"}),`
`,(0,r.jsx)(s.li,{children:"网关已配置为 19200 波特率、1 个停止位、无校验、Modbus RTU。"}),`
`,(0,r.jsx)(s.li,{children:"您知道网关的主机名或 IP 地址以及 TCP 端口。"}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["对于",(0,r.jsx)(s.strong,{children:"串口"}),"连接，请确保："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["控制器的 RS-485 总线已连接到 Home Assistant 主机上的 USB 转 RS485 适配器。或者，带有 RS-485 接口的 ESPHome 串口代理可以通过网络与 Home Assistant 共享该端口。详情请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/connectivity/serial/index.html#serial-proxies",children:"串口代理"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["您知道总线连接到了哪个串口。请使用稳定的 ",(0,r.jsx)(s.code,{children:"/dev/serial/by-id/..."})," 路径，而不是 ",(0,r.jsx)(s.code,{children:"/dev/ttyUSB0"}),"，因为当 USB 设备重新排序或主机重启时，后者的映射可能会改变。"]}),`
`]}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsxs)(s.p,{children:[`
NeoPool 设备充当 Modbus `,(0,r.jsx)(s.em,{children:"服务器"}),"。本集成是 Modbus ",(0,r.jsx)(s.em,{children:"客户端"}),"。同一时间只能有一个 Modbus 客户端连接到给定的 Modbus 连接器。"]})}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 NeoPool hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=neopool",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=neopool",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"NeoPool"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["设置开始时，需要选择控制器的访问方式：",(0,r.jsx)(s.strong,{children:"网络（Modbus TCP / RTU-over-socket）"}),"或",(0,r.jsx)(s.strong,{children:"串口（Modbus RTU）"}),"。"]}),`
`,(0,r.jsxs)(s.h3,{id:"配置参数",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置参数",children:"#"}),"配置参数"]}),`
`,(0,r.jsx)(s.p,{children:"对于网络连接："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Host"})}),"：您的 Modbus TCP 网关的主机名或 IP 地址，例如 ",(0,r.jsx)(s.code,{children:"192.168.1.50"})," 或 ",(0,r.jsx)(s.code,{children:"pool-gateway.local"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Port"})}),"：您的 Modbus 网关的 TCP 端口。默认为 ",(0,r.jsx)(s.code,{children:"502"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Modbus framer"})}),"：要使用的协议帧格式。",(0,r.jsx)(s.code,{children:"tcp"})," 适用于大多数网关。仅当您的网关通过 TCP 转发原始 RTU 帧（例如 ESPHome 流服务器）时才选择 ",(0,r.jsx)(s.code,{children:"rtu"}),"。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"对于串口连接："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Serial port"})}),"：控制器的 RS-485 总线所连接的串口。请使用稳定的 ",(0,r.jsx)(s.code,{children:"/dev/serial/by-id/..."})," 路径，而不是 ",(0,r.jsx)(s.code,{children:"/dev/ttyUSB0"}),"，因为后者的映射可能会改变。由 ESPHome 串口代理通过网络共享的端口会与本地端口一起列出。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Baud rate"})}),"：RS-485 总线的波特率。NeoPool 控制器使用 ",(0,r.jsx)(s.code,{children:"19200"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["两种连接类型共享折叠的",(0,r.jsx)(s.strong,{children:"更多选项"}),"部分："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Unit ID"})}),"：NeoPool 控制器的 Modbus 单元（服务器）ID。默认为 ",(0,r.jsx)(s.code,{children:"1"}),"。仅当控制器被分配了其他 ID 时才需要更改，例如多个设备共享一个连接的情况。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"选项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,r.jsx)(s.p,{children:"要为 NeoPool 定义选项，请按照以下步骤操作："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["在 Home Assistant 中，前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"如果配置了多个 NeoPool 实例，请选择要配置的实例。"}),`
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
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Enable pool light relay"})}),"：如果您的泳池控制器有泳池灯连接到照明继电器，请打开此选项。启用后，会添加一个",(0,r.jsx)(s.strong,{children:"泳池灯"}),"实体，以便您从 Home Assistant 控制灯光。默认关闭，因为控制器无法检测是否有实体灯连接到继电器。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Enable auxiliary relays 1 to 4"})}),"：对于每个连接了设备的辅助继电器，请打开此选项。启用后，会为该继电器添加一个",(0,r.jsx)(s.strong,{children:"辅助继电器"}),"开关。默认关闭，因为控制器无法检测每个辅助继电器上是否连接了设备。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Enable cover sensor"})}),"：如果泳池盖传感器连接到控制器，请打开此选项。启用后，会添加",(0,r.jsx)(s.strong,{children:"启用泳池盖减量"}),"开关，以便您切换由泳池盖驱动的水解减量。默认关闭，因为控制器无法检测是否存在泳池盖传感器。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"支持的功能",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsx)(s.p,{children:"该集成将控制器的运行时状态公开为传感器和二进制传感器实体，并为泳池灯继电器提供可选的灯光实体。在控制方面，它为过滤、反冲洗、辅助继电器和控制器的配置标志添加开关实体。在配置方面，它为控制器的可写设定点和数值添加数字（number）实体，为其枚举设置（如过滤模式以及定时器周期和模式）添加选择（select）实体，并为每日定时计划添加时间（time）实体。按钮实体涵盖设备维护操作。"}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsx)(s.p,{children:`
只有由检测到的硬件模块或已启用的控制器选项支持的实体才会被注册。其余实体保持隐藏，直到相应模块或选项可用。下面每个条目都列出了该实体的具体要求。`})}),`
`,(0,r.jsxs)(s.h3,{id:"二进制传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"继电器状态"}),"：每个控制器继电器的开/关状态，包括过滤泵、pH 酸泵、泳池灯以及辅助继电器 1 至 4。当相应的集成选项启用时，会添加泳池灯和辅助继电器状态。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"模块状态"}),"：pH、Redox、氯和电导率模块是否正在主动测量或调节，以及它们的投药泵是否正在运行。当相应模块存在时添加。其中大多数是诊断性质的，",(0,r.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"水解状态"}),"：水解模块是否已启用、正在调节、处于氯冲击（boost）模式，或被 Redox 或氯模块激活。当水解模块存在时添加。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"问题指示器"}),"：水解和离子化产氯问题、氯流量传感器问题，以及离子化程序超时状态。当相应模块存在时添加。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"泳池盖"}),"：泳池盖是否打开。除非过滤正在运行，否则读取为 ",(0,r.jsx)(s.code,{children:"unknown"}),"，因为控制器只有在那之后才会报告有效的泳池盖状态。当在集成选项中启用了泳池盖传感器时添加。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"加热"}),"和",(0,r.jsx)(s.strong,{children:"UV 灯"}),"：加热继电器或 UV 灯是否开启。当控制器报告相应继电器时添加。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"按钮",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"同步设备时间"}),"：将 Home Assistant 的当前时间写入控制器的时钟。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"清除错误消息"}),"：清除控制器的活动错误和报警消息。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"重置电解槽运行时间计数器"}),"：重置用于跟踪电解槽磨损的部分运行时间计数器。当水解模块存在时添加。此按钮是一个配置实体，默认禁用，因为它会清除您可能希望保留的磨损计数器。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"灯光",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯光",children:"#"}),"灯光"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"泳池灯"}),"：打开和关闭泳池灯继电器。当在集成选项中启用了泳池灯继电器，且控制器配置了照明继电器时添加。实体状态反映继电器的实际状态，无论继电器处于自动还是手动模式。只有当灯光定时器设置为手动模式时才能打开或关闭灯光。如果定时器处于自动模式，Home Assistant 会显示错误且不会更改继电器，因此不会覆盖计划。将",(0,r.jsx)(s.strong,{children:"灯光模式"}),"选择设置为手动即可直接控制灯光。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"开关",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"过滤"}),"：打开或关闭过滤泵。实体状态反映泵的实际状态，无论过滤处于自动还是手动模式。只有当控制器处于手动过滤模式时才能打开或关闭。如果处于其他模式，或水解冲击（boost）处于活动状态，Home Assistant 会显示错误且不会更改泵，因此不会覆盖控制器。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"反冲洗"}),"：按配置的时长启动反冲洗周期，或停止正在运行的周期。实体状态反映剩余周期时间。当配置了 Besgo 自动过滤阀时添加。当过滤阀处于自动模式时无法启动反冲洗。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"辅助继电器 1 至 4"}),"：打开和关闭辅助继电器。为集成选项中启用的每个辅助继电器添加。与泳池灯一样，辅助继电器只能在其模式为手动时切换。请先将继电器的模式选择设置为手动。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"配置标志"}),"：切换控制器设置，例如加热的气候模式、UV 模式、智能防冻以及高温时关闭水解。当控制器报告相应模块时添加每个标志。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"启用泳池盖减量"}),"：切换由泳池盖驱动的水解减量。当在集成选项中启用了泳池盖传感器且控制器具有水解模块时添加。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"数字",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字",children:"#"}),"数字"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"pH 最小值"}),"和 ",(0,r.jsx)(s.strong,{children:"pH 最大值"}),"：pH 调节的下限和上限设定点。当 pH 模块存在且控制器为该设定点报告了有效的投药继电器时添加（pH 最小值对应碱泵继电器，pH 最大值对应酸泵继电器）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Redox/ORP 设定点"}),"：以 mV 为单位的目标氧化还原电位。当 Redox 模块存在时添加。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"游离氯设定点"}),"：目标游离氯浓度。当氯模块存在时添加。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"水解目标产氯水平"}),"：电解槽的目标产氯水平。当水解模块存在时添加。最大值、单位和步长取决于控制器：当它以百分比报告产量时为百分比，当它报告额定产氯速率时为 g/h。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"加热模式温度"}),"：加热继电器的目标水温。当控制器具有加热继电器和温度传感器时添加。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"智能（Intelligent）模式温度"}),"：智能（Intelligent）过滤模式的目标水温。当控制器具有加热继电器和温度传感器时添加。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"智能（Smart）最低温度"}),"和",(0,r.jsx)(s.strong,{children:"智能（Smart）最高温度"}),"：限定智能（Smart）过滤模式的下限和上限水温。当存在温度传感器时添加。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"泳池盖减量"}),"：泳池盖关闭时水解产量减少的百分比。当在集成选项中启用了泳池盖传感器且控制器具有水解模块时添加。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"水解关闭温度"}),"：低于此水温时水解停止。当在集成选项中启用了泳池盖传感器且控制器具有水解模块和温度传感器时添加。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"水温"}),"：当前泳池水温（当存在温度传感器时）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"pH"}),"：测得的 pH 水平（当 pH 模块存在时）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Redox/ORP"}),"：以 mV 为单位测得的氧化还原电位（当 Redox 模块存在时）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"游离氯"}),"：测得的氯浓度（当氯模块存在时）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"电导率"}),"：测得的水的电导率（当电导率模块存在时）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"pH 泵状态"}),"：pH 投药泵的当前状态（关闭、空闲、酸泵、碱泵、双泵）（当 pH 模块存在时）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"pH 报警"}),"：锁存的 pH 调节报警状态（当 pH 模块存在时）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"水解强度"}),"：当前产氯水平，以 % 为单位（当水解模块存在时）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"水解电压"}),"：当前电解槽电压（当水解模块存在时；诊断性质，默认禁用）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"水解极性"}),"：电解槽的当前极性（当水解模块存在时）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"离子化强度"}),"：当前离子化水平（当离子化模块存在时）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"离子化极性"}),"：离子化电极的当前极性（当离子化模块存在时）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"过滤模式"}),"：控制器报告的当前模式（手动、自动、加热、智能（Smart）、智能（Intelligent）、反冲洗）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"过滤速度"}),"：当前变频过滤百分比（当控制器报告变频泵时）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"智能（Intelligent）模式时间间隔"}),"和",(0,r.jsx)(s.strong,{children:"距下一时间间隔的时间"}),"：智能（Intelligent）模式的调度数据（当配置了加热继电器和温度传感器时）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"反冲洗剩余时间"}),"：活动反冲洗周期的剩余时间（当配置了 Besgo 自动过滤阀时）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"过滤剩余时间"}),"：当前过滤计划停止前的剩余时间，取自三个过滤定时器中正在运行的那个。默认禁用；如果您想跟踪它，请在实体注册表中启用它。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"电解槽运行时间计数器"}),"：五个跟踪电解槽磨损的诊断计数器（当水解模块存在时）：总运行时间、自上次重置以来的运行时间、极性 1 和 2 的运行时间，以及极性切换次数。这五个计数器均为诊断性质且默认禁用；如果您想长期跟踪电解槽磨损，请在实体注册表中启用它们。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"时间",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#时间",children:"#"}),"时间"]}),`
`,(0,r.jsx)(s.p,{children:"控制器为每个定时器块存储每日开始和停止时间。这些实体让您可以从 Home Assistant 读取和更改该时间表。设置一个值会将其写回控制器。只有当匹配的过滤或继电器处于自动模式时，控制器才会遵循定时器的时间表。在手动模式下，时间表会被忽略，但时间仍然可读和可编辑。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"过滤定时器 1 到 3"}),"：三个过滤时间表的开始和停止时间。第一个定时器的实体默认启用。第二和第三个定时器的实体默认禁用，因为大多数泳池只使用一个时间表。如果您的控制器使用多个时间表，请在实体注册表中启用它们。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"辅助继电器定时器 1 到 4"}),"：每个辅助继电器时间表的开始和停止时间。为集成选项中启用的每个辅助继电器添加。每个继电器都有一个第二时间表，其实体默认禁用。如果您使用继电器的第二个每日时段，请在实体注册表中启用它们。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"泳池灯定时器"}),"：泳池灯时间表的开始和停止时间。当集成选项中启用了泳池灯继电器时添加。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"选择select",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择select",children:"#"}),"选择（Select）"]}),`
`,(0,r.jsx)(s.p,{children:"这些实体暴露控制器的枚举设置。可用选项会根据控制器报告的硬件进行收窄，因此只有当匹配的模块或功能存在时才会显示相应选项。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"过滤模式"}),"：当前活动的过滤模式（手动、自动、加热、智能、智慧）。只有当控制器具有加热继电器和温度传感器时才会提供加热和智能选项。反冲洗是仅显示模式，仅在控制器已经报告它时显示。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"过滤速度"}),"：变速泵的实时变速级别（低、中、高）。只能在控制器处于手动过滤模式时更改。当控制器报告变速泵时添加。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"过滤定时器速度 1 到 3"}),"：每个过滤时间表存储的速度，写入该定时器自己的槽位，因此不会改变正在运行的泵速度。第一个定时器的实体默认启用；第二和第三个默认禁用。当控制器报告变速泵时添加。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"增压模式"}),"：水解氯冲击模式（未激活、激活、带氧化还原控制的激活）。当未检测到氧化还原模块时，氧化还原控制选项会被移除。当水解模块存在时添加，默认禁用。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"反冲洗阀门模式"}),"：在自动和手动操作之间切换 Besgo 自动过滤阀。当配置了过滤阀时添加。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"反冲洗持续时间"}),"和",(0,r.jsx)(s.strong,{children:"反冲洗重复间隔"}),"：反冲洗运行多长时间以及重复的频率。当配置了过滤阀时添加。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"智慧模式：最短过滤时间"}),"：智慧（Intelligent）模式的最短每日运行时间。当控制器具有加热继电器和温度传感器时添加。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"pH 泵激活延迟"}),"：pH 加药继电器激活前的延迟。当 pH 模块存在时添加。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"继电器模式"}),"：在每个辅助继电器和泳池灯的自动（定时器驱动）与手动操作之间切换。为集成选项中启用的每个辅助继电器或泳池灯添加。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"定时器周期"}),"：每个过滤、辅助继电器和泳池灯时间表重复的频率。为每个时间表添加，遵循与匹配定时器相同的选项限制。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"动作列表",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["更改控制器的动作（",(0,r.jsx)(s.strong,{children:"Set device time"}),"）需要 Home Assistant 管理员账户。只读动作（",(0,r.jsx)(s.strong,{children:"Get device time"}),"）可供任何用户使用。"]}),`
`,(0,r.jsxs)(s.h2,{id:"neopool-自动化示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#neopool-自动化示例",children:"#"}),"NeoPool 自动化示例"]}),`
`,(0,r.jsx)(s.p,{children:"这些动作可让您让控制器与 Home Assistant 保持同步。以下是一个帮助您入门的示例。"}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,r.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,r.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,r.jsx)(s.kbd,{children:"Cmd"}),"+",(0,r.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,r.jsxs)(s.h3,{id:"自动化保持控制器时钟同步",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化保持控制器时钟同步",children:"#"}),"自动化：保持控制器时钟同步"]}),`
`,(0,r.jsxs)(s.p,{children:["控制器的实时时钟会随时间漂移。此自动化不是每天固定覆盖，而是每小时检查一次漂移，并且只在超过您选择的阈值时才校正时钟。",(0,r.jsx)(s.code,{children:"neopool.get_device_time"})," 动作返回漂移值，自动化据此采取行动。"]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"保持时钟同步的 YAML 示例"}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "NeoPool - keep the controller clock in sync"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time_pattern"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      hours: "/1"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: neopool.get_device_time"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        device_id: abc123device456"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      response_variable: pool_time"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - if:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - condition: template"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'          value_template: "{{ pool_time.drift_seconds | abs > 120 }}"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      then:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - action: neopool.set_device_time"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          data:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            device_id: abc123device456"})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["将 ",(0,r.jsx)(s.code,{children:"abc123device456"})," 替换为您控制器的设备 ID。如果您只有一个 NeoPool 控制器，可以在两个动作中都省略 ",(0,r.jsx)(s.code,{children:"device_id"}),"。调高或调低模板中的 ",(0,r.jsx)(s.code,{children:"120"})," 可以更改在时钟被校正之前您能容忍的漂移量。"]}),`
`,(0,r.jsxs)(s.h2,{id:"数据更新",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(s.p,{children:"该集成以固定间隔通过 Modbus 轮询 控制器。为了保持响应速度，集成在每个更新周期内以尽可能少的请求从控制器读取数据。"}),`
`,(0,r.jsxs)(s.p,{children:["如果轮询周期失败（例如，因为 Modbus 网关或串口变得不可达），所有实体将转换为 ",(0,r.jsx)(s.code,{children:"unavailable"}),"，直到下一次成功轮询。"]}),`
`,(0,r.jsxs)(s.h2,{id:"重新配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新配置",children:"#"}),"重新配置"]}),`
`,(0,r.jsx)(s.p,{children:"如果您的控制器连接发生变化，例如 Modbus TCP 网关移动到不同的 IP 地址或端口、串口设备路径发生变化，或者您需要更改单元 ID、波特率或 Modbus 帧格式，您可以在不删除并重新添加集成的情况下更新连接设置："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsx)(s.li,{children:"选择 NeoPool 集成。"}),`
`,(0,r.jsxs)(s.li,{children:["打开三点 [mdi:dots-vertical] 菜单，然后选择 ",(0,r.jsx)(s.strong,{children:"Reconfigure"}),"。"]}),`
`,(0,r.jsx)(s.li,{children:"更新设置并提交表单。"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"集成在保存之前会根据控制器验证新设置。如果在新地址访问到的设备报告的序列号与最初配置的序列号不同，重新配置将被拒绝，以防止将配置项指向不同的控制器。"}),`
`,(0,r.jsx)(s.p,{children:"您无法通过这种方式在网络连接和串口连接之间切换。要更改连接类型，请删除集成并重新添加。"}),`
`,(0,r.jsxs)(s.h2,{id:"诊断",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#诊断",children:"#"}),"诊断"]}),`
`,(0,r.jsx)(s.p,{children:"此集成提供诊断信息以帮助排除故障。要下载诊断数据："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsx)(s.li,{children:"选择 NeoPool 集成。"}),`
`,(0,r.jsxs)(s.li,{children:["打开三点 [mdi:dots-vertical] 菜单并选择 ",(0,r.jsx)(s.strong,{children:"Download diagnostics"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["下载的文件包括配置项、从控制器读取的最新数据以及连接统计信息。主机、端口和控制器序列号等敏感值会被脱敏，显示为 ",(0,r.jsx)(s.code,{children:"**REDACTED**"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"已知限制",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"不支持发现。Modbus TCP 网关不会暴露能够唯一识别网关后面 NeoPool 控制器的标准发现协议，因此必须手动配置集成。"}),`
`,(0,r.jsx)(s.li,{children:"每个配置项一个控制器。支持多个物理控制器，但每个控制器都需要自己的配置项。"}),`
`,(0,r.jsx)(s.li,{children:"不使用身份验证。Modbus TCP 本身没有身份验证机制；集成依赖于 Home Assistant 与网关之间的网络隔离。网关不应暴露给不受信任的网络。"}),`
`,(0,r.jsxs)(s.li,{children:["DISPLAY 连接器是保留的。NeoPool 控制器在其 ",(0,r.jsx)(s.code,{children:"DISPLAY"})," 连接器上暴露与 ",(0,r.jsx)(s.code,{children:"WIFI"})," / ",(0,r.jsx)(s.code,{children:"EXTERNAL"})," 上相同的协议，但内置 LCD 通常占用它。在 LCD 已连接的情况下连接到 ",(0,r.jsx)(s.code,{children:"DISPLAY"})," 会导致冲突。"]}),`
`,(0,r.jsx)(s.li,{children:"变速泵支持取决于控制器固件。只有当控制器报告变速泵时才会注册过滤速度实体。"}),`
`,(0,r.jsx)(s.li,{children:"泳池灯实体是可选启用的。控制器不会报告是否有物理灯连接到其照明继电器，因此只有在您在集成选项中启用它之后才会注册该实体。"}),`
`,(0,r.jsxs)(s.li,{children:["当泳池灯的定时器处于自动模式时，无法控制泳池灯。请先将 ",(0,r.jsx)(s.strong,{children:"Light mode"})," 选择设置为手动，然后才能从 Home Assistant 打开或关闭灯。"]}),`
`,(0,r.jsx)(s.li,{children:"辅助继电器和盖板下降开关是可选启用的。控制器不会报告每个辅助继电器连接了什么，也不会报告是否存在盖板传感器，因此只有在您在集成选项中启用它们之后才会注册这些开关。"}),`
`,(0,r.jsxs)(s.li,{children:["过滤和辅助继电器只能在手动模式下切换。请先将 ",(0,r.jsx)(s.strong,{children:"Filtration mode"})," 选择或继电器的模式选择设置为手动。当处于自动模式时，Home Assistant 会显示错误而不是覆盖时间表。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"故障排除",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(s.h3,{id:"设置期间无法连接",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置期间无法连接",children:"#"}),"设置期间无法连接"]}),`
`,(0,r.jsxs)(s.h4,{id:"症状初始配置流程期间出现-cannot-connect",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状初始配置流程期间出现-cannot-connect",children:"#"}),'症状：初始配置流程期间出现 "Cannot connect"']}),`
`,(0,r.jsxs)(s.p,{children:["在尝试设置集成时，表单显示 ",(0,r.jsx)(s.strong,{children:"Cannot connect"})," 或 ",(0,r.jsx)(s.strong,{children:"Cannot read Modbus"})," 消息。"]}),`
`,(0,r.jsxs)(s.h4,{id:"描述",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,r.jsx)(s.p,{children:"集成未能在超时时间内与控制器交换有效的 Modbus 应答。在网络连接上，网关可能不可达或拒绝 TCP 连接；在串口连接上，端口可能错误或被占用，或者线路设置可能不匹配。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,r.jsx)(s.p,{children:"对于网络连接："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"通过 ping 网关 IP 验证 Home Assistant 可以访问 Modbus TCP 网关。"}),`
`,(0,r.jsx)(s.li,{children:"确认网关配置为 19200 波特率、1 个停止位、无校验（Modbus RTU）。"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"对于串口连接："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"确认串口正确且存在，例如 USB 适配器已插入，或者 ESPHome 串口代理在线且在您的网络上可访问。"}),`
`,(0,r.jsxs)(s.li,{children:["确认波特率与控制器的总线匹配（",(0,r.jsx)(s.code,{children:"19200"}),"）。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"对于任一连接："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["检查 RS-485 接线（A+ / B− / GND），并确认连接器插入的是 ",(0,r.jsx)(s.code,{children:"WIFI"})," 或 ",(0,r.jsx)(s.code,{children:"EXTERNAL"}),"，而不是 ",(0,r.jsx)(s.code,{children:"DISPLAY"}),"（当 LCD 已连接时）。"]}),`
`,(0,r.jsxs)(s.li,{children:["确保单元 ID 与控制器配置的 Modbus 地址匹配（默认为 ",(0,r.jsx)(s.code,{children:"1"}),"）。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"所有实体突然变为不可用",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#所有实体突然变为不可用",children:"#"}),"所有实体突然变为不可用"]}),`
`,(0,r.jsxs)(s.h4,{id:"症状每个-neopool-实体同时变为-unavailable",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状每个-neopool-实体同时变为-unavailable",children:"#"}),"症状：每个 NeoPool 实体同时变为 ",(0,r.jsx)(s.code,{children:"unavailable"})]}),`
`,(0,r.jsxs)(s.p,{children:["集成提供的所有实体同时变为 ",(0,r.jsx)(s.code,{children:"unavailable"}),"，通常发生在网络变更、网关重启或串口或适配器断开之后。"]}),`
`,(0,r.jsxs)(s.h4,{id:"描述-1",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,r.jsx)(s.p,{children:"集成已失去与控制器的联系。在连接恢复后的下一次成功轮询时，实体会自动恢复。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-1",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,r.jsx)(s.p,{children:"如果实体在几分钟以上仍不可用："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["检查 Home Assistant 日志中的 ",(0,r.jsx)(s.code,{children:"neopool"})," 错误。"]}),`
`,(0,r.jsx)(s.li,{children:"在网络连接上，对 Modbus 网关断电重启，并验证没有其他设备占用了同一连接（每个网关端口一次只能有一个 Modbus 客户端）。"}),`
`,(0,r.jsx)(s.li,{children:"在串口连接上，确认适配器仍然连接（或 ESPHome 串口代理仍然在线），并且没有其他集成或应用程序使用同一端口。"}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"修复问题corrupted-gpio-register",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#修复问题corrupted-gpio-register",children:"#"}),'修复问题："Corrupted GPIO register"']}),`
`,(0,r.jsxs)(s.h4,{id:"症状创建了一个消息为-corrupted-gpio-register-的修复问题",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状创建了一个消息为-corrupted-gpio-register-的修复问题",children:"#"}),'症状：创建了一个消息为 "Corrupted GPIO register" 的修复问题']}),`
`,(0,r.jsxs)(s.p,{children:["集成在设置后不久或控制器重启后引发一个",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/repairs/index.html",children:"修复问题"}),"。"]}),`
`,(0,r.jsxs)(s.h4,{id:"描述-2",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,r.jsx)(s.p,{children:"集成在控制器的 GPIO 配置寄存器中检测到一个已知的坏值。这通常指向一个在固件更新期间被部分写入或丢失的继电器配置。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-2",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,r.jsx)(s.p,{children:"按照修复流程中的步骤确认或修复该状况。一旦寄存器再次读取到有效值，该问题会自动清除。"}),`
`,(0,r.jsxs)(s.h2,{id:"移除集成",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。"}),`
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
`]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(d,{...e})}):d(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fneopool.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"配置参数",text:"配置参数",depth:3},{id:"选项",text:"选项",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"按钮",text:"按钮",depth:3},{id:"灯光",text:"灯光",depth:3},{id:"开关",text:"开关",depth:3},{id:"数字",text:"数字",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"时间",text:"时间",depth:3},{id:"选择select",text:"选择（Select）",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"neopool-自动化示例",text:"NeoPool 自动化示例",depth:2},{id:"自动化保持控制器时钟同步",text:"自动化：保持控制器时钟同步",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"重新配置",text:"重新配置",depth:2},{id:"诊断",text:"诊断",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"设置期间无法连接",text:"设置期间无法连接",depth:3},{id:"症状初始配置流程期间出现-cannot-connect",text:'症状：初始配置流程期间出现 "Cannot connect"',depth:4},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"所有实体突然变为不可用",text:"所有实体突然变为不可用",depth:3},{id:"症状每个-neopool-实体同时变为-unavailable",text:"症状：每个 NeoPool 实体同时变为 `unavailable`",depth:4},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"修复问题corrupted-gpio-register",text:'修复问题："Corrupted GPIO register"',depth:3},{id:"症状创建了一个消息为-corrupted-gpio-register-的修复问题",text:'症状：创建了一个消息为 "Corrupted GPIO register" 的修复问题',depth:4},{id:"描述-2",text:"描述",depth:4},{id:"解决方法-2",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"NeoPool",headingTitle:"NeoPool",frontmatter:{title:"NeoPool",ha_release:2026.8,ha_domain:"neopool",ha_integration_type:"hub",ha_category:["Pools & spas"],ha_iot_class:"Local Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@svasek"],ha_platforms:["binary_sensor","button","diagnostics","light","number","select","sensor","switch","time"],description:"如何将 NeoPool / Sugar Valley 泳池控制器与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何将 NeoPool / Sugar Valley 泳池控制器与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:h})}}]);