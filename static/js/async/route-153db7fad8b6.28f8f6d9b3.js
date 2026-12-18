"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["32l"],{vXT(e,s,n){n.N(s);var r=n.r("X1"),i=n.r("l"),l=n.r("A");function d(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"一氧化碳浓度变化",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#一氧化碳浓度变化",children:"#"}),"一氧化碳浓度变化"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"一氧化碳浓度变化"}),"触发器（trigger）在一个或多个空气质量传感器的一氧化碳（CO）读数发生变化后触发。一氧化碳是一种无色无味的气体，由燃气、燃油、木材和木炭等燃料不完全燃烧产生。故障的锅炉、堵塞的烟囱，或停在相连车库中未熄火的汽车，都会在没有任何可见警示的情况下释放一氧化碳。室内一氧化碳浓度即使只有小幅上升也值得您关注，因为长时间暴露是危险的。"]}),`
`,(0,r.jsx)(s.p,{children:"想象一下，当车库的一氧化碳传感器检测到变化时，您的手机立即收到警报，让您有时间在情况变得严重之前进行通风。使用此触发器来启动通风流程、发送安全通知，或记录浓度变化。使用阈值类型来筛选哪些变化对您的自动化（automation）有意义。"}),`
`,(0,r.jsxs)(s.h2,{id:"在用户界面中使用此触发器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在用户界面中使用此触发器",children:"#"}),"在用户界面中使用此触发器"]}),`
`,(0,r.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。"}),`
`,(0,r.jsx)(s.p,{children:"要在自动化中使用 Carbon monoxide level changed："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["打开现有的自动化，或选择 ",(0,r.jsx)(s.strong,{children:"创建自动化"})," > ",(0,r.jsx)(s.strong,{children:"创建新自动化"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["在 ",(0,r.jsx)(s.strong,{children:"当"})," 部分，选择 ",(0,r.jsx)(s.strong,{children:"添加触发器"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["选择要监控的对象。在 ",(0,r.jsx)(s.strong,{children:"按目标"})," 下（参见",(0,r.jsx)(s.a,{href:"#targets",children:"目标"}),"），选择您的 carbon monoxide sensor 所在的区域（例如您的 garage or living room）。您也可以选择设备、特定实体或标签。当您以多个实体为目标（通过区域、标签或多个实体选择）时，只要其中任何一个发生变化，触发器就会触发。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"在该目标显示的触发器中，选择 Carbon monoxide level changed。"}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["在 ",(0,r.jsx)(s.strong,{children:"阈值类型"})," 下，配置何种变化会触发触发器："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"任意变化"}),"，无论方向或新值如何，任何变化都会触发。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"高于"})," 或 ",(0,r.jsx)(s.strong,{children:"低于"})," 并输入一个数值，仅当新读数高于或低于该数值时触发。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"在范围内"})," 并输入下限和上限，仅当新读数落在该范围内时触发。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"在范围外"})," 并输入下限和上限，仅当新读数超出该范围时触发。"]}),`
`,(0,r.jsxs)(s.li,{children:["对于每个选项，您可以输入 a fixed level，或选择一个传感器实体或",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/input_number/index.html",children:"数字辅助元素"}),`实体作为阈值。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["如果您没有数字辅助元素，可以通过选择 ",(0,r.jsx)(s.strong,{children:"创建新的数字辅助元素"})," 来创建一个。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["在 ",(0,r.jsx)(s.strong,{children:"单位"})," 下，选择用于阈值比较的 concentration unit(ppb, ppm, mg/m³, or μg/m³)。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["选择 ",(0,r.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"用户界面中的选项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用户界面中的选项",children:"#"}),"用户界面中的选项"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"阈值类型"})}),"：控制哪些变化会触发该触发器："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"任何变化"}),"：发生任何变化时都会触发，无论方向或新值如何。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"高于"}),"或",(0,r.jsx)(s.strong,{children:"低于"}),"（不含边界）：仅当新读数严格高于或低于阈值时触发。等于阈值的读数不会触发该触发器。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"在范围内"}),"（含边界）：当新读数介于两个边界之间时触发。等于任一边界的读数会触发该触发器。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"在范围外"}),"（不含边界）：当新读数低于下边界或高于上边界时触发。等于任一边界的读数不会触发该触发器。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["对于每种模式，您都可以输入 a fixed level，或引用传感器实体或",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/input_number/index.html",children:"数字辅助元素"}),"实体。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"单位"})}),"：用于阈值比较的 concentration unit。接受 ",(0,r.jsx)(s.code,{children:"ppb"}),", ",(0,r.jsx)(s.code,{children:"ppm"}),", ",(0,r.jsx)(s.code,{children:"mg/m³"}),", or ",(0,r.jsx)(s.code,{children:"μg/m³"}),"。使用数值阈值时必填（使用实体引用时无需填写）。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"在-yaml-中使用此触发器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此触发器",children:"#"}),"在 YAML 中使用此触发器"]}),`
`,(0,r.jsxs)(s.p,{children:["如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 ",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["在 YAML 中，将此触发器特有的设置放在 ",(0,r.jsx)(s.code,{children:"options"})," 下。如果触发器使用了 ",(0,r.jsx)(s.code,{children:"target"}),"，请将其与 ",(0,r.jsx)(s.code,{children:"id"}),"、",(0,r.jsx)(s.code,{children:"alias"}),"、",(0,r.jsx)(s.code,{children:"enabled"})," 和 ",(0,r.jsx)(s.code,{children:"variables"})," 等常规设置一起保留在顶层，紧邻 ",(0,r.jsx)(s.code,{children:"trigger"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 ",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/trigger-data/index.html#trigger-properties",children:"模板中的触发器数据"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["在 YAML 中，此触发器写作 ",(0,r.jsx)(s.code,{children:"air_quality.co_changed"}),"。一个基本示例如下："]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  trigger: air_quality.co_changed"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: sensor.living_room_co"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  options:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    threshold:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      type: above"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      value:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        number: 9"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        unit_of_measurement: "ppm"'})})]})})}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["只要客厅一氧化碳传感器的读数变化为高于 9 ppm 的值，就会触发。若要在任何变化时触发，请使用 ",(0,r.jsx)(s.code,{children:"type: any"})," 并省略 ",(0,r.jsx)(s.code,{children:"value"}),"。"]}),`
`,(0,r.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"threshold"})}),"（",(0,r.jsx)(s.code,{children:"map"}),"，必需）：一个映射，定义哪种变化会触发触发器："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"type: any"}),"：任何变化都会触发（无需其他键）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"type: above"}),"（不含边界）：设置最小值。当读数严格大于 ",(0,r.jsx)(s.code,{children:"value"})," 时触发。等于 ",(0,r.jsx)(s.code,{children:"value"})," 的读数不会触发。为 ",(0,r.jsx)(s.code,{children:"value"})," 提供一个 ",(0,r.jsx)(s.code,{children:"number"})," 键（用于 literal number）或一个 ",(0,r.jsx)(s.code,{children:"entity"})," 键（用于 ",(0,r.jsx)(s.code,{children:"input_number"}),"、",(0,r.jsx)(s.code,{children:"number"})," 或 ",(0,r.jsx)(s.code,{children:"sensor"})," 实体）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"type: below"}),"（不含边界）：设置最大值。当读数严格小于 ",(0,r.jsx)(s.code,{children:"value"})," 时触发。等于 ",(0,r.jsx)(s.code,{children:"value"})," 的读数不会触发。为 ",(0,r.jsx)(s.code,{children:"value"})," 提供一个 ",(0,r.jsx)(s.code,{children:"number"})," 键（用于 literal number）或一个 ",(0,r.jsx)(s.code,{children:"entity"})," 键（用于 ",(0,r.jsx)(s.code,{children:"input_number"}),"、",(0,r.jsx)(s.code,{children:"number"})," 或 ",(0,r.jsx)(s.code,{children:"sensor"})," 实体）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"type: between"}),"（含边界）：定义一个范围。当读数介于 ",(0,r.jsx)(s.code,{children:"value_min"})," 和 ",(0,r.jsx)(s.code,{children:"value_max"})," 之间时触发。等于任一边界的读数都会触发。提供 ",(0,r.jsx)(s.code,{children:"value_min"})," 和 ",(0,r.jsx)(s.code,{children:"value_max"}),"，每个都带有一个 ",(0,r.jsx)(s.code,{children:"number"})," 键（用于 literal number）或一个 ",(0,r.jsx)(s.code,{children:"entity"})," 键（用于 ",(0,r.jsx)(s.code,{children:"input_number"}),"、",(0,r.jsx)(s.code,{children:"number"})," 或 ",(0,r.jsx)(s.code,{children:"sensor"})," 实体）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"type: outside"}),"（不含边界）：定义一个范围之外。当读数低于 ",(0,r.jsx)(s.code,{children:"value_min"})," 或高于 ",(0,r.jsx)(s.code,{children:"value_max"})," 时触发。等于任一边界的读数不会触发。提供 ",(0,r.jsx)(s.code,{children:"value_min"})," 和 ",(0,r.jsx)(s.code,{children:"value_max"}),"，每个都带有一个 ",(0,r.jsx)(s.code,{children:"number"})," 键（用于 literal number）或一个 ",(0,r.jsx)(s.code,{children:"entity"})," 键（用于 ",(0,r.jsx)(s.code,{children:"input_number"}),"、",(0,r.jsx)(s.code,{children:"number"})," 或 ",(0,r.jsx)(s.code,{children:"sensor"})," 实体）。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["使用 ",(0,r.jsx)(s.code,{children:"number"})," 键时，还必须包含 ",(0,r.jsx)(s.code,{children:"unit_of_measurement"})," 以指定 concentration unit(",(0,r.jsx)(s.code,{children:"ppb"}),", ",(0,r.jsx)(s.code,{children:"ppm"}),", ",(0,r.jsx)(s.code,{children:"mg/m³"}),", or ",(0,r.jsx)(s.code,{children:"μg/m³"}),")。使用 ",(0,r.jsx)(s.code,{children:"entity"})," 键时，Home Assistant 会将值从实体的单位进行转换。如果实体没有单位，或其单位无法被 Home Assistant 转换，则触发器不会响应。"]}),`
`,(0,r.jsx)(s.p,{children:"例如:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"threshold"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" outside"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  value_min"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "input_number.co_alert_level"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  value_max"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    number"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "9"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    unit_of_measurement"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "ppm"'})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"sensor"})," 或 ",(0,r.jsx)(s.code,{children:"number"})," 实体的当前值会被用作阈值，从而可以动态比较两个读数。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{id:"targets"}),`
`,(0,r.jsx)(s.a,{id:"targets-of-the-trigger"})]}),`
`,(0,r.jsxs)(s.h2,{id:"触发器的目标",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器的目标",children:"#"}),"触发器的目标"]}),`
`,(0,r.jsx)(s.p,{children:"此触发器需要一个目标。目标是 Home Assistant 将要监视的对象。您可以选择单个 实体、一个设备、一个区域、一个楼层或一个标签作为目标，Home Assistant 将监视该目标背后所有匹配的 carbon monoxide sensor。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"实体"}),"：一个特定的 carbon monoxide sensor，例如 ",(0,r.jsx)(s.code,{children:"{{ target_example }}"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"设备"}),"：属于某个设备的所有 carbon monoxide sensor。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"区域"}),"：某个房间或区域中的所有 carbon monoxide sensor。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"楼层"}),"：某个楼层上的所有 carbon monoxide sensor。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"标签"}),"：共享某个标签的所有 carbon monoxide sensor。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"您还可以在一个触发器中选择不同的目标类型。例如，您可以在同一个触发器中添加一个特定实体和一个区域作为目标，以便同时监视两者。"}),`
`,(0,r.jsxs)(s.p,{children:["要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/targets/index.html",children:"自动化目标"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["要排除其中一些实体，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/targets/index.html#excluding-targets",children:"排除目标"}),"。例如，您可以排除某个区域中的一个 carbon monoxide sensor。"]}),`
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
`,(0,r.jsxs)(s.h2,{id:"背景知识",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#背景知识",children:"#"}),"背景知识"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"一氧化碳由燃气灶、壁炉、锅炉以及停在相连车库中运转的车辆产生。一氧化碳浓度突然上升是一个安全问题。"}),`
`,(0,r.jsxs)(s.li,{children:["阈值类型控制哪些变化会触发此触发器。使用",(0,r.jsx)(s.strong,{children:"高于"}),"或",(0,r.jsx)(s.strong,{children:"低于"}),"仅在新的浓度高于或低于某个值时触发，使用",(0,r.jsx)(s.strong,{children:"在范围内"}),"仅在浓度位于某个范围内时触发，使用",(0,r.jsx)(s.strong,{children:"在范围外"}),"仅在浓度位于某个范围之外时触发。使用",(0,r.jsx)(s.strong,{children:"任何变化"}),"则在每次变化时都触发。"]}),`
`,(0,r.jsxs)(s.li,{children:["若只想在一氧化碳沿某个方向越过特定浓度时做出反应，请改用",(0,r.jsx)(s.a,{href:"/home-assistant/triggers/air_quality.co_crossed_threshold/index.html",children:"一氧化碳浓度越过阈值"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"自己动手试试",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,r.jsxs)(s.p,{children:["准备好测试了吗？前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html#viewing-the-traces-of-an-automation",children:"打开其跟踪"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"更多示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,r.jsx)(s.p,{children:"此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。"}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,r.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,r.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,r.jsx)(s.kbd,{children:"Cmd"}),"+",(0,r.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,r.jsxs)(s.h3,{id:"自动化车库一氧化碳升高时发出警报",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化车库一氧化碳升高时发出警报",children:"#"}),"自动化：车库一氧化碳升高时发出警报"]}),`
`,(0,r.jsx)(s.p,{children:"也许有人让汽车怠速运转，或者工作间的取暖器出了问题。当车库中的一氧化碳浓度变化为高于 10 ppm 的值时，此自动化会向您的手机发送通知，让您知道该打开车库门或立即排查源头。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"触发器"}),`：一氧化碳浓度变化
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"目标"}),"：车库一氧化碳传感器"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"阈值类型"}),"：高于 10 ppm"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"动作"}),`：发送通知消息
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"目标"}),"：My Device (",(0,r.jsx)(s.code,{children:"notify.my_device"}),")"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"车库 CO 告警的 YAML 示例"}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Alert on garage CO change"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: air_quality.co_changed"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: sensor.garage_co"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      options:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        threshold:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          type: above"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          value:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            number: 10"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'            unit_of_measurement: "ppm"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        title: "Carbon monoxide change"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "CO level in the garage is above 10 ppm. Check ventilation."'})})]})})}),`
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
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/triggers/air_quality.co_crossed_threshold/index.html",children:"一氧化碳浓度超过阈值"}),"：当一个或多个一氧化碳浓度超过阈值时触发。"]}),`
`]})]})}function c(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(d,{...e})}):d(e)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Ftriggers%2Fair_quality.co_changed.md"]={toc:[{id:"在用户界面中使用此触发器",text:"在用户界面中使用此触发器",depth:2},{id:"用户界面中的选项",text:"用户界面中的选项",depth:3},{id:"在-yaml-中使用此触发器",text:"在 YAML 中使用此触发器",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"触发器的目标",text:"触发器的目标",depth:2},{id:"触发器变量",text:"触发器变量",depth:3},{id:"背景知识",text:"背景知识",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化车库一氧化碳升高时发出警报",text:"自动化：车库一氧化碳升高时发出警报",depth:3},{id:"仍然没有解决",text:"仍然没有解决？",depth:2},{id:"相关触发器",text:"相关触发器",depth:2}],title:"一氧化碳浓度变化",headingTitle:"一氧化碳浓度变化",frontmatter:{title:"一氧化碳浓度变化",trigger:"air_quality.co_changed",domain:"air_quality",description:"当一个或多个一氧化碳浓度发生变化时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_triggers:["air_quality.co_crossed_threshold"],search:!1},description:"当一个或多个一氧化碳浓度发生变化时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:c})}}]);