"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["j1m"],{SJs(s,e,n){n.N(e);var r=n.r("X1"),i=n.r("l"),l=n.r("A");function t(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"状态已更改",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#状态已更改",children:"#"}),"状态已更改"]}),`
`,(0,r.jsxs)(e.p,{children:["当您希望自动化对实体（entity）或其某个属性的更改做出反应时，",(0,r.jsx)(e.strong,{children:"状态已更改"}),"触发器非常有用。当您关心设备开启或关闭、门打开或关闭，或某人到家时，可以使用它。"]}),`
`,(0,r.jsxs)(e.h2,{id:"在用户界面中使用此触发器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在用户界面中使用此触发器",children:"#"}),"在用户界面中使用此触发器"]}),`
`,(0,r.jsx)(e.p,{children:"如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。"}),`
`,(0,r.jsx)(e.p,{children:"要在自动化中使用此触发器："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["打开现有自动化，或选择 ",(0,r.jsx)(e.strong,{children:"Create automation"})," > ",(0,r.jsx)(e.strong,{children:"Create new automation"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"When"})," 部分，选择 ",(0,r.jsx)(e.strong,{children:"Add trigger"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["搜索并选择 ",(0,r.jsx)(e.strong,{children:"状态已更改"})," 触发器。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"Entity"})," 中，选择 Home Assistant 应监视其状态或属性值的实体。"]}),`
`,(0,r.jsxs)(e.li,{children:["可选：选择 ",(0,r.jsx)(e.strong,{children:"Add entity"})," 以监视其他实体。"]}),`
`,(0,r.jsxs)(e.li,{children:["可选：在 ",(0,r.jsx)(e.strong,{children:"Attribute"})," 中，选择一个属性而不是主状态。"]}),`
`,(0,r.jsxs)(e.li,{children:["可选：在 ",(0,r.jsx)(e.strong,{children:"From"})," 中，输入触发器触发前实体必须具有的状态（或属性值）。若要在实体从除某个状态以外的任何状态更改时触发，请选择 ",(0,r.jsx)(e.strong,{children:"Is not"}),"，然后选择该状态。"]}),`
`,(0,r.jsxs)(e.li,{children:["可选：在 ",(0,r.jsx)(e.strong,{children:"To"})," 中，输入触发器触发时实体必须具有的状态（或属性值）。若要在实体更改为除某个状态以外的任何状态时触发，请选择 ",(0,r.jsx)(e.strong,{children:"Is not"}),"，然后选择该状态。"]}),`
`,(0,r.jsxs)(e.li,{children:["可选：在 ",(0,r.jsx)(e.strong,{children:"For at least"})," 中，输入实体必须保持新状态（或保持新属性值）多长时间后触发器才触发。您可以使用 ",(0,r.jsx)(e.strong,{children:"Template"})," 代替 ",(0,r.jsx)(e.strong,{children:"Duration"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"ui-中的选项",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ui-中的选项",children:"#"}),"UI 中的选项"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Entity"})}),"（必需）：要监视其状态或属性值的实体。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Attribute"})}),"（可选）：要监视的实体属性，而不是主状态。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"From"})}),"（可选）：要匹配的起始状态或起始属性值。选择 ",(0,r.jsx)(e.strong,{children:"Is not"})," 可匹配除您所选状态之外的任何起始状态。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"To"})}),"（可选）：要匹配的新状态或新属性值。选择 ",(0,r.jsx)(e.strong,{children:"Is not"})," 可匹配除您所选状态之外的任何新状态。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"For at least"})}),"（可选）：触发器触发前，新状态或新属性值必须保持不变的时间。默认为 ",(0,r.jsx)(e.code,{children:"0"})," 小时、",(0,r.jsx)(e.code,{children:"00"})," 分钟和 ",(0,r.jsx)(e.code,{children:"00"})," 秒（立即触发）。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"在-yaml-中使用此触发器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此触发器",children:"#"}),"在 YAML 中使用此触发器"]}),`
`,(0,r.jsxs)(e.p,{children:["如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 ",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 ",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/trigger-data/index.html#state-triggers",children:"模板中的触发器数据"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["在 YAML 中，使用 ",(0,r.jsx)(e.code,{children:"trigger: state"}),"。一个基本示例如下："]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  trigger: state"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  entity_id: binary_sensor.front_door"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  to: "on"'})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["当前门更改为 ",(0,r.jsx)(e.code,{children:"on"})," 时，此自动化会运行。"]}),`
`,(0,r.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"trigger"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，必需）：触发器类型。对于此触发器，使用 ",(0,r.jsx)(e.code,{children:"state"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"entity_id"})}),"（",(0,r.jsx)(e.code,{children:"[string, list]"}),"，必需）：要监视的实体的 ID，或多个实体的 ID 列表。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"from"})}),"（",(0,r.jsx)(e.code,{children:"[string, list]"}),"，可选）：要匹配的起始状态或起始属性值。可以使用单个状态、状态列表，或使用 ",(0,r.jsx)(e.code,{children:"null"})," 匹配任何起始状态，同时忽略仅属性的更改。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"to"})}),"（",(0,r.jsx)(e.code,{children:"[string, list]"}),"，可选）：要匹配的新状态或新属性值。可以使用单个状态、状态列表，或使用 ",(0,r.jsx)(e.code,{children:"null"})," 匹配任何新状态，同时忽略仅属性的更改。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"not_from"})}),"（",(0,r.jsx)(e.code,{children:"[string, list]"}),"，可选）：要排除的起始状态或起始属性值。可以使用单个状态或状态列表。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"not_to"})}),"（",(0,r.jsx)(e.code,{children:"[string, list]"}),"，可选）：要排除的新状态或新属性值。可以使用单个状态或状态列表。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"attribute"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，可选）：要监视的实体属性，而不是主状态。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"for"})}),"（",(0,r.jsx)(e.code,{children:"[string, integer, map, template]"}),"，可选，默认 ",(0,r.jsx)(e.code,{children:"00:00:00"}),"）：触发器触发前，新状态或新属性值必须保持不变的时间。当 ",(0,r.jsx)(e.code,{children:"to"})," 中使用状态列表时，实体必须保持在其更改到的状态；更改为列表中的另一个状态会重新开始计时。接受 ",(0,r.jsx)(e.code,{children:"HH:MM:SS"})," 格式的时长字符串，或以小时、分钟和秒表示的时间段映射。也可以使用模板。有关所有接受的格式和模板的列表，请参阅 ",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/durations/index.html",children:"Durations in automations and scripts"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"触发器的目标",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器的目标",children:"#"}),"触发器的目标"]}),`
`,(0,r.jsx)(e.p,{children:"此触发器监视一个或多个实体："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["使用 UI 选项 ",(0,r.jsx)(e.strong,{children:"Entity"})," 或 YAML 选项 ",(0,r.jsx)(e.code,{children:"entity_id"})," 来监视一个实体。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 UI 中选择 ",(0,r.jsx)(e.strong,{children:"Add entity"})," 并选择另一个实体，或在 YAML 中使用 ",(0,r.jsx)(e.code,{children:"entity_id"})," 值列表，以监视多个实体。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"温馨提示",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#温馨提示",children:"#"}),"温馨提示"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["如果您未设置 ",(0,r.jsx)(e.strong,{children:"From"})," 或 ",(0,r.jsx)(e.strong,{children:"To"}),"（无论是 ",(0,r.jsx)(e.strong,{children:"Is"})," 还是 ",(0,r.jsx)(e.strong,{children:"Is not"}),"，即 ",(0,r.jsx)(e.code,{children:"from"}),"、",(0,r.jsx)(e.code,{children:"to"}),"、",(0,r.jsx)(e.code,{children:"not_from"})," 或 ",(0,r.jsx)(e.code,{children:"not_to"}),"），此触发器会在所有状态更改时触发。当仅有属性更改时也会触发。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果您设置了 ",(0,r.jsx)(e.strong,{children:"From"})," 或 ",(0,r.jsx)(e.strong,{children:"To"}),"（无论是 ",(0,r.jsx)(e.strong,{children:"Is"})," 还是 ",(0,r.jsx)(e.strong,{children:"Is not"}),"，即 ",(0,r.jsx)(e.code,{children:"from"}),"、",(0,r.jsx)(e.code,{children:"to"}),"、",(0,r.jsx)(e.code,{children:"not_from"})," 或 ",(0,r.jsx)(e.code,{children:"not_to"}),"），仅属性的更改不会触发此触发器。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 UI 中，",(0,r.jsx)(e.strong,{children:"From"})," 或 ",(0,r.jsx)(e.strong,{children:"To"})," 的 ",(0,r.jsx)(e.strong,{children:"Any state (ignoring attribute changes)"}),' 意为"匹配任何状态，但仅在状态更改时"。在 YAML 中，这显示为 ',(0,r.jsx)(e.code,{children:"from: null"})," 或 ",(0,r.jsx)(e.code,{children:"to: null"}),"（键存在，但值为空），这可防止仅属性的更改触发。这对于经常更新属性而主状态较少更改的传感器非常有用。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"From"})," 和 ",(0,r.jsx)(e.strong,{children:"To"})," 各自要么匹配您选择的状态（",(0,r.jsx)(e.strong,{children:"Is"}),"），要么匹配除这些状态之外的所有状态（",(0,r.jsx)(e.strong,{children:"Is not"}),"），不能两者兼有。在 YAML 中，这意味着您不能将 ",(0,r.jsx)(e.code,{children:"from"})," 与 ",(0,r.jsx)(e.code,{children:"not_from"})," 组合，或将 ",(0,r.jsx)(e.code,{children:"to"})," 与 ",(0,r.jsx)(e.code,{children:"not_to"})," 组合。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果您使用 ",(0,r.jsx)(e.strong,{children:"For at least"}),"（",(0,r.jsx)(e.code,{children:"for"}),"）选项，当 Home Assistant 重启或自动化重新加载时，计时器会重置。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果您在 ",(0,r.jsx)(e.strong,{children:"To"}),"（",(0,r.jsx)(e.code,{children:"to"}),"）中使用多个状态并配合 ",(0,r.jsx)(e.strong,{children:"For at least"}),"（",(0,r.jsx)(e.code,{children:"for"}),"），实体必须在其更改到的状态中保持整个时间段。时间不会跨状态累加：从一个状态更改为另一个状态会重新开始计时。例如，使用 ",(0,r.jsx)(e.code,{children:'to: ["off", "unavailable"]'})," 和 ",(0,r.jsx)(e.code,{children:'for: "00:05:00"'}),"，一盏灯先关闭 3 分钟，然后不可用 3 分钟，在 5 分钟后不会触发触发器。只有当灯不可用达到 5 分钟时才会触发。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"自己动手试试",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,r.jsxs)(e.p,{children:["准备好测试了吗？前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html#viewing-the-traces-of-an-automation",children:"打开其跟踪"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"更多示例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,r.jsx)(e.p,{children:"此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。"}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,r.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,r.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,r.jsx)(e.kbd,{children:"Cmd"}),"+",(0,r.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,r.jsxs)(e.h3,{id:"自动化门保持打开-5-分钟时发送提醒",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化门保持打开-5-分钟时发送提醒",children:"#"}),"自动化：门保持打开 5 分钟时发送提醒"]}),`
`,(0,r.jsx)(e.p,{children:"如果门保持打开的时间超过预期，此自动化会向您的手机发送消息。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"触发器"}),`：状态已更改
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Entity"}),"：后门传感器（",(0,r.jsx)(e.code,{children:"binary_sensor.back_door"}),"）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"To"}),"：On"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"For at least"}),"：5 分钟"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Target"}),"：My Device（",(0,r.jsx)(e.code,{children:"notify.my_device"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"门未关闭提醒的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Remind me when the back door stays open"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.back_door"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      for: "00:05:00"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "The back door has been open for 5 minutes."'})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"自动化某人到家时发送通知",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化某人到家时发送通知",children:"#"}),"自动化：某人到家时发送通知"]}),`
`,(0,r.jsxs)(e.p,{children:["如果您希望在某人到达时收到消息，此自动化会监视状态更改为 ",(0,r.jsx)(e.code,{children:"home"})," 的情况。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"触发器"}),`：状态已更改
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Entity"}),"：人员实体（",(0,r.jsx)(e.code,{children:"person.sam"}),"）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"To"}),"：Home"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Target"}),"：My Device（",(0,r.jsx)(e.code,{children:"notify.my_device"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"到家通知的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify me when Sam arrives home"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: person.sam"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "home"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "Sam has arrived home."'})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"自动化传感器值停止变化时发送通知",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化传感器值停止变化时发送通知",children:"#"}),"自动化：传感器值停止变化时发送通知"]}),`
`,(0,r.jsxs)(e.p,{children:["如果您想知道传感器值在一段时间内没有变化，请将 ",(0,r.jsx)(e.strong,{children:"To"})," 设置为 ",(0,r.jsx)(e.strong,{children:"Any state (ignoring attribute changes)"}),"，并将 ",(0,r.jsx)(e.strong,{children:"For at least"})," 设置为您希望等待的时间。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"触发器"}),`：状态已更改
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Entity"}),"：功率传感器（",(0,r.jsx)(e.code,{children:"sensor.current_power"}),"）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"To"}),"：Any state (ignoring attribute changes)"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"For at least"}),"：30 分钟"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Target"}),"：My Device（",(0,r.jsx)(e.code,{children:"notify.my_device"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"传感器数值停止变化的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify me when power stops updating"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.current_power"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      to: null"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      for: "00:30:00"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "The power sensor value has not changed for 30 minutes."'})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"仍然没有解决",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然没有解决",children:"#"}),"仍然没有解决？"]}),`
`,(0,r.jsxs)(e.p,{children:["要找出触发器没有反应的原因，请进行它应该响应的更改，然后打开该自动化的跟踪信息。如果自动化没有运行，通常不会有跟踪记录，但某些触发器会记录一条 ",(0,r.jsx)(e.strong,{children:"未触发"})," 的跟踪信息。详情请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["如果这些方法都没有帮助，Home Assistant 社区能快速提供帮助：加入 ",(0,r.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,r.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发帖，说明你正在使用的触发器以及期望发生的情况，或者在",(0,r.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"}),"上分享。"]}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也能解释触发器，或者在你用通俗语言描述需求时，为你推荐合适的触发器。`})}),`
`,(0,r.jsxs)(e.h2,{id:"相关触发器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关触发器",children:"#"}),"相关触发器"]}),`
`,(0,r.jsx)(e.p,{children:"探索相关触发器："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/triggers/numeric_state/index.html",children:"数值状态越过阈值"}),"：当数值越过阈值时触发。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/triggers/time/index.html",children:"时间"}),"：在特定时间，或根据日期/时间辅助元素或时间戳样式的传感器触发。"]}),`
`]}),`
`]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(t,{...s})}):t(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Ftriggers%2Fstate.md"]={toc:[{id:"在用户界面中使用此触发器",text:"在用户界面中使用此触发器",depth:2},{id:"ui-中的选项",text:"UI 中的选项",depth:3},{id:"在-yaml-中使用此触发器",text:"在 YAML 中使用此触发器",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"触发器的目标",text:"触发器的目标",depth:2},{id:"温馨提示",text:"温馨提示",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化门保持打开-5-分钟时发送提醒",text:"自动化：门保持打开 5 分钟时发送提醒",depth:3},{id:"自动化某人到家时发送通知",text:"自动化：某人到家时发送通知",depth:3},{id:"自动化传感器值停止变化时发送通知",text:"自动化：传感器值停止变化时发送通知",depth:3},{id:"仍然没有解决",text:"仍然没有解决？",depth:2},{id:"相关触发器",text:"相关触发器",depth:2}],title:"状态已更改",headingTitle:"状态已更改",frontmatter:{title:"状态已更改",trigger:"state",domain:"homeassistant",description:"当状态或某个属性发生更改时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_triggers:["numeric_state","time"],search:!1},description:"当状态或某个属性发生更改时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:d})}}]);