"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["7fh"],{Sp(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),t=r.r("A");function o(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"lutron",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#lutron",children:"#"}),"Lutron"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"https://www.lutron.com/",rel:"noopener noreferrer",target:"_blank",children:"Lutron"})," 是一家美国的照明控制公司。他们拥有多条家居自动化产品线，用于管理灯光开关/调光器、占用传感器和 HVAC 控制。Home Assistant 中的 ",(0,n.jsx)(s.code,{children:"lutron"})," 集成负责与这些系统的主集线器进行通信。"]}),`
`,(0,n.jsx)(s.p,{children:"目前仅支持与 RadioRA 2 主中继器（Main Repeater）通信，并且仅支持灯光开关、调光器以及 seeTouch 键盘场景。"}),`
`,(0,n.jsxs)(s.p,{children:["配置完成后，",(0,n.jsx)(s.code,{children:"lutron"})," 集成会自动发现由 Lutron 的 RadioRA 2 软件所配置的区域及其关联的开关/调光器。每个区域将被视为一个独立的分组。"]}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsx)(s.p,{children:"要在你的安装中使用 Lutron RadioRA 2 设备，你需要先在 Lutron 编程软件中创建一个用户名/密码。一旦设置了 telnet 用户名/密码，你就可以按照下一章的说明进行操作。"}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Lutron hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=lutron",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=lutron",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Lutron"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(t.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(s.p,{children:[`
建议为你的主中继器分配一个静态 IP 地址。这样可以确保其 IP 地址不会变化，因此即使它重启后获得了不同的 IP 地址，你也无需更改 `,(0,n.jsx)(s.code,{children:"host"}),"。"]})}),`
`,(0,n.jsx)(t.P,{type:"important",title:"Important",children:(0,n.jsxs)(s.p,{children:[`
如果你使用的是 RadioRA2 软件 12 或更高版本，默认情况下不会配置密码为 `,(0,n.jsx)(s.code,{children:"integration"})," 的默认 ",(0,n.jsx)(s.code,{children:"lutron"})," 用户。要配置新的 telnet 用户，请在你的项目中前往 ",(0,n.jsx)(s.strong,{children:"Settings"})," > ",(0,n.jsx)(s.strong,{children:"Integration"}),"，并添加一个新的 telnet 登录。配置完成后，使用传输（transfer）选项卡将你的更改推送到 RadioRA2 主中继器。"]})}),`
`,(0,n.jsxs)(s.h2,{id:"键盘按键",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#键盘按键",children:"#"}),"键盘按键"]}),`
`,(0,n.jsx)(s.p,{children:"键盘按键操作通过事件实体（event entity）提供。"}),`
`,(0,n.jsxs)(s.h2,{id:"键盘-led",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#键盘-led",children:"#"}),"键盘 LED"]}),`
`,(0,n.jsx)(s.p,{children:"Lutron seeTouch、Hybrid seeTouch 和 Tabletop seeTouch 键盘上的每个全宽按钮都有一个 LED，可以由 Home Assistant 控制。"}),`
`,(0,n.jsxs)(s.p,{children:["键盘 LED 以 ",(0,n.jsx)(s.code,{children:"select"})," 实体的形式呈现，允许你从以下选项中进行选择："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Off"}),"：LED 熄灭。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"On"}),"：LED 点亮。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Slow Flash"}),"：LED 每秒闪烁一次（1 Hz）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Fast Flash"}),"：LED 每秒闪烁十次（10 Hz）。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["要在自动化或脚本中控制这些 LED，请使用 ",(0,n.jsx)(s.code,{children:"select.select_option"})," 动作，并严格按照上面列出的名称提供选项。"]}),`
`,(0,n.jsxs)(s.p,{children:["为了向后兼容，还提供了旧版 ",(0,n.jsx)(s.code,{children:"switch"})," 实体。执行 ",(0,n.jsx)(s.code,{children:"switch.turn_off"})," 或 ",(0,n.jsx)(s.code,{children:"switch.turn_on"})," 动作将控制键盘 LED。这些实体已被弃用，并将在未来的版本中移除。"]}),`
`,(0,n.jsx)(s.p,{children:"请记住，Lutron 系统还会独立于 Home Assistant 控制 LED 状态，具体取决于 RadioRA2 系统的编程。这也意味着你可以查询 LED 状态来确定某个场景是否处于活动状态，因为 LED 会被 RadioRA2 中继器点亮。这包括主中继器键盘按钮的“虚拟”LED；即使没有物理按钮或 LED，RadioRA2 系统也会跟踪这些场景，并“点亮”可供查询的 LED。"}),`
`,(0,n.jsx)(s.p,{children:"如果某个按钮在 RadioRA2 系统中未被编程用于控制任何灯光或其他设备，但在编程软件中被赋予了名称，它将可用于在 Home Assistant 中触发事件。然而，由于无法让没有关联设备的按钮上的场景处于“活动”状态，主中继器会在按钮按下几秒后自动熄灭键盘 LED。如果你希望 Home Assistant 在按钮按下后点亮 LED，你需要延迟几秒再执行点亮 LED 的动作，以便该动作在主中继器发送关闭命令之后到达。"}),`
`,(0,n.jsxs)(s.h2,{id:"场景",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#场景",children:"#"}),"场景"]}),`
`,(0,n.jsx)(s.p,{children:`此集成使用键盘编程来识别场景。目前，它支持 seeTouch、Hybrid seeTouch、主中继器、Homeowner 键盘、Pico 以及 seeTouch RF 桌面键盘。
Lutron 场景平台允许你控制编程到 seeTouch 键盘中的场景。`}),`
`,(0,n.jsx)(s.p,{children:"设置完成后，场景将使用区域、键盘和按钮名称显示在 Home Assistant 中。"}),`
`,(0,n.jsxs)(s.h2,{id:"占用传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#占用传感器",children:"#"}),"占用传感器"]}),`
`,(0,n.jsx)(s.p,{children:"任何已配置的 Powr Savr 占用传感器都将被添加为占用二进制传感器。Lutron 按区域报告占用情况，而不是报告单个传感器。灵敏度和超时设置在传感器本身上进行控制，而不是在软件中。"}),`
`,(0,n.jsxs)(s.h2,{id:"自动化示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化示例",children:"#"}),"自动化示例"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "keypad button pressed notification"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" lutron_event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" office_pico_on"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" single"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.telegram"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        message"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "pico just turned on!"'})]})]})})})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(o,{...e})}):o(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Flutron.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"键盘按键",text:"键盘按键",depth:2},{id:"键盘-led",text:"键盘 LED",depth:2},{id:"场景",text:"场景",depth:2},{id:"占用传感器",text:"占用传感器",depth:2},{id:"自动化示例",text:"自动化示例",depth:2}],title:"Lutron",headingTitle:"Lutron",frontmatter:{title:"Lutron",ha_release:.37,ha_domain:"lutron",ha_integration_type:"hub",ha_category:["Lighting systems","Plugs & switches","Blinds & curtains"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@cdheiser","@wilburCForce"],ha_platforms:["binary_sensor","cover","event","fan","light","scene","select","switch"],description:"如何在 Home Assistant 中使用 Lutron 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何在 Home Assistant 中使用 Lutron 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:l})}}]);