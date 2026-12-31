"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["5il"],{uqg(s,e,r){r.N(e);var i=r.r("X1"),n=r.r("l"),l=r.r("A");function d(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"z-wave-js-值更新",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#z-wave-js-值更新",children:"#"}),"Z-Wave JS 值更新"]}),`
`,(0,i.jsxs)(e.p,{children:["当节点上的 Z-Wave 值发生变化时，",(0,i.jsx)(e.strong,{children:"Z-Wave JS 值更新"}),"触发器就会触发。使用它来响应 Home Assistant 未作为常规实体状态暴露的值变化，或直接监视特定的命令类（Command Class）值。"]}),`
`,(0,i.jsx)(e.p,{children:"此触发器在以下情况下非常有用："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"您想对未由 Home Assistant 实体表示的 Z-Wave 值执行操作。"}),`
`,(0,i.jsx)(e.li,{children:"设备发送值更新但未改变实体状态，例如，当设备不遵循 Z-Wave 规范时。"}),`
`,(0,i.jsx)(e.li,{children:"您需要按特定的命令类、属性、属性键或端点进行筛选。"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"在用户界面中使用此触发器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在用户界面中使用此触发器",children:"#"}),"在用户界面中使用此触发器"]}),`
`,(0,i.jsx)(e.p,{children:"如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。"}),`
`,(0,i.jsxs)(e.p,{children:["要在自动化中使用 ",(0,i.jsx)(e.strong,{children:"Z-Wave JS 值更新"}),"："]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["打开现有自动化，或选择 ",(0,i.jsx)(e.strong,{children:"创建自动化"})," > ",(0,i.jsx)(e.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"当…时"})," 部分，选择 ",(0,i.jsx)(e.strong,{children:"添加触发器"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"Z-Wave JS 值更新"})," 并选择它。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"设备"}),"、",(0,i.jsx)(e.strong,{children:"实体"})," 或两者下选择要监视的节点。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"命令类"})," 下，选择该值的命令类，并在 ",(0,i.jsx)(e.strong,{children:"属性"})," 下输入其属性。"]}),`
`,(0,i.jsxs)(e.li,{children:["可选地设置 ",(0,i.jsx)(e.strong,{children:"属性键"})," 和 ",(0,i.jsx)(e.strong,{children:"端点"}),"，以进一步缩小所指的值范围。"]}),`
`,(0,i.jsxs)(e.li,{children:["可选地设置 ",(0,i.jsx)(e.strong,{children:"从"})," 和 ",(0,i.jsx)(e.strong,{children:"到"}),"，以便仅在特定的先前值或新值时触发。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"ui-中的选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ui-中的选项",children:"#"}),"UI 中的选项"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Devices"})}),"：要监视其值的 Z-Wave 设备。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Entities"})}),"：应监视其设备的实体。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Command class"})}),"：要监视的 Z-Wave 值的命令类。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Property"})}),"：要监视的 Z-Wave 值的属性。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Property key"})}),"：Z-Wave 值的属性键（如果该值具有属性键）。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Endpoint"})}),"：Z-Wave 值的端点。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"From"})}),"：一个先前值，或先前值的列表。当先前值与其中任意一个匹配时，触发器触发。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"To"})}),"：一个新值，或新值的列表。当新值与其中任意一个匹配时，触发器触发。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"在-yaml-中使用此触发器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此触发器",children:"#"}),"在 YAML 中使用此触发器"]}),`
`,(0,i.jsxs)(e.p,{children:["如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 ",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 ",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/trigger-data/index.html#trigger-properties",children:"模板中的触发器数据"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["在 YAML 中，此触发器写作 ",(0,i.jsx)(e.code,{children:"zwave_js.value_updated"}),"。一个基本示例如下："]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  trigger: zwave_js.value_updated"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  entity_id: lock.front_lock"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  command_class: 98"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  property: "latchStatus"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  to: "opened"'})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["当前锁的 Door Lock 命令类的 ",(0,i.jsx)(e.code,{children:"latchStatus"})," 值变为 ",(0,i.jsx)(e.code,{children:"opened"})," 时，此触发器就会触发。"]}),`
`,(0,i.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"device_id"})," 或 ",(0,i.jsx)(e.code,{children:"entity_id"})," 中至少需要一个。需要 ",(0,i.jsx)(e.code,{children:"command_class"})," 和 ",(0,i.jsx)(e.code,{children:"property"})," 字段来标识要监视的 Z-Wave 值。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"trigger"})}),"（",(0,i.jsx)(e.code,{children:"string"}),"，必需）：触发器类型。对于此触发器，使用 ",(0,i.jsx)(e.code,{children:"zwave_js.value_updated"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"device_id"})}),"（",(0,i.jsx)(e.code,{children:"[string, list]"}),"，可选）：要监视的 Z-Wave 设备的一个或多个设备 ID。必须设置 ",(0,i.jsx)(e.code,{children:"device_id"})," 或 ",(0,i.jsx)(e.code,{children:"entity_id"})," 中的至少一个。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"entity_id"})}),"（",(0,i.jsx)(e.code,{children:"[string, list]"}),"，可选）：应监视其设备的一个或多个实体 ID。必须设置 ",(0,i.jsx)(e.code,{children:"device_id"})," 或 ",(0,i.jsx)(e.code,{children:"entity_id"})," 中的至少一个。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"command_class"})}),"（",(0,i.jsx)(e.code,{children:"integer"}),"，必需）：要监视的 Z-Wave 值的命令类的数字 ID。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"property"})}),"（",(0,i.jsx)(e.code,{children:"[string, integer]"}),"，必需）：要监视的 Z-Wave 值的属性。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"property_key"})}),"（",(0,i.jsx)(e.code,{children:"[string, integer]"}),"，可选）：要监视的 Z-Wave 值的属性键。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"endpoint"})}),"（",(0,i.jsx)(e.code,{children:"integer"}),"，可选）：要监视的 Z-Wave 值的端点。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"from"})}),"（",(0,i.jsx)(e.code,{children:"[string, integer, list]"}),"，可选）：用于匹配的一个先前值或先前值列表。当先前值与列表中的任意值匹配时，触发器触发。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"to"})}),"（",(0,i.jsx)(e.code,{children:"[string, integer, list]"}),"，可选）：用于匹配的一个新值或新值列表。当新值与列表中的任意值匹配时，触发器触发。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"了解更多",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#了解更多",children:"#"}),"了解更多"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["属性名称、属性键和命令类 ID 来自 Z-Wave JS。有关可用值，请参阅 ",(0,i.jsx)(e.a,{href:"https://zwave-js.github.io/node-zwave-js/#/api/valueid",rel:"noopener noreferrer",target:"_blank",children:"Z-Wave JS 文档"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["当 ",(0,i.jsx)(e.code,{children:"from"})," 或 ",(0,i.jsx)(e.code,{children:"to"})," 是列表时，如果值与列表中的任意项匹配，触发器就会触发。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"设备"})," 或 ",(0,i.jsx)(e.strong,{children:"实体"})," 中至少需要一个，并且实体会被解析为其背后的节点。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"可用的触发器数据",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可用的触发器数据",children:"#"}),"可用的触发器数据"]}),`
`,(0,i.jsxs)(e.p,{children:["除了",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/trigger-data/index.html#properties-of-all-triggers",children:"标准自动化触发器数据"}),"之外，此触发器还暴露以下模板变量："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"trigger.device_id"}),"：设备注册表中设备的设备 ID。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"trigger.node_id"}),"：Z-Wave 节点 ID。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"trigger.command_class"}),"：命令类 ID。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"trigger.command_class_name"}),"：命令类名称。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"trigger.property"}),"：Z-Wave 值的属性。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"trigger.property_name"}),"：Z-Wave 值的属性名称。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"trigger.property_key"}),"：Z-Wave 值的属性键。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"trigger.property_key_name"}),"：Z-Wave 值的属性键名称。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"trigger.endpoint"}),"：Z-Wave 值的端点。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"trigger.previous_value"}),"：先前值（尽可能转换为状态名称）。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"trigger.previous_value_raw"}),"：原始先前值。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"trigger.current_value"}),"：当前值（尽可能转换为状态名称）。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"trigger.current_value_raw"}),"：原始当前值。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"更多示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,i.jsx)(e.p,{children:"此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。"}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(e.kbd,{children:"Cmd"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(e.h3,{id:"自动化当继电器报告值更新时刷新相关开关",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化当继电器报告值更新时刷新相关开关",children:"#"}),"自动化：当继电器报告值更新时刷新相关开关"]}),`
`,(0,i.jsxs)(e.p,{children:["某些设备会报告值更新而没有相应的状态变化。当入墙式双继电器开关报告 ",(0,i.jsx)(e.code,{children:"currentValue"})," 更新时，此自动化会刷新相关开关。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：Z-Wave JS 值更新
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"实体"}),"：",(0,i.jsx)(e.code,{children:"switch.in_wall_dual_relay_switch"})]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"命令类"}),"：",(0,i.jsx)(e.code,{children:"37"}),"（Switch Binary）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"属性"}),"：",(0,i.jsx)(e.code,{children:"currentValue"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：刷新值
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：相关开关"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"刷新相关开关的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Refresh related switches on value update"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: zwave_js.value_updated"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: switch.in_wall_dual_relay_switch"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      command_class: 37"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      property: "currentValue"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: zwave_js.refresh_value"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          - switch.in_wall_dual_relay_switch_2"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          - switch.in_wall_dual_relay_switch_3"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化当门锁锁舌打开时做出响应",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化当门锁锁舌打开时做出响应",children:"#"}),"自动化：当门锁锁舌打开时做出响应"]}),`
`,(0,i.jsxs)(e.p,{children:["当所列锁之一的 ",(0,i.jsx)(e.code,{children:"latchStatus"})," 值从 ",(0,i.jsx)(e.code,{children:"closed"})," 或 ",(0,i.jsx)(e.code,{children:"jammed"})," 变为 ",(0,i.jsx)(e.code,{children:"opened"})," 时，此自动化就会触发。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：Z-Wave JS 值更新
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"设备"}),"：Garage Door Lock"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"实体"}),"：",(0,i.jsx)(e.code,{children:"lock.front_lock"}),"、",(0,i.jsx)(e.code,{children:"lock.back_door"})]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"命令类"}),"：",(0,i.jsx)(e.code,{children:"98"}),"（Door Lock）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"属性"}),"：",(0,i.jsx)(e.code,{children:"latchStatus"})]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"从"}),"：",(0,i.jsx)(e.code,{children:"closed"}),"、",(0,i.jsx)(e.code,{children:"jammed"})]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"到"}),"：",(0,i.jsx)(e.code,{children:"opened"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),"：发送通知消息"]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"响应锁舌打开的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify when a lock latch opens"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: zwave_js.value_updated"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      device_id: 45d7d3230dbb7441473ec883dab294d4"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - lock.front_lock"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - lock.back_door"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      command_class: 98"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      property: "latchStatus"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      property_key: null"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      endpoint: 0"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      from:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        - "closed"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        - "jammed"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "opened"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "A lock latch was opened."'})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"仍然没有解决",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然没有解决",children:"#"}),"仍然没有解决？"]}),`
`,(0,i.jsxs)(e.p,{children:["要找出触发器没有反应的原因，请进行它应该响应的更改，然后打开该自动化的跟踪信息。如果自动化没有运行，通常不会有跟踪记录，但某些触发器会记录一条 ",(0,i.jsx)(e.strong,{children:"未触发"})," 的跟踪信息。详情请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["如果这些方法都没有帮助，Home Assistant 社区能快速提供帮助：加入 ",(0,i.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,i.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发帖，说明你正在使用的触发器以及期望发生的情况，或者在",(0,i.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"}),"上分享。"]}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也能解释触发器，或者在你用通俗语言描述需求时，为你推荐合适的触发器。`})}),`
`,(0,i.jsxs)(e.h2,{id:"相关触发器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关触发器",children:"#"}),"相关触发器"]}),`
`,(0,i.jsx)(e.p,{children:"探索相关触发器："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/triggers/zwave_js.event/index.html",children:"收到 Z-Wave JS 事件"}),"：在 Z-Wave JS 控制器、驱动或节点事件上触发，包括 Home Assistant 不会自动处理的事件。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/triggers/state/index.html",children:"状态已更改"}),"：当状态或某个属性发生更改时触发。"]}),`
`]}),`
`]})]})}function c(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(d,{...s})}):d(s)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Ftriggers%2Fzwave_js.value_updated.md"]={toc:[{id:"在用户界面中使用此触发器",text:"在用户界面中使用此触发器",depth:2},{id:"ui-中的选项",text:"UI 中的选项",depth:3},{id:"在-yaml-中使用此触发器",text:"在 YAML 中使用此触发器",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"了解更多",text:"了解更多",depth:2},{id:"可用的触发器数据",text:"可用的触发器数据",depth:3},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化当继电器报告值更新时刷新相关开关",text:"自动化：当继电器报告值更新时刷新相关开关",depth:3},{id:"自动化当门锁锁舌打开时做出响应",text:"自动化：当门锁锁舌打开时做出响应",depth:3},{id:"仍然没有解决",text:"仍然没有解决？",depth:2},{id:"相关触发器",text:"相关触发器",depth:2}],title:"Z-Wave JS 值更新",headingTitle:"Z-Wave JS 值更新",frontmatter:{title:"Z-Wave JS 值更新",trigger:"zwave_js.value_updated",domain:"zwave_js",description:"当 Z-Wave 值更新时触发，包括未作为 Home Assistant 实体暴露的值。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_triggers:["zwave_js.event","state"],search:!1},description:"当 Z-Wave 值更新时触发，包括未作为 Home Assistant 实体暴露的值。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:c})}}]);