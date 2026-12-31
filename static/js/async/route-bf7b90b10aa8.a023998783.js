"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["fi"],{R6(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),d=r.r("A");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"lg-infrared",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#lg-infrared",children:"#"}),"LG Infrared"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"LG Infrared"})," 集成 集成让您可以使用 Home Assistant 中已配置的任意红外发射器来控制 LG 电视、LG 家庭影院（如蓝光或 DVD 接收机）或兼容的 LG 分体式空调。如果您还配置了红外接收器，它还可以接收来自 LG 遥控器的命令，让您可以使用遥控器在 Home Assistant 中触发自动化。"]}),`
`,(0,i.jsx)(s.p,{children:"由于该集成通过红外通信，它以单向、“发送即忘”的方式工作：命令会发送到设备，但没有反馈通道来确认当前状态。因此该集成使用假定状态。"}),`
`,(0,i.jsxs)(s.h2,{id:"集成的使用方式",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成的使用方式",children:"#"}),"集成的使用方式"]}),`
`,(0,i.jsx)(s.p,{children:"设置完成后，您可以像使用遥控器一样从 Home Assistant 控制 LG 电视、家庭影院或空调，并将其纳入您的自动化中。例如，您可以："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开窗户时关闭空调。"}),`
`,(0,i.jsx)(s.li,{children:"在您到家之前为房间降温。"}),`
`,(0,i.jsx)(s.li,{children:"控制家庭影院系统的音量、电源或播放。"}),`
`,(0,i.jsx)(s.li,{children:"使用 LG 电视遥控器上的备用按键（如彩色按键）来控制灯光或运行场景。"}),`
`,(0,i.jsx)(s.li,{children:"继续使用空调的物理遥控器。有了红外接收器，气候（climate）实体会跟随您用遥控器所做的更改。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(s.p,{children:"该集成支持："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"可通过标准 LG 红外协议控制的 LG 电视。"}),`
`,(0,i.jsx)(s.li,{children:"可通过 Samsung32 红外协议控制的 LG 家庭影院（如蓝光或 DVD 家庭影院系统，例如 BH4030S）。"}),`
`,(0,i.jsx)(s.li,{children:"可通过标准 LG 空调红外协议控制的兼容 LG 分体式空调。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成需要一个已在 Home Assistant 中设置完成、并提供 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/infrared/index.html",children:"红外"})," 实体 的红外遥控适配器（代理）。有关可以使用的遥控适配器，请参阅 ",(0,i.jsx)(s.a,{href:"/home-assistant/connectivity/infrared/index.html#infrared-remote-adapters",children:"红外遥控适配器"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"要发送命令，您需要一个红外发射器。要捕获来自 LG 遥控器的命令，您还需要一个红外接收器。例如，您可以使用一个 ESPHome 设备，将红外 LED 对准您的 LG 设备来发送命令，并使用红外接收模块来捕获来自遥控器的命令。"}),`
`,(0,i.jsxs)(s.p,{children:["对于家庭影院或空调，红外发射器是必需的。只有当您至少有一个可用的红外发射器时，",(0,i.jsx)(s.strong,{children:"Home theater"})," 和 ",(0,i.jsx)(s.strong,{children:"Air conditioner"})," 选项才会出现。"]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 LG Infrared device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=lg_infrared",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=lg_infrared",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"LG Infrared"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["第一步会询问您要设置哪种类型的 LG 设备：",(0,i.jsx)(s.strong,{children:"TV"}),"、",(0,i.jsx)(s.strong,{children:"Home theater"})," 或 ",(0,i.jsx)(s.strong,{children:"Air conditioner"}),"。其余选项取决于该选择。要设置多台设备，请为每台设备添加该集成。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Infrared emitter"})}),"：用于向 LG 设备发送命令的红外发射器实体。这必须是由硬件集成（如 ESPHome）提供的、且已配置红外发射器的实体。家庭影院或空调必须配置此项。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Infrared receiver"})}),"：用于接收来自 LG 遥控器命令的红外接收器实体。这必须是由硬件集成（如 ESPHome）提供的、且已配置红外接收器的实体。对于电视，接收到的命令以事件形式提供，可用于自动化。对于空调，它们使气候实体与物理遥控器保持同步。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Supported modes"})}),"：您的空调支持的运行模式。至少选择 ",(0,i.jsx)(s.strong,{children:"Cool"}),"、",(0,i.jsx)(s.strong,{children:"Heat"}),"、",(0,i.jsx)(s.strong,{children:"Dry"})," 和 ",(0,i.jsx)(s.strong,{children:"Fan only"})," 中的一项。请查看您的遥控器或设备手册以了解其支持哪些模式。选择设备不支持的模式不会造成任何问题，您的空调只是不会响应它。此选项仅在设置空调时显示。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["对于电视，请至少选择 ",(0,i.jsx)(s.strong,{children:"Infrared emitter"})," 或 ",(0,i.jsx)(s.strong,{children:"Infrared receiver"})," 中的一项。如果您既想向电视发送命令，又想响应来自遥控器的命令，请两者都选择。对于家庭影院，请选择一个 ",(0,i.jsx)(s.strong,{children:"Infrared emitter"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"重新配置集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新配置集成",children:"#"}),"重新配置集成"]}),`
`,(0,i.jsx)(s.p,{children:"如果您更换了红外发射器、稍后添加了接收器，或者想更改空调的模式，您可以在不删除并重新添加集成的情况下更新设备。"}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["找到 ",(0,i.jsx)(s.strong,{children:"LG Infrared"})," 集成并选择它。"]}),`
`,(0,i.jsxs)(s.li,{children:["在要更改的设备旁边，选择三个点 [mdi:dots-vertical] 菜单并选择 ",(0,i.jsx)(s.strong,{children:"Reconfigure"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["更改选项并选择 ",(0,i.jsx)(s.strong,{children:"Submit"}),"。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"与设置时相同的规则适用：家庭影院或空调需要红外发射器，电视需要至少一个红外发射器或接收器。设备类型无法更改。要在设备类型之间切换，请重新添加该集成。"}),`
`,(0,i.jsxs)(s.p,{children:["如果您从电视中移除了红外发射器或接收器，依赖于它的实体将不再提供。例如，媒体播放器和按钮需要发射器，而事件需要接收器。您可以在实体设置中删除这些实体。如果您移除了空调当前所处的模式，其气候实体将显示 ",(0,i.jsx)(s.strong,{children:"Off"}),"，直到您选择另一个模式。"]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(s.h3,{id:"tv",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#tv",children:"#"}),"TV"]}),`
`,(0,i.jsxs)(s.h4,{id:"按钮",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,i.jsx)(s.p,{children:"配置红外发射器后会创建按钮实体。每个按钮在按下时会向电视发送相应的红外命令。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Power on"}),"、",(0,i.jsx)(s.strong,{children:"Power off"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"HDMI 1"}),"、",(0,i.jsx)(s.strong,{children:"HDMI 2"}),"、",(0,i.jsx)(s.strong,{children:"HDMI 3"}),"、",(0,i.jsx)(s.strong,{children:"HDMI 4"})]}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"Input"})}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Up"}),"、",(0,i.jsx)(s.strong,{children:"Down"}),"、",(0,i.jsx)(s.strong,{children:"Left"}),"、",(0,i.jsx)(s.strong,{children:"Right"}),"、",(0,i.jsx)(s.strong,{children:"OK"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Back"}),"、",(0,i.jsx)(s.strong,{children:"Exit"}),"、",(0,i.jsx)(s.strong,{children:"Home"}),"、",(0,i.jsx)(s.strong,{children:"Menu"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Info"}),"、",(0,i.jsx)(s.strong,{children:"Guide"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"0"})," 到 ",(0,i.jsx)(s.strong,{children:"9"})]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"事件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件",children:"#"}),"事件"]}),`
`,(0,i.jsx)(s.p,{children:"配置红外接收器后会创建事件实体。每次接收到 LG 电视遥控器命令时，它都会触发一个事件，因此您可以使用遥控器在 Home Assistant 中触发自动化。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Received command"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：当从红外接收器解码出来自 LG 电视遥控器的命令时触发。触发的事件类型与遥控器上按下的按钮相对应。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"事件类型"}),`：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["导航：",(0,i.jsx)(s.code,{children:"back"}),"、",(0,i.jsx)(s.code,{children:"exit"}),"、",(0,i.jsx)(s.code,{children:"guide"}),"、",(0,i.jsx)(s.code,{children:"home"}),"、",(0,i.jsx)(s.code,{children:"info"}),"、",(0,i.jsx)(s.code,{children:"list"}),"、",(0,i.jsx)(s.code,{children:"menu"}),"、",(0,i.jsx)(s.code,{children:"nav_down"}),"、",(0,i.jsx)(s.code,{children:"nav_left"}),"、",(0,i.jsx)(s.code,{children:"nav_right"}),"、",(0,i.jsx)(s.code,{children:"nav_up"}),"、",(0,i.jsx)(s.code,{children:"ok"}),"、",(0,i.jsx)(s.code,{children:"settings"})]}),`
`,(0,i.jsxs)(s.li,{children:["输入源和频道：",(0,i.jsx)(s.code,{children:"channel_down"}),"、",(0,i.jsx)(s.code,{children:"channel_up"}),"、",(0,i.jsx)(s.code,{children:"hdmi_1"}),"、",(0,i.jsx)(s.code,{children:"hdmi_2"}),"、",(0,i.jsx)(s.code,{children:"hdmi_3"}),"、",(0,i.jsx)(s.code,{children:"hdmi_4"}),"、",(0,i.jsx)(s.code,{children:"input"})]}),`
`,(0,i.jsxs)(s.li,{children:["播放：",(0,i.jsx)(s.code,{children:"fast_forward"}),"、",(0,i.jsx)(s.code,{children:"pause"}),"、",(0,i.jsx)(s.code,{children:"play"}),"、",(0,i.jsx)(s.code,{children:"rewind"}),"、",(0,i.jsx)(s.code,{children:"stop"})]}),`
`,(0,i.jsxs)(s.li,{children:["音量和音频：",(0,i.jsx)(s.code,{children:"mute"}),"、",(0,i.jsx)(s.code,{children:"sap"}),"、",(0,i.jsx)(s.code,{children:"subtitle"}),"、",(0,i.jsx)(s.code,{children:"text"}),"、",(0,i.jsx)(s.code,{children:"volume_down"}),"、",(0,i.jsx)(s.code,{children:"volume_up"})]}),`
`,(0,i.jsxs)(s.li,{children:["电源：",(0,i.jsx)(s.code,{children:"power"}),"、",(0,i.jsx)(s.code,{children:"power_off"}),"、",(0,i.jsx)(s.code,{children:"power_on"})]}),`
`,(0,i.jsxs)(s.li,{children:["数字键：",(0,i.jsx)(s.code,{children:"num_0"})," 到 ",(0,i.jsx)(s.code,{children:"num_9"})]}),`
`,(0,i.jsxs)(s.li,{children:["彩色按钮：",(0,i.jsx)(s.code,{children:"blue"}),"、",(0,i.jsx)(s.code,{children:"green"}),"、",(0,i.jsx)(s.code,{children:"red"}),"、",(0,i.jsx)(s.code,{children:"yellow"})]}),`
`,(0,i.jsxs)(s.li,{children:["其他 LG 命令：",(0,i.jsx)(s.code,{children:"aspect"}),"、",(0,i.jsx)(s.code,{children:"ez_adjust"}),"、",(0,i.jsx)(s.code,{children:"in_start"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"unknown"})," 表示任何无法识别的 LG 命令"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：仅处理使用 LG 红外地址的命令。来自其他遥控器的信号将被忽略。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"媒体播放器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体播放器",children:"#"}),"媒体播放器"]}),`
`,(0,i.jsx)(s.p,{children:"配置红外发射器后会创建媒体播放器实体。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"LG TV"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：代表 LG 电视，并允许您通过红外命令控制它。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"支持的功能"}),"：打开、关闭、音量增大、音量减小、静音、频道上调、频道下调、播放、暂停和停止。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"home-theater",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-theater",children:"#"}),"Home theater"]}),`
`,(0,i.jsxs)(s.h4,{id:"按钮-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮-1",children:"#"}),"按钮"]}),`
`,(0,i.jsx)(s.p,{children:"配置红外发射器后会创建按钮实体。每个按钮在按下时会向家庭影院发送相应的红外命令。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"Power"})}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Home"}),"、",(0,i.jsx)(s.strong,{children:"Input"}),"、",(0,i.jsx)(s.strong,{children:"Info"}),"、",(0,i.jsx)(s.strong,{children:"Disc menu"}),"、",(0,i.jsx)(s.strong,{children:"Title/popup"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Up"}),"、",(0,i.jsx)(s.strong,{children:"Down"}),"、",(0,i.jsx)(s.strong,{children:"Left"}),"、",(0,i.jsx)(s.strong,{children:"Right"}),"、",(0,i.jsx)(s.strong,{children:"OK"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Back"}),"、",(0,i.jsx)(s.strong,{children:"Clear"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"0"})," 到 ",(0,i.jsx)(s.strong,{children:"9"}),"、",(0,i.jsx)(s.strong,{children:"Asterisk"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Open/close"}),"、",(0,i.jsx)(s.strong,{children:"Optical/TV sound"}),"、",(0,i.jsx)(s.strong,{children:"Sound effect"}),"、",(0,i.jsx)(s.strong,{children:"Speaker level"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Audio track"}),"、",(0,i.jsx)(s.strong,{children:"Subtitle"}),"、",(0,i.jsx)(s.strong,{children:"Sleep"}),"、",(0,i.jsx)(s.strong,{children:"Record"}),"、",(0,i.jsx)(s.strong,{children:"Repeat"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Rewind"}),"、",(0,i.jsx)(s.strong,{children:"Fast forward"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Red"}),"、",(0,i.jsx)(s.strong,{children:"Green"}),"、",(0,i.jsx)(s.strong,{children:"Yellow"}),"、",(0,i.jsx)(s.strong,{children:"Blue"})]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"媒体播放器-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体播放器-1",children:"#"}),"媒体播放器"]}),`
`,(0,i.jsxs)(s.p,{children:["配置红外发射器后会创建带有 ",(0,i.jsx)(s.code,{children:"receiver"})," 设备类别的媒体播放器实体。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"LG Home Theater"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：代表 LG 家庭影院接收机，并允许您通过红外命令控制它。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"支持的功能"}),"：打开、关闭、音量增大、音量减小、静音、下一曲、上一曲、播放、暂停和停止。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"air-conditioner",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#air-conditioner",children:"#"}),"Air conditioner"]}),`
`,(0,i.jsx)(s.p,{children:"您设置的每台 LG 空调设备都会创建一个气候实体。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"LG AC"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：代表 LG 分体式空调，并允许您通过红外命令控制它。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"支持的功能"}),"：打开、关闭、设置 HVAC 模式、设置风扇模式、设置摆风模式和设置水平摆风模式。当 ",(0,i.jsx)(s.strong,{children:"Cool"})," 或 ",(0,i.jsx)(s.strong,{children:"Heat"})," 是您在设置期间选择的受支持模式之一时，还可以设置目标温度。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"支持的模式",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的模式",children:"#"}),"支持的模式"]}),`
`,(0,i.jsx)(s.p,{children:"气候实体提供您在设置期间选择的模式。打开空调时会恢复其上一次所处的模式，如果尚未开启过，则使用您选择的第一个模式。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Cool"}),"：制冷到设定温度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Heat"}),"：制热到设定温度。并非所有 LG 空调型号都支持。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Dry"}),"：除湿模式。协议将温度固定在 24 °C。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Fan only"}),"：仅风扇循环，不制热或制冷。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"风扇速度",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#风扇速度",children:"#"}),"风扇速度"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Auto"}),"：设备自动选择速度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Quiet"}),"：最低噪音水平。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Low"}),"：低风扇速度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Medium low"}),"：介于低和中等之间。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Medium"}),"：中等风扇速度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Medium high"}),"：介于中等和高之间。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"High"}),"：高风扇速度。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"摆风模式",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#摆风模式",children:"#"}),"摆风模式"]}),`
`,(0,i.jsx)(s.p,{children:"气候实体有两个独立的摆风控制，一个用于垂直导风板，一个用于水平导风板。您的空调可能并非两者都有。"}),`
`,(0,i.jsx)(s.p,{children:"垂直摆风将气流定位向上或向下："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Off"}),"：导风板保持当前位置。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Lowest"}),"、",(0,i.jsx)(s.strong,{children:"Low"}),"、",(0,i.jsx)(s.strong,{children:"Middle low"}),"、",(0,i.jsx)(s.strong,{children:"Middle high"}),"、",(0,i.jsx)(s.strong,{children:"High"}),"、",(0,i.jsx)(s.strong,{children:"Highest"}),"：从最低到最高的固定导风板位置。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Swing"}),"：导风板持续上下移动。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"水平摆风将气流定位向左或向右："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Off"}),"：导风板保持当前位置。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Left"}),"、",(0,i.jsx)(s.strong,{children:"Middle left"}),"、",(0,i.jsx)(s.strong,{children:"Middle"}),"、",(0,i.jsx)(s.strong,{children:"Middle right"}),"、",(0,i.jsx)(s.strong,{children:"Right"}),"：从左到右的固定导风板位置。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Left half"}),"、",(0,i.jsx)(s.strong,{children:"Right half"}),"：导风板在范围的左半部分或右半部分摆动。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Swing"}),"：导风板持续左右移动。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"温度范围",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#温度范围",children:"#"}),"温度范围"]}),`
`,(0,i.jsx)(s.p,{children:"支持的范围：16 °C 到 30 °C，步长 1 °C。"}),`
`,(0,i.jsxs)(s.h4,{id:"按钮-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮-2",children:"#"}),"按钮"]}),`
`,(0,i.jsx)(s.p,{children:"配置红外发射器后，会为空调创建这些按钮实体。每个按钮发送一条单独的红外命令。协议中没有针对这些功能的单独开和关代码，因此它们是按钮而不是开关。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Jet mode"}),"：以最大功率运行设备，实现快速制冷或制热。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Eco mode"}),"：降低设备的功耗。某些遥控器将此按钮标记为 Diet。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Viraat mode"}),"：运行额外的增强模式，独立于 ",(0,i.jsx)(s.strong,{children:"Jet mode"}),"。仅 LG 印度型号提供此功能，因此此按钮",(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"。如果您的遥控器有 Viraat 按钮，请启用它。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"AI mode"}),"：打开自动 AI 运行模式。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["要关闭这些模式之一，请选择任何其他模式，例如 ",(0,i.jsx)(s.strong,{children:"Cool"}),"。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Toggle light"}),"：打开或关闭设备的显示灯。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Toggle beep"}),"：打开或关闭设备的确认提示音。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Start Wi-Fi pairing"}),"：使设备进入 Wi-Fi 配对模式。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Diagnose"}),"：触发设备的自诊断程序。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Toggle vertical swing"}),"：在摆动和关闭之间切换垂直导风板。此按钮默认禁用，因为气候实体的摆风模式控制以更多位置提供了相同的功能。仅当您的型号不响应摆风模式控制时才启用它。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"选择select",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择select",children:"#"}),"选择（Select）"]}),`
`,(0,i.jsxs)(s.p,{children:["配置红外发射器后，会为每台已配置的空调创建一个 ",(0,i.jsx)(s.strong,{children:"Energy limit"})," 选择实体。它将设备的功耗限制在其最大值的一定百分比。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Off"}),"：无限制。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"40%"}),"、",(0,i.jsx)(s.strong,{children:"60%"}),"、",(0,i.jsx)(s.strong,{children:"80%"}),"：将功耗限制在所选百分比。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"开关",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,i.jsx)(s.p,{children:"配置红外发射器后，会为空调创建这些开关实体。每个开关使用单独的红外代码来打开或关闭该功能。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Ion generator"}),"：打开或关闭负离子或等离子空气净化功能。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Auto clean"}),"：打开或关闭自清洁干燥循环。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"物理遥控器状态跟踪",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#物理遥控器状态跟踪",children:"#"}),"物理遥控器状态跟踪"]}),`
`,(0,i.jsx)(s.p,{children:"如果您还有红外接收器实体（来自也能监听的红外发射器），您可以在设置期间选择它。选择后，该集成会解码来自物理 LG 空调遥控器的信号并更新气候实体以保持一致，从而使模式、风扇速度、目标温度和摆风模式保持同步。"}),`
`,(0,i.jsxs)(s.h2,{id:"lg-infrared-自动化示例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#lg-infrared-自动化示例",children:"#"}),"LG Infrared 自动化示例"]}),`
`,(0,i.jsxs)(s.p,{children:["以下示例展示了如何自动化 LG 电视和 LG 空调。更多想法，请参阅媒体播放器",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/media_player/index.html#list-of-actions",children:"动作参考"}),"和气候平台",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/climate/index.html#list-of-actions",children:"动作参考"}),"。"]}),`
`,(0,i.jsx)(d.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(s.kbd,{children:"Cmd"}),"+",(0,i.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(s.h3,{id:"自动化使用电视遥控器上的红色按钮切换灯光",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化使用电视遥控器上的红色按钮切换灯光",children:"#"}),"自动化：使用电视遥控器上的红色按钮切换灯光"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"触发器"}),`：接收到事件
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"目标"}),"：LG TV received command（",(0,i.jsx)(s.code,{children:"event.lg_tv_received_command"}),"）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"事件类型"}),"：Red"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"动作"}),`：切换灯光
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"目标"}),"：Living room（",(0,i.jsx)(s.code,{children:"light.living_room"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"用红色按钮切换灯光的 YAML 示例"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Toggle the living room lights with the red button"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: event.received"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: event.lg_tv_received_command"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      options:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        event_type:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          - red"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: light.toggle"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: light.living_room"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"自动化打开窗户时关闭空调",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化打开窗户时关闭空调",children:"#"}),"自动化：打开窗户时关闭空调"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"触发器"}),`：窗户打开
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"目标"}),"：Living room window（",(0,i.jsx)(s.code,{children:"binary_sensor.living_room_window"}),"）"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"动作"}),`：设置恒温器 HVAC 模式
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"目标"}),"：LG AC（",(0,i.jsx)(s.code,{children:"climate.lg_ac"}),"）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"HVAC 模式"}),"：Off"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"窗户打开时关闭空调的 YAML 示例"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Turn off the air conditioner when the window opens"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: window.opened"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: binary_sensor.living_room_window"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: climate.set_hvac_mode"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: climate.lg_ac"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        hvac_mode: "off"'})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"电视和家庭影院的媒体播放器及按钮实体使用假定状态，这意味着 Home Assistant 无法验证设备的实际状态。对于电视，从物理遥控器接收到的命令仅以事件形式呈现，不会更新实体状态。"}),`
`,(0,i.jsx)(s.li,{children:"空调的气候实体也使用假定状态，即使启用了物理遥控器状态跟踪也是如此。接收器报告的是遥控器发送的内容，而不是设备实际正在执行的操作，因此两者仍可能出现偏差，例如有东西遮挡了视线时。"}),`
`,(0,i.jsx)(s.li,{children:"打开和关闭家庭影院发送的是相同的红外电源切换命令。电视则使用单独的开机和关机命令。"}),`
`,(0,i.jsx)(s.li,{children:"电视和家庭影院的音量控制仅支持步进调节；无法设置绝对音量级别。"}),`
`,(0,i.jsx)(s.li,{children:"对于空调，除湿模式的温度由 LG 空调红外协议固定为 24 °C，无法更改。仅送风模式则完全没有目标温度。在这两种模式下更改目标温度会被记住，以便下次切换到制冷或制热时使用，但不会向设备发送任何内容。"}),`
`,(0,i.jsx)(s.li,{children:"在空调关闭时更改风扇速度也会被记住而不是发送。它会在下一条打开设备的命令中生效。"}),`
`,(0,i.jsxs)(s.li,{children:["空调按钮实体各自发送一条单独的命令，没有状态。设备不会报告某项功能当前是开启还是关闭，因此像 ",(0,i.jsx)(s.strong,{children:"Jet mode"})," 或 ",(0,i.jsx)(s.strong,{children:"Eco mode"})," 这样的功能无法显示为激活状态。"]}),`
`,(0,i.jsxs)(s.li,{children:["每台空调的 ",(0,i.jsx)(s.strong,{children:"Energy limit"})," 选择实体也使用假定状态。它发送一条离散的红外代码，但 Home Assistant 无法确认设备是否接收到，因此显示的选项反映的是最后发送的命令。"]}),`
`,(0,i.jsx)(s.li,{children:"空调开关实体也使用假定状态。每个开关发送一条离散的红外代码，但 Home Assistant 无法确认设备是否接收到，因此显示的状态反映的是最后发送的命令。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.h3,{id:"电视家庭影院或空调不响应命令",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电视家庭影院或空调不响应命令",children:"#"}),"电视、家庭影院或空调不响应命令"]}),`
`,(0,i.jsxs)(s.p,{children:["如果实体在 Home Assistant 中发生了变化，但您的设备没有反应，则红外信号可能没有到达设备。请确保红外发射器对准设备的接收窗口，并且两者之间没有任何东西阻挡。更多步骤，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/connectivity/infrared/index.html#the-device-does-not-respond-to-commands",children:"设备不响应命令"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"如果您的空调对大多数命令有反应，但对某个模式或按钮没有反应，则您的型号可能不支持该功能。请查看您的遥控器或设备手册。"}),`
`,(0,i.jsxs)(s.h3,{id:"按下电视遥控器按钮时事件实体不触发",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按下电视遥控器按钮时事件实体不触发",children:"#"}),"按下电视遥控器按钮时事件实体不触发"]}),`
`,(0,i.jsx)(s.p,{children:"事件实体仅对从 LG 电视遥控器接收到的命令触发。来自其他遥控器的信号（包括设置为其他品牌的万能遥控器）将被忽略。"}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["确保电视已选择红外接收器。如果没有，请通过",(0,i.jsx)(s.a,{href:"#reconfiguring-the-integration",children:"重新配置集成"}),"添加一个。"]}),`
`,(0,i.jsxs)(s.li,{children:["检查按下按钮时红外接收器实体是否更新。如果没有，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/connectivity/infrared/index.html#an-infrared-receiver-does-not-pick-up-signals",children:"红外接收器无法接收信号"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"报告问题",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#报告问题",children:"#"}),"报告问题"]}),`
`,(0,i.jsxs)(s.p,{children:["如果您需要报告问题，请启用",(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#debug-logs-and-diagnostics",children:"调试日志"}),"，然后重新加载集成。重现问题，禁用调试日志，并将自动下载的调试日志附加到您的报告中。"]}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成遵循标准集成移除流程。"}),`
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
`]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(l,{...e})}):l(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Flg_infrared.md"]={toc:[{id:"集成的使用方式",text:"集成的使用方式",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"重新配置集成",text:"重新配置集成",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"tv",text:"TV",depth:3},{id:"按钮",text:"按钮",depth:4},{id:"事件",text:"事件",depth:4},{id:"媒体播放器",text:"媒体播放器",depth:4},{id:"home-theater",text:"Home theater",depth:3},{id:"按钮-1",text:"按钮",depth:4},{id:"媒体播放器-1",text:"媒体播放器",depth:4},{id:"air-conditioner",text:"Air conditioner",depth:3},{id:"支持的模式",text:"支持的模式",depth:4},{id:"风扇速度",text:"风扇速度",depth:4},{id:"摆风模式",text:"摆风模式",depth:4},{id:"温度范围",text:"温度范围",depth:4},{id:"按钮-2",text:"按钮",depth:4},{id:"选择select",text:"选择（Select）",depth:4},{id:"开关",text:"开关",depth:4},{id:"物理遥控器状态跟踪",text:"物理遥控器状态跟踪",depth:4},{id:"lg-infrared-自动化示例",text:"LG Infrared 自动化示例",depth:2},{id:"自动化使用电视遥控器上的红色按钮切换灯光",text:"自动化：使用电视遥控器上的红色按钮切换灯光",depth:3},{id:"自动化打开窗户时关闭空调",text:"自动化：打开窗户时关闭空调",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"电视家庭影院或空调不响应命令",text:"电视、家庭影院或空调不响应命令",depth:3},{id:"按下电视遥控器按钮时事件实体不触发",text:"按下电视遥控器按钮时事件实体不触发",depth:3},{id:"报告问题",text:"报告问题",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"LG Infrared",headingTitle:"LG Infrared",frontmatter:{title:"LG Infrared",ha_release:2026.4,ha_domain:"lg_infrared",ha_integration_type:"device",ha_category:["TV & streaming","Heat pumps & air conditioning"],ha_iot_class:"Assumed State",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@abmantis"],ha_platforms:["button","climate","diagnostics","event","media_player","select","switch"],description:"通过红外发射器控制 LG 电视、LG 家庭影院和 LG 分体式空调的集成，并可通过红外接收器接收来自 LG 遥控器的命令。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"通过红外发射器控制 LG 电视、LG 家庭影院和 LG 分体式空调的集成，并可通过红外接收器接收来自 LG 遥控器的命令。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:h})}}]);