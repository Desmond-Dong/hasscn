"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["tbl"],{ZGc(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l"),l=i.r("A");function c(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"恒温器目标湿度",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#恒温器目标湿度",children:"#"}),"恒温器目标湿度"]}),`
`,(0,n.jsxs)(e.p,{children:["当恒温器 实体 的目标湿度设置满足你定义的阈值时，",(0,n.jsx)(e.strong,{children:"恒温器目标湿度"}),"条件将通过。目标湿度是你在设备上配置的设定值，而不是当前实际湿度读数。例如，你可以在自动化中使用此条件，仅当恒温器的湿度设定值高于 60% 时才打开除湿机。"]}),`
`,(0,n.jsxs)(e.h2,{id:"在用户界面中使用此条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在用户界面中使用此条件",children:"#"}),"在用户界面中使用此条件"]}),`
`,(0,n.jsx)(e.p,{children:"如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。"}),`
`,(0,n.jsxs)(e.p,{children:["要在自动化中使用",(0,n.jsx)(e.strong,{children:"恒温器目标湿度"}),"："]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["打开现有自动化，或选择",(0,n.jsx)(e.strong,{children:"创建自动化"})," > ",(0,n.jsx)(e.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"并且如果"}),"部分，选择",(0,n.jsx)(e.strong,{children:"添加条件"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择你要检查的内容。在",(0,n.jsx)(e.strong,{children:"按目标"}),"下（参见",(0,n.jsx)(e.a,{href:"#targets",children:"目标"}),"），选择恒温器所在的区域（例如卧室或客厅）。你也可以选择设备、特定实体或标签。"]}),`
`,(0,n.jsxs)(e.li,{children:["从该目标显示的条件中，选择",(0,n.jsx)(e.strong,{children:"恒温器目标湿度"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"阈值类型"}),"下，设置比较方向（",(0,n.jsx)(e.strong,{children:"高于"}),"、",(0,n.jsx)(e.strong,{children:"低于"}),"、",(0,n.jsx)(e.strong,{children:"在范围内"}),"或",(0,n.jsx)(e.strong,{children:"在范围外"}),`）以及阈值。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"数字"}),"以输入 0 到 100 之间的固定湿度百分比，或选择",(0,n.jsx)(e.strong,{children:"实体"}),"以使用湿度传感器或输入数字作为阈值。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"条件通过如果"}),"下（参见",(0,n.jsx)(e.a,{href:"#behavior-with-multiple-targets",children:"行为"}),"），选择",(0,n.jsx)(e.strong,{children:"任意"}),"或",(0,n.jsx)(e.strong,{children:"全部"}),"，以控制当目标为多个恒温器时检查的行为方式。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"至少持续"}),"下，设置恒温器在条件通过前必须保持在阈值的时间。将其保留为零可立即通过。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"界面中的选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#界面中的选项",children:"#"}),"界面中的选项"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"阈值类型"})}),"：控制目标湿度如何比较以及阈值来自何处。",(0,n.jsx)(e.strong,{children:"高于"}),"和",(0,n.jsx)(e.strong,{children:"低于"}),"为排他性：设定值等于阈值时不会通过。",(0,n.jsx)(e.strong,{children:"在范围内"}),"包含两个边界：设定值等于任一边界时通过。",(0,n.jsx)(e.strong,{children:"在范围外"}),"排除两个边界：设定值等于任一边界时不会通过。选择",(0,n.jsx)(e.strong,{children:"数字"}),"以输入 0 到 100 之间的固定百分比，或选择",(0,n.jsx)(e.strong,{children:"实体"}),"以使用湿度传感器或输入数字作为阈值。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"条件通过如果"})}),"：当目标为多个恒温器时，控制结果如何组合。选择",(0,n.jsx)(e.strong,{children:"任意"}),"以在至少一个目标恒温器满足阈值时通过，或选择",(0,n.jsx)(e.strong,{children:"全部"}),"以仅在所有目标恒温器都满足时通过。默认值为",(0,n.jsx)(e.strong,{children:"任意"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"至少持续"})}),"：恒温器在条件通过前必须连续满足阈值多长时间。默认值为零（立即通过）。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"在-yaml-中使用此条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此条件",children:"#"}),"在 YAML 中使用此条件"]}),`
`,(0,n.jsxs)(e.p,{children:["如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"Automations in YAML"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["在 YAML 中，将此条件特有的设置放在 ",(0,n.jsx)(e.code,{children:"options"})," 下。如果条件使用了 ",(0,n.jsx)(e.code,{children:"target"}),"，请保留它，而 ",(0,n.jsx)(e.code,{children:"alias"})," 和 ",(0,n.jsx)(e.code,{children:"enabled"})," 等通用设置则放在顶层，与 ",(0,n.jsx)(e.code,{children:"condition"})," 并列。"]}),`
`,(0,n.jsxs)(e.p,{children:["在 YAML 中，",(0,n.jsx)(e.strong,{children:"恒温器目标湿度"}),"称为 ",(0,n.jsx)(e.code,{children:"climate.is_target_humidity"}),"。一个基本示例如下："]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Turn on dehumidifier when thermostat humidity setpoint is high"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: climate.bedroom"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      attribute: humidity"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: climate.is_target_humidity"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: climate.bedroom"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      options:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        threshold:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          type: above"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          value:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            number: 55"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: switch.turn_on"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: switch.dehumidifier"})})]})})}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"当卧室恒温器的目标湿度设置为高于 55% 时，此条件通过。"}),`
`,(0,n.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"threshold"})}),"（",(0,n.jsx)(e.code,{children:"map"}),"，必需）：要用于检查目标湿度的阈值。使用 ",(0,n.jsx)(e.code,{children:"type"})," 设置比较方向："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"type: above"}),"（排他）：设置最小值。设定值必须严格高于阈值才能通过。提供一个带有 ",(0,n.jsx)(e.code,{children:"number"})," 键（0–100）或 ",(0,n.jsx)(e.code,{children:"entity"})," 键的 ",(0,n.jsx)(e.code,{children:"value"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"type: below"}),"（排他）：设置最大值。设定值必须严格低于阈值才能通过。提供一个带有 ",(0,n.jsx)(e.code,{children:"number"})," 键（0–100）或 ",(0,n.jsx)(e.code,{children:"entity"})," 键的 ",(0,n.jsx)(e.code,{children:"value"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"type: between"}),"（包含）：定义一个范围。设定值必须位于两个边界之间，或等于其中一个边界，才能通过。提供 ",(0,n.jsx)(e.code,{children:"value_min"})," 和 ",(0,n.jsx)(e.code,{children:"value_max"}),"，每个都带有 ",(0,n.jsx)(e.code,{children:"number"})," 键或 ",(0,n.jsx)(e.code,{children:"entity"})," 键。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"type: outside"}),"（排他）：定义范围外。设定值必须超出任一边界才能通过。提供 ",(0,n.jsx)(e.code,{children:"value_min"})," 和 ",(0,n.jsx)(e.code,{children:"value_max"}),"，每个都带有 ",(0,n.jsx)(e.code,{children:"number"})," 键或 ",(0,n.jsx)(e.code,{children:"entity"})," 键。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["对于 ",(0,n.jsx)(e.code,{children:"number"})," 键，使用百分比值（0–100）。对于 ",(0,n.jsx)(e.code,{children:"entity"})," 键，使用 ",(0,n.jsx)(e.code,{children:"input_number"}),"、",(0,n.jsx)(e.code,{children:"number"})," 或 ",(0,n.jsx)(e.code,{children:"sensor"})," 实体。该实体必须使用 ",(0,n.jsx)(e.code,{children:"%"})," 作为其单位。如果使用不同单位或没有单位，条件不会通过。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"behavior"})}),"（",(0,n.jsx)(e.code,{children:"string"}),"，可选，默认 ",(0,n.jsx)(e.code,{children:"any"}),"）：当目标为多个恒温器时，控制结果如何组合。接受 ",(0,n.jsx)(e.code,{children:"all"})," 或 ",(0,n.jsx)(e.code,{children:"any"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"for"})}),"（",(0,n.jsx)(e.code,{children:"[string, integer, map]"}),"，可选，默认 ",(0,n.jsx)(e.code,{children:"00:00:00"}),"）：恒温器在条件通过前必须连续满足阈值多长时间。接受 ",(0,n.jsx)(e.code,{children:"HH:MM:SS"})," 格式的持续时间字符串。有关所有可接受格式的列表，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/durations/index.html",children:"自动化和脚本中的持续时间"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{id:"targets"}),`
`,(0,n.jsx)(e.a,{id:"targets-of-the-condition"})]}),`
`,(0,n.jsxs)(e.h2,{id:"条件的目标",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#条件的目标",children:"#"}),"条件的目标"]}),`
`,(0,n.jsx)(e.p,{children:"此条件需要一个目标。目标是 Home Assistant 将要检查的对象。您可以将条件指向单个 实体、设备、区域、楼层或标签，Home Assistant 将评估该目标背后的每个匹配的 climate 实体。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"实体"}),"：一个特定的 climate 实体，例如 ",(0,n.jsx)(e.code,{children:"{{ target_example }}"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"设备"}),"：属于某个设备的每个 climate 实体。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"区域"}),"：某个房间或区域中的每个 climate 实体。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"楼层"}),"：某个楼层上的每个 climate 实体。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"标签"}),"：共享某个标签的每个 climate 实体。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"您还可以在一个条件中选择不同的目标类型。例如，您可以在同一条件中添加一个特定实体和一个区域作为目标，以便同时检查两者。"}),`
`,(0,n.jsxs)(e.p,{children:["要了解 Home Assistant 为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/targets/index.html",children:"自动化目标"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["要排除其中某些实体，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/targets/index.html#excluding-targets",children:"排除目标"}),"。例如，您可以排除某个区域中的一个 climate 实体。"]}),`
`,(0,n.jsxs)(e.h3,{id:"多个目标时的行为",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#多个目标时的行为",children:"#"}),"多个目标时的行为"]}),`
`,(0,n.jsxs)(e.p,{children:["当你的目标包含多个实体（或选择了一个包含多个实体的区域、楼层或标签）时，",(0,n.jsx)(e.strong,{children:"条件通过方式"}),"选项控制结果的组合方式："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"任意"}),'（默认）：只要至少一个目标实体匹配，条件即通过。例如，如果你检查三个烟雾传感器，而其中只有一个检测到烟雾，条件仍然通过。这对于"房子里任何地方有烟雾吗？"之类的问题很有用。']}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"全部"}),'：只有当所有目标实体都匹配时，条件才通过。例如，如果你检查同样的三个烟雾传感器，只有当三个传感器都报告正常时，条件才会通过。这对于"现在整个房子都安全了吗？"之类的检查很有用，这样当仍有一个房间存在读数时，你的自动化就不会发出解除警报的信号。']}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"须知",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#须知",children:"#"}),"须知"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"目标恒温器必须支持目标湿度，并向 Home Assistant 公开目标湿度属性。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["此条件检查恒温器的_目标湿度_设定值，而不是房间内实际测量的湿度。要对测量湿度做出反应，请改用",(0,n.jsx)(e.a,{href:"/home-assistant/conditions/humidity.is_value/index.html",children:"相对湿度"}),"条件。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["处于 ",(0,n.jsx)(e.code,{children:"unavailable"})," 或 ",(0,n.jsx)(e.code,{children:"unknown"})," 状态的 Thermostats 会被跳过。使用 ",(0,n.jsx)(e.strong,{children:"Any"})," 时，只要其他目标 thermostats 中至少有一个匹配，条件即通过。使用 ",(0,n.jsx)(e.strong,{children:"All"})," 时，需要其他所有目标 thermostats 都匹配，条件才通过。如果所有目标 thermostats 都处于 ",(0,n.jsx)(e.code,{children:"unavailable"})," 或 ",(0,n.jsx)(e.code,{children:"unknown"})," 状态，则 ",(0,n.jsx)(e.strong,{children:"All"})," 通过，",(0,n.jsx)(e.strong,{children:"Any"})," 失败。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"目标湿度以百分比表示。有效范围取决于设备，但通常在 30% 到 70% 之间。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"亲自尝试",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自尝试",children:"#"}),"亲自尝试"]}),`
`,(0,n.jsxs)(e.p,{children:["准备好测试了吗？前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。"]}),`
`,(0,n.jsxs)(e.h2,{id:"更多示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,n.jsx)(e.p,{children:"此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。"}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(e.kbd,{children:"Cmd"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(e.h3,{id:"自动化当湿度设定值较高时打开除湿机",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化当湿度设定值较高时打开除湿机",children:"#"}),"自动化：当湿度设定值较高时打开除湿机"]}),`
`,(0,n.jsx)(e.p,{children:"当卧室恒温器的目标湿度设置为高于 60% 时，打开独立的除湿机以帮助达到目标。此自动化会在恒温器的湿度设定值发生变化时触发。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),"：状态变化，针对卧室恒温器的 ",(0,n.jsx)(e.code,{children:"humidity"})," 属性"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"条件"}),`：恒温器目标湿度
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：卧室恒温器"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"阈值类型"}),"：高于 ",(0,n.jsx)(e.code,{children:"60"})," %"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：打开开关
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：除湿机"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Dehumidifier assist"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: climate.bedroom"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      attribute: humidity"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: climate.is_target_humidity"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: climate.bedroom"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      options:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        threshold:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          type: above"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          value:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            number: 60"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: switch.turn_on"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: switch.dehumidifier"})})]})})}),`
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(c,{...s})}):c(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fconditions%2Fclimate.is_target_humidity.md"]={toc:[{id:"在用户界面中使用此条件",text:"在用户界面中使用此条件",depth:2},{id:"界面中的选项",text:"界面中的选项",depth:3},{id:"在-yaml-中使用此条件",text:"在 YAML 中使用此条件",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"条件的目标",text:"条件的目标",depth:2},{id:"多个目标时的行为",text:"多个目标时的行为",depth:3},{id:"须知",text:"须知",depth:2},{id:"亲自尝试",text:"亲自尝试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化当湿度设定值较高时打开除湿机",text:"自动化：当湿度设定值较高时打开除湿机",depth:3}],title:"恒温器目标湿度",headingTitle:"恒温器目标湿度",frontmatter:{title:"恒温器目标湿度",condition:"climate.is_target_humidity",domain:"climate",description:"测试一个或多个恒温器的目标湿度。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_conditions:["climate.is_on","climate.is_cooling","climate.is_heating","climate.is_drying","climate.is_hvac_mode","climate.is_target_temperature"],search:!1},description:"测试一个或多个恒温器的目标湿度。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:t})}}]);