"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["pes"],{Feq(s,e,r){r.N(e);var i=r.r("X1"),n=r.r("l"),l=r.r("A");function d(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"led-infrared",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#led-infrared",children:"#"}),"LED Infrared"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"LED Infrared"})," 集成可让您控制任何之前已在 Home Assistant 中配置好的红外发射器所对应的灯。如果您还配置了红外接收器，它也可以接收来自遥控器的命令，从而让您使用遥控器在 Home Assistant 中触发自动化。"]}),`
`,(0,i.jsx)(e.p,{children:"由于该集成通过红外通信，它以单向、即发即忘的方式工作：命令会发送到灯，但没有反馈通道来确认灯的当前状态。因此该集成使用假定状态。"}),`
`,(0,i.jsxs)(e.h2,{id:"如何使用该集成",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如何使用该集成",children:"#"}),"如何使用该集成"]}),`
`,(0,i.jsx)(e.p,{children:"设置完成后，您可以通过创建的灯实体从 Home Assistant 控制 LED 设备。使用它可以打开或关闭灯、调节亮度以及选择支持的效果。如果您配置了红外接收器，事件实体可让您通过遥控器触发自动化。"}),`
`,(0,i.jsxs)(e.h2,{id:"支持的设备",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(e.p,{children:"该集成支持许多使用通用红外遥控器的品牌和非品牌 LED 灯泡、灯具和 LED 灯带控制器。如果您的设备使用下面列出的遥控器之一，则它可能与此集成兼容。"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"44-key remote"}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.img,{src:"/home-assistant/images/integrations/led_infrared/44-key.png",alt:"44-key remote"})}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"40-key remote"}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.img,{src:"/home-assistant/images/integrations/led_infrared/40-key.png",alt:"40-key remote"})}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"24-key remote"}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.img,{src:"/home-assistant/images/integrations/led_infrared/24-key.png",alt:"24-key remote"})}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"21-key remote"}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.img,{src:"/home-assistant/images/integrations/led_infrared/21-key.png",alt:"21-key remote"})}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"13-key remote"}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.img,{src:"/home-assistant/images/integrations/led_infrared/13-key.png",alt:"13-key remote"})}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"10-key remote"}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.img,{src:"/home-assistant/images/integrations/led_infrared/10-key.png",alt:"10-key remote"})}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"前提条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.p,{children:["此集成需要一个已在 Home Assistant 中设置完成、并提供 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/infrared/index.html",children:"红外"})," 实体 的红外遥控适配器（代理）。有关可以使用的遥控适配器，请参阅 ",(0,i.jsx)(e.a,{href:"/home-assistant/connectivity/infrared/index.html#infrared-remote-adapters",children:"红外遥控适配器"}),"。"]}),`
`,(0,i.jsx)(e.p,{children:"例如，您可以使用一个 ESPHome 设备，将其红外 LED 对准您的灯。"}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 LED Infrared device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=led_infrared",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["转到 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[`在右下角，选择
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=led_infrared",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"LED Infrared"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"选择与您的遥控器匹配的设备类型，然后选择一个红外发射器。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Device type"})}),"：LED 灯泡、灯具或控制器所使用的遥控器类型。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Infrared emitter"})}),"：用于向您的设备发送命令的红外发射器实体。这必须是由硬件集成（例如 ESPHome）提供的、且已设置好红外发射器的实体。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Infrared receiver"})}),"：用于接收遥控器命令的红外接收器实体。这必须是由硬件集成（例如 ESPHome）提供的、且已设置好红外接收器的实体。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"支持的功能",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"LED Infrared"})," 集成提供以下实体。"]}),`
`,(0,i.jsxs)(e.h3,{id:"灯",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯",children:"#"}),"灯"]}),`
`,(0,i.jsx)(e.p,{children:"配置红外发射器后会创建一个灯实体。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"灯"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：表示 LED 设备，并允许使用红外（IR）命令对其进行控制。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"支持的功能"}),"：打开、关闭以及选择效果。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"可用效果"}),"：取决于所配置红外遥控器的功能。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"按钮",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"亮度增加"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：将灯的亮度提高一档。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"适用于"}),"：10 键遥控器、13 键遥控器、21 键遥控器、24 键遥控器、40 键遥控器、44 键遥控器"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"亮度降低"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：将灯的亮度降低一档。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"适用于"}),"：10 键遥控器、13 键遥控器、21 键遥控器、24 键遥控器、40 键遥控器、44 键遥控器"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"定时器"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：启用定时器，在重复的 24 小时周期内，灯亮 6 小时、灭 18 小时。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"适用于"}),"：13 键遥控器"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"定时器 2h"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：启用定时器，在重复的 24 小时周期内，灯亮 2 小时、灭 22 小时。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"适用于"}),"：10 键遥控器"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"定时器 4h"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：启用定时器，在重复的 24 小时周期内，灯亮 4 小时、灭 20 小时。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"适用于"}),"：10 键遥控器"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"定时器 6h"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：启用定时器，在重复的 24 小时周期内，灯亮 6 小时、灭 18 小时。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"适用于"}),"：10 键遥控器"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"定时器 8h"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：启用定时器，在重复的 24 小时周期内，灯亮 8 小时、灭 16 小时。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"适用于"}),"：10 键遥控器"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"加速"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：提高当前所选动态效果的速度。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"适用于"}),"：40 键遥控器、44 键遥控器"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"减速"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：降低当前所选动态效果的速度。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"适用于"}),"：40 键遥控器、44 键遥控器"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"白色亮度增加"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：将专用白色 LED 的亮度提高一档。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"适用于"}),"：40 键遥控器"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"白色亮度降低"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：将专用白色 LED 的亮度降低一档。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"适用于"}),"：40 键遥控器"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"白色开"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：打开专用白色 LED，而不影响 RGB LED。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"适用于"}),"：40 键遥控器"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"白色关"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：关闭专用白色 LED，而不影响 RGB LED。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"适用于"}),"：40 键遥控器"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"白色亮度 25%"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：将专用白色 LED 的亮度设置为 25%。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"适用于"}),"：40 键遥控器"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"白色亮度 50%"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：将专用白色 LED 的亮度设置为 50%。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"适用于"}),"：40 键遥控器"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"白色亮度 75%"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：将专用白色 LED 的亮度设置为 75%。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"适用于"}),"：40 键遥控器"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"白色亮度 100%"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：将专用白色 LED 的亮度设置为 100%。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"适用于"}),"：40 键遥控器"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"红色增加"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：将红色颜色通道的强度提高一档。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"适用于"}),"：44 键遥控器"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"红色降低"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：将红色颜色通道的强度降低一档。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"适用于"}),"：44 键遥控器"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"绿色增加"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：将绿色颜色通道的强度提高一档。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"适用于"}),"：44 键遥控器"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"绿色降低"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：将绿色颜色通道的强度降低一档。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"适用于"}),"：44 键遥控器"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"蓝色增加"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：将蓝色颜色通道的强度提高一档。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"适用于"}),"：44 键遥控器"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"蓝色降低"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：将蓝色颜色通道的强度降低一档。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"适用于"}),"：44 键遥控器"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"速度增加"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：提高当前活动效果的播放速度。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"适用于"}),"：21 键遥控器"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"速度降低"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：降低当前活动效果的播放速度。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"适用于"}),"：21 键遥控器"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"模式增加"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：切换到下一个效果。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"适用于"}),"：21 键遥控器"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"模式降低"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：切换到上一个效果。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"适用于"}),"：21 键遥控器"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"事件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件",children:"#"}),"事件"]}),`
`,(0,i.jsx)(e.p,{children:"配置红外接收器后会创建一个事件实体。每次接收到遥控器命令时它都会触发一个事件，因此您可以使用遥控器在 Home Assistant 中触发自动化。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"接收到的命令"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：当从红外接收器解码出遥控器命令时触发。触发的事件类型与遥控器上按下的按钮相对应。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"事件类型"}),"：取决于所配置红外遥控器的功能。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"备注"}),"：仅处理所配置遥控器支持的命令。来自其他遥控器的信号将被忽略。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"led-infrared-自动化示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#led-infrared-自动化示例",children:"#"}),"LED Infrared 自动化示例"]}),`
`,(0,i.jsxs)(e.p,{children:["以下示例演示了如何自动化 LED Infrared 设备。有关更多自动化示例，请参阅灯平台的",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/light/index.html#list-of-actions",children:"动作参考"}),"。"]}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(e.kbd,{children:"Cmd"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(e.h3,{id:"自动化夜间打开-led-灯带",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化夜间打开-led-灯带",children:"#"}),"自动化：夜间打开 LED 灯带"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),"：日落"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"条件"}),"：可选条件（如需要）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),"：打开灯"]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"夜间打开 LED 灯带的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Turn on the LEDs during the night"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: sun.sunset"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: light.turn_on"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: light.led_strip"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"已知限制",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsx)(e.p,{children:"该集成使用假定状态，这意味着 Home Assistant 无法读取灯的实际状态（例如，它是开还是关，或者当前亮度是多少）。"}),`
`,(0,i.jsxs)(e.h2,{id:"故障排除",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsx)(e.p,{children:"如果您的 LED Infrared 设置未按预期工作，请首先确保红外发射器和接收器实体在 Home Assistant 中可用，并且您的红外硬件放置位置正确。如果您使用的是红外接收器，请验证您的遥控器是否正在发送 Home Assistant 可以检测到的信号。"}),`
`,(0,i.jsx)(e.p,{children:"某些遥控器可能与其他设备使用重叠的红外代码，这可能导致相同的代码被解释为不同的功能。如果您注意到异常行为，请尝试隔离该遥控器，或检查是否有其他红外设备正在使用类似的代码。"}),`
`,(0,i.jsxs)(e.p,{children:["有关其他故障排除步骤和指导，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/connectivity/infrared/index.html#troubleshooting",children:"红外故障排除"}),"部分。"]}),`
`,(0,i.jsxs)(e.p,{children:["如果您需要报告问题，请启用",(0,i.jsx)(e.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#debug-logs-and-diagnostics",children:"调试日志记录"}),"，然后重新加载该集成。重现问题后，禁用调试日志记录，并将自动下载的调试日志附加到您的报告中。"]}),`
`,(0,i.jsxs)(e.h2,{id:"移除集成",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(e.p,{children:"该集成遵循标准的集成移除流程。"}),`
`,(0,i.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"设备"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集线器"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"服务"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["要确认，请选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(e.strong,{children:"移除"}),"或",(0,i.jsx)(e.strong,{children:"保留"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function h(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(d,{...s})}):d(s)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fled_infrared.md"]={toc:[{id:"如何使用该集成",text:"如何使用该集成",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"灯",text:"灯",depth:3},{id:"按钮",text:"按钮",depth:3},{id:"事件",text:"事件",depth:3},{id:"led-infrared-自动化示例",text:"LED Infrared 自动化示例",depth:2},{id:"自动化夜间打开-led-灯带",text:"自动化：夜间打开 LED 灯带",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"LED Infrared",headingTitle:"LED Infrared",frontmatter:{title:"LED Infrared",ha_release:2026.8,ha_domain:"led_infrared",ha_integration_type:"device",ha_category:["Lighting"],ha_iot_class:"Assumed State",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@tr4nt0r"],ha_platforms:["button","diagnostics","event","light"],description:"通过红外发射器控制 LED 红外灯，并通过红外接收器接收遥控器命令的集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"通过红外发射器控制 LED 红外灯，并通过红外接收器接收遥控器命令的集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:h})}}]);