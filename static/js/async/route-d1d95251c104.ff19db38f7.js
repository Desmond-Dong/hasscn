"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["fb"],{RtN(s,e,n){n.N(e);var r=n.r("X1"),i=n.r("l"),l=n.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"热水器运行模式",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#热水器运行模式",children:"#"}),"热水器运行模式"]}),`
`,(0,r.jsxs)(e.p,{children:["当热水器（water heater）实体 被设置为你选择的某个运行模式时，",(0,r.jsx)(e.strong,{children:"热水器运行模式"}),"条件通过。当你希望自动化仅在水热水器处于特定模式（如 ",(0,r.jsx)(e.strong,{children:"Eco"})," 或 ",(0,r.jsx)(e.strong,{children:"Performance"}),"）时运行，可以使用它。"]}),`
`,(0,r.jsxs)(e.p,{children:["当你针对多个热水器时，条件的 ",(0,r.jsx)(e.strong,{children:"Condition passes if"})," 选项控制检查结果的组合方式。你可以要求任意一个目标热水器匹配所选模式，也可以要求所有热水器都匹配。"]}),`
`,(0,r.jsxs)(e.h2,{id:"在用户界面中使用此条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在用户界面中使用此条件",children:"#"}),"在用户界面中使用此条件"]}),`
`,(0,r.jsx)(e.p,{children:"如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。"}),`
`,(0,r.jsxs)(e.p,{children:["要在自动化中使用 ",(0,r.jsx)(e.strong,{children:"热水器运行模式"}),"："]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["打开现有自动化，或选择 ",(0,r.jsx)(e.strong,{children:"Create automation"})," > ",(0,r.jsx)(e.strong,{children:"Create new automation"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"And if"})," 部分，选择 ",(0,r.jsx)(e.strong,{children:"Add condition"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择要检查的内容。在 ",(0,r.jsx)(e.strong,{children:"By target"})," 下（参见 ",(0,r.jsx)(e.a,{href:"#targets",children:"Targets"}),"），选择热水器所在的区域，或选择设备、特定实体、楼层或标签。"]}),`
`,(0,r.jsxs)(e.li,{children:["在该目标显示的条件中，选择 ",(0,r.jsx)(e.strong,{children:"热水器运行模式"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"Operation mode"})," 下，选择一个或多个要检查的模式。仅显示目标热水器支持的模式。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"Condition passes if"})," 下（参见 ",(0,r.jsx)(e.a,{href:"#behavior-with-multiple-targets",children:"Behavior"}),"），选择 ",(0,r.jsx)(e.strong,{children:"Any"})," 或 ",(0,r.jsx)(e.strong,{children:"All"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"For at least"})," 下，输入热水器必须保持所选模式多长时间条件才通过。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"界面中的选项",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#界面中的选项",children:"#"}),"界面中的选项"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Operation mode"})}),"：要检查的运行模式。仅显示目标热水器支持的模式。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Condition passes if"})}),"：当针对多个热水器时，控制结果的组合方式。选择 ",(0,r.jsx)(e.strong,{children:"Any"})," 表示至少有一个目标热水器匹配所选模式即通过，选择 ",(0,r.jsx)(e.strong,{children:"All"})," 表示只有所有目标热水器都匹配才通过。默认为 ",(0,r.jsx)(e.strong,{children:"Any"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"For at least"})}),"：热水器必须保持所选模式多长时间条件才通过。默认为 ",(0,r.jsx)(e.code,{children:"0"}),"（立即通过）。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"在-yaml-中使用此条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此条件",children:"#"}),"在 YAML 中使用此条件"]}),`
`,(0,r.jsxs)(e.p,{children:["如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 ",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"Automations in YAML"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["在 YAML 中，将此条件特有的设置放在 ",(0,r.jsx)(e.code,{children:"options"})," 下。如果条件使用了 ",(0,r.jsx)(e.code,{children:"target"}),"，请保留它，而 ",(0,r.jsx)(e.code,{children:"alias"})," 和 ",(0,r.jsx)(e.code,{children:"enabled"})," 等通用设置则放在顶层，与 ",(0,r.jsx)(e.code,{children:"condition"})," 并列。"]}),`
`,(0,r.jsxs)(e.p,{children:["在 YAML 中，",(0,r.jsx)(e.strong,{children:"热水器运行模式"})," 表示为 ",(0,r.jsx)(e.code,{children:"water_heater.is_operation_mode"}),"。基本示例如下："]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  condition: water_heater.is_operation_mode"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: water_heater.utility_room"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  options:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    operation_mode: eco"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["当 ",(0,r.jsx)(e.code,{children:"water_heater.utility_room"})," 当前处于 ",(0,r.jsx)(e.code,{children:"eco"})," 模式时通过。"]}),`
`,(0,r.jsx)(e.p,{children:"要检查多个模式："}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  condition: water_heater.is_operation_mode"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: water_heater.utility_room"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  options:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    operation_mode:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - eco"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - heat_pump"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"operation_mode"})}),"（",(0,r.jsx)(e.code,{children:"[string, list]"}),"，必需）：要检查的运行模式。接受单个模式字符串或模式字符串列表。仅目标热水器支持的模式有效。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"behavior"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，可选，默认 ",(0,r.jsx)(e.code,{children:"any"}),"）：当针对多个热水器时，控制结果的组合方式。接受 ",(0,r.jsx)(e.code,{children:"all"})," 或 ",(0,r.jsx)(e.code,{children:"any"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"for"})}),"（",(0,r.jsx)(e.code,{children:"[string, integer, map]"}),"，可选，默认 ",(0,r.jsx)(e.code,{children:"00:00:00"}),"）：热水器必须保持所选模式多长时间条件才通过。接受 ",(0,r.jsx)(e.code,{children:"HH:MM:SS"})," 格式的时长字符串。例如，",(0,r.jsx)(e.code,{children:"00:05:00"})," 表示等待 5 分钟。有关所有可接受格式的列表，请参阅 ",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/durations/index.html",children:"Durations in automations and scripts"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{id:"targets"}),`
`,(0,r.jsx)(e.a,{id:"targets-of-the-condition"})]}),`
`,(0,r.jsxs)(e.h2,{id:"条件的目标",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#条件的目标",children:"#"}),"条件的目标"]}),`
`,(0,r.jsx)(e.p,{children:"此条件需要一个目标。目标是 Home Assistant 将要检查的对象。您可以将条件指向单个 实体、设备、区域、楼层或标签，Home Assistant 将评估该目标背后的每个匹配的 water_heater 实体。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"实体"}),"：一个特定的 water_heater 实体，例如 ",(0,r.jsx)(e.code,{children:"{{ target_example }}"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"设备"}),"：属于某个设备的每个 water_heater 实体。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"区域"}),"：某个房间或区域中的每个 water_heater 实体。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"楼层"}),"：某个楼层上的每个 water_heater 实体。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"标签"}),"：共享某个标签的每个 water_heater 实体。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"您还可以在一个条件中选择不同的目标类型。例如，您可以在同一条件中添加一个特定实体和一个区域作为目标，以便同时检查两者。"}),`
`,(0,r.jsxs)(e.p,{children:["要了解 Home Assistant 为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/targets/index.html",children:"自动化目标"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["要排除其中某些实体，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/targets/index.html#excluding-targets",children:"排除目标"}),"。例如，您可以排除某个区域中的一个 water_heater 实体。"]}),`
`,(0,r.jsxs)(e.h3,{id:"多个目标时的行为",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#多个目标时的行为",children:"#"}),"多个目标时的行为"]}),`
`,(0,r.jsxs)(e.p,{children:["当你的目标包含多个实体（或选择了一个包含多个实体的区域、楼层或标签）时，",(0,r.jsx)(e.strong,{children:"条件通过方式"}),"选项控制结果的组合方式："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"任意"}),'（默认）：只要至少一个目标实体匹配，条件即通过。例如，如果你检查三个烟雾传感器，而其中只有一个检测到烟雾，条件仍然通过。这对于"房子里任何地方有烟雾吗？"之类的问题很有用。']}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"全部"}),'：只有当所有目标实体都匹配时，条件才通过。例如，如果你检查同样的三个烟雾传感器，只有当三个传感器都报告正常时，条件才会通过。这对于"现在整个房子都安全了吗？"之类的检查很有用，这样当仍有一个房间存在读数时，你的自动化就不会发出解除警报的信号。']}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"良好须知",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#良好须知",children:"#"}),"良好须知"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"可用的运行模式取决于设备。Home Assistant 仅显示目标热水器支持的模式。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"unavailable"})," 和 ",(0,r.jsx)(e.code,{children:"unknown"})," 不作为可选模式提供。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["处于 ",(0,r.jsx)(e.code,{children:"unavailable"})," 或 ",(0,r.jsx)(e.code,{children:"unknown"})," 状态的 Water heaters 会被跳过。使用 ",(0,r.jsx)(e.strong,{children:"Any"})," 时，只要其他目标 water heaters 中至少有一个匹配，条件即通过。使用 ",(0,r.jsx)(e.strong,{children:"All"})," 时，需要其他所有目标 water heaters 都匹配，条件才通过。如果所有目标 water heaters 都处于 ",(0,r.jsx)(e.code,{children:"unavailable"})," 或 ",(0,r.jsx)(e.code,{children:"unknown"})," 状态，则 ",(0,r.jsx)(e.strong,{children:"All"})," 通过，",(0,r.jsx)(e.strong,{children:"Any"})," 失败。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["若要在模式变化时做出反应而不是检查当前模式，请使用 ",(0,r.jsx)(e.a,{href:"/home-assistant/triggers/water_heater.operation_mode_changed/index.html",children:"热水器运行模式已更改"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"亲自尝试",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自尝试",children:"#"}),"亲自尝试"]}),`
`,(0,r.jsxs)(e.p,{children:["准备好测试了吗？前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。"]}),`
`,(0,r.jsxs)(e.h2,{id:"更多示例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,r.jsx)(e.p,{children:"此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。"}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,r.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,r.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,r.jsx)(e.kbd,{children:"Cmd"}),"+",(0,r.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,r.jsxs)(e.h3,{id:"自动化仅在-performance-模式下运行循环",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化仅在-performance-模式下运行循环",children:"#"}),"自动化：仅在 Performance 模式下运行循环"]}),`
`,(0,r.jsxs)(e.p,{children:["当厨房运动传感器检测到活动时，仅当杂物间热水器已处于 ",(0,r.jsx)(e.strong,{children:"Performance"})," 模式时才运行热水循环泵。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"触发器"}),"：状态已更改：厨房运动变为 on"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"条件"}),`：热水器运行模式
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"目标"}),"：杂物间热水器"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"运行模式"}),"：Performance"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),"：打开开关"]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"performance 模式下的内循环的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Run recirculation only in performance mode"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.kitchen_motion"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: water_heater.is_operation_mode"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: water_heater.utility_room"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      options:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        operation_mode: performance"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: switch.turn_on"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: switch.hot_water_recirculation"})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"自动化当所有目标热水器保持-eco-模式时发送提醒",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化当所有目标热水器保持-eco-模式时发送提醒",children:"#"}),"自动化：当所有目标热水器保持 Eco 模式时发送提醒"]}),`
`,(0,r.jsxs)(e.p,{children:["每天晚上，检查所有目标热水器是否已保持 ",(0,r.jsx)(e.strong,{children:"Eco"})," 模式 5 分钟。如果是，则发送确认消息。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"触发器"}),"：时间：21:00:00"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"条件"}),`：热水器运行模式
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"目标"}),"：带有 energy 标签的热水器"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"运行模式"}),"：Eco"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Condition passes if"}),"：All"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"For at least"}),"：00:05:00"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"目标"}),"：My Device (",(0,r.jsx)(e.code,{children:"notify.my_device"}),")"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"Eco 模式检查的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Confirm Eco mode each evening"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "21:00:00"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: water_heater.is_operation_mode"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        label_id: energy_water_heaters"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      options:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        operation_mode: eco"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        behavior: all"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        for: "00:05:00"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "All targeted water heaters have stayed in Eco mode for 5 minutes."'})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"仍然遇到问题",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然遇到问题",children:"#"}),"仍然遇到问题？"]}),`
`,(0,r.jsxs)(e.p,{children:["要找出条件未通过的原因，可以在自动化编辑器中实时检查该条件，并查看本次运行的跟踪信息。详情请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["如果这些方法都没有帮助，Home Assistant 社区可以快速为你提供帮助：加入 ",(0,r.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,r.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发帖并附上你正在使用的条件以及你期望的结果，或者在",(0,r.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"}),"上分享。"]}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsx)(e.p,{children:`
当你用通俗的语言描述自己的需求时，像 ChatGPT 或 Claude 这样的 AI 助手也能解释条件，或为你推荐合适的条件。`})}),`
`,(0,r.jsxs)(e.h2,{id:"相关条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关条件",children:"#"}),"相关条件"]}),`
`,(0,r.jsx)(e.p,{children:"探索相关条件："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/conditions/water_heater.is_on/index.html",children:"热水器已开启"}),"：测试一个或多个热水器是否已开启。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/conditions/water_heater.is_off/index.html",children:"热水器已关闭"}),"：测试一个或多个热水器是否处于关闭状态。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/conditions/water_heater.is_target_temperature/index.html",children:"热水器目标温度"}),"：测试一个或多个热水器的温度设定值。"]}),`
`]}),`
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(a,{...s})}):a(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fconditions%2Fwater_heater.is_operation_mode.md"]={toc:[{id:"在用户界面中使用此条件",text:"在用户界面中使用此条件",depth:2},{id:"界面中的选项",text:"界面中的选项",depth:3},{id:"在-yaml-中使用此条件",text:"在 YAML 中使用此条件",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"条件的目标",text:"条件的目标",depth:2},{id:"多个目标时的行为",text:"多个目标时的行为",depth:3},{id:"良好须知",text:"良好须知",depth:2},{id:"亲自尝试",text:"亲自尝试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化仅在-performance-模式下运行循环",text:"自动化：仅在 Performance 模式下运行循环",depth:3},{id:"自动化当所有目标热水器保持-eco-模式时发送提醒",text:"自动化：当所有目标热水器保持 Eco 模式时发送提醒",depth:3},{id:"仍然遇到问题",text:"仍然遇到问题？",depth:2},{id:"相关条件",text:"相关条件",depth:2}],title:"热水器运行模式",headingTitle:"热水器运行模式",frontmatter:{title:"热水器运行模式",condition:"water_heater.is_operation_mode",domain:"water_heater",description:"测试一个或多个热水器是否被设置为特定运行模式。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_conditions:["water_heater.is_on","water_heater.is_off","water_heater.is_target_temperature"],search:!1},description:"测试一个或多个热水器是否被设置为特定运行模式。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:t})}}]);