"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["8uo"],{YNb(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l"),l=i.r("A");function t(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"switcher",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#switcher",children:"#"}),"Switcher"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Switcher"})," 集成 集成允许您在本地控制 ",(0,r.jsx)(e.a,{href:"https://www.switcher.co.il/",rel:"noopener noreferrer",target:"_blank",children:"Switcher 设备"}),"，无需云连接。"]}),`
`,(0,r.jsx)(e.p,{children:"使用它可以将您的热水器、插座、卷帘、灯光和空调接入 Home Assistant。例如，您可以在醒来前加热水、在日落时关闭卷帘、在睡前为卧室降温，或跟踪热水器的用电量。"}),`
`,(0,r.jsxs)(e.h2,{id:"支持的设备",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,r.jsx)(e.p,{children:"以下设备已知可被该集成支持："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"Switcher Power Plug"}),`
`,(0,r.jsx)(e.li,{children:"Switcher Touch（固件 1.51 及以上）"}),`
`,(0,r.jsx)(e.li,{children:"Switcher V2（Espressif 芯片组 - 固件 3.21 及以上）"}),`
`,(0,r.jsx)(e.li,{children:"Switcher V2（Qualcomm 芯片组 - 固件 72.32 及以上）"}),`
`,(0,r.jsx)(e.li,{children:"Switcher V4"}),`
`,(0,r.jsx)(e.li,{children:"Switcher Mini"}),`
`,(0,r.jsx)(e.li,{children:"Switcher Breeze"}),`
`,(0,r.jsx)(e.li,{children:"Switcher Runner"}),`
`,(0,r.jsx)(e.li,{children:"Switcher Runner Mini"}),`
`,(0,r.jsx)(e.li,{children:"Switcher Runner S11"}),`
`,(0,r.jsx)(e.li,{children:"Switcher Runner S12"}),`
`,(0,r.jsx)(e.li,{children:"Switcher Light SL01"}),`
`,(0,r.jsx)(e.li,{children:"Switcher Light SL01 Mini"}),`
`,(0,r.jsx)(e.li,{children:"Switcher Light SL02"}),`
`,(0,r.jsx)(e.li,{children:"Switcher Light SL02 Mini"}),`
`,(0,r.jsx)(e.li,{children:"Switcher Light SL03"}),`
`,(0,r.jsx)(e.li,{children:"Switcher Heater"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"前提条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(e.p,{children:"在集成能够发现设备之前，您需要使用 Switcher 应用将其连接到您的网络。"}),`
`,(0,r.jsx)(e.p,{children:"为了增强安全性，某些 Switcher 设备需要令牌（token）才能运行。以下设备需要令牌："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"Switcher Runner S11"}),`
`,(0,r.jsx)(e.li,{children:"Switcher Runner S12"}),`
`,(0,r.jsx)(e.li,{children:"Switcher Light SL01"}),`
`,(0,r.jsx)(e.li,{children:"Switcher Light SL01 Mini"}),`
`,(0,r.jsx)(e.li,{children:"Switcher Light SL02"}),`
`,(0,r.jsx)(e.li,{children:"Switcher Light SL02 Mini"}),`
`,(0,r.jsx)(e.li,{children:"Switcher Light SL03"}),`
`,(0,r.jsx)(e.li,{children:"Switcher Heater"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"要将基于令牌的 Switcher 设备与 Home Assistant 集成，您需要以下信息："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"您的 Switcher 账户用户名"}),"：要找到用户名，请打开 Switcher 应用。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"本地控制密钥令牌"}),`：要找到本地控制密钥令牌，请访问
`,(0,r.jsx)(e.a,{href:"https://switcher.co.il/GetKey/",rel:"noopener noreferrer",target:"_blank",children:"Switcher GetKey API"}),`，输入您的 Switcher 账户用户名（即电子邮件地址），然后按下
`,(0,r.jsx)(e.strong,{children:"Send Me The Code"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["令牌将通过电子邮件发送给您。它看起来类似于这样：",(0,r.jsx)(e.code,{children:"zvVvd7JxtN7CgvkD1Psujw=="})]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 Switcher hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=switcher_kis",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["转到 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[`在右下角，选择
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=switcher_kis",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"Switcher"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"支持的功能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsx)(e.p,{children:"该集成创建的实体取决于 Switcher 设备的类型。"}),`
`,(0,r.jsxs)(e.h3,{id:"按钮",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,r.jsx)(e.p,{children:"对于 Switcher Breeze，该集成提供以下按钮："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["对于还会通过其他方式控制、或经常与 Switcher Breeze 状态不同步的设备，有 ",(0,r.jsx)(e.strong,{children:"Assume on"})," 和 ",(0,r.jsx)(e.strong,{children:"Assume off"})," 按钮。使用它们可以告诉 Switcher Breeze 您的设备当前是否正在运行，而无需向设备发送新命令。"]}),`
`,(0,r.jsxs)(e.li,{children:["对于不支持垂直摆风状态的设备，该集成提供单独的 ",(0,r.jsx)(e.strong,{children:"Vertical swing on"})," 和 ",(0,r.jsx)(e.strong,{children:"Vertical swing off"})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"空调climate",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#空调climate",children:"#"}),"空调（Climate）"]}),`
`,(0,r.jsx)(e.p,{children:"对于 Switcher Breeze，该集成提供一个 climate 实体来控制连接到 Switcher Breeze 的空调。Switcher Breeze 使用红外命令控制空调，使用的是您在 Switcher 应用中为空调选择的遥控器。可用选项取决于该遥控器支持的功能："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"HVAC 模式"}),"：",(0,r.jsx)(e.strong,{children:"Off"}),"，以及遥控器支持的模式：",(0,r.jsx)(e.strong,{children:"Cool"}),"、",(0,r.jsx)(e.strong,{children:"Heat"}),"、",(0,r.jsx)(e.strong,{children:"Fan only"}),"、",(0,r.jsx)(e.strong,{children:"Dry"})," 和 ",(0,r.jsx)(e.strong,{children:"Heat/Cool"}),"（空调的自动模式）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"目标温度"}),"：以整摄氏度设置，在遥控器支持的范围内。仅在支持温度控制的模式下可用。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"风扇模式"}),"：",(0,r.jsx)(e.strong,{children:"Low"}),"、",(0,r.jsx)(e.strong,{children:"Medium"}),"、",(0,r.jsx)(e.strong,{children:"High"})," 和 ",(0,r.jsx)(e.strong,{children:"Auto"}),"（如果遥控器在当前模式下支持风扇档位）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"摆风模式"}),"：",(0,r.jsx)(e.strong,{children:"Vertical"})," 或 ",(0,r.jsx)(e.strong,{children:"Off"}),"（如果遥控器支持用一条命令开启和关闭垂直摆风）。对于使用单独命令的遥控器，请改用 ",(0,r.jsx)(e.strong,{children:"Vertical swing on"})," 和 ",(0,r.jsx)(e.strong,{children:"Vertical swing off"})," 按钮。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"当前温度"}),"：由 Switcher Breeze 测量的室温。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"卷帘covers",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#卷帘covers",children:"#"}),"卷帘（Covers）"]}),`
`,(0,r.jsx)(e.p,{children:"对于 Switcher 卷帘控制设备（Switcher Runner、Switcher Runner Mini、Switcher Runner S11、Switcher Runner S12），该集成允许您控制其卷帘的开/关状态、设置特定的卷帘位置，并获取卷帘方向（UP/DOWN/STOP）的信息。"}),`
`,(0,r.jsxs)(e.h3,{id:"灯光lights",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯光lights",children:"#"}),"灯光（Lights）"]}),`
`,(0,r.jsx)(e.p,{children:"对于 Switcher 灯光控制设备（Switcher Runner S11、Switcher Runner S12 和 Switcher Lights），该集成允许您控制其灯光的开/关状态。"}),`
`,(0,r.jsxs)(e.h3,{id:"传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsx)(e.p,{children:"对于 Switcher 电源控制设备（Switcher Power Plug、Switcher Touch、Switcher V2/V4、Switcher Mini、Switcher Heater），该集成提供以下传感器："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Shutdown time"}),"（关闭时间）：设备将关闭的日期和时间，无论是自动关闭还是定时器关闭。当没有定时器运行时，该传感器为 ",(0,r.jsx)(e.strong,{children:"Unknown"}),"。Switcher Power Plug 不提供此功能。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Auto-off"}),"（自动关闭）：设备上配置的自动关闭时间限制，默认以分钟显示。此传感器默认禁用。Switcher Power Plug 不提供此功能。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Electric current"}),"（电流）：以安培为单位的电流，例如 12.5 A。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Power consumption"}),"（功耗）：以瓦特为单位的功耗，例如 2756 W。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"对于 Switcher Breeze，该集成提供以下传感器："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Current temperature"}),"（当前温度）：以摄氏度为单位的当前温度，例如 25.0 °C。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"开关switches",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关switches",children:"#"}),"开关（Switches）"]}),`
`,(0,r.jsx)(e.p,{children:"对于 Switcher 电源控制设备（Switcher Power Plug、Switcher Touch、Switcher V2/V4、Switcher Mini、Switcher Heater），该集成提供一个开关来打开和关闭设备。"}),`
`,(0,r.jsx)(e.p,{children:"对于 Switcher 卷帘控制设备（Switcher Runner、Switcher Runner Mini、Switcher Runner S11、Switcher Runner S12），该集成允许您控制其童锁状态；ON 表示锁定，OFF 表示解锁。"}),`
`,(0,r.jsxs)(e.h2,{id:"动作列表",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"switcher-自动化示例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#switcher-自动化示例",children:"#"}),"Switcher 自动化示例"]}),`
`,(0,r.jsx)(e.p,{children:"Switcher 设备与自动化配合良好。以下是一些帮助您入门的想法。"}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,r.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,r.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,r.jsx)(e.kbd,{children:"Cmd"}),"+",(0,r.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,r.jsxs)(e.h3,{id:"自动化在您醒来前加热水",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化在您醒来前加热水",children:"#"}),"自动化：在您醒来前加热水"]}),`
`,(0,r.jsx)(e.p,{children:"在早晨准备好热水，而无需整夜开启热水器。在工作日的 6:00，此自动化会打开热水器 45 分钟。之后热水器会自行关闭。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"触发器"}),"：时间：在工作日的 06:00"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：使用定时器打开
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"目标"}),"：热水器（",(0,r.jsx)(e.code,{children:"switch.switcher_kis_boiler"}),"）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"定时器"}),"：45"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"起床前加热热水的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Heat water before waking up"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "06:00:00"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      weekday:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - mon"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - tue"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - wed"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - thu"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - fri"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: switcher_kis.turn_on_with_timer"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: switch.switcher_kis_boiler"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        timer_minutes: 45"})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"自动化在日落时关闭卷帘",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化在日落时关闭卷帘",children:"#"}),"自动化：在日落时关闭卷帘"]}),`
`,(0,r.jsx)(e.p,{children:"在太阳下山时关闭卷帘。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"触发器"}),"：太阳：在日落时"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：关闭卷帘
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"目标"}),"：客厅卷帘（",(0,r.jsx)(e.code,{children:"cover.living_room_shutter"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"日落时关闭卷帘的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Close the shutters at sunset"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: sun"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      event: sunset"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: cover.close_cover"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: cover.living_room_shutter"})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"自动化在睡前为卧室降温",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化在睡前为卧室降温",children:"#"}),"自动化：在睡前为卧室降温"]}),`
`,(0,r.jsx)(e.p,{children:"在您上床睡觉前开始为卧室降温。每天 21:30，此自动化会将空调设置为制冷至 24 °C。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"触发器"}),"：时间：在 21:30"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：设置恒温器目标温度
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"目标"}),"：卧室空调（",(0,r.jsx)(e.code,{children:"climate.bedroom_air_conditioner"}),"）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"温度"}),"：24"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"HVAC 模式"}),"：Cool"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"睡前给卧室降温的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Cool the bedroom before bedtime"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "21:30:00"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: climate.set_temperature"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: climate.bedroom_air_conditioner"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        temperature: 24"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        hvac_mode: cool"})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"自动化使用功率传感器保持空调状态同步",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化使用功率传感器保持空调状态同步",children:"#"}),"自动化：使用功率传感器保持空调状态同步"]}),`
`,(0,r.jsxs)(e.p,{children:["如果 Switcher Breeze 错过了来自空调自带遥控器的命令，Home Assistant 中的状态可能会失去同步。如果您测量空调的用电量，例如使用智能插座或电能表，您可以用它来自动纠正状态。当用电量上升时，此自动化会按下 ",(0,r.jsx)(e.strong,{children:"Assume on"})," 按钮。当用电量下降时，它会按下 ",(0,r.jsx)(e.strong,{children:"Assume off"})," 按钮。这些按钮仅更新 Home Assistant 中的状态，不会向空调发送命令。"]}),`
`,(0,r.jsx)(e.p,{children:"调整功率阈值以匹配您的空调。选择一个低于空调仅风扇运行时功率的关闭阈值，这样在空调暂停制冷时状态就不会改变。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"触发器"}),`：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["数值状态：空调功率高于 30 W 持续 2 分钟，触发器 ID 为 ",(0,r.jsx)(e.code,{children:"on"})]}),`
`,(0,r.jsxs)(e.li,{children:["数值状态：空调功率低于 10 W 持续 5 分钟，触发器 ID 为 ",(0,r.jsx)(e.code,{children:"off"})]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：选择
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"选项 1"}),"：由 ",(0,r.jsx)(e.code,{children:"on"}),` 触发
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：按下按钮
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"目标"}),"：卧室空调 Assume on（",(0,r.jsx)(e.code,{children:"button.bedroom_air_conditioner_assume_on"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"选项 2"}),"：由 ",(0,r.jsx)(e.code,{children:"off"}),` 触发
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：按下按钮
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"目标"}),"：卧室空调 Assume off（",(0,r.jsx)(e.code,{children:"button.bedroom_air_conditioner_assume_off"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"保持空调状态同步的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Sync air conditioner state with power use"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.air_conditioner_power"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      above: 30"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      for:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        minutes: 2"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      id: "on"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.air_conditioner_power"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      below: 10"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      for:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        minutes: 5"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      id: "off"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - choose:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - conditions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            - condition: trigger"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'              id: "on"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          sequence:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            - action: button.press"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"              target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"                entity_id: button.bedroom_air_conditioner_assume_on"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - conditions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            - condition: trigger"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'              id: "off"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          sequence:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            - action: button.press"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"              target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"                entity_id: button.bedroom_air_conditioner_assume_off"})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"将剩余时间显示为倒计时",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将剩余时间显示为倒计时",children:"#"}),"将剩余时间显示为倒计时"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Shutdown time"})," 传感器显示设备将何时关闭。如果您更喜欢 ",(0,r.jsx)(e.code,{children:"HH:MM:SS"})," 格式的倒计时，可以基于 ",(0,r.jsx)(e.strong,{children:"Shutdown time"})," 传感器创建一个",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/template/index.html",children:"模板传感器"}),"。下面的示例每 5 秒更新一次，并在没有定时器运行时显示 ",(0,r.jsx)(e.code,{children:"00:00:00"}),"。请将 ",(0,r.jsx)(e.code,{children:"sensor.water_heater_shutdown_time"})," 替换为您 ",(0,r.jsx)(e.strong,{children:"Shutdown time"})," 传感器的实体 ID。"]}),`
`,(0,r.jsxs)(e.p,{children:["将以下内容添加到您的 ",(0,r.jsx)(e.code,{children:"configuration.yaml"})," 中："]}),`
`,(0,r.jsxs)(e.p,{children:["更改 ",(0,r.jsx)(e.code,{children:"configuration.yaml"})," 文件后，",(0,r.jsx)(e.a,{href:"/home-assistant/docs/configuration/index.html#reloading-the-configuration-to-apply-changes",children:"重启 Home Assistant"})," 以应用更改。  该集成现在显示在集成页面的 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 下方。其实体列在集成卡片本身以及 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/entities/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/entities.svg",alt:"Open Entities in your Home Assistant instance."})})," 标签页上。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time_pattern"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        seconds"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/5"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.water_heater_shutdown_time"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    sensor"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Water heater remaining time"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        unique_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" water_heater_remaining_time"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        icon"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" mdi:av-timer"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        state"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {% set entity = 'sensor.water_heater_shutdown_time' %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {% set s = 0 %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {% if has_value(entity) %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            {% set left = states(entity) | as_datetime - now() %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            {% set s = [left.total_seconds() | int, 0] | max %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {% endif %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ '%02d:%02d:%02d' % (s // 3600, s % 3600 // 60, s % 60) }}"})})]})})}),`
`,(0,r.jsxs)(e.h2,{id:"数据更新",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(e.p,{children:"Switcher 设备会将其状态推送到 Home Assistant。每个设备每隔几秒就会在本地网络上广播其当前状态，集成在收到广播后立即更新实体。没有轮询。"}),`
`,(0,r.jsx)(e.p,{children:"如果 Home Assistant 在 30 秒内未收到来自设备的广播，该设备的实体将被标记为不可用。一旦收到下一个广播，它们就会再次变为可用。"}),`
`,(0,r.jsxs)(e.h2,{id:"已知限制",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["该集成依赖于来自 Switcher 设备的广播，因此 Home Assistant 和设备需要位于同一本地网络上。如果它们位于不同的网络（如不同的 VLAN 或子网），您需要在它们之间转发广播流量。详情请参阅",(0,r.jsx)(e.a,{href:"#devices-are-not-discovered-or-become-unavailable",children:"设备未被发现或变为不可用"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["Switcher Breeze 会接收来自空调自带遥控器的命令以保持其状态最新。如果它错过了某个命令，例如因为遥控器没有对准它，Home Assistant 中的状态可能会失去同步。使用 ",(0,r.jsx)(e.strong,{children:"Assume on"})," 和 ",(0,r.jsx)(e.strong,{children:"Assume off"})," 按钮来纠正它。要自动纠正，请参阅",(0,r.jsx)(e.a,{href:"#automation-keep-the-air-conditioner-state-in-sync-using-a-power-sensor",children:"使用功率传感器保持空调状态同步"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"只有当集成支持在 Switcher 应用中选择的空调遥控器时，才会创建 Switcher Breeze 的空调（climate）实体。如果不支持该遥控器，则会记录一条警告，并且不会创建空调实体。"}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Set auto-off"})," 和 ",(0,r.jsx)(e.strong,{children:"Turn on with timer"})," 动作，以及 ",(0,r.jsx)(e.strong,{children:"Shutdown time"})," 和 ",(0,r.jsx)(e.strong,{children:"Auto-off"})," 传感器，不适用于 Switcher Power Plug。"]}),`
`,(0,r.jsx)(e.li,{children:"Switcher 灯光只能打开和关闭。不支持亮度和颜色控制。"}),`
`,(0,r.jsx)(e.li,{children:"该集成不支持更改仅在 Switcher 应用中可用的设备设置，例如定时计划。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"故障排除",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(e.h3,{id:"设备未被发现或变为不可用",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备未被发现或变为不可用",children:"#"}),"设备未被发现或变为不可用"]}),`
`,(0,r.jsx)(e.p,{children:"该集成通过设备在本地网络上发送的 UDP 广播来发现设备并接收其状态，并通过 TCP 向设备发送命令。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"确保设备已使用 Switcher 应用连接到您的网络。"}),`
`,(0,r.jsx)(e.li,{children:"确保 Home Assistant 主机的防火墙允许 UDP 端口 10002、10003、20002 和 20003 上的传入流量，以及到 TCP 端口 9957 和 10000 上 Switcher 设备的传出连接。"}),`
`,(0,r.jsx)(e.li,{children:"广播不会跨越网络边界。如果 Home Assistant 和 Switcher 设备不在同一网络上（例如，在不同的 VLAN 或子网上），您需要在两个网络之间转发广播流量。"}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"无法控制设备",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法控制设备",children:"#"}),"无法控制设备"]}),`
`,(0,r.jsx)(e.p,{children:"如果您已完成集成设置但仍无法控制设备，请确保您设备的固件是最新的。"}),`
`,(0,r.jsxs)(e.h3,{id:"home-assistant-要求重新认证",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-要求重新认证",children:"#"}),"Home Assistant 要求重新认证"]}),`
`,(0,r.jsxs)(e.p,{children:["当发现需要令牌的设备且未配置令牌时，Home Assistant 会要求您重新认证该集成。请按照",(0,r.jsx)(e.a,{href:"#prerequisites",children:"前提条件"}),"中的说明，输入您的 Switcher 账户用户名和本地控制密钥令牌。"]}),`
`,(0,r.jsxs)(e.h2,{id:"移除集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。无需额外步骤。"}),`
`,(0,r.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,r.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"设备"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集线器"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"服务"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["要确认，请选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,r.jsx)(e.strong,{children:"移除"}),"或",(0,r.jsx)(e.strong,{children:"保留"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,r.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(t,{...s})}):t(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fswitcher_kis.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"按钮",text:"按钮",depth:3},{id:"空调climate",text:"空调（Climate）",depth:3},{id:"卷帘covers",text:"卷帘（Covers）",depth:3},{id:"灯光lights",text:"灯光（Lights）",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"开关switches",text:"开关（Switches）",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"switcher-自动化示例",text:"Switcher 自动化示例",depth:2},{id:"自动化在您醒来前加热水",text:"自动化：在您醒来前加热水",depth:3},{id:"自动化在日落时关闭卷帘",text:"自动化：在日落时关闭卷帘",depth:3},{id:"自动化在睡前为卧室降温",text:"自动化：在睡前为卧室降温",depth:3},{id:"自动化使用功率传感器保持空调状态同步",text:"自动化：使用功率传感器保持空调状态同步",depth:3},{id:"将剩余时间显示为倒计时",text:"将剩余时间显示为倒计时",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"设备未被发现或变为不可用",text:"设备未被发现或变为不可用",depth:3},{id:"无法控制设备",text:"无法控制设备",depth:3},{id:"home-assistant-要求重新认证",text:"Home Assistant 要求重新认证",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Switcher",headingTitle:"Switcher",frontmatter:{title:"Switcher",ha_release:.93,ha_domain:"switcher_kis",ha_integration_type:"hub",ha_category:["Plugs & switches","Water heaters","Blinds & curtains"],ha_iot_class:"Local Push",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@thecode","@YogevBokobza"],ha_platforms:["button","climate","cover","diagnostics","light","sensor","switch"],description:"集成 Switcher 设备。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"集成 Switcher 设备。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:a})}}]);