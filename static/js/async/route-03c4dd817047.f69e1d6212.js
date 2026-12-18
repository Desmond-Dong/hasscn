"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["cp"],{mY(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),t=r.r("A");function l(e){let s={a:"a",abbr:"abbr",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"ouman-eh-800",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ouman-eh-800",children:"#"}),"Ouman EH-800"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Ouman EH-800"})," 集成 集成将 ",(0,n.jsx)(s.a,{href:"https://ouman.fi/en/product/ouman-eh-800-and-eh-800b/",rel:"noopener noreferrer",target:"_blank",children:"Ouman EH-800"})," 供暖控制器与 Home Assistant 集成。它允许您通过本地网络直接从 Home Assistant 监控和控制您的 EH-800 设备。"]}),`
`,(0,n.jsx)(s.p,{children:"Ouman EH-800 是一款用于水暖中央供暖系统的供暖控制器。它支持最多两个供暖回路（H1 和 H2），并根据室外温度使用控制曲线。"}),`
`,(0,n.jsxs)(s.h2,{id:"支持的设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,n.jsx)(s.p,{children:"以下设备受此集成支持："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"Ouman EH-800"})}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["Ouman EH-800B ",(0,n.jsx)(s.strong,{children:"不受支持"}),"，因为它不具备网络连接功能。"]}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsx)(s.p,{children:"在设置 Ouman EH-800 集成之前，请确保："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"您的 Ouman EH-800 控制器已连接到本地网络。"}),`
`,(0,n.jsxs)(s.li,{children:["设备具有可访问的 ",(0,n.jsx)(s.abbr,{title:"Internet Protocol",children:"IP"})," 地址、子网掩码，以及已配置的用户名和密码。设置说明请参阅",(0,n.jsx)(s.a,{href:"https://ouman.fi/wp-content/uploads/2022/04/XM1054B-N-00.pdf#page=41",rel:"noopener noreferrer",target:"_blank",children:"设备手册"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["设备的 Web 界面（",(0,n.jsx)(s.code,{children:"http://<ip_address>:<port>"}),"）可以从 Home Assistant 访问。"]}),`
`]}),`
`,(0,n.jsx)(t.P,{type:"warning",title:"Warning",children:(0,n.jsxs)(s.p,{children:[`
Ouman EH-800 仅支持未加密的 `,(0,n.jsx)(s.abbr,{title:"HyperText Transfer Protocol",children:"HTTP"}),"，不符合现代安全标准。此外，该设备会将其所有值暴露给任何能够通过网络访问它的人。读取操作无需身份验证，只有写入操作需要。请将设备仅保留在本地网络中。强烈不建议将设备直接暴露到互联网上。"]})}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Ouman EH-800 device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=ouman_eh_800",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=ouman_eh_800",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Ouman EH-800"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"配置参数",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置参数",children:"#"}),"配置参数"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"URL"})}),"：Ouman EH-800 Web 界面的 ",(0,n.jsx)(s.abbr,{title:"Uniform Resource Locator",children:"URL"}),"，例如 ",(0,n.jsx)(s.code,{children:"http://192.168.1.100"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Username"})}),"：在 Ouman EH-800 设备上配置的用户名。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Password"})}),"：在 Ouman EH-800 设备上配置的密码。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"支持的功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsxs)(s.p,{children:["该集成为控制器创建一个 ",(0,n.jsx)(s.strong,{children:"Ouman EH-800"})," 设备，并为每个活动的供暖回路创建一个子设备。子设备命名为 ",(0,n.jsx)(s.strong,{children:"Heating circuit 1"})," 和 ",(0,n.jsx)(s.strong,{children:"Heating circuit 2"}),"（在本文档和控制器上分别称为 H1 和 H2），如果控制器上配置了回路名称，则会附加在名称后面（例如，",(0,n.jsx)(s.code,{children:"Heating circuit 1 Radiator heating"}),"）。气候（climate）、数字（number）、选择（select）、传感器（sensor）、二进制传感器（binary sensor）和阀门（valve）实体被分配到它们所属的设备。"]}),`
`,(0,n.jsxs)(s.h3,{id:"气候实体",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#气候实体",children:"#"}),"气候实体"]}),`
`,(0,n.jsx)(s.p,{children:"该集成为每个安装了房间传感器的活动供暖回路暴露一个气候实体。该实体报告房间温度，并允许您调整房间温度设定点。"}),`
`,(0,n.jsxs)(s.p,{children:["气候卡片上显示的 HVAC 模式反映了供暖回路的运行模式：当控制器运行使用房间温度设定点的模式时为 ",(0,n.jsx)(s.strong,{children:"Heat"}),"（制热），否则为 ",(0,n.jsx)(s.strong,{children:"Off"}),"（关闭）。使用设定点的三种供暖子模式（",(0,n.jsx)(s.strong,{children:"Auto"}),"（自动）、",(0,n.jsx)(s.strong,{children:"Temperature drop"}),"（温度下降）、",(0,n.jsx)(s.strong,{children:"Big temperature drop"}),"（大幅温度下降））作为 ",(0,n.jsx)(s.strong,{children:"Preset mode"}),"（预设模式）暴露。将 HVAC 模式切换为 ",(0,n.jsx)(s.strong,{children:"Heat"})," 时，预设模式默认为 ",(0,n.jsx)(s.strong,{children:"Auto"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["HVAC 动作反映当前的供暖状态：混合阀打开时为 ",(0,n.jsx)(s.strong,{children:"Heating"}),"（供暖中），关闭时为 ",(0,n.jsx)(s.strong,{children:"Idle"}),"（空闲），回路未使用设定点时为 ",(0,n.jsx)(s.strong,{children:"Off"}),"（关闭）。"]}),`
`,(0,n.jsx)(t.P,{type:"note",title:"Note",children:(0,n.jsxs)(s.p,{children:[`
三种供暖子模式以外的运行模式（例如 `,(0,n.jsx)(s.strong,{children:"Nominal temperature"}),"（标称温度）和 ",(0,n.jsx)(s.strong,{children:"Manual valve control"}),"（手动阀门控制））会忽略房间温度设定点。气候实体对这些模式报告 ",(0,n.jsx)(s.strong,{children:"Off"}),"。使用运行模式选择实体将回路切换到这些模式之一。"]})}),`
`,(0,n.jsxs)(s.h3,{id:"数字实体",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字实体",children:"#"}),"数字实体"]}),`
`,(0,n.jsx)(s.p,{children:"该集成为设备的可配置数字设定点暴露数字实体。具体集合取决于您的设备上激活了哪些功能和回路。"}),`
`,(0,n.jsx)(s.p,{children:"默认启用（归类为配置）："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"H1/H2 Water out minimum/maximum temperature"}),"：供水温度的下限和上限。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"H1/H2 Curve -20°C / -10°C / 0°C / 10°C / 20°C temperature"}),"：供暖曲线上每个室外温度点对应的供水温度。点的集合取决于控制器配置为 3 点曲线还是 5 点曲线。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"H1/H2 Temperature drop"}),"、",(0,n.jsx)(s.strong,{children:"Big temperature drop"}),"：自动降低激活时应用于目标的偏移量。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"H1/H2 Room temperature fine tuning"}),"：房间温度目标的手动偏移量。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"H1 Constant temperature setpoint"}),"（仅当供暖模式为恒温控制器时）：目标供水温度。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Autumn drying outdoor temperature limit"}),"（在主设备上）：秋季干燥激活时的 24 小时平均室外温度阈值。该设置由 H1 和 H2 共享。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"H1/H2 Autumn drying setpoint"}),"：秋季干燥激活期间，房间温度（有房间传感器时）或供水温度（无房间传感器时）的提升量。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["默认禁用（请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"启用或禁用实体"}),"）："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Trend sampling interval"}),"（在主设备上）：控制器趋势记录器使用的轮询间隔，单位为秒。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"选择实体",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择实体",children:"#"}),"选择实体"]}),`
`,(0,n.jsx)(s.p,{children:"该集成为设备的模式控制暴露选择实体。具体集合取决于您的设备上激活了哪些功能："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Home/Away mode"}),"（在主设备上）：在 ",(0,n.jsx)(s.strong,{children:"Home"}),"（在家）、",(0,n.jsx)(s.strong,{children:"Away"}),"（离家）和 ",(0,n.jsx)(s.strong,{children:"Off"}),"（关闭）之间切换。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"H1/H2 Operation mode"}),"（在每个供暖回路上）：在 ",(0,n.jsx)(s.strong,{children:"Auto"}),"、",(0,n.jsx)(s.strong,{children:"Temperature drop"}),"、",(0,n.jsx)(s.strong,{children:"Big temperature drop"}),"、",(0,n.jsx)(s.strong,{children:"Nominal temperature"}),"、",(0,n.jsx)(s.strong,{children:"Standby"}),"（待机）和 ",(0,n.jsx)(s.strong,{children:"Manual valve control"})," 之间切换。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Relay control"}),"（在主设备上，当继电器配置为温度、温差、H1 阀门位置或时间程序模式时）：在 ",(0,n.jsx)(s.strong,{children:"Auto"}),"、",(0,n.jsx)(s.strong,{children:"On"}),"（开）和 ",(0,n.jsx)(s.strong,{children:"Off"})," 之间切换。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Pump summer stop"}),"（在主设备上，当继电器配置为水泵夏季停用模式时）：在 ",(0,n.jsx)(s.strong,{children:"Auto"}),"、",(0,n.jsx)(s.strong,{children:"Stop"}),"（停止）和 ",(0,n.jsx)(s.strong,{children:"Run"}),"（运行）之间切换。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsx)(s.p,{children:"传感器的具体集合取决于您的设备上激活了哪些功能和回路。默认启用的传感器包括："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Outside temperature"}),"：控制器测量的室外温度。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"H1/H2 supply water temperature"}),"：供暖回路的当前供水温度。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"H1/H2 supply water temperature setpoint"}),"：控制器计算的目标供水温度。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"H1/H2 valve position"}),"：混合阀的当前位置，以百分比表示。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"H1/H2 room temperature"}),"：房间传感器测量的房间温度（安装时）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"H1/H2 room temperature setpoint"}),"：目标房间温度。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Return water temperature"}),"、",(0,n.jsx)(s.strong,{children:"Accumulator temperature"}),"、",(0,n.jsx)(s.strong,{children:"Boiler temperature"}),"（在主设备上，仅当有测量通道分配给该测量时）：可选传感器测量的温度。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["还暴露了其他诊断传感器，但默认禁用。如有需要，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"启用或禁用实体"}),"来启用它们："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"H1/H2 curve supply water temperature"}),"：由供暖曲线得出的供水温度。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"H1/H2 delayed room temperature"}),"：经过平滑/延迟处理的房间温度读数。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"H1 fine adjustment effect"}),"：手动微调产生的温度偏移量。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"H1 room sensor potentiometer"}),"：房间传感器调节旋钮产生的房间温度偏移量。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"H2 delayed outdoor temperature effect"}),"：应用于 H2 设定点的延迟室外温度效应。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"H1/H2 autumn drying effect"}),"：秋季干燥当前应用于房间温度（有房间传感器时）或供水温度（无房间传感器时）的温度提升量。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"二进制传感器实体",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器实体",children:"#"}),"二进制传感器实体"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"H1 Summer function"}),"：当控制器的夏季功能保持 H1 混合阀关闭时为 ",(0,n.jsx)(s.strong,{children:"On"}),"。控制器根据室外温度自动启用和禁用夏季功能。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Circulation pump"}),"（在主设备上，当继电器配置为水泵夏季停用模式时）：当继电器驱动循环泵时为 ",(0,n.jsx)(s.strong,{children:"Running"}),"（运行中）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Relay"}),"（在主设备上，当继电器配置为温度、温差、H1 阀门位置或时间程序模式时）：当继电器接通时为 ",(0,n.jsx)(s.strong,{children:"On"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"阀门实体",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#阀门实体",children:"#"}),"阀门实体"]}),`
`,(0,n.jsx)(s.p,{children:"该集成为每个活动供暖回路的混合阀暴露一个阀门实体："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"H1/H2 Valve position setpoint"}),"：混合阀位置，以百分比表示。"]}),`
`]}),`
`,(0,n.jsx)(t.P,{type:"note",title:"Note",children:(0,n.jsxs)(s.p,{children:[`
只有当相应的供暖回路处于`,(0,n.jsx)(s.strong,{children:"手动阀门控制"}),"模式时，阀门设定点才会影响设备。在其他运行模式下，控制器会自动计算阀门位置，设定点不起作用。"]})}),`
`,(0,n.jsxs)(s.h2,{id:"数据更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(s.p,{children:"此集成使用本地 轮询 每 60 秒从 Ouman EH-800 控制器获取一次数据。"}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。无需额外步骤。"}),`
`,(0,n.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"设备"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集线器"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"服务"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["要确认，请选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(s.strong,{children:"移除"}),"或",(0,n.jsx)(s.strong,{children:"保留"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(l,{...e})}):l(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fouman_eh_800.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"配置参数",text:"配置参数",depth:3},{id:"支持的功能",text:"支持的功能",depth:2},{id:"气候实体",text:"气候实体",depth:3},{id:"数字实体",text:"数字实体",depth:3},{id:"选择实体",text:"选择实体",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"二进制传感器实体",text:"二进制传感器实体",depth:3},{id:"阀门实体",text:"阀门实体",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Ouman EH-800",headingTitle:"Ouman EH-800",frontmatter:{title:"Ouman EH-800",ha_release:2026.6,ha_domain:"ouman_eh_800",related:[{url:"https://ouman.fi/en/product/ouman-eh-800-and-eh-800b/"},{title:"Ouman EH-800 制造商网站"},{url:"https://ouman.fi/wp-content/uploads/2022/04/XM1054B-N-00.pdf"},{title:"Ouman EH-800 用户手册"}],ha_integration_type:"device",ha_category:["Thermostats & heating"],ha_iot_class:"Local Polling",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@Markus98"],ha_platforms:["binary_sensor","climate","number","select","sensor","valve"],description:"有关如何将 Ouman EH-800 供暖控制器与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何将 Ouman EH-800 供暖控制器与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:d})}}]);