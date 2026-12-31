"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["69u"],{Mj4(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),l=r.r("A");function d(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"恒温器目标湿度变化",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#恒温器目标湿度变化",children:"#"}),"恒温器目标湿度变化"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"恒温器目标湿度变化"}),"触发器在恒温器实体的目标湿度（设定点）发生变化后触发。目标湿度是你希望恒温器维持的湿度，而不是当前房间湿度。有些恒温器支持湿度控制，允许你在温度之外设置目标湿度水平。当你想对目标湿度的调整做出反应时，无论是通过用户界面、自动化、语音命令还是直接在设备上进行的调整，都可以使用此触发器。"]}),`
`,(0,i.jsx)(s.p,{children:"使用阈值类型来筛选哪些变化对你的自动化有意义。你可以在任何变化时触发，也可以仅当新设定点高于、低于、处于某个特定范围之内或之外时触发。"}),`
`,(0,i.jsxs)(s.h2,{id:"在用户界面中使用此触发器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在用户界面中使用此触发器",children:"#"}),"在用户界面中使用此触发器"]}),`
`,(0,i.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。"}),`
`,(0,i.jsxs)(s.p,{children:["要在自动化中使用",(0,i.jsx)(s.strong,{children:"恒温器目标湿度变化"}),"："]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["打开一个现有的自动化，或选择",(0,i.jsx)(s.strong,{children:"创建自动化"})," > ",(0,i.jsx)(s.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在",(0,i.jsx)(s.strong,{children:"当"}),"部分，选择",(0,i.jsx)(s.strong,{children:"添加触发器"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择你想要监控的对象。在",(0,i.jsx)(s.strong,{children:"按目标"}),"下（参见",(0,i.jsx)(s.a,{href:"#targets",children:"目标"}),"），选择你的恒温器所在的区域（例如卧室或客厅）。你也可以选择设备、特定实体或标签。"]}),`
`,(0,i.jsxs)(s.li,{children:["从该目标显示的触发器中，选择",(0,i.jsx)(s.strong,{children:"恒温器目标湿度变化"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在",(0,i.jsx)(s.strong,{children:"阈值类型"}),`下，配置哪种类型的变化会触发该触发器：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["选择",(0,i.jsx)(s.strong,{children:"任何变化"}),"以在任何变化时触发，无论方向或新值如何。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择",(0,i.jsx)(s.strong,{children:"高于"}),"或",(0,i.jsx)(s.strong,{children:"低于"}),"并输入一个值（以 % 为单位），仅当新设定点高于或低于该值时触发。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择",(0,i.jsx)(s.strong,{children:"在范围内"}),"并输入下限和上限，仅当新设定点落在该范围内时触发。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择",(0,i.jsx)(s.strong,{children:"在范围外"}),"并输入下限和上限，仅当新设定点在该范围之外时触发。"]}),`
`,(0,i.jsxs)(s.li,{children:["对于每个选项，你可以输入固定的百分比，或选择一个传感器实体或",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/input_number/index.html",children:"数字辅助元素"}),`实体作为阈值。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["如果你没有数字辅助元素，可以通过选择",(0,i.jsx)(s.strong,{children:"创建新的数字辅助元素"}),"来创建一个。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["选择",(0,i.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"用户界面中的选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用户界面中的选项",children:"#"}),"用户界面中的选项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Threshold type"})}),"：控制哪些变化会触发该触发器："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"任何变化"}),"：在任何变化时触发，无论方向或新值如何。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"高于"}),"或",(0,i.jsx)(s.strong,{children:"低于"}),"（不含边界）：仅当新设定点严格高于或低于阈值（以 % 为单位）时触发。设定点等于阈值时不触发。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"在范围内"}),"（含边界）：当新设定点介于两个边界之间时触发。设定点等于任一边界时也会触发。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"在范围外"}),"（不含边界）：当新设定点低于下限或高于上限时触发。设定点等于任一边界时不触发。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["对于每种模式，你可以输入固定的百分比，或引用一个传感器实体或",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/input_number/index.html",children:"数字辅助元素"}),"实体。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"在-yaml-中使用此触发器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此触发器",children:"#"}),"在 YAML 中使用此触发器"]}),`
`,(0,i.jsxs)(s.p,{children:["如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 ",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["在 YAML 中，将此触发器特有的设置放在 ",(0,i.jsx)(s.code,{children:"options"})," 下。如果触发器使用了 ",(0,i.jsx)(s.code,{children:"target"}),"，请将其与 ",(0,i.jsx)(s.code,{children:"id"}),"、",(0,i.jsx)(s.code,{children:"alias"}),"、",(0,i.jsx)(s.code,{children:"enabled"})," 和 ",(0,i.jsx)(s.code,{children:"variables"})," 等常规设置一起保留在顶层，紧邻 ",(0,i.jsx)(s.code,{children:"trigger"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 ",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/trigger-data/index.html#trigger-properties",children:"模板中的触发器数据"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["在 YAML 中，",(0,i.jsx)(s.strong,{children:"恒温器目标湿度变化"}),"被称为 ",(0,i.jsx)(s.code,{children:"climate.target_humidity_changed"}),"。一个基本示例如下："]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  trigger: climate.target_humidity_changed"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: climate.bedroom"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  options:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    threshold:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      type: above"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      value:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        number: 50"})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["只要 ",(0,i.jsx)(s.code,{children:"climate.bedroom"})," 的目标湿度变为高于 50% 的值，就会触发。要在任何变化时触发（无论方向或值如何），请使用 ",(0,i.jsx)(s.code,{children:"type: any"})," 并省略 ",(0,i.jsx)(s.code,{children:"value"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"要仅当新设定点处于舒适范围内时触发："}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  trigger: climate.target_humidity_changed"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: climate.bedroom"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  options:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    threshold:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      type: between"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      value_min:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        number: 40"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      value_max:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        number: 60"})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"threshold"})}),"（",(0,i.jsx)(s.code,{children:"map"}),"，必需）：一个映射，定义哪种类型的变化会触发该触发器："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"type: any"}),"：在任何目标湿度变化时触发（无需其他键）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"type: above"}),"（不含边界）：设置一个最小值。当设定点严格高于 ",(0,i.jsx)(s.code,{children:"value"})," 时触发。设定点等于 ",(0,i.jsx)(s.code,{children:"value"})," 时不触发。",(0,i.jsx)(s.code,{children:"value"})," 需提供 ",(0,i.jsx)(s.code,{children:"number"})," 键（表示字面百分比 0–100）或 ",(0,i.jsx)(s.code,{children:"entity"})," 键（表示 ",(0,i.jsx)(s.code,{children:"input_number"}),"、",(0,i.jsx)(s.code,{children:"number"})," 或 ",(0,i.jsx)(s.code,{children:"sensor"})," 实体）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"type: below"}),"（不含边界）：设置一个最大值。当设定点严格低于 ",(0,i.jsx)(s.code,{children:"value"})," 时触发。设定点等于 ",(0,i.jsx)(s.code,{children:"value"})," 时不触发。",(0,i.jsx)(s.code,{children:"value"})," 需提供 ",(0,i.jsx)(s.code,{children:"number"})," 键（表示字面百分比 0–100）或 ",(0,i.jsx)(s.code,{children:"entity"})," 键（表示 ",(0,i.jsx)(s.code,{children:"input_number"}),"、",(0,i.jsx)(s.code,{children:"number"})," 或 ",(0,i.jsx)(s.code,{children:"sensor"})," 实体）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"type: between"}),"（含边界）：定义一个范围。当设定点介于 ",(0,i.jsx)(s.code,{children:"value_min"})," 和 ",(0,i.jsx)(s.code,{children:"value_max"})," 之间时触发。设定点等于任一边界时也会触发。需提供 ",(0,i.jsx)(s.code,{children:"value_min"})," 和 ",(0,i.jsx)(s.code,{children:"value_max"}),"，每个都带有 ",(0,i.jsx)(s.code,{children:"number"})," 键（表示字面百分比 0–100）或 ",(0,i.jsx)(s.code,{children:"entity"})," 键（表示 ",(0,i.jsx)(s.code,{children:"input_number"}),"、",(0,i.jsx)(s.code,{children:"number"})," 或 ",(0,i.jsx)(s.code,{children:"sensor"})," 实体）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"type: outside"}),"（不含边界）：定义一个范围外条件。当设定点低于 ",(0,i.jsx)(s.code,{children:"value_min"})," 或高于 ",(0,i.jsx)(s.code,{children:"value_max"})," 时触发。设定点等于任一边界时不触发。需提供 ",(0,i.jsx)(s.code,{children:"value_min"})," 和 ",(0,i.jsx)(s.code,{children:"value_max"}),"，每个都带有 ",(0,i.jsx)(s.code,{children:"number"})," 键（表示字面百分比 0–100）或 ",(0,i.jsx)(s.code,{children:"entity"})," 键（表示 ",(0,i.jsx)(s.code,{children:"input_number"}),"、",(0,i.jsx)(s.code,{children:"number"})," 或 ",(0,i.jsx)(s.code,{children:"sensor"})," 实体）。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"例如："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"threshold"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" outside"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  value_min"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" input_number.comfortable_humidity_min"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  value_max"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    number"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 60"})]})]})})}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"sensor"})," 或 ",(0,i.jsx)(s.code,{children:"number"})," 实体的当前值将用作阈值，这让你可以动态比较两个湿度设定点。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{id:"targets"}),`
`,(0,i.jsx)(s.a,{id:"targets-of-the-trigger"})]}),`
`,(0,i.jsxs)(s.h2,{id:"触发器的目标",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器的目标",children:"#"}),"触发器的目标"]}),`
`,(0,i.jsx)(s.p,{children:"此触发器需要一个目标。目标是 Home Assistant 将要监视的对象。您可以选择单个 实体、一个设备、一个区域、一个楼层或一个标签作为目标，Home Assistant 将监视该目标背后所有匹配的 climate 实体。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"实体"}),"：一个特定的 climate 实体，例如 ",(0,i.jsx)(s.code,{children:"{{ target_example }}"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"设备"}),"：属于某个设备的所有 climate 实体。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"区域"}),"：某个房间或区域中的所有 climate 实体。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"楼层"}),"：某个楼层上的所有 climate 实体。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"标签"}),"：共享某个标签的所有 climate 实体。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"您还可以在一个触发器中选择不同的目标类型。例如，您可以在同一个触发器中添加一个特定实体和一个区域作为目标，以便同时监视两者。"}),`
`,(0,i.jsxs)(s.p,{children:["要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/targets/index.html",children:"自动化目标"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["要排除其中一些实体，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/targets/index.html#excluding-targets",children:"排除目标"}),"。例如，您可以排除某个区域中的一个 climate 实体。"]}),`
`,(0,i.jsxs)(s.h3,{id:"触发器变量",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器变量",children:"#"}),"触发器变量"]}),`
`,(0,i.jsxs)(s.p,{children:["当触发器响应时，",(0,i.jsx)(s.code,{children:"trigger"})," 变量会标识使其响应的实体。当目标包含多个实体（例如设备、区域、楼层或标签）时，这非常有用。"]}),`
`,(0,i.jsx)(s.p,{children:"以下触发器专用变量可用："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.entity_id"}),"：使触发器响应的实体的实体 ID。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.from_state"}),"：该实体的上一个状态对象。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.to_state"}),"：该实体的新状态对象。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.for"}),"：表示触发条件被满足时长的 Timedelta 对象（如适用）。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["例如，在动作中使用 ",(0,i.jsx)(s.code,{children:"{{ trigger.to_state.name }}"}),"，以便在通知中包含使触发器响应的实体的名称。"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"trigger"})," 变量描述的是使触发器响应的那个实体。它并不包含目标中的所有实体。"]}),`
`,(0,i.jsxs)(s.h2,{id:"了解更多",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#了解更多",children:"#"}),"了解更多"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"使用暴露了目标湿度属性的气候（climate）实体。"}),`
`,(0,i.jsxs)(s.li,{children:["此触发器监控的是目标湿度设定点（你希望恒温器维持的湿度），而不是当前房间湿度（实际测量的湿度）。要对测得的房间湿度变化做出反应，请改用",(0,i.jsx)(s.a,{href:"/home-assistant/triggers/humidity.changed/index.html",children:"相对湿度变化"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["阈值类型只检查新值，而不检查变化的方向。使用",(0,i.jsx)(s.strong,{children:"高于"}),"时，只要新值高于阈值，无论数值是上升还是下降，触发器都会做出反应。例如，使用",(0,i.jsx)(s.strong,{children:"高于"})," 50% 时，从 60% 变为 55% 会使触发器做出反应。",(0,i.jsx)(s.strong,{children:"低于"}),"、",(0,i.jsx)(s.strong,{children:"在范围内"}),"和",(0,i.jsx)(s.strong,{children:"在范围外"}),"的工作方式相同。"]}),`
`,(0,i.jsxs)(s.li,{children:["使用",(0,i.jsx)(s.strong,{children:"任何变化"}),"可在每次变化时触发，无论方向或新值落在何处。"]}),`
`,(0,i.jsxs)(s.li,{children:["要仅在目标湿度首次越过特定水平时做出反应，请改用",(0,i.jsx)(s.a,{href:"/home-assistant/triggers/climate.target_humidity_crossed_threshold/index.html",children:"恒温器目标湿度越过阈值"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"湿度值以百分比表示（0-100%）。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"自己动手试试",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,i.jsxs)(s.p,{children:["准备好测试了吗？前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html#viewing-the-traces-of-an-automation",children:"打开其跟踪"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"更多示例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,i.jsx)(s.p,{children:"此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。"}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(s.kbd,{children:"Cmd"}),"+",(0,i.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(s.h3,{id:"自动化当恒温器湿度设定点变化时调节加湿器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化当恒温器湿度设定点变化时调节加湿器",children:"#"}),"自动化：当恒温器湿度设定点变化时调节加湿器"]}),`
`,(0,i.jsx)(s.p,{children:"当卧室区域的恒温器将其目标湿度更改为高于 50% 的值时，打开所有独立加湿器以补充气候系统。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"触发器"}),`：恒温器目标湿度变化
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"目标"}),"：卧室区域"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"阈值类型"}),"：高于（50%）"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"动作"}),"：打开加湿器"]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"辅助加湿器控制的 YAML 示例"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Turn on humidifiers for high humidity targets"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: climate.target_humidity_changed"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        area_id: bedroom"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      options:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        threshold:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          type: above"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          value:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            number: 50"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: humidifier.turn_on"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: humidifier.bedroom"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"仍然没有解决",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然没有解决",children:"#"}),"仍然没有解决？"]}),`
`,(0,i.jsxs)(s.p,{children:["要找出触发器没有反应的原因，请进行它应该响应的更改，然后打开该自动化的跟踪信息。如果自动化没有运行，通常不会有跟踪记录，但某些触发器会记录一条 ",(0,i.jsx)(s.strong,{children:"未触发"})," 的跟踪信息。详情请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["如果这些方法都没有帮助，Home Assistant 社区能快速提供帮助：加入 ",(0,i.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,i.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发帖，说明你正在使用的触发器以及期望发生的情况，或者在",(0,i.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"}),"上分享。"]}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也能解释触发器，或者在你用通俗语言描述需求时，为你推荐合适的触发器。`})}),`
`,(0,i.jsxs)(s.h2,{id:"相关触发器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关触发器",children:"#"}),"相关触发器"]}),`
`,(0,i.jsx)(s.p,{children:"探索相关触发器："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/triggers/climate.target_humidity_crossed_threshold/index.html",children:"恒温器目标湿度越过阈值"}),"：当一个或多个恒温器的湿度设定值越过阈值时触发。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/triggers/climate.target_temperature_changed/index.html",children:"恒温器目标温度已更改"}),"：当一个或多个恒温器的温度设定点发生更改时触发。"]}),`
`]}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(d,{...e})}):d(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Ftriggers%2Fclimate.target_humidity_changed.md"]={toc:[{id:"在用户界面中使用此触发器",text:"在用户界面中使用此触发器",depth:2},{id:"用户界面中的选项",text:"用户界面中的选项",depth:3},{id:"在-yaml-中使用此触发器",text:"在 YAML 中使用此触发器",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"触发器的目标",text:"触发器的目标",depth:2},{id:"触发器变量",text:"触发器变量",depth:3},{id:"了解更多",text:"了解更多",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化当恒温器湿度设定点变化时调节加湿器",text:"自动化：当恒温器湿度设定点变化时调节加湿器",depth:3},{id:"仍然没有解决",text:"仍然没有解决？",depth:2},{id:"相关触发器",text:"相关触发器",depth:2}],title:"恒温器目标湿度变化",headingTitle:"恒温器目标湿度变化",frontmatter:{title:"恒温器目标湿度变化",trigger:"climate.target_humidity_changed",domain:"climate",description:"当一个或多个恒温器的湿度设定点发生变化时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_triggers:["climate.target_humidity_crossed_threshold","climate.target_temperature_changed"],search:!1},description:"当一个或多个恒温器的湿度设定点发生变化时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);