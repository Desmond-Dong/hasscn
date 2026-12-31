"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["8kf"],{QUZ(s,n,e){e.N(n);var i=e.r("X1"),r=e.r("l"),l=e.r("A");function t(s){let n={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(n.h1,{id:"not",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#not",children:"#"}),"Not"]}),`
`,(0,i.jsxs)(n.p,{children:[(0,i.jsx)(n.strong,{children:"Not"})," 条件将一个或多个条件组合在一起，只有当其中所有条件都不通过时才通过。当自动化（automation）在某些情况下不应继续执行时，可以使用它。例如，自动化在门打开时发送通知，但仅在没有人在家时才发送。"]}),`
`,(0,i.jsxs)(n.h2,{id:"在用户界面中使用此条件",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在用户界面中使用此条件",children:"#"}),"在用户界面中使用此条件"]}),`
`,(0,i.jsx)(n.p,{children:"如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。"}),`
`,(0,i.jsx)(n.p,{children:"要在自动化中使用此条件："}),`
`,(0,i.jsxs)(n.ol,{children:[`
`,(0,i.jsxs)(n.li,{children:["前往 ",(0,i.jsx)(n.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(n.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(n.li,{children:["打开现有的自动化，或选择 ",(0,i.jsx)(n.strong,{children:"Create automation"})," > ",(0,i.jsx)(n.strong,{children:"Create new automation"}),"。"]}),`
`,(0,i.jsxs)(n.li,{children:["在 ",(0,i.jsx)(n.strong,{children:"And if"})," 部分，选择 ",(0,i.jsx)(n.strong,{children:"Add condition"}),"。"]}),`
`,(0,i.jsxs)(n.li,{children:["选择 ",(0,i.jsx)(n.strong,{children:"Blocks"}),"，然后选择 ",(0,i.jsx)(n.strong,{children:"Not"}),`。
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:["要在 ",(0,i.jsx)(n.strong,{children:"And"})," 或 ",(0,i.jsx)(n.strong,{children:"Or"})," 条件内部添加 ",(0,i.jsx)(n.strong,{children:"Not"}),"，请在该条件内部选择 ",(0,i.jsx)(n.strong,{children:"Add condition"}),"，然后选择 ",(0,i.jsx)(n.strong,{children:"Blocks"})," > ",(0,i.jsx)(n.strong,{children:"Not"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(n.li,{children:["在 ",(0,i.jsx)(n.strong,{children:"Not"})," 条件内部，选择 ",(0,i.jsx)(n.strong,{children:"Add condition"}),`，并添加不应通过的条件。
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:["你可以添加任何条件，包括其他 ",(0,i.jsx)(n.strong,{children:"And"}),"、",(0,i.jsx)(n.strong,{children:"Or"})," 和 ",(0,i.jsx)(n.strong,{children:"Not"})," 条件。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(n.li,{children:["选择 ",(0,i.jsx)(n.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(n.h3,{id:"界面中的选项",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#界面中的选项",children:"#"}),"界面中的选项"]}),`
`,(0,i.jsxs)(n.p,{children:[(0,i.jsx)(n.strong,{children:"Not"})," 条件本身没有选项。它会检查你在其中添加的条件。"]}),`
`,(0,i.jsxs)(n.h2,{id:"在-yaml-中使用此条件",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此条件",children:"#"}),"在 YAML 中使用此条件"]}),`
`,(0,i.jsxs)(n.p,{children:["如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 ",(0,i.jsx)(n.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"Automations in YAML"}),"。"]}),`
`,(0,i.jsxs)(n.p,{children:["在 YAML 中，使用 ",(0,i.jsx)(n.code,{children:"condition: not"}),"，并将条件放在 ",(0,i.jsx)(n.code,{children:"conditions"})," 之下。一个基本示例如下："]}),`
`,(0,i.jsxs)(n.details,{children:[`
`,(0,i.jsx)(n.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(n.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(n.code,{children:[(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"  condition: not"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: state"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: person.alex"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:'      state: "home"'})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: state"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: alarm_control_panel.home_alarm"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:'      state: "disarmed"'})})]})})}),`
`]}),`
`,(0,i.jsx)(n.p,{children:"如果 Alex 不在家且警报未解除，则此条件通过。"}),`
`,(0,i.jsxs)(n.p,{children:["还有一种更简短的形式，将条件放在 ",(0,i.jsx)(n.code,{children:"not"})," 之下："]}),`
`,(0,i.jsxs)(n.details,{children:[`
`,(0,i.jsx)(n.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(n.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(n.code,{children:[(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"  not:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: state"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: person.alex"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:'      state: "home"'})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: state"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: alarm_control_panel.home_alarm"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:'      state: "disarmed"'})})]})})}),`
`]}),`
`,(0,i.jsxs)(n.h3,{id:"yaml-中的选项",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:(0,i.jsx)(n.code,{children:"condition"})}),"（",(0,i.jsx)(n.code,{children:"string"}),"，必需）：The condition type. For this condition, use ",(0,i.jsx)(n.code,{children:"not"}),". In the shorter form, leave out ",(0,i.jsx)(n.code,{children:"condition"}),", and use ",(0,i.jsx)(n.code,{children:"not"})," instead of ",(0,i.jsx)(n.code,{children:"conditions"}),"."]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:(0,i.jsx)(n.code,{children:"conditions"})}),"（",(0,i.jsx)(n.code,{children:"list"}),"，必需）：The conditions that must not pass. If one of them passes, the ",(0,i.jsx)(n.strong,{children:"Not"})," condition doesn't pass."]}),`
`]}),`
`,(0,i.jsxs)(n.h2,{id:"了解更多",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#了解更多",children:"#"}),"了解更多"]}),`
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:["当有多个条件时，",(0,i.jsx)(n.strong,{children:"Not"})," 只有在所有条件都不通过时才通过。如果希望在至少有一个条件不通过时通过，请将这些条件放入 ",(0,i.jsx)(n.strong,{children:"Not"})," 条件内的 ",(0,i.jsx)(n.a,{href:"/home-assistant/conditions/and/index.html",children:(0,i.jsx)(n.strong,{children:"And"})})," 条件中。有关示例，请参阅 ",(0,i.jsx)(n.a,{href:"/home-assistant/conditions/and/index.html#automation-send-a-reminder-at-night-when-not-all-doors-are-locked",children:"Automation: send a reminder at night when not all doors are locked"}),"。"]}),`
`,(0,i.jsx)(n.li,{children:"条件按顺序检查。一旦其中一个条件通过，其余条件将不再检查。"}),`
`,(0,i.jsxs)(n.li,{children:["如果一个实体（entity）通常只有两种状态（state），例如灯，你通常不需要 ",(0,i.jsx)(n.strong,{children:"Not"}),"。例如，要检查灯是否关闭，可以使用状态为 ",(0,i.jsx)(n.strong,{children:"Off"})," 的 ",(0,i.jsx)(n.a,{href:"/home-assistant/conditions/state/index.html",children:(0,i.jsx)(n.strong,{children:"State"})})," 条件。区别在于：使用状态为 ",(0,i.jsx)(n.strong,{children:"On"})," 的 ",(0,i.jsx)(n.strong,{children:"Not"})," 在灯不可用（",(0,i.jsx)(n.code,{children:"unavailable"}),"）或未知（",(0,i.jsx)(n.code,{children:"unknown"}),"）时也会通过。"]}),`
`]}),`
`,(0,i.jsxs)(n.h2,{id:"亲自尝试",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自尝试",children:"#"}),"亲自尝试"]}),`
`,(0,i.jsxs)(n.p,{children:["准备好测试了吗？前往 ",(0,i.jsx)(n.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(n.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。"]}),`
`,(0,i.jsxs)(n.h2,{id:"更多示例",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,i.jsx)(n.p,{children:"此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。"}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(n.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(n.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(n.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(n.kbd,{children:"Cmd"}),"+",(0,i.jsx)(n.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(n.h3,{id:"自动化门打开且无人在家时发送通知",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化门打开且无人在家时发送通知",children:"#"}),"自动化：门打开且无人在家时发送通知"]}),`
`,(0,i.jsx)(n.p,{children:"当前门打开时，此自动化会发送通知，但仅在 Alex 和 Sam 都不在家时才发送。"}),`
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"触发器"}),`：状态已更改
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"实体"}),"：Front door (",(0,i.jsx)(n.code,{children:"binary_sensor.front_door"}),")"]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"到"}),"：Open"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"条件"}),`：Not
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"条件"}),`：State
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"实体"}),"：Alex (",(0,i.jsx)(n.code,{children:"person.alex"}),")"]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"状态"}),"：Home"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"条件"}),`：State
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"实体"}),"：Sam (",(0,i.jsx)(n.code,{children:"person.sam"}),")"]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"状态"}),"：Home"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"动作"}),`：发送通知消息
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"目标"}),"：My Device (",(0,i.jsx)(n.code,{children:"notify.my_device"}),")"]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"消息"}),"：无人在家时前门打开了。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(n.details,{children:[`
`,(0,i.jsx)(n.summary,{children:"门通知的 YAML 示例"}),`
`,(0,i.jsxs)(n.details,{children:[`
`,(0,i.jsx)(n.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(n.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(n.code,{children:[(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify when the door opens and nobody is home"'})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.front_door"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: not"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"      conditions:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"        - condition: state"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: person.alex"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:'          state: "home"'})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"        - condition: state"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: person.sam"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:'          state: "home"'})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "The front door opened while nobody is home."'})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(n.h3,{id:"自动化夜间关闭客厅灯除非电视正在播放",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化夜间关闭客厅灯除非电视正在播放",children:"#"}),"自动化：夜间关闭客厅灯，除非电视正在播放"]}),`
`,(0,i.jsx)(n.p,{children:"在 23:00，此自动化会关闭客厅灯，但在电视正在播放时不会关闭。"}),`
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"触发器"}),`：时间
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"在时间"}),"：",(0,i.jsx)(n.code,{children:"23:00"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"条件"}),`：Not
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"条件"}),`：State
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"实体"}),"：Living room TV (",(0,i.jsx)(n.code,{children:"media_player.living_room_tv"}),")"]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"状态"}),"：Playing"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"动作"}),`：关闭灯
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"目标"}),"：Living room lights (",(0,i.jsx)(n.code,{children:"light.living_room"}),")"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(n.details,{children:[`
`,(0,i.jsx)(n.summary,{children:"关闭客厅灯光的 YAML 示例"}),`
`,(0,i.jsxs)(n.details,{children:[`
`,(0,i.jsx)(n.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(n.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(n.code,{children:[(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Turn off living room lights unless the TV is playing"'})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "23:00:00"'})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: not"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"      conditions:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"        - condition: state"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: media_player.living_room_tv"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:'          state: "playing"'})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: light.turn_off"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: light.living_room"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(n.h2,{id:"仍然遇到问题",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然遇到问题",children:"#"}),"仍然遇到问题？"]}),`
`,(0,i.jsxs)(n.p,{children:["要找出条件未通过的原因，可以在自动化编辑器中实时检查该条件，并查看本次运行的跟踪信息。详情请参阅",(0,i.jsx)(n.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,i.jsx)(n.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,i.jsxs)(n.p,{children:["如果这些方法都没有帮助，Home Assistant 社区可以快速为你提供帮助：加入 ",(0,i.jsx)(n.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,i.jsx)(n.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发帖并附上你正在使用的条件以及你期望的结果，或者在",(0,i.jsx)(n.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"}),"上分享。"]}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsx)(n.p,{children:`
当你用通俗的语言描述自己的需求时，像 ChatGPT 或 Claude 这样的 AI 助手也能解释条件，或为你推荐合适的条件。`})}),`
`,(0,i.jsxs)(n.h2,{id:"相关条件",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关条件",children:"#"}),"相关条件"]}),`
`,(0,i.jsx)(n.p,{children:"探索相关条件："}),`
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[`
`,(0,i.jsxs)(n.p,{children:[(0,i.jsx)(n.a,{href:"/home-assistant/conditions/and/index.html",children:"与"}),"：测试其所有条件是否都通过。"]}),`
`]}),`
`,(0,i.jsxs)(n.li,{children:[`
`,(0,i.jsxs)(n.p,{children:[(0,i.jsx)(n.a,{href:"/home-assistant/conditions/or/index.html",children:"Or（或）"}),"：测试其条件中是否至少有一个通过。"]}),`
`]}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:n}={...r.R(),...s.components};return n?(0,i.jsx)(n,{...s,children:(0,i.jsx)(t,{...s})}):t(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fconditions%2Fnot.md"]={toc:[{id:"在用户界面中使用此条件",text:"在用户界面中使用此条件",depth:2},{id:"界面中的选项",text:"界面中的选项",depth:3},{id:"在-yaml-中使用此条件",text:"在 YAML 中使用此条件",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"了解更多",text:"了解更多",depth:2},{id:"亲自尝试",text:"亲自尝试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化门打开且无人在家时发送通知",text:"自动化：门打开且无人在家时发送通知",depth:3},{id:"自动化夜间关闭客厅灯除非电视正在播放",text:"自动化：夜间关闭客厅灯，除非电视正在播放",depth:3},{id:"仍然遇到问题",text:"仍然遇到问题？",depth:2},{id:"相关条件",text:"相关条件",depth:2}],title:"Not",headingTitle:"Not",frontmatter:{title:"Not",condition:"not",domain:"homeassistant",description:"测试其所有条件是否均不通过。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_conditions:["and","or"],search:!1},description:"测试其所有条件是否均不通过。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},e.d(n,{},{default:a})}}]);