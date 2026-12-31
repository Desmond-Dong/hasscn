"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ni"],{PIl(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"热水器目标温度已更改",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#热水器目标温度已更改",children:"#"}),"热水器目标温度已更改"]}),`
`,(0,n.jsxs)(s.p,{children:["当热水器（water heater）实体 的目标温度设置发生更改时，",(0,n.jsx)(s.strong,{children:"热水器目标温度已更改"}),"触发器会被触发。目标温度是您希望热水器维持的设定点，而不是当前测量的水温。当您想对任何有意义的设定点更改做出反应时，可以使用此触发器，例如在有人将目标温度调高到超出平常水平时发送警报。"]}),`
`,(0,n.jsx)(s.p,{children:"使用阈值类型来决定哪些更改是重要的。您可以在任何更改时触发，也可以仅在新设定点高于或低于某个值时触发，或者仅在新设定点落在某个范围之内或之外时触发。"}),`
`,(0,n.jsxs)(s.h2,{id:"在用户界面中使用此触发器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在用户界面中使用此触发器",children:"#"}),"在用户界面中使用此触发器"]}),`
`,(0,n.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。"}),`
`,(0,n.jsxs)(s.p,{children:["要在自动化中使用",(0,n.jsx)(s.strong,{children:"热水器目标温度已更改"}),"："]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["打开现有的自动化，或选择",(0,n.jsx)(s.strong,{children:"创建自动化"})," > ",(0,n.jsx)(s.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在",(0,n.jsx)(s.strong,{children:"当"}),"部分，选择",(0,n.jsx)(s.strong,{children:"添加触发器"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择您要监控的对象。在",(0,n.jsx)(s.strong,{children:"按目标"}),"下（参见",(0,n.jsx)(s.a,{href:"#targets",children:"目标"}),"），选择您的热水器所在的区域，或选择设备、特定实体、楼层或标签。"]}),`
`,(0,n.jsxs)(s.li,{children:["从该目标显示的触发器中，选择",(0,n.jsx)(s.strong,{children:"热水器目标温度已更改"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在",(0,n.jsx)(s.strong,{children:"阈值类型"}),`下，选择应触发触发器的设定点更改类型：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["选择",(0,n.jsx)(s.strong,{children:"任何更改"}),"以在任何设定点更改时触发。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择",(0,n.jsx)(s.strong,{children:"高于"}),"或",(0,n.jsx)(s.strong,{children:"低于"}),"以仅在新设定点高于或低于某个值时触发。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择",(0,n.jsx)(s.strong,{children:"在范围内"}),"或",(0,n.jsx)(s.strong,{children:"在范围外"}),"以仅在新设定点落在某个范围之内或之外时触发。"]}),`
`,(0,n.jsxs)(s.li,{children:["您可以使用固定数字，或选择温度传感器、温度数字实体或",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/input_number/index.html",children:"数字辅助元素"}),"作为阈值。"]}),`
`,(0,n.jsx)(s.li,{children:"如果您需要辅助元素，请先单独创建该 辅助元素，然后再在此处使用。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["在",(0,n.jsx)(s.strong,{children:"单位"}),"下，选择输入数字时用于比较的温度单位。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择",(0,n.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"用户界面中的选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用户界面中的选项",children:"#"}),"用户界面中的选项"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Threshold type"})}),"：控制哪些设定点更改会触发触发器："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"任何更改"}),"：在任何设定点更改时触发。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"高于"}),"或",(0,n.jsx)(s.strong,{children:"低于"}),"（不含边界）：仅在新设定点严格高于或低于阈值时触发。设定点等于阈值时不触发触发器。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"在范围内"}),"（含边界）：在新设定点介于两个边界之间时触发。设定点等于任一边界时触发触发器。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"在范围外"}),"（不含边界）：在新设定点低于下边界或高于上边界时触发。设定点等于任一边界时不触发触发器。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["您可以使用固定数字，或选择温度传感器、温度数字实体或",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/input_number/index.html",children:"数字辅助元素"}),"作为阈值。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Unit"})}),"：用于阈值比较的温度单位。接受 ",(0,n.jsx)(s.code,{children:"°C"})," 或 ",(0,n.jsx)(s.code,{children:"°F"}),"。使用数字阈值时必填（使用实体引用时不需要）。默认为 ",(0,n.jsx)(s.code,{children:"°C"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"在-yaml-中使用此触发器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此触发器",children:"#"}),"在 YAML 中使用此触发器"]}),`
`,(0,n.jsxs)(s.p,{children:["如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["在 YAML 中，将此触发器特有的设置放在 ",(0,n.jsx)(s.code,{children:"options"})," 下。如果触发器使用了 ",(0,n.jsx)(s.code,{children:"target"}),"，请将其与 ",(0,n.jsx)(s.code,{children:"id"}),"、",(0,n.jsx)(s.code,{children:"alias"}),"、",(0,n.jsx)(s.code,{children:"enabled"})," 和 ",(0,n.jsx)(s.code,{children:"variables"})," 等常规设置一起保留在顶层，紧邻 ",(0,n.jsx)(s.code,{children:"trigger"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/trigger-data/index.html#trigger-properties",children:"模板中的触发器数据"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["在 YAML 中，",(0,n.jsx)(s.strong,{children:"热水器目标温度已更改"}),"被称为 ",(0,n.jsx)(s.code,{children:"water_heater.target_temperature_changed"}),"。一个基本示例如下："]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  trigger: water_heater.target_temperature_changed"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: water_heater.utility_room"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  options:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    threshold:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      type: above"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      value:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        number: 55"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        unit_of_measurement: "°C"'})})]})})}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["当 ",(0,n.jsx)(s.code,{children:"water_heater.utility_room"})," 的目标温度更改为高于 55°C 的值时，此触发器会被触发。"]}),`
`,(0,n.jsx)(s.p,{children:"要在设定点落在首选范围之外时触发："}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  trigger: water_heater.target_temperature_changed"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: water_heater.utility_room"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  options:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    threshold:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      type: outside"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      value_min:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity: input_number.water_heater_min_target"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      value_max:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity: input_number.water_heater_max_target"})})]})})}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"threshold"})}),"（",(0,n.jsx)(s.code,{children:"map"}),"，必需）：定义哪些设定点更改会触发触发器的映射："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"type: any"}),"：在任何目标温度更改时触发。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"type: above"}),"（不含边界）：在新设定点严格高于 ",(0,n.jsx)(s.code,{children:"value"})," 时触发。设定点等于 ",(0,n.jsx)(s.code,{children:"value"})," 时不触发触发器。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"type: below"}),"（不含边界）：在新设定点严格低于 ",(0,n.jsx)(s.code,{children:"value"})," 时触发。设定点等于 ",(0,n.jsx)(s.code,{children:"value"})," 时不触发触发器。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"type: between"}),"（含边界）：在新设定点介于 ",(0,n.jsx)(s.code,{children:"value_min"})," 和 ",(0,n.jsx)(s.code,{children:"value_max"})," 之间时触发。设定点等于任一边界时触发触发器。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"type: outside"}),"（不含边界）：在新设定点低于 ",(0,n.jsx)(s.code,{children:"value_min"})," 或高于 ",(0,n.jsx)(s.code,{children:"value_max"})," 时触发。设定点等于任一边界时不触发触发器。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["对于 ",(0,n.jsx)(s.code,{children:"type: above"})," 和 ",(0,n.jsx)(s.code,{children:"type: below"}),"，请使用 ",(0,n.jsx)(s.code,{children:"value"}),"，并搭配 ",(0,n.jsx)(s.code,{children:"number"})," 和 ",(0,n.jsx)(s.code,{children:"unit_of_measurement"}),"，或 ",(0,n.jsx)(s.code,{children:"entity"}),"。对于 ",(0,n.jsx)(s.code,{children:"type: between"})," 和 ",(0,n.jsx)(s.code,{children:"type: outside"}),"，请使用 ",(0,n.jsx)(s.code,{children:"value_min"})," 和 ",(0,n.jsx)(s.code,{children:"value_max"}),"，每个都搭配 ",(0,n.jsx)(s.code,{children:"number"})," 和 ",(0,n.jsx)(s.code,{children:"unit_of_measurement"}),"，或 ",(0,n.jsx)(s.code,{children:"entity"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"entity"})," 值可以引用输入数字、传感器或数字实体。使用辅助元素时，请先单独创建该 辅助元素，然后再在此处使用。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{id:"targets"}),`
`,(0,n.jsx)(s.a,{id:"targets-of-the-trigger"})]}),`
`,(0,n.jsxs)(s.h2,{id:"触发器的目标",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器的目标",children:"#"}),"触发器的目标"]}),`
`,(0,n.jsx)(s.p,{children:"此触发器需要一个目标。目标是 Home Assistant 将要监视的对象。您可以选择单个 实体、一个设备、一个区域、一个楼层或一个标签作为目标，Home Assistant 将监视该目标背后所有匹配的 water_heater 实体。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"实体"}),"：一个特定的 water_heater 实体，例如 ",(0,n.jsx)(s.code,{children:"{{ target_example }}"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"设备"}),"：属于某个设备的所有 water_heater 实体。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"区域"}),"：某个房间或区域中的所有 water_heater 实体。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"楼层"}),"：某个楼层上的所有 water_heater 实体。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"标签"}),"：共享某个标签的所有 water_heater 实体。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"您还可以在一个触发器中选择不同的目标类型。例如，您可以在同一个触发器中添加一个特定实体和一个区域作为目标，以便同时监视两者。"}),`
`,(0,n.jsxs)(s.p,{children:["要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/targets/index.html",children:"自动化目标"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["要排除其中一些实体，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/targets/index.html#excluding-targets",children:"排除目标"}),"。例如，您可以排除某个区域中的一个 water_heater 实体。"]}),`
`,(0,n.jsxs)(s.h3,{id:"触发器变量",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器变量",children:"#"}),"触发器变量"]}),`
`,(0,n.jsxs)(s.p,{children:["当触发器响应时，",(0,n.jsx)(s.code,{children:"trigger"})," 变量会标识使其响应的实体。当目标包含多个实体（例如设备、区域、楼层或标签）时，这非常有用。"]}),`
`,(0,n.jsx)(s.p,{children:"以下触发器专用变量可用："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"trigger.entity_id"}),"：使触发器响应的实体的实体 ID。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"trigger.from_state"}),"：该实体的上一个状态对象。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"trigger.to_state"}),"：该实体的新状态对象。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"trigger.for"}),"：表示触发条件被满足时长的 Timedelta 对象（如适用）。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["例如，在动作中使用 ",(0,n.jsx)(s.code,{children:"{{ trigger.to_state.name }}"}),"，以便在通知中包含使触发器响应的实体的名称。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"trigger"})," 变量描述的是使触发器响应的那个实体。它并不包含目标中的所有实体。"]}),`
`,(0,n.jsxs)(s.h2,{id:"了解更多",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#了解更多",children:"#"}),"了解更多"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"目标热水器实体必须公开目标温度属性。"}),`
`,(0,n.jsx)(s.li,{children:"此触发器监控的是目标温度设定点，而不是当前测量的水温。"}),`
`,(0,n.jsxs)(s.li,{children:["若要仅在设定点越过阈值边界时做出反应，请使用",(0,n.jsx)(s.a,{href:"/home-assistant/triggers/water_heater.target_temperature_crossed_threshold/index.html",children:"热水器目标温度越过阈值"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"阈值实体必须提供温度值。支持的阈值来源包括温度传感器、温度数字实体和输入数字辅助元素。"}),`
`,(0,n.jsx)(s.li,{children:"当您使用实体作为阈值时，Home Assistant 会在设定点更改时使用该实体的当前值。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"自己动手试试",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,n.jsxs)(s.p,{children:["准备好测试了吗？前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html#viewing-the-traces-of-an-automation",children:"打开其跟踪"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"更多示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,n.jsx)(s.p,{children:"此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。"}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(s.kbd,{children:"Cmd"}),"+",(0,n.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(s.h3,{id:"自动化当目标温度被调高到超出安全日常设置时通知",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化当目标温度被调高到超出安全日常设置时通知",children:"#"}),"自动化：当目标温度被调高到超出安全日常设置时通知"]}),`
`,(0,n.jsx)(s.p,{children:"当有人将热水器目标温度调高到超出您平常的日常设置时，发送通知，以便您可以再次确认该更改。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"触发器"}),`：热水器目标温度已更改
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"目标"}),"：设备间热水器"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"阈值类型"}),"：高于（55°C）"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"动作"}),`：发送通知消息
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"目标"}),"：My Device（",(0,n.jsx)(s.code,{children:"notify.my_device"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"高设定值通知的 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify when the water heater target temperature is raised"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: water_heater.target_temperature_changed"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: water_heater.utility_room"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      options:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        threshold:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          type: above"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          value:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            number: 55"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'            unit_of_measurement: "°C"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "The water heater target temperature is now above 55°C."'})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"自动化当设定点回到正常范围时切换到节能模式",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化当设定点回到正常范围时切换到节能模式",children:"#"}),"自动化：当设定点回到正常范围时切换到节能模式"]}),`
`,(0,n.jsx)(s.p,{children:"当目标温度被改回您的正常范围时，将热水器切换回节能模式。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"触发器"}),`：热水器目标温度已更改
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"目标"}),"：设备间热水器"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"阈值类型"}),"：在范围内（50-52°C）"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"动作"}),"：设置热水器运行模式"]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"恢复节能模式的 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Return water heater to Eco mode"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: water_heater.target_temperature_changed"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: water_heater.utility_room"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      options:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        threshold:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          type: between"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          value_min:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            number: 50"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'            unit_of_measurement: "°C"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          value_max:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            number: 52"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'            unit_of_measurement: "°C"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: water_heater.set_operation_mode"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: water_heater.utility_room"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        operation_mode: eco"})})]})})}),`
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
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/triggers/water_heater.target_temperature_crossed_threshold/index.html",children:"热水器目标温度越过阈值"}),"：当一个或多个热水器的温度设定值越过阈值时触发。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/triggers/water_heater.operation_mode_changed/index.html",children:"热水器运行模式改变"}),"：当一个或多个热水器的运行模式改变为特定模式时触发。"]}),`
`]}),`
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Ftriggers%2Fwater_heater.target_temperature_changed.md"]={toc:[{id:"在用户界面中使用此触发器",text:"在用户界面中使用此触发器",depth:2},{id:"用户界面中的选项",text:"用户界面中的选项",depth:3},{id:"在-yaml-中使用此触发器",text:"在 YAML 中使用此触发器",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"触发器的目标",text:"触发器的目标",depth:2},{id:"触发器变量",text:"触发器变量",depth:3},{id:"了解更多",text:"了解更多",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化当目标温度被调高到超出安全日常设置时通知",text:"自动化：当目标温度被调高到超出安全日常设置时通知",depth:3},{id:"自动化当设定点回到正常范围时切换到节能模式",text:"自动化：当设定点回到正常范围时切换到节能模式",depth:3},{id:"仍然没有解决",text:"仍然没有解决？",depth:2},{id:"相关触发器",text:"相关触发器",depth:2}],title:"热水器目标温度已更改",headingTitle:"热水器目标温度已更改",frontmatter:{title:"热水器目标温度已更改",trigger:"water_heater.target_temperature_changed",domain:"water_heater",description:"当一个或多个热水器的温度设定点发生更改时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_triggers:["water_heater.target_temperature_crossed_threshold","water_heater.operation_mode_changed"],search:!1},description:"当一个或多个热水器的温度设定点发生更改时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);