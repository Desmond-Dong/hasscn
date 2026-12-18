"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["2ke"],{fJn(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l"),d=i.r("A");function c(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"lifx",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#lifx",children:"#"}),"LIFX"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"LIFX"})," 集成 通过本地网络控制 ",(0,r.jsx)(s.a,{href:"https://www.lifx.com",rel:"noopener noreferrer",target:"_blank",children:"LIFX"})," 灯具，无需经过 LIFX 云。您可以用它来开关灯具、设置颜色和亮度，以及启动 LIFX 灯具支持的动画效果。"]}),`
`,(0,r.jsxs)(s.h2,{id:"使用场景",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"当互联网连接中断时，灯具仍能正常响应，因为 Home Assistant 通过本地网络直接与灯具通信，而不是通过 LIFX 云。"}),`
`,(0,r.jsx)(s.li,{children:"将灯具用作通知。当门铃响起或洗衣机完成时，让客厅灯光闪烁，这能触及语音播报无法覆盖的人群。"}),`
`,(0,r.jsx)(s.li,{children:"通过在任何支持 Sky 效果的 LIFX 灯具上定时运行该效果，在日出中醒来，或在日落中入眠。"}),`
`,(0,r.jsx)(s.li,{children:"夜间仅使用 LIFX Ceiling 的上照灯或 LIFX Mirror 的背光灯柔和地照亮房间。需要更多光线时再打开另一个组件。"}),`
`,(0,r.jsx)(s.li,{children:"将主题“涂绘”到一组灯具上，让每盏灯显示其中一种颜色。在具有多个分区的灯具（如 Beam 或 Tile）上，主题会跨越各个分区展开。"}),`
`,(0,r.jsx)(s.li,{children:"在夜间（例如凌晨 2 点到 4 点）在 LIFX Clean 灯具上运行 HEV 循环，此时房间无人使用。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"支持的设备",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,r.jsx)(s.p,{children:"该集成支持所有 LIFX 灯具。您能获得哪些功能取决于灯具的能力："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"白色灯具"}),"，如 LIFX White 和 Filament，支持亮度调节，部分型号还支持色温调节。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"彩色灯具"}),"，如 LIFX Color、Mini、GU10、BR30、PAR38 和 Downlight，增加了完整的颜色控制。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"多分区灯具"}),"（multizone）拥有一条可单独控制的分区。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"矩阵灯具"}),"（matrix）拥有一块可单独控制的分区网格。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"LIFX Clean"})," 灯具增加了 HEV LED。HEV 代表",(0,r.jsx)(s.a,{href:"https://www.lifx.com/pages/an-informational-guide-to-hev-disinfection",rel:"noopener noreferrer",target:"_blank",children:"高能可见光"}),"。LIFX 已",(0,r.jsx)(s.a,{href:"https://support.lifx.com/hc/en-us/articles/14509275849623-Using-antibacterial-HEV-on-your-LIFX-Clean",rel:"noopener noreferrer",target:"_blank",children:"测试"}),"其可消除表面上超过 90% 的金黄色葡萄球菌和大肠杆菌，具体取决于距离和时间。让这些 LED 运行一段设定时间称为一次 HEV 循环，或 Clean 循环。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"LIFX Nightvision"})," 灯具增加了红外 LED。"]}),`
`]}),`
`,(0,r.jsx)(d.P,{type:"note",title:"Note",children:(0,r.jsx)(s.p,{children:`
有些灯具有多个版本在售。例如 Candle 和 Downlight 各有彩色版和仅色温版，而且只有部分版本的 Candle 拥有分区网格。Home Assistant 会询问灯具支持哪些功能，因此您只会看到它实际可用的控制项。`})}),`
`,(0,r.jsx)(s.p,{children:"多分区和矩阵灯具支持额外效果，并可将涂绘的主题在其分区上展开。灯具属于哪个类别并不总是显而易见，以下列出："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"多分区"}),"：Beam、Indoor/Outdoor Neon Flex、Lightstrip、Permanent Outdoor、String 和 Z。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"矩阵"}),"：Candle Color、Ceiling、Luna、Mirror、Path、Spot、Tile 和 Tube。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["运行固件 4 或更高版本的矩阵灯具还能运行 Sky 效果。这包括 LIFX Ceiling、Luna、Mirror、E26 Candle 和 E26 Tube，但不包括仍运行固件 3 的矩阵灯具，例如 E12 Candle。有关各类别功能的详细信息，请参阅",(0,r.jsx)(s.a,{href:"#light-effects",children:"灯光效果"}),"和",(0,r.jsx)(s.a,{href:"#themes",children:"主题"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"不支持的设备",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的设备",children:"#"}),"不支持的设备"]}),`
`,(0,r.jsxs)(s.p,{children:["LIFX Switch 不受此集成支持，因为它不使用 LIFX LAN 协议。您可以改用 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/matter.html",children:"Matter"})," 集成或 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/homekit_controller.html",children:"HomeKit Controller"})," 集成将其添加到 Home Assistant。详情请参阅 ",(0,r.jsx)(s.a,{href:"#lifx-switch",children:"LIFX Switch"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 LIFX device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=lifx",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=lifx",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"LIFX"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Host"})}),"：要添加的灯具的主机名或 IP 地址。仅填写此项时，Home Assistant 会询问该地址上应答的灯具它的身份。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Serial number"})}),"：要添加的灯具的十二位序列号，印在灯具本身上，也显示在 LIFX 应用中。仅填写此项时，Home Assistant 会通过广播寻找应答该序列号的灯具，因此灯具必须位于 Home Assistant 可通过广播到达的网络中。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["Home Assistant 会在",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/network.html",children:"网络配置"}),"中启用的每个网络上自动发现 LIFX 灯具。如果某个灯具未被发现，您可以手动添加，输入其主机、序列号或两者。如果两者都留空，Home Assistant 会搜索您的网络，并让您从找到的灯具中选择。"]}),`
`,(0,r.jsx)(s.p,{children:"同时提供两者是最直接的方式，因为 Home Assistant 会直接与该地址通信，无需先搜索灯具。只提供主机适用于您不知道序列号的情况；而当灯具位于 Home Assistant 无法通过广播到达的网络时，这两种方式之一是必需的，因为仅凭序列号只能通过广播来解析。"}),`
`,(0,r.jsxs)(s.h2,{id:"设备名称与区域",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备名称与区域",children:"#"}),"设备名称与区域"]}),`
`,(0,r.jsx)(s.p,{children:"添加 LIFX 设备时，它会以 LIFX 应用中的标签命名，并被放入以其分组命名的区域（area）中。如果尚无该名称的区域，Home Assistant 会创建它。"}),`
`,(0,r.jsxs)(s.h2,{id:"更改灯具的地址",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改灯具的地址",children:"#"}),"更改灯具的地址"]}),`
`,(0,r.jsx)(s.p,{children:"如果灯具的 IP 地址发生变化，Home Assistant 通常会自行获取变更，因为 DHCP、Zeroconf/HomeKit 和广播发现都可以更新已添加灯具的地址。"}),`
`,(0,r.jsxs)(s.p,{children:["要手动更改地址，例如对于位于 Home Assistant 无法通过广播到达的网络中的灯具，请前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，选择 ",(0,r.jsx)(s.strong,{children:"LIFX"}),"，打开灯具旁边的三个点 [mdi:dots-vertical] 菜单，然后选择 ",(0,r.jsx)(s.strong,{children:"Reconfigure"}),"。输入新的主机。Home Assistant 会询问该地址上的灯具它的身份，如果它与您正在重新配置的灯具不同，则会拒绝更改。"]}),`
`,(0,r.jsxs)(s.h2,{id:"支持的功能",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"LIFX"})," 集成提供以下实体（entity）。"]}),`
`,(0,r.jsxs)(s.h3,{id:"灯光",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯光",children:"#"}),"灯光"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"Light"})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"描述"}),"：控制灯具的电源、亮度、颜色和效果。该实体使用设备名称。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"适用于"}),"：所有 LIFX 灯具"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"备注"}),"：颜色、色温和过渡支持取决于型号。多分区或矩阵灯具显示单一颜色，即所有分区的平均值。Home Assistant 无法显示每个分区的颜色。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Uplight"})," 和 ",(0,r.jsx)(s.strong,{children:"Downlight"})]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"描述"}),"：控制 LIFX Ceiling 的两个组件。上照灯照射天花板，下照灯照亮房间。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"适用于"}),"：LIFX Ceiling 灯具"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"备注"}),"：默认禁用。请参阅 ",(0,r.jsx)(s.a,{href:"#ceiling-and-mirror-components",children:"Ceiling 和 Mirror 组件"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Front"})," 和 ",(0,r.jsx)(s.strong,{children:"Back"})]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"描述"}),"：控制 LIFX Mirror 的两个组件。前灯是围绕镜面玻璃、朝向房间的光环。背光灯照亮镜子后面的墙壁。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"适用于"}),"：LIFX Mirror 灯具"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"备注"}),"：默认禁用。请参阅 ",(0,r.jsx)(s.a,{href:"#ceiling-and-mirror-components",children:"Ceiling 和 Mirror 组件"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h4,{id:"ceiling-和-mirror-组件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ceiling-和-mirror-组件",children:"#"}),"Ceiling 和 Mirror 组件"]}),`
`,(0,r.jsx)(s.p,{children:"默认情况下，LIFX Ceiling 和 LIFX Mirror 各显示为一盏灯。它们各自还有两个可以单独启用和控制的组件。主灯实体始终控制整盏灯。启用或禁用一个组件的灯实体会对另一个组件产生相同效果。Home Assistant 在控制一个组件时需要知道另一个组件的状态，例如决定关闭其中一个时是否应关闭整盏灯的电源。禁用主灯实体也会禁用其组件，启用一个组件也会启用主灯实体。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"关闭一个组件不会影响另一个。如果一个组件已关闭而另一个被关闭，主灯实体将改为断电。"}),`
`,(0,r.jsx)(s.li,{children:"Home Assistant 会尝试以组件关闭时的颜色和亮度将其重新打开，即使重启后也是如此。这并不总是可行。如果期间在 LIFX 应用中更改了颜色，组件将以新颜色打开。如果 Home Assistant 不知道亮度，它会使用另一个组件的亮度。如果这也无法实现，它会将组件设置为 80% 亮度。"}),`
`,(0,r.jsx)(s.li,{children:"我们建议使用 Home Assistant 来开关组件，因为它在关闭组件时会保存组件的颜色和亮度。这使组件更有可能以原样重新打开。"}),`
`,(0,r.jsx)(s.li,{children:"组件无法运行效果。请在主灯实体上启动效果，效果会作用于整盏灯。"}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"按钮",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"Identify"})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"描述"}),"：让灯具以最大亮度闪烁三次，然后恢复到之前的状态。如果灯具处于关闭状态，会在闪烁期间打开，之后再次关闭。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"适用于"}),"：所有 LIFX 灯具"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"Restart"})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"描述"}),"：以与物理断电重启相同的方式重启灯具。这是让灯具请求新 DHCP 租约的好方法。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"适用于"}),"：所有 LIFX 灯具"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"两个按钮都是配置实体。"}),`
`,(0,r.jsxs)(s.h3,{id:"选择器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择器",children:"#"}),"选择器"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"Infrared brightness"})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"描述"}),"：设置可见亮度较低时红外 LED 的运行亮度。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"选项"}),"：",(0,r.jsx)(s.code,{children:"Disabled"}),"、",(0,r.jsx)(s.code,{children:"25%"}),"、",(0,r.jsx)(s.code,{children:"50%"})," 或 ",(0,r.jsx)(s.code,{children:"100%"})]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"适用于"}),"：LIFX Nightvision 灯具"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"备注"}),"：配置实体。在自动化或脚本中，使用 ",(0,r.jsx)(s.a,{href:"/home-assistant/actions/select.select_option/index.html",children:(0,r.jsx)(s.strong,{children:"Select option"})})," 动作（action）来更改它。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"Mood"})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"描述"}),"：以 LIFX 应用的方式将应用中的某个 Mood 应用到灯具。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"选项"}),"：任何",(0,r.jsx)(s.a,{href:"#themes",children:"可用主题"}),"，以类别和名称显示"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"适用于"}),"：多分区和矩阵灯具"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"备注"}),"：配置实体。它会显示 Home Assistant 通过此选择器或 ",(0,r.jsx)(s.a,{href:"/home-assistant/actions/lifx.set_mood/index.html",children:(0,r.jsx)(s.strong,{children:"Set mood"})})," 动作应用的 Mood，只要灯具仍显示它。对灯具的任何更改（包括亮度）都会将其设为未知，启动或停止效果也是如此。在 Move 效果运行期间应用 Mood 时它也会保持未知，即使 Move 继续使用该 Mood。Home Assistant 重启后它也是未知的，并且不会跟随在 LIFX 应用中选择的 Mood。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"Theme"})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"描述"}),"：将内置主题之一涂绘到灯具上。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"选项"}),"：任何",(0,r.jsx)(s.a,{href:"#themes",children:"可用主题"}),"，以类别和名称显示。列表还保留",(0,r.jsx)(s.a,{href:"#themes",children:"已重命名的主题"}),"，它们涂绘的是其对应的新主题。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"适用于"}),"：多分区和矩阵灯具"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"备注"}),"：配置实体。它会显示 Home Assistant 通过此选择器、",(0,r.jsx)(s.a,{href:"/home-assistant/actions/lifx.paint_theme/index.html",children:(0,r.jsx)(s.strong,{children:"Paint theme"})})," 动作或 Morph 效果涂绘的主题，只要灯具仍显示它。它在与 ",(0,r.jsx)(s.strong,{children:"Mood"})," 相同的情况下变为未知，在 Move 效果运行期间也是如此，即使 Move 是以主题启动的。应用 Mood 会将其设为未知，涂绘主题会将 ",(0,r.jsx)(s.strong,{children:"Mood"})," 设为未知。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"RSSI"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"描述"}),"：报告灯具当前的 Wi-Fi 信号强度。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"适用于"}),"：所有 LIFX 灯具"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"备注"}),"：诊断实体，",(0,r.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"。要使用它，请先启用该实体。Home Assistant 仅在实体启用时才向灯具询问信号强度，从而在每次更新时节省一次请求。单位取决于灯具的固件。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"二元传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二元传感器",children:"#"}),"二元传感器"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Clean cycle"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"描述"}),"：指示当前是否正在运行 HEV 循环。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"适用于"}),"：LIFX Clean 灯具"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"备注"}),"：诊断实体。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"灯光效果",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯光效果",children:"#"}),"灯光效果"]}),`
`,(0,r.jsx)(s.p,{children:"LIFX 灯具可以运行动画效果。有些效果由 Home Assistant 生成并发送到灯具，另一些则在灯具自身的固件上运行。"}),`
`,(0,r.jsx)(s.p,{children:"灯具提供哪些效果取决于其类型："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"白色灯具：Pulse 和 Stop。"}),`
`,(0,r.jsx)(s.li,{children:"彩色灯具：Color loop、Pulse 和 Stop。"}),`
`,(0,r.jsx)(s.li,{children:"多分区灯具，如 LIFX Z、Beam 和 Neon Flex：Color loop、Move、Pulse 和 Stop。"}),`
`,(0,r.jsx)(s.li,{children:"矩阵灯具，如 LIFX Ceiling、Tile、Candle、Path 和 Tube：Color loop、Flame、Morph、Pulse 和 Stop，运行固件 4 或更高版本的灯具还支持 Sky。"}),`
`,(0,r.jsxs)(s.li,{children:["LIFX Mirror：矩阵灯具提供的所有效果，外加 ",(0,r.jsx)(s.a,{href:"/home-assistant/actions/lifx.effect_colorsweep/index.html",children:"Color sweep"}),"。LIFX 应用将此效果作为 ",(0,r.jsx)(s.strong,{children:"Makeup Check"})," 提供，即 Mirror 的 ",(0,r.jsx)(s.strong,{children:"FX"})," 按钮的默认动作。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["LIFX 手机应用将 Sky 效果拆分为三个独立效果：",(0,r.jsx)(s.strong,{children:"Clouds"}),"、",(0,r.jsx)(s.strong,{children:"Sunrise"})," 和 ",(0,r.jsx)(s.strong,{children:"Sunset"}),"。在 Home Assistant 中，它们是一个带有 ",(0,r.jsx)(s.strong,{children:"Sky type"})," 选项的动作。"]}),`
`,(0,r.jsxs)(s.p,{children:["要以默认设置启动效果，请使用 ",(0,r.jsx)(s.a,{href:"/home-assistant/actions/light.turn_on/index.html",children:(0,r.jsx)(s.strong,{children:"Turn on light"})})," 动作的 ",(0,r.jsx)(s.strong,{children:"Effect"})," 选项："]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Start a LIFX pulse effect"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.office_motion"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: light.turn_on"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          - light.office"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          - light.kitchen"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        effect: effect_pulse"})})]})})}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["要控制效果的外观，请改用其专用动作。每个动作都在",(0,r.jsx)(s.a,{href:"#list-of-actions",children:"动作列表"}),"中说明。"]}),`
`,(0,r.jsxs)(s.p,{children:["无论灯具处于开启还是关闭状态，固件效果都可以启动和停止。默认情况下，启动效果会打开灯具。将 ",(0,r.jsx)(s.strong,{children:"Power on"})," 设置为 false 可保持电源状态不变。"]}),`
`,(0,r.jsxs)(s.h3,{id:"主题",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主题",children:"#"}),"主题"]}),`
`,(0,r.jsx)(s.p,{children:"该集成包含 369 个预定义主题。除 Library 外的每个类别都与 LIFX 应用中的类别对应，并包含相同的主题。Library 主题是 LIFX 应用中没有的额外主题。"}),`
`,(0,r.jsxs)(s.p,{children:["可以使用 ",(0,r.jsx)(s.a,{href:"/home-assistant/actions/lifx.paint_theme/index.html",children:(0,r.jsx)(s.strong,{children:"Paint theme"})})," 动作将主题涂绘到任何 LIFX 灯具上。多分区或矩阵灯具会将主题在其分区上展开，而单分区灯具会从主题中随机选取一种颜色。"]}),`
`,(0,r.jsxs)(s.p,{children:["您也可以在启动 ",(0,r.jsx)(s.a,{href:"/home-assistant/actions/lifx.effect_move/index.html",children:(0,r.jsx)(s.strong,{children:"Move 效果"})}),"或 ",(0,r.jsx)(s.a,{href:"/home-assistant/actions/lifx.effect_morph/index.html",children:(0,r.jsx)(s.strong,{children:"Morph 效果"})}),"时设置主题。要从设备页面手动应用主题，请使用多分区和矩阵灯具具有的 ",(0,r.jsx)(s.strong,{children:"Theme"})," 选择实体。"]}),`
`,(0,r.jsxs)(s.p,{children:["这些主题同时兼作 LIFX 应用的 Moods。",(0,r.jsx)(s.a,{href:"/home-assistant/actions/lifx.set_mood/index.html",children:(0,r.jsx)(s.strong,{children:"Set mood"})})," 动作和 ",(0,r.jsx)(s.strong,{children:"Mood"})," 选择器以 LIFX 应用的方式应用主题，而 ",(0,r.jsx)(s.strong,{children:"Paint theme"})," 则保持 Home Assistant 自己的安排。每个主题下拉菜单都以类别和名称显示每个主题，例如 ",(0,r.jsx)(s.strong,{children:"Moods > Dream"}),"。"]}),`
`,(0,r.jsx)(s.p,{children:"以下主题可用："}),`

















































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"类别"}),(0,r.jsx)(s.th,{children:"主题"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Moods"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"blissful"}),", ",(0,r.jsx)(s.code,{children:"cheerful"}),", ",(0,r.jsx)(s.code,{children:"dream"}),", ",(0,r.jsx)(s.code,{children:"energizing"}),", ",(0,r.jsx)(s.code,{children:"focus"}),", ",(0,r.jsx)(s.code,{children:"gentle"}),", ",(0,r.jsx)(s.code,{children:"mellow"}),", ",(0,r.jsx)(s.code,{children:"peaceful"}),", ",(0,r.jsx)(s.code,{children:"powerful"}),", ",(0,r.jsx)(s.code,{children:"pride"}),", ",(0,r.jsx)(s.code,{children:"romance"}),", ",(0,r.jsx)(s.code,{children:"sleepy"}),", ",(0,r.jsx)(s.code,{children:"soothing"}),", ",(0,r.jsx)(s.code,{children:"tranquil"}),", ",(0,r.jsx)(s.code,{children:"warming"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Nature"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"aurora"}),", ",(0,r.jsx)(s.code,{children:"beach"}),", ",(0,r.jsx)(s.code,{children:"clouds"}),", ",(0,r.jsx)(s.code,{children:"coral_reef"}),", ",(0,r.jsx)(s.code,{children:"forrest"}),", ",(0,r.jsx)(s.code,{children:"ocean"}),", ",(0,r.jsx)(s.code,{children:"outback"}),", ",(0,r.jsx)(s.code,{children:"storm_front"}),", ",(0,r.jsx)(s.code,{children:"summer_dusk"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Holidays"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"calaveras"}),", ",(0,r.jsx)(s.code,{children:"canada_day"}),", ",(0,r.jsx)(s.code,{children:"christmas"}),", ",(0,r.jsx)(s.code,{children:"diwali"}),", ",(0,r.jsx)(s.code,{children:"festive"}),", ",(0,r.jsx)(s.code,{children:"fireworks_finale"}),", ",(0,r.jsx)(s.code,{children:"halloween"}),", ",(0,r.jsx)(s.code,{children:"hanukkah"}),", ",(0,r.jsx)(s.code,{children:"independence"}),", ",(0,r.jsx)(s.code,{children:"kwanzaa"}),", ",(0,r.jsx)(s.code,{children:"memorial_day"}),", ",(0,r.jsx)(s.code,{children:"oktoberfest"}),", ",(0,r.jsx)(s.code,{children:"ramadan"}),", ",(0,r.jsx)(s.code,{children:"st_patricks_day"}),", ",(0,r.jsx)(s.code,{children:"thanksgiving"}),", ",(0,r.jsx)(s.code,{children:"valentines"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Music"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"classic_rock"}),", ",(0,r.jsx)(s.code,{children:"classical"}),", ",(0,r.jsx)(s.code,{children:"dance_pop"}),", ",(0,r.jsx)(s.code,{children:"disco"}),", ",(0,r.jsx)(s.code,{children:"funk"}),", ",(0,r.jsx)(s.code,{children:"garage_rock"}),", ",(0,r.jsx)(s.code,{children:"hip_hop_rap"}),", ",(0,r.jsx)(s.code,{children:"indie_pop"}),", ",(0,r.jsx)(s.code,{children:"jazz"}),", ",(0,r.jsx)(s.code,{children:"lo_fi"}),", ",(0,r.jsx)(s.code,{children:"pop"}),", ",(0,r.jsx)(s.code,{children:"psychedelic_rock"}),", ",(0,r.jsx)(s.code,{children:"punk"}),", ",(0,r.jsx)(s.code,{children:"synthwave"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Space"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"earth"}),", ",(0,r.jsx)(s.code,{children:"jupiter"}),", ",(0,r.jsx)(s.code,{children:"mars"}),", ",(0,r.jsx)(s.code,{children:"mercury"}),", ",(0,r.jsx)(s.code,{children:"moon"}),", ",(0,r.jsx)(s.code,{children:"neptune"}),", ",(0,r.jsx)(s.code,{children:"pluto"}),", ",(0,r.jsx)(s.code,{children:"saturn"}),", ",(0,r.jsx)(s.code,{children:"sun"}),", ",(0,r.jsx)(s.code,{children:"uranus"}),", ",(0,r.jsx)(s.code,{children:"venus"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Play"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"exciting"}),", ",(0,r.jsx)(s.code,{children:"fantasy"}),", ",(0,r.jsx)(s.code,{children:"party"}),", ",(0,r.jsx)(s.code,{children:"sci_fi"}),", ",(0,r.jsx)(s.code,{children:"spacey"}),", ",(0,r.jsx)(s.code,{children:"stardust"}),", ",(0,r.jsx)(s.code,{children:"zombie"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Art Series"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"bijutsukai"}),", ",(0,r.jsx)(s.code,{children:"gauguin"}),", ",(0,r.jsx)(s.code,{children:"hokusai"}),", ",(0,r.jsx)(s.code,{children:"kandinsky"}),", ",(0,r.jsx)(s.code,{children:"klimt"}),", ",(0,r.jsx)(s.code,{children:"marc"}),", ",(0,r.jsx)(s.code,{children:"matisse"}),", ",(0,r.jsx)(s.code,{children:"mondrian"}),", ",(0,r.jsx)(s.code,{children:"monet"}),", ",(0,r.jsx)(s.code,{children:"munch"}),", ",(0,r.jsx)(s.code,{children:"rousseau"}),", ",(0,r.jsx)(s.code,{children:"van_gogh"}),", ",(0,r.jsx)(s.code,{children:"vermeer"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Worldly"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"afghanistan"}),", ",(0,r.jsx)(s.code,{children:"albania"}),", ",(0,r.jsx)(s.code,{children:"algeria"}),", ",(0,r.jsx)(s.code,{children:"andorra"}),", ",(0,r.jsx)(s.code,{children:"angola"}),", ",(0,r.jsx)(s.code,{children:"antigua_and_barbuda"}),", ",(0,r.jsx)(s.code,{children:"argentina"}),", ",(0,r.jsx)(s.code,{children:"armenia"}),", ",(0,r.jsx)(s.code,{children:"australia"}),", ",(0,r.jsx)(s.code,{children:"austria"}),", ",(0,r.jsx)(s.code,{children:"azerbaijan"}),", ",(0,r.jsx)(s.code,{children:"bahamas"}),", ",(0,r.jsx)(s.code,{children:"bahrain"}),", ",(0,r.jsx)(s.code,{children:"bangladesh"}),", ",(0,r.jsx)(s.code,{children:"barbados"}),", ",(0,r.jsx)(s.code,{children:"belarus"}),", ",(0,r.jsx)(s.code,{children:"belgium"}),", ",(0,r.jsx)(s.code,{children:"belize"}),", ",(0,r.jsx)(s.code,{children:"benin"}),", ",(0,r.jsx)(s.code,{children:"bhutan"}),", ",(0,r.jsx)(s.code,{children:"bolivia"}),", ",(0,r.jsx)(s.code,{children:"bosnia_and_herzegovina"}),", ",(0,r.jsx)(s.code,{children:"botswana"}),", ",(0,r.jsx)(s.code,{children:"brazil"}),", ",(0,r.jsx)(s.code,{children:"brunei"}),", ",(0,r.jsx)(s.code,{children:"bulgaria"}),", ",(0,r.jsx)(s.code,{children:"burkina_faso"}),", ",(0,r.jsx)(s.code,{children:"burundi"}),", ",(0,r.jsx)(s.code,{children:"cabo_verde"}),", ",(0,r.jsx)(s.code,{children:"cambodia"}),", ",(0,r.jsx)(s.code,{children:"cameroon"}),", ",(0,r.jsx)(s.code,{children:"canada"}),", ",(0,r.jsx)(s.code,{children:"central_african_republic"}),", ",(0,r.jsx)(s.code,{children:"chad"}),", ",(0,r.jsx)(s.code,{children:"chile"}),", ",(0,r.jsx)(s.code,{children:"china"}),", ",(0,r.jsx)(s.code,{children:"colombia"}),", ",(0,r.jsx)(s.code,{children:"comoros"}),", ",(0,r.jsx)(s.code,{children:"costa_rica"}),", ",(0,r.jsx)(s.code,{children:"cote_divoire"}),", ",(0,r.jsx)(s.code,{children:"croatia"}),", ",(0,r.jsx)(s.code,{children:"cuba"}),", ",(0,r.jsx)(s.code,{children:"curacao"}),", ",(0,r.jsx)(s.code,{children:"cyprus"}),", ",(0,r.jsx)(s.code,{children:"czechia"}),", ",(0,r.jsx)(s.code,{children:"denmark"}),", ",(0,r.jsx)(s.code,{children:"djibouti"}),", ",(0,r.jsx)(s.code,{children:"dominica"}),", ",(0,r.jsx)(s.code,{children:"dominican_republic"}),", ",(0,r.jsx)(s.code,{children:"dr_congo"}),", ",(0,r.jsx)(s.code,{children:"ecuador"}),", ",(0,r.jsx)(s.code,{children:"egypt"}),", ",(0,r.jsx)(s.code,{children:"el_salvador"}),", ",(0,r.jsx)(s.code,{children:"england"}),", ",(0,r.jsx)(s.code,{children:"equatorial_guinea"}),", ",(0,r.jsx)(s.code,{children:"eritrea"}),", ",(0,r.jsx)(s.code,{children:"estonia"}),", ",(0,r.jsx)(s.code,{children:"eswatini"}),", ",(0,r.jsx)(s.code,{children:"ethiopia"}),", ",(0,r.jsx)(s.code,{children:"european_union"}),", ",(0,r.jsx)(s.code,{children:"fiji"}),", ",(0,r.jsx)(s.code,{children:"finland"}),", ",(0,r.jsx)(s.code,{children:"france"}),", ",(0,r.jsx)(s.code,{children:"gabon"}),", ",(0,r.jsx)(s.code,{children:"gambia"}),", ",(0,r.jsx)(s.code,{children:"georgia"}),", ",(0,r.jsx)(s.code,{children:"germany"}),", ",(0,r.jsx)(s.code,{children:"ghana"}),", ",(0,r.jsx)(s.code,{children:"greece"}),", ",(0,r.jsx)(s.code,{children:"grenada"}),", ",(0,r.jsx)(s.code,{children:"guatemala"}),", ",(0,r.jsx)(s.code,{children:"guinea"}),", ",(0,r.jsx)(s.code,{children:"guinea_bissau"}),", ",(0,r.jsx)(s.code,{children:"guyana"}),", ",(0,r.jsx)(s.code,{children:"haiti"}),", ",(0,r.jsx)(s.code,{children:"honduras"}),", ",(0,r.jsx)(s.code,{children:"hong_kong"}),", ",(0,r.jsx)(s.code,{children:"hungary"}),", ",(0,r.jsx)(s.code,{children:"iceland"}),", ",(0,r.jsx)(s.code,{children:"india"}),", ",(0,r.jsx)(s.code,{children:"indonesia"}),", ",(0,r.jsx)(s.code,{children:"iran"}),", ",(0,r.jsx)(s.code,{children:"iraq"}),", ",(0,r.jsx)(s.code,{children:"israel"}),", ",(0,r.jsx)(s.code,{children:"italy"}),", ",(0,r.jsx)(s.code,{children:"jamaica"}),", ",(0,r.jsx)(s.code,{children:"japan"}),", ",(0,r.jsx)(s.code,{children:"jordan"}),", ",(0,r.jsx)(s.code,{children:"kazakhstan"}),", ",(0,r.jsx)(s.code,{children:"kenya"}),", ",(0,r.jsx)(s.code,{children:"kiribati"}),", ",(0,r.jsx)(s.code,{children:"kosovo"}),", ",(0,r.jsx)(s.code,{children:"kuwait"}),", ",(0,r.jsx)(s.code,{children:"kyrgyzstan"}),", ",(0,r.jsx)(s.code,{children:"laos"}),", ",(0,r.jsx)(s.code,{children:"latvia"}),", ",(0,r.jsx)(s.code,{children:"lebanon"}),", ",(0,r.jsx)(s.code,{children:"lesotho"}),", ",(0,r.jsx)(s.code,{children:"liberia"}),", ",(0,r.jsx)(s.code,{children:"libya"}),", ",(0,r.jsx)(s.code,{children:"liechtenstein"}),", ",(0,r.jsx)(s.code,{children:"lithuania"}),", ",(0,r.jsx)(s.code,{children:"luxembourg"}),", ",(0,r.jsx)(s.code,{children:"madagascar"}),", ",(0,r.jsx)(s.code,{children:"malawi"}),", ",(0,r.jsx)(s.code,{children:"malaysia"}),", ",(0,r.jsx)(s.code,{children:"maldives"}),", ",(0,r.jsx)(s.code,{children:"mali"}),", ",(0,r.jsx)(s.code,{children:"malta"}),", ",(0,r.jsx)(s.code,{children:"marshall_islands"}),", ",(0,r.jsx)(s.code,{children:"mauritania"}),", ",(0,r.jsx)(s.code,{children:"mauritius"}),", ",(0,r.jsx)(s.code,{children:"mexico"}),", ",(0,r.jsx)(s.code,{children:"micronesia"}),", ",(0,r.jsx)(s.code,{children:"moldova"}),", ",(0,r.jsx)(s.code,{children:"monaco"}),", ",(0,r.jsx)(s.code,{children:"mongolia"}),", ",(0,r.jsx)(s.code,{children:"montenegro"}),", ",(0,r.jsx)(s.code,{children:"morocco"}),", ",(0,r.jsx)(s.code,{children:"mozambique"}),", ",(0,r.jsx)(s.code,{children:"myanmar"}),", ",(0,r.jsx)(s.code,{children:"namibia"}),", ",(0,r.jsx)(s.code,{children:"nauru"}),", ",(0,r.jsx)(s.code,{children:"nepal"}),", ",(0,r.jsx)(s.code,{children:"netherlands"}),", ",(0,r.jsx)(s.code,{children:"new_zealand"}),", ",(0,r.jsx)(s.code,{children:"nicaragua"}),", ",(0,r.jsx)(s.code,{children:"niger"}),", ",(0,r.jsx)(s.code,{children:"nigeria"}),", ",(0,r.jsx)(s.code,{children:"north_korea"}),", ",(0,r.jsx)(s.code,{children:"north_macedonia"}),", ",(0,r.jsx)(s.code,{children:"northern_ireland"}),", ",(0,r.jsx)(s.code,{children:"norway"}),", ",(0,r.jsx)(s.code,{children:"oman"}),", ",(0,r.jsx)(s.code,{children:"pakistan"}),", ",(0,r.jsx)(s.code,{children:"palau"}),", ",(0,r.jsx)(s.code,{children:"palestine"}),", ",(0,r.jsx)(s.code,{children:"panama"}),", ",(0,r.jsx)(s.code,{children:"papua_new_guinea"}),", ",(0,r.jsx)(s.code,{children:"paraguay"}),", ",(0,r.jsx)(s.code,{children:"peru"}),", ",(0,r.jsx)(s.code,{children:"philippines"}),", ",(0,r.jsx)(s.code,{children:"poland"}),", ",(0,r.jsx)(s.code,{children:"portugal"}),", ",(0,r.jsx)(s.code,{children:"puerto_rico"}),", ",(0,r.jsx)(s.code,{children:"qatar"}),", ",(0,r.jsx)(s.code,{children:"republic_of_ireland"}),", ",(0,r.jsx)(s.code,{children:"republic_of_the_congo"}),", ",(0,r.jsx)(s.code,{children:"romania"}),", ",(0,r.jsx)(s.code,{children:"russia"}),", ",(0,r.jsx)(s.code,{children:"rwanda"}),", ",(0,r.jsx)(s.code,{children:"saint_kitts_and_nevis"}),", ",(0,r.jsx)(s.code,{children:"saint_lucia"}),", ",(0,r.jsx)(s.code,{children:"saint_vincent_and_the_grenadines"}),", ",(0,r.jsx)(s.code,{children:"samoa"}),", ",(0,r.jsx)(s.code,{children:"san_marino"}),", ",(0,r.jsx)(s.code,{children:"sao_tome_and_principe"}),", ",(0,r.jsx)(s.code,{children:"saudi_arabia"}),", ",(0,r.jsx)(s.code,{children:"scotland"}),", ",(0,r.jsx)(s.code,{children:"senegal"}),", ",(0,r.jsx)(s.code,{children:"serbia"}),", ",(0,r.jsx)(s.code,{children:"seychelles"}),", ",(0,r.jsx)(s.code,{children:"sierra_leone"}),", ",(0,r.jsx)(s.code,{children:"singapore"}),", ",(0,r.jsx)(s.code,{children:"slovakia"}),", ",(0,r.jsx)(s.code,{children:"slovenia"}),", ",(0,r.jsx)(s.code,{children:"solomon_islands"}),", ",(0,r.jsx)(s.code,{children:"somalia"}),", ",(0,r.jsx)(s.code,{children:"south_africa"}),", ",(0,r.jsx)(s.code,{children:"south_korea"}),", ",(0,r.jsx)(s.code,{children:"south_sudan"}),", ",(0,r.jsx)(s.code,{children:"spain"}),", ",(0,r.jsx)(s.code,{children:"sri_lanka"}),", ",(0,r.jsx)(s.code,{children:"sudan"}),", ",(0,r.jsx)(s.code,{children:"suriname"}),", ",(0,r.jsx)(s.code,{children:"sweden"}),", ",(0,r.jsx)(s.code,{children:"switzerland"}),", ",(0,r.jsx)(s.code,{children:"syria"}),", ",(0,r.jsx)(s.code,{children:"taiwan"}),", ",(0,r.jsx)(s.code,{children:"tajikistan"}),", ",(0,r.jsx)(s.code,{children:"tanzania"}),", ",(0,r.jsx)(s.code,{children:"thailand"}),", ",(0,r.jsx)(s.code,{children:"timor_leste"}),", ",(0,r.jsx)(s.code,{children:"togo"}),", ",(0,r.jsx)(s.code,{children:"tonga"}),", ",(0,r.jsx)(s.code,{children:"trinidad_and_tobago"}),", ",(0,r.jsx)(s.code,{children:"tunisia"}),", ",(0,r.jsx)(s.code,{children:"turkiye"}),", ",(0,r.jsx)(s.code,{children:"turkmenistan"}),", ",(0,r.jsx)(s.code,{children:"tuvalu"}),", ",(0,r.jsx)(s.code,{children:"uganda"}),", ",(0,r.jsx)(s.code,{children:"ukraine"}),", ",(0,r.jsx)(s.code,{children:"united_arab_emirates"}),", ",(0,r.jsx)(s.code,{children:"united_kingdom"}),", ",(0,r.jsx)(s.code,{children:"uruguay"}),", ",(0,r.jsx)(s.code,{children:"usa"}),", ",(0,r.jsx)(s.code,{children:"uzbekistan"}),", ",(0,r.jsx)(s.code,{children:"vanuatu"}),", ",(0,r.jsx)(s.code,{children:"vatican_city"}),", ",(0,r.jsx)(s.code,{children:"venezuela"}),", ",(0,r.jsx)(s.code,{children:"vietnam"}),", ",(0,r.jsx)(s.code,{children:"wales"}),", ",(0,r.jsx)(s.code,{children:"yemen"}),", ",(0,r.jsx)(s.code,{children:"zambia"}),", ",(0,r.jsx)(s.code,{children:"zimbabwe"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Archives"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"arlington"}),", ",(0,r.jsx)(s.code,{children:"autumn_table"}),", ",(0,r.jsx)(s.code,{children:"baubles"}),", ",(0,r.jsx)(s.code,{children:"be_my_valentine"}),", ",(0,r.jsx)(s.code,{children:"bedroom_glow_up"}),", ",(0,r.jsx)(s.code,{children:"blood_moon"}),", ",(0,r.jsx)(s.code,{children:"bloodlust"}),", ",(0,r.jsx)(s.code,{children:"book_of_the_dead"}),", ",(0,r.jsx)(s.code,{children:"candy_cane"}),", ",(0,r.jsx)(s.code,{children:"candy_cane_twist"}),", ",(0,r.jsx)(s.code,{children:"cranberry_harvest"}),", ",(0,r.jsx)(s.code,{children:"crystal_twist"}),", ",(0,r.jsx)(s.code,{children:"deck_the_halls"}),", ",(0,r.jsx)(s.code,{children:"dinner_for_two"}),", ",(0,r.jsx)(s.code,{children:"eternal"}),", ",(0,r.jsx)(s.code,{children:"extraterrestrial"}),", ",(0,r.jsx)(s.code,{children:"fall"}),", ",(0,r.jsx)(s.code,{children:"fright_night"}),", ",(0,r.jsx)(s.code,{children:"ghostly"}),", ",(0,r.jsx)(s.code,{children:"gold_star"}),", ",(0,r.jsx)(s.code,{children:"graveyard_chill"}),", ",(0,r.jsx)(s.code,{children:"haunted_fog"}),", ",(0,r.jsx)(s.code,{children:"leprechaun_treasure"}),", ",(0,r.jsx)(s.code,{children:"lucky_shamrock"}),", ",(0,r.jsx)(s.code,{children:"menorah"}),", ",(0,r.jsx)(s.code,{children:"midnight_shadows"}),", ",(0,r.jsx)(s.code,{children:"mistletoe"}),", ",(0,r.jsx)(s.code,{children:"molly_malone"}),", ",(0,r.jsx)(s.code,{children:"movie_night_romance"}),", ",(0,r.jsx)(s.code,{children:"old_glory"}),", ",(0,r.jsx)(s.code,{children:"parade"}),", ",(0,r.jsx)(s.code,{children:"paranormal"}),", ",(0,r.jsx)(s.code,{children:"pine_glow"}),", ",(0,r.jsx)(s.code,{children:"poppy"}),", ",(0,r.jsx)(s.code,{children:"pumpkin_glow"}),", ",(0,r.jsx)(s.code,{children:"pumpkin_party"}),", ",(0,r.jsx)(s.code,{children:"pumpkin_spice"}),", ",(0,r.jsx)(s.code,{children:"redrum"}),", ",(0,r.jsx)(s.code,{children:"sage_and_cedar"}),", ",(0,r.jsx)(s.code,{children:"santas_candy"}),", ",(0,r.jsx)(s.code,{children:"santas_workshop"}),", ",(0,r.jsx)(s.code,{children:"scream_queen"}),", ",(0,r.jsx)(s.code,{children:"self_care_sanctuary"}),", ",(0,r.jsx)(s.code,{children:"slasher"}),", ",(0,r.jsx)(s.code,{children:"snake_banisher"}),", ",(0,r.jsx)(s.code,{children:"snowflake"}),", ",(0,r.jsx)(s.code,{children:"spiders_lair"}),", ",(0,r.jsx)(s.code,{children:"taps"}),", ",(0,r.jsx)(s.code,{children:"the_tricolour"}),", ",(0,r.jsx)(s.code,{children:"toxic_cauldron"}),", ",(0,r.jsx)(s.code,{children:"turkey_dinner"}),", ",(0,r.jsx)(s.code,{children:"vampires_den"}),", ",(0,r.jsx)(s.code,{children:"warm_ember"}),", ",(0,r.jsx)(s.code,{children:"whats_the_craic"}),", ",(0,r.jsx)(s.code,{children:"wheat_glow"}),", ",(0,r.jsx)(s.code,{children:"winter_night"}),", ",(0,r.jsx)(s.code,{children:"winter_wonderland"}),", ",(0,r.jsx)(s.code,{children:"witchs_ritual"}),", ",(0,r.jsx)(s.code,{children:"witchy"}),", ",(0,r.jsx)(s.code,{children:"zombie_apocalypse"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Library"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"arctic"}),", ",(0,r.jsx)(s.code,{children:"autumn"}),", ",(0,r.jsx)(s.code,{children:"bias_lighting"}),", ",(0,r.jsx)(s.code,{children:"cherry_blossom"}),", ",(0,r.jsx)(s.code,{children:"cyberpunk"}),", ",(0,r.jsx)(s.code,{children:"deep_sea"}),", ",(0,r.jsx)(s.code,{children:"desert"}),", ",(0,r.jsx)(s.code,{children:"epic"}),", ",(0,r.jsx)(s.code,{children:"evening"}),", ",(0,r.jsx)(s.code,{children:"galaxy"}),", ",(0,r.jsx)(s.code,{children:"hygge"}),", ",(0,r.jsx)(s.code,{children:"neon"}),", ",(0,r.jsx)(s.code,{children:"relaxing"}),", ",(0,r.jsx)(s.code,{children:"serene"}),", ",(0,r.jsx)(s.code,{children:"sports"}),", ",(0,r.jsx)(s.code,{children:"spring"}),", ",(0,r.jsx)(s.code,{children:"tropical"}),", ",(0,r.jsx)(s.code,{children:"vaporwave"}),", ",(0,r.jsx)(s.code,{children:"water"})]})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"为与 LIFX 应用保持一致，一些主题已被重命名或停用。旧名称仍然有效，因此现有自动化会继续运行，但新内容请使用替代名称："}),`

























































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"主题"}),(0,r.jsx)(s.th,{children:"改用"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"aurora_borealis"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"aurora"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"energising"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"energizing"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"fire"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"warm_ember"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"focusing"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"gentle"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"forest"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"forrest"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"holly"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"christmas"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"intense"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"fantasy"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"love"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"romance"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"proud"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"pride"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"pumpkin"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"pumpkin_spice"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"santa"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"candy_cane"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"shamrock"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"st_patricks_day"})})]})]})]}),`
`,(0,r.jsxs)(s.h2,{id:"动作列表",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"lifx-自动化示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#lifx-自动化示例",children:"#"}),"LIFX 自动化示例"]}),`
`,(0,r.jsx)(s.p,{children:"以下是一些使用 LIFX 集成所提供动作的自动化示例："}),`
`,(0,r.jsx)(d.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,r.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,r.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,r.jsx)(s.kbd,{children:"Cmd"}),"+",(0,r.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,r.jsxs)(s.h3,{id:"自动化按门铃时闪烁灯光",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化按门铃时闪烁灯光",children:"#"}),"自动化：按门铃时闪烁灯光"]}),`
`,(0,r.jsx)(s.p,{children:"让客厅灯光脉冲闪烁几次，这样即使把门铃声音调低，你也能注意到有人按门铃。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"触发器"}),`：状态改变
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"实体"}),"：门铃传感器"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"到"}),"：On"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"动作"}),`：LIFX: Pulse effect
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"目标"}),"：客厅（",(0,r.jsx)(s.code,{children:"light.living_room"}),"）"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"模式"}),"：Breathe"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"颜色名称"}),"：",(0,r.jsx)(s.code,{children:"white"})]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"循环次数"}),"：",(0,r.jsx)(s.code,{children:"3"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"使用蓝图即可选择传感器、灯光和闪烁颜色，无需编写任何 YAML。"}),`
`,(0,r.jsxs)(s.h3,{id:"自动化傍晚在天花板灯上显示天空场景",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化傍晚在天花板灯上显示天空场景",children:"#"}),"自动化：傍晚在天花板灯上显示天空场景"]}),`
`,(0,r.jsxs)(s.p,{children:["在日落时，在 LIFX Ceiling 灯上启动 Sky 效果，使用缓慢的日落场景。之后若要让灯光恢复正常控制，请使用 ",(0,r.jsx)(s.a,{href:"/home-assistant/actions/lifx.effect_stop/index.html",children:(0,r.jsx)(s.strong,{children:"停止效果"})})," 动作。"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"触发器"}),"：日落"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"动作"}),`：LIFX: Sky effect
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"目标"}),"：卧室天花板（",(0,r.jsx)(s.code,{children:"light.bedroom_ceiling"}),"）"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"天空类型"}),"：Sunset"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"速度"}),"：",(0,r.jsx)(s.code,{children:"120"})," 秒"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"使用蓝图可以选择灯光、天空类型、速度，以及日落之后多久启动效果。"}),`
`,(0,r.jsxs)(s.h3,{id:"自动化夜间运行-hev-循环",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化夜间运行-hev-循环",children:"#"}),"自动化：夜间运行 HEV 循环"]}),`
`,(0,r.jsx)(s.p,{children:"每天凌晨 2 点，在 LIFX Clean 灯上启动一个两小时的 HEV 循环。该示例的运行时间为凌晨 2 点到 4 点，此时房间最可能是空的。如果你的作息不同，请调整开始时间。我们强烈建议每个循环至少连续运行两小时。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"触发器"}),`：时间
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"在"}),"：",(0,r.jsx)(s.code,{children:"02:00"})]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"动作"}),`：LIFX: Set HEV cycle state
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"目标"}),"：浴室（",(0,r.jsx)(s.code,{children:"light.bathroom"}),"）"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"启用"}),"：On"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"持续时间"}),"：",(0,r.jsx)(s.code,{children:"7200"})," 秒"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"使用蓝图可以选择开始时间、LIFX Clean 灯，以及循环运行的时长。"}),`
`,(0,r.jsxs)(s.h2,{id:"数据更新",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"LIFX"})," 集成每 10 秒通过本地网络轮询每盏灯一次。在 Home Assistant 之外所做的更改（例如通过 LIFX 应用或墙壁开关）可能需要这么长时间才会显示出来。当 Home Assistant 更改灯光或启动效果后，它会立即重新读取灯光状态，并在过渡结束后再读取一次，而不是等待下一次轮询。"]}),`
`,(0,r.jsx)(s.p,{children:"未响应轮询的灯会继续显示其最后已知的状态。只有连续错过三次轮询后，它才会变为不可用，而任何一次响应都会重置计数。这样可以在繁忙的 Wi-Fi 或 Thread 网络上偶发丢包时，避免灯光闪烁为不可用状态。"}),`
`,(0,r.jsx)(s.p,{children:"Home Assistant 还会每 15 分钟搜索一次 LIFX 灯，以发现新灯并更新已添加灯的地址。Zeroconf/HomeKit 和 DHCP 发现也能找到灯。"}),`
`,(0,r.jsxs)(s.h2,{id:"已知限制",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(s.h3,{id:"从单个-lifx-条目升级",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从单个-lifx-条目升级",children:"#"}),"从单个 LIFX 条目升级"]}),`
`,(0,r.jsxs)(s.p,{children:["较旧版本的集成可能会将所有 LIFX 灯添加到一个共享的 ",(0,r.jsx)(s.strong,{children:"LIFX"})," 条目下。升级时该条目会被移除，因为它不保存任何灯的地址。随后每盏灯都会被重新发现，并作为各自的条目提供，请从 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})})," 中添加它们。"]}),`
`,(0,r.jsxs)(s.h3,{id:"sky-效果",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sky-效果",children:"#"}),"Sky 效果"]}),`
`,(0,r.jsx)(s.p,{children:"Sky 效果需要运行固件 4 或更高版本的矩阵灯。对于仍运行固件 3 的矩阵灯（例如 E12 Candle），不会提供此效果。"}),`
`,(0,r.jsxs)(s.h3,{id:"ceiling-和-mirror-组件上的效果",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ceiling-和-mirror-组件上的效果",children:"#"}),"Ceiling 和 Mirror 组件上的效果"]}),`
`,(0,r.jsxs)(s.p,{children:["LIFX Ceiling 或 Mirror 的组件实体无法运行效果。请改为在主灯实体上启动效果，效果会作用于整盏灯。更多详情，请参阅 ",(0,r.jsx)(s.a,{href:"#ceiling-and-mirror-components",children:"Ceiling 和 Mirror 组件"}),"。"]}),`
`,(0,r.jsxs)(s.h3,{id:"矩阵灯上的单个区域",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#矩阵灯上的单个区域",children:"#"}),"矩阵灯上的单个区域"]}),`
`,(0,r.jsxs)(s.p,{children:["Home Assistant 无法设置矩阵灯（例如 Tile、Ceiling 或 Mirror）上单个区域的颜色。",(0,r.jsx)(s.a,{href:"/home-assistant/actions/lifx.set_state/index.html",children:(0,r.jsx)(s.strong,{children:"设置状态"})})," 动作的 ",(0,r.jsx)(s.strong,{children:"Zones"})," 选项仅适用于多区域灯。要在矩阵灯上显示多种颜色，请使用 ",(0,r.jsx)(s.a,{href:"/home-assistant/actions/lifx.paint_theme/index.html",children:(0,r.jsx)(s.strong,{children:"绘制主题"})})," 动作或某种效果。"]}),`
`,(0,r.jsxs)(s.h3,{id:"homekit-accessory-protocol",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#homekit-accessory-protocol",children:"#"}),"HomeKit Accessory Protocol"]}),`
`,(0,r.jsxs)(s.p,{children:["大多数 LIFX 设备还通过 HomeKit Accessory Protocol（HAP）支持 Apple HomeKit。如果设备尚未通过 Apple 设备添加到 HomeKit，你可以改用 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/homekit_controller.html",children:"HomeKit Controller"})," 集成将其添加到 Home Assistant。"]}),`
`,(0,r.jsx)(s.p,{children:"与该集成相比，HomeKit Controller 提供推送更新、加密通信，并且网络流量明显更少。它还允许你使用该集成不支持的 LIFX 设备。"}),`
`,(0,r.jsx)(s.p,{children:"支持 HAP 且尚未添加到原生 HomeKit 的设备会被两种方式同时发现。你可以为同一设备同时设置两个集成，也可以忽略不需要的发现。"}),`
`,(0,r.jsxs)(s.h3,{id:"lifx-switch",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#lifx-switch",children:"#"}),"LIFX Switch"]}),`
`,(0,r.jsx)(s.p,{children:"该集成不支持 LIFX Switch。你有另外两种方式将其添加到 Home Assistant。"}),`
`,(0,r.jsxs)(s.p,{children:["运行 ",(0,r.jsx)(s.a,{href:"https://support.lifx.com/hc/en-us/articles/34857864915095-Matter-Firmware-Updates-for-LIFX-Devices",rel:"noopener noreferrer",target:"_blank",children:"固件 4.100"})," 或更高版本的 LIFX Switch 支持通过 Wi-Fi 使用 Matter，因此你可以使用 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/matter.html",children:"Matter"})," 集成添加它。如果该开关已与其他生态系统（例如 Apple Home 或 Google Home）配对，请先使用该应用生成新的配对码，然后再将其添加到 Home Assistant。"]}),`
`,(0,r.jsxs)(s.p,{children:["你也可以将 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/homekit_controller.html",children:"HomeKit Controller"})," 集成用于运行 ",(0,r.jsx)(s.a,{href:"https://support.lifx.com/hc/en-us/articles/14509330704663-Switch-3-90-Update-Legacy-Non-Matter-Firmware",rel:"noopener noreferrer",target:"_blank",children:"固件 3.90"})," 或更高版本的 LIFX Switch。请先按照 LIFX 文档获取 HomeKit 配对码，因为设置过程中需要用到它。如果你不使用 Apple Home，此选项可以让开关完全保留在 Home Assistant 中。"]}),`
`,(0,r.jsxs)(s.p,{children:["使用 HomeKit Controller 时，开关上的每个按钮都会被发现为",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/homekit_controller.html#stateless-switches-and-sensors",children:"无状态开关"}),"，而不会作为实体出现在 Home Assistant 中。配置为连接非 LIFX 设备的继电器则会显示为普通开关。"]}),`
`,(0,r.jsxs)(s.h2,{id:"故障排除",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(s.h3,{id:"灯未被发现",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯未被发现",children:"#"}),"灯未被发现"]}),`
`,(0,r.jsxs)(s.p,{children:["LIFX 灯通过 LIFX UDP 广播、Zeroconf、HomeKit 和 DHCP 被发现。广播、Zeroconf 和 HomeKit 发现都需要 Home Assistant 在与灯相同的子网上拥有",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/network.html",children:"网络接口"}),"。"]}),`
`,(0,r.jsx)(s.p,{children:"要解决此问题，请尝试以下步骤："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["如果你有多个网络接口，请确保在",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/network.html",children:"网络配置"}),"中启用了与灯位于同一子网的那个接口。"]}),`
`,(0,r.jsx)(s.li,{children:"如果你的灯位于 Home Assistant 无法直接访问的独立网络上，请改为按主机手动添加每盏灯。仅凭序列号在这里不起作用，因为 Home Assistant 必须通过广播才能解析序列号。"}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"lifx-switch-未被发现",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#lifx-switch-未被发现",children:"#"}),"LIFX Switch 未被发现"]}),`
`,(0,r.jsxs)(s.h4,{id:"症状cannot-add-pairing-as-device-can-no-longer-be-found",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状cannot-add-pairing-as-device-can-no-longer-be-found",children:"#"}),'症状："Cannot add pairing as device can no longer be found"']}),`
`,(0,r.jsxs)(s.p,{children:["在使用 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/homekit_controller.html",children:"HomeKit Controller"})," 集成添加 LIFX Switch 时，开关未被发现，或设置失败并显示此消息。"]}),`
`,(0,r.jsxs)(s.h4,{id:"描述",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,r.jsx)(s.p,{children:"LIFX Switch 只在启动后的 15 分钟内广播其 HomeKit 支持。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方案",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方案",children:"#"}),"解决方案"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"https://support.lifx.com/hc/en-us/articles/14509114093335-Troubleshooting-Switch",rel:"noopener noreferrer",target:"_blank",children:"重启你的 LIFX Switch"}),"，然后在 15 分钟内重新开始设置。"]}),`
`,(0,r.jsxs)(s.h2,{id:"移除集成",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(s.p,{children:"该集成遵循标准的集成移除流程。"}),`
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
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(c,{...e})}):c(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Flifx.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"不支持的设备",text:"不支持的设备",depth:2},{id:"配置",text:"配置",depth:2},{id:"设备名称与区域",text:"设备名称与区域",depth:2},{id:"更改灯具的地址",text:"更改灯具的地址",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"灯光",text:"灯光",depth:3},{id:"ceiling-和-mirror-组件",text:"Ceiling 和 Mirror 组件",depth:4},{id:"按钮",text:"按钮",depth:3},{id:"选择器",text:"选择器",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"二元传感器",text:"二元传感器",depth:3},{id:"灯光效果",text:"灯光效果",depth:3},{id:"主题",text:"主题",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"lifx-自动化示例",text:"LIFX 自动化示例",depth:2},{id:"自动化按门铃时闪烁灯光",text:"自动化：按门铃时闪烁灯光",depth:3},{id:"自动化傍晚在天花板灯上显示天空场景",text:"自动化：傍晚在天花板灯上显示天空场景",depth:3},{id:"自动化夜间运行-hev-循环",text:"自动化：夜间运行 HEV 循环",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"从单个-lifx-条目升级",text:"从单个 LIFX 条目升级",depth:3},{id:"sky-效果",text:"Sky 效果",depth:3},{id:"ceiling-和-mirror-组件上的效果",text:"Ceiling 和 Mirror 组件上的效果",depth:3},{id:"矩阵灯上的单个区域",text:"矩阵灯上的单个区域",depth:3},{id:"homekit-accessory-protocol",text:"HomeKit Accessory Protocol",depth:3},{id:"lifx-switch",text:"LIFX Switch",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"灯未被发现",text:"灯未被发现",depth:3},{id:"lifx-switch-未被发现",text:"LIFX Switch 未被发现",depth:3},{id:"症状cannot-add-pairing-as-device-can-no-longer-be-found",text:'症状："Cannot add pairing as device can no longer be found"',depth:4},{id:"描述",text:"描述",depth:4},{id:"解决方案",text:"解决方案",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"LIFX",headingTitle:"LIFX",frontmatter:{title:"LIFX",ha_release:.81,ha_domain:"lifx",ha_integration_type:"device",ha_category:["Bulbs & lamps"],ha_iot_class:"Local Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@Djelibeybi"],ha_platforms:["binary_sensor","button","diagnostics","light","select","sensor"],description:"将 LIFX 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 LIFX 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:l})}}]);