"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ax5"],{yI(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l"),l=n.r("A");function t(s){let e={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"设置状态",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置状态",children:"#"}),"设置状态"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"LIFX: 设置状态"}),"动作为 LIFX 灯设置颜色和亮度，并可以选择同时打开或关闭灯。与 ",(0,i.jsx)(e.a,{href:"/home-assistant/actions/light.turn_on/index.html",children:(0,i.jsx)(e.code,{children:"light.turn_on"})}),"（它总是会将灯打开）不同，除非你要求更改电源状态，否则此动作不会改变电源状态。这使得它非常适合在灯仍处于关闭状态时预先设置其外观，这样当运动传感器、按钮或其他自动化将其打开时，灯就会以你想要的方式亮起。"]}),`
`,(0,i.jsxs)(e.p,{children:["此动作接受 ",(0,i.jsx)(e.code,{children:"light.turn_on"})," 接受的所有颜色和亮度选项，例如",(0,i.jsx)(e.strong,{children:"颜色名称"}),"、",(0,i.jsx)(e.strong,{children:"亮度"}),"或",(0,i.jsx)(e.strong,{children:"色温"}),"，并在此基础上增加了一些 LIFX 专属选项。它适用于 LIFX 集成提供的任何灯。"]}),`
`,(0,i.jsxs)(e.h2,{id:"从用户界面使用此动作",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,i.jsx)(e.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,i.jsx)(e.p,{children:"要在自动化或脚本中设置 LIFX 灯的状态："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["打开现有的自动化或脚本，或选择",(0,i.jsx)(e.strong,{children:"创建自动化"})," > ",(0,i.jsx)(e.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果你要设置新的自动化，请在",(0,i.jsx)(e.strong,{children:"当"}),"部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"然后执行"}),"部分，选择",(0,i.jsx)(e.strong,{children:"添加动作"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在搜索框中搜索并选择 ",(0,i.jsx)(e.strong,{children:"LIFX: 设置状态"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择你要控制的对象。在",(0,i.jsx)(e.strong,{children:"按目标"}),"下（参见",(0,i.jsx)(e.a,{href:"#targets",children:"目标"}),"），选择你的 LIFX 灯所在的区域（例如客厅或卧室）。你也可以选择楼层、设备、特定实体或标签。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择你想要的颜色和亮度。",(0,i.jsx)(e.em,{children:"可选"}),"：要同时打开或关闭灯，请启用",(0,i.jsx)(e.strong,{children:"电源"}),"并进行设置。如果你不设置",(0,i.jsx)(e.strong,{children:"电源"}),"，灯将保持其当前的电源状态。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择",(0,i.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"ui-中的选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ui-中的选项",children:"#"}),"UI 中的选项"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Power"})}),"（可选）：打开或关闭灯。不设置此项则保持当前电源状态。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Transition"})}),"（可选）：达到最终状态所需的时间（以秒为单位），范围为 0 到 3600。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Zones"})}),"（可选）：要在多区域灯（如 LIFX Z、Lightstrip 和 Beam）上更改的区域编号。区域从 0 开始计数。未列出的区域将保持其当前颜色。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Infrared"})}),"（可选）：自动红外级别，范围为 0 到 255，在 LIFX Nightvision 灯泡亮度较低时使用。此选项已弃用。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["你还可以设置",(0,i.jsx)(e.a,{href:"/home-assistant/actions/light.turn_on/index.html",children:(0,i.jsx)(e.strong,{children:"打开灯"})}),"动作提供的任何颜色和亮度选项，例如",(0,i.jsx)(e.strong,{children:"颜色名称"}),"、",(0,i.jsx)(e.strong,{children:"亮度"}),"、",(0,i.jsx)(e.strong,{children:"色温"}),"或",(0,i.jsx)(e.strong,{children:"效果"}),"。"]}),`
`,(0,i.jsx)(l.P,{type:"important",title:"Important",children:(0,i.jsxs)(e.p,{children:[`
`,(0,i.jsx)(e.strong,{children:"Infrared"})," 选项已弃用。请改用 Home Assistant 为每个 LIFX Nightvision 灯泡创建的",(0,i.jsx)(e.strong,{children:"红外亮度"}),"实体。在自动化或脚本中，使用",(0,i.jsx)(e.a,{href:"/home-assistant/actions/select.select_option/index.html",children:(0,i.jsx)(e.strong,{children:"选择选项"})}),"动作来定位该实体。如果你仍然使用 ",(0,i.jsx)(e.strong,{children:"Infrared"}),"，Home Assistant 会记录一条警告，指向正确的实体。"]})}),`
`,(0,i.jsxs)(e.h2,{id:"在-yaml-中使用此动作",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,i.jsxs)(e.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,i.jsx)(e.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["在 YAML 中，此动作引用为 ",(0,i.jsx)(e.code,{children:"lifx.set_state"}),"。一个基本示例如下："]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: lifx.set_state"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: light.living_room"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    color_name: "blue"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    brightness: 120"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    transition: 2"})})]})})}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"这会在两秒内将客厅灯淡化为蓝色，亮度为 120，同时不改变灯的开关状态。"}),`
`,(0,i.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"power"})}),"（",(0,i.jsx)(e.code,{children:"boolean"}),"，可选，默认 ",(0,i.jsx)(e.code,{children:"可选，参见描述"}),"）：设置为 true 打开灯，或设置为 false 关闭灯。不设置此项则保持当前电源状态。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"transition"})}),"（",(0,i.jsx)(e.code,{children:"float"}),"，可选）：达到最终状态所需的时间（以秒为单位），范围为 0 到 3600。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"zones"})}),"（",(0,i.jsx)(e.code,{children:"list"}),"，可选）：要在多区域灯（如 LIFX Z、Lightstrip 和 Beam）上更改的区域编号列表。区域从 0 开始计数。未列出的区域将保持其当前颜色。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"infrared"})}),"（",(0,i.jsx)(e.code,{children:"integer"}),"，可选）：自动红外级别，范围为 0 到 255，在 LIFX Nightvision 灯泡亮度较低时使用。此选项已弃用。请改用配合 select.select_option 动作的红外亮度实体。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["你还可以使用 ",(0,i.jsx)(e.a,{href:"/home-assistant/actions/light.turn_on/index.html",children:(0,i.jsx)(e.code,{children:"light.turn_on"})})," 动作接受的任何颜色和亮度选项，例如 ",(0,i.jsx)(e.code,{children:"color_name"}),"、",(0,i.jsx)(e.code,{children:"brightness"}),"、",(0,i.jsx)(e.code,{children:"brightness_pct"}),"、",(0,i.jsx)(e.code,{children:"hs_color"}),"、",(0,i.jsx)(e.code,{children:"rgb_color"}),"、",(0,i.jsx)(e.code,{children:"xy_color"}),"、",(0,i.jsx)(e.code,{children:"color_temp_kelvin"})," 或 ",(0,i.jsx)(e.code,{children:"effect"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{id:"targets"}),`
`,(0,i.jsx)(e.a,{id:"targets-of-the-action"})]}),`
`,(0,i.jsxs)(e.h2,{id:"动作的目标",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作的目标",children:"#"}),"动作的目标"]}),`
`,(0,i.jsx)(e.p,{children:"此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 light 实体 运行动作。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"实体"}),"：一个特定的 light 实体，例如 ",(0,i.jsx)(e.code,{children:"{{ target_example }}"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"设备"}),"：属于某设备的所有 light 实体。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"区域"}),"：某个房间或区域中的所有 light 实体。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"楼层"}),"：某个楼层上的所有 light 实体。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"标签"}),"：共享某个标签的所有 light 实体。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。"}),`
`,(0,i.jsxs)(e.p,{children:["要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/targets/index.html",children:"自动化目标"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["要排除其中某些实体，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/targets/index.html#excluding-targets",children:"排除目标"}),"。例如，你可以排除某个区域中的一个 light 实体。"]}),`
`,(0,i.jsxs)(e.h2,{id:"须知",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#须知",children:"#"}),"须知"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["如果你不指定 ",(0,i.jsx)(e.code,{children:"power"})," 选项，灯将保持其当前的电源状态。没有默认值，因此除非你明确要求，否则此动作不会打开或关闭灯。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"infrared"})," 选项已弃用。Home Assistant 会记录一条警告，提示你改用配合 ",(0,i.jsx)(e.a,{href:"/home-assistant/actions/select.select_option/index.html",children:(0,i.jsx)(e.code,{children:"select.select_option"})})," 动作的",(0,i.jsx)(e.strong,{children:"红外亮度"}),"实体，并且如果目标不是 LIFX Nightvision 灯泡，则会返回错误。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"zones"}),` 选项仅适用于多区域灯。对于其他任何 LIFX 灯，该选项会被忽略，整盏灯都会更改颜色。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"LIFX Z 和 Lightstrip 每段有 8 个区域，最多 10 段，最多 80 个区域（编号 0 到 79）。"}),`
`,(0,i.jsx)(e.li,{children:"LIFX Beam 每段有 10 个区域，外加每个转角件 1 个区域，最多 8 段和 2 个转角，最多 82 个区域（编号 0 到 81）。"}),`
`,(0,i.jsx)(e.li,{children:"LIFX String 每个灯泡有 3 个区域，每段有 12 个灯泡，如果连接三段，最多 108 个区域（编号 0 到 107）。"}),`
`,(0,i.jsx)(e.li,{children:"LIFX Neon Flex 有两种长度：6.5 英尺/2 米的有 24 个区域，16 英尺/5 米的有 60 个区域，如果连接两段 16 英尺/5 米的灯带，最多 120 个区域（编号 0 到 119）。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["要一步在灯上绘制多种颜色，请使用",(0,i.jsx)(e.a,{href:"/home-assistant/actions/lifx.paint_theme/index.html",children:"绘制主题"}),"，而不是逐个列出区域。"]}),`
`,(0,i.jsxs)(e.li,{children:["此动作会为你停止正在运行的软件效果，例如脉冲（Pulse）或颜色循环（Color loop）。如果正在运行固件效果（例如 Move、Flame、Morph 或 Sky），请先使用",(0,i.jsx)(e.a,{href:"/home-assistant/actions/lifx.effect_stop/index.html",children:"停止效果"}),"，以免你的新颜色被覆盖。"]}),`
`,(0,i.jsx)(e.li,{children:"此动作仅适用于 LIFX 集成提供的灯。目标中的其他灯不会受到影响，如果你指定了非 LIFX 灯，Home Assistant 会记录警告而不是返回错误。"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"亲自试一试",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自试一试",children:"#"}),"亲自试一试"]}),`
`,(0,i.jsxs)(e.p,{children:["准备好测试了吗？打开 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，搜索此动作，填写各字段，然后选择 ",(0,i.jsx)(e.strong,{children:"执行动作"}),"。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。"]}),`
`,(0,i.jsxs)(e.h2,{id:"更多示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,i.jsx)(e.p,{children:"此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。"}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(e.kbd,{children:"Cmd"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(e.h3,{id:"自动化在走廊灯亮起之前进行预设",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化在走廊灯亮起之前进行预设",children:"#"}),"自动化：在走廊灯亮起之前进行预设"]}),`
`,(0,i.jsx)(e.p,{children:"在日落时，将走廊灯设置为昏暗的暖色，但不打开它们。当晚些时候运动传感器将其打开时，它们会以该设置亮起，而不是明亮的白天设置。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),"：日落"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：LIFX: 设置状态
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：走廊灯（",(0,i.jsx)(e.code,{children:"light.hallway"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"颜色名称"}),"：",(0,i.jsx)(e.code,{children:"orange"})]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"亮度百分比"}),"：",(0,i.jsx)(e.code,{children:"15"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Preset the hallway lights for the evening"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: sun.sunset"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: lifx.set_state"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: light.hallway"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        color_name: "orange"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        brightness_pct: 15"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化前门打开时突出显示灯带的一部分",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化前门打开时突出显示灯带的一部分",children:"#"}),"自动化：前门打开时突出显示灯带的一部分"]}),`
`,(0,i.jsx)(e.p,{children:"当前门打开时，将灯带的前五个区域变为红色并打开灯带。灯带的其余部分保持其当前颜色。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：状态改变
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"实体"}),"：前门传感器"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"到"}),"：打开"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：LIFX: 设置状态
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：灯带（",(0,i.jsx)(e.code,{children:"light.light_strip"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"区域"}),"：",(0,i.jsx)(e.code,{children:"[0, 1, 2, 3, 4]"})]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"颜色名称"}),"：",(0,i.jsx)(e.code,{children:"red"})]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"电源"}),"：开"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"过渡时间"}),"：",(0,i.jsx)(e.code,{children:"1"})," 秒"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Highlight the light strip when the front door opens"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.front_door"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: lifx.set_state"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: light.light_strip"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        zones:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          - 0"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          - 1"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          - 2"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          - 3"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          - 4"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        color_name: "red"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        power: true"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        transition: 1"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"仍然卡住了",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,i.jsxs)(e.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,i.jsx)(e.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,i.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,i.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,i.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})}),`
`,(0,i.jsxs)(e.h2,{id:"相关动作",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关动作",children:"#"}),"相关动作"]}),`
`,(0,i.jsx)(e.p,{children:"探索相关动作："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/actions/lifx.paint_theme/index.html",children:"绘制主题"}),"：在一个或多个 LIFX 灯上绘制提供的主题或自定义调色板。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/actions/lifx.set_hev_cycle_state/index.html",children:"设置 HEV 循环状态"}),"：在 LIFX Clean 灯泡上启动或停止 HEV（Clean）循环。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/actions/lifx.effect_stop/index.html",children:"停止效果"}),"：停止 LIFX 灯上正在运行的效果。"]}),`
`]}),`
`]})]})}function h(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(t,{...s})}):t(s)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Factions%2Flifx.set_state.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"ui-中的选项",text:"UI 中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"动作的目标",text:"动作的目标",depth:2},{id:"须知",text:"须知",depth:2},{id:"亲自试一试",text:"亲自试一试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化在走廊灯亮起之前进行预设",text:"自动化：在走廊灯亮起之前进行预设",depth:3},{id:"自动化前门打开时突出显示灯带的一部分",text:"自动化：前门打开时突出显示灯带的一部分",depth:3},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"设置状态",headingTitle:"设置状态",frontmatter:{title:"设置状态",action:"lifx.set_state",domain:"lifx",description:"一步更改 LIFX 灯的颜色、亮度和电源状态。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_actions:["lifx.paint_theme","lifx.set_hev_cycle_state","lifx.effect_stop"],search:!1},description:"一步更改 LIFX 灯的颜色、亮度和电源状态。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:h})}}]);