"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["lzv"],{FRl(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"数值状态越过阈值",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数值状态越过阈值",children:"#"}),"数值状态越过阈值"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"数值状态越过阈值"}),"（Numeric state crossed threshold）触发器是一个通用触发器，用于在数值越过阈值时作出反应。当你需要监视精确的数值状态或属性值，或者可视化自动化编辑器没有提供以你想监视的内容命名的触发器时，可以使用它。"]}),`
`,(0,n.jsxs)(s.p,{children:["如果可视化自动化编辑器显示了以你关心的测量项命名的触发器，请改用那个。例如，温度读数请使用 ",(0,n.jsx)(s.a,{href:"/home-assistant/triggers/temperature.crossed_threshold/index.html",children:"Temperature crossed threshold"}),"，功率读数请使用 ",(0,n.jsx)(s.a,{href:"/home-assistant/triggers/power.crossed_threshold/index.html",children:"Power crossed threshold"}),"。这些触发器以后更易读，并且可以自动处理兼容的单位。"]}),`
`,(0,n.jsxs)(s.h2,{id:"在用户界面中使用此触发器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在用户界面中使用此触发器",children:"#"}),"在用户界面中使用此触发器"]}),`
`,(0,n.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。"}),`
`,(0,n.jsx)(s.p,{children:"要在自动化中使用此触发器："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["打开现有自动化，或选择 ",(0,n.jsx)(s.strong,{children:"Create automation"})," > ",(0,n.jsx)(s.strong,{children:"Create new automation"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"When"})," 部分，选择 ",(0,n.jsx)(s.strong,{children:"Add trigger"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["搜索并选择 ",(0,n.jsx)(s.strong,{children:"Numeric state crossed threshold"})," 触发器。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"Entity"})," 中，选择你希望 Home Assistant 监视其数值的实体（entity）。"]}),`
`,(0,n.jsxs)(s.li,{children:["可选：选择 ",(0,n.jsx)(s.strong,{children:"Add entity"})," 以选择其他你希望 Home Assistant 监视其数值的实体。"]}),`
`,(0,n.jsxs)(s.li,{children:["可选：在 ",(0,n.jsx)(s.strong,{children:"Attribute"})," 中，选择一个属性来代替主状态。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"Above"})," 中输入一个数字，仅当数值状态或属性的值高于该数字时才触发。除了 ",(0,n.jsx)(s.strong,{children:"Fixed number"}),"，你还可以选择 ",(0,n.jsx)(s.strong,{children:"Value of an entity"}),"，然后从列表中选择一个实体。这样，当数值状态或属性的值高于所选实体的值时就会触发。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"Below"})," 中输入一个数字，仅当数值状态或属性的值低于该数字时才触发。除了 ",(0,n.jsx)(s.strong,{children:"Fixed number"}),"，你还可以选择 ",(0,n.jsx)(s.strong,{children:"Value of an entity"}),"，然后从列表中选择一个实体。这样，当数值状态或属性的值低于所选实体的值时就会触发。"]}),`
`,(0,n.jsxs)(s.li,{children:["设置 ",(0,n.jsx)(s.strong,{children:"Above"}),"、",(0,n.jsx)(s.strong,{children:"Below"})," 或两者都设置。如果两者都设置，当数值状态或属性的值进入两者之间的范围时，触发器就会作出反应。"]}),`
`,(0,n.jsxs)(s.li,{children:["可选：在 ",(0,n.jsx)(s.strong,{children:"Value template"})," 中，输入一个用于计算数值的模板。"]}),`
`,(0,n.jsxs)(s.li,{children:["可选：在 ",(0,n.jsx)(s.strong,{children:"For at least"})," 中，输入数值状态或属性值必须保持不变或保持在配置的阈值范围内多长时间后触发器才触发。你可以选择 ",(0,n.jsx)(s.strong,{children:"Template"})," 而不是 ",(0,n.jsx)(s.strong,{children:"Duration"})," 来输入模板。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"界面中的选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#界面中的选项",children:"#"}),"界面中的选项"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Entity"})}),"（必需）：要监视其数值状态或属性值的实体。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Attribute"})}),"（可选）：要评估的实体属性，代替主状态。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Above"})}),"（可选）：数值状态或属性值的下限阈值。使用 ",(0,n.jsx)(s.strong,{children:"Fixed number"})," 或 ",(0,n.jsx)(s.strong,{children:"Value of an entity"}),"。你必须设置 ",(0,n.jsx)(s.strong,{children:"Above"}),"、",(0,n.jsx)(s.strong,{children:"Below"})," 或两者。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Below"})}),"（可选）：数值状态或属性值的上限阈值。使用 ",(0,n.jsx)(s.strong,{children:"Fixed number"})," 或 ",(0,n.jsx)(s.strong,{children:"Value of an entity"}),"。你必须设置 ",(0,n.jsx)(s.strong,{children:"Above"}),"、",(0,n.jsx)(s.strong,{children:"Below"})," 或两者。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Value template"})}),"（可选）：用于计算数值的模板。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"For at least"})}),"（可选）：数值状态或属性的值必须保持不变或保持在配置的阈值范围内的时间长度。默认为 ",(0,n.jsx)(s.code,{children:"0"})," 小时、",(0,n.jsx)(s.code,{children:"00"})," 分钟和 ",(0,n.jsx)(s.code,{children:"00"})," 秒（立即触发）。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"在-yaml-中使用此触发器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此触发器",children:"#"}),"在 YAML 中使用此触发器"]}),`
`,(0,n.jsxs)(s.p,{children:["如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/trigger-data/index.html#numeric-state-triggers",children:"模板中的触发器数据"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["在 YAML 中，使用 ",(0,n.jsx)(s.code,{children:"trigger: numeric_state"}),"。一个基本示例如下："]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  trigger: numeric_state"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  entity_id: sensor.outdoor_temperature"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  above: 30"})})]})})}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"当室外温度从 30 或以下越过到 30 以上时，此自动化会运行。"}),`
`,(0,n.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"trigger"})}),"（",(0,n.jsx)(s.code,{children:"string"}),"，必需）：触发器类型。对于此触发器，使用 ",(0,n.jsx)(s.code,{children:"numeric_state"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"entity_id"})}),"（",(0,n.jsx)(s.code,{children:"[string, list]"}),"，必需）：要监视其数值状态或属性值的实体。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"above"})}),"（",(0,n.jsx)(s.code,{children:"string"}),"，可选）：下限阈值。可以使用数字或实体 ID。你必须设置 ",(0,n.jsx)(s.code,{children:"above"}),"、",(0,n.jsx)(s.code,{children:"below"})," 或两者。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"below"})}),"（",(0,n.jsx)(s.code,{children:"string"}),"，可选）：上限阈值。可以使用数字或实体 ID。你必须设置 ",(0,n.jsx)(s.code,{children:"above"}),"、",(0,n.jsx)(s.code,{children:"below"})," 或两者。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"attribute"})}),"（",(0,n.jsx)(s.code,{children:"string"}),"，可选）：要评估的属性，代替主状态。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"value_template"})}),"（",(0,n.jsx)(s.code,{children:"string"}),"，可选）：用于计算数值的模板。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"for"})}),"（",(0,n.jsx)(s.code,{children:"[string, integer, map, template]"}),"，可选，默认 ",(0,n.jsx)(s.code,{children:"00:00:00"}),"）：数值状态或属性的值必须保持不变或保持在配置的阈值范围内的时间长度。接受 ",(0,n.jsx)(s.code,{children:"HH:MM:SS"})," 格式的时长字符串，或以小时、分钟和秒表示的时间段映射。默认为 ",(0,n.jsx)(s.code,{children:"00:00:00"}),"（立即触发）。你也可以使用模板。有关所有接受的格式和模板的列表，请参阅 ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/durations/index.html",children:"Durations in automations and scripts"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"触发器的目标",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器的目标",children:"#"}),"触发器的目标"]}),`
`,(0,n.jsxs)(s.p,{children:["此触发器监视在界面选项 ",(0,n.jsx)(s.strong,{children:"Entity"})," 和 ",(0,n.jsx)(s.strong,{children:"Add entity"})," 中选择的一个或多个实体，或在 YAML 中使用 ",(0,n.jsx)(s.code,{children:"entity_id"})," 选项指定的实体。每个选定的实体必须提供数值状态，或在你选择的属性中提供数值。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["使用单个 ",(0,n.jsx)(s.strong,{children:"Entity"}),"（",(0,n.jsx)(s.code,{children:"entity_id"}),"）来监视一个实体。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Add entity"}),"，或在 YAML 中使用 ",(0,n.jsx)(s.code,{children:"entity_id"})," 值列表，来监视多个实体。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"需要了解的信息",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#需要了解的信息",children:"#"}),"需要了解的信息"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"此触发器在值越过阈值时触发。当值保持在阈值的同一侧时，它不会持续触发。"}),`
`,(0,n.jsxs)(s.li,{children:["如果你同时设置了 ",(0,n.jsx)(s.strong,{children:"Above"})," 和 ",(0,n.jsx)(s.strong,{children:"Below"}),"，当值进入该范围时触发器会触发。"]}),`
`,(0,n.jsx)(s.li,{children:"此触发器比较你输入的原始数值。它不会在单位之间进行转换。对于带单位的测量项，如果有以该测量项命名的触发器，请使用它。"}),`
`,(0,n.jsxs)(s.li,{children:["如果你在 ",(0,n.jsx)(s.strong,{children:"Above"}),"（",(0,n.jsx)(s.code,{children:"above"}),"）或 ",(0,n.jsx)(s.strong,{children:"Below"}),"（",(0,n.jsx)(s.code,{children:"below"}),"）中使用了实体，Home Assistant 仅在被监视的实体更新时，才将被监视实体的值与该实体的值进行比较。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果你使用了 ",(0,n.jsx)(s.strong,{children:"For at least"}),"（",(0,n.jsx)(s.code,{children:"for"}),"），当 Home Assistant 重启或自动化重新加载时，计时器会重置。"]}),`
`,(0,n.jsxs)(s.li,{children:["当你使用 ",(0,n.jsx)(s.code,{children:"value_template"})," 时，",(0,n.jsx)(s.code,{children:"state"})," 变量是你通过 ",(0,n.jsx)(s.code,{children:"entity_id"})," 选择的实体的",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/state_object.html",children:"状态对象"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"自己动手试试",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,n.jsxs)(s.p,{children:["准备好测试了吗？前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html#viewing-the-traces-of-an-automation",children:"打开其跟踪"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"更多示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,n.jsx)(s.p,{children:"此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。"}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(s.kbd,{children:"Cmd"}),"+",(0,n.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(s.h3,{id:"自动化当冰柜变得太热时发送通知",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化当冰柜变得太热时发送通知",children:"#"}),"自动化：当冰柜变得太热时发送通知"]}),`
`,(0,n.jsx)(s.p,{children:"如果冰柜温度升到安全值以上，此自动化会向你的手机发送一条消息。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Trigger"}),`: Numeric state crossed threshold
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Entity"}),": Freezer temperature sensor (",(0,n.jsx)(s.code,{children:"sensor.freezer_temperature"}),")"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Above"}),": ",(0,n.jsx)(s.code,{children:"-10"})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Action"}),`: Send a notification message
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Target"}),": My Device (",(0,n.jsx)(s.code,{children:"notify.my_device"}),")"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"冷冻柜温度告警的 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Alert when the freezer gets too warm"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.freezer_temperature"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      above: -10"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "The freezer temperature is above -10°C."'})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"自动化当电池电量持续偏低-30-分钟时提醒我",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化当电池电量持续偏低-30-分钟时提醒我",children:"#"}),"自动化：当电池电量持续偏低 30 分钟时提醒我"]}),`
`,(0,n.jsx)(s.p,{children:"如果电池供电的设备在一段时间内保持在设定水平以下，此自动化会提醒你充电或更换电池。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Trigger"}),`: Numeric state crossed threshold
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Entity"}),": Door lock battery sensor (",(0,n.jsx)(s.code,{children:"sensor.front_door_lock_battery"}),")"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Below"}),": ",(0,n.jsx)(s.code,{children:"20"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"For at least"}),": 30 minutes"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Action"}),`: Send a notification message
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Target"}),": My Device (",(0,n.jsx)(s.code,{children:"notify.my_device"}),")"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"低电量提醒的 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Remind me when the door lock battery stays low"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.front_door_lock_battery"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      below: 20"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      for: "00:30:00"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "The front door lock battery has been below 20% for 30 minutes."'})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"仍然没有解决",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然没有解决",children:"#"}),"仍然没有解决？"]}),`
`,(0,n.jsxs)(s.p,{children:["要找出触发器没有反应的原因，请进行它应该响应的更改，然后打开该自动化的跟踪信息。如果自动化没有运行，通常不会有跟踪记录，但某些触发器会记录一条 ",(0,n.jsx)(s.strong,{children:"未触发"})," 的跟踪信息。详情请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["如果这些方法都没有帮助，Home Assistant 社区能快速提供帮助：加入 ",(0,n.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,n.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发帖，说明你正在使用的触发器以及期望发生的情况，或者在",(0,n.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"}),"上分享。"]}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也能解释触发器，或者在你用通俗语言描述需求时，为你推荐合适的触发器。`})}),`
`,(0,n.jsxs)(s.h2,{id:"相关触发器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关触发器",children:"#"}),"相关触发器"]}),`
`,(0,n.jsx)(s.p,{children:"探索相关触发器："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/triggers/state/index.html",children:"状态已更改"}),"：当状态或某个属性发生更改时触发。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/triggers/time/index.html",children:"时间"}),"：在特定时间，或根据日期/时间辅助元素或时间戳样式的传感器触发。"]}),`
`]}),`
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(t,{...e})}):t(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Ftriggers%2Fnumeric_state.md"]={toc:[{id:"在用户界面中使用此触发器",text:"在用户界面中使用此触发器",depth:2},{id:"界面中的选项",text:"界面中的选项",depth:3},{id:"在-yaml-中使用此触发器",text:"在 YAML 中使用此触发器",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"触发器的目标",text:"触发器的目标",depth:2},{id:"需要了解的信息",text:"需要了解的信息",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化当冰柜变得太热时发送通知",text:"自动化：当冰柜变得太热时发送通知",depth:3},{id:"自动化当电池电量持续偏低-30-分钟时提醒我",text:"自动化：当电池电量持续偏低 30 分钟时提醒我",depth:3},{id:"仍然没有解决",text:"仍然没有解决？",depth:2},{id:"相关触发器",text:"相关触发器",depth:2}],title:"数值状态越过阈值",headingTitle:"数值状态越过阈值",frontmatter:{title:"数值状态越过阈值",trigger:"numeric_state",domain:"homeassistant",description:"当数值越过阈值时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_triggers:["state","time"],search:!1},description:"当数值越过阈值时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:d})}}]);