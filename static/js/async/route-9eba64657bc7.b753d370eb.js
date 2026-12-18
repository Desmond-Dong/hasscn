"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["aww"],{xS4(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l"),l=i.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"计时器处于空闲状态",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#计时器处于空闲状态",children:"#"}),"计时器处于空闲状态"]}),`
`,(0,n.jsxs)(e.p,{children:["当计时器未在运行时，",(0,n.jsx)(e.strong,{children:"计时器处于空闲状态"}),"（Timer is idle）条件通过。当自动化应仅在计时器尚未启动、已完成或已被取消时才继续执行时，可以使用此条件。"]}),`
`,(0,n.jsxs)(e.h2,{id:"在用户界面中使用此条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在用户界面中使用此条件",children:"#"}),"在用户界面中使用此条件"]}),`
`,(0,n.jsx)(e.p,{children:"如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。"}),`
`,(0,n.jsx)(e.p,{children:"要在自动化中使用此条件："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["打开现有的自动化，或选择 ",(0,n.jsx)(e.strong,{children:"创建自动化"})," > ",(0,n.jsx)(e.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"并且如果"})," 部分，选择 ",(0,n.jsx)(e.strong,{children:"添加条件"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择要检查的内容。在 ",(0,n.jsx)(e.strong,{children:"按目标"})," 下（参见",(0,n.jsx)(e.a,{href:"#targets",children:"目标"}),"），选择要检查的计时器。你也可以选择区域、楼层、设备或标签。"]}),`
`,(0,n.jsxs)(e.li,{children:["在为该目标显示的条件中，选择 ",(0,n.jsx)(e.strong,{children:"计时器处于空闲状态"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"条件通过条件"})," 下（参见",(0,n.jsx)(e.a,{href:"#behavior-with-multiple-targets",children:"行为"}),"），选择 ",(0,n.jsx)(e.strong,{children:"任意"})," 或 ",(0,n.jsx)(e.strong,{children:"全部"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"至少持续"})," 下，设置计时器必须保持空闲多长时间条件才通过。保持默认值则仅检查当前状态。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"用户界面中的选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用户界面中的选项",children:"#"}),"用户界面中的选项"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Condition passes if"})}),"：当目标为多个计时器时，控制结果的组合方式。选择 ",(0,n.jsx)(e.strong,{children:"任意"})," 表示只要至少一个目标计时器处于空闲状态即通过，或选择 ",(0,n.jsx)(e.strong,{children:"全部"})," 表示仅当所有目标计时器都处于空闲状态时才通过。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"For at least"})}),"：计时器必须保持空闲多长时间条件才通过。默认为 ",(0,n.jsx)(e.code,{children:"00:00:00"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"在-yaml-中使用此条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此条件",children:"#"}),"在 YAML 中使用此条件"]}),`
`,(0,n.jsxs)(e.p,{children:["如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"Automations in YAML"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["在 YAML 中，将此条件特有的设置放在 ",(0,n.jsx)(e.code,{children:"options"})," 下。如果条件使用了 ",(0,n.jsx)(e.code,{children:"target"}),"，请保留它，而 ",(0,n.jsx)(e.code,{children:"alias"})," 和 ",(0,n.jsx)(e.code,{children:"enabled"})," 等通用设置则放在顶层，与 ",(0,n.jsx)(e.code,{children:"condition"})," 并列。"]}),`
`,(0,n.jsxs)(e.p,{children:["在 YAML 中，此条件写作 ",(0,n.jsx)(e.code,{children:"timer.is_idle"}),"。一个基本示例如下："]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  condition: timer.is_idle"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: timer.guest_room"})})]})})}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["当 ",(0,n.jsx)(e.code,{children:"timer.guest_room"})," 处于空闲状态时，此条件通过。"]}),`
`,(0,n.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"behavior"})}),"（",(0,n.jsx)(e.code,{children:"string"}),"，可选，默认 ",(0,n.jsx)(e.code,{children:"any"}),"）：当目标为多个计时器时，控制结果的组合方式。接受 ",(0,n.jsx)(e.code,{children:"all"})," 或 ",(0,n.jsx)(e.code,{children:"any"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"for"})}),"（",(0,n.jsx)(e.code,{children:"[string, integer, map]"}),"，可选，默认 ",(0,n.jsx)(e.code,{children:"00:00:00"}),"）：计时器必须保持空闲多长时间条件才通过。接受 ",(0,n.jsx)(e.code,{children:"HH:MM:SS"})," 格式的时长字符串。有关所有可接受格式的列表，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/durations/index.html",children:"自动化和脚本中的时长"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{id:"targets"}),`
`,(0,n.jsx)(e.a,{id:"targets-of-the-condition"})]}),`
`,(0,n.jsxs)(e.h2,{id:"条件的目标",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#条件的目标",children:"#"}),"条件的目标"]}),`
`,(0,n.jsx)(e.p,{children:"此条件需要一个目标。目标是 Home Assistant 将要检查的对象。您可以将条件指向单个 实体、设备、区域、楼层或标签，Home Assistant 将评估该目标背后的每个匹配的 timer 实体。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"实体"}),"：一个特定的 timer 实体，例如 ",(0,n.jsx)(e.code,{children:"{{ target_example }}"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"设备"}),"：属于某个设备的每个 timer 实体。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"区域"}),"：某个房间或区域中的每个 timer 实体。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"楼层"}),"：某个楼层上的每个 timer 实体。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"标签"}),"：共享某个标签的每个 timer 实体。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"您还可以在一个条件中选择不同的目标类型。例如，您可以在同一条件中添加一个特定实体和一个区域作为目标，以便同时检查两者。"}),`
`,(0,n.jsxs)(e.p,{children:["要了解 Home Assistant 为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/targets/index.html",children:"自动化目标"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["要排除其中某些实体，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/targets/index.html#excluding-targets",children:"排除目标"}),"。例如，您可以排除某个区域中的一个 timer 实体。"]}),`
`,(0,n.jsxs)(e.h3,{id:"多个目标时的行为",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#多个目标时的行为",children:"#"}),"多个目标时的行为"]}),`
`,(0,n.jsxs)(e.p,{children:["当你的目标包含多个实体（或选择了一个包含多个实体的区域、楼层或标签）时，",(0,n.jsx)(e.strong,{children:"条件通过方式"}),"选项控制结果的组合方式："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"任意"}),'（默认）：只要至少一个目标实体匹配，条件即通过。例如，如果你检查三个烟雾传感器，而其中只有一个检测到烟雾，条件仍然通过。这对于"房子里任何地方有烟雾吗？"之类的问题很有用。']}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"全部"}),'：只有当所有目标实体都匹配时，条件才通过。例如，如果你检查同样的三个烟雾传感器，只有当三个传感器都报告正常时，条件才会通过。这对于"现在整个房子都安全了吗？"之类的检查很有用，这样当仍有一个房间存在读数时，你的自动化就不会发出解除警报的信号。']}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"了解更多",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#了解更多",children:"#"}),"了解更多"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"当计时器尚未启动、已完成或已被取消时，它处于空闲状态。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["处于 ",(0,n.jsx)(e.code,{children:"unavailable"})," 或 ",(0,n.jsx)(e.code,{children:"unknown"})," 状态的 Timers 会被跳过。使用 ",(0,n.jsx)(e.strong,{children:"Any"})," 时，只要其他目标 timers 中至少有一个匹配，条件即通过。使用 ",(0,n.jsx)(e.strong,{children:"All"})," 时，需要其他所有目标 timers 都匹配，条件才通过。如果所有目标 timers 都处于 ",(0,n.jsx)(e.code,{children:"unavailable"})," 或 ",(0,n.jsx)(e.code,{children:"unknown"})," 状态，则 ",(0,n.jsx)(e.strong,{children:"All"})," 通过，",(0,n.jsx)(e.strong,{children:"Any"})," 失败。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"亲自尝试",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自尝试",children:"#"}),"亲自尝试"]}),`
`,(0,n.jsxs)(e.p,{children:["准备好测试了吗？前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。"]}),`
`,(0,n.jsxs)(e.h2,{id:"更多示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,n.jsx)(e.p,{children:"此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。"}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(e.kbd,{children:"Cmd"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(e.h3,{id:"自动化仅在计时器空闲时打开客房灯",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化仅在计时器空闲时打开客房灯",children:"#"}),"自动化：仅在计时器空闲时打开客房灯"]}),`
`,(0,n.jsx)(e.p,{children:"如果客房计时器尚未运行，你可以安全地启动一个新的定时照明流程。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),"：时间：19:00"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"条件"}),`：计时器处于空闲状态
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：客房计时器"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"条件通过条件"}),"：任意"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),"：打开灯"]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"在打开灯之前检查计时器是否处于空闲状态的 YAML 示例"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Turn on the guest room light only if the timer is idle"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "19:00:00"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: timer.is_idle"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: timer.guest_room"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: light.turn_on"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: light.guest_room"})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"自动化仅在离家计时器空闲时布防警报",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化仅在离家计时器空闲时布防警报",children:"#"}),"自动化：仅在离家计时器空闲时布防警报"]}),`
`,(0,n.jsx)(e.p,{children:"使用此条件可避免在离家计时器仍在运行时布防警报。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),`：离开地理位置区域
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：Alex"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"地理位置区域"}),"：Home"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"条件"}),`：计时器处于空闲状态
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：离家计时器"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"条件通过条件"}),"：任意"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：离家模式布防警报
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：Home 警报"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"在布防警报之前检查离家计时器是否处于空闲状态的 YAML 示例"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Arm the alarm only if the departure timer is idle"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: zone.left"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: person.alex"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      options:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        zone: zone.home"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: timer.is_idle"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: timer.departure"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: alarm_control_panel.alarm_arm_away"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: alarm_control_panel.home"})})]})})}),`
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
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/conditions/timer.is_active/index.html",children:"计时器处于活动状态"}),"：测试一个或多个计时器是否处于活动状态。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/conditions/timer.is_paused/index.html",children:"计时器已暂停"}),"：测试一个或多个计时器是否处于暂停状态。"]}),`
`]}),`
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(a,{...s})}):a(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fconditions%2Ftimer.is_idle.md"]={toc:[{id:"在用户界面中使用此条件",text:"在用户界面中使用此条件",depth:2},{id:"用户界面中的选项",text:"用户界面中的选项",depth:3},{id:"在-yaml-中使用此条件",text:"在 YAML 中使用此条件",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"条件的目标",text:"条件的目标",depth:2},{id:"多个目标时的行为",text:"多个目标时的行为",depth:3},{id:"了解更多",text:"了解更多",depth:2},{id:"亲自尝试",text:"亲自尝试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化仅在计时器空闲时打开客房灯",text:"自动化：仅在计时器空闲时打开客房灯",depth:3},{id:"自动化仅在离家计时器空闲时布防警报",text:"自动化：仅在离家计时器空闲时布防警报",depth:3},{id:"仍然遇到问题",text:"仍然遇到问题？",depth:2},{id:"相关条件",text:"相关条件",depth:2}],title:"计时器处于空闲状态",headingTitle:"计时器处于空闲状态",frontmatter:{title:"计时器处于空闲状态",condition:"timer.is_idle",domain:"timer",description:"测试一个或多个计时器是否处于空闲状态。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_conditions:["timer.is_active","timer.is_paused"],search:!1},description:"测试一个或多个计时器是否处于空闲状态。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:t})}}]);