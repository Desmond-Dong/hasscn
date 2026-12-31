"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["xuq"],{sF2(s,e,n){n.N(e);var r=n.r("X1"),i=n.r("l"),l=n.r("A");function t(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"axle-energy",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#axle-energy",children:"#"}),"Axle Energy"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Axle Energy"})," 集成 会显示您的 ",(0,r.jsx)(e.a,{href:"https://www.axle.energy/",rel:"noopener noreferrer",target:"_blank",children:"Axle Energy"})," 账户的电网事件计划。您可以在自动化中使用事件方向以及开始和结束时间，为导入或导出事件做好准备。"]}),`
`,(0,r.jsxs)(e.h2,{id:"前提条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(e.p,{children:["您需要一个能够访问 Home Assistant 身份验证令牌的 Axle 账户。Axle 以 ",(0,r.jsx)(e.strong,{children:"Events Only"}),"（仅事件）模式提供此令牌。"]}),`
`,(0,r.jsx)(e.p,{children:"要创建令牌："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["登录您的 Axle 账户并打开 ",(0,r.jsx)(e.strong,{children:"Account Settings"}),"（账户设置）。"]}),`
`,(0,r.jsxs)(e.li,{children:["打开 ",(0,r.jsxs)(e.a,{href:"https://vpp.axle.energy/app/account/home-assistant",rel:"noopener noreferrer",target:"_blank",children:[(0,r.jsx)(e.strong,{children:"Home Assistant"})," 部分"]}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"Generate Token"}),"（生成令牌）。"]}),`
`,(0,r.jsx)(e.li,{children:"复制该令牌，以便在设置过程中使用。"}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["如果 ",(0,r.jsx)(e.strong,{children:"Home Assistant"})," 部分不可用，请检查您的账户模式，并参考 ",(0,r.jsx)(e.a,{href:"https://vpp.axle.energy/landing/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Axle 的 Home Assistant 设置说明"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 Axle Energy service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=axle_energy",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=axle_energy",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"Axle Energy"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"API key"})}),"：输入在您的 Axle 账户中生成的 Home Assistant 令牌。请单独粘贴令牌，不要带有 ",(0,r.jsx)(e.code,{children:"Bearer "})," 前缀。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"重新配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新配置",children:"#"}),"重新配置"]}),`
`,(0,r.jsx)(e.p,{children:"您可以随时重新检查现有的 Axle Energy 令牌或替换它："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"，选择 ",(0,r.jsx)(e.strong,{children:"Axle Energy"}),"，然后打开要更新的条目的三点菜单。选择 ",(0,r.jsx)(e.strong,{children:"重新配置"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果您要替换令牌，请打开 ",(0,r.jsxs)(e.a,{href:"https://vpp.axle.energy/app/account/home-assistant",rel:"noopener noreferrer",target:"_blank",children:["Axle 账户的 ",(0,r.jsx)(e.strong,{children:"Home Assistant"})," 部分"]}),"。如果 ",(0,r.jsx)(e.strong,{children:"Generate Token"}),"（生成令牌）可用，请选择它，然后复制令牌。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"API key"})," 字段会预填充当前令牌。保持不变以重新检查令牌，或将其替换为您复制的令牌。不要包含 ",(0,r.jsx)(e.code,{children:"Bearer "})," 前缀。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"提交"}),"。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"Home Assistant 会在更新条目之前验证令牌。如果令牌无效或已被其他条目使用，则会显示错误，并且表单保持打开状态，以便您输入其他令牌。您已保存的令牌保持不变。成功更新会保留该条目的传感器和实体 ID，因此您的自动化可以继续使用它们。每个已配置的数据源都需要自己的令牌。"}),`
`,(0,r.jsxs)(e.h2,{id:"支持的功能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsx)(e.p,{children:"每个已配置的数据源都会创建一个服务设备，其中包含以下实体："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Participation"}),"（参与）显示您的 Axle 账户是 ",(0,r.jsx)(e.strong,{children:"Opted in"}),"（已加入）还是 ",(0,r.jsx)(e.strong,{children:"Opted out"}),"（已退出）。即使没有安排事件，该状态也可用。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Event in progress"}),"（事件进行中）从参与的导入或导出事件开始直到其结束期间处于开启状态。在事件之前和之后、没有安排事件时，或者您的账户已退出时，它处于关闭状态。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Event type"}),"（事件类型）显示已发布的事件是请求从电网导入还是向电网导出。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Event start"}),"（事件开始）显示事件的开始时间。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Event end"}),"（事件结束）显示事件的结束时间。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Events"}),"（事件）显示当前或下一个已公布的定时事件。其摘要为 ",(0,r.jsx)(e.strong,{children:"Import"}),"（导入）或 ",(0,r.jsx)(e.strong,{children:"Export"}),"（导出）。当没有已知事件时（包括您已退出的情况），日历为空。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["您会在配置的时区中看到事件时间戳。您可以在自己的自动化中将时间戳传感器与",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/trigger/index.html#time-trigger",children:"时间触发器"}),"一起使用。",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/calendar/index.html#automation",children:"日历集成文档"}),"展示了如何使用开始和结束触发器，包括偏移量。"]}),`
`,(0,r.jsxs)(e.h2,{id:"axle-energy-自动化示例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#axle-energy-自动化示例",children:"#"}),"Axle Energy 自动化示例"]}),`
`,(0,r.jsxs)(e.p,{children:["使用事件时间戳根据从 Axle 收到的最新事件信息来安排通知。在 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})})," 中创建一个自动化，并使用下方的触发器、条件和动作。"]}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,r.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,r.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,r.jsx)(e.kbd,{children:"Cmd"}),"+",(0,r.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,r.jsxs)(e.h3,{id:"自动化导出事件开始时通知",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化导出事件开始时通知",children:"#"}),"自动化：导出事件开始时通知"]}),`
`,(0,r.jsx)(e.p,{children:"此示例在计划的导出事件开始时在 Home Assistant 中创建一条通知。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"触发器"}),"：时间，使用 Axle Energy 的 ",(0,r.jsx)(e.strong,{children:"Event start"}),"（事件开始）传感器"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"条件"}),"：状态，将 Axle Energy 的 ",(0,r.jsx)(e.strong,{children:"Event type"}),"（事件类型）传感器设置为 ",(0,r.jsx)(e.code,{children:"export"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：Persistent Notification：创建持久通知
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"消息"}),"：",(0,r.jsx)(e.code,{children:"Your Axle export event is starting."})]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"导出事件通知的 YAML 示例"}),`
`,(0,r.jsx)(e.p,{children:"如果您已重命名 Axle 传感器，请替换实体 ID。"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify when an Axle export event starts"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      at: sensor.axle_energy_event_start"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: state"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.axle_energy_event_type"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      state: "export"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: persistent_notification.create"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "Your Axle export event is starting."'})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"自动化事件结束时通知",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化事件结束时通知",children:"#"}),"自动化：事件结束时通知"]}),`
`,(0,r.jsx)(e.p,{children:"此示例在导入或导出事件的计划结束时间创建一条通知。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"触发器"}),"：时间，使用 Axle Energy 的 ",(0,r.jsx)(e.strong,{children:"Event end"}),"（事件结束）传感器"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：Persistent Notification：创建持久通知
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"消息"}),"：",(0,r.jsx)(e.code,{children:"Your Axle event has reached its scheduled end."})]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"事件结束通知的 YAML 示例"}),`
`,(0,r.jsx)(e.p,{children:"如果您已重命名 Axle 传感器，请替换实体 ID。"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify when an Axle event ends"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      at: sensor.axle_energy_event_end"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: persistent_notification.create"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "Your Axle event has reached its scheduled end."'})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"自动化导出事件开始前一小时通知",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化导出事件开始前一小时通知",children:"#"}),"自动化：导出事件开始前一小时通知"]}),`
`,(0,r.jsx)(e.p,{children:"此示例在计划的 Axle 导出事件开始前一小时创建一条持久通知。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"触发器"}),"：时间，使用 Axle Energy 的 ",(0,r.jsx)(e.strong,{children:"Event start"}),"（事件开始）传感器"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"条件"}),"：状态，将 Axle Energy 的 ",(0,r.jsx)(e.strong,{children:"Event type"}),"（事件类型）传感器设置为 ",(0,r.jsx)(e.code,{children:"export"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：Persistent Notification：创建持久通知
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"消息"}),"：",(0,r.jsx)(e.code,{children:"Your Axle export event starts in one hour."})]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["要在 UI 中设置提醒，请在 ",(0,r.jsx)(e.strong,{children:"时间"})," 触发器中选择 ",(0,r.jsx)(e.strong,{children:"日期/时间辅助元素或时间戳类传感器的值"}),"，选择您的 ",(0,r.jsx)(e.strong,{children:"Event start"}),"（事件开始）传感器，并在 ",(0,r.jsx)(e.strong,{children:"偏移量"})," 中输入 ",(0,r.jsx)(e.code,{children:"-01:00:00"}),"。要在事件开始前两小时发送提醒，请将偏移量更改为 ",(0,r.jsx)(e.code,{children:"-02:00:00"}),"，并将自动化别名和通知消息更新为两小时。"]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"导出事件提醒的 YAML 示例"}),`
`,(0,r.jsx)(e.p,{children:"如果您已重命名 Axle 传感器，请替换实体 ID。"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify one hour before an Axle export event"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      at:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: sensor.axle_energy_event_start"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        offset: "-01:00:00"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: state"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.axle_energy_event_type"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      state: "export"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: persistent_notification.create"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "Your Axle export event starts in one hour."'})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"模板辅助元素示例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#模板辅助元素示例",children:"#"}),"模板辅助元素示例"]}),`
`,(0,r.jsx)(e.p,{children:"您可以从 Axle Energy 时间戳传感器创建可选的模板辅助元素。这些辅助元素独立于该集成创建的实体。"}),`
`,(0,r.jsxs)(e.h3,{id:"今天晚些时候的事件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#今天晚些时候的事件",children:"#"}),"今天晚些时候的事件"]}),`
`,(0,r.jsxs)(e.p,{children:["创建一个可选的、用户创建的",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/template/index.html#creating-a-template-helper-from-the-user-interface",children:"模板辅助元素"}),"，用于显示下一个 Axle Energy 事件是否在今天晚些时候开始。该辅助元素独立于 Axle Energy 实体。当没有事件、时间戳无效、事件不在今天，或者其开始时间已过时，它显示 ",(0,r.jsx)(e.strong,{children:"关闭"}),"。当源传感器不可用时，它显示 ",(0,r.jsx)(e.strong,{children:"不可用"}),"。"]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"创建一个今天晚些时候的事件辅助元素"}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/helpers/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/helpers.svg",alt:"Open 设置 > 设备与服务 > 辅助元素 in your Home Assistant instance."})})," 并选择 ",(0,r.jsx)(e.strong,{children:"创建辅助元素"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"模板"}),"，然后选择 ",(0,r.jsx)(e.strong,{children:"二进制传感器"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["输入 ",(0,r.jsx)(e.code,{children:"Axle Energy event later today"})," 作为 ",(0,r.jsx)(e.strong,{children:"名称"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["将以下内容粘贴到 ",(0,r.jsx)(e.strong,{children:"状态"})," 中。如果您已重命名 Axle 传感器，请替换实体 ID。"]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set raw = states('sensor.axle_energy_event_start') %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set start = as_timestamp(raw, none) %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set current = as_timestamp(now()) %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set local_now = as_local(as_datetime(current)) %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% if raw == 'unknown' %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {{ false }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% elif start is not none %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {% set event_date = as_local(as_datetime(start)).date() %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {{ event_date == local_now.date()"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"       and start > current }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% else %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {{ false }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% endif %}"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.ol,{start:"5",children:[`
`,(0,r.jsxs)(e.li,{children:["展开 ",(0,r.jsx)(e.strong,{children:"附加选项"}),"，并将以下内容粘贴到 ",(0,r.jsx)(e.strong,{children:"可用性"})," 中，使用相同的实体 ID。"]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ not is_state('sensor.axle_energy_event_start', 'unavailable') }}"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.ol,{start:"6",children:[`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"提交"}),"。然后您可以将该辅助元素添加到您的仪表盘。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["该辅助元素在其源传感器变化时以及每分钟开始时更新。它使用事件时间戳检查开始时间是否仍在未来，并使用本地日历日期确定事件是否在今天。无效的时间戳会被处理为 ",(0,r.jsx)(e.strong,{children:"关闭"}),"，而不会导致模板错误。"]}),`
`,(0,r.jsxs)(e.h3,{id:"距事件开始的分钟数",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#距事件开始的分钟数",children:"#"}),"距事件开始的分钟数"]}),`
`,(0,r.jsxs)(e.p,{children:["要进行数字倒计时，您可以从现有的 ",(0,r.jsx)(e.strong,{children:"Event start"}),"（事件开始）和 ",(0,r.jsx)(e.strong,{children:"Event end"}),"（事件结束）传感器创建一个可选的",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/template/index.html#creating-a-template-helper-from-the-user-interface",children:"模板辅助元素"}),"。该辅助元素独立于 Axle Energy 集成创建的实体。"]}),`
`,(0,r.jsxs)(e.p,{children:["它显示距事件开始的分钟数，向上取整到下一个整分钟。在事件进行期间它显示 ",(0,r.jsx)(e.code,{children:"0"}),"，当没有事件或事件已结束时显示 ",(0,r.jsx)(e.strong,{children:"未知"}),"，当任一源传感器不可用时显示 ",(0,r.jsx)(e.strong,{children:"不可用"}),"。该辅助元素在任一源变化时以及每分钟开始时更新，不会向 Axle 请求数据。对于在精确事件时间的自动化，请将时间戳传感器与",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/trigger/index.html#time-trigger",children:"时间触发器"}),"一起使用。"]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"创建一个距事件开始分钟数的辅助元素"}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/helpers/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/helpers.svg",alt:"Open 设置 > 设备与服务 > 辅助元素 in your Home Assistant instance."})})," 并选择 ",(0,r.jsx)(e.strong,{children:"创建辅助元素"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"模板"}),"，然后选择 ",(0,r.jsx)(e.strong,{children:"传感器"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["输入 ",(0,r.jsx)(e.code,{children:"Axle Energy minutes until event start"})," 作为 ",(0,r.jsx)(e.strong,{children:"名称"}),"，输入 ",(0,r.jsx)(e.code,{children:"min"})," 作为 ",(0,r.jsx)(e.strong,{children:"测量单位"}),"。将 ",(0,r.jsx)(e.strong,{children:"设备类别"})," 和 ",(0,r.jsx)(e.strong,{children:"状态类别"})," 留空。"]}),`
`,(0,r.jsxs)(e.li,{children:["将以下内容粘贴到 ",(0,r.jsx)(e.strong,{children:"状态"})," 中。如果您已重命名 Axle 传感器，请替换实体 ID。"]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set start = as_timestamp(states('sensor.axle_energy_event_start'), none) %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set end = as_timestamp(states('sensor.axle_energy_event_end'), none) %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set current = as_timestamp(now()) %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% if start is not none and end is not none and end > current %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {{ [0, ((start - current) / 60) | round(0, 'ceil') | int] | max }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% else %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {{ none }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% endif %}"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.ol,{start:"5",children:[`
`,(0,r.jsxs)(e.li,{children:["展开 ",(0,r.jsx)(e.strong,{children:"附加选项"}),"，并将以下内容粘贴到 ",(0,r.jsx)(e.strong,{children:"可用性"})," 中，使用相同的实体 ID。"]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ not is_state('sensor.axle_energy_event_start', 'unavailable')"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"     and not is_state('sensor.axle_energy_event_end', 'unavailable') }}"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.ol,{start:"6",children:[`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"提交"}),"。然后您可以将该辅助元素添加到您的仪表盘。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"事件剩余的分钟数",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件剩余的分钟数",children:"#"}),"事件剩余的分钟数"]}),`
`,(0,r.jsxs)(e.p,{children:["要查看进行中的事件还剩多少时间，您可以从现有的 ",(0,r.jsx)(e.strong,{children:"Event start"}),"（事件开始）和 ",(0,r.jsx)(e.strong,{children:"Event end"}),"（事件结束）传感器创建一个可选的",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/template/index.html#creating-a-template-helper-from-the-user-interface",children:"模板辅助元素"}),"。该辅助元素独立于 Axle Energy 集成创建的实体。"]}),`
`,(0,r.jsxs)(e.p,{children:["在事件进行期间，它显示剩余的分钟数，向上取整到下一个整分钟。在事件开始之前或结束之后它显示 ",(0,r.jsx)(e.code,{children:"0"}),"，当任一时间戳缺失或无效时显示 ",(0,r.jsx)(e.strong,{children:"未知"}),"，当任一源传感器不可用时显示 ",(0,r.jsx)(e.strong,{children:"不可用"}),"。该辅助元素在任一源变化时以及每分钟开始时更新，不会向 Axle 请求数据。对于在精确事件时间的自动化，请将时间戳传感器与",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/trigger/index.html#time-trigger",children:"时间触发器"}),"一起使用。"]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"创建一个剩余分钟数的辅助元素"}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/helpers/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/helpers.svg",alt:"Open 设置 > 设备与服务 > 辅助元素 in your Home Assistant instance."})})," 并选择 ",(0,r.jsx)(e.strong,{children:"创建辅助元素"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"模板"}),"，然后选择 ",(0,r.jsx)(e.strong,{children:"传感器"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["输入 ",(0,r.jsx)(e.code,{children:"Axle Energy minutes remaining"})," 作为 ",(0,r.jsx)(e.strong,{children:"名称"}),"，输入 ",(0,r.jsx)(e.code,{children:"min"})," 作为 ",(0,r.jsx)(e.strong,{children:"测量单位"}),"。将 ",(0,r.jsx)(e.strong,{children:"设备类别"})," 和 ",(0,r.jsx)(e.strong,{children:"状态类别"})," 留空。"]}),`
`,(0,r.jsxs)(e.li,{children:["将以下内容粘贴到 ",(0,r.jsx)(e.strong,{children:"状态"})," 中。如果您已重命名 Axle 传感器，请替换实体 ID。"]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set start = as_timestamp(states('sensor.axle_energy_event_start'), none) %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set end = as_timestamp(states('sensor.axle_energy_event_end'), none) %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set current = as_timestamp(now()) %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% if start is not none and end is not none and end > start %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {% if start <= current < end %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      {{ ((end - current) / 60) | round(0, 'ceil') | int }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {% else %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      {{ 0 }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {% endif %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% else %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {{ none }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% endif %}"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.ol,{start:"5",children:[`
`,(0,r.jsxs)(e.li,{children:["展开 ",(0,r.jsx)(e.strong,{children:"附加选项"}),"，并将以下内容粘贴到 ",(0,r.jsx)(e.strong,{children:"可用性"})," 中，使用相同的实体 ID。"]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ not is_state('sensor.axle_energy_event_start', 'unavailable')"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"     and not is_state('sensor.axle_energy_event_end', 'unavailable') }}"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.ol,{start:"6",children:[`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"提交"}),"。然后您可以将该辅助元素添加到您的仪表盘。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"数据更新",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsxs)(e.p,{children:["该集成每 10 分钟轮询一次 Axle。所有实体使用同一次更新。已发布计划和 ",(0,r.jsx)(e.strong,{children:"Participation"}),"（参与）状态的更改会在下一次成功更新后显示。如果 Axle 未提供您账户的参与状态，",(0,r.jsx)(e.strong,{children:"Participation"}),"（参与）会显示未知状态。"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Event in progress"}),"（事件进行中）会在计划的开始和结束时间发生变化，无需等待下一次更新或再次向 Axle 发出请求。它使用收到的最新计划，因此已更改或已取消的事件会在下一次成功更新后反映出来。"]}),`
`,(0,r.jsxs)(e.p,{children:["当 Axle 返回空计划或您的账户已退出时，",(0,r.jsx)(e.strong,{children:"Event in progress"}),"（事件进行中）处于关闭状态，三个事件详情传感器显示未知状态。如果由于临时连接或服务错误导致请求失败，所有实体会变为不可用，并在成功更新后恢复。身份验证失败会停止轮询；请按照",(0,r.jsx)(e.a,{href:"#authentication-fails",children:"身份验证失败"}),"中的步骤替换令牌。"]}),`
`,(0,r.jsxs)(e.h2,{id:"已知限制",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"每个条目使用自己的 Axle API 密钥。您可以使用不同的密钥添加另一个数据源。"}),`
`,(0,r.jsx)(e.li,{children:"该集成读取您账户的参与状态和事件计划。它是只读的，不会控制您的电池或逆变器，也不会更改您的 Axle 参与模式。"}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Events"}),"（事件）日历使用当前或下一个已公布的事件，不会保留以往事件的历史记录。"]}),`
`,(0,r.jsx)(e.li,{children:"不提供倒计时实体。"}),`
`,(0,r.jsx)(e.li,{children:"事件信息依赖于 Axle 的云服务，可能会在更新之间发生变化。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"故障排除",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(e.h3,{id:"身份验证失败",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#身份验证失败",children:"#"}),"身份验证失败"]}),`
`,(0,r.jsxs)(e.p,{children:["检查您是否从 Axle 账户的 ",(0,r.jsx)(e.strong,{children:"Home Assistant"})," 部分复制了完整的令牌。在 ",(0,r.jsx)(e.strong,{children:"API key"})," 中仅输入令牌，不要带有 ",(0,r.jsx)(e.code,{children:"Bearer "})," 前缀。"]}),`
`,(0,r.jsxs)(e.p,{children:["如果 Axle 拒绝现有数据源的令牌，Home Assistant 会显示一条通知，要求您重新进行身份验证。在该通知上选择 ",(0,r.jsx)(e.strong,{children:"重新配置"}),"。身份验证流程会打开，",(0,r.jsx)(e.strong,{children:"API key"})," 字段为空白。在输入令牌之前，请打开 ",(0,r.jsxs)(e.a,{href:"https://vpp.axle.energy/app/account/home-assistant",rel:"noopener noreferrer",target:"_blank",children:["Axle 账户的 ",(0,r.jsx)(e.strong,{children:"Home Assistant"})," 部分"]}),"。如果 ",(0,r.jsx)(e.strong,{children:"Generate Token"}),"（生成令牌）可用，请选择它，然后复制令牌。输入不带 ",(0,r.jsx)(e.code,{children:"Bearer "})," 前缀的有效令牌，然后选择 ",(0,r.jsx)(e.strong,{children:"提交"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["如果 Axle 仍然拒绝您账户的令牌，请联系 ",(0,r.jsx)(e.a,{href:"https://help.axle.energy/",rel:"noopener noreferrer",target:"_blank",children:"Axle 支持"}),"。您也可以联系支持人员，获取撤销现有令牌的指导。"]}),`
`,(0,r.jsxs)(e.h3,{id:"传感器不可用",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器不可用",children:"#"}),"传感器不可用"]}),`
`,(0,r.jsxs)(e.p,{children:["检查您的互联网连接以及您是否可以访问您的 Axle 账户。该集成会自动重试连接失败。如果身份验证失败，请按照上述令牌替换步骤操作。如果问题仍然存在，请检查 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/logs/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/logs.svg",alt:"Open 设置 > 系统 > 日志 in your Home Assistant instance."})})," 中是否有 Axle 错误。"]}),`
`,(0,r.jsxs)(e.h3,{id:"传感器显示未知状态",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器显示未知状态",children:"#"}),"传感器显示未知状态"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Participation"}),"（参与）上的未知状态表示上一次成功的 Axle 响应未包含 ",(0,r.jsx)(e.code,{children:"opted_out"})," 标志。它并不表示是否安排了事件。空计划是有效的：",(0,r.jsx)(e.strong,{children:"Event in progress"}),"（事件进行中）处于关闭状态，而 ",(0,r.jsx)(e.strong,{children:"Event type"}),"（事件类型）、",(0,r.jsx)(e.strong,{children:"Event start"}),"（事件开始）和 ",(0,r.jsx)(e.strong,{children:"Event end"}),"（事件结束）为未知。"]}),`
`,(0,r.jsxs)(e.h3,{id:"下载诊断信息",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#下载诊断信息",children:"#"}),"下载诊断信息"]}),`
`,(0,r.jsxs)(e.p,{children:["如果您报告问题，请从 Axle Energy 集成",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/diagnostics/index.html",children:"下载诊断信息"}),"。该文件包含最新保存的事件数据、报告的退出标志，以及上一次更新是否成功。其中不包含您的 API 密钥。下载诊断信息不会向 Axle 请求另一次更新。在共享之前请先查看该文件。"]}),`
`,(0,r.jsxs)(e.h2,{id:"移除集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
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
`]}),`
`,(0,r.jsx)(e.p,{children:"移除集成不会关闭您的 Axle 账户，也不会更改您的参与模式。"})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(t,{...s})}):t(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Faxle_energy.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"重新配置",text:"重新配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"axle-energy-自动化示例",text:"Axle Energy 自动化示例",depth:2},{id:"自动化导出事件开始时通知",text:"自动化：导出事件开始时通知",depth:3},{id:"自动化事件结束时通知",text:"自动化：事件结束时通知",depth:3},{id:"自动化导出事件开始前一小时通知",text:"自动化：导出事件开始前一小时通知",depth:3},{id:"模板辅助元素示例",text:"模板辅助元素示例",depth:2},{id:"今天晚些时候的事件",text:"今天晚些时候的事件",depth:3},{id:"距事件开始的分钟数",text:"距事件开始的分钟数",depth:3},{id:"事件剩余的分钟数",text:"事件剩余的分钟数",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"身份验证失败",text:"身份验证失败",depth:3},{id:"传感器不可用",text:"传感器不可用",depth:3},{id:"传感器显示未知状态",text:"传感器显示未知状态",depth:3},{id:"下载诊断信息",text:"下载诊断信息",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Axle Energy",headingTitle:"Axle Energy",frontmatter:{title:"Axle Energy",ha_release:2026.1,ha_domain:"axle_energy",ha_integration_type:"service",ha_category:["Energy"],ha_iot_class:"Cloud Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@Herbertmt978"],ha_platforms:["binary_sensor","calendar","diagnostics","sensor"],description:"关于如何在 Home Assistant 中使用 Axle Energy 电网事件计划的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中使用 Axle Energy 电网事件计划的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:a})}}]);