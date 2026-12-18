"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["u8"],{GlA(e,s,n){n.N(s);var r=n.r("X1"),i=n.r("l"),t=n.r("A");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"按钮长按结束",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮长按结束",children:"#"}),"按钮长按结束"]}),`
`,(0,r.jsxs)(s.p,{children:["当你希望自动化在长按按钮后松开时运行，可以使用此触发器。它适用于具有按钮设备类别的",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/event/index.html",children:"事件实体（event entity）"}),"，例如遥控器或墙壁开关上的按钮，前提是该按钮会同时报告长按的开始和结束。"]}),`
`,(0,r.jsxs)(s.p,{children:["此触发器与",(0,r.jsx)(s.a,{href:"/home-assistant/triggers/button.held/index.html",children:"按钮长按中（Button held）"}),"触发器配合使用非常有用：按住按钮时开始某项操作，松开按钮时停止。例如，你可以让百叶窗只在你按住遥控器上的按钮时移动。"]}),`
`,(0,r.jsxs)(s.h2,{id:"在用户界面中使用此触发器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在用户界面中使用此触发器",children:"#"}),"在用户界面中使用此触发器"]}),`
`,(0,r.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。"}),`
`,(0,r.jsx)(s.p,{children:"要在自动化中使用此触发器："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["打开现有的自动化，或选择 ",(0,r.jsx)(s.strong,{children:"Create automation"})," > ",(0,r.jsx)(s.strong,{children:"Create new automation"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.strong,{children:"When"})," 部分，选择 ",(0,r.jsx)(s.strong,{children:"Add trigger"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择要监控的对象。在 ",(0,r.jsx)(s.strong,{children:"By target"})," 下（参见",(0,r.jsx)(s.a,{href:"#targets",children:"目标（Targets）"}),"），选择要监控的按钮事件实体。你也可以选择区域、楼层、设备或标签。"]}),`
`,(0,r.jsxs)(s.li,{children:["从该目标显示的触发器中，选择 ",(0,r.jsx)(s.strong,{children:"Button hold ended"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"界面中的选项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#界面中的选项",children:"#"}),"界面中的选项"]}),`
`,(0,r.jsx)(s.p,{children:"除目标之外，此触发器没有其他附加选项。"}),`
`,(0,r.jsxs)(s.h2,{id:"在-yaml-中使用此触发器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此触发器",children:"#"}),"在 YAML 中使用此触发器"]}),`
`,(0,r.jsxs)(s.p,{children:["如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 ",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["在 YAML 中，将此触发器特有的设置放在 ",(0,r.jsx)(s.code,{children:"options"})," 下。如果触发器使用了 ",(0,r.jsx)(s.code,{children:"target"}),"，请将其与 ",(0,r.jsx)(s.code,{children:"id"}),"、",(0,r.jsx)(s.code,{children:"alias"}),"、",(0,r.jsx)(s.code,{children:"enabled"})," 和 ",(0,r.jsx)(s.code,{children:"variables"})," 等常规设置一起保留在顶层，紧邻 ",(0,r.jsx)(s.code,{children:"trigger"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 ",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/trigger-data/index.html#trigger-properties",children:"模板中的触发器数据"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["在 YAML 中，此触发器写作 ",(0,r.jsx)(s.code,{children:"button.hold_ended"}),"。一个基本示例如下："]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  trigger: button.hold_ended"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: event.bedroom_switch_button"})})]})})}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["每当 ",(0,r.jsx)(s.code,{children:"event.bedroom_switch_button"})," 的按钮在长按后被释放时，此触发器就会触发。"]}),`
`,(0,r.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,r.jsx)(s.p,{children:"除目标之外，此触发器没有其他 YAML 选项。"}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{id:"targets"}),`
`,(0,r.jsx)(s.a,{id:"targets-of-the-trigger"})]}),`
`,(0,r.jsxs)(s.h2,{id:"触发器的目标",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器的目标",children:"#"}),"触发器的目标"]}),`
`,(0,r.jsx)(s.p,{children:"此触发器需要一个目标。目标是 Home Assistant 将要监视的对象。您可以选择单个 实体、一个设备、一个区域、一个楼层或一个标签作为目标，Home Assistant 将监视该目标背后所有匹配的 button event entity。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"实体"}),"：一个特定的 button event entity，例如 ",(0,r.jsx)(s.code,{children:"{{ target_example }}"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"设备"}),"：属于某个设备的所有 button event entity。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"区域"}),"：某个房间或区域中的所有 button event entity。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"楼层"}),"：某个楼层上的所有 button event entity。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"标签"}),"：共享某个标签的所有 button event entity。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"您还可以在一个触发器中选择不同的目标类型。例如，您可以在同一个触发器中添加一个特定实体和一个区域作为目标，以便同时监视两者。"}),`
`,(0,r.jsxs)(s.p,{children:["要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/targets/index.html",children:"自动化目标"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["要排除其中一些实体，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/targets/index.html#excluding-targets",children:"排除目标"}),"。例如，您可以排除某个区域中的一个 button event entity。"]}),`
`,(0,r.jsxs)(s.h3,{id:"触发器变量",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器变量",children:"#"}),"触发器变量"]}),`
`,(0,r.jsxs)(s.p,{children:["当触发器响应时，",(0,r.jsx)(s.code,{children:"trigger"})," 变量包含以下数据："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"trigger.entity_id"}),"：被释放的按钮事件实体的实体 ID。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"trigger.from_state"}),"：报告释放之前实体的状态对象。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"trigger.to_state"}),"：报告释放时实体的状态对象。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"trigger.for"}),"：始终为 ",(0,r.jsx)(s.code,{children:"None"}),"，因为此触发器没有时长选项。它不会告诉你按钮被按住了多久。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"trigger.description"}),"：",(0,r.jsx)(s.code,{children:"state of"})," 后跟实体 ID，例如 ",(0,r.jsx)(s.code,{children:"state of event.living_room_remote_open_button"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["例如，在动作中使用 ",(0,r.jsx)(s.code,{children:"{{ trigger.to_state.name }}"}),"，可以在通知中包含被释放按钮的名称。"]}),`
`,(0,r.jsxs)(s.p,{children:["有关所有触发器都包含的数据，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/trigger-data/index.html#properties-of-all-triggers",children:"模板中的触发器数据"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"了解更多",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#了解更多",children:"#"}),"了解更多"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["此触发器适用于具有按钮设备类别（domain 为 ",(0,r.jsx)(s.code,{children:"event"}),"）的",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/event/index.html",children:"事件实体"}),"。具有其他设备类别的事件实体会被跳过，即使你直接选择了它们。按钮实体和",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/input_button/index.html",children:"按钮辅助元素（input button helper）"}),"无法报告长按，因此它们不适用于此触发器。"]}),`
`,(0,r.jsxs)(s.li,{children:["此触发器响应 ",(0,r.jsx)(s.strong,{children:"Long press end"}),"（",(0,r.jsx)(s.code,{children:"long_press_end"}),"）",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/event/index.html#event-types",children:"事件类型"}),"，即按钮在长按后被释放时报告的事件。"]}),`
`,(0,r.jsxs)(s.li,{children:["此触发器仅适用于同时支持 ",(0,r.jsx)(s.strong,{children:"Long press start"})," 和 ",(0,r.jsx)(s.strong,{children:"Long press end"})," 的按钮事件实体。只支持 ",(0,r.jsx)(s.strong,{children:"Long press end"})," 的按钮只会在你释放它时报告长按，而",(0,r.jsx)(s.a,{href:"/home-assistant/triggers/button.held/index.html",children:"按钮长按中（Button held）"}),"触发器已经会对此作出响应。这样，两个触发器就不会为同一事件触发。要查看按钮支持哪些事件类型，可以为它添加一个",(0,r.jsx)(s.a,{href:"/home-assistant/triggers/event.received/index.html",children:"事件接收（Event received）"}),"触发器，然后打开 ",(0,r.jsx)(s.strong,{children:"Event type"})," 列表。"]}),`
`,(0,r.jsxs)(s.li,{children:["你仍然可以选择缺少 ",(0,r.jsx)(s.strong,{children:"Long press start"}),"、",(0,r.jsx)(s.strong,{children:"Long press end"})," 或两者都缺失的按钮事件实体，但它永远不会启动自动化。它接收到的每个事件都会记录为 ",(0,r.jsx)(s.strong,{children:"Did not trigger"})," 跟踪。详情请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html#how-many-traces-are-kept",children:"测试自动化"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["变为 ",(0,r.jsx)(s.strong,{children:"Unavailable"})," 或 ",(0,r.jsx)(s.strong,{children:"Unknown"})," 的状态变化不算作释放。Home Assistant 启动后的第一次释放也会计入，即使实体之前显示为 ",(0,r.jsx)(s.strong,{children:"Unknown"}),"。如果实体从 ",(0,r.jsx)(s.strong,{children:"Unavailable"})," 恢复，该恢复也不算作释放。"]}),`
`,(0,r.jsxs)(s.li,{children:["要响应长按的开始，请使用",(0,r.jsx)(s.a,{href:"/home-assistant/triggers/button.held/index.html",children:"按钮长按中（Button held）"}),"触发器。如果你在 ",(0,r.jsx)(s.strong,{children:"Button held"})," 上设置了间隔，当你释放按钮时，其重复会停止。要响应同一按钮的按压，请使用",(0,r.jsx)(s.a,{href:"/home-assistant/triggers/button.pressed/index.html",children:"按钮按下（Button pressed）"}),"触发器。要响应其他事件类型（例如 ",(0,r.jsx)(s.strong,{children:"Multi-press"}),"），请改用",(0,r.jsx)(s.a,{href:"/home-assistant/triggers/event.received/index.html",children:"事件接收（Event received）"}),"触发器。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"自己动手试试",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,r.jsxs)(s.p,{children:["准备好测试了吗？前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html#viewing-the-traces-of-an-automation",children:"打开其跟踪"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"更多示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,r.jsx)(s.p,{children:"此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。"}),`
`,(0,r.jsx)(t.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,r.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,r.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,r.jsx)(s.kbd,{children:"Cmd"}),"+",(0,r.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,r.jsxs)(s.h3,{id:"自动化释放遥控器按钮时停止百叶窗",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化释放遥控器按钮时停止百叶窗",children:"#"}),"自动化：释放遥控器按钮时停止百叶窗"]}),`
`,(0,r.jsxs)(s.p,{children:["使用此自动化，在你释放遥控器上的按钮时停止百叶窗。与使用",(0,r.jsx)(s.a,{href:"/home-assistant/triggers/button.held/index.html",children:"按钮长按中（Button held）"}),"触发器打开百叶窗的自动化配合使用，百叶窗只会在你按住按钮时移动。"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"触发器"}),`：Button hold ended
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"目标"}),"：客厅遥控器打开按钮"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"动作"}),`：停止遮罩（cover）
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"目标"}),"：客厅百叶窗"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"释放按钮时停止百叶窗的 YAML 示例"}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    alias: "Stop the living room blinds when the remote button is released"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    triggers:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      - trigger: button.hold_ended"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: event.living_room_remote_open_button"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    actions:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      - action: cover.stop_cover"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: cover.living_room_blinds"})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"自动化释放按钮时关闭花园水阀",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化释放按钮时关闭花园水阀",children:"#"}),"自动化：释放按钮时关闭花园水阀"]}),`
`,(0,r.jsxs)(s.p,{children:["使用此自动化，让水只在你按住按钮时从花园水管流出，例如在给浇水壶灌水时。与使用",(0,r.jsx)(s.a,{href:"/home-assistant/triggers/button.held/index.html",children:"按钮长按中（Button held）"}),"触发器打开阀门的自动化配合使用，一旦你释放按钮，水就会停止。为确保在 Home Assistant 未接收到释放信号时（例如按钮电池耗尽）水也会停止，请添加另一个自动化，在阀门打开几分钟后将其关闭。"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"触发器"}),`：Button hold ended
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"目标"}),"：花园开关按钮"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"动作"}),`：关闭阀门
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"目标"}),"：花园水管阀门"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"释放按钮时关闭水阀的 YAML 示例"}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    alias: "Close the garden hose valve when the button is released"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    triggers:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      - trigger: button.hold_ended"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: event.garden_switch_button"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    actions:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      - action: valve.close_valve"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: valve.garden_hose"})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"仍然没有解决",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然没有解决",children:"#"}),"仍然没有解决？"]}),`
`,(0,r.jsxs)(s.p,{children:["要找出触发器没有反应的原因，请进行它应该响应的更改，然后打开该自动化的跟踪信息。如果自动化没有运行，通常不会有跟踪记录，但某些触发器会记录一条 ",(0,r.jsx)(s.strong,{children:"未触发"})," 的跟踪信息。详情请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["如果这些方法都没有帮助，Home Assistant 社区能快速提供帮助：加入 ",(0,r.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,r.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发帖，说明你正在使用的触发器以及期望发生的情况，或者在",(0,r.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"}),"上分享。"]}),`
`,(0,r.jsx)(t.P,{type:"tip",title:"Tip",children:(0,r.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也能解释触发器，或者在你用通俗语言描述需求时，为你推荐合适的触发器。`})}),`
`,(0,r.jsxs)(s.h2,{id:"相关触发器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关触发器",children:"#"}),"相关触发器"]}),`
`,(0,r.jsx)(s.p,{children:"探索相关触发器："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/triggers/button.held/index.html",children:"按钮长按"}),"：当一个或多个按钮被长按时触发，并可在按钮保持按住期间按设定的间隔重复触发。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/triggers/button.pressed/index.html",children:"按钮按下"}),"：当一个或多个按钮被按下时触发。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/triggers/event.received/index.html",children:"事件接收"}),"：当一个或多个事件实体接收到匹配的事件类型时触发。"]}),`
`]}),`
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(l,{...e})}):l(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Ftriggers%2Fbutton.hold_ended.md"]={toc:[{id:"在用户界面中使用此触发器",text:"在用户界面中使用此触发器",depth:2},{id:"界面中的选项",text:"界面中的选项",depth:3},{id:"在-yaml-中使用此触发器",text:"在 YAML 中使用此触发器",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"触发器的目标",text:"触发器的目标",depth:2},{id:"触发器变量",text:"触发器变量",depth:3},{id:"了解更多",text:"了解更多",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化释放遥控器按钮时停止百叶窗",text:"自动化：释放遥控器按钮时停止百叶窗",depth:3},{id:"自动化释放按钮时关闭花园水阀",text:"自动化：释放按钮时关闭花园水阀",depth:3},{id:"仍然没有解决",text:"仍然没有解决？",depth:2},{id:"相关触发器",text:"相关触发器",depth:2}],title:"按钮长按结束",headingTitle:"按钮长按结束",frontmatter:{title:"按钮长按结束",trigger:"button.hold_ended",domain:"button",description:"当一个或多个按钮在长按后被释放时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_triggers:["button.held","button.pressed","event.received"],search:!1},description:"当一个或多个按钮在长按后被释放时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:d})}}]);