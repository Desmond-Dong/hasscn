"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["1xp"],{Bg(e,s,n){n.N(s);var i=n.r("X1"),r=n.r("l"),l=n.r("A");function d(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"更新每日限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新每日限制",children:"#"}),"更新每日限制"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"更新每日限制"}),"动作会更新指定设备上一周中特定日期的游戏时间和就寝限制。"]}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"您已使用管理员账户登录。只有管理员才能运行此动作。"}),`
`,(0,i.jsxs)(s.li,{children:["设备的限制模式已设置为",(0,i.jsx)(s.strong,{children:"每天不同"}),"。只有在此模式下才能更新每日限制。"]}),`
`]}),`
`,(0,i.jsxs)(l.P,{type:"important",title:"Important",children:[(0,i.jsx)(s.p,{children:`
调用此动作会覆盖指定日期现有的每日配置：`}),(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["任何省略的限制设置（",(0,i.jsx)(s.code,{children:"max_play_time"})," 或 ",(0,i.jsx)(s.code,{children:"bedtime_start"}),"/",(0,i.jsx)(s.code,{children:"bedtime_end"}),"）在该日期将被禁用。例如，要调整 ",(0,i.jsx)(s.code,{children:"max_play_time"})," 同时保留现有的就寝时间安排，您必须在同一次调用中同时提供 ",(0,i.jsx)(s.code,{children:"bedtime_start"})," 和 ",(0,i.jsx)(s.code,{children:"bedtime_end"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["要禁用特定日期的所有限制，只需提供 ",(0,i.jsx)(s.code,{children:"device_id"})," 和 ",(0,i.jsx)(s.code,{children:"day_of_week"}),`。
:::`]}),`
`]}),(0,i.jsxs)(s.p,{children:["此动作不支持目标。在用户界面中，系统不会提示您选择区域、实体或标签。而是通过",(0,i.jsx)(s.strong,{children:"设备"}),"选项选择要更新限制的 Nintendo Switch。"]}),(0,i.jsxs)(s.h2,{id:"从用户界面使用此动作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),(0,i.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),(0,i.jsx)(s.p,{children:"要从自动化或脚本中更新每日限制："}),(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["打开现有的自动化或脚本，或选择",(0,i.jsx)(s.strong,{children:"创建自动化"})," > ",(0,i.jsx)(s.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果您正在设置新的自动化，请在",(0,i.jsx)(s.strong,{children:"当"}),"部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,i.jsxs)(s.li,{children:["在",(0,i.jsx)(s.strong,{children:"然后执行"}),"部分，选择",(0,i.jsx)(s.strong,{children:"添加动作"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在搜索框中搜索并选择 ",(0,i.jsx)(s.strong,{children:"Nintendo Switch parental controls: Update daily restrictions"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择",(0,i.jsx)(s.strong,{children:"设备"}),"，选择",(0,i.jsx)(s.strong,{children:"星期几"}),"，并根据需要配置游戏时间或就寝限制。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择",(0,i.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),(0,i.jsxs)(s.h3,{id:"用户界面中的选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用户界面中的选项",children:"#"}),"用户界面中的选项"]}),(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Device"})}),"：要更新每日限制的 Nintendo Switch。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Day of the week"})}),"：要更新限制的星期几（",(0,i.jsx)(s.code,{children:"monday"}),"、",(0,i.jsx)(s.code,{children:"tuesday"}),"、",(0,i.jsx)(s.code,{children:"wednesday"}),"、",(0,i.jsx)(s.code,{children:"thursday"}),"、",(0,i.jsx)(s.code,{children:"friday"}),"、",(0,i.jsx)(s.code,{children:"saturday"})," 或 ",(0,i.jsx)(s.code,{children:"sunday"}),"）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Max playtime"})}),"：此日期允许的最大游戏时间（分钟）（介于 0 和 360 之间）。省略则禁用此日期的游戏时间限制。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Bedtime start"})}),"：就寝限制开始的时间（必须介于 16:00 和 23:00 之间，或 00:00）。必须同时提供就寝开始和就寝结束时间才能启用就寝限制。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Bedtime end"})}),"：允许开始游戏的时间（必须介于 05:00 和 09:00 之间）。必须同时提供就寝开始和就寝结束时间才能启用就寝限制。"]}),`
`]}),(0,i.jsxs)(s.h2,{id:"在-yaml-中使用此动作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),(0,i.jsxs)(s.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,i.jsx)(s.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),(0,i.jsxs)(s.p,{children:["在 YAML 中，此动作引用为 ",(0,i.jsx)(s.code,{children:"nintendo_parental_controls.update_daily_restrictions"}),"。一个基本示例如下："]}),(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: nintendo_parental_controls.update_daily_restrictions"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    device_id: 1b4a46c6d0f3406c80d275f5b0c6483b"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    day_of_week: "friday"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    max_play_time: 120"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    bedtime_start: "21:00:00"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    bedtime_end: "07:00:00"'})})]})})})]}),(0,i.jsx)(s.p,{children:"这会更新所选 Nintendo Switch 上周五的限制。"}),(0,i.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"device_id"})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，必需）：要更新每日限制的设备的 ID。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"day_of_week"})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，必需）：要更新限制的星期几（",(0,i.jsx)(s.code,{children:"monday"}),"、",(0,i.jsx)(s.code,{children:"tuesday"}),"、",(0,i.jsx)(s.code,{children:"wednesday"}),"、",(0,i.jsx)(s.code,{children:"thursday"}),"、",(0,i.jsx)(s.code,{children:"friday"}),"、",(0,i.jsx)(s.code,{children:"saturday"})," 或 ",(0,i.jsx)(s.code,{children:"sunday"}),"）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"max_play_time"})}),"（",(0,i.jsx)(s.code,{children:"integer"}),"，可选）：此日期允许的最大游戏时间（分钟）（介于 0 和 360 之间）。省略则禁用此日期的游戏时间限制。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"bedtime_start"})}),"（",(0,i.jsx)(s.code,{children:"time"}),"，可选）：就寝限制开始的时间（必须介于 16:00 和 23:00 之间，或 00:00）。必须同时提供 ",(0,i.jsx)(s.code,{children:"bedtime_start"})," 和 ",(0,i.jsx)(s.code,{children:"bedtime_end"})," 才能启用就寝限制。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"bedtime_end"})}),"（",(0,i.jsx)(s.code,{children:"time"}),"，可选）：允许开始游戏的时间（必须介于 05:00 和 09:00 之间）。必须同时提供 ",(0,i.jsx)(s.code,{children:"bedtime_start"})," 和 ",(0,i.jsx)(s.code,{children:"bedtime_end"})," 才能启用就寝限制。"]}),`
`]}),(0,i.jsxs)(s.h2,{id:"亲自试一试",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自试一试",children:"#"}),"亲自试一试"]}),(0,i.jsxs)(s.p,{children:["准备好测试了吗？打开 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，搜索此动作，填写各字段，然后选择 ",(0,i.jsx)(s.strong,{children:"执行动作"}),"。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。"]}),(0,i.jsxs)(s.h2,{id:"更多示例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),(0,i.jsx)(s.p,{children:"此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。"}),(0,i.jsxs)(s.p,{children:[`:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(s.kbd,{children:"Cmd"}),"+",(0,i.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})]}),`
`,(0,i.jsxs)(s.h3,{id:"自动化调整周末的游戏时间和就寝时间",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化调整周末的游戏时间和就寝时间",children:"#"}),"自动化：调整周末的游戏时间和就寝时间"]}),`
`,(0,i.jsx)(s.p,{children:"此自动化在周五更新每日限制，以允许周末有更多游戏时间和更晚的就寝时间。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"触发器：周五早上 06:00"}),`
`,(0,i.jsxs)(s.li,{children:[`动作：更新 Nintendo Switch 上的每日限制
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"设备：孩子的 Nintendo Switch"}),`
`,(0,i.jsxs)(s.li,{children:["星期几：",(0,i.jsx)(s.code,{children:"saturday"})]}),`
`,(0,i.jsxs)(s.li,{children:["最大游戏时间：",(0,i.jsx)(s.code,{children:"180"})]}),`
`,(0,i.jsxs)(s.li,{children:["就寝开始：",(0,i.jsx)(s.code,{children:"22:00:00"})]}),`
`,(0,i.jsxs)(s.li,{children:["就寝结束：",(0,i.jsx)(s.code,{children:"08:00:00"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`动作：更新 Nintendo Switch 上的每日限制
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"设备：孩子的 Nintendo Switch"}),`
`,(0,i.jsxs)(s.li,{children:["星期几：",(0,i.jsx)(s.code,{children:"sunday"})]}),`
`,(0,i.jsxs)(s.li,{children:["最大游戏时间：",(0,i.jsx)(s.code,{children:"180"})]}),`
`,(0,i.jsxs)(s.li,{children:["就寝开始：",(0,i.jsx)(s.code,{children:"22:00:00"})]}),`
`,(0,i.jsxs)(s.li,{children:["就寝结束：",(0,i.jsx)(s.code,{children:"08:00:00"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"查看 YAML 示例"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Set weekend playtime on Friday"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "06:00:00"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: time"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      weekday:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - fri"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: nintendo_parental_controls.update_daily_restrictions"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        device_id: 1b4a46c6d0f3406c80d275f5b0c6483b"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        day_of_week: "saturday"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        max_play_time: 180"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        bedtime_start: "22:00:00"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        bedtime_end: "08:00:00"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: nintendo_parental_controls.update_daily_restrictions"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        device_id: 1b4a46c6d0f3406c80d275f5b0c6483b"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        day_of_week: "sunday"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        max_play_time: 180"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        bedtime_start: "22:00:00"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        bedtime_end: "08:00:00"'})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"仍然卡住了",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,i.jsxs)(s.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,i.jsx)(s.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,i.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,i.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,i.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(d,{...e})}):d(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fnintendo_parental_controls.update_daily_restrictions.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"用户界面中的选项",text:"用户界面中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"亲自试一试",text:"亲自试一试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化调整周末的游戏时间和就寝时间",text:"自动化：调整周末的游戏时间和就寝时间",depth:3},{id:"仍然卡住了",text:"仍然卡住了？",depth:2}],title:"更新每日限制",headingTitle:"更新每日限制",frontmatter:{title:"更新每日限制",action:"nintendo_parental_controls.update_daily_restrictions",domain:"nintendo_parental_controls",description:"更新所选 Nintendo Switch 上一周中特定日期的限制。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"更新所选 Nintendo Switch 上一周中特定日期的限制。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:a})}}]);