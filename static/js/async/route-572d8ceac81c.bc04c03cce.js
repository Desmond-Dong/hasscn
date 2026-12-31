"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["lsf"],{xr(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l"),l=i.r("A");function d(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"天空效果",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#天空效果",children:"#"}),"天空效果"]}),`
`,(0,n.jsxs)(e.p,{children:["使用此动作在 LIFX Ceiling、Luna、Mirror、E26 Candle 或 E26 Tube 上播放动态天空场景。该效果在灯具自身的固件上运行，因此即使 Home Assistant 重新启动，它也会继续运行。你可以在三种天空类型之间选择：",(0,n.jsx)(e.strong,{children:"云朵（Clouds）"}),"、",(0,n.jsx)(e.strong,{children:"日出（Sunrise）"})," 和 ",(0,n.jsx)(e.strong,{children:"日落（Sunset）"}),"，每种类型的默认速度和颜色都与 LIFX 智能手机应用一致。"]}),`
`,(0,n.jsxs)(e.p,{children:["LIFX 应用将它们呈现为三个独立的效果。在 Home Assistant 中，它们是一个动作，你可以通过 ",(0,n.jsx)(e.strong,{children:"天空类型"})," 选项在它们之间进行选择。"]}),`
`,(0,n.jsx)(e.p,{children:"这是一种不错的方式：早上在卧室以缓慢的日出开启新的一天，傍晚用日落放松下来，或者让轻柔的云朵动画在后台持续运行。如果你的目标中包含非矩阵灯的 LIFX 灯，这些灯会保持原样。"}),`
`,(0,n.jsxs)(e.h2,{id:"从用户界面使用此动作",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,n.jsx)(e.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,n.jsx)(e.p,{children:"要从自动化或脚本中运行天空效果："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["打开现有的自动化或脚本，或选择 ",(0,n.jsx)(e.strong,{children:"创建自动化"})," > ",(0,n.jsx)(e.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果你是在设置新的自动化，请在 ",(0,n.jsx)(e.strong,{children:"当"})," 部分添加触发器。脚本不需要触发器，它们在被其他对象调用时运行。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"则执行"})," 部分，选择 ",(0,n.jsx)(e.strong,{children:"添加动作"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在搜索框中搜索并选择 ",(0,n.jsx)(e.strong,{children:"LIFX: Sky effect"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择你想控制的对象。在 ",(0,n.jsx)(e.strong,{children:"按目标"})," 下（参见 ",(0,n.jsx)(e.a,{href:"#targets",children:"目标"}),"），选择灯具所在的区域（例如客厅或卧室）。你也可以选择楼层、设备、特定实体或标签。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"天空类型"})," 中，选择要播放动画的天空，然后设置 ",(0,n.jsx)(e.strong,{children:"速度"})," 来控制动画的持续时间。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"界面中的选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#界面中的选项",children:"#"}),"界面中的选项"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"打开电源"})}),"（可选）：在效果开始前打开灯具。默认为开启。将其关闭可让已经关闭的灯具保持原状。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"速度"})}),"（可选）：对于 ",(0,n.jsx)(e.strong,{children:"日出"})," 和 ",(0,n.jsx)(e.strong,{children:"日落"})," 天空类型，指效果完成所需的时间，以秒为单位。对于 ",(0,n.jsx)(e.strong,{children:"云朵"})," 天空类型，指云朵在灯具上移动的速度。接受 0 到 86400 秒，默认为 50。为 0 时，效果会在 ",(0,n.jsx)(e.strong,{children:"持续时间"})," 内播放一次，此时你必须设置持续时间。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"持续时间"})}),"（可选）：效果运行多长时间，以秒为单位，从 0 到 86400。默认为 0，表示效果一直运行，直到你停止它。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"天空类型"})}),"（可选）：要播放动画的天空风格。可选择 ",(0,n.jsx)(e.strong,{children:"云朵"}),"、",(0,n.jsx)(e.strong,{children:"日出"})," 或 ",(0,n.jsx)(e.strong,{children:"日落"}),"。默认为 ",(0,n.jsx)(e.strong,{children:"云朵"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"云朵饱和度最小值"})}),"（可选）：",(0,n.jsx)(e.strong,{children:"云朵"})," 天空类型的最小云朵饱和度，从 0 到 255。默认为 50。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"云朵饱和度最大值"})}),"（可选）：",(0,n.jsx)(e.strong,{children:"云朵"})," 天空类型的最大云朵饱和度，从 0 到 255。默认为 180。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"调色板"})}),"（可选）：一组 1 到 6 种颜色，用于代替所选天空类型的内置颜色。每种颜色都是一个色相（0 到 360）、饱和度（0 到 100）、亮度（0 到 100）和 Kelvin（1500 到 9000）值。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"在-yaml-中使用此动作",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,n.jsxs)(e.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,n.jsx)(e.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["在 YAML 中，将此动作引用为 ",(0,n.jsx)(e.code,{children:"lifx.effect_sky"}),"。一个基本示例如下："]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: lifx.effect_sky"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: light.lifx_ceiling"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    sky_type: Sunrise"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    speed: 600"})})]})})}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"这会在 LIFX Ceiling 灯上播放一段十分钟的日出。"}),`
`,(0,n.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"power_on"})}),"（",(0,n.jsx)(e.code,{children:"boolean"}),"，可选，默认 ",(0,n.jsx)(e.code,{children:"true"}),"）：在效果开始前打开灯具。设为 ",(0,n.jsx)(e.code,{children:"false"})," 可让已经关闭的灯具保持原状。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"speed"})}),"（",(0,n.jsx)(e.code,{children:"integer"}),"，可选，默认 ",(0,n.jsx)(e.code,{children:"50"}),"）：对于 ",(0,n.jsx)(e.code,{children:"Sunrise"})," 和 ",(0,n.jsx)(e.code,{children:"Sunset"})," 天空类型，指效果完成所需的时间，以秒为单位。对于 ",(0,n.jsx)(e.code,{children:"Clouds"})," 天空类型，指云朵在灯具上移动的速度。接受 0 到 86400 秒。为 0 时，效果会在 ",(0,n.jsx)(e.code,{children:"duration"})," 内播放一次，此时你必须设置持续时间。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"duration"})}),"（",(0,n.jsx)(e.code,{children:"integer"}),"，可选，默认 ",(0,n.jsx)(e.code,{children:"0"}),"）：效果运行多长时间，以秒为单位，从 0 到 86400。为 0 时，效果会一直运行，直到你停止它。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"sky_type"})}),"（",(0,n.jsx)(e.code,{children:"string"}),"，可选，默认 ",(0,n.jsx)(e.code,{children:"Clouds"}),"）：要播放动画的天空风格。取值为 ",(0,n.jsx)(e.code,{children:"Clouds"}),"、",(0,n.jsx)(e.code,{children:"Sunrise"})," 或 ",(0,n.jsx)(e.code,{children:"Sunset"})," 之一。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"cloud_saturation_min"})}),"（",(0,n.jsx)(e.code,{children:"integer"}),"，可选，默认 ",(0,n.jsx)(e.code,{children:"50"}),"）：",(0,n.jsx)(e.code,{children:"Clouds"})," 天空类型的最小云朵饱和度，从 0 到 255。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"cloud_saturation_max"})}),"（",(0,n.jsx)(e.code,{children:"integer"}),"，可选，默认 ",(0,n.jsx)(e.code,{children:"180"}),"）：",(0,n.jsx)(e.code,{children:"Clouds"})," 天空类型的最大云朵饱和度，从 0 到 255。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"palette"})}),"（",(0,n.jsx)(e.code,{children:"list"}),"，可选）：一组 1 到 6 种颜色，用于代替所选天空类型的内置颜色。每种颜色都是一个色相（0 到 360）、饱和度（0 到 100）、亮度（0 到 100）和 Kelvin（1500 到 9000）值。"]}),`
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
`,(0,n.jsxs)(e.h2,{id:"须知",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#须知",children:"#"}),"须知"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"天空效果需要运行固件 4 或更高版本的矩阵灯。LIFX Ceiling、Luna、Mirror、E26 Candle 和 E26 Tube 出厂即搭载该固件。仍使用固件 3 的矩阵灯（例如 E12 Candle）不支持该效果。非矩阵灯的 LIFX 灯会被跳过且不报错，因此你可以将此动作指向同时包含其他灯具的区域。但是，固件 3 的矩阵灯会导致整个动作失败，所以请将这些灯排除在目标之外。"}),`
`,(0,n.jsxs)(e.li,{children:["你看到的细节程度取决于灯具。",(0,n.jsx)(e.strong,{children:"云朵"})," 天空类型会在像素上铺开图案，因此在像素较多的灯具（如 Ceiling）上看起来最细致。在只有少量分区的灯具（如 Path）上，你仍然会得到一个蓝天以及飘过的较亮形状，只是更粗糙一些。",(0,n.jsx)(e.strong,{children:"日出"})," 和 ",(0,n.jsx)(e.strong,{children:"日落"})," 天空类型则是随时间改变颜色，因此在任何受支持的灯具上看起来都差不多。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.a,{href:"/home-assistant/actions/light.turn_on/index.html",children:"开启灯光"})," 动作的 ",(0,n.jsx)(e.strong,{children:"Effect"})," 选项中，所有运行固件 4 或更高版本的矩阵灯都会提供天空（Sky）。"]}),`
`,(0,n.jsxs)(e.li,{children:["要在设定时间内播放一次日出或日落，请将 ",(0,n.jsx)(e.strong,{children:"速度"})," 设为 0，并将 ",(0,n.jsx)(e.strong,{children:"持续时间"})," 设为所需时长，例如 1800 表示 30 分钟。速度 0 而未设置持续时间会报错失败，因为否则效果会以默认速度运行。"]}),`
`,(0,n.jsx)(e.li,{children:"当你按实体指定目标且其中没有 LIFX 灯时，动作会失败并显示消息 “The targets of action lifx.effect_sky include no LIFX light”。如果包含 LIFX 灯但没有矩阵灯，则会失败并显示 “The targets of action lifx.effect_sky include no LIFX matrix light”。当你改为按区域、楼层、设备或标签指定目标时，无法运行该效果的灯会被忽略，且不返回错误。"}),`
`,(0,n.jsxs)(e.li,{children:[`调色板由三种天空类型共用。它接受 1 到 6 种颜色，按以下顺序使用：
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["天空：",(0,n.jsx)(e.strong,{children:"云朵"})," 天空类型的背景天空颜色。"]}),`
`,(0,n.jsxs)(e.li,{children:["夜空：",(0,n.jsx)(e.strong,{children:"日出"})," 和 ",(0,n.jsx)(e.strong,{children:"日落"})," 天空类型下看不到太阳时天空的起始或结束颜色。"]}),`
`,(0,n.jsx)(e.li,{children:"黎明天空：太阳刚出现时天空的颜色。"}),`
`,(0,n.jsx)(e.li,{children:"黎明太阳：太阳刚出现时的颜色。"}),`
`,(0,n.jsx)(e.li,{children:"全太阳：太阳覆盖整盏灯时的颜色。"}),`
`,(0,n.jsx)(e.li,{children:"最终太阳：效果结束时全太阳的颜色。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["每种调色板颜色都是按色相、饱和度、亮度、Kelvin 顺序排列的四个数字组成的列表。饱和度或亮度为 1 或更小时会被按比例读取，因此 ",(0,n.jsx)(e.code,{children:"0.5"})," 和 ",(0,n.jsx)(e.code,{children:"50"})," 都表示 50%，而 ",(0,n.jsx)(e.code,{children:"1"})," 表示 100%，不是 1%。"]}),`
`,(0,n.jsxs)(e.li,{children:["要停止动画，请使用 ",(0,n.jsx)(e.a,{href:"/home-assistant/actions/lifx.effect_stop/index.html",children:"停止效果"})," 动作。灯具会恢复到效果开始前的颜色和电源状态。"]}),`
`,(0,n.jsx)(e.li,{children:"由于效果在灯具的固件中运行，它会一直运行，直到你停止它、关闭灯具或启动其他效果。"}),`
`,(0,n.jsxs)(e.li,{children:["你也可以通过调用 ",(0,n.jsx)(e.a,{href:"/home-assistant/actions/light.turn_on/index.html",children:"开启灯光"})," 并将效果设为 ",(0,n.jsx)(e.code,{children:"effect_sky"}),"，以默认选项启动此效果。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"亲自试一试",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自试一试",children:"#"}),"亲自试一试"]}),`
`,(0,n.jsxs)(e.p,{children:["准备好测试了吗？打开 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，搜索此动作，填写各字段，然后选择 ",(0,n.jsx)(e.strong,{children:"执行动作"}),"。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。"]}),`
`,(0,n.jsxs)(e.h2,{id:"更多示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,n.jsx)(e.p,{children:"此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。"}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(e.kbd,{children:"Cmd"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(e.h3,{id:"自动化在缓慢的日出中醒来",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化在缓慢的日出中醒来",children:"#"}),"自动化：在缓慢的日出中醒来"]}),`
`,(0,n.jsx)(e.p,{children:"早上在卧室吸顶灯上启动一个 15 分钟的日出，让房间在你的闹钟响起前逐渐变亮。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),"：时间：06:15"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：LIFX: Sky effect
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：卧室吸顶灯（",(0,n.jsx)(e.code,{children:"light.bedroom_ceiling"}),"）"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"天空类型"}),"：日出"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"速度"}),"：",(0,n.jsx)(e.code,{children:"900"})," 秒"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Wake up to a sunrise on the bedroom ceiling"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "06:15:00"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: lifx.effect_sky"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: light.bedroom_ceiling"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        sky_type: Sunrise"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        speed: 900"})})]})})}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"自动化日落时在客厅播放日落效果",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化日落时在客厅播放日落效果",children:"#"}),"自动化：日落时在客厅播放日落效果"]}),`
`,(0,n.jsx)(e.p,{children:"当太阳落下时，在半小时内于客厅吸顶灯上播放与之匹配的日落动画。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),"：日落"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：LIFX: Sky effect
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：客厅吸顶灯（",(0,n.jsx)(e.code,{children:"light.living_room_ceiling"}),"）"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"天空类型"}),"：日落"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"速度"}),"：",(0,n.jsx)(e.code,{children:"1800"})," 秒"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Run a sunset in the living room at sundown"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: sun.sunset"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: lifx.effect_sky"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: light.living_room_ceiling"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        sky_type: Sunset"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        speed: 1800"})})]})})}),`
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
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/actions/lifx.effect_morph/index.html",children:"Morph 效果"}),"：在矩阵式 LIFX 灯（如 LIFX Tile 或 Candle）上启动基于固件的 Morph 效果。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/actions/lifx.effect_flame/index.html",children:"火焰效果"}),"：在矩阵型 LIFX 灯（如 LIFX Tile 或 Candle）上启动基于固件的火焰效果。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/actions/lifx.paint_theme/index.html",children:"绘制主题"}),"：在一个或多个 LIFX 灯上绘制提供的主题或自定义调色板。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/actions/lifx.effect_stop/index.html",children:"停止效果"}),"：停止 LIFX 灯上正在运行的效果。"]}),`
`]}),`
`]})]})}function c(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(d,{...s})}):d(s)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Factions%2Flifx.effect_sky.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"界面中的选项",text:"界面中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"动作的目标",text:"动作的目标",depth:2},{id:"须知",text:"须知",depth:2},{id:"亲自试一试",text:"亲自试一试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化在缓慢的日出中醒来",text:"自动化：在缓慢的日出中醒来",depth:3},{id:"自动化日落时在客厅播放日落效果",text:"自动化：日落时在客厅播放日落效果",depth:3},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"天空效果",headingTitle:"天空效果",frontmatter:{title:"天空效果",action:"lifx.effect_sky",domain:"lifx",description:"启动一个基于固件的效果，在 LIFX Ceiling、Luna、Mirror、E26 Candle 或 E26 Tube 上播放动态天空场景。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_actions:["lifx.effect_morph","lifx.effect_flame","lifx.paint_theme","lifx.effect_stop"],search:!1},description:"启动一个基于固件的效果，在 LIFX Ceiling、Luna、Mirror、E26 Candle 或 E26 Tube 上播放动态天空场景。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:c})}}]);