"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["3mo"],{pJ(s,e,n){n.N(e);var r=n.r("X1"),i=n.r("l"),a=n.r("A");function l(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"降低风扇转速",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#降低风扇转速",children:"#"}),"降低风扇转速"]}),`
`,(0,r.jsxs)(e.p,{children:["当您想要更柔和的风量而不必指定确切的最终值时，",(0,r.jsx)(e.strong,{children:"降低风扇转速"}),"动作非常有用。您可以用它将风扇转速降低一档，或降低您选择的百分比。"]}),`
`,(0,r.jsxs)(e.h2,{id:"从用户界面使用此动作",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,r.jsx)(e.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,r.jsx)(e.p,{children:"要在自动化或脚本中使用此动作："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["打开现有的自动化或脚本，或选择 ",(0,r.jsx)(e.strong,{children:"创建自动化"})," > ",(0,r.jsx)(e.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果您正在创建自动化，请在 ",(0,r.jsx)(e.strong,{children:"当"})," 部分添加触发器。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"那么执行"})," 部分，选择 ",(0,r.jsx)(e.strong,{children:"添加动作"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择您要控制的对象。在 ",(0,r.jsx)(e.strong,{children:"按目标"})," 下（参见",(0,r.jsx)(e.a,{href:"#targets",children:"目标"}),"），选择您要控制的风扇。您也可以选择区域、楼层、设备或标签。"]}),`
`,(0,r.jsxs)(e.li,{children:["在该目标显示的动作中，选择 ",(0,r.jsx)(e.strong,{children:"降低风扇转速"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["可选：在 ",(0,r.jsx)(e.strong,{children:"递减量"})," 下，设置转速应降低多少。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"用户界面中的选项",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用户界面中的选项",children:"#"}),"用户界面中的选项"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Decrement"})}),"（可选）：转速应降低多少，以百分比表示。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"在-yaml-中使用此动作",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,r.jsxs)(e.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,r.jsx)(e.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["在 YAML 中，此动作写作 ",(0,r.jsx)(e.code,{children:"fan.decrease_speed"}),"。一个基本示例如下："]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: fan.decrease_speed"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: fan.bedroom"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    percentage_step: 15"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["这会将 ",(0,r.jsx)(e.code,{children:"fan.bedroom"})," 的转速降低 15%。"]}),`
`,(0,r.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"percentage_step"})}),"（",(0,r.jsx)(e.code,{children:"integer"}),"，可选）：转速应降低多少，以百分比表示。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{id:"targets"}),`
`,(0,r.jsx)(e.a,{id:"targets-of-the-action"})]}),`
`,(0,r.jsxs)(e.h2,{id:"动作的目标",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作的目标",children:"#"}),"动作的目标"]}),`
`,(0,r.jsx)(e.p,{children:"此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 fan 实体 运行动作。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"实体"}),"：一个特定的 fan 实体，例如 ",(0,r.jsx)(e.code,{children:"{{ target_example }}"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"设备"}),"：属于某设备的所有 fan 实体。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"区域"}),"：某个房间或区域中的所有 fan 实体。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"楼层"}),"：某个楼层上的所有 fan 实体。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"标签"}),"：共享某个标签的所有 fan 实体。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。"}),`
`,(0,r.jsxs)(e.p,{children:["要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/targets/index.html",children:"自动化目标"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["要排除其中某些实体，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/targets/index.html#excluding-targets",children:"排除目标"}),"。例如，你可以排除某个区域中的一个 fan 实体。"]}),`
`,(0,r.jsxs)(e.h2,{id:"了解更多",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#了解更多",children:"#"}),"了解更多"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"此动作仅适用于支持转速控制的风扇。"}),`
`,(0,r.jsxs)(e.li,{children:["如果将 ",(0,r.jsx)(e.strong,{children:"递减量"})," 留空，则由集成决定步长。"]}),`
`,(0,r.jsxs)(e.li,{children:["若要设置确切的转速，请使用",(0,r.jsx)(e.a,{href:"/home-assistant/actions/fan.set_percentage/index.html",children:"设置风扇转速"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"亲自试一试",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自试一试",children:"#"}),"亲自试一试"]}),`
`,(0,r.jsxs)(e.p,{children:["准备好测试了吗？打开 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，搜索此动作，填写各字段，然后选择 ",(0,r.jsx)(e.strong,{children:"执行动作"}),"。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。"]}),`
`,(0,r.jsxs)(e.h2,{id:"更多示例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,r.jsx)(e.p,{children:"此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。"}),`
`,(0,r.jsx)(a.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,r.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,r.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,r.jsx)(e.kbd,{children:"Cmd"}),"+",(0,r.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,r.jsxs)(e.h3,{id:"自动化在入睡之前降低卧室风扇转速",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化在入睡之前降低卧室风扇转速",children:"#"}),"自动化：在入睡之前降低卧室风扇转速"]}),`
`,(0,r.jsx)(e.p,{children:"在夜幕降临后稍微减小风量。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"触发器"}),"：时间：23:00"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：降低风扇转速
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"目标"}),"：卧室风扇"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"递减量"}),"：",(0,r.jsx)(e.code,{children:"10"}),"%"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"让睡前风扇更安静的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Decrease bedroom fan speed at night"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "23:00:00"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: fan.decrease_speed"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: fan.bedroom"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        percentage_step: 10"})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"自动化日落后降低客厅风扇转速",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化日落后降低客厅风扇转速",children:"#"}),"自动化：日落后降低客厅风扇转速"]}),`
`,(0,r.jsx)(e.p,{children:"当天色转凉后，您可能只需要更柔和的风量。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"触发器"}),`：状态改变
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"实体"}),"：太阳"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"变为"}),"：地平线以下"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：降低风扇转速
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"目标"}),"：客厅风扇"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"递减量"}),"：",(0,r.jsx)(e.code,{children:"20"}),"%"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"日落时降低风扇转速的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Decrease living room fan after sunset"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sun.sun"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      to: below_horizon"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: fan.decrease_speed"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: fan.living_room"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        percentage_step: 20"})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"仍然卡住了",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,r.jsxs)(e.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,r.jsx)(e.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,r.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,r.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,r.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,r.jsx)(a.P,{type:"tip",title:"Tip",children:(0,r.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})}),`
`,(0,r.jsxs)(e.h2,{id:"相关动作",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关动作",children:"#"}),"相关动作"]}),`
`,(0,r.jsx)(e.p,{children:"探索相关动作："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/actions/fan.increase_speed/index.html",children:"提高风扇转速"}),"：提高风扇的转速。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/actions/fan.set_percentage/index.html",children:"设置风扇转速"}),"：设置风扇的转速。"]}),`
`]}),`
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(l,{...s})}):l(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Factions%2Ffan.decrease_speed.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"用户界面中的选项",text:"用户界面中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"动作的目标",text:"动作的目标",depth:2},{id:"了解更多",text:"了解更多",depth:2},{id:"亲自试一试",text:"亲自试一试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化在入睡之前降低卧室风扇转速",text:"自动化：在入睡之前降低卧室风扇转速",depth:3},{id:"自动化日落后降低客厅风扇转速",text:"自动化：日落后降低客厅风扇转速",depth:3},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"降低风扇转速",headingTitle:"降低风扇转速",frontmatter:{title:"降低风扇转速",action:"fan.decrease_speed",domain:"fan",description:"降低风扇的转速。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_actions:["fan.increase_speed","fan.set_percentage"],search:!1},description:"降低风扇的转速。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:t})}}]);