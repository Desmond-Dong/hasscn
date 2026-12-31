"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["myx"],{wY5(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"自动化和脚本中的动作",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化和脚本中的动作",children:"#"}),"自动化和脚本中的动作"]}),`
`,(0,i.jsxs)(e.p,{children:["动作是自动化或脚本中让某件事发生的部分，例如打开灯、发送通知或激活",(0,i.jsx)(e.a,{href:"/home-assistant/docs/scene/index.html",children:"场景"}),"。当",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/trigger/index.html",children:"触发器"}),"启动一个自动化并且其",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/condition/index.html",children:"条件"}),"满足时，自动化会运行它的动作。脚本在您启动它时运行其动作。自动化和脚本使用相同的动作。"]}),`
`,(0,i.jsxs)(e.p,{children:["每个动作只做一件事。例如，",(0,i.jsx)(e.strong,{children:"打开灯"}),"会打开灯。有关所有动作的说明，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"可用动作列表"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["有些动作控制自动化本身，例如关闭另一个自动化。有关这些动作，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/basics/index.html#actions-for-automations",children:"用于自动化的动作"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"动作的组成部分",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作的组成部分",children:"#"}),"动作的组成部分"]}),`
`,(0,i.jsx)(e.p,{children:"许多动作包含以下部分中的一部分："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`目标：动作控制的对象，例如客厅的灯。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["详情请参阅",(0,i.jsx)(e.a,{href:"#action-targets",children:"动作目标"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`选项：动作所做事情的细节，例如灯的亮度。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["详情请参阅",(0,i.jsx)(e.a,{href:"#action-options",children:"动作选项"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`响应数据：动作返回的内容，例如下一周的日历事件。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["详情请参阅",(0,i.jsx)(e.a,{href:"#action-response-data",children:"动作响应数据"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"动作按顺序运行",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作按顺序运行",children:"#"}),"动作按顺序运行"]}),`
`,(0,i.jsx)(e.p,{children:"自动化或脚本会从上到下依次运行其动作。"}),`
`,(0,i.jsx)(e.p,{children:"因此："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["如果动作之间的条件不满足，条件之后的动作不会运行。详情请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/building-blocks/condition/index.html",children:"条件"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果某个动作失败，失败动作之后的动作不会运行。若要无论如何都继续运行，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/building-blocks/index.html#continuing-when-a-step-fails",children:"在步骤失败时继续"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["动作不会同时运行。若要同时运行动作，请使用",(0,i.jsx)(e.a,{href:"/home-assistant/building-blocks/parallel/index.html",children:"并行运行"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"动作和构建模块",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作和构建模块",children:"#"}),"动作和构建模块"]}),`
`,(0,i.jsxs)(e.p,{children:["构建模块控制动作是否运行、何时运行以及以何种顺序运行。例如，构建模块可以检查条件、等待几秒钟、重复步骤或在步骤之间进行选择。要在编辑器中添加构建模块，请选择",(0,i.jsx)(e.strong,{children:"添加动作"}),"，然后选择",(0,i.jsx)(e.strong,{children:"模块"}),"。有关步骤如何运行，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/building-blocks/index.html",children:"构建模块"}),"。有关所有构建模块，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/building-blocks/index.html",children:"构建模块列表"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"内置动作",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#内置动作",children:"#"}),"内置动作"]}),`
`,(0,i.jsxs)(e.p,{children:["大多数动作来自集成。有两个动作是",(0,i.jsx)(e.a,{href:"/home-assistant/actions/index.html#built_in",children:"内置于自动化和脚本中的"}),"："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/actions/event/index.html",children:(0,i.jsx)(e.strong,{children:"触发手动事件"})}),"：让一个自动化告诉另一个自动化发生了某件事。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/actions/set_conversation_response/index.html",children:(0,i.jsx)(e.strong,{children:"设置对话响应"})}),"：设置 Assist 在句子触发器之后说什么。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["内置动作只能作为自动化或脚本中的步骤使用。您无法从 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})})," 或仪表盘按钮直接运行它们，而且它们没有目标。"]}),`
`,(0,i.jsxs)(e.h2,{id:"在编辑器中添加动作",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在编辑器中添加动作",children:"#"}),"在编辑器中添加动作"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})})," 并选择一个自动化。要编辑脚本，请前往",(0,i.jsx)(e.strong,{children:"脚本"}),"选项卡并选择该脚本。"]}),`
`,(0,i.jsxs)(e.li,{children:["在自动化的",(0,i.jsx)(e.strong,{children:"然后执行"}),"部分或脚本的",(0,i.jsx)(e.strong,{children:"序列"}),"部分中，选择",(0,i.jsx)(e.strong,{children:"添加动作"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["搜索并选择该动作，例如",(0,i.jsx)(e.strong,{children:"打开灯"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["您也可以先在",(0,i.jsx)(e.strong,{children:"按目标"}),"下选择要控制的对象，然后再选择动作。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["如果该动作有目标，请在",(0,i.jsx)(e.strong,{children:"目标"}),`下选择它应控制的对象。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["详情请参阅",(0,i.jsx)(e.a,{href:"#action-targets",children:"动作目标"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`填写该动作的其他选项。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["详情请参阅",(0,i.jsx)(e.a,{href:"#action-options",children:"动作选项"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["选择",(0,i.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"在-yaml-中添加动作",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中添加动作",children:"#"}),"在 YAML 中添加动作"]}),`
`,(0,i.jsxs)(e.p,{children:["在 YAML 中，使用 ",(0,i.jsx)(e.code,{children:"action"})," 加上动作的名称，并可选地使用 ",(0,i.jsx)(e.code,{children:"target"})," 和 ",(0,i.jsx)(e.code,{children:"data"}),"。要为动作命名，请使用 ",(0,i.jsx)(e.code,{children:"alias"}),"。在编辑器中，您可以通过",(0,i.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical] > ",(0,i.jsx)(e.strong,{children:"重命名"}),"设置相同的名称。详情请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/editor/index.html#renaming-a-trigger-condition-or-action",children:"重命名触发器、条件或动作"}),"。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Bedroom lights on"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: light.turn_on"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: light.bedroom"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    brightness: 100"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["有关 ",(0,i.jsx)(e.code,{children:"target"})," 和 ",(0,i.jsx)(e.code,{children:"data"})," 的详情，请参阅",(0,i.jsx)(e.a,{href:"#action-targets",children:"动作目标"}),"和",(0,i.jsx)(e.a,{href:"#action-options",children:"动作选项"}),"。有关动作在自动化或脚本步骤列表中的位置，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/building-blocks/index.html#writing-steps-in-yaml",children:"在 YAML 中编写步骤"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["在较旧的 YAML 中，您可能会看到激活场景的快捷方式。它与",(0,i.jsx)(e.a,{href:"/home-assistant/actions/scene.turn_on/index.html",children:(0,i.jsx)(e.strong,{children:"激活场景"})}),"动作的作用相同。当您在编辑器中打开该步骤时，编辑器会将其更改为 ",(0,i.jsx)(e.code,{children:"action: scene.turn_on"}),"。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  scene: scene.morning_living_room"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"动作目标",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作目标",children:"#"}),"动作目标"]}),`
`,(0,i.jsxs)(e.p,{children:["目标是动作所控制的对象。在",(0,i.jsx)(e.strong,{children:"目标"}),"下，您可以选择实体（entity）、设备、区域、楼层和标签，或它们的组合。当您选择一个区域、楼层或标签时，动作会控制其中支持该动作的匹配实体。例如，如果",(0,i.jsx)(e.strong,{children:"打开灯"}),"以某个区域为目标，该区域内的所有灯都会打开。要了解哪些实体属于某个目标，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/targets/index.html",children:"自动化目标"}),"。要排除其中一些实体，例如某个区域中除一盏灯之外的所有灯，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/targets/index.html#excluding-targets",children:"排除目标"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["在 YAML 中，在 ",(0,i.jsx)(e.code,{children:"target"})," 下输入动作所控制的对象。",(0,i.jsx)(e.code,{children:"target"})," 至少包含以下之一：",(0,i.jsx)(e.code,{children:"entity_id"}),"、",(0,i.jsx)(e.code,{children:"device_id"}),"、",(0,i.jsx)(e.code,{children:"area_id"}),"、",(0,i.jsx)(e.code,{children:"floor_id"})," 或 ",(0,i.jsx)(e.code,{children:"label_id"}),"。其中每一项都可以是一个列表。请使用小写的 ID，而不是名称。要排除某些实体，请添加一个 exclude 块。详情和示例请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/targets/index.html#targets-in-yaml",children:"YAML 中的目标"}),"。"]}),`
`,(0,i.jsx)(e.p,{children:"以下示例使用一个动作打开客厅区域中的灯、两个灯设备以及两个灯实体："}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: light.turn_on"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    area_id: living_room"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    device_id:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - ff22a1889a6149c5ab6327a8236ae704"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - 52c050ca1a744e238ad94d170651f96b"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - light.hallway"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - light.landing"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"动作选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作选项",children:"#"}),"动作选项"]}),`
`,(0,i.jsxs)(e.p,{children:["大多数动作除了目标之外还有选项。例如，",(0,i.jsx)(e.strong,{children:"打开灯"}),"有亮度和颜色选项。这些选项显示在",(0,i.jsx)(e.strong,{children:"目标"}),"下方。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"必填选项没有复选框。您始终需要填写它们。"}),`
`,(0,i.jsx)(e.li,{children:"其他选项带有复选框。要使用某个选项，请选中其复选框。"}),`
`,(0,i.jsx)(e.li,{children:"某些选项只有在所选目标支持它们时才会显示。"}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["每个动作都有自己的页面，包含其所有选项，例如",(0,i.jsx)(e.a,{href:"/home-assistant/actions/light.turn_on/index.html",children:"打开灯"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["在 YAML 中，选项放在 ",(0,i.jsx)(e.code,{children:"data"})," 下："]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: light.turn_on"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: light.living_room"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    brightness: 120"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    rgb_color:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - 255"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - 0"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - 0"})})]})})}),`
`]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{id:"use-templates-to-handle-response-data"})}),`
`,(0,i.jsxs)(e.h2,{id:"动作响应数据",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作响应数据",children:"#"}),"动作响应数据"]}),`
`,(0,i.jsx)(e.p,{children:"有些动作会返回数据，您可以在自动化或脚本的后续步骤中使用这些数据。这些数据称为_动作响应数据_。动作会为动态的或庞大的、不适合放在实体状态中的信息返回响应数据。例如，响应数据可以是接下来一周即将到来的日历事件，或详细的驾车路线。"}),`
`,(0,i.jsxs)(e.p,{children:["要使用响应数据，请将其存储在一个",(0,i.jsx)(e.a,{href:"/home-assistant/building-blocks/variables/index.html",children:"变量"}),"中。您可以为变量选择任意名称。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["在编辑器中，返回数据的动作会显示一个",(0,i.jsx)(e.strong,{children:"响应变量"}),"字段。如果该字段旁边有复选框，请先选中该复选框。然后输入变量的名称。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 YAML 中，使用 ",(0,i.jsx)(e.code,{children:"response_variable"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["以下示例将接下来 24 小时的日历事件存储在变量 ",(0,i.jsx)(e.code,{children:"agenda"})," 中。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: calendar.get_events"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: calendar.school"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    duration:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      hours: 24"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  response_variable: agenda"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["在同一自动化或脚本的后续步骤中，您可以在模板中使用变量 ",(0,i.jsx)(e.code,{children:"agenda"}),"。以下示例在通知中发送这些事件。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: notify.send_message"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: notify.email"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    title: "Daily agenda for {{ now().date() }}"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    message: >-"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      Your agenda for today:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      {% for event in agenda['calendar.school'].events %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      {{ event.start }}: {{ event.summary }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      {% endfor %}"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"必需和可选的响应数据",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#必需和可选的响应数据",children:"#"}),"必需和可选的响应数据"]}),`
`,(0,i.jsx)(e.p,{children:"动作处理响应数据的方式有以下几种："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["有些动作总是返回数据。例如，",(0,i.jsx)(e.code,{children:"calendar.get_events"})," 返回日历的事件。对于这些动作，响应变量是必需的。如果您省略它，动作在运行时会失败，自动化或脚本会停止。"]}),`
`,(0,i.jsxs)(e.li,{children:["有些动作可以返回数据。例如，",(0,i.jsx)(e.code,{children:"conversation.process"})," 可以返回对话代理的回复。对于这些动作，响应变量是可选的。如果您设置了它，数据会存储在该变量中。如果您省略它，动作仍会运行，但其数据不会被存储。"]}),`
`,(0,i.jsxs)(e.li,{children:["大多数动作不返回数据。在编辑器中，它们不显示",(0,i.jsx)(e.strong,{children:"响应变量"}),"字段。如果您在 YAML 中为这些动作之一添加 ",(0,i.jsx)(e.code,{children:"response_variable"}),"，动作在运行时会失败，自动化或脚本会停止。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["要了解某个动作是否返回数据，请在其编辑器中将该动作添加到自动化或脚本中。如果该动作返回数据，它会显示一个",(0,i.jsx)(e.strong,{children:"响应变量"}),"字段。如果该字段旁边有复选框，则响应变量是可选的。如果没有复选框，则响应变量是必需的。"]}),`
`,(0,i.jsxs)(e.p,{children:["要查看动作返回的数据，请在 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})})," 中执行该动作。数据显示在",(0,i.jsx)(e.strong,{children:"响应"}),"下方。有关步骤，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/tools/dev-tools/index.html#performing-an-action",children:"执行动作"}),"。"]}),`
`,(0,i.jsxs)(e.h3,{id:"响应数据的样子",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#响应数据的样子",children:"#"}),"响应数据的样子"]}),`
`,(0,i.jsx)(e.p,{children:"响应数据是一组键，每个键都有一个值。它包含哪些键取决于动作："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["以实体为目标的动作，例如 ",(0,i.jsx)(e.code,{children:"calendar.get_events"})," 或 ",(0,i.jsx)(e.code,{children:"weather.get_forecasts"}),"，会为每个实体返回一个条目。每个条目的键是实体 ID。这就是为什么前面的示例使用 ",(0,i.jsx)(e.code,{children:"agenda['calendar.school']"}),"。即使动作只以一个实体为目标，也要使用实体 ID。"]}),`
`,(0,i.jsxs)(e.li,{children:["其他动作返回它们自己的键。要查看它们，请在 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})})," 中执行该动作。有关步骤，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/tools/dev-tools/index.html#performing-an-action",children:"执行动作"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"来自脚本的响应数据",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#来自脚本的响应数据",children:"#"}),"来自脚本的响应数据"]}),`
`,(0,i.jsxs)(e.p,{children:["脚本也可以返回响应数据。要返回数据，脚本使用带有响应变量的",(0,i.jsx)(e.a,{href:"/home-assistant/building-blocks/stop/index.html",children:"停止"}),"构建模块。"]}),`
`,(0,i.jsxs)(e.p,{children:["要使用这些数据，请将脚本作为动作运行，例如 ",(0,i.jsx)(e.code,{children:"script.morning_report"}),"。对于脚本，响应变量是可选的。如果您使用 ",(0,i.jsx)(e.code,{children:"script.turn_on"})," 启动脚本，您将无法获得其数据。该动作会启动脚本并立即继续，而不会等待它完成。"]}),`
`,(0,i.jsxs)(e.p,{children:["一些运行您自己的命令的集成也可以返回数据，例如 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/rest_command/index.html",children:"RESTful Command"}),"、",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/shell_command/index.html",children:"Shell Command"})," 和 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/python_script/index.html",children:"Python Scripts"}),"。对于这些动作，响应变量同样是可选的。"]}),`
`,(0,i.jsxs)(e.h2,{id:"动作中的模板",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作中的模板",children:"#"}),"动作中的模板"]}),`
`,(0,i.jsxs)(e.p,{children:["通过",(0,i.jsx)(e.a,{href:"templating",children:"模板"}),"，动作可以在运行时决定要做什么。在文本字段（例如通知的消息）中，您可以直接输入模板。对于其他模板，例如针对动作本身、其目标或其所有选项的模板，请在动作上选择",(0,i.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical] > ",(0,i.jsx)(e.strong,{children:"在 YAML 中编辑"}),"。"]}),`
`,(0,i.jsxs)(e.h3,{id:"使用模板选择动作",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用模板选择动作",children:"#"}),"使用模板选择动作"]}),`
`,(0,i.jsx)(e.p,{children:"模板可以选择要执行哪个动作。例如，以下动作根据温度打开或关闭一个开关。"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: >"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {% if states('sensor.temperature') | float(15) > 15 %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      switch.turn_on"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {% else %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      switch.turn_off"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {% endif %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: switch.ac"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"使用模板设置目标和选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用模板设置目标和选项",children:"#"}),"使用模板设置目标和选项"]}),`
`,(0,i.jsx)(e.p,{children:"模板还可以设置您传递给动作的目标和选项。"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: climate.set_temperature"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: >"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      {% if now().hour >= 22 %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        climate.bedroom"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      {% else %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        climate.living_room"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      {% endif %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    temperature: "{{ 18 if now().hour >= 22 else 21 }}"'})})]})})}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"模板还可以以字典的形式一次性返回所有选项。当不同的情况需要不同的选项而不仅仅是不同的值时，请使用此方法。"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: climate.set_temperature"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: climate.living_room"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  data: >"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {% if states('sensor.temperature_living') | float(19) < 19 %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      {"hvac_mode": "heat", "temperature": 21}'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {% else %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      {"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        "hvac_mode": "heat_cool",'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        "target_temp_low": 19,'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        "target_temp_high": 24'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      }"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {% endif %}"})})]})})}),`
`]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{id:"running-the-actions-directly"})}),`
`,(0,i.jsxs)(e.h2,{id:"测试动作",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#测试动作",children:"#"}),"测试动作"]}),`
`,(0,i.jsx)(e.p,{children:"要检查某个动作的作用，可以单独运行它，而无需等待触发器，也无需运行整个自动化或脚本。动作会立即执行。例如，灯会打开，或者通知会被发送。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["要运行已添加的动作，请在该动作上选择",(0,i.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical] > ",(0,i.jsx)(e.strong,{children:"运行动作"}),"。有关步骤和结果，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html#testing-an-action",children:"测试动作"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["要一次性运行自动化的所有动作，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html#testing-all-the-actions",children:"测试所有动作"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["要在添加动作之前试用它，请前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"。有关步骤，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/tools/dev-tools/index.html#actions-tab",children:"动作选项卡"}),"。"]}),`
`]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(a,{...s})}):a(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Fautomation%2Faction.md"]={toc:[{id:"动作的组成部分",text:"动作的组成部分",depth:2},{id:"动作按顺序运行",text:"动作按顺序运行",depth:2},{id:"动作和构建模块",text:"动作和构建模块",depth:2},{id:"内置动作",text:"内置动作",depth:2},{id:"在编辑器中添加动作",text:"在编辑器中添加动作",depth:2},{id:"在-yaml-中添加动作",text:"在 YAML 中添加动作",depth:2},{id:"动作目标",text:"动作目标",depth:2},{id:"动作选项",text:"动作选项",depth:2},{id:"动作响应数据",text:"动作响应数据",depth:2},{id:"必需和可选的响应数据",text:"必需和可选的响应数据",depth:3},{id:"响应数据的样子",text:"响应数据的样子",depth:3},{id:"来自脚本的响应数据",text:"来自脚本的响应数据",depth:3},{id:"动作中的模板",text:"动作中的模板",depth:2},{id:"使用模板选择动作",text:"使用模板选择动作",depth:3},{id:"使用模板设置目标和选项",text:"使用模板设置目标和选项",depth:3},{id:"测试动作",text:"测试动作",depth:2}],title:"自动化和脚本中的动作",headingTitle:"自动化和脚本中的动作",frontmatter:{title:"自动化和脚本中的动作",description:"动作是自动化或脚本所做的事情。了解如何添加动作、选择其目标、设置其选项，以及使用响应数据和模板。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",toc:!0,related:[{docs:"/actions/"},{title:"可用动作列表"},{docs:"/docs/automation/building-blocks/"},{title:"构建模块"},{docs:"/docs/automation/targets/"},{title:"自动化目标"},{docs:"/docs/templating/"},{title:"模板"},{docs:"/docs/tools/dev-tools/#actions-tab"},{title:"工具中的动作选项卡"},{docs:"/docs/automation/testing/"},{title:"测试自动化"},{docs:"/integrations/script/"},{title:"脚本"}],search:!1},description:"动作是自动化或脚本所做的事情。了解如何添加动作、选择其目标、设置其选项，以及使用响应数据和模板。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:l})}}]);