"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["n26"],{MK(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l"),l=n.r("A");function c(s){let e={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"切换灯",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#切换灯",children:"#"}),"切换灯"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"切换灯"}),"动作会将灯切换到相反的状态。如果灯是关闭的，它就会打开；如果灯是打开的，它就会关闭。如果您希望用一个按钮或运动传感器来循环切换灯，而无需知道灯当前处于什么状态，那么这个动作会非常实用。"]}),`
`,(0,i.jsxs)(e.p,{children:["当",(0,i.jsx)(e.strong,{children:"切换灯"}),"打开灯时，您还可以同时设置亮度、颜色、色温或过渡，就像使用",(0,i.jsx)(e.strong,{children:"打开灯"}),"时一样。当",(0,i.jsx)(e.strong,{children:"切换灯"}),"关闭灯时，这些选项将被忽略。"]}),`
`,(0,i.jsxs)(e.h2,{id:"从用户界面使用此动作",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,i.jsx)(e.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,i.jsx)(e.p,{children:"要在自动化或脚本中切换灯："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["打开现有的自动化或脚本，或者选择",(0,i.jsx)(e.strong,{children:"创建"}),"来新建一个。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果您正在设置新的自动化，请在",(0,i.jsx)(e.strong,{children:"当……时"}),"部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"然后执行"}),"部分，选择",(0,i.jsx)(e.strong,{children:"添加动作"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在搜索框中搜索并选择",(0,i.jsx)(e.strong,{children:"切换灯"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"目标"}),`下，选择要切换的对象：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"要切换特定的灯，请选择相应的实体。"}),`
`,(0,i.jsx)(e.li,{children:"要切换一个房间里的所有灯，请选择区域。"}),`
`,(0,i.jsx)(e.li,{children:"要切换一个楼层上的所有灯，请选择楼层。"}),`
`,(0,i.jsx)(e.li,{children:"要切换共享同一标签的灯，请选择标签。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.em,{children:"可选"}),"：设置",(0,i.jsx)(e.strong,{children:"过渡"}),"、",(0,i.jsx)(e.strong,{children:"颜色"}),"、",(0,i.jsx)(e.strong,{children:"色温"}),"、",(0,i.jsx)(e.strong,{children:"亮度"}),"或",(0,i.jsx)(e.strong,{children:"效果"}),`。这些选项在灯打开时生效。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"部分选项只有在所选灯支持时才会显示。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.em,{children:"可选"}),"：如需设置其他颜色格式、精确的亮度值、白色模式、配置文件或闪烁，请打开",(0,i.jsx)(e.strong,{children:"附加选项"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择",(0,i.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"ui-中的选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ui-中的选项",children:"#"}),"UI 中的选项"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Transition"})}),"（可选）：灯达到新状态所需的时间（以秒为单位）。使用此选项可实现平滑渐变，而不是立即切换。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Color"})}),"（可选）：切换打开灯时灯的颜色。请从颜色选择器中选取。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Color temperature"})}),"（可选）：切换打开灯时的暖白或冷白光，以开尔文为单位。数值越低越暖（偏黄），数值越高越冷（偏蓝）。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Brightness"})}),"（可选）：切换打开灯时灯的亮度，范围从 0%（关闭）到 100%（最亮）。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Effect"})}),"（可选）：切换打开灯时播放的灯光效果，例如颜色循环或烛光闪烁。可用效果取决于灯本身。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"RGBW-color"})}),"（可选）：位于",(0,i.jsx)(e.strong,{children:"附加选项"}),"下。RGBW 格式的颜色，红、绿、蓝、白四个数值的取值范围均为 0 到 255。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"RGBWW-color"})}),"（可选）：位于",(0,i.jsx)(e.strong,{children:"附加选项"}),"下。RGBWW 格式的颜色，红、绿、蓝、冷白、暖白五个数值的取值范围均为 0 到 255。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Color name"})}),"（可选）：位于",(0,i.jsx)(e.strong,{children:"附加选项"}),"下。以名称表示的颜色，例如",(0,i.jsx)(e.strong,{children:"红色"}),"或",(0,i.jsx)(e.strong,{children:"绿松石色"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Hue/Sat color"})}),"（可选）：位于",(0,i.jsx)(e.strong,{children:"附加选项"}),"下。以色相（0 到 360）和饱和度（0 到 100）表示的颜色。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"XY-color"})}),"（可选）：位于",(0,i.jsx)(e.strong,{children:"附加选项"}),"下。以 X 和 Y 坐标表示的颜色，每个坐标均为 0 到 1 之间的小数。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Brightness value"})}),"（可选）：位于",(0,i.jsx)(e.strong,{children:"附加选项"}),"下。切换打开灯时灯的亮度，范围从 0（关闭）到 255（最亮）。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"White"})}),"（可选）：位于",(0,i.jsx)(e.strong,{children:"附加选项"}),"下。将灯切换到白色模式。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Profile"})}),"（可选）：位于",(0,i.jsx)(e.strong,{children:"附加选项"}),"下。切换打开灯时要应用的灯光配置文件的名称。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Flash"})}),"（可选）：位于",(0,i.jsx)(e.strong,{children:"附加选项"}),"下。让灯短暂闪烁，可选短闪或长闪。可用作视觉通知。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"在-yaml-中使用此动作",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,i.jsxs)(e.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,i.jsx)(e.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["在 YAML 中，此动作写作 ",(0,i.jsx)(e.code,{children:"light.toggle"}),"。基本示例如下："]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: light.toggle"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: light.hallway"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["这会将 ",(0,i.jsx)(e.code,{children:"light.hallway"})," 切换到相反的状态。"]}),`
`,(0,i.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"transition"})}),"（",(0,i.jsx)(e.code,{children:"integer"}),"，可选）：达到下一个状态所需的时间（以秒为单位）。使用此选项可实现平滑渐变，而不是立即切换。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"brightness"})}),"（",(0,i.jsx)(e.code,{children:"integer"}),"，可选）：表示灯打开时亮度的数值，其中 0 为关闭，1 为最小亮度，255 为最大亮度。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"brightness_pct"})}),"（",(0,i.jsx)(e.code,{children:"integer"}),"，可选）：灯打开时满亮度的百分比，其中 0 为关闭，1 为最小亮度，100 为最大亮度。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"color_name"})}),"（",(0,i.jsx)(e.code,{children:"string"}),"，可选）：灯打开时要应用的人类可读颜色名称，例如 ",(0,i.jsx)(e.code,{children:"warm_white"}),"、",(0,i.jsx)(e.code,{children:"tomato"})," 或 ",(0,i.jsx)(e.code,{children:"cornflowerblue"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"color_temp_kelvin"})}),"（",(0,i.jsx)(e.code,{children:"integer"}),"，可选）：灯打开时要应用的色温（以开尔文为单位）。数值越低越暖（偏黄），数值越高越冷（偏蓝）。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"rgb_color"})}),"（",(0,i.jsx)(e.code,{children:"list"}),"，可选）：灯打开时要应用的 RGB 格式颜色。由三个 0 到 255 之间的整数组成的列表，分别代表红、绿、蓝。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"hs_color"})}),"（",(0,i.jsx)(e.code,{children:"list"}),"，可选）：灯打开时要应用的色相/饱和度格式颜色。由两个整数组成的列表，其中色相为 0 到 360，饱和度为 0 到 100。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"xy_color"})}),"（",(0,i.jsx)(e.code,{children:"list"}),"，可选）：灯打开时要应用的 XY 格式颜色。由两个 0 到 1 之间的小数组成的列表。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"effect"})}),"（",(0,i.jsx)(e.code,{children:"string"}),"，可选）：灯打开时要应用的灯光效果。可用效果取决于具体的灯。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"flash"})}),"（",(0,i.jsx)(e.code,{children:"string"}),"，可选）：让灯短暂闪烁。接受 ",(0,i.jsx)(e.code,{children:"short"})," 或 ",(0,i.jsx)(e.code,{children:"long"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"profile"})}),"（",(0,i.jsx)(e.code,{children:"string"}),"，可选）：灯打开时要应用的灯光配置文件的名称。"]}),`
`]}),`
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
`,(0,i.jsxs)(e.h2,{id:"温馨提示",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#温馨提示",children:"#"}),"温馨提示"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"切换灯"})," 动作适用于任何灯 实体，例如灯泡、灯组、灯具或灯带。"]}),`
`,(0,i.jsxs)(e.li,{children:["当 ",(0,i.jsx)(e.strong,{children:"切换灯"})," 打开一盏灯时，您设置的所有亮度、颜色或过渡选项都会被应用。当它关闭一盏灯时，这些选项会被忽略。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果对一组灯使用 ",(0,i.jsx)(e.strong,{children:"切换灯"}),"，组中的每盏灯都会各自翻转自己的状态。有些灯可能打开，而另一些灯则关闭。要将一组灯作为一个整体处理，请先创建一个专用的",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/group/index.html",children:"灯组"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果您已经知道想要的状态，请改用",(0,i.jsx)(e.a,{href:"/home-assistant/actions/light.turn_on/index.html",children:"打开灯"}),"或",(0,i.jsx)(e.a,{href:"/home-assistant/actions/light.turn_off/index.html",children:"关闭灯"}),"。它们能在自动化名称中更清晰地表达意图。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"亲自试一试",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自试一试",children:"#"}),"亲自试一试"]}),`
`,(0,i.jsxs)(e.p,{children:["准备好测试了吗？打开 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，搜索此动作，填写各字段，然后选择 ",(0,i.jsx)(e.strong,{children:"执行动作"}),"。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。"]}),`
`,(0,i.jsxs)(e.h2,{id:"更多示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,i.jsx)(e.p,{children:"此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。"}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(e.kbd,{children:"Cmd"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(e.h3,{id:"动作单击按钮切换走廊灯",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作单击按钮切换走廊灯",children:"#"}),"动作：单击按钮切换走廊灯"]}),`
`,(0,i.jsx)(e.p,{children:"将物理按钮或仪表盘磁贴连接到单个切换动作，使其像电灯开关一样工作。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：切换灯
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：走廊灯"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"单按钮走廊开关的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: light.toggle"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: light.hallway"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"动作将厨房灯切换为暖白色调",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作将厨房灯切换为暖白色调",children:"#"}),"动作：将厨房灯切换为暖白色调"]}),`
`,(0,i.jsx)(e.p,{children:"当切换动作打开厨房灯时，让它以昏暗而温暖的光线亮起，而不是全亮度。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：切换灯
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：厨房灯"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"亮度"}),"：",(0,i.jsx)(e.code,{children:"40"}),"%"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"颜色名称"}),"：暖白色"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"暖色切换的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: light.toggle"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: light.kitchen"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    brightness_pct: 40"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    color_name: warm_white"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化用物理按钮切换走廊灯",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化用物理按钮切换走廊灯",children:"#"}),"自动化：用物理按钮切换走廊灯"]}),`
`,(0,i.jsx)(e.p,{children:"在墙上安装一个智能按钮，每次按下时切换走廊灯。这是在没有开关的地方添加电灯开关的好方法。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),"：设备：按钮按下"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：切换灯
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：走廊灯"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"按钮驱动的走廊切换的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Hallway button toggle"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: event.hallway_button"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: event"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      event_type: zha_event"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      event_data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        device_ieee: "00:11:22:33:44:55:66:77"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        command: "single"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: light.toggle"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: light.hallway"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化检测到移动时切换浴室灯",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化检测到移动时切换浴室灯",children:"#"}),"自动化：检测到移动时切换浴室灯"]}),`
`,(0,i.jsx)(e.p,{children:"当浴室移动传感器触发时，切换灯。下一个移动事件会将其切换回来，因此您也可以使用同一个自动化在离开时关灯。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：状态改变
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"实体"}),"：浴室移动传感器"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"到"}),"：检测到"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：切换灯
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：浴室灯"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"感应到移动时切换浴室灯的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Toggle bathroom light on motion"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.bathroom_motion"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: light.toggle"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: light.bathroom"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化储藏室门打开时切换储藏室灯",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化储藏室门打开时切换储藏室灯",children:"#"}),"自动化：储藏室门打开时切换储藏室灯"]}),`
`,(0,i.jsx)(e.p,{children:"当储藏室门打开时，切换灯。关上门后，同一个触发器会在下一次触发时将灯重新关闭。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：状态改变
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"实体"}),"：储藏室门传感器"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"到"}),"：打开"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：切换灯
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：储藏室灯"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"储藏室门切换的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Toggle pantry light on door"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.pantry_door"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: light.toggle"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: light.pantry"})})]})})}),`
`]}),`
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
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/actions/light.turn_on/index.html",children:"打开灯光"}),"：打开灯光。可选择设置亮度、颜色、色温、效果或过渡时间。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/actions/light.turn_off/index.html",children:"关闭灯"}),"：关闭一盏灯。可选择通过过渡效果使其渐暗，或在熄灭前让其短暂闪烁。"]}),`
`]}),`
`]})]})}function h(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(c,{...s})}):c(s)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Factions%2Flight.toggle.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"ui-中的选项",text:"UI 中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"动作的目标",text:"动作的目标",depth:2},{id:"温馨提示",text:"温馨提示",depth:2},{id:"亲自试一试",text:"亲自试一试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"动作单击按钮切换走廊灯",text:"动作：单击按钮切换走廊灯",depth:3},{id:"动作将厨房灯切换为暖白色调",text:"动作：将厨房灯切换为暖白色调",depth:3},{id:"自动化用物理按钮切换走廊灯",text:"自动化：用物理按钮切换走廊灯",depth:3},{id:"自动化检测到移动时切换浴室灯",text:"自动化：检测到移动时切换浴室灯",depth:3},{id:"自动化储藏室门打开时切换储藏室灯",text:"自动化：储藏室门打开时切换储藏室灯",depth:3},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"切换灯",headingTitle:"切换灯",frontmatter:{title:"切换灯",action:"light.toggle",domain:"light",description:"在开和关之间切换灯的状态。如果灯是关的，就将其打开；如果是开的，就将其关闭。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",since:.7,related_actions:["light.turn_on","light.turn_off"],search:!1},description:"在开和关之间切换灯的状态。如果灯是关的，就将其打开；如果是开的，就将其关闭。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:h})}}]);