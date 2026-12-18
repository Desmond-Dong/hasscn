"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["lh"],{ipK(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l"),t=r.r("A");function l(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"按钮按下",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮按下",children:"#"}),"按钮按下"]}),`
`,(0,n.jsxs)(e.p,{children:["当你希望每次按钮被按下时都运行一个自动化，可以使用此触发器。它适用于由你的设备和集成提供的按钮实体、你自己创建的",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/input_button/index.html",children:"按钮辅助元素"}),"，以及具有按钮设备类别的",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/event/index.html",children:"事件实体"}),"，例如遥控器或墙壁开关上的按钮。当按钮在设备上启动一个任务，而你还希望 Home Assistant 执行后续动作时，或者当你想通过仪表盘上的按钮或物理按钮启动自动化时，这会非常有用。"]}),`
`,(0,n.jsx)(e.p,{children:"如果按钮支持上报，你还可以让触发器对双击、三击或四击做出反应，而不是单击。这对于给一个按钮赋予多种功能很有用，例如单击打开一盏灯，双击关闭房间里的所有灯。"}),`
`,(0,n.jsxs)(e.h2,{id:"在用户界面中使用此触发器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在用户界面中使用此触发器",children:"#"}),"在用户界面中使用此触发器"]}),`
`,(0,n.jsx)(e.p,{children:"如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。"}),`
`,(0,n.jsx)(e.p,{children:"要在自动化中使用此触发器："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["打开一个现有的自动化，或选择 ",(0,n.jsx)(e.strong,{children:"创建自动化"})," > ",(0,n.jsx)(e.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"当"})," 部分，选择 ",(0,n.jsx)(e.strong,{children:"添加触发器"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择你要监控的对象。在 ",(0,n.jsx)(e.strong,{children:"按目标"})," 下（参见",(0,n.jsx)(e.a,{href:"#targets",children:"目标"}),"），选择你要监控的按钮实体、按钮辅助元素或按钮事件实体。你也可以选择一个区域、楼层、设备或标签。"]}),`
`,(0,n.jsxs)(e.li,{children:["在为该目标显示的触发器中，选择 ",(0,n.jsx)(e.strong,{children:"按钮按下"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"按下次数"})," 下，保持 ",(0,n.jsx)(e.strong,{children:"单击"})," 以对单次按下做出反应，或选择 ",(0,n.jsx)(e.strong,{children:"双击"}),"、",(0,n.jsx)(e.strong,{children:"三击"})," 或 ",(0,n.jsx)(e.strong,{children:"四击"}),"，仅在按钮被快速连续按下相应次数时做出反应。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"ui-中的选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ui-中的选项",children:"#"}),"UI 中的选项"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Number of presses"})}),"：按钮被快速连续按下的次数："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"单击"}),"：按钮被按下一次时。这是默认值。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"双击"}),"、",(0,n.jsx)(e.strong,{children:"三击"})," 或 ",(0,n.jsx)(e.strong,{children:"四击"}),"：仅在按钮被快速连续按下相应次数时。只有上报 ",(0,n.jsx)(e.strong,{children:"多次按压"})," 的按钮事件实体支持此功能。其他实体永远不会启动自动化。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"在-yaml-中使用此触发器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此触发器",children:"#"}),"在 YAML 中使用此触发器"]}),`
`,(0,n.jsxs)(e.p,{children:["如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["在 YAML 中，将此触发器特有的设置放在 ",(0,n.jsx)(e.code,{children:"options"})," 下。如果触发器使用了 ",(0,n.jsx)(e.code,{children:"target"}),"，请将其与 ",(0,n.jsx)(e.code,{children:"id"}),"、",(0,n.jsx)(e.code,{children:"alias"}),"、",(0,n.jsx)(e.code,{children:"enabled"})," 和 ",(0,n.jsx)(e.code,{children:"variables"})," 等常规设置一起保留在顶层，紧邻 ",(0,n.jsx)(e.code,{children:"trigger"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/trigger-data/index.html#trigger-properties",children:"模板中的触发器数据"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["在 YAML 中，此触发器写作 ",(0,n.jsx)(e.code,{children:"button.pressed"}),"。一个基本示例如下："]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  trigger: button.pressed"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: button.air_purifier_reset_filter"})})]})})}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["每次按下 ",(0,n.jsx)(e.code,{children:"button.air_purifier_reset_filter"})," 时都会触发。"]}),`
`,(0,n.jsxs)(e.p,{children:["要仅在按钮被快速连续按下两次时触发，请添加 ",(0,n.jsx)(e.code,{children:"press_count"})," 选项："]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  trigger: button.pressed"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: event.living_room_remote_button"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  options:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    press_count: 2"})})]})})}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"press_count"})}),"（",(0,n.jsx)(e.code,{children:"integer"}),"，可选，默认 ",(0,n.jsx)(e.code,{children:"1"}),"）：按钮被快速连续按下的次数。必须为 ",(0,n.jsx)(e.code,{children:"1"})," 或更大。单次按下使用 ",(0,n.jsx)(e.code,{children:"1"}),"。当数字大于 ",(0,n.jsx)(e.code,{children:"1"})," 时，触发器仅对上报 ",(0,n.jsx)(e.strong,{children:"多次按压"})," 的按钮事件实体做出反应，且仅当它们上报的按压次数匹配时。其他实体永远不会启动自动化。与 UI 中最多支持 ",(0,n.jsx)(e.strong,{children:"四击"})," 不同，你可以使用按钮上报的任何更大的次数。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{id:"targets"}),`
`,(0,n.jsx)(e.a,{id:"targets-of-the-trigger"})]}),`
`,(0,n.jsxs)(e.h2,{id:"触发器的目标",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器的目标",children:"#"}),"触发器的目标"]}),`
`,(0,n.jsx)(e.p,{children:"此触发器需要一个目标。目标是 Home Assistant 将要监视的对象。您可以选择单个 实体、一个设备、一个区域、一个楼层或一个标签作为目标，Home Assistant 将监视该目标背后所有匹配的 button, button helper, or button event entity。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"实体"}),"：一个特定的 button, button helper, or button event entity，例如 ",(0,n.jsx)(e.code,{children:"{{ target_example }}"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"设备"}),"：属于某个设备的所有 button, button helper, or button event entity。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"区域"}),"：某个房间或区域中的所有 button, button helper, or button event entity。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"楼层"}),"：某个楼层上的所有 button, button helper, or button event entity。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"标签"}),"：共享某个标签的所有 button, button helper, or button event entity。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"您还可以在一个触发器中选择不同的目标类型。例如，您可以在同一个触发器中添加一个特定实体和一个区域作为目标，以便同时监视两者。"}),`
`,(0,n.jsxs)(e.p,{children:["要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/targets/index.html",children:"自动化目标"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["要排除其中一些实体，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/targets/index.html#excluding-targets",children:"排除目标"}),"。例如，您可以排除某个区域中的一个 button, button helper, or button event entity。"]}),`
`,(0,n.jsxs)(e.h3,{id:"触发器变量",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器变量",children:"#"}),"触发器变量"]}),`
`,(0,n.jsxs)(e.p,{children:["当触发器响应时，",(0,n.jsx)(e.code,{children:"trigger"})," 变量会标识使其响应的实体。当目标包含多个实体（例如设备、区域、楼层或标签）时，这非常有用。"]}),`
`,(0,n.jsx)(e.p,{children:"以下触发器专用变量可用："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"trigger.entity_id"}),"：使触发器响应的实体的实体 ID。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"trigger.from_state"}),"：该实体的上一个状态对象。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"trigger.to_state"}),"：该实体的新状态对象。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"trigger.for"}),"：表示触发条件被满足时长的 Timedelta 对象（如适用）。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["例如，在动作中使用 ",(0,n.jsx)(e.code,{children:"{{ trigger.to_state.name }}"}),"，以便在通知中包含使触发器响应的实体的名称。"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"trigger"})," 变量描述的是使触发器响应的那个实体。它并不包含目标中的所有实体。"]}),`
`,(0,n.jsxs)(e.h2,{id:"值得了解",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#值得了解",children:"#"}),"值得了解"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["此触发器适用于由你的设备和集成提供的按钮实体（域 ",(0,n.jsx)(e.code,{children:"button"}),"）、你自己创建的",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/input_button/index.html",children:"按钮辅助元素"}),"（域 ",(0,n.jsx)(e.code,{children:"input_button"}),"），以及具有按钮设备类别的事件实体（域 ",(0,n.jsx)(e.code,{children:"event"}),"）。"]}),`
`,(0,n.jsx)(e.li,{children:"对于按钮实体和按钮辅助元素，当 Home Assistant 检测到来自该实体的按钮按下时，此触发器会触发。"}),`
`,(0,n.jsxs)(e.li,{children:["当 ",(0,n.jsx)(e.strong,{children:"按下次数"})," 设置为 ",(0,n.jsx)(e.strong,{children:"单击"})," 时，此触发器仅对按钮事件实体的一种",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/event/index.html#event-types",children:"事件类型"}),`做出反应，因此按钮的一次按下只会启动自动化一次。它使用该实体支持的以下事件类型中的第一种：
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"单击"}),"（",(0,n.jsx)(e.code,{children:"single_press"}),"）"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"按压结束"}),"（",(0,n.jsx)(e.code,{children:"press_end"}),"），当按钮被释放时"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"按压开始"}),"（",(0,n.jsx)(e.code,{children:"press_start"}),"），当按钮被按下时"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["当 ",(0,n.jsx)(e.strong,{children:"按下次数"})," 设置为 ",(0,n.jsx)(e.strong,{children:"双击"})," 或更多时，此触发器仅对 ",(0,n.jsx)(e.strong,{children:"多次按压"}),"（",(0,n.jsx)(e.code,{children:"multi_press"}),"）事件类型做出反应，且仅当按钮上报的按压次数匹配时。要查看按钮支持哪些事件类型，请为其添加一个",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/event.received/index.html",children:"事件接收"}),"触发器，然后打开 ",(0,n.jsx)(e.strong,{children:"事件类型"})," 列表。"]}),`
`,(0,n.jsxs)(e.li,{children:["同时上报 ",(0,n.jsx)(e.strong,{children:"单击"})," 和 ",(0,n.jsx)(e.strong,{children:"多次按压"})," 的按钮会在一次按下后短暂等待，以查看是否有更多按压跟随，如果没有，才上报 ",(0,n.jsx)(e.strong,{children:"单击"}),"。因此，设置为 ",(0,n.jsx)(e.strong,{children:"单击"})," 的自动化会在短暂延迟后启动，而该按钮的双击永远不会启动它。"]}),`
`,(0,n.jsxs)(e.li,{children:["有些按钮会分别上报每次按压，且不上报 ",(0,n.jsx)(e.strong,{children:"多次按压"}),"。对于这些按钮，双击会启动设置为 ",(0,n.jsx)(e.strong,{children:"单击"})," 的自动化两次，而设置为 ",(0,n.jsx)(e.strong,{children:"双击"})," 的自动化永远不会启动。如果按钮将其双击上报为另一种事件类型，请使用",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/event.received/index.html",children:"事件接收"}),"触发器对其做出反应。"]}),`
`,(0,n.jsxs)(e.li,{children:["按钮实体和按钮辅助元素仅支持 ",(0,n.jsx)(e.strong,{children:"单击"}),"。对于任何其他按压次数，它们永远不会启动自动化。"]}),`
`,(0,n.jsxs)(e.li,{children:["其他事件类型，例如 ",(0,n.jsx)(e.strong,{children:"长按开始"})," 或 ",(0,n.jsx)(e.strong,{children:"长按结束"}),"，不会启动自动化。要对按钮被按住做出反应，请使用",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/button.held/index.html",children:"按钮按住"}),"触发器。要对按住后的释放做出反应，请使用",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/button.hold_ended/index.html",children:"按钮按住结束"}),"触发器。要对其他事件类型做出反应，请改用",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/event.received/index.html",children:"事件接收"}),"触发器。"]}),`
`,(0,n.jsxs)(e.li,{children:["当 ",(0,n.jsx)(e.strong,{children:"按下次数"})," 设置为 ",(0,n.jsx)(e.strong,{children:"单击"})," 时，如果按钮支持 ",(0,n.jsx)(e.strong,{children:"按压开始"})," 但既不支持 ",(0,n.jsx)(e.strong,{children:"单击"})," 也不支持 ",(0,n.jsx)(e.strong,{children:"按压结束"}),"，那么当你开始按住按钮时，此触发器也会触发。如果你还为同一个按钮使用",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/button.held/index.html",children:"按钮按住"}),"触发器，那么当你按住它时，两个触发器都会触发。"]}),`
`,(0,n.jsx)(e.li,{children:"具有其他设备类别的事件实体会被跳过，即使你直接选择它们。"}),`
`,(0,n.jsxs)(e.li,{children:["不支持所选按压次数的实体永远不会启动自动化。这包括当 ",(0,n.jsx)(e.strong,{children:"按下次数"})," 设置为 ",(0,n.jsx)(e.strong,{children:"单击"})," 时，不支持 ",(0,n.jsx)(e.strong,{children:"单击"}),"、",(0,n.jsx)(e.strong,{children:"按压结束"})," 或 ",(0,n.jsx)(e.strong,{children:"按压开始"})," 中任何一种的按钮事件实体。它收到的每次按压或事件都会记录一条 ",(0,n.jsx)(e.strong,{children:"未触发"})," 的跟踪记录。详情请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html#how-many-traces-are-kept",children:"测试自动化"}),"。如果按钮支持 ",(0,n.jsx)(e.strong,{children:"多次按压"})," 但上报了不同的按压次数，自动化不会启动，也不会记录跟踪记录。"]}),`
`,(0,n.jsxs)(e.li,{children:["变为 ",(0,n.jsx)(e.code,{children:"unavailable"})," 或 ",(0,n.jsx)(e.code,{children:"unknown"})," 的状态变化不计为按钮按下。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果你只需要从自动化中按下按钮，请改用相关的",(0,n.jsx)(e.a,{href:"/home-assistant/actions/button.press/index.html",children:(0,n.jsx)(e.strong,{children:"按下按钮"})}),"动作。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"自己动手试试",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,n.jsxs)(e.p,{children:["准备好测试了吗？前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html#viewing-the-traces-of-an-automation",children:"打开其跟踪"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"更多示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,n.jsx)(e.p,{children:"此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。"}),`
`,(0,n.jsx)(t.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(e.kbd,{children:"Cmd"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(e.h3,{id:"自动化当滤芯重置按钮被按下时发送通知",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化当滤芯重置按钮被按下时发送通知",children:"#"}),"自动化：当滤芯重置按钮被按下时发送通知"]}),`
`,(0,n.jsx)(e.p,{children:"使用此自动化来记录维护按钮被按下的时间。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),`：按钮按下
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：空气净化器滤芯重置按钮"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：我的设备（",(0,n.jsx)(e.code,{children:"notify.my_device"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"滤芯复位按钮通知的 YAML 示例"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  - alias: "Notify when the filter reset button is pressed"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - trigger: button.pressed"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: button.air_purifier_reset_filter"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - action: notify.send_message"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: notify.my_device"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'          message: "The air purifier filter reset button was pressed."'})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"自动化当识别按钮被按下时打开一盏灯",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化当识别按钮被按下时打开一盏灯",children:"#"}),"自动化：当识别按钮被按下时打开一盏灯"]}),`
`,(0,n.jsx)(e.p,{children:"当某个按钮帮助你定位设备，而你希望附近的一盏灯同时打开时，可以使用此自动化。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),`：按钮按下
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：前门摄像头识别按钮"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),"：打开灯"]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"通过识别按钮开灯的 YAML 示例"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  - alias: "Turn on the porch light when the camera identify button is pressed"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - trigger: button.pressed"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: button.front_door_camera_identify"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - action: light.turn_on"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: light.porch"})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"仍然没有解决",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然没有解决",children:"#"}),"仍然没有解决？"]}),`
`,(0,n.jsxs)(e.p,{children:["要找出触发器没有反应的原因，请进行它应该响应的更改，然后打开该自动化的跟踪信息。如果自动化没有运行，通常不会有跟踪记录，但某些触发器会记录一条 ",(0,n.jsx)(e.strong,{children:"未触发"})," 的跟踪信息。详情请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["如果这些方法都没有帮助，Home Assistant 社区能快速提供帮助：加入 ",(0,n.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,n.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发帖，说明你正在使用的触发器以及期望发生的情况，或者在",(0,n.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"}),"上分享。"]}),`
`,(0,n.jsx)(t.P,{type:"tip",title:"Tip",children:(0,n.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也能解释触发器，或者在你用通俗语言描述需求时，为你推荐合适的触发器。`})}),`
`,(0,n.jsxs)(e.h2,{id:"相关触发器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关触发器",children:"#"}),"相关触发器"]}),`
`,(0,n.jsx)(e.p,{children:"探索相关触发器："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/triggers/button.held/index.html",children:"按钮长按"}),"：当一个或多个按钮被长按时触发，并可在按钮保持按住期间按设定的间隔重复触发。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/triggers/button.hold_ended/index.html",children:"按钮长按结束"}),"：当一个或多个按钮在长按后被释放时触发。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/triggers/event.received/index.html",children:"事件接收"}),"：当一个或多个事件实体接收到匹配的事件类型时触发。"]}),`
`]}),`
`]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(l,{...s})}):l(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Ftriggers%2Fbutton.pressed.md"]={toc:[{id:"在用户界面中使用此触发器",text:"在用户界面中使用此触发器",depth:2},{id:"ui-中的选项",text:"UI 中的选项",depth:3},{id:"在-yaml-中使用此触发器",text:"在 YAML 中使用此触发器",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"触发器的目标",text:"触发器的目标",depth:2},{id:"触发器变量",text:"触发器变量",depth:3},{id:"值得了解",text:"值得了解",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化当滤芯重置按钮被按下时发送通知",text:"自动化：当滤芯重置按钮被按下时发送通知",depth:3},{id:"自动化当识别按钮被按下时打开一盏灯",text:"自动化：当识别按钮被按下时打开一盏灯",depth:3},{id:"仍然没有解决",text:"仍然没有解决？",depth:2},{id:"相关触发器",text:"相关触发器",depth:2}],title:"按钮按下",headingTitle:"按钮按下",frontmatter:{title:"按钮按下",trigger:"button.pressed",domain:"button",description:"当一个或多个按钮被按下时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_triggers:["button.held","button.hold_ended","event.received"],search:!1},description:"当一个或多个按钮被按下时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:d})}}]);