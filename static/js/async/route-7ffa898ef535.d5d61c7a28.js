"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["wor"],{sk(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l"),l=i.r("A");function d(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"palazzetti",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#palazzetti",children:"#"}),"Palazzetti"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Palazzetti"})," 集成 集成可连接由 ",(0,r.jsx)(s.a,{href:"https://palazzettigroup.com/",rel:"noopener noreferrer",target:"_blank",children:"Palazzetti"}),` 制造的颗粒炉，
以及使用相同硬件架构的 OEM 或贴牌炉具（如 J\xf8tul、TurboFonte 等），
这些设备均配备 `,(0,r.jsx)(s.a,{href:"https://palazzettigroup.com/research-and-development/app/",rel:"noopener noreferrer",target:"_blank",children:"Connection Box"}),`。
它通过设备的本地 API 进行访问。第三方桥接器（如 `,(0,r.jsx)(s.a,{href:"https://github.com/Domochip/WPalaControl",rel:"noopener noreferrer",target:"_blank",children:"WPalaControl"}),`）
实现了兼容的 API，同样受此集成支持。`]}),`
`,(0,r.jsxs)(s.h2,{id:"支持的设备和品牌",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备和品牌",children:"#"}),"支持的设备和品牌"]}),`
`,(0,r.jsx)(s.p,{children:"此集成支持配备 Palazzetti Connection Box、OEM 等效产品或兼容桥接器（如 WPalaControl）的颗粒炉。许多制造商共享这种电子架构（Fumis 控制器）。"}),`
`,(0,r.jsx)(s.p,{children:"兼容品牌及其商用网关名称包括："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Casatelli"}),"（Kit Wi-Fi）"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Fonte Flamme"}),"（FFBox / FFBox2）"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Godin"}),"（Kit Wi-Fi C-Box）"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Invicta"}),"（Kit Wi-Fi C-Box）"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Jøtul"}),"（Jøtul Connection Box / CBox）"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Palazzetti"}),"（Palazzetti Connection Box）"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Royal 1915"}),"（Connection Box）"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"TurboFonte"}),"（Connection Box / CBox）"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"WPalaControl"}),"（开源硬件桥接器）"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"识别兼容硬件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#识别兼容硬件",children:"#"}),"识别兼容硬件"]}),`
`,(0,r.jsxs)(s.p,{children:["兼容的 Wi-Fi 模块直接连接到炉具的串行接口（RJ11/RJ12），通过本地网络 HTTP 通信（通常主机名为 ",(0,r.jsx)(s.code,{children:"connbox"}),"，或初始设置的 Wi-Fi SSID 为 ",(0,r.jsx)(s.code,{children:"connboxXXXXX"}),"），并且不需要云服务。"]}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsxs)(s.p,{children:[`
如果您的炉具配备的是 `,(0,r.jsx)(s.strong,{children:"Fumis WiRCU"})," Wi-Fi 模块（需要 MAC 地址和 PIN 码才能连接到 Fumis 云），请改用 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/fumis.html",children:"Fumis"})," 集成。"]})}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"您需要将 Connection Box 桥接器或 WPalaControl 添加到 Home Assistant 可访问的网络中。"}),`
`,(0,r.jsxs)(s.li,{children:[`您需要：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"知道 Connection Box 或 WPalaControl 在网络中的 IP 地址或主机名。"}),`
`,(0,r.jsx)(s.li,{children:"或者将 Connection Box 或 WPalaControl 配置为与 Home Assistant 在同一网络中使用 DHCP。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Palazzetti device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=palazzetti",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=palazzetti",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Palazzetti"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Host"})}),"（",(0,r.jsx)(s.code,{children:"string"}),"，必需）：您的 Connection Box 的 IP 地址或主机名。您可以在路由器中找到它，或在 Palazzetti 应用中的 ",(0,r.jsx)(s.strong,{children:"Settings"})," > ",(0,r.jsx)(s.strong,{children:"Diagnostic information"})," > ",(0,r.jsx)(s.strong,{children:"Ethernet"})," 或 ",(0,r.jsx)(s.strong,{children:"Wifi"})," 下找到。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"气候",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#气候",children:"#"}),"气候"]}),`
`,(0,r.jsx)(s.p,{children:"Palazzetti 集成提供了一个气候实体（entity），可用于读取室温、启动和停止炉具、设置目标温度以及设置风扇速度。"}),`
`,(0,r.jsxs)(s.h3,{id:"集成动作",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成动作",children:"#"}),"集成动作"]}),`
`,(0,r.jsxs)(s.p,{children:["此集成支持以下动作（参见 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/climate/index.html",children:"Climate"}),"）。"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"/home-assistant/integrations/climate/index.html#action-set-temperature",children:(0,r.jsx)(s.code,{children:"set_temperature"})})}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/integrations/climate/index.html#action-set-hvac-mode",children:(0,r.jsx)(s.code,{children:"set_hvac_mode"})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"heat"})," 为加热模式"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"off"})," 为关闭炉具"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/integrations/climate/index.html#action-set-fan-mode",children:(0,r.jsx)(s.code,{children:"set_fan_mode"})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"0"})," 到 ",(0,r.jsx)(s.code,{children:"5"}),"，风扇速度逐渐增加"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"High"})," 为最高可用风扇速度"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Auto"})," 让炉具自动设置最佳风扇速度"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"按钮",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,r.jsx)(s.p,{children:"对于支持的炉具，此集成提供一个“静音”按钮，用于触发静音模式。"}),`
`,(0,r.jsxs)(s.h2,{id:"数字",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字",children:"#"}),"数字"]}),`
`,(0,r.jsx)(s.p,{children:"当设备支持时，Palazzetti 集成提供对以下元素的控制："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["炉具的燃烧功率，范围为 ",(0,r.jsx)(s.code,{children:"1"})," 到 ",(0,r.jsx)(s.code,{children:"5"}),"。"]}),`
`,(0,r.jsx)(s.li,{children:"左风扇和右风扇的速度。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsx)(s.p,{children:"Palazzetti 集成为提供这些功能的产品提供以下传感器："}),`
`,(0,r.jsx)(s.p,{children:"状态传感器："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`状态（当前运行状态）可以取以下值：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"off"}),"：关闭"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"off_timer"}),"：定时关闭"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"test_fire"}),"：点火测试"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"heatup"}),"：颗粒送料"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"fueling"}),"：点火中"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"ign_test"}),"：燃料检查"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"burning"}),"：运行中"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"burning_mod"}),"：运行中 - 调节模式"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"unknown"}),"：未知"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"cool_fluid"}),"：待机"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"fire_stop"}),"：关机"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"clean_fire"}),"：燃烧盘清洁"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"cool"}),"：冷却中"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"cleanup"}),"：最终清洁"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"ecomode"}),"：节能模式"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"chimney_alarm"}),"：烟囱报警"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"grate_error"}),"：炉栅错误"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"pellet_water_error"}),"：颗粒探针或回水错误"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"t05_error"}),"：T05 错误，探针断开或故障"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"hatch_door_open"}),"：加料口或炉门打开"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"pressure_error"}),"：安全压力开关错误"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"main_probe_failure"}),"：主探针故障"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"flue_probe_failure"}),"：烟气探针故障"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"exhaust_temp_high"}),"：排气温度过高"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"pellet_finished"}),"：颗粒耗尽或点火失败"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"firewood_finished"}),"：木柴燃尽"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"cooling"}),"：冷却中"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"general_error"}),"：一般错误"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"door_open"}),"：炉门打开"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"temp_too_high"}),"：温度过高"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"cleaning_warning"}),"：清洁警告"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"fuel_error"}),"：燃料错误"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"温度传感器："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"出风温度（°C）"}),`
`,(0,r.jsx)(s.li,{children:"木材燃烧温度（°C）"}),`
`,(0,r.jsx)(s.li,{children:"室温（°C）"}),`
`,(0,r.jsx)(s.li,{children:"回水温度（°C）"}),`
`,(0,r.jsx)(s.li,{children:"水箱水温（°C）"}),`
`,(0,r.jsx)(s.li,{children:"水暖温度 1（°C）"}),`
`,(0,r.jsx)(s.li,{children:"水暖温度 2（°C）"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"燃料传感器："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"颗粒数量（kg - 累计消耗量）"}),`
`,(0,r.jsx)(s.li,{children:"颗粒料位（cm - 当前料位）"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"可能的使用场景",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可能的使用场景",children:"#"}),"可能的使用场景"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"控制运行、温度和风扇。"}),`
`,(0,r.jsx)(s.li,{children:"在颗粒料位低或耗尽时，或炉具出错时接收警报。"}),`
`,(0,r.jsx)(s.li,{children:"根据是否有人在家自动启动或停止炉具。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"自动化",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化",children:"#"}),"自动化"]}),`
`,(0,r.jsx)(s.p,{children:"通过以下自动化示例快速上手。"}),`
`,(0,r.jsxs)(s.h3,{id:"当最后一个人离开家时自动降低温度",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#当最后一个人离开家时自动降低温度",children:"#"}),"当最后一个人离开家时自动降低温度"]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"YAML 配置示例"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Lower the temperature when last person leaves"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"description"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Lower the temperature when last person leaves the home"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"mode"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" single"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"zone.home"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    to"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" climate.set_temperature"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      temperature"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 16"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" climate.my_stove"})]})]})})}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"数据更新",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(s.p,{children:"Palazzetti 集成每 60 秒 轮询 一次设备以获取新数据。"}),`
`,(0,r.jsxs)(s.h2,{id:"已知限制",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(s.p,{children:["此集成尚",(0,r.jsx)(s.strong,{children:"不"}),"支持以下功能和传感器："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"配备相应硬件的炉具型号上的灯光和炉门实体。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"故障排除",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"开/关开关并不总是有效"}),`
`,(0,r.jsxs)(s.p,{children:["在某些操作期间，无法打开或关闭炉具。此动作仅在炉具状态处于以下状态之一时可用：",(0,r.jsx)(s.code,{children:"off"}),"、",(0,r.jsx)(s.code,{children:"off_timer"}),"、",(0,r.jsx)(s.code,{children:"burning"}),"、",(0,r.jsx)(s.code,{children:"burning_mod"}),"、",(0,r.jsx)(s.code,{children:"cool_fluid"}),`、
`,(0,r.jsx)(s.code,{children:"clean_fire"}),"、",(0,r.jsx)(s.code,{children:"cooling"}),"、",(0,r.jsx)(s.code,{children:"ecomode"}),"、",(0,r.jsx)(s.code,{children:"firewood_finished"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"移除集成",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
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
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(d,{...e})}):d(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fpalazzetti.md"]={toc:[{id:"支持的设备和品牌",text:"支持的设备和品牌",depth:2},{id:"识别兼容硬件",text:"识别兼容硬件",depth:3},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"气候",text:"气候",depth:2},{id:"集成动作",text:"集成动作",depth:3},{id:"按钮",text:"按钮",depth:2},{id:"数字",text:"数字",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"可能的使用场景",text:"可能的使用场景",depth:2},{id:"自动化",text:"自动化",depth:2},{id:"当最后一个人离开家时自动降低温度",text:"当最后一个人离开家时自动降低温度",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Palazzetti",headingTitle:"Palazzetti",frontmatter:{title:"Palazzetti",ha_release:2024.11,ha_domain:"palazzetti",ha_integration_type:"device",ha_category:["Thermostats & heating"],ha_iot_class:"Local Polling",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@dotvav"],ha_platforms:["button","climate","diagnostics","number","sensor"],description:"如何在 Home Assistant 中集成 Palazzetti 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何在 Home Assistant 中集成 Palazzetti 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:t})}}]);