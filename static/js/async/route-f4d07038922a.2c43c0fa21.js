"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["khy"],{dM(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l"),l=n.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"时间",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#时间",children:"#"}),"时间"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"时间"}),"（Time）条件用于检查当前时间是否处于某个时间窗口内，或者今天是否为您所选的星期几之一。当自动化只应在特定时间继续执行时，可以使用它。例如，自动化只在白天以全亮度打开灯光，或者只在工作日发送提醒。"]}),`
`,(0,i.jsxs)(e.p,{children:["时间可以是一个固定时间，也可以是",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/input_datetime/index.html",children:"日期和时间辅助元素"}),"的值、时间实体或时间戳传感器。使用您自己创建的辅助元素，您可以在之后更改时间，而无需编辑自动化。"]}),`
`,(0,i.jsxs)(e.h2,{id:"在用户界面中使用此条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在用户界面中使用此条件",children:"#"}),"在用户界面中使用此条件"]}),`
`,(0,i.jsx)(e.p,{children:"如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。"}),`
`,(0,i.jsx)(e.p,{children:"要在自动化中使用此条件："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["打开现有的自动化，或选择",(0,i.jsx)(e.strong,{children:"创建自动化"})," > ",(0,i.jsx)(e.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"并且如果"}),"部分，选择",(0,i.jsx)(e.strong,{children:"添加条件"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在搜索框中搜索并选择",(0,i.jsx)(e.strong,{children:"时间"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[`至少设置以下其中一项：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["对于时间窗口的开始，在",(0,i.jsx)(e.strong,{children:"之后"}),"下，选择",(0,i.jsx)(e.strong,{children:"固定时间"}),"或",(0,i.jsx)(e.strong,{children:"日期/时间辅助元素或时间戳类传感器的值"}),"。然后输入时间，或选择实体。"]}),`
`,(0,i.jsxs)(e.li,{children:["对于时间窗口的结束，在",(0,i.jsx)(e.strong,{children:"之前"}),"下执行相同操作。"]}),`
`,(0,i.jsxs)(e.li,{children:["要只在某些天通过，请在",(0,i.jsx)(e.strong,{children:"星期几"}),"下选择这些天。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["选择",(0,i.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"用户界面中的选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用户界面中的选项",children:"#"}),"用户界面中的选项"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"After"})}),"（可选）：时间窗口开始的时间。使用",(0,i.jsx)(e.strong,{children:"固定时间"}),"，或",(0,i.jsx)(e.strong,{children:"日期/时间辅助元素或时间戳类传感器的值"}),"。默认为",(0,i.jsx)(e.strong,{children:"固定时间"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Before"})}),"（可选）：时间窗口结束的时间。窗口在此时间之前结束。使用",(0,i.jsx)(e.strong,{children:"固定时间"}),"，或",(0,i.jsx)(e.strong,{children:"日期/时间辅助元素或时间戳类传感器的值"}),"。默认为",(0,i.jsx)(e.strong,{children:"固定时间"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Days of the week"})}),"（可选）：条件通过的天数。默认情况下，每天都通过。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"在-yaml-中使用此条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此条件",children:"#"}),"在 YAML 中使用此条件"]}),`
`,(0,i.jsxs)(e.p,{children:["如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 ",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"Automations in YAML"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["在 YAML 中，使用 ",(0,i.jsx)(e.code,{children:"condition: time"}),"。一个基本示例如下所示："]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  condition: time"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  after: "08:00:00"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  before: "20:00:00"'})})]})})}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"此条件从 08:00 起直到 20:00 之前通过。"}),`
`,(0,i.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,i.jsx)(e.p,{children:"YAML 中的选项与用户界面中的相同。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"condition"})}),"（",(0,i.jsx)(e.code,{children:"string"}),"，必需）：条件类型。对于此条件，使用 ",(0,i.jsx)(e.code,{children:"time"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"after"})}),"（",(0,i.jsx)(e.code,{children:"[time, string]"}),"，可选）：时间窗口的开始，格式为 ",(0,i.jsx)(e.code,{children:"HH:MM:SS"}),"。除了时间之外，您还可以使用 ",(0,i.jsx)(e.code,{children:"input_datetime"})," 辅助元素的实体 ID、",(0,i.jsx)(e.code,{children:"time"})," 实体，或具有 ",(0,i.jsx)(e.code,{children:"timestamp"})," 设备类别的 ",(0,i.jsx)(e.code,{children:"sensor"})," 实体。您必须设置 ",(0,i.jsx)(e.code,{children:"after"}),"、",(0,i.jsx)(e.code,{children:"before"}),"、",(0,i.jsx)(e.code,{children:"weekday"}),"，或它们的组合。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"before"})}),"（",(0,i.jsx)(e.code,{children:"[time, string]"}),"，可选）：时间窗口的结束，格式为 ",(0,i.jsx)(e.code,{children:"HH:MM:SS"}),"。除了时间之外，您还可以使用与 ",(0,i.jsx)(e.code,{children:"after"})," 相同的实体。您必须设置 ",(0,i.jsx)(e.code,{children:"after"}),"、",(0,i.jsx)(e.code,{children:"before"}),"、",(0,i.jsx)(e.code,{children:"weekday"}),"，或它们的组合。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"weekday"})}),"（",(0,i.jsx)(e.code,{children:"[string, list]"}),"，可选）：条件通过的天数。使用一天或一个天数列表。有效值为 ",(0,i.jsx)(e.code,{children:"mon"}),"、",(0,i.jsx)(e.code,{children:"tue"}),"、",(0,i.jsx)(e.code,{children:"wed"}),"、",(0,i.jsx)(e.code,{children:"thu"}),"、",(0,i.jsx)(e.code,{children:"fri"}),"、",(0,i.jsx)(e.code,{children:"sat"})," 和 ",(0,i.jsx)(e.code,{children:"sun"}),"。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"以下示例使用了两个您自己创建的日期和时间辅助元素，用于可在仪表盘上更改的安静时段："}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  condition: time"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  after: input_datetime.quiet_hours_start"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  before: input_datetime.quiet_hours_end"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"值得了解的信息",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#值得了解的信息",children:"#"}),"值得了解的信息"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["时间窗口在",(0,i.jsx)(e.strong,{children:"之后"}),"的时间准确开始，并在",(0,i.jsx)(e.strong,{children:"之前"}),"的时间之前结束。例如，",(0,i.jsx)(e.strong,{children:"之后"}),"设置为 15:00，",(0,i.jsx)(e.strong,{children:"之前"}),"设置为 02:00，条件在 15:00:00 通过，但在 02:00:00 不通过。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果您只设置",(0,i.jsx)(e.strong,{children:"之后"}),"，条件从该时间起直到午夜通过。如果您只设置",(0,i.jsx)(e.strong,{children:"之前"}),"，条件从午夜起直到该时间通过。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果",(0,i.jsx)(e.strong,{children:"之前"}),"早于",(0,i.jsx)(e.strong,{children:"之后"}),"，时间窗口将跨越午夜。例如，",(0,i.jsx)(e.strong,{children:"之后"}),"设置为 22:00，",(0,i.jsx)(e.strong,{children:"之前"}),"设置为 06:00，条件在夜间通过。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"星期几"}),"检查当前日期。在跨越午夜的时间窗口中，午夜之后的时间属于下一天。例如，在星期六的 01:00，只有选择了",(0,i.jsx)(e.strong,{children:"星期六"}),"条件才会通过。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果您使用实体，则只计算其时间，日期会被忽略。如果时间实体或时间戳传感器不可用（",(0,i.jsx)(e.code,{children:"unavailable"}),"）或未知（",(0,i.jsx)(e.code,{children:"unknown"}),"），条件不会通过。"]}),`
`,(0,i.jsxs)(e.li,{children:["要检查工作日（包括公共假日），请使用 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/workday/index.html",children:"Workday"})," 集成。它会创建一个传感器，您可以使用",(0,i.jsx)(e.a,{href:"/home-assistant/conditions/state/index.html",children:"状态"}),"条件进行检查。"]}),`
`,(0,i.jsxs)(e.li,{children:["对于每天变化的时间窗口，",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/schedule/index.html",children:"日程辅助元素"}),"可能更容易设置。您可以使用",(0,i.jsx)(e.a,{href:"/home-assistant/conditions/schedule.is_on/index.html",children:"日程已开启"}),"进行检查。"]}),`
`,(0,i.jsxs)(e.li,{children:["此条件使用 Home Assistant 的时区。您可以在 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/general/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/general.svg",alt:"Open 设置 > 系统 > 家庭信息 in your Home Assistant instance."})})," 中找到它。"]}),`
`,(0,i.jsxs)(e.li,{children:["此条件检查当前时间。要在特定时间启动自动化，请使用",(0,i.jsx)(e.a,{href:"/home-assistant/triggers/time/index.html",children:"时间"}),"触发器。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"亲自尝试",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自尝试",children:"#"}),"亲自尝试"]}),`
`,(0,i.jsxs)(e.p,{children:["准备好测试了吗？前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。"]}),`
`,(0,i.jsxs)(e.h2,{id:"更多示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,i.jsx)(e.p,{children:"此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。"}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(e.kbd,{children:"Cmd"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(e.h3,{id:"自动化夜间调暗走廊灯",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化夜间调暗走廊灯",children:"#"}),"自动化：夜间调暗走廊灯"]}),`
`,(0,i.jsx)(e.p,{children:"当夜间在走廊检测到移动时，此自动化以低亮度打开走廊灯。时间窗口跨越午夜，从 22:00 到 06:00。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：状态改变
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"实体"}),"：走廊移动（",(0,i.jsx)(e.code,{children:"binary_sensor.hallway_motion"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"到"}),"：已检测"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"条件"}),`：时间
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"之后"}),"：22:00:00"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"之前"}),"：06:00:00"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：打开灯
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：走廊灯（",(0,i.jsx)(e.code,{children:"light.hallway"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"亮度"}),"：10%"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"夜间调暗走廊灯的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Dim hallway light at night"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.hallway_motion"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: time"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      after: "22:00:00"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      before: "06:00:00"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: light.turn_on"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: light.hallway"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        brightness_pct: 10"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化工作日在起床时间后打开卧室百叶窗",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化工作日在起床时间后打开卧室百叶窗",children:"#"}),"自动化：工作日在起床时间后打开卧室百叶窗"]}),`
`,(0,i.jsxs)(e.p,{children:["当工作日在卧室检测到移动时，此自动化打开百叶窗，但仅在起床时间之后。起床时间来自一个您自己创建的、仅包含时间的",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/input_datetime/index.html",children:"日期和时间辅助元素"}),"。在此示例中，该辅助元素名为",(0,i.jsx)(e.strong,{children:"起床时间"}),"（",(0,i.jsx)(e.code,{children:"input_datetime.wake_up_time"}),"）。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：状态改变
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"实体"}),"：卧室移动（",(0,i.jsx)(e.code,{children:"binary_sensor.bedroom_motion"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"到"}),"：已检测"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"条件"}),`：时间
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"之后"}),`：日期/时间辅助元素或时间戳类传感器的值
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["起床时间（",(0,i.jsx)(e.code,{children:"input_datetime.wake_up_time"}),"）"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"星期几"}),"：星期一、星期二、星期三、星期四、星期五"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：打开窗帘
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：卧室百叶窗（",(0,i.jsx)(e.code,{children:"cover.bedroom_blinds"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"工作日打开卧室百叶窗的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Open bedroom blinds after wake-up time"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.bedroom_motion"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: time"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      after: input_datetime.wake_up_time"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      weekday:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - mon"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - tue"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - wed"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - thu"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - fri"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: cover.open_cover"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: cover.bedroom_blinds"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"仍然遇到问题",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然遇到问题",children:"#"}),"仍然遇到问题？"]}),`
`,(0,i.jsxs)(e.p,{children:["要找出条件未通过的原因，可以在自动化编辑器中实时检查该条件，并查看本次运行的跟踪信息。详情请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["如果这些方法都没有帮助，Home Assistant 社区可以快速为你提供帮助：加入 ",(0,i.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,i.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发帖并附上你正在使用的条件以及你期望的结果，或者在",(0,i.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"}),"上分享。"]}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsx)(e.p,{children:`
当你用通俗的语言描述自己的需求时，像 ChatGPT 或 Claude 这样的 AI 助手也能解释条件，或为你推荐合适的条件。`})}),`
`,(0,i.jsxs)(e.h2,{id:"相关条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关条件",children:"#"}),"相关条件"]}),`
`,(0,i.jsx)(e.p,{children:"探索相关条件："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/conditions/schedule.is_on/index.html",children:"日程处于开启状态"}),"：测试一个或多个日程块当前是否处于活动状态。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/conditions/calendar.is_event_active/index.html",children:"日历事件进行中"}),"：测试一个或多个日历是否有正在进行的事件。"]}),`
`]}),`
`]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(a,{...s})}):a(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fconditions%2Ftime.md"]={toc:[{id:"在用户界面中使用此条件",text:"在用户界面中使用此条件",depth:2},{id:"用户界面中的选项",text:"用户界面中的选项",depth:3},{id:"在-yaml-中使用此条件",text:"在 YAML 中使用此条件",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"值得了解的信息",text:"值得了解的信息",depth:2},{id:"亲自尝试",text:"亲自尝试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化夜间调暗走廊灯",text:"自动化：夜间调暗走廊灯",depth:3},{id:"自动化工作日在起床时间后打开卧室百叶窗",text:"自动化：工作日在起床时间后打开卧室百叶窗",depth:3},{id:"仍然遇到问题",text:"仍然遇到问题？",depth:2},{id:"相关条件",text:"相关条件",depth:2}],title:"时间",headingTitle:"时间",frontmatter:{title:"时间",condition:"time",domain:"homeassistant",description:"测试当前时间是在某个时间之后还是之前，或者今天是否为所选的星期几之一。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_conditions:["schedule.is_on","calendar.is_event_active"],search:!1},description:"测试当前时间是在某个时间之后还是之前，或者今天是否为所选的星期几之一。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:d})}}]);