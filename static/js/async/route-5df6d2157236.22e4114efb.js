"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ut"],{zsj(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"温度越过阈值",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#温度越过阈值",children:"#"}),"温度越过阈值"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"温度越过阈值"}),"（Temperature crossed threshold）触发器会在温度读数越过您定义的区域时触发。卧室传感器在寒冷夜晚降到 18°C 以下、客厅传感器在夏季升到 24°C 以上、读数进入目标舒适范围、或读数脱离该范围，这些情况都受支持。"]}),`
`,(0,n.jsxs)(e.p,{children:["使用",(0,n.jsx)(e.strong,{children:"温度越过阈值"}),"可以在温度变得不舒适时自动进行供暖或制冷、在房间状况偏离范围时提醒您，或协调响应特定温度级别的设备。"]}),`
`,(0,n.jsxs)(e.p,{children:["当您以多个实体（entity）为目标时，触发器的",(0,n.jsx)(e.strong,{children:"触发时机"}),"（Trigger when）选项控制其何时触发。"]}),`
`,(0,n.jsxs)(e.h2,{id:"在用户界面中使用此触发器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在用户界面中使用此触发器",children:"#"}),"在用户界面中使用此触发器"]}),`
`,(0,n.jsx)(e.p,{children:"如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。"}),`
`,(0,n.jsx)(e.p,{children:"要在自动化中使用 Temperature crossed threshold："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["打开一个现有的自动化，或选择 ",(0,n.jsx)(e.strong,{children:"创建自动化"})," > ",(0,n.jsx)(e.strong,{children:"创建新自动化"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在 ",(0,n.jsx)(e.strong,{children:"当"})," 部分，选择 ",(0,n.jsx)(e.strong,{children:"添加触发器"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["选择你想要监控的对象。在 ",(0,n.jsx)(e.strong,{children:"按目标"})," 下（参见",(0,n.jsx)(e.a,{href:"#targets",children:"目标"}),"），选择你的 temperature sensor 所在的区域（例如你的 bedroom or living room）。你也可以选择设备、特定实体或标签。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"在该目标显示的触发器中，选择 Temperature crossed threshold。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在 ",(0,n.jsx)(e.strong,{children:"阈值类型"})," 下，配置读数必须进入才能让触发器触发的区间："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"高于"})," 或 ",(0,n.jsx)(e.strong,{children:"低于"})," 并输入一个值，当读数越过该数值时触发。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"在范围内"})," 并输入下限和上限，当读数从外部进入该范围时触发。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"在范围外"})," 并输入下限和上限，当读数离开该范围（越过任一边界）时触发。"]}),`
`,(0,n.jsxs)(e.li,{children:["对于每个选项，你可以输入 a fixed temperature，也可以选择一个传感器实体或",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/input_number/index.html",children:"数值辅助元素"}),`实体作为阈值。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["如果你还没有数值辅助元素，可以选择 ",(0,n.jsx)(e.strong,{children:"创建新的数值辅助元素"})," 来创建一个。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在 ",(0,n.jsx)(e.strong,{children:"单位"})," 下，选择用于阈值比较的 temperature unit(°C or °F)。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在 ",(0,n.jsx)(e.strong,{children:"触发时机"})," 下（参见",(0,n.jsx)(e.a,{href:"#behavior-with-multiple-targets",children:"行为"}),"），选择 ",(0,n.jsx)(e.strong,{children:"每个"}),"、",(0,n.jsx)(e.strong,{children:"第一个"})," 或 ",(0,n.jsx)(e.strong,{children:"全部"}),"，以控制目标为多个实体时触发器的行为。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在 ",(0,n.jsx)(e.strong,{children:"至少持续"})," 下，设置读数必须超过阈值并保持多长时间，触发器才会触发。保持为零则立即触发。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["选择 ",(0,n.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"界面中的选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#界面中的选项",children:"#"}),"界面中的选项"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"阈值类型"})}),"：控制哪些越阈情况会触发触发器："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"高于"}),"（不含边界）：当读数越过并严格高于阈值时触发。读数等于阈值不会触发越阈。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"低于"}),"（不含边界）：当读数越过并严格低于阈值时触发。读数等于阈值不会触发越阈。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"在范围内"}),"（含边界）：当读数越过进入范围时触发。读数等于任一边界都被视为在范围内。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"在范围外"}),"（不含边界）：当读数越过离开范围时触发。读数等于任一边界仍被视为在范围内。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["对于每种模式，你可以输入 a fixed temperature，或引用一个传感器实体或",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/input_number/index.html",children:"数字辅助元素"}),"实体。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"单位"})}),"：用于阈值比较的 temperature unit。接受 ",(0,n.jsx)(e.code,{children:"°C"})," or ",(0,n.jsx)(e.code,{children:"°F"}),"。使用数值阈值时必填（使用实体引用时无需填写）。 默认值为 ",(0,n.jsx)(e.code,{children:"°C"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"触发时机"})}),"（可选）：当目标为多个实体时，控制触发器何时触发："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"每个"}),"：任何目标实体越过阈值时都会触发。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"首个"}),"：仅在首次越阈时触发。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"全部"}),"：仅在所有目标实体都越过阈值后触发。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["这对应于 YAML 中的 ",(0,n.jsx)(e.code,{children:"behavior"})," 字段。默认值为",(0,n.jsx)(e.strong,{children:"每个"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"持续至少"})}),"：读数在越过阈值后必须保持多久，触发器才会触发。有助于避免因短暂波动而触发。例如，将其设置为 ",(0,n.jsx)(e.code,{children:"0:05:00"}),"，则仅在读数越过阈值并保持 5 分钟后才触发。默认值为 ",(0,n.jsx)(e.code,{children:"0"}),"（立即触发）。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"在-yaml-中使用此触发器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此触发器",children:"#"}),"在 YAML 中使用此触发器"]}),`
`,(0,n.jsxs)(e.p,{children:["如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["在 YAML 中，将此触发器特有的设置放在 ",(0,n.jsx)(e.code,{children:"options"})," 下。如果触发器使用了 ",(0,n.jsx)(e.code,{children:"target"}),"，请将其与 ",(0,n.jsx)(e.code,{children:"id"}),"、",(0,n.jsx)(e.code,{children:"alias"}),"、",(0,n.jsx)(e.code,{children:"enabled"})," 和 ",(0,n.jsx)(e.code,{children:"variables"})," 等常规设置一起保留在顶层，紧邻 ",(0,n.jsx)(e.code,{children:"trigger"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/trigger-data/index.html#trigger-properties",children:"模板中的触发器数据"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["在 YAML 中，",(0,n.jsx)(e.strong,{children:"温度越过阈值"}),"表示为 ",(0,n.jsx)(e.code,{children:"temperature.crossed_threshold"}),"。一个基本示例如下："]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  trigger: temperature.crossed_threshold"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: sensor.living_room_temperature"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  options:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    threshold:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      type: between"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      value_min:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        number: 20"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        unit_of_measurement: "°C"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      value_max:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        number: 22"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        unit_of_measurement: "°C"'})})]})})}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"只要客厅温度传感器进入舒适范围（20 到 22°C），就会触发。"}),`
`,(0,n.jsx)(e.p,{children:"若要在读数离开舒适范围时触发（升到 22°C 以上或降到 20°C 以下）："}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  trigger: temperature.crossed_threshold"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: sensor.living_room_temperature"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  options:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    threshold:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      type: outside"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      value_min:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        number: 20"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        unit_of_measurement: "°C"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      value_max:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        number: 22"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        unit_of_measurement: "°C"'})})]})})}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"threshold"})}),"（",(0,n.jsx)(e.code,{children:"map"}),"，必需）：定义触发触发器所需跨越阈值的映射："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"type: above"}),"（不含边界）：设置最小值。当读数跨越到严格高于 ",(0,n.jsx)(e.code,{children:"value"})," 时触发。等于 ",(0,n.jsx)(e.code,{children:"value"})," 的读数不会触发跨越。为 ",(0,n.jsx)(e.code,{children:"value"})," 提供一个 ",(0,n.jsx)(e.code,{children:"number"})," 键（用于 literal number）或一个 ",(0,n.jsx)(e.code,{children:"entity"})," 键（用于 ",(0,n.jsx)(e.code,{children:"input_number"}),"、",(0,n.jsx)(e.code,{children:"number"})," 或 ",(0,n.jsx)(e.code,{children:"sensor"})," 实体）。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"type: below"}),"（不含边界）：设置最大值。当读数跨越到严格低于 ",(0,n.jsx)(e.code,{children:"value"})," 时触发。等于 ",(0,n.jsx)(e.code,{children:"value"})," 的读数不会触发跨越。为 ",(0,n.jsx)(e.code,{children:"value"})," 提供一个 ",(0,n.jsx)(e.code,{children:"number"})," 键（用于 literal number）或一个 ",(0,n.jsx)(e.code,{children:"entity"})," 键（用于 ",(0,n.jsx)(e.code,{children:"input_number"}),"、",(0,n.jsx)(e.code,{children:"number"})," 或 ",(0,n.jsx)(e.code,{children:"sensor"})," 实体）。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"type: between"}),"（含边界）：定义一个范围。当读数跨越进入该范围时触发。等于任一边界的读数都在范围内。提供 ",(0,n.jsx)(e.code,{children:"value_min"})," 和 ",(0,n.jsx)(e.code,{children:"value_max"}),"，各自带一个 ",(0,n.jsx)(e.code,{children:"number"})," 键（用于 literal number）或一个 ",(0,n.jsx)(e.code,{children:"entity"})," 键（用于 ",(0,n.jsx)(e.code,{children:"input_number"}),"、",(0,n.jsx)(e.code,{children:"number"})," 或 ",(0,n.jsx)(e.code,{children:"sensor"})," 实体）。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"type: outside"}),"（不含边界）：定义一个范围之外。当读数跨越离开该范围时触发。等于任一边界的读数仍被视为在范围内。提供 ",(0,n.jsx)(e.code,{children:"value_min"})," 和 ",(0,n.jsx)(e.code,{children:"value_max"}),"，各自带一个 ",(0,n.jsx)(e.code,{children:"number"})," 键（用于 literal number）或一个 ",(0,n.jsx)(e.code,{children:"entity"})," 键（用于 ",(0,n.jsx)(e.code,{children:"input_number"}),"、",(0,n.jsx)(e.code,{children:"number"})," 或 ",(0,n.jsx)(e.code,{children:"sensor"})," 实体）。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["使用 ",(0,n.jsx)(e.code,{children:"number"})," 键时，还必须包含 ",(0,n.jsx)(e.code,{children:"unit_of_measurement"})," 来指定 temperature unit(",(0,n.jsx)(e.code,{children:"°C"})," or ",(0,n.jsx)(e.code,{children:"°F"}),")。使用 ",(0,n.jsx)(e.code,{children:"entity"})," 键时，Home Assistant 会将值从实体的单位进行转换。如果实体没有单位，或其单位无法被 Home Assistant 转换，则触发器不会响应。"]}),`
`,(0,n.jsx)(e.p,{children:"例如:"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"threshold"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" between"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  value_min"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    number"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "18"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    unit_of_measurement"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "°C"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  value_max"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "input_number.max_comfort_temperature"'})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"sensor"})," 或 ",(0,n.jsx)(e.code,{children:"number"})," 实体的当前值会被用作阈值，从而可以动态比较两个读数。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"behavior"})}),"（",(0,n.jsx)(e.code,{children:"string"}),"，可选，默认 ",(0,n.jsx)(e.code,{children:"each"}),"）：当目标为多个实体时，控制触发器何时触发："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"each"}),"（默认）：每当任一目标实体跨越阈值时触发。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"first"}),"：仅在第一次跨越阈值时触发。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"all"}),"：仅在所有目标实体都跨越阈值后触发。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"for"})}),"（",(0,n.jsx)(e.code,{children:"[string, integer, map]"}),"，可选，默认 ",(0,n.jsx)(e.code,{children:"00:00:00"}),"）：读数必须超过阈值多长时间后触发器才触发。接受 ",(0,n.jsx)(e.code,{children:"HH:MM:SS"})," 格式的时长字符串。例如，",(0,n.jsx)(e.code,{children:"00:05:00"})," 表示仅在读数超过阈值持续 5 分钟后才触发。有关所有可接受格式的列表，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/durations/index.html",children:"自动化和脚本中的时长"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{id:"targets"}),`
`,(0,n.jsx)(e.a,{id:"targets-of-the-trigger"})]}),`
`,(0,n.jsxs)(e.h2,{id:"触发器的目标",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器的目标",children:"#"}),"触发器的目标"]}),`
`,(0,n.jsx)(e.p,{children:"此触发器需要一个目标。目标是 Home Assistant 将要监视的对象。您可以选择单个 实体、一个设备、一个区域、一个楼层或一个标签作为目标，Home Assistant 将监视该目标背后所有匹配的 temperature sensor, thermostat, water heater, or weather entity。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"实体"}),"：一个特定的 temperature sensor, thermostat, water heater, or weather entity，例如 ",(0,n.jsx)(e.code,{children:"{{ target_example }}"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"设备"}),"：属于某个设备的所有 temperature sensor, thermostat, water heater, or weather entity。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"区域"}),"：某个房间或区域中的所有 temperature sensor, thermostat, water heater, or weather entity。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"楼层"}),"：某个楼层上的所有 temperature sensor, thermostat, water heater, or weather entity。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"标签"}),"：共享某个标签的所有 temperature sensor, thermostat, water heater, or weather entity。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"您还可以在一个触发器中选择不同的目标类型。例如，您可以在同一个触发器中添加一个特定实体和一个区域作为目标，以便同时监视两者。"}),`
`,(0,n.jsxs)(e.p,{children:["要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/targets/index.html",children:"自动化目标"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["要排除其中一些实体，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/targets/index.html#excluding-targets",children:"排除目标"}),"。例如，您可以排除某个区域中的一个 temperature sensor, thermostat, water heater, or weather entity。"]}),`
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
`,(0,n.jsxs)(e.h3,{id:"多个目标时的行为",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#多个目标时的行为",children:"#"}),"多个目标时的行为"]}),`
`,(0,n.jsxs)(e.p,{children:["当你的目标包含多个实体（或选择了包含多个实体的区域、楼层或标签）时，",(0,n.jsx)(e.strong,{children:"触发时机"}),"选项控制触发器如何响应："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"每个"}),"（默认）：只要任意一个目标实体发生状态变化，触发器就会触发。例如，如果你监控客厅里的三个移动传感器，当有人经过传感器 1 时，自动化就会触发。片刻之后，当他们经过传感器 2 时，它会再次触发。每一个单独的事件都会被计入。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"首个"}),'：触发器只在目标组中的第一次状态变化时触发，然后会一直等待，直到所有目标实体都不再处于该状态后才会再次触发。例如，如果你监控同样的三个移动传感器，当第一个传感器检测到移动（有人进入了房间）时，自动化就会触发。之后另外两个传感器的触发会被忽略，因此每次"有人走进来"事件你只会收到一条通知，而不是三条。']}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"全部"}),'：触发器只在组中最后一个目标实体触发之后才会触发，也就是说，此时所有实体都已处于预期状态。例如，如果你监控客厅、卧室和走廊的灯，只有当这三个灯全部关闭时，自动化才会触发。这对于"只有当楼层上的所有灯都关闭后才启动扫地机器人"之类的场景非常有用，这样你就能确定房间里确实没有人了。']}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"良好实践",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#良好实践",children:"#"}),"良好实践"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"使用能提供当前温度的目标。气候（Climate）、热水器（water heater）和天气（weather）实体必须公开当前温度属性。没有有效温度值的实体会被自动排除。"}),`
`,(0,n.jsx)(e.li,{children:"您也可以使用温度设备类（device class）的传感器。"}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"高于"}),"（Above）和",(0,n.jsx)(e.strong,{children:"低于"}),"（Below）仅在越过的那一刻触发。一旦读数高于阈值，触发器不会再次触发，直到读数回落到阈值以下并再次向上越过。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"在范围内"}),"（In range，",(0,n.jsx)(e.code,{children:"between"}),"）在读数从范围外移动到范围内时触发。",(0,n.jsx)(e.strong,{children:"在范围外"}),"（Outside range，",(0,n.jsx)(e.code,{children:"outside"}),"）在读数从范围内越过任一边界时触发。"]}),`
`,(0,n.jsxs)(e.li,{children:["室内舒适温度范围通常为 20 到 22°C（68 到 72°F）。使用这些边界的",(0,n.jsx)(e.strong,{children:"在范围外"}),"，可在状况偏离舒适区域的那一刻触发。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果您还想对两次越过之间的较小波动做出反应，可将此触发器与",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/temperature.changed/index.html",children:"温度变化"}),"配合使用。"]}),`
`,(0,n.jsx)(e.li,{children:"所有温度值都会自动转换为您指定的单位。例如，如果您的传感器以华氏度报告，而您以摄氏度配置触发器，转换会自动进行。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"自己动手试试",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,n.jsxs)(e.p,{children:["准备好测试了吗？前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html#viewing-the-traces-of-an-automation",children:"打开其跟踪"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"更多示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,n.jsx)(e.p,{children:"此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。"}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(e.kbd,{children:"Cmd"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(e.h3,{id:"自动化温度进入舒适范围时关闭气候系统",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化温度进入舒适范围时关闭气候系统",children:"#"}),"自动化：温度进入舒适范围时关闭气候系统"]}),`
`,(0,n.jsx)(e.p,{children:"此自动化在温度进入舒适范围（20 到 22°C）的那一刻关闭客厅气候系统，在达到舒适条件后节省能源。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),`：温度越过阈值
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：客厅温度传感器"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"阈值类型"}),"：在范围内（20-22°C）"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),"：将恒温器 HVAC 模式设置为（状态：off）"]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"舒适时关闭空调的 YAML 示例"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Turn off climate when living room is comfortable"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: temperature.crossed_threshold"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: sensor.living_room_temperature"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      options:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        threshold:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          type: between"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          value_min:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            number: 20"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'            unit_of_measurement: "°C"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          value_max:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            number: 22"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'            unit_of_measurement: "°C"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: climate.set_hvac_mode"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: climate.living_room"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        hvac_mode: "off"'})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"自动化卧室温度进入舒适范围时提醒",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化卧室温度进入舒适范围时提醒",children:"#"}),"自动化：卧室温度进入舒适范围时提醒"]}),`
`,(0,n.jsx)(e.p,{children:"在开窗为闷热的卧室降温后，此自动化会在温度进入您偏好的舒适范围的那一刻提醒您，以便您关闭窗户。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),`：温度越过阈值
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：卧室温度传感器"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"阈值类型"}),"：在范围内（20-22°C）"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：My Device（",(0,n.jsx)(e.code,{children:"notify.my_device"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"进入舒适范围告警的 YAML 示例"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Alert when bedroom temperature is comfortable"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: temperature.crossed_threshold"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: sensor.bedroom_temperature"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      options:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        threshold:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          type: between"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          value_min:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            number: 20"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'            unit_of_measurement: "°C"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          value_max:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            number: 22"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'            unit_of_measurement: "°C"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        title: "Temperature Alert"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        message: >-"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          Bedroom temperature reached {{ trigger.to_state.state }}°C."})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          You can now close the windows."})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"自动化使用延迟防止误触发",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化使用延迟防止误触发",children:"#"}),"自动化：使用延迟防止误触发"]}),`
`,(0,n.jsxs)(e.p,{children:["为避免开关门窗时短暂温度波动导致的误触发，请添加",(0,n.jsx)(e.strong,{children:"至少持续"}),"（For at least）延迟。此自动化仅在温度低于 18°C 持续 5 分钟后才会触发。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),`：温度越过阈值
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：客厅温度传感器"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"阈值类型"}),"：低于（18°C）"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"至少持续"}),"：5 分钟"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),"：将恒温器 HVAC 模式设置为（状态：heat）"]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"使用延时避免误触发的 YAML 示例"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Turn on heating when consistently cold"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: temperature.crossed_threshold"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: sensor.living_room_temperature"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      options:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        threshold:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          type: below"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          value:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            number: 18"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'            unit_of_measurement: "°C"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        for: "00:05:00"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: climate.set_hvac_mode"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: climate.living_room"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        hvac_mode: heat"})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"自动化基于可调节的舒适温度触发供暖",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化基于可调节的舒适温度触发供暖",children:"#"}),"自动化：基于可调节的舒适温度触发供暖"]}),`
`,(0,n.jsx)(e.p,{children:"当温度低于您的个人舒适阈值时触发供暖。使用数字辅助元素（helper）作为阈值，这样您可以通过界面轻松调整它，而无需编辑自动化。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),`：温度越过阈值
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：客厅温度传感器"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"阈值类型"}),"：低于（实体：舒适温度阈值）"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),"：将恒温器 HVAC 模式设置为（状态：heat）"]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"使用数值辅助实体作为阈值的 YAML 示例"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Turn on heating when crossing below comfort threshold"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: temperature.crossed_threshold"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: sensor.living_room_temperature"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      options:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        threshold:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          type: below"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          value:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            entity: input_number.comfort_temperature_threshold"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: climate.set_hvac_mode"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: climate.living_room"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        hvac_mode: heat"})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"仍然没有解决",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然没有解决",children:"#"}),"仍然没有解决？"]}),`
`,(0,n.jsxs)(e.p,{children:["要找出触发器没有反应的原因，请进行它应该响应的更改，然后打开该自动化的跟踪信息。如果自动化没有运行，通常不会有跟踪记录，但某些触发器会记录一条 ",(0,n.jsx)(e.strong,{children:"未触发"})," 的跟踪信息。详情请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["如果这些方法都没有帮助，Home Assistant 社区能快速提供帮助：加入 ",(0,n.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,n.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发帖，说明你正在使用的触发器以及期望发生的情况，或者在",(0,n.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"}),"上分享。"]}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也能解释触发器，或者在你用通俗语言描述需求时，为你推荐合适的触发器。`})}),`
`,(0,n.jsxs)(e.h2,{id:"相关触发器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关触发器",children:"#"}),"相关触发器"]}),`
`,(0,n.jsx)(e.p,{children:"探索相关触发器："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/triggers/temperature.changed/index.html",children:"温度变化"}),"：当一个或多个温度读数发生变化时触发。"]}),`
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(a,{...s})}):a(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Ftriggers%2Ftemperature.crossed_threshold.md"]={toc:[{id:"在用户界面中使用此触发器",text:"在用户界面中使用此触发器",depth:2},{id:"界面中的选项",text:"界面中的选项",depth:3},{id:"在-yaml-中使用此触发器",text:"在 YAML 中使用此触发器",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"触发器的目标",text:"触发器的目标",depth:2},{id:"触发器变量",text:"触发器变量",depth:3},{id:"多个目标时的行为",text:"多个目标时的行为",depth:3},{id:"良好实践",text:"良好实践",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化温度进入舒适范围时关闭气候系统",text:"自动化：温度进入舒适范围时关闭气候系统",depth:3},{id:"自动化卧室温度进入舒适范围时提醒",text:"自动化：卧室温度进入舒适范围时提醒",depth:3},{id:"自动化使用延迟防止误触发",text:"自动化：使用延迟防止误触发",depth:3},{id:"自动化基于可调节的舒适温度触发供暖",text:"自动化：基于可调节的舒适温度触发供暖",depth:3},{id:"仍然没有解决",text:"仍然没有解决？",depth:2},{id:"相关触发器",text:"相关触发器",depth:2}],title:"温度越过阈值",headingTitle:"温度越过阈值",frontmatter:{title:"温度越过阈值",trigger:"temperature.crossed_threshold",domain:"temperature",description:"当一个或多个温度读数越过阈值时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_triggers:["temperature.changed"],search:!1},description:"当一个或多个温度读数越过阈值时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:t})}}]);