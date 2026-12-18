"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ty6"],{c6f(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l"),l=n.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"z-wave-js-配置参数",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#z-wave-js-配置参数",children:"#"}),"Z-Wave JS 配置参数"]}),`
`,(0,i.jsxs)(e.p,{children:["当所选 Z-Wave 节点上的配置参数具有您指定的值时，",(0,i.jsx)(e.strong,{children:"Z-Wave JS 配置参数"}),"条件通过。配置参数是设备自身的设置，例如 LED 指示灯模式或移动侦测灵敏度级别，其中大多数并未作为 Home Assistant 实体（entity）暴露出来。"]}),`
`,(0,i.jsx)(e.p,{children:"此条件适用于以下情况："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"您想根据没有对应实体的设备设置进行分支，例如蜂鸣器或 LED 模式。"}),`
`,(0,i.jsx)(e.li,{children:"您想在继续之前确认某个参数确实已应用。"}),`
`,(0,i.jsx)(e.li,{children:"您想检查打包在位掩码（bitmask）中的部分参数。"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"在用户界面中使用此条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在用户界面中使用此条件",children:"#"}),"在用户界面中使用此条件"]}),`
`,(0,i.jsx)(e.p,{children:"如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。"}),`
`,(0,i.jsxs)(e.p,{children:["要在自动化（automation）中使用 ",(0,i.jsx)(e.strong,{children:"Z-Wave JS 配置参数"}),"："]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["打开现有自动化，或选择 ",(0,i.jsx)(e.strong,{children:"Create automation"})," > ",(0,i.jsx)(e.strong,{children:"Create new automation"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"And if"})," 部分，选择 ",(0,i.jsx)(e.strong,{children:"Add condition"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"Z-Wave JS configuration parameter"})," 并选择它。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Devices"})," 下（参见",(0,i.jsx)(e.a,{href:"#selecting-nodes",children:"选择节点"}),"），选择您要检查其节点的 Z-Wave 设备。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Parameter"})," 下，输入参数编号。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Value"})," 下，输入要比较的值。"]}),`
`,(0,i.jsxs)(e.li,{children:["可选地设置 ",(0,i.jsx)(e.strong,{children:"Bitmask"})," 和 ",(0,i.jsx)(e.strong,{children:"Endpoint"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Condition passes if"})," 下（参见",(0,i.jsx)(e.a,{href:"#behavior-with-multiple-nodes",children:"多节点时的行为"}),"），选择多个节点应如何组合。默认值为 ",(0,i.jsx)(e.strong,{children:"Any"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"用户界面中的选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用户界面中的选项",children:"#"}),"用户界面中的选项"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Devices"})}),"：要测试其节点的 Z-Wave 设备。选择一个或多个。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Parameter"})}),"：配置参数的编号。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Value"})}),"：要比较的值，可以是原始值或其状态标签。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Bitmask"})}),"：部分参数的位掩码，以数字或十六进制字符串（如 ",(0,i.jsx)(e.code,{children:"0x1"}),"）表示，适用于参数被拆分为多个部分的情况。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Endpoint"})}),"：参数的端点。默认值为 ",(0,i.jsx)(e.code,{children:"0"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Condition passes if"})}),"：当选择了多个节点时，控制结果如何组合："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Any"}),"：只要至少有一个节点匹配即通过（默认）。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"All"}),"：只有当所有节点都匹配时才通过。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"在-yaml-中使用此条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此条件",children:"#"}),"在 YAML 中使用此条件"]}),`
`,(0,i.jsxs)(e.p,{children:["如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 ",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"Automations in YAML"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["在 YAML 中，将此条件特有的设置放在 ",(0,i.jsx)(e.code,{children:"options"})," 下。如果条件使用了 ",(0,i.jsx)(e.code,{children:"target"}),"，请保留它，而 ",(0,i.jsx)(e.code,{children:"alias"})," 和 ",(0,i.jsx)(e.code,{children:"enabled"})," 等通用设置则放在顶层，与 ",(0,i.jsx)(e.code,{children:"condition"})," 并列。"]}),`
`,(0,i.jsxs)(e.p,{children:["在 YAML 中，此条件写作 ",(0,i.jsx)(e.code,{children:"zwave_js.config_parameter"}),"。一个基本示例如下："]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  condition: zwave_js.config_parameter"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  options:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    device_id: 45d7d3230dbb7441473ec883dab294d4"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    parameter: 3"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    value: 255"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["当该节点上的参数 3 为 ",(0,i.jsx)(e.code,{children:"255"})," 时，此条件通过。"]}),`
`,(0,i.jsx)(e.p,{children:"暴露命名值的参数可以按标签而不是按数字进行比较，部分参数则通过位掩码选择："}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  condition: zwave_js.config_parameter"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  options:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    device_id: 45d7d3230dbb7441473ec883dab294d4"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    parameter: 3"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    value: "Enable Beeper"'})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  condition: zwave_js.config_parameter"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  options:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    device_id: 8f4219cfa57e23f6f669c4616c2205e2"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    parameter: 101"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    bitmask: "0x1"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    value: 1"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"device_id"})}),"（",(0,i.jsx)(e.code,{children:"[string, list]"}),"，必需）：要测试其节点的 Z-Wave 设备的一个或多个设备 ID。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"parameter"})}),"（",(0,i.jsx)(e.code,{children:"integer"}),"，必需）：配置参数的编号。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"value"})}),"（",(0,i.jsx)(e.code,{children:"[string, integer, boolean, float]"}),"，必需）：要比较的值，可以是原始值或其状态标签。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"bitmask"})}),"（",(0,i.jsx)(e.code,{children:"[string, integer]"}),"，可选）：部分参数的位掩码，以数字或十六进制字符串（如 ",(0,i.jsx)(e.code,{children:"0x1"}),"）表示，适用于参数被拆分为多个部分的情况。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"endpoint"})}),"（",(0,i.jsx)(e.code,{children:"integer"}),"，可选，默认 ",(0,i.jsx)(e.code,{children:"0"}),"）：参数的端点。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"behavior"})}),"（",(0,i.jsx)(e.code,{children:"string"}),"，可选，默认 ",(0,i.jsx)(e.code,{children:"any"}),"）：当选择了多个节点时，控制结果如何组合："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"any"}),"（用户界面中的 ",(0,i.jsx)(e.strong,{children:"Any"}),"，默认）：只要至少有一个节点匹配即通过。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"all"}),"（用户界面中的 ",(0,i.jsx)(e.strong,{children:"All"}),"）：只有当所有节点都匹配时才通过。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"选择节点",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择节点",children:"#"}),"选择节点"]}),`
`,(0,i.jsx)(e.p,{children:"Z-Wave 节点在 Home Assistant 中表示为一个设备（device），因此此条件使用设备选择器而不是目标（target）来选择节点。选择一个或多个 Z-Wave 设备，条件将测试每个设备背后的节点。"}),`
`,(0,i.jsxs)(e.h2,{id:"多节点时的行为",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#多节点时的行为",children:"#"}),"多节点时的行为"]}),`
`,(0,i.jsxs)(e.p,{children:["当您选择多个设备时，",(0,i.jsx)(e.strong,{children:"Condition passes if"})," 选项控制结果如何组合："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Any"}),"（默认）：只要至少有一个节点的参数匹配，条件即通过。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"All"}),"：只有当所有节点的参数都匹配时，条件才通过。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"须知",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#须知",children:"#"}),"须知"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["参数编号、其允许的值以及任何位掩码都是特定于设备的。请在设备手册中或 ",(0,i.jsx)(e.a,{href:"https://devices.zwave-js.io/",rel:"noopener noreferrer",target:"_blank",children:"Z-Wave JS Config DB"})," 上查找。"]}),`
`,(0,i.jsxs)(e.li,{children:["具有命名值的参数既可以按其原始数字比较，也可以按其标签比较，例如 ",(0,i.jsx)(e.code,{children:"1"})," 或 ",(0,i.jsx)(e.code,{children:'"Enable"'}),"。以字符串形式书写的原始值（如 ",(0,i.jsx)(e.code,{children:'"1"'}),"）同样可以匹配。"]}),`
`,(0,i.jsx)(e.li,{children:"如果所有选定节点都没有该参数，则条件在保存时会被拒绝，因此参数编号中的拼写错误会立即显现，而不是默默地永远不通过。"}),`
`,(0,i.jsx)(e.li,{children:"拥有该参数但值不同的节点只是不匹配。"}),`
`,(0,i.jsxs)(e.li,{children:["当所有选定设备都无法解析为 Z-Wave 节点时，条件不会通过。无法再解析的设备被视为未解析，并会导致 ",(0,i.jsx)(e.strong,{children:"All"})," 失败。"]}),`
`,(0,i.jsxs)(e.li,{children:["要更改参数而不是测试它，请使用 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/zwave_js/index.html#action-zwave_jsset_config_parameter",children:(0,i.jsx)(e.code,{children:"zwave_js.set_config_parameter"})})," 动作（action）。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"亲自尝试",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自尝试",children:"#"}),"亲自尝试"]}),`
`,(0,i.jsxs)(e.p,{children:["准备好测试了吗？前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。"]}),`
`,(0,i.jsxs)(e.h2,{id:"更多示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,i.jsx)(e.p,{children:"此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。"}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(e.kbd,{children:"Cmd"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(e.h3,{id:"自动化仅在门锁蜂鸣器开启时运行夜间例程",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化仅在门锁蜂鸣器开启时运行夜间例程",children:"#"}),"自动化：仅在门锁蜂鸣器开启时运行夜间例程"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器（trigger）"}),"：时间：23:00"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"条件（condition）"}),`：Z-Wave JS configuration parameter
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Devices"}),"：前门锁"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Parameter"}),"：3"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Value"}),"：Enable Beeper"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作（action）"}),"：发送通知消息"]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"检查配置参数的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Warn at night while the lock beeper is enabled"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "23:00:00"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: zwave_js.config_parameter"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      options:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        device_id: 45d7d3230dbb7441473ec883dab294d4"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        parameter: 3"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        value: "Enable Beeper"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "The front door lock will beep tonight."'})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"仍然遇到问题",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然遇到问题",children:"#"}),"仍然遇到问题？"]}),`
`,(0,i.jsxs)(e.p,{children:["要找出条件未通过的原因，可以在自动化编辑器中实时检查该条件，并查看本次运行的跟踪信息。详情请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["如果这些方法都没有帮助，Home Assistant 社区可以快速为你提供帮助：加入 ",(0,i.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,i.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发帖并附上你正在使用的条件以及你期望的结果，或者在",(0,i.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"}),"上分享。"]}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsx)(e.p,{children:`
当你用通俗的语言描述自己的需求时，像 ChatGPT 或 Claude 这样的 AI 助手也能解释条件，或为你推荐合适的条件。`})}),`
`,(0,i.jsxs)(e.h2,{id:"相关条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关条件",children:"#"}),"相关条件"]}),`
`,(0,i.jsx)(e.p,{children:"探索相关条件："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/conditions/zwave_js.value/index.html",children:"Z-Wave JS value"}),"：测试一个或多个节点上的 Z-Wave 值是否等于给定值。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/conditions/zwave_js.node_status/index.html",children:"Z-Wave JS 节点状态"}),"：测试一个或多个 Z-Wave JS 节点是否具有给定状态。"]}),`
`]}),`
`]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(a,{...s})}):a(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fconditions%2Fzwave_js.config_parameter.md"]={toc:[{id:"在用户界面中使用此条件",text:"在用户界面中使用此条件",depth:2},{id:"用户界面中的选项",text:"用户界面中的选项",depth:3},{id:"在-yaml-中使用此条件",text:"在 YAML 中使用此条件",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"选择节点",text:"选择节点",depth:2},{id:"多节点时的行为",text:"多节点时的行为",depth:2},{id:"须知",text:"须知",depth:2},{id:"亲自尝试",text:"亲自尝试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化仅在门锁蜂鸣器开启时运行夜间例程",text:"自动化：仅在门锁蜂鸣器开启时运行夜间例程",depth:3},{id:"仍然遇到问题",text:"仍然遇到问题？",depth:2},{id:"相关条件",text:"相关条件",depth:2}],title:"Z-Wave JS 配置参数",headingTitle:"Z-Wave JS 配置参数",frontmatter:{title:"Z-Wave JS 配置参数",condition:"zwave_js.config_parameter",domain:"zwave_js",description:"测试一个或多个 Z-Wave JS 节点上的配置参数是否具有给定值。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_conditions:["zwave_js.value","zwave_js.node_status"],search:!1},description:"测试一个或多个 Z-Wave JS 节点上的配置参数是否具有给定值。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:d})}}]);