"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["e5o"],{O4d(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),l=r.r("A");function d(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"收到-z-wave-js-事件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#收到-z-wave-js-事件",children:"#"}),"收到 Z-Wave JS 事件"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"收到 Z-Wave JS 事件"}),"触发器会在 Z-Wave JS 控制器、驱动或节点事件上触发。使用它可以对 Z-Wave JS 层报告、但 Home Assistant 不会作为常规状态变化呈现的事件做出反应。"]}),`
`,(0,i.jsx)(s.p,{children:"此触发器适用于以下场景："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"您想对控制器或驱动生命周期事件做出反应，例如包含（inclusion）或访谈（interview）进度。"}),`
`,(0,i.jsx)(s.li,{children:"您想对未作为实体状态公开的节点事件做出反应。"}),`
`,(0,i.jsx)(s.li,{children:"您需要按名称（以及可选地按事件数据）匹配特定事件。"}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["系统会根据所有已知事件类型进行严格校验。如果您遇到不支持的事件类型，请在 ",(0,i.jsx)(s.a,{href:"https://github.com/home-assistant/core/issues",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.code,{children:"home-assistant/core"})})," 仓库中提交 GitHub issue。"]}),`
`,(0,i.jsxs)(s.h2,{id:"在用户界面中使用此触发器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在用户界面中使用此触发器",children:"#"}),"在用户界面中使用此触发器"]}),`
`,(0,i.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。"}),`
`,(0,i.jsxs)(s.p,{children:["要在自动化中使用",(0,i.jsx)(s.strong,{children:"收到 Z-Wave JS 事件"}),"："]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["打开现有自动化，或选择",(0,i.jsx)(s.strong,{children:"创建自动化"})," > ",(0,i.jsx)(s.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在",(0,i.jsx)(s.strong,{children:"当…时"}),"部分，选择",(0,i.jsx)(s.strong,{children:"添加触发器"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["搜索",(0,i.jsx)(s.strong,{children:"收到 Z-Wave JS 事件"}),"并选择它。"]}),`
`,(0,i.jsxs)(s.li,{children:["在",(0,i.jsx)(s.strong,{children:"事件来源"}),"下，选择您要监听的是",(0,i.jsx)(s.strong,{children:"控制器"}),"、",(0,i.jsx)(s.strong,{children:"驱动"}),"还是",(0,i.jsx)(s.strong,{children:"节点"}),"事件。"]}),`
`,(0,i.jsxs)(s.li,{children:[`将触发器指向应发出事件的对象：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["对于",(0,i.jsx)(s.strong,{children:"节点"}),"事件，选择",(0,i.jsx)(s.strong,{children:"设备"}),"、",(0,i.jsx)(s.strong,{children:"实体"}),"或两者。"]}),`
`,(0,i.jsxs)(s.li,{children:["对于",(0,i.jsx)(s.strong,{children:"控制器"}),"或",(0,i.jsx)(s.strong,{children:"驱动"}),"事件，改为选择一个",(0,i.jsx)(s.strong,{children:"配置条目"}),"，并将设备和实体留空。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["在",(0,i.jsx)(s.strong,{children:"事件"}),"下，输入事件名称，例如 ",(0,i.jsx)(s.code,{children:"interview failed"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["可选地设置",(0,i.jsx)(s.strong,{children:"事件数据"}),"以匹配特定字段，如果您只想匹配嵌套映射的子集，请开启",(0,i.jsx)(s.strong,{children:"部分字典匹配"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择",(0,i.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"界面中的选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#界面中的选项",children:"#"}),"界面中的选项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Event source"})}),"：发出事件的层："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"控制器"}),"：来自 Z-Wave 控制器的事件，例如包含进度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"驱动"}),"：来自 Z-Wave JS 驱动本身的事件。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"节点"}),"：来自特定节点的事件。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Config entry"})}),"：要监听的 Z-Wave 配置条目。用于",(0,i.jsx)(s.strong,{children:"控制器"}),"和",(0,i.jsx)(s.strong,{children:"驱动"}),"事件，而不是设备和实体。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Devices"})}),"：要监听其节点事件的 Z-Wave 设备。用于",(0,i.jsx)(s.strong,{children:"节点"}),"事件。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Entities"})}),"：要监听其所属设备的实体。用于",(0,i.jsx)(s.strong,{children:"节点"}),"事件。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Event"})}),"：要匹配的事件名称，例如 ",(0,i.jsx)(s.code,{children:"value notification"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Event data"})}),"：要匹配的事件数据。只有当事件数据匹配时触发器才会触发。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Partial dictionary match"})}),"：仅匹配嵌套映射中列出的键，而不是整个映射。默认关闭。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"在-yaml-中使用此触发器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此触发器",children:"#"}),"在 YAML 中使用此触发器"]}),`
`,(0,i.jsxs)(s.p,{children:["如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 ",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 ",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/trigger-data/index.html#trigger-properties",children:"模板中的触发器数据"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["在 YAML 中，此触发器写作 ",(0,i.jsx)(s.code,{children:"zwave_js.event"}),"。一个基本示例如下："]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  trigger: zwave_js.event"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  device_id: 45d7d3230dbb7441473ec883dab294d4"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  event_source: node"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  event: "interview failed"'})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["当目标设备报告 ",(0,i.jsx)(s.code,{children:"interview failed"})," 事件时，此触发器会触发。"]}),`
`,(0,i.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,i.jsxs)(s.p,{children:["对于 ",(0,i.jsx)(s.code,{children:"node"})," 事件，必须至少设置 ",(0,i.jsx)(s.code,{children:"device_id"})," 或 ",(0,i.jsx)(s.code,{children:"entity_id"})," 之一。对于 ",(0,i.jsx)(s.code,{children:"controller"})," 和 ",(0,i.jsx)(s.code,{children:"driver"})," 事件，则必须设置 ",(0,i.jsx)(s.code,{children:"config_entry_id"}),"。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"trigger"})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，必需）：触发器类型。对于此触发器，使用 ",(0,i.jsx)(s.code,{children:"zwave_js.event"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"event_source"})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，必需）：事件来源。为 ",(0,i.jsx)(s.code,{children:"node"}),"、",(0,i.jsx)(s.code,{children:"controller"})," 或 ",(0,i.jsx)(s.code,{children:"driver"})," 之一。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"event"})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，必需）：事件名称。可用事件请参阅 ",(0,i.jsx)(s.a,{href:"https://zwave-js.github.io/node-zwave-js/#/",rel:"noopener noreferrer",target:"_blank",children:"Z-Wave JS 文档"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"device_id"})}),"（",(0,i.jsx)(s.code,{children:"[string, list]"}),"，可选）：要监听的 Z-Wave 设备的一个或多个设备 ID。当未设置 ",(0,i.jsx)(s.code,{children:"entity_id"})," 时，",(0,i.jsx)(s.code,{children:"node"})," 事件必需。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"entity_id"})}),"（",(0,i.jsx)(s.code,{children:"[string, list]"}),"，可选）：要监听其所属设备的一个或多个实体 ID。当未设置 ",(0,i.jsx)(s.code,{children:"device_id"})," 时，",(0,i.jsx)(s.code,{children:"node"})," 事件必需。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"config_entry_id"})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，可选）：Z-Wave 网络的配置条目 ID。",(0,i.jsx)(s.code,{children:"controller"})," 和 ",(0,i.jsx)(s.code,{children:"driver"})," 事件必需。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"event_data"})}),"（",(0,i.jsx)(s.code,{children:"map"}),"，可选）：必须匹配才能触发触发器的事件数据字段映射。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"partial_dict_match"})}),"（",(0,i.jsx)(s.code,{children:"boolean"}),"，可选，默认 ",(0,i.jsx)(s.code,{children:"false"}),"）：当为 ",(0,i.jsx)(s.code,{children:"true"})," 时，只需匹配 ",(0,i.jsx)(s.code,{children:"event_data"})," 中列出的字段。实际事件中的其他字段将被忽略。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"了解更多",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#了解更多",children:"#"}),"了解更多"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"事件名称和事件数据的结构来自 Z-Wave JS。可用字段的集合取决于具体事件。"}),`
`,(0,i.jsxs)(s.li,{children:["当事件包含嵌套字段（例如 ",(0,i.jsx)(s.code,{children:"event_data"})," 内的 ",(0,i.jsx)(s.code,{children:"args"})," 映射）时，如果您只想匹配这些字段的子集，请使用 ",(0,i.jsx)(s.code,{children:"partial_dict_match: true"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"节点事件需要至少一个设备或实体。控制器和驱动事件则不能有，而是使用配置条目。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"可用的触发器数据",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可用的触发器数据",children:"#"}),"可用的触发器数据"]}),`
`,(0,i.jsxs)(s.p,{children:["除了",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/trigger-data/index.html#properties-of-all-triggers",children:"标准自动化触发器数据"}),"之外，此触发器还公开以下模板变量："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.device_id"}),"：设备注册表中该设备的设备 ID。仅对 ",(0,i.jsx)(s.code,{children:"node"})," 事件提供。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.node_id"}),"：Z-Wave 节点 ID。仅对 ",(0,i.jsx)(s.code,{children:"node"})," 事件提供。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.event_source"}),"：事件来源（",(0,i.jsx)(s.code,{children:"node"}),"、",(0,i.jsx)(s.code,{children:"controller"})," 或 ",(0,i.jsx)(s.code,{children:"driver"}),"）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.event"}),"：事件名称。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.event_data"}),"：事件中包含的任何数据。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"更多示例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,i.jsx)(s.p,{children:"此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。"}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(s.kbd,{children:"Cmd"}),"+",(0,i.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(s.h3,{id:"自动化节点访谈失败时通知",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化节点访谈失败时通知",children:"#"}),"自动化：节点访谈失败时通知"]}),`
`,(0,i.jsxs)(s.p,{children:["当列出的设备之一报告 ",(0,i.jsx)(s.code,{children:"interview failed"})," 事件、且失败为最终失败时，此自动化会触发。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"触发器"}),`：收到 Z-Wave JS 事件
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"设备"}),"：车库门锁"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"实体"}),"：",(0,i.jsx)(s.code,{children:"lock.front_lock"}),"、",(0,i.jsx)(s.code,{children:"lock.back_door"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"事件来源"}),"：",(0,i.jsx)(s.code,{children:"node"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"事件"}),"：",(0,i.jsx)(s.code,{children:"interview failed"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"事件数据"}),"：",(0,i.jsx)(s.code,{children:"args.isFinal: true"}),"，并启用",(0,i.jsx)(s.strong,{children:"部分字典匹配"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"动作"}),"：发送通知消息"]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"最终面试失败通知的 YAML 示例"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify on Z-Wave interview failure"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: zwave_js.event"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      device_id: 45d7d3230dbb7441473ec883dab294d4"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - lock.front_lock"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - lock.back_door"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      event_source: node"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      event: "interview failed"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      event_data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        args:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          isFinal: true"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      partial_dict_match: true"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "A Z-Wave node failed its interview."'})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"仍然没有解决",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然没有解决",children:"#"}),"仍然没有解决？"]}),`
`,(0,i.jsxs)(s.p,{children:["要找出触发器没有反应的原因，请进行它应该响应的更改，然后打开该自动化的跟踪信息。如果自动化没有运行，通常不会有跟踪记录，但某些触发器会记录一条 ",(0,i.jsx)(s.strong,{children:"未触发"})," 的跟踪信息。详情请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["如果这些方法都没有帮助，Home Assistant 社区能快速提供帮助：加入 ",(0,i.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,i.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发帖，说明你正在使用的触发器以及期望发生的情况，或者在",(0,i.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"}),"上分享。"]}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也能解释触发器，或者在你用通俗语言描述需求时，为你推荐合适的触发器。`})}),`
`,(0,i.jsxs)(s.h2,{id:"相关触发器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关触发器",children:"#"}),"相关触发器"]}),`
`,(0,i.jsx)(s.p,{children:"探索相关触发器："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/triggers/zwave_js.value_updated/index.html",children:"Z-Wave JS 值更新"}),"：当 Z-Wave 值更新时触发，包括未作为 Home Assistant 实体暴露的值。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/triggers/event/index.html",children:"收到手动事件"}),"：当 Home Assistant 事件总线上触发某个事件时触发。"]}),`
`]}),`
`]})]})}function c(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(d,{...e})}):d(e)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Ftriggers%2Fzwave_js.event.md"]={toc:[{id:"在用户界面中使用此触发器",text:"在用户界面中使用此触发器",depth:2},{id:"界面中的选项",text:"界面中的选项",depth:3},{id:"在-yaml-中使用此触发器",text:"在 YAML 中使用此触发器",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"了解更多",text:"了解更多",depth:2},{id:"可用的触发器数据",text:"可用的触发器数据",depth:3},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化节点访谈失败时通知",text:"自动化：节点访谈失败时通知",depth:3},{id:"仍然没有解决",text:"仍然没有解决？",depth:2},{id:"相关触发器",text:"相关触发器",depth:2}],title:"收到 Z-Wave JS 事件",headingTitle:"收到 Z-Wave JS 事件",frontmatter:{title:"收到 Z-Wave JS 事件",trigger:"zwave_js.event",domain:"zwave_js",description:"在 Z-Wave JS 控制器、驱动或节点事件上触发，包括 Home Assistant 不会自动处理的事件。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_triggers:["zwave_js.value_updated","event"],search:!1},description:"在 Z-Wave JS 控制器、驱动或节点事件上触发，包括 Home Assistant 不会自动处理的事件。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:c})}}]);