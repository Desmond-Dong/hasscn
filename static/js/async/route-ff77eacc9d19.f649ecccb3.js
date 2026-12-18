"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["21m"],{fav(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),l=r.r("A");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"silvercrest-红外",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#silvercrest-红外",children:"#"}),"SilverCrest 红外"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"SilverCrest 红外"})," 集成 让你可以使用之前在 Home Assistant 中配置的任何红外发射器来控制 SilverCrest 红外设备。配合红外接收器，你还可以使用设备的遥控器来触发自动化。",(0,i.jsx)(s.a,{href:"https://my-silvercrest.com",rel:"noopener noreferrer",target:"_blank",children:"SilverCrest"})," 是 Lidl 旗下家用电器和消费电子产品的品牌。产品范围包括厨房电器、电子产品以及智能家居设备。"]}),`
`,(0,i.jsx)(s.p,{children:'由于该集成通过红外通信，它以单向、"发送即忘"的方式工作：命令会发送到设备，但没有反馈通道来确认其当前状态。因此，该集成使用假定状态（assumed state）。'}),`
`,(0,i.jsxs)(s.h2,{id:"集成的使用方式",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成的使用方式",children:"#"}),"集成的使用方式"]}),`
`,(0,i.jsx)(s.p,{children:"设置完成后，你可以使用创建的实体（entity）从 Home Assistant 控制 SilverCrest 设备。可以用它们打开或关闭设备，或控制其他功能。配合红外接收器，你还可以使用风扇遥控器上的按钮来启动自动化，例如在打开风扇时打开一盏灯。"}),`
`,(0,i.jsxs)(s.h2,{id:"支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(s.p,{children:"支持以下 SilverCrest 红外设备："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Portable air cooler SML 330 A1"}),`
`,(0,i.jsx)(s.li,{children:"Pedestal fan SSVF 45 A1"}),`
`,(0,i.jsx)(s.li,{children:"Pedestal fan SSVF 45 B1"}),`
`,(0,i.jsx)(s.li,{children:"Pedestal fan SSVF 45 C1"}),`
`,(0,i.jsx)(s.li,{children:"Misting pedestal fan SSVS 85 A1"}),`
`,(0,i.jsx)(s.li,{children:"Misting pedestal fan SSVS 85 B2"}),`
`,(0,i.jsx)(s.li,{children:"Tower fan STVD 45 A1"}),`
`,(0,i.jsx)(s.li,{children:"Tower fan STVL 50 B1"}),`
`,(0,i.jsx)(s.li,{children:"Tower fan STVL 50 C1"}),`
`,(0,i.jsx)(s.li,{children:"Pedestal fan SV 60 A1"}),`
`,(0,i.jsx)(s.li,{children:"Pedestal fan SV 60 A2"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"不支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的设备",children:"#"}),"不支持的设备"]}),`
`,(0,i.jsx)(s.p,{children:"本集成仅支持通过红外（IR）控制的设备。不支持通过蓝牙和 Wi-Fi 控制的设备。"}),`
`,(0,i.jsx)(s.p,{children:"其他红外控制的设备如果使用兼容的红外命令，也可能可以工作。但是，这些设备尚未经过测试，某些功能或按钮可能不受支持。"}),`
`,(0,i.jsxs)(s.h3,{id:"为更多设备贡献支持",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为更多设备贡献支持",children:"#"}),"为更多设备贡献支持"]}),`
`,(0,i.jsxs)(s.p,{children:["如果你拥有一个不受支持的红外控制设备，你可以通过捕获其红外代码并提交",(0,i.jsx)(s.a,{href:"https://github.com/orgs/home-assistant/discussions",rel:"noopener noreferrer",target:"_blank",children:"功能请求"}),"来帮助扩展该集成。"]}),`
`,(0,i.jsx)(s.p,{children:"提交请求时，请附上设备型号和捕获的红外代码，以及有关其可用功能的任何相关细节。"}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成需要一个已在 Home Assistant 中设置完成、并提供 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/infrared/index.html",children:"红外"})," 实体 的红外遥控适配器（代理）。有关可以使用的遥控适配器，请参阅 ",(0,i.jsx)(s.a,{href:"/home-assistant/connectivity/infrared/index.html#infrared-remote-adapters",children:"红外遥控适配器"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"例如，你可以使用一个 ESPHome 设备，将其红外 LED 对准你的"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"例如，你可以使用一个 ESPHome 设备，将其红外 LED 对准你的 SilverCrest 设备。"}),`
`,(0,i.jsx)(s.li,{children:"要在自动化中使用遥控器，该设备还需要一个红外接收器。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 SilverCrest 红外 device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=silvercrest_infrared",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=silvercrest_infrared",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"SilverCrest 红外"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"选择与你的遥控器匹配的设备类型，然后选择一个红外发射器、一个红外接收器，或两者都选。至少需要其中一个。以后要添加或更改发射器或接收器，请重新配置该集成。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Device type"})}),"：要控制的 SilverCrest 设备类型。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Infrared emitter"})}),"：用于向设备发送命令的红外发射器实体。这必须是由硬件集成（如 ESPHome）提供的实体，且该集成已使用红外发射器完成设置。只有在你选择了发射器时才会创建按钮实体。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Infrared receiver"})}),"：用于接收遥控器命令的红外接收器实体。这必须是由硬件集成（如 ESPHome）提供的实体，且该集成已使用红外接收器完成设置。只有在你选择了接收器时才会创建事件实体。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"SilverCrest"})," 集成提供以下实体。"]}),`
`,(0,i.jsxs)(s.h3,{id:"按钮",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"Power（电源）"})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：打开或关闭风扇。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"适用范围"}),"：所有支持的风扇。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"Speed（风速）"})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：循环切换可用的风速设置。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"适用范围"}),"：所有支持的风扇。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"Timer（定时）"})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：循环切换可用的定时设置和关闭选项。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"适用范围"}),"：所有支持的风扇。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"Oscillation（摆头）"})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：切换风扇的摆头功能。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"适用范围"}),"：所有支持的风扇。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"Mode（模式）"})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：循环切换可用的风扇模式，如 Sleep（睡眠）和 Nature（自然风），以及关闭选项（如果支持）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"适用范围"}),"：落地扇、塔扇和空调扇。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"Mist（喷雾）"})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：切换喷雾功能。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"适用范围"}),"：喷雾落地扇。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"事件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件",children:"#"}),"事件"]}),`
`,(0,i.jsx)(s.p,{children:"配置了红外接收器后会创建一个事件实体。每次接收到遥控器命令时它都会触发一个事件，因此你可以使用遥控器在 Home Assistant 中触发自动化。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Received command（接收到的命令）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：当红外接收器成功解码来自遥控器的命令时触发。事件类型对应遥控器上按下的按钮。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"事件类型"}),`：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Power（电源）(",(0,i.jsx)(s.code,{children:"power"}),")"]}),`
`,(0,i.jsxs)(s.li,{children:["Speed（风速）(",(0,i.jsx)(s.code,{children:"speed"}),")"]}),`
`,(0,i.jsxs)(s.li,{children:["Timer（定时）(",(0,i.jsx)(s.code,{children:"timer"}),")"]}),`
`,(0,i.jsxs)(s.li,{children:["Oscillation（摆头）(",(0,i.jsx)(s.code,{children:"osc"}),")"]}),`
`,(0,i.jsxs)(s.li,{children:["Mode（模式）(",(0,i.jsx)(s.code,{children:"mode"}),")"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：对于喷雾落地扇，",(0,i.jsx)(s.strong,{children:"Mode"})," 事件对应遥控器上的 ",(0,i.jsx)(s.strong,{children:"Mist"})," 按钮。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"silvercrest-红外自动化示例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#silvercrest-红外自动化示例",children:"#"}),"SilverCrest 红外自动化示例"]}),`
`,(0,i.jsx)(s.p,{children:"在自动化中使用风扇的按钮实体，以便在家中发生某些事情时发送命令。"}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(s.kbd,{children:"Cmd"}),"+",(0,i.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(s.h3,{id:"自动化房间有人且过热时切换风扇",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化房间有人且过热时切换风扇",children:"#"}),"自动化：房间有人且过热时切换风扇"]}),`
`,(0,i.jsxs)(s.p,{children:["以下示例在房间变为有人且温度高于 25 °C 时按下风扇的 ",(0,i.jsx)(s.strong,{children:"Power"})," 按钮。由于该按钮会切换风扇状态，此示例假设房间变为有人时风扇处于关闭状态。请将示例实体 ID 和温度阈值替换为适合你的 Home Assistant 实例的值。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"触发器"}),"：检测到房间有人"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"条件"}),"：房间温度高于 25 °C"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"动作"}),"：按下风扇的 ",(0,i.jsx)(s.strong,{children:"Power"})," 按钮"]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Toggle the fan when the room is occupied and too warm"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.room_occupancy"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: numeric_state"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.room_temperature"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      above: 25"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: button.press"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: button.silvercrest_tower_fan_power"})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(s.h3,{id:"设备状态",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备状态",children:"#"}),"设备状态"]}),`
`,(0,i.jsx)(s.p,{children:"该集成使用假定状态，这意味着 Home Assistant 无法读取设备的实际状态（例如，它是开还是关，或者当前的风速是多少）。"}),`
`,(0,i.jsxs)(s.h3,{id:"多台风扇",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#多台风扇",children:"#"}),"多台风扇"]}),`
`,(0,i.jsx)(s.p,{children:"每个红外发射器只能使用一台 SilverCrest 风扇。不同的 SilverCrest 风扇型号使用相同的红外代码，因此一个发射器无法独立控制多台风扇。"}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"设备不响应命令"}),`
`,(0,i.jsxs)(s.h3,{id:"症状",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状",children:"#"}),"症状"]}),`
`,(0,i.jsx)(s.p,{children:"你在 Home Assistant 中按下一个按钮，但设备没有响应。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"确保为该集成选择的红外发射器在 Home Assistant 中可用。"}),`
`,(0,i.jsxs)(s.li,{children:["确保发射器对准设备的红外接收器，并且视线无遮挡。更多详情，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/connectivity/infrared/index.html#about-device-placement-and-coverage",children:"关于设备摆放与覆盖范围"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"多台风扇响应命令"}),`
`,(0,i.jsxs)(s.h3,{id:"症状-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状-1",children:"#"}),"症状"]}),`
`,(0,i.jsx)(s.p,{children:"发送给一台 SilverCrest 风扇的命令也影响了另一台风扇。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.p,{children:["SilverCrest 风扇型号使用相同的红外代码。要控制多台风扇，请为每台风扇使用单独的发射器，并摆放风扇和发射器，使每个发射器对其对应的风扇有清晰的视线，但对其他风扇没有。例如，将它们放在不同的房间，或彼此视线之外。更多信息，请参阅",(0,i.jsx)(s.a,{href:"#multiple-fans",children:"多台风扇"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["有关更多故障排除步骤和指导，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/connectivity/infrared/index.html#troubleshooting",children:"红外故障排除"}),"部分。"]}),`
`,(0,i.jsxs)(s.p,{children:["如果你需要报告问题，请启用",(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#debug-logs-and-diagnostics",children:"调试日志"}),"，然后重新加载该集成。重现问题，然后禁用调试日志。调试日志文件将自动下载。"]}),`
`,(0,i.jsxs)(s.p,{children:["此外，如果仍然可行，请同时下载",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/diagnostics.html",children:"诊断"}),"数据。如果你已收集调试日志和诊断数据，请在问题报告中一并提供。"]}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。"}),`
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
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fsilvercrest_infrared.md"]={toc:[{id:"集成的使用方式",text:"集成的使用方式",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"不支持的设备",text:"不支持的设备",depth:2},{id:"为更多设备贡献支持",text:"为更多设备贡献支持",depth:3},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"按钮",text:"按钮",depth:3},{id:"事件",text:"事件",depth:3},{id:"silvercrest-红外自动化示例",text:"SilverCrest 红外自动化示例",depth:2},{id:"自动化房间有人且过热时切换风扇",text:"自动化：房间有人且过热时切换风扇",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"设备状态",text:"设备状态",depth:3},{id:"多台风扇",text:"多台风扇",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"症状",text:"症状",depth:3},{id:"解决方法",text:"解决方法",depth:4},{id:"症状-1",text:"症状",depth:3},{id:"解决方法-1",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"SilverCrest 红外",headingTitle:"SilverCrest 红外",frontmatter:{title:"SilverCrest 红外",ha_release:2026.11,ha_iot_class:"Assumed State",ha_codeowners:["@tr4nt0r"],ha_domain:"silvercrest_infrared",ha_integration_type:"device",ha_categories:["climate.fans_ventilation"],ha_config_flow:!0,ha_platforms:["button","diagnostics","event"],ha_quality_scale:"silver",ha_category:["Fans & ventilation"],description:"通过红外发射器控制 SilverCrest 红外设备的集成，并可在自动化中使用红外接收器接收其遥控器的信号。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"通过红外发射器控制 SilverCrest 红外设备的集成，并可在自动化中使用红外接收器接收其遥控器的信号。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:d})}}]);