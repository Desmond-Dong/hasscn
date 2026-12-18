"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["1n5"],{ZB(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l"),l=i.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"恒温器-hvac-模式",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#恒温器-hvac-模式",children:"#"}),"恒温器 HVAC 模式"]}),`
`,(0,n.jsxs)(e.p,{children:["当恒温器实体设置为特定的 HVAC 模式时，",(0,n.jsx)(e.strong,{children:"恒温器 HVAC 模式"}),"条件即通过。HVAC 模式控制恒温器的运行模式，通常包括",(0,n.jsx)(e.strong,{children:"关闭"}),"、",(0,n.jsx)(e.strong,{children:"制热"}),"、",(0,n.jsx)(e.strong,{children:"制冷"}),"、",(0,n.jsx)(e.strong,{children:"制热/制冷"}),"、",(0,n.jsx)(e.strong,{children:"除湿"}),"、",(0,n.jsx)(e.strong,{children:"仅送风"}),"和",(0,n.jsx)(e.strong,{children:"自动"}),"，但具体可用的模式取决于你的设备。使用",(0,n.jsx)(e.strong,{children:"恒温器 HVAC 模式"}),"可以让自动化仅在恒温器设置为特定模式时运行，例如确保只有在制冷激活时才关闭百叶窗。"]}),`
`,(0,n.jsxs)(e.p,{children:["当你以多个恒温器为目标时，条件的",(0,n.jsx)(e.strong,{children:"条件通过如果"}),"选项控制检查如何合并结果。你可以要求任意一个目标恒温器处于所选模式，或要求所有恒温器都处于所选模式。"]}),`
`,(0,n.jsxs)(e.h2,{id:"在用户界面中使用此条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在用户界面中使用此条件",children:"#"}),"在用户界面中使用此条件"]}),`
`,(0,n.jsx)(e.p,{children:"如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。"}),`
`,(0,n.jsxs)(e.p,{children:["要在自动化中使用",(0,n.jsx)(e.strong,{children:"恒温器 HVAC 模式"}),"："]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["打开一个现有的自动化，或选择",(0,n.jsx)(e.strong,{children:"创建自动化"})," > ",(0,n.jsx)(e.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"并且如果"}),"部分中，选择",(0,n.jsx)(e.strong,{children:"添加条件"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择你想要检查的内容。在",(0,n.jsx)(e.strong,{children:"按目标"}),"下（参见",(0,n.jsx)(e.a,{href:"#targets",children:"目标"}),"），选择恒温器所在的区域（例如客厅或卧室）。你也可以选择设备、特定实体或标签。"]}),`
`,(0,n.jsxs)(e.li,{children:["从该目标显示的条件中，选择",(0,n.jsx)(e.strong,{children:"恒温器 HVAC 模式"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"HVAC 模式"}),"下，选择一个或多个要检查的模式。仅显示目标设备上可用的模式。典型模式包括",(0,n.jsx)(e.strong,{children:"关闭"}),"、",(0,n.jsx)(e.strong,{children:"制热"}),"、",(0,n.jsx)(e.strong,{children:"制冷"}),"、",(0,n.jsx)(e.strong,{children:"制热/制冷"}),"、",(0,n.jsx)(e.strong,{children:"自动"}),"、",(0,n.jsx)(e.strong,{children:"除湿"}),"和",(0,n.jsx)(e.strong,{children:"仅送风"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"条件通过如果"}),"下（参见",(0,n.jsx)(e.a,{href:"#behavior-with-multiple-targets",children:"行为"}),"），选择",(0,n.jsx)(e.strong,{children:"任意"}),"或",(0,n.jsx)(e.strong,{children:"全部"}),"，以控制当以多个恒温器为目标时检查的行为方式。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"至少持续"}),"下，设置恒温器必须在所选模式下保持多长时间，条件才会通过。将其保留为零即可立即通过。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"ui-中的选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ui-中的选项",children:"#"}),"UI 中的选项"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"HVAC mode"})}),"：要检查的 HVAC 模式。仅显示目标设备上可用的模式。典型模式包括",(0,n.jsx)(e.strong,{children:"关闭"}),"、",(0,n.jsx)(e.strong,{children:"制热"}),"、",(0,n.jsx)(e.strong,{children:"制冷"}),"、",(0,n.jsx)(e.strong,{children:"制热/制冷"}),"、",(0,n.jsx)(e.strong,{children:"自动"}),"、",(0,n.jsx)(e.strong,{children:"除湿"}),"和",(0,n.jsx)(e.strong,{children:"仅送风"}),"，但具体模式取决于你的设备。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Condition passes if"})}),"：当以多个恒温器为目标时，控制结果如何合并。选择",(0,n.jsx)(e.strong,{children:"任意"}),"，则只要至少一个目标恒温器处于所选模式即通过；选择",(0,n.jsx)(e.strong,{children:"全部"}),"，则仅当所有目标恒温器都处于所选模式时才通过。默认为",(0,n.jsx)(e.strong,{children:"任意"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"For at least"})}),"：恒温器必须在所选模式下连续保持多长时间，条件才会通过。默认为零（立即通过）。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"在-yaml-中使用此条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此条件",children:"#"}),"在 YAML 中使用此条件"]}),`
`,(0,n.jsxs)(e.p,{children:["如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"Automations in YAML"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["在 YAML 中，将此条件特有的设置放在 ",(0,n.jsx)(e.code,{children:"options"})," 下。如果条件使用了 ",(0,n.jsx)(e.code,{children:"target"}),"，请保留它，而 ",(0,n.jsx)(e.code,{children:"alias"})," 和 ",(0,n.jsx)(e.code,{children:"enabled"})," 等通用设置则放在顶层，与 ",(0,n.jsx)(e.code,{children:"condition"})," 并列。"]}),`
`,(0,n.jsxs)(e.p,{children:["在 YAML 中，",(0,n.jsx)(e.strong,{children:"恒温器 HVAC 模式"}),"被称为 ",(0,n.jsx)(e.code,{children:"climate.is_hvac_mode"}),"。一个基本示例如下："]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  condition: climate.is_hvac_mode"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: climate.living_room"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  options:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    hvac_mode: "cool"'})})]})})}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"当客厅恒温器当前设置为制冷模式时，此条件通过。"}),`
`,(0,n.jsx)(e.p,{children:"要检查多个模式中的任意一个："}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  condition: climate.is_hvac_mode"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: climate.living_room"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  options:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    hvac_mode:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      - "heat"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      - "heat_cool"'})})]})})}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"hvac_mode"})}),"（",(0,n.jsx)(e.code,{children:"[string, list]"}),"，必需）：要检查的 HVAC 模式。接受单个模式字符串或模式列表。典型模式包括 ",(0,n.jsx)(e.code,{children:"off"}),"、",(0,n.jsx)(e.code,{children:"heat"}),"、",(0,n.jsx)(e.code,{children:"cool"}),"、",(0,n.jsx)(e.code,{children:"heat_cool"}),"、",(0,n.jsx)(e.code,{children:"auto"}),"、",(0,n.jsx)(e.code,{children:"dry"})," 和 ",(0,n.jsx)(e.code,{children:"fan_only"}),"，但具体可用的模式取决于你的设备。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"behavior"})}),"（",(0,n.jsx)(e.code,{children:"string"}),"，可选，默认 ",(0,n.jsx)(e.code,{children:"any"}),"）：当以多个恒温器为目标时，控制结果如何合并。接受 ",(0,n.jsx)(e.code,{children:"all"})," 或 ",(0,n.jsx)(e.code,{children:"any"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"for"})}),"（",(0,n.jsx)(e.code,{children:"[string, integer, map]"}),"，可选，默认 ",(0,n.jsx)(e.code,{children:"00:00:00"}),"）：恒温器必须在所选模式下连续保持多长时间，条件才会通过。接受 ",(0,n.jsx)(e.code,{children:"HH:MM:SS"})," 格式的持续时间字符串。有关所有可接受格式的列表，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/durations/index.html",children:"自动化和脚本中的持续时间"}),"。"]}),`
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
`,(0,n.jsx)(e.li,{children:"可用的 HVAC 模式完全取决于设备。请查看恒温器的文档或 Home Assistant 中实体的属性，以了解支持哪些模式。"}),`
`,(0,n.jsx)(e.li,{children:"此条件检查的是恒温器当前设置的模式，而不是它是否正在主动制热或制冷。要检查恒温器当前正在执行的动作，请参阅下面的相关条件。"}),`
`,(0,n.jsxs)(e.li,{children:["要检查恒温器是否只是开启（任意活动模式）或关闭，请使用",(0,n.jsx)(e.a,{href:"/home-assistant/conditions/climate.is_on/index.html",children:"恒温器已开启"}),"或",(0,n.jsx)(e.a,{href:"/home-assistant/conditions/climate.is_off/index.html",children:"恒温器已关闭"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"亲自尝试",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自尝试",children:"#"}),"亲自尝试"]}),`
`,(0,n.jsxs)(e.p,{children:["准备好测试了吗？前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。"]}),`
`,(0,n.jsxs)(e.h2,{id:"更多示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,n.jsx)(e.p,{children:"此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。"}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(e.kbd,{children:"Cmd"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(e.h3,{id:"自动化在制冷激活时关闭百叶窗",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化在制冷激活时关闭百叶窗",children:"#"}),"自动化：在制冷激活时关闭百叶窗"]}),`
`,(0,n.jsx)(e.p,{children:"当白天室外温度升至 28°C 以上时，关闭客厅百叶窗以帮助空调，但仅当恒温器已设置为制冷模式时才执行。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),"：数值状态跨越阈值：室外温度高于 28°C"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"条件"}),"：太阳已升起"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"条件"}),`：恒温器 HVAC 模式
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"HVAC 模式"}),"：制冷"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：客厅恒温器"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),"：关闭窗帘"]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"在制冷时关闭百叶窗的 YAML 示例"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Close blinds when cooling in hot weather"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.outdoor_temperature"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      above: 28"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: sun.is_up"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: climate.is_hvac_mode"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: climate.living_room"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      options:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        hvac_mode: "cool"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: cover.close_cover"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: cover.living_room_blinds"})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"仍然遇到问题",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然遇到问题",children:"#"}),"仍然遇到问题？"]}),`
`,(0,n.jsxs)(e.p,{children:["要找出条件未通过的原因，可以在自动化编辑器中实时检查该条件，并查看本次运行的跟踪信息。详情请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["如果这些方法都没有帮助，Home Assistant 社区可以快速为你提供帮助：加入 ",(0,n.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,n.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发帖并附上你正在使用的条件以及你期望的结果，或者在",(0,n.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"}),"上分享。"]}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsx)(e.p,{children:`
当你用通俗的语言描述自己的需求时，像 ChatGPT 或 Claude 这样的 AI 助手也能解释条件，或为你推荐合适的条件。`})}),`
`,(0,n.jsxs)(e.h2,{id:"相关条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关条件",children:"#"}),"相关条件"]}),`
`,(0,n.jsx)(e.p,{children:"探索相关条件："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/conditions/climate.is_on/index.html",children:"恒温器已开启"}),"：测试一个或多个恒温器是否已开启。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/conditions/climate.is_off/index.html",children:"温控器已关闭"}),"：测试一个或多个温控器是否处于关闭状态。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/conditions/climate.is_heating/index.html",children:"温控器正在加热"}),"：测试一个或多个温控器是否正在加热。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/conditions/climate.is_cooling/index.html",children:"恒温器正在制冷"}),"：测试一个或多个恒温器是否正在制冷。"]}),`
`]}),`
`]})]})}function c(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(a,{...s})}):a(s)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Fconditions%2Fclimate.is_hvac_mode.md"]={toc:[{id:"在用户界面中使用此条件",text:"在用户界面中使用此条件",depth:2},{id:"ui-中的选项",text:"UI 中的选项",depth:3},{id:"在-yaml-中使用此条件",text:"在 YAML 中使用此条件",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"条件的目标",text:"条件的目标",depth:2},{id:"多个目标时的行为",text:"多个目标时的行为",depth:3},{id:"须知",text:"须知",depth:2},{id:"亲自尝试",text:"亲自尝试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化在制冷激活时关闭百叶窗",text:"自动化：在制冷激活时关闭百叶窗",depth:3},{id:"仍然遇到问题",text:"仍然遇到问题？",depth:2},{id:"相关条件",text:"相关条件",depth:2}],title:"恒温器 HVAC 模式",headingTitle:"恒温器 HVAC 模式",frontmatter:{title:"恒温器 HVAC 模式",condition:"climate.is_hvac_mode",domain:"climate",description:"测试一个或多个恒温器是否设置为特定的 HVAC 模式。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_conditions:["climate.is_on","climate.is_off","climate.is_heating","climate.is_cooling"],search:!1},description:"测试一个或多个恒温器是否设置为特定的 HVAC 模式。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:c})}}]);