"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["sre"],{hL4(s,e,n){n.N(e);var r=n.r("X1"),i=n.r("l"),t=n.r("A");function l(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"按钮长按",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮长按",children:"#"}),"按钮长按"]}),`
`,(0,r.jsxs)(e.p,{children:["当你想让自动化在按钮被按住时运行，可以使用此触发器。它适用于具有按钮设备类别的",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/event/index.html",children:"事件实体（event entity）"}),"，例如遥控器或墙壁开关上的按钮。这可用于为按钮赋予第二种功能，例如长按时关闭房间里的所有灯。"]}),`
`,(0,r.jsx)(e.p,{children:"你还可以让触发器在按钮保持按住期间按设定的间隔再次触发。这可用于在按住按钮时持续改变某个东西，例如调暗灯光或调高音量。"}),`
`,(0,r.jsxs)(e.h2,{id:"在用户界面中使用此触发器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在用户界面中使用此触发器",children:"#"}),"在用户界面中使用此触发器"]}),`
`,(0,r.jsx)(e.p,{children:"如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。"}),`
`,(0,r.jsx)(e.p,{children:"要在自动化中使用此触发器："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["打开现有的自动化，或选择 ",(0,r.jsx)(e.strong,{children:"Create automation"})," > ",(0,r.jsx)(e.strong,{children:"Create new automation"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"When"})," 部分，选择 ",(0,r.jsx)(e.strong,{children:"Add trigger"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择要监控的对象。在 ",(0,r.jsx)(e.strong,{children:"By target"})," 下（参见",(0,r.jsx)(e.a,{href:"#targets",children:"目标（Targets）"}),"），选择要监控的按钮事件实体。你也可以选择区域、楼层、设备或标签。"]}),`
`,(0,r.jsxs)(e.li,{children:["从该目标显示的触发器中，选择 ",(0,r.jsx)(e.strong,{children:"Button held"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["可选：要让触发器在按钮保持按住期间再次触发，请选择 ",(0,r.jsx)(e.strong,{children:"Interval"}),"，并输入重复频率。如果不选择 ",(0,r.jsx)(e.strong,{children:"Interval"}),"，触发器在每次长按时只触发一次。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"界面中的选项",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#界面中的选项",children:"#"}),"界面中的选项"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Interval"})}),"（可选）：在按钮保持按住期间再次触发的频率。必须大于 0 且小于 30 秒。只有同时报告 ",(0,r.jsx)(e.strong,{children:"Long press start"})," 和 ",(0,r.jsx)(e.strong,{children:"Long press end"})," 的按钮才会重复。其他按钮在每次长按时只触发一次。重复在 30 秒后停止，即使按钮仍被按住。如果不选择此项，触发器在每次长按时只触发一次。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"在-yaml-中使用此触发器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此触发器",children:"#"}),"在 YAML 中使用此触发器"]}),`
`,(0,r.jsxs)(e.p,{children:["如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 ",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["在 YAML 中，将此触发器特有的设置放在 ",(0,r.jsx)(e.code,{children:"options"})," 下。如果触发器使用了 ",(0,r.jsx)(e.code,{children:"target"}),"，请将其与 ",(0,r.jsx)(e.code,{children:"id"}),"、",(0,r.jsx)(e.code,{children:"alias"}),"、",(0,r.jsx)(e.code,{children:"enabled"})," 和 ",(0,r.jsx)(e.code,{children:"variables"})," 等常规设置一起保留在顶层，紧邻 ",(0,r.jsx)(e.code,{children:"trigger"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 ",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/trigger-data/index.html#trigger-properties",children:"模板中的触发器数据"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["在 YAML 中，此触发器写作 ",(0,r.jsx)(e.code,{children:"button.held"}),"。一个基本示例如下："]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  trigger: button.held"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: event.bedroom_switch_button"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["每当 ",(0,r.jsx)(e.code,{children:"event.bedroom_switch_button"})," 的按钮被长按时，此触发器触发一次。"]}),`
`,(0,r.jsx)(e.p,{children:"要在按钮保持按住期间每半秒触发一次："}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  trigger: button.held"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: event.living_room_remote_brightness_up"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  options:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    interval:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      milliseconds: 500"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"interval"})}),"（",(0,r.jsx)(e.code,{children:"[string, integer, map]"}),"，可选）：在按钮保持按住期间再次触发的频率。省略此项则每次长按只触发一次。必须大于 0 且小于 30 秒。只有同时报告 ",(0,r.jsx)(e.strong,{children:"Long press start"})," 和 ",(0,r.jsx)(e.strong,{children:"Long press end"})," 的按钮才会重复。其他按钮在每次长按时只触发一次。重复在 30 秒后停止，即使按钮仍被按住。接受 ",(0,r.jsx)(e.code,{children:"HH:MM:SS"})," 格式的时长字符串，例如 ",(0,r.jsx)(e.code,{children:'"00:00:01.5"'}),"，或时间段映射，例如 ",(0,r.jsx)(e.code,{children:"milliseconds: 500"}),"。有关所有可接受格式的列表，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/durations/index.html",children:"自动化和脚本中的时长"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{id:"targets"}),`
`,(0,r.jsx)(e.a,{id:"targets-of-the-trigger"})]}),`
`,(0,r.jsxs)(e.h2,{id:"触发器的目标",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器的目标",children:"#"}),"触发器的目标"]}),`
`,(0,r.jsx)(e.p,{children:"此触发器需要一个目标。目标是 Home Assistant 将要监视的对象。您可以选择单个 实体、一个设备、一个区域、一个楼层或一个标签作为目标，Home Assistant 将监视该目标背后所有匹配的 button event entity。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"实体"}),"：一个特定的 button event entity，例如 ",(0,r.jsx)(e.code,{children:"{{ target_example }}"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"设备"}),"：属于某个设备的所有 button event entity。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"区域"}),"：某个房间或区域中的所有 button event entity。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"楼层"}),"：某个楼层上的所有 button event entity。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"标签"}),"：共享某个标签的所有 button event entity。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"您还可以在一个触发器中选择不同的目标类型。例如，您可以在同一个触发器中添加一个特定实体和一个区域作为目标，以便同时监视两者。"}),`
`,(0,r.jsxs)(e.p,{children:["要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/targets/index.html",children:"自动化目标"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["要排除其中一些实体，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/targets/index.html#excluding-targets",children:"排除目标"}),"。例如，您可以排除某个区域中的一个 button event entity。"]}),`
`,(0,r.jsxs)(e.h3,{id:"触发器变量",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器变量",children:"#"}),"触发器变量"]}),`
`,(0,r.jsxs)(e.p,{children:["当触发器响应时，",(0,r.jsx)(e.code,{children:"trigger"})," 变量包含以下数据："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"trigger.entity_id"}),"：被长按的按钮事件实体的实体 ID。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"trigger.from_state"}),"：报告长按之前实体的状态对象。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"trigger.to_state"}),"：报告长按时实体的状态对象。在按钮保持按住期间的重复触发使用相同的 ",(0,r.jsx)(e.code,{children:"from_state"})," 和 ",(0,r.jsx)(e.code,{children:"to_state"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"trigger.repeat_count"}),"：报告长按的那次运行为 ",(0,r.jsx)(e.code,{children:"0"}),"，之后按钮保持按住期间的每次重复依次为 ",(0,r.jsx)(e.code,{children:"1"}),"、",(0,r.jsx)(e.code,{children:"2"})," 等。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"trigger.description"}),"：第一次运行为 ",(0,r.jsx)(e.code,{children:"state of"})," 加上实体 ID，例如 ",(0,r.jsx)(e.code,{children:"state of event.living_room_remote_brightness_up"}),"。每次重复则为 ",(0,r.jsx)(e.code,{children:"hold of"})," 加上实体 ID。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["此触发器不包含 ",(0,r.jsx)(e.code,{children:"trigger.for"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["例如，在条件中使用 ",(0,r.jsx)(e.code,{children:"{{ trigger.repeat_count }}"}),"，以便仅在按钮被长按一段时间后才运行动作。"]}),`
`,(0,r.jsxs)(e.p,{children:["有关所有触发器都包含的数据，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/trigger-data/index.html#properties-of-all-triggers",children:"模板中的触发器数据"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"了解更多",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#了解更多",children:"#"}),"了解更多"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["此触发器适用于具有按钮设备类别（domain ",(0,r.jsx)(e.code,{children:"event"}),"）的",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/event/index.html",children:"事件实体"}),"。具有其他设备类别的事件实体会被跳过，即使你直接选择了它们。按钮实体和",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/input_button/index.html",children:"按钮辅助元素"}),"无法报告长按，因此它们不适用于此触发器。"]}),`
`,(0,r.jsxs)(e.li,{children:["此触发器只响应单个",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/event/index.html#event-types",children:"事件类型"}),`，因此以多个事件类型报告的长按不会触发两次。它使用实体支持的以下事件类型中的第一个：
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Long press start"}),"（",(0,r.jsx)(e.code,{children:"long_press_start"}),"），当按钮已被按下一段时间时"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Long press end"}),"（",(0,r.jsx)(e.code,{children:"long_press_end"}),"），当按钮在长按后被释放时，适用于仅在释放时报告长按的按钮"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["你仍然可以选择一个不支持上述任何事件类型的按钮事件实体，但它永远不会启动自动化。它接收的每个事件都会记录一条 ",(0,r.jsx)(e.strong,{children:"Did not trigger"})," 跟踪。详情请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html#how-many-traces-are-kept",children:"测试自动化"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["触发器只对同时支持 ",(0,r.jsx)(e.strong,{children:"Long press start"})," 和 ",(0,r.jsx)(e.strong,{children:"Long press end"})," 的按钮事件实体按间隔再次触发，因为 Home Assistant 需要两者才能知道长按何时结束。对于其他按钮事件实体，触发器在每次长按时只触发一次，即使你设置了间隔。要查看按钮支持哪些事件类型，请为其添加一个 ",(0,r.jsx)(e.a,{href:"/home-assistant/triggers/event.received/index.html",children:"Event received"})," 触发器，并打开 ",(0,r.jsx)(e.strong,{children:"Event type"})," 列表。"]}),`
`,(0,r.jsxs)(e.li,{children:[`第一次重复发生在触发器首次触发后的一个间隔。以下情况会停止重复：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"按钮被释放，或实体接收到任何其他事件。"}),`
`,(0,r.jsx)(e.li,{children:"实体变为不可用或被移除。"}),`
`,(0,r.jsx)(e.li,{children:"实体不再属于该目标，例如，因为你把它的设备移到了另一个区域。"}),`
`,(0,r.jsx)(e.li,{children:"自触发器首次触发以来已过去 30 秒。如果 Home Assistant 错过了按钮的释放，此限制会停止重复。"}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.li,{children:"如果你选择了多个按钮，每个被长按的按钮会按各自的间隔重复。"}),`
`,(0,r.jsxs)(e.li,{children:["每次重复都会启动一次新的自动化运行。如果上一次运行仍在进行，",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/modes/index.html",children:"自动化模式"}),"决定如何处理。在默认的 ",(0,r.jsx)(e.strong,{children:"Single"})," 模式下，重复会被跳过并记录一条警告。每次重复也会记录自己的跟踪，因此长时间按住可能会替换较早运行的跟踪。详情请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html#why-the-trace-you-want-is-missing",children:"为什么你想要的跟踪缺失"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["变为 ",(0,r.jsx)(e.strong,{children:"Unavailable"})," 或 ",(0,r.jsx)(e.strong,{children:"Unknown"})," 不算作长按。Home Assistant 启动后的第一次长按也会被计入，即使实体之前显示为 ",(0,r.jsx)(e.strong,{children:"Unknown"}),"。如果实体从 ",(0,r.jsx)(e.strong,{children:"Unavailable"})," 恢复，该恢复不算作长按。"]}),`
`,(0,r.jsxs)(e.li,{children:["要响应长按后按钮的释放，请使用 ",(0,r.jsx)(e.a,{href:"/home-assistant/triggers/button.hold_ended/index.html",children:"Button hold ended"})," 触发器。"]}),`
`,(0,r.jsxs)(e.li,{children:["要响应同一按钮的按压，请使用 ",(0,r.jsx)(e.a,{href:"/home-assistant/triggers/button.pressed/index.html",children:"Button pressed"})," 触发器。如果按钮报告 ",(0,r.jsx)(e.strong,{children:"Press start"})," 但既不报告 ",(0,r.jsx)(e.strong,{children:"Single press"})," 也不报告 ",(0,r.jsx)(e.strong,{children:"Press end"}),"，那么长按按钮时 ",(0,r.jsx)(e.strong,{children:"Button pressed"})," 也会触发。要响应双击或三击，请使用 ",(0,r.jsx)(e.strong,{children:"Button pressed"})," 的 ",(0,r.jsx)(e.strong,{children:"Number of presses"})," 选项。要响应其他事件类型，请改用 ",(0,r.jsx)(e.a,{href:"/home-assistant/triggers/event.received/index.html",children:"Event received"})," 触发器。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"自己动手试试",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,r.jsxs)(e.p,{children:["准备好测试了吗？前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html#viewing-the-traces-of-an-automation",children:"打开其跟踪"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"更多示例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,r.jsx)(e.p,{children:"此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。"}),`
`,(0,r.jsx)(t.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,r.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,r.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,r.jsx)(e.kbd,{children:"Cmd"}),"+",(0,r.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,r.jsxs)(e.h3,{id:"自动化长按遥控器按钮时调亮灯光",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化长按遥控器按钮时调亮灯光",children:"#"}),"自动化：长按遥控器按钮时调亮灯光"]}),`
`,(0,r.jsxs)(e.p,{children:["使用此自动化，在你按住遥控器上的按钮期间持续调亮灯光。这需要一个同时报告 ",(0,r.jsx)(e.strong,{children:"Long press start"})," 和 ",(0,r.jsx)(e.strong,{children:"Long press end"})," 的按钮。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Trigger"}),`：Button held
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Target"}),"：客厅遥控器亮度上调按钮"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Interval"}),"：500 毫秒"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Action"}),`：打开灯
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Target"}),"：客厅灯"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Brightness step"}),"：10%"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"按住按钮时调亮灯光的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    alias: "Brighten the living room light while the remote button is held"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - trigger: button.held"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: event.living_room_remote_brightness_up"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        options:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          interval:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            milliseconds: 500"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - action: light.turn_on"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: light.living_room"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          brightness_step_pct: 10"})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"自动化长按按钮后关闭所有灯",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化长按按钮后关闭所有灯",children:"#"}),"自动化：长按按钮后关闭所有灯"]}),`
`,(0,r.jsxs)(e.p,{children:["使用此自动化，在你长按墙壁开关按钮几秒钟后关闭一个楼层上的所有灯，这样短按就不会意外关灯。触发器在长按开始后每秒触发一次，条件只放行第三次重复。这需要一个同时报告 ",(0,r.jsx)(e.strong,{children:"Long press start"})," 和 ",(0,r.jsx)(e.strong,{children:"Long press end"})," 的按钮。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Trigger"}),`：Button held
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Target"}),"：走廊开关按钮"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Interval"}),"：1 秒"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Condition"}),`：Template
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Value template"}),"：",(0,r.jsx)(e.code,{children:"{{ trigger.repeat_count == 3 }}"})]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Action"}),`：关闭灯
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Target"}),"：一楼"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"长按后关闭所有灯光的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    alias: "Turn off all ground floor lights after holding the hallway button"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - trigger: button.held"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: event.hallway_switch_button"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        options:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          interval:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            seconds: 1"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    conditions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      - "{{ trigger.repeat_count == 3 }}"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - action: light.turn_off"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          floor_id: ground_floor"})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"仍然没有解决",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然没有解决",children:"#"}),"仍然没有解决？"]}),`
`,(0,r.jsxs)(e.p,{children:["要找出触发器没有反应的原因，请进行它应该响应的更改，然后打开该自动化的跟踪信息。如果自动化没有运行，通常不会有跟踪记录，但某些触发器会记录一条 ",(0,r.jsx)(e.strong,{children:"未触发"})," 的跟踪信息。详情请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["如果这些方法都没有帮助，Home Assistant 社区能快速提供帮助：加入 ",(0,r.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,r.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发帖，说明你正在使用的触发器以及期望发生的情况，或者在",(0,r.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"}),"上分享。"]}),`
`,(0,r.jsx)(t.P,{type:"tip",title:"Tip",children:(0,r.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也能解释触发器，或者在你用通俗语言描述需求时，为你推荐合适的触发器。`})}),`
`,(0,r.jsxs)(e.h2,{id:"相关触发器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关触发器",children:"#"}),"相关触发器"]}),`
`,(0,r.jsx)(e.p,{children:"探索相关触发器："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/triggers/button.hold_ended/index.html",children:"按钮长按结束"}),"：当一个或多个按钮在长按后被释放时触发。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/triggers/button.pressed/index.html",children:"按钮按下"}),"：当一个或多个按钮被按下时触发。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/triggers/event.received/index.html",children:"事件接收"}),"：当一个或多个事件实体接收到匹配的事件类型时触发。"]}),`
`]}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(l,{...s})}):l(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Ftriggers%2Fbutton.held.md"]={toc:[{id:"在用户界面中使用此触发器",text:"在用户界面中使用此触发器",depth:2},{id:"界面中的选项",text:"界面中的选项",depth:3},{id:"在-yaml-中使用此触发器",text:"在 YAML 中使用此触发器",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"触发器的目标",text:"触发器的目标",depth:2},{id:"触发器变量",text:"触发器变量",depth:3},{id:"了解更多",text:"了解更多",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化长按遥控器按钮时调亮灯光",text:"自动化：长按遥控器按钮时调亮灯光",depth:3},{id:"自动化长按按钮后关闭所有灯",text:"自动化：长按按钮后关闭所有灯",depth:3},{id:"仍然没有解决",text:"仍然没有解决？",depth:2},{id:"相关触发器",text:"相关触发器",depth:2}],title:"按钮长按",headingTitle:"按钮长按",frontmatter:{title:"按钮长按",trigger:"button.held",domain:"button",description:"当一个或多个按钮被长按时触发，并可在按钮保持按住期间按设定的间隔重复触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_triggers:["button.hold_ended","button.pressed","event.received"],search:!1},description:"当一个或多个按钮被长按时触发，并可在按钮保持按住期间按设定的间隔重复触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:a})}}]);