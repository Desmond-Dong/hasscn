"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["e8b"],{dm(e,s,n){n.N(s);var r=n.r("X1"),i=n.r("l"),l=n.r("A");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"事件接收",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件接收",children:"#"}),"事件接收"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"事件接收"}),"（Event received）触发器会在物理事件实体——例如门铃、遥控器按钮或运动传感器——检测到特定类型的事件时运行自动化。当你想要对特定事件类型（如门铃响铃或双击）做出反应，而不是对实体的任何状态变化做出反应时，可以使用它。"]}),`
`,(0,r.jsxs)(s.h2,{id:"在用户界面中使用此触发器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在用户界面中使用此触发器",children:"#"}),"在用户界面中使用此触发器"]}),`
`,(0,r.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。"}),`
`,(0,r.jsx)(s.p,{children:"要在自动化中使用此触发器："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["打开现有自动化，或选择 ",(0,r.jsx)(s.strong,{children:"Create automation"})," > ",(0,r.jsx)(s.strong,{children:"Create new automation"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.strong,{children:"When"})," 部分，选择 ",(0,r.jsx)(s.strong,{children:"Add trigger"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择你想要监控的对象。在 ",(0,r.jsx)(s.strong,{children:"By target"})," 下（参见",(0,r.jsx)(s.a,{href:"#targets",children:"目标"}),"），选择你想要监控的区域、楼层、设备、标签或实体。"]}),`
`,(0,r.jsxs)(s.li,{children:["从该目标显示的触发器中，选择 ",(0,r.jsx)(s.strong,{children:"Event received"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.strong,{children:"Event type"})," 下，选择一个或多个你想要匹配的事件类型。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"用户界面中的选项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用户界面中的选项",children:"#"}),"用户界面中的选项"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Event type"})}),"：用于触发的事件类型。选择一个或多个类型。可用类型取决于目标实体。必填。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"在-yaml-中使用此触发器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此触发器",children:"#"}),"在 YAML 中使用此触发器"]}),`
`,(0,r.jsxs)(s.p,{children:["如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 ",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["在 YAML 中，将此触发器特有的设置放在 ",(0,r.jsx)(s.code,{children:"options"})," 下。如果触发器使用了 ",(0,r.jsx)(s.code,{children:"target"}),"，请将其与 ",(0,r.jsx)(s.code,{children:"id"}),"、",(0,r.jsx)(s.code,{children:"alias"}),"、",(0,r.jsx)(s.code,{children:"enabled"})," 和 ",(0,r.jsx)(s.code,{children:"variables"})," 等常规设置一起保留在顶层，紧邻 ",(0,r.jsx)(s.code,{children:"trigger"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 ",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/trigger-data/index.html#trigger-properties",children:"模板中的触发器数据"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["在 YAML 中，此触发器写作 ",(0,r.jsx)(s.code,{children:"event.received"}),"。一个基本示例如下："]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  trigger: event.received"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: event.front_door_doorbell"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  options:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    event_type:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      - ring"})})]})})}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["每当 ",(0,r.jsx)(s.code,{children:"event.front_door_doorbell"})," 接收到 ",(0,r.jsx)(s.code,{children:"ring"})," 事件时，此触发器就会触发。"]}),`
`,(0,r.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,r.jsxs)(s.p,{children:["YAML 使用 ",(0,r.jsx)(s.code,{children:"options"})," 映射来配置触发器特定的设置。"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"event_type"})}),"（",(0,r.jsx)(s.code,{children:"string"}),"，必需）：要匹配的一个或多个事件类型。可用的事件类型取决于目标实体。多个类型时使用列表。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{id:"targets"}),`
`,(0,r.jsx)(s.a,{id:"targets-of-the-trigger"})]}),`
`,(0,r.jsxs)(s.h2,{id:"触发器的目标",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器的目标",children:"#"}),"触发器的目标"]}),`
`,(0,r.jsx)(s.p,{children:"此触发器需要一个目标。目标是 Home Assistant 将要监视的对象。您可以选择单个 实体、一个设备、一个区域、一个楼层或一个标签作为目标，Home Assistant 将监视该目标背后所有匹配的 event 实体。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"实体"}),"：一个特定的 event 实体，例如 ",(0,r.jsx)(s.code,{children:"{{ target_example }}"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"设备"}),"：属于某个设备的所有 event 实体。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"区域"}),"：某个房间或区域中的所有 event 实体。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"楼层"}),"：某个楼层上的所有 event 实体。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"标签"}),"：共享某个标签的所有 event 实体。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"您还可以在一个触发器中选择不同的目标类型。例如，您可以在同一个触发器中添加一个特定实体和一个区域作为目标，以便同时监视两者。"}),`
`,(0,r.jsxs)(s.p,{children:["要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/targets/index.html",children:"自动化目标"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["要排除其中一些实体，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/targets/index.html#excluding-targets",children:"排除目标"}),"。例如，您可以排除某个区域中的一个 event 实体。"]}),`
`,(0,r.jsxs)(s.h3,{id:"触发器变量",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器变量",children:"#"}),"触发器变量"]}),`
`,(0,r.jsxs)(s.p,{children:["当触发器响应时，",(0,r.jsx)(s.code,{children:"trigger"})," 变量会标识使其响应的实体。当目标包含多个实体（例如设备、区域、楼层或标签）时，这非常有用。"]}),`
`,(0,r.jsx)(s.p,{children:"以下触发器专用变量可用："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"trigger.entity_id"}),"：使触发器响应的实体的实体 ID。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"trigger.from_state"}),"：该实体的上一个状态对象。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"trigger.to_state"}),"：该实体的新状态对象。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"trigger.for"}),"：表示触发条件被满足时长的 Timedelta 对象（如适用）。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["例如，在动作中使用 ",(0,r.jsx)(s.code,{children:"{{ trigger.to_state.name }}"}),"，以便在通知中包含使触发器响应的实体的名称。"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"trigger"})," 变量描述的是使触发器响应的那个实体。它并不包含目标中的所有实体。"]}),`
`,(0,r.jsxs)(s.h2,{id:"了解更多",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#了解更多",children:"#"}),"了解更多"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"使用支持你想要选择的事件类型的事件实体。"}),`
`,(0,r.jsxs)(s.li,{children:["此触发器仅在实体接收到指定事件类型之一时触发。实体变为 ",(0,r.jsx)(s.strong,{children:"Unavailable"})," 或 ",(0,r.jsx)(s.strong,{children:"Unknown"})," 不会触发此触发器。"]}),`
`,(0,r.jsx)(s.li,{children:"你可以在单个触发器中选择多个事件类型，以便对其中任何一个做出反应。"}),`
`,(0,r.jsxs)(s.li,{children:["若要在实体发生任何事件类型时触发，请改用",(0,r.jsxs)(s.a,{href:"/home-assistant/docs/automation/trigger/index.html#state-trigger",children:[(0,r.jsx)(s.strong,{children:"状态改变"}),"触发器"]}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"自己动手试试",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,r.jsxs)(s.p,{children:["准备好测试了吗？前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html#viewing-the-traces-of-an-automation",children:"打开其跟踪"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"更多示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,r.jsx)(s.p,{children:"此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。"}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,r.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,r.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,r.jsx)(s.kbd,{children:"Cmd"}),"+",(0,r.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,r.jsxs)(s.h3,{id:"自动化门铃响铃时发送通知",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化门铃响铃时发送通知",children:"#"}),"自动化：门铃响铃时发送通知"]}),`
`,(0,r.jsx)(s.p,{children:"使用此自动化，每当有人按下你的门铃时，你的手机上就会收到一条消息。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"触发器"}),`：事件接收
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"目标"}),"：前门门铃（",(0,r.jsx)(s.code,{children:"event.front_door_doorbell"}),"）"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"事件类型"}),"：Ring"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"动作"}),`：发送通知消息
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"目标"}),"：My Device（",(0,r.jsx)(s.code,{children:"notify.my_device"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"门铃响铃通知的 YAML 示例"}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  - alias: "Notify me when the doorbell rings"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    triggers:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      - trigger: event.received"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: event.front_door_doorbell"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        options:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          event_type:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            - ring"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    actions:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      - action: notify.send_message"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: notify.my_device"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        data:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'          message: "Someone is at the front door."'})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"自动化遥控器被双击时开启场景",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化遥控器被双击时开启场景",children:"#"}),"自动化：遥控器被双击时开启场景"]}),`
`,(0,r.jsx)(s.p,{children:"使用此自动化，当遥控器按钮被按下两次时激活场景。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"触发器"}),`：事件接收
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"目标"}),"：客厅遥控器（",(0,r.jsx)(s.code,{children:"event.living_room_remote_on_button"}),"）"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"事件类型"}),"：Double press"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"动作"}),"：激活场景"]}),`
`]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"双击遥控器时激活场景的 YAML 示例"}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  - alias: "Activate movie scene on remote double press"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    triggers:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      - trigger: event.received"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: event.living_room_remote_on_button"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        options:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          event_type:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            - double_short_release"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    actions:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      - action: scene.turn_on"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: scene.living_room_movie"})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"仍然没有解决",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然没有解决",children:"#"}),"仍然没有解决？"]}),`
`,(0,r.jsxs)(s.p,{children:["要找出触发器没有反应的原因，请进行它应该响应的更改，然后打开该自动化的跟踪信息。如果自动化没有运行，通常不会有跟踪记录，但某些触发器会记录一条 ",(0,r.jsx)(s.strong,{children:"未触发"})," 的跟踪信息。详情请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["如果这些方法都没有帮助，Home Assistant 社区能快速提供帮助：加入 ",(0,r.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,r.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发帖，说明你正在使用的触发器以及期望发生的情况，或者在",(0,r.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"}),"上分享。"]}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也能解释触发器，或者在你用通俗语言描述需求时，为你推荐合适的触发器。`})}),`
`,(0,r.jsxs)(s.h2,{id:"相关触发器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关触发器",children:"#"}),"相关触发器"]}),`
`,(0,r.jsx)(s.p,{children:"探索相关触发器："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/triggers/event/index.html",children:"收到手动事件"}),"：当 Home Assistant 事件总线上触发某个事件时触发。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/triggers/state/index.html",children:"状态已更改"}),"：当状态或某个属性发生更改时触发。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/triggers/doorbell.rang/index.html",children:"门铃响铃"}),"：当一个或多个门铃响铃时触发。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/triggers/button.pressed/index.html",children:"按钮按下"}),"：当一个或多个按钮被按下时触发。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/triggers/button.held/index.html",children:"按钮长按"}),"：当一个或多个按钮被长按时触发，并可在按钮保持按住期间按设定的间隔重复触发。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/triggers/button.hold_ended/index.html",children:"按钮长按结束"}),"：当一个或多个按钮在长按后被释放时触发。"]}),`
`]}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Ftriggers%2Fevent.received.md"]={toc:[{id:"在用户界面中使用此触发器",text:"在用户界面中使用此触发器",depth:2},{id:"用户界面中的选项",text:"用户界面中的选项",depth:3},{id:"在-yaml-中使用此触发器",text:"在 YAML 中使用此触发器",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"触发器的目标",text:"触发器的目标",depth:2},{id:"触发器变量",text:"触发器变量",depth:3},{id:"了解更多",text:"了解更多",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化门铃响铃时发送通知",text:"自动化：门铃响铃时发送通知",depth:3},{id:"自动化遥控器被双击时开启场景",text:"自动化：遥控器被双击时开启场景",depth:3},{id:"仍然没有解决",text:"仍然没有解决？",depth:2},{id:"相关触发器",text:"相关触发器",depth:2}],title:"事件接收",headingTitle:"事件接收",frontmatter:{title:"事件接收",trigger:"event.received",domain:"event",description:"当一个或多个事件实体接收到匹配的事件类型时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_triggers:["event","state","doorbell.rang","button.pressed","button.held","button.hold_ended"],search:!1},description:"当一个或多个事件实体接收到匹配的事件类型时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:a})}}]);