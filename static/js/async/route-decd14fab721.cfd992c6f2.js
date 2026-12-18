"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["9sc"],{Ld(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l"),l=i.r("A");function t(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"设置卷帘位置和倾斜角度",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置卷帘位置和倾斜角度",children:"#"}),"设置卷帘位置和倾斜角度"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"设置卷帘位置和倾斜角度"}),"动作通过单条命令将 Shelly 卷帘移动到目标位置和倾斜角度。由于两个值是一起发送的，卷帘会一次性移动到最终位置和倾斜角度，而不是依次处理两个调整。"]}),`
`,(0,n.jsx)(e.p,{children:"这对于百叶窗和其他带有叶片的卷帘非常有用，因为您通常希望同时设置卷帘的打开程度和叶片的角度。"}),`
`,(0,n.jsxs)(e.p,{children:["此动作仅适用于同时支持位置和倾斜角度的 Shelly 第二代及更新版本的卷帘，例如开启了",(0,n.jsx)(e.strong,{children:"叶片控制（Slat control）"}),"的 Shelly 2PM Gen3。要在您的设备上设置倾斜角度，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/shelly/index.html#cover-entities",children:"卷帘实体（Cover entities）"}),"。如果您的卷帘不支持倾斜角度，该动作将返回错误。"]}),`
`,(0,n.jsxs)(e.h2,{id:"从用户界面使用此动作",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,n.jsx)(e.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,n.jsx)(e.p,{children:"要在自动化或脚本中使用此动作："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["打开现有的自动化或脚本，或选择",(0,n.jsx)(e.strong,{children:"创建自动化"})," > ",(0,n.jsx)(e.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果您正在创建自动化，请在",(0,n.jsx)(e.strong,{children:"当（When）"}),"部分添加一个触发器。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"然后执行（Then do）"}),"部分，选择",(0,n.jsx)(e.strong,{children:"添加动作"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择您想要控制的对象。在",(0,n.jsx)(e.strong,{children:"按目标（By target）"}),"下（参见",(0,n.jsx)(e.a,{href:"#targets",children:"目标"}),"），选择您想要控制的卷帘。您也可以选择一个区域、楼层、设备或标签。"]}),`
`,(0,n.jsxs)(e.li,{children:["从该目标显示的动作中，选择",(0,n.jsx)(e.strong,{children:"设置卷帘位置和倾斜角度"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"位置（Position）"}),"和",(0,n.jsx)(e.strong,{children:"倾斜位置（Tilt position）"}),"下，设置您想要的值。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"界面中的选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#界面中的选项",children:"#"}),"界面中的选项"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Position"})}),"（必需）：卷帘的目标位置，取值范围为 0 到 100 百分比。0 表示关闭，100 表示完全打开。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Tilt position"})}),"（必需）：卷帘的目标倾斜位置，取值范围为 0 到 100 百分比。0 表示关闭，100 表示完全打开。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"在-yaml-中使用此动作",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,n.jsxs)(e.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,n.jsx)(e.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["在 YAML 中，此动作写作 ",(0,n.jsx)(e.code,{children:"shelly.set_cover_position_and_tilt"}),"。一个基本示例如下："]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: shelly.set_cover_position_and_tilt"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: cover.living_room_blind"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    position: 50"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    tilt_position: 20"})})]})})}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["这将通过单条命令将 ",(0,n.jsx)(e.code,{children:"cover.living_room_blind"})," 移动到 50% 打开，并将叶片倾斜到 20%。"]}),`
`,(0,n.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"position"})}),"（",(0,n.jsx)(e.code,{children:"integer"}),"，必需）：卷帘的目标位置，取值范围为 0 到 100 百分比。0 表示关闭，100 表示完全打开。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"tilt_position"})}),"（",(0,n.jsx)(e.code,{children:"integer"}),"，必需）：卷帘的目标倾斜位置，取值范围为 0 到 100 百分比。0 表示关闭，100 表示完全打开。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{id:"targets"}),`
`,(0,n.jsx)(e.a,{id:"targets-of-the-action"})]}),`
`,(0,n.jsxs)(e.h2,{id:"动作的目标",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作的目标",children:"#"}),"动作的目标"]}),`
`,(0,n.jsx)(e.p,{children:"此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 cover 实体 运行动作。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"实体"}),"：一个特定的 cover 实体，例如 ",(0,n.jsx)(e.code,{children:"{{ target_example }}"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"设备"}),"：属于某设备的所有 cover 实体。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"区域"}),"：某个房间或区域中的所有 cover 实体。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"楼层"}),"：某个楼层上的所有 cover 实体。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"标签"}),"：共享某个标签的所有 cover 实体。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。"}),`
`,(0,n.jsxs)(e.p,{children:["要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/targets/index.html",children:"自动化目标"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["要排除其中某些实体，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/targets/index.html#excluding-targets",children:"排除目标"}),"。例如，你可以排除某个区域中的一个 cover 实体。"]}),`
`,(0,n.jsxs)(e.h2,{id:"温馨提示",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#温馨提示",children:"#"}),"温馨提示"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"此动作仅适用于 Shelly 第二代及更新版本的设备。不支持第一代卷帘。"}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"位置（Position）"}),"和",(0,n.jsx)(e.strong,{children:"倾斜位置（Tilt position）"}),"均为必填项。如果只想更改其中一项，请改用标准的",(0,n.jsx)(e.a,{href:"/home-assistant/actions/cover.set_cover_position/index.html",children:(0,n.jsx)(e.strong,{children:"设置卷帘位置"})}),"或",(0,n.jsx)(e.a,{href:"/home-assistant/actions/cover.set_cover_tilt_position/index.html",children:(0,n.jsx)(e.strong,{children:"设置卷帘倾斜位置"})}),"动作。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"亲自试一试",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自试一试",children:"#"}),"亲自试一试"]}),`
`,(0,n.jsxs)(e.p,{children:["准备好测试了吗？打开 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，搜索此动作，填写各字段，然后选择 ",(0,n.jsx)(e.strong,{children:"执行动作"}),"。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。"]}),`
`,(0,n.jsxs)(e.h2,{id:"更多示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,n.jsx)(e.p,{children:"此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。"}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(e.kbd,{children:"Cmd"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(e.h3,{id:"自动化在午后阳光下调整百叶窗角度",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化在午后阳光下调整百叶窗角度",children:"#"}),"自动化：在午后阳光下调整百叶窗角度"]}),`
`,(0,n.jsx)(e.p,{children:"当午后阳光开始照进室内时，您可以将百叶窗部分放下并调整叶片角度以阻挡眩光，同时保留一些光线，所有这些只需一步完成。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),`：数值状态越过阈值
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"实体"}),"：太阳"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"属性"}),"：Elevation（高度角）"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"低于"}),"：25"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：设置卷帘位置和倾斜角度
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：客厅百叶窗"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"位置"}),"：60"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"倾斜位置"}),"：30"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"随阳光调整百叶窗角度的 YAML 示例"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Tilt the living room blinds in the afternoon"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sun.sun"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      attribute: elevation"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      below: 25"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: shelly.set_cover_position_and_tilt"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: cover.living_room_blind"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        position: 60"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        tilt_position: 30"})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"自动化日落时关闭百叶窗以保护隐私",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化日落时关闭百叶窗以保护隐私",children:"#"}),"自动化：日落时关闭百叶窗以保护隐私"]}),`
`,(0,n.jsx)(e.p,{children:"日落时，您可以将百叶窗完全放下并关闭叶片，这样开灯后外面的人就看不到室内了。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),"：太阳：日落"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：设置卷帘位置和倾斜角度
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：卧室百叶窗"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"位置"}),"：0"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"倾斜位置"}),"：0"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"日落时关闭百叶窗的 YAML 示例"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Close the bedroom blinds at sunset"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: sun"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      event: sunset"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: shelly.set_cover_position_and_tilt"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: cover.bedroom_blind"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        position: 0"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        tilt_position: 0"})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"仍然卡住了",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,n.jsxs)(e.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,n.jsx)(e.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,n.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,n.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,n.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(t,{...s})}):t(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fshelly.set_cover_position_and_tilt.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"界面中的选项",text:"界面中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"动作的目标",text:"动作的目标",depth:2},{id:"温馨提示",text:"温馨提示",depth:2},{id:"亲自试一试",text:"亲自试一试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化在午后阳光下调整百叶窗角度",text:"自动化：在午后阳光下调整百叶窗角度",depth:3},{id:"自动化日落时关闭百叶窗以保护隐私",text:"自动化：日落时关闭百叶窗以保护隐私",depth:3},{id:"仍然卡住了",text:"仍然卡住了？",depth:2}],title:"设置卷帘位置和倾斜角度",headingTitle:"设置卷帘位置和倾斜角度",frontmatter:{title:"设置卷帘位置和倾斜角度",action:"shelly.set_cover_position_and_tilt",domain:"shelly",description:"通过单条命令将 Shelly 卷帘移动到目标位置和倾斜角度。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",since:2026.11,search:!1},description:"通过单条命令将 Shelly 卷帘移动到目标位置和倾斜角度。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:a})}}]);