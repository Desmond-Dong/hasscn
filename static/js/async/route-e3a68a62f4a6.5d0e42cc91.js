"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["5zh"],{DF(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l"),l=i.r("A");function c(s){let e={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"脉冲效果",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#脉冲效果",children:"#"}),"脉冲效果"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"LIFX: Pulse effect"})," 动作会在 LIFX 灯上运行闪烁效果，方法是切换到某种颜色再切回。这是引起他人注意的好方法，例如在门铃响起或门未关时让走廊灯闪烁。"]}),`
`,(0,n.jsx)(e.p,{children:"这是一个软件效果，这意味着 Home Assistant 会通过网络驱动每一次颜色变化。它适用于每一盏 LIFX 灯，包括仅支持白色的型号。效果结束后，每盏灯都会恢复到效果开始前的颜色和电源状态。"}),`
`,(0,n.jsxs)(e.h2,{id:"从用户界面使用此动作",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,n.jsx)(e.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,n.jsx)(e.p,{children:"要从自动化或脚本运行脉冲效果："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["打开现有自动化或脚本，或选择 ",(0,n.jsx)(e.strong,{children:"创建自动化"})," > ",(0,n.jsx)(e.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果你正在设置新自动化，请在 ",(0,n.jsx)(e.strong,{children:"当"})," 部分添加触发器。脚本不需要触发器。它们会在其他对象调用时运行。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"然后执行"})," 部分，选择 ",(0,n.jsx)(e.strong,{children:"添加动作"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在搜索框中搜索并选择 ",(0,n.jsx)(e.strong,{children:"LIFX: Pulse effect"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择你想要控制的对象。在 ",(0,n.jsx)(e.strong,{children:"按目标"})," 下（参见 ",(0,n.jsx)(e.a,{href:"#targets",children:"目标"}),"），选择你的 LIFX 灯所在的区域（例如客厅或卧室）。你也可以选择楼层、设备、特定实体或标签。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"模式"})," 以选择颜色如何变化，然后通过 ",(0,n.jsx)(e.strong,{children:"颜色名称"}),"、",(0,n.jsx)(e.strong,{children:"RGB 颜色"}),"、",(0,n.jsx)(e.strong,{children:"色相/饱和度颜色"}),"、",(0,n.jsx)(e.strong,{children:"XY 颜色"})," 或 ",(0,n.jsx)(e.strong,{children:"色温"})," 之一选择闪烁颜色。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.em,{children:"可选"}),"：设置 ",(0,n.jsx)(e.strong,{children:"循环次数"})," 以多次闪烁，设置 ",(0,n.jsx)(e.strong,{children:"周期"})," 以让每次闪烁更快或更慢。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"ui-中的选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ui-中的选项",children:"#"}),"UI 中的选项"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"模式"})}),"（可选）：决定颜色如何变化。以下之一：",(0,n.jsx)(e.code,{children:"blink"}),"（直接切换到新颜色）、",(0,n.jsx)(e.code,{children:"breathe"}),"（淡入新颜色再淡回）、",(0,n.jsx)(e.code,{children:"ping"}),"（新颜色的短脉冲）、",(0,n.jsx)(e.code,{children:"strobe"}),"（在颜色变化之间灯会关闭）或 ",(0,n.jsx)(e.code,{children:"solid"}),"（在循环之间灯保持新颜色）。默认为 ",(0,n.jsx)(e.code,{children:"blink"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"亮度值"})}),"（可选）：临时颜色的亮度，其中 1 是灯支持的最低亮度，255 是最高亮度。留空则保持当前亮度。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"亮度"})}),"（可选）：亮度的替代选项，以 1 到 100 的百分比表示。使用此项或亮度值，二者只能选其一。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"颜色名称"})}),"（可选）：用于临时颜色的可读颜色名称，例如 ",(0,n.jsx)(e.code,{children:"red"})," 或 ",(0,n.jsx)(e.code,{children:"green"}),"。颜色选项只能使用其中一个。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"RGB 颜色"})}),"（可选）：以 RGB 格式表示的临时颜色，为由三个 0 到 255 的数字组成的列表。颜色选项只能使用其中一个。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"色相/饱和度颜色"})}),"（可选）：以两个数字组成的列表表示的临时颜色：色相从 0 到 360，饱和度从 0 到 100，例如 ",(0,n.jsx)(e.code,{children:"[300, 70]"}),"。颜色选项只能使用其中一个。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"XY 颜色"})}),"（可选）：以两个 CIE 1931 x 和 y 坐标组成的列表表示的临时颜色，每个坐标从 0 到 1，例如 ",(0,n.jsx)(e.code,{children:"[0.52, 0.43]"}),"。颜色选项只能使用其中一个。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"色温"})}),"（可选）：以白色色温表示的临时颜色，从 1500 到 9000 开尔文。颜色选项只能使用其中一个。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"周期"})}),"（可选）：单次闪烁的持续时间，单位为秒。接受 0.05 到 60 秒。如果留空，",(0,n.jsx)(e.code,{children:"strobe"})," 模式使用 0.1 秒，其他所有模式使用 1 秒。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"循环次数"})}),"（可选）：效果运行的次数，从 1 到 10000。如果留空，",(0,n.jsx)(e.code,{children:"strobe"})," 模式运行 10 个循环，其他所有模式运行 1 个循环。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"电源开启"})}),"（可选）：将其关闭可跳过当前处于关闭状态的灯。开启时，这些灯会为效果临时开启。默认开启。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"在-yaml-中使用此动作",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,n.jsxs)(e.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,n.jsx)(e.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["在 YAML 中，将此动作称为 ",(0,n.jsx)(e.code,{children:"lifx.effect_pulse"}),"。一个基本示例如下："]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: lifx.effect_pulse"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: light.office"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    color_name: "red"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    mode: breathe"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    cycles: 3"})})]})})}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"这会让办公室的灯以红色呼吸三次，然后恢复到之前的颜色。"}),`
`,(0,n.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"mode"})}),"（",(0,n.jsx)(e.code,{children:"string"}),"，可选，默认 ",(0,n.jsx)(e.code,{children:"blink"}),"）：决定颜色如何变化。以下之一：",(0,n.jsx)(e.code,{children:"blink"}),"（直接切换到新颜色）、",(0,n.jsx)(e.code,{children:"breathe"}),"（淡入新颜色再淡回）、",(0,n.jsx)(e.code,{children:"ping"}),"（新颜色的短脉冲）、",(0,n.jsx)(e.code,{children:"strobe"}),"（在颜色变化之间灯会关闭）或 ",(0,n.jsx)(e.code,{children:"solid"}),"（在循环之间灯保持新颜色）。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"brightness"})}),"（",(0,n.jsx)(e.code,{children:"integer"}),"，可选）：临时颜色的亮度，其中 1 是灯支持的最低亮度，255 是最高亮度。留空则保持当前亮度。不能与 ",(0,n.jsx)(e.code,{children:"brightness_pct"})," 组合使用。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"brightness_pct"})}),"（",(0,n.jsx)(e.code,{children:"float"}),"，可选）：",(0,n.jsx)(e.code,{children:"brightness"})," 的替代选项，以 1 到 100 的百分比表示。不能与 ",(0,n.jsx)(e.code,{children:"brightness"})," 组合使用。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"color_name"})}),"（",(0,n.jsx)(e.code,{children:"string"}),"，可选）：用于临时颜色的可读颜色名称，例如 ",(0,n.jsx)(e.code,{children:"red"})," 或 ",(0,n.jsx)(e.code,{children:"green"}),"。只能使用 ",(0,n.jsx)(e.code,{children:"color_name"}),"、",(0,n.jsx)(e.code,{children:"rgb_color"}),"、",(0,n.jsx)(e.code,{children:"hs_color"}),"、",(0,n.jsx)(e.code,{children:"xy_color"})," 或 ",(0,n.jsx)(e.code,{children:"color_temp_kelvin"})," 中的一个。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"rgb_color"})}),"（",(0,n.jsx)(e.code,{children:"list"}),"，可选）：以 RGB 格式表示的临时颜色，为由三个 0 到 255 的数字组成的列表。只能使用 ",(0,n.jsx)(e.code,{children:"color_name"}),"、",(0,n.jsx)(e.code,{children:"rgb_color"}),"、",(0,n.jsx)(e.code,{children:"hs_color"}),"、",(0,n.jsx)(e.code,{children:"xy_color"})," 或 ",(0,n.jsx)(e.code,{children:"color_temp_kelvin"})," 中的一个。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"hs_color"})}),"（",(0,n.jsx)(e.code,{children:"list"}),"，可选）：以色相（0 到 360）和饱和度（0 到 100）表示的临时颜色。只能使用 ",(0,n.jsx)(e.code,{children:"color_name"}),"、",(0,n.jsx)(e.code,{children:"rgb_color"}),"、",(0,n.jsx)(e.code,{children:"hs_color"}),"、",(0,n.jsx)(e.code,{children:"xy_color"})," 或 ",(0,n.jsx)(e.code,{children:"color_temp_kelvin"})," 中的一个。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"xy_color"})}),"（",(0,n.jsx)(e.code,{children:"list"}),"，可选）：以 CIE 1931 x 和 y 坐标表示的临时颜色，每个坐标从 0 到 1。只能使用 ",(0,n.jsx)(e.code,{children:"color_name"}),"、",(0,n.jsx)(e.code,{children:"rgb_color"}),"、",(0,n.jsx)(e.code,{children:"hs_color"}),"、",(0,n.jsx)(e.code,{children:"xy_color"})," 或 ",(0,n.jsx)(e.code,{children:"color_temp_kelvin"})," 中的一个。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"color_temp_kelvin"})}),"（",(0,n.jsx)(e.code,{children:"integer"}),"，可选）：以白色色温表示的临时颜色，从 1500 到 9000 开尔文。只能使用 ",(0,n.jsx)(e.code,{children:"color_name"}),"、",(0,n.jsx)(e.code,{children:"rgb_color"}),"、",(0,n.jsx)(e.code,{children:"hs_color"}),"、",(0,n.jsx)(e.code,{children:"xy_color"})," 或 ",(0,n.jsx)(e.code,{children:"color_temp_kelvin"})," 中的一个。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"period"})}),"（",(0,n.jsx)(e.code,{children:"float"}),"，可选）：单次闪烁的持续时间，单位为秒，从 0.05 秒起。UI 最多提供 60 秒，步长为 0.05。如果留空，",(0,n.jsx)(e.code,{children:"strobe"})," 模式使用 0.1 秒，其他所有模式使用 1 秒。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"cycles"})}),"（",(0,n.jsx)(e.code,{children:"float"}),"，可选）：效果运行的次数，从 1 起。UI 最多提供 10000。如果留空，",(0,n.jsx)(e.code,{children:"strobe"})," 模式运行 10 个循环，其他所有模式运行 1 个循环。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"power_on"})}),"（",(0,n.jsx)(e.code,{children:"boolean"}),"，可选，默认 ",(0,n.jsx)(e.code,{children:"true"}),"）：设置为 false 可跳过当前处于关闭状态的灯。为 true 时，这些灯会为效果临时开启。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{id:"targets"}),`
`,(0,n.jsx)(e.a,{id:"targets-of-the-action"})]}),`
`,(0,n.jsxs)(e.h2,{id:"动作的目标",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作的目标",children:"#"}),"动作的目标"]}),`
`,(0,n.jsx)(e.p,{children:"此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 light 实体 运行动作。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"实体"}),"：一个特定的 light 实体，例如 ",(0,n.jsx)(e.code,{children:"{{ target_example }}"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"设备"}),"：属于某设备的所有 light 实体。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"区域"}),"：某个房间或区域中的所有 light 实体。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"楼层"}),"：某个楼层上的所有 light 实体。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"标签"}),"：共享某个标签的所有 light 实体。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。"}),`
`,(0,n.jsxs)(e.p,{children:["要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/targets/index.html",children:"自动化目标"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["要排除其中某些实体，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/targets/index.html#excluding-targets",children:"排除目标"}),"。例如，你可以排除某个区域中的一个 light 实体。"]}),`
`,(0,n.jsxs)(e.h2,{id:"注意事项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#注意事项",children:"#"}),"注意事项"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"此动作仅适用于属于 LIFX 集成 的灯。当你按实体定位灯，而其中没有一盏是 LIFX 灯时，Home Assistant 会报告错误：“The targets of action lifx.effect_pulse include no LIFX light”。当你定位的区域、楼层、设备或标签中没有任何 LIFX 灯时，什么也不会发生，也不会返回错误。"}),`
`,(0,n.jsx)(e.li,{children:"脉冲效果适用于每一盏 LIFX 灯，包括仅支持白色的型号，例如 LIFX White 和 Mini White。"}),`
`,(0,n.jsx)(e.li,{children:"如果你不设置颜色，每盏灯会使用自己当前的颜色闪烁，因此只有在你更改亮度或模式时闪烁才可见。"}),`
`,(0,n.jsxs)(e.li,{children:["由于这是软件效果，Home Assistant 会通过网络发送每一次颜色变化。在很多盏灯上使用极短的周期时，看起来可能不如 ",(0,n.jsx)(e.a,{href:"/home-assistant/actions/lifx.effect_move/index.html",children:"移动效果"})," 这样的固件效果那么均匀。"]}),`
`,(0,n.jsxs)(e.li,{children:["启动脉冲效果会替换同一盏灯上已经在运行的软件效果，例如 ",(0,n.jsx)(e.a,{href:"/home-assistant/actions/lifx.effect_colorloop/index.html",children:"颜色循环效果"}),"。它不会清除移动、火焰、变形或天空等固件效果，因此如果其中一种正在运行，请先运行 ",(0,n.jsx)(e.a,{href:"/home-assistant/actions/lifx.effect_stop/index.html",children:"停止效果"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["要在效果完成所有循环之前结束它，请使用 ",(0,n.jsx)(e.a,{href:"/home-assistant/actions/lifx.effect_stop/index.html",children:"停止效果"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["你也可以通过常规的 ",(0,n.jsx)(e.a,{href:"/home-assistant/actions/light.turn_on/index.html",children:(0,n.jsx)(e.code,{children:"light.turn_on"})})," 动作，将其效果设置为 ",(0,n.jsx)(e.code,{children:"effect_pulse"}),"，以默认选项启动此效果。当你想要控制颜色、模式、周期或循环次数时，请使用这个专用动作。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"亲自试一试",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自试一试",children:"#"}),"亲自试一试"]}),`
`,(0,n.jsxs)(e.p,{children:["准备好测试了吗？打开 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，搜索此动作，填写各字段，然后选择 ",(0,n.jsx)(e.strong,{children:"执行动作"}),"。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。"]}),`
`,(0,n.jsxs)(e.h2,{id:"更多示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,n.jsx)(e.p,{children:"此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。"}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(e.kbd,{children:"Cmd"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(e.h3,{id:"自动化前门打开时让走廊灯闪烁",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化前门打开时让走廊灯闪烁",children:"#"}),"自动化：前门打开时让走廊灯闪烁"]}),`
`,(0,n.jsx)(e.p,{children:"当前门打开时，让走廊灯闪蓝光两次，以便你在另一个房间也能注意到。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),`：状态变化
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"实体"}),"：前门传感器"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"从"}),"：关闭"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"到"}),"：打开"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：LIFX: Pulse effect
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：走廊灯（",(0,n.jsx)(e.code,{children:"light.hallway"}),"）"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"颜色名称"}),"：",(0,n.jsx)(e.code,{children:"blue"})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"模式"}),"：呼吸"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"循环次数"}),"：",(0,n.jsx)(e.code,{children:"2"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Flash the hallway light when the front door opens"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.front_door"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      from: "off"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: lifx.effect_pulse"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: light.hallway"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        color_name: "blue"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        mode: breathe"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        cycles: 2"})})]})})}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"自动化洗衣机完成时让办公室灯闪烁",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化洗衣机完成时让办公室灯闪烁",children:"#"}),"自动化：洗衣机完成时让办公室灯闪烁"]}),`
`,(0,n.jsx)(e.p,{children:"当洗衣机功率降到 5 W 以下时，让办公室灯闪绿光，并向你的手机发送通知。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),`：数值状态跨过阈值
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"实体"}),"：洗衣机功率"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"低于"}),"：",(0,n.jsx)(e.code,{children:"5"})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"持续至少"}),"：",(0,n.jsx)(e.code,{children:"00:02:00"})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：LIFX: Pulse effect
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：办公室灯（",(0,n.jsx)(e.code,{children:"light.office"}),"）"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"颜色名称"}),"：",(0,n.jsx)(e.code,{children:"green"})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"模式"}),"：呼吸"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"循环次数"}),"：",(0,n.jsx)(e.code,{children:"5"})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"周期"}),"：",(0,n.jsx)(e.code,{children:"2"})," 秒"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：我的设备（",(0,n.jsx)(e.code,{children:"notify.my_device"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Flash the office light when the washing machine finishes"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.washing_machine_power"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      below: 5"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      for: "00:02:00"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: lifx.effect_pulse"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: light.office"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        color_name: "green"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        mode: breathe"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        cycles: 5"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        period: 2"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        message: >"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          The washing machine has finished."})})]})})}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"仍然卡住了",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,n.jsxs)(e.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,n.jsx)(e.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,n.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,n.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,n.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})}),`
`,(0,n.jsxs)(e.h2,{id:"相关动作",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关动作",children:"#"}),"相关动作"]}),`
`,(0,n.jsx)(e.p,{children:"探索相关动作："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/actions/lifx.effect_colorloop/index.html",children:"彩色循环效果"}),"：在 LIFX 灯上运行一种让颜色沿色轮循环的效果。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/actions/lifx.effect_stop/index.html",children:"停止效果"}),"：停止 LIFX 灯上正在运行的效果。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/actions/lifx.set_state/index.html",children:"设置状态"}),"：一步更改 LIFX 灯的颜色、亮度和电源状态。"]}),`
`]}),`
`]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(c,{...s})}):c(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Factions%2Flifx.effect_pulse.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"ui-中的选项",text:"UI 中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"动作的目标",text:"动作的目标",depth:2},{id:"注意事项",text:"注意事项",depth:2},{id:"亲自试一试",text:"亲自试一试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化前门打开时让走廊灯闪烁",text:"自动化：前门打开时让走廊灯闪烁",depth:3},{id:"自动化洗衣机完成时让办公室灯闪烁",text:"自动化：洗衣机完成时让办公室灯闪烁",depth:3},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"脉冲效果",headingTitle:"脉冲效果",frontmatter:{title:"脉冲效果",action:"lifx.effect_pulse",domain:"lifx",description:"通过切换到某种颜色再切回，在 LIFX 灯上运行闪烁效果。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_actions:["lifx.effect_colorloop","lifx.effect_stop","lifx.set_state"],search:!1},description:"通过切换到某种颜色再切回，在 LIFX 灯上运行闪烁效果。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:d})}}]);