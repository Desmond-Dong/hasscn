"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["sb"],{TA(e,s,n){n.N(s);var i=n.r("X1"),r=n.r("l"),l=n.r("A");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"教程设备需要更换电池时收到通知",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#教程设备需要更换电池时收到通知",children:"#"}),"教程：设备需要更换电池时收到通知"]}),`
`,(0,i.jsx)(s.p,{children:"在本教程中，你将构建一个每日通知，告诉你哪些设备需要更换电池。它会检查你家中所有的电池传感器，筛选出低于你设定阈值的那些，然后发送一条消息，列出每个设备及其所在位置和当前电量百分比。"}),`
`,(0,i.jsx)(s.p,{children:"这是 Home Assistant 社区中最受欢迎的模板之一，也是一个很好的入门级实战模板。你将学习如何遍历一组传感器、按状态筛选、构建列表以及格式化消息。这些技能都可以应用到之后要编写的许多其他模板中。"}),`
`,(0,i.jsxs)(s.p,{children:["如果你只想了解电池状态概览，可以打开 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/maintenance/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/maintenance.svg",alt:"Open 维护仪表盘 in your Home Assistant instance."})}),"。它无需自动化即可显示哪些电池需要关注。"]}),`
`,(0,i.jsxs)(s.h2,{id:"你将构建的内容",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#你将构建的内容",children:"#"}),"你将构建的内容"]}),`
`,(0,i.jsx)(s.p,{children:"一条每天早上送达的通知，消息类似这样："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,i.jsx)(s.code,{children:(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"2 devices need new batteries: Front door lock in Hallway (15%), Motion sensor in Kitchen (12%)."})})})})}),`
`,(0,i.jsx)(s.p,{children:"如果一切正常，你会收到一条令人安心的消息："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,i.jsx)(s.code,{children:(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"All batteries are healthy."})})})})}),`
`,(0,i.jsxs)(s.h2,{id:"开始之前",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开始之前",children:"#"}),"开始之前"]}),`
`,(0,i.jsx)(s.p,{children:"你需要："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"至少一台通过 Home Assistant 报告电量百分比的电池供电设备。Zigbee、Z-Wave 和 Matter 设备通常会自动完成此操作。"}),`
`,(0,i.jsxs)(s.li,{children:["在手机上设置好的通知服务，通常是 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/mobile_app/index.html",children:"Home Assistant Companion 应用"}),"。下面的示例使用 ",(0,i.jsx)(s.code,{children:"notify.send_message"}),"。到时请将 ",(0,i.jsx)(s.code,{children:"notify.my_device"})," 中的 ",(0,i.jsx)(s.code,{children:"my_device"})," 替换为你自己的目标。"]}),`
`,(0,i.jsxs)(s.li,{children:["五分钟时间，并打开",(0,i.jsx)(s.a,{href:"/home-assistant/docs/templating/debugging/index.html#the-template-editor",children:"模板编辑器"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"步骤-1查看你的电池传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#步骤-1查看你的电池传感器",children:"#"}),"步骤 1：查看你的电池传感器"]}),`
`,(0,i.jsxs)(s.p,{children:["在编写任何模板之前，先了解你要处理的内容会很有帮助。打开 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_states/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_states.svg",alt:"Open 设置 > 工具 > 状态 in your Home Assistant instance."})})," 并按 ",(0,i.jsx)(s.code,{children:"battery"})," 筛选。"]}),`
`,`
`,(0,i.jsxs)(s.p,{children:["你应该会看到属性中带有 ",(0,i.jsx)(s.code,{children:"device_class: battery"})," 的电池实体。数值型 ",(0,i.jsx)(s.code,{children:"sensor"})," 实体会在状态列中显示一个数字（如 ",(0,i.jsx)(s.code,{children:"85"})," 或 ",(0,i.jsx)(s.code,{children:"12"}),"）。这些就是下面主模板所使用的实体。如果没有出现电池实体，说明你的设备没有以 ",(0,i.jsx)(s.code,{children:"battery"})," 设备类别暴露电池信息。"]}),`
`,(0,i.jsxs)(s.p,{children:["有些设备通过带有 ",(0,i.jsx)(s.code,{children:"battery"})," 设备类别的 ",(0,i.jsx)(s.code,{children:"binary_sensor"})," 来暴露电池状态。这些实体在电量低时报告 ",(0,i.jsx)(s.code,{children:"on"}),"，否则报告 ",(0,i.jsx)(s.code,{children:"off"}),"。本教程重点介绍数值型 ",(0,i.jsx)(s.code,{children:"sensor"})," 实体，但",(0,i.jsx)(s.a,{href:"#going-further",children:"进一步探索"}),"部分会展示如何同时包含低电量二进制传感器。"]}),`
`,(0,i.jsxs)(s.h2,{id:"步骤-2列出低电量设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#步骤-2列出低电量设备",children:"#"}),"步骤 2：列出低电量设备"]}),`
`,(0,i.jsxs)(s.p,{children:["打开 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_template/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_template.svg",alt:"Open 设置 > 工具 > 模板 in your Home Assistant instance."})})," 并粘贴以下内容："]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set low = namespace(batteries=[]) %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {% for sensor in states.sensor"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    | selectattr('attributes.device_class', 'eq', 'battery')"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    | rejectattr('state', 'in', ['unknown', 'unavailable']) %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    {% if sensor.state | float(100) < 20 %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      {% set device = device_name(sensor.entity_id) or sensor.name %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      {% set low.batteries = low.batteries + [device] %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    {% endif %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {% endfor %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ low.batteries }}"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"['Front door lock', 'Motion sensor', 'Bedroom sensor']\""})]})]})})}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"从左到右阅读："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["创建一个名为 ",(0,i.jsx)(s.code,{children:"low"})," 的命名空间（namespace），其中包含一个空的 ",(0,i.jsx)(s.code,{children:"batteries"})," 列表。"]}),`
`,(0,i.jsxs)(s.li,{children:["对于每个 ",(0,i.jsx)(s.code,{children:"device_class"})," 为 ",(0,i.jsx)(s.code,{children:"battery"})," 的传感器，跳过任何处于 ",(0,i.jsx)(s.code,{children:"unknown"})," 或 ",(0,i.jsx)(s.code,{children:"unavailable"})," 状态的传感器……"]}),`
`,(0,i.jsxs)(s.li,{children:["如果其状态（转换为数字后）低于 ",(0,i.jsx)(s.code,{children:"20"}),"……"]}),`
`,(0,i.jsxs)(s.li,{children:["将该传感器的",(0,i.jsx)(s.strong,{children:"设备"}),"名称添加到 ",(0,i.jsx)(s.code,{children:"low.batteries"})," 中。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["为什么使用设备名称？在现代 Home Assistant 命名方式下，电池传感器自身的名称通常只是“Battery”，这在通知中没什么帮助。",(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/device_name/index.html",children:(0,i.jsx)(s.code,{children:"device_name"})})," 函数会返回传感器所附属设备的友好名称（如“Front door lock”或“Motion sensor”）。有些传感器不属于任何设备，例如你作为辅助元素（helper）创建的电池传感器。对于这些传感器，",(0,i.jsx)(s.code,{children:"device_name"})," 会返回 ",(0,i.jsx)(s.code,{children:"None"}),"，因此 ",(0,i.jsx)(s.code,{children:"or sensor.name"})," 会改用传感器自身的名称。"]}),`
`,(0,i.jsxs)(s.p,{children:["你应该会看到一份电量不足的设备名称列表。如果列表为空，可以临时提高阈值（把 ",(0,i.jsx)(s.code,{children:"20"})," 改成 ",(0,i.jsx)(s.code,{children:"100"}),"）来确认模板是否正常工作。"]}),`
`,(0,i.jsx)(l.P,{type:"note",title:"Note",children:(0,i.jsxs)(s.p,{children:[`
在 `,(0,i.jsx)(s.code,{children:"for"})," 循环内部设置的变量在循环外不会保留，因此 ",(0,i.jsx)(s.code,{children:"low"})," 是用 ",(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/namespace/index.html",children:(0,i.jsx)(s.code,{children:"namespace"})})," 创建的。正是这个对象的属性（",(0,i.jsx)(s.code,{children:"low.batteries"}),"）可以在循环内更新，并在循环结束后仍保留完整列表。有关此特性的更多信息，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/templating/loops-and-conditions/index.html",children:"循环与条件"}),"。"]})}),`
`,(0,i.jsxs)(s.h2,{id:"步骤-3格式化消息",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#步骤-3格式化消息",children:"#"}),"步骤 3：格式化消息"]}),`
`,(0,i.jsx)(s.p,{children:"一个光秃秃的列表并不是你想发送到手机上的内容。添加设备所在的区域、当前电量，并把结果变成一句友好的话。将模板替换为："}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set low = namespace(batteries=[]) %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {% for sensor in states.sensor"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"     | selectattr('attributes.device_class', 'eq', 'battery')"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"     | rejectattr('state', 'in', ['unknown', 'unavailable']) %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    {% if sensor.state | float(100) < 20 %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      {% set device = device_name(sensor.entity_id) or sensor.name %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      {% set area = area_name(sensor.entity_id) %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      {% set label = device ~ (' in ' ~ area if area else '')"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"         ~ ' (' ~ sensor.state ~ '%)' %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      {% set low.batteries = low.batteries + [label] %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    {% endif %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {% endfor %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {% if low.batteries | count == 0 %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    All batteries are healthy."})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {% elif low.batteries | count == 1 %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    1 device needs a new battery: {{ low.batteries[0] }}."})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {% else %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    {{ low.batteries | count }} devices need new batteries: {{"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"       low.batteries | join(', ') }}."})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {% endif %}"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |-"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  3 devices need new batteries: Front door lock in Hallway (15%),"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  Motion sensor in Kitchen (12%), Window sensor in Bedroom (8%)."})})]})})}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"与上一步相比有几处变化："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["两个辅助变量：",(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/device_name/index.html",children:(0,i.jsx)(s.code,{children:"device_name"})})," 返回设备的友好名称，",(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/area_name/index.html",children:(0,i.jsx)(s.code,{children:"area_name"})})," 返回设备所分配到的区域的名称。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"label"})," 为每个设备构建一段格式化文本，组合设备名称、区域（仅在已设置时）和电池百分比。",(0,i.jsx)(s.code,{children:"~"})," 符号用于拼接文本。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsxs)(s.a,{href:"/home-assistant/docs/templating/loops-and-conditions/index.html#multiple-paths-with-elif",children:[(0,i.jsx)(s.code,{children:"if"}),"/",(0,i.jsx)(s.code,{children:"elif"}),"/",(0,i.jsx)(s.code,{children:"else"})]})," 根据列表中的条目数量在三种消息之间进行选择。没有低电量设备时发送友好的“一切正常”消息。只有一个低电量设备时使用单数措辞。两个或更多时输出用逗号连接的完整列表。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["试着修改模板。更改阈值、去掉 ",(0,i.jsx)(s.code,{children:"%"}),"、重新组织消息措辞。模板编辑器会随你的输入实时更新，因此你可以立即看到每次修改的结果。"]}),`
`,(0,i.jsxs)(s.h2,{id:"步骤-4创建自动化",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#步骤-4创建自动化",children:"#"}),"步骤 4：创建自动化"]}),`
`,(0,i.jsx)(s.p,{children:"现在把这个模板变成一个真正的自动化。"}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择",(0,i.jsx)(s.strong,{children:"创建自动化"}),"，然后选择",(0,i.jsx)(s.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["为其命名：",(0,i.jsx)(s.code,{children:"Low battery notification"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"添加触发器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加触发器",children:"#"}),"添加触发器"]}),`
`,(0,i.jsx)(s.p,{children:"你希望它每天早上运行一次。"}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["在",(0,i.jsx)(s.strong,{children:"当（When）"}),"下，选择",(0,i.jsx)(s.strong,{children:"添加触发器"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择",(0,i.jsx)(s.strong,{children:"时间"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["将时间设置为一个合理的时间，例如 ",(0,i.jsx)(s.code,{children:"09:00:00"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"添加动作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加动作",children:"#"}),"添加动作"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["在",(0,i.jsx)(s.strong,{children:"然后做（Then do）"}),"下，选择",(0,i.jsx)(s.strong,{children:"添加动作"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择",(0,i.jsx)(s.strong,{children:"执行动作（Perform Action）"}),"，然后选择你的 ",(0,i.jsx)(s.code,{children:"notify"})," 动作（如 ",(0,i.jsx)(s.code,{children:"notify.send_message"}),"）。"]}),`
`,(0,i.jsx)(s.li,{children:"在消息字段中填入你在步骤 3 中构建的模板。"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"在 YAML 中，该动作如下所示："}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  - action: notify.send_message"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: notify.my_device"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      title: "Battery check"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      message: >"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        {% set low = namespace(batteries=[]) %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        {% for sensor in states.sensor"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"           | selectattr('attributes.device_class', 'eq', 'battery')"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"           | rejectattr('state', 'in', ['unknown', 'unavailable']) %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          {% if sensor.state | float(100) < 20 %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            {% set device = device_name(sensor.entity_id) or sensor.name %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            {% set area = area_name(sensor.entity_id) %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            {% set label = device ~ (' in ' ~ area if area else '')"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"               ~ ' (' ~ sensor.state ~ '%)' %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            {% set low.batteries = low.batteries + [label] %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          {% endif %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        {% endfor %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        {% if low.batteries | count == 0 %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          All batteries are healthy."})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        {% elif low.batteries | count == 1 %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          1 device needs a new battery: {{ low.batteries[0] }}."})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        {% else %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ low.batteries | count }} devices need new batteries: {{"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"             low.batteries | join(', ') }}."})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        {% endif %}"})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.ol,{start:"4",children:[`
`,(0,i.jsx)(s.li,{children:"保存自动化。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"步骤-5测试它",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#步骤-5测试它",children:"#"}),"步骤 5：测试它"]}),`
`,(0,i.jsx)(s.p,{children:"你肯定不想等到明天早上才知道它是否有效。"}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"打开你的自动化。"}),`
`,(0,i.jsxs)(s.li,{children:["选择",(0,i.jsx)(s.strong,{children:"运行"}),"按钮（或使用三点菜单并选择",(0,i.jsx)(s.strong,{children:"运行动作"}),"）。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["通知应该会在几秒钟内到达你的手机。如果没有，请检查 ",(0,i.jsx)(s.code,{children:"notify"})," 动作名称是否与你系统中的名称一致，并查看自动化的追踪（trace）信息以寻找线索。"]}),`
`,(0,i.jsxs)(s.h2,{id:"进一步探索",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#进一步探索",children:"#"}),"进一步探索"]}),`
`,(0,i.jsx)(s.p,{children:"几种进一步改进的方式："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"“正常”时保持安静"}),"。当列表为空时完全跳过通知。把“一切正常”消息放在一个什么都不做的 ",(0,i.jsx)(s.a,{href:"/home-assistant/docs/templating/loops-and-conditions/index.html#conditions-with-if",children:(0,i.jsx)(s.code,{children:"if"})})," 分支中，或者在通知动作之前使用模板条件。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"不同的阈值"}),"。将 ",(0,i.jsx)(s.code,{children:"20"})," 替换为一个辅助元素输入，这样你就可以从仪表盘上调整阈值，而无需编辑自动化。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"每周而不是每天"}),"。将时间触发器改为更具体的计划，例如“每周一早上 9 点”。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"包含不可用设备"}),"。当前模板会跳过处于 ",(0,i.jsx)(s.code,{children:"unknown"})," 或 ",(0,i.jsx)(s.code,{children:"unavailable"})," 状态的传感器，但这些状态可能意味着电池完全耗尽。你可以为离线设备添加第二个列表，并在消息中提及它们。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"按百分比排序"}),"。如果你有很多设备，可以按电量消耗最多的设备排在最前面的方式对列表排序，这样你就知道该先更换哪个。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"包含低电量二进制传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#包含低电量二进制传感器",children:"#"}),"包含低电量二进制传感器"]}),`
`,(0,i.jsxs)(s.p,{children:["有些设备只报告电池是否电量不足。要包含带有 ",(0,i.jsx)(s.code,{children:"battery"})," 设备类别的 ",(0,i.jsx)(s.code,{children:"binary_sensor"})," 实体，请在数值型电池传感器循环之后、最终消息格式化之前添加这个循环："]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {% for binary_sensor in states.binary_sensor"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"     | selectattr('attributes.device_class', 'eq', 'battery')"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"     | selectattr('state', 'eq', 'on') %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    {% set device = device_name(binary_sensor.entity_id)"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"       or binary_sensor.name %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    {% set area = area_name(binary_sensor.entity_id) %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    {% set label = device ~ (' in ' ~ area if area else '')"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"       ~ ' (Low)' %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    {% set low.batteries = low.batteries + [label] %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {% endfor %}"})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"on"})," 状态表示电池电量低，因此只有需要关注的二进制传感器才会被添加到现有的 ",(0,i.jsx)(s.code,{children:"low.batteries"})," 列表中。"]}),`
`,(0,i.jsxs)(s.h3,{id:"排除特定的电池实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#排除特定的电池实体",children:"#"}),"排除特定的电池实体"]}),`
`,(0,i.jsx)(s.p,{children:"如果某个电池实体不应出现在通知中，请在循环之前创建一个要排除的实体 ID 列表："}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set excluded_entities = ["})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    'sensor.garage_battery',"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    'binary_sensor.attic_low_battery'"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  ] %}"})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["然后在每个电池循环中 ",(0,i.jsx)(s.code,{children:"device_class"})," 过滤器之后添加 ",(0,i.jsx)(s.code,{children:"| rejectattr('entity_id', 'in', excluded_entities)"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"这样既保持了模板的通用性，又可以忽略那些不代表可更换设备电池的电池实体。"}),`
`,(0,i.jsxs)(s.h2,{id:"下一步",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#下一步",children:"#"}),"下一步"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/docs/templating/loops-and-conditions/index.html",children:"循环与条件"}),"页面解释了这里使用的 ",(0,i.jsx)(s.code,{children:"for"})," 循环和 ",(0,i.jsx)(s.code,{children:"if"}),"/",(0,i.jsx)(s.code,{children:"elif"}),"/",(0,i.jsx)(s.code,{children:"else"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/docs/templating/patterns/index.html",children:"常见模板模式"}),"页面有更多类似菜谱的示例。"]}),`
`,(0,i.jsxs)(s.li,{children:["接下来可以尝试",(0,i.jsx)(s.a,{href:"/home-assistant/docs/templating/tutorial-average-temperature/index.html",children:"教程：在仪表盘上显示家中平均温度"}),"，学习如何构建模板传感器。"]}),`
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(a,{...e})}):a(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Ftemplating%2Ftutorial-battery-alerts.md"]={toc:[{id:"你将构建的内容",text:"你将构建的内容",depth:2},{id:"开始之前",text:"开始之前",depth:2},{id:"步骤-1查看你的电池传感器",text:"步骤 1：查看你的电池传感器",depth:2},{id:"步骤-2列出低电量设备",text:"步骤 2：列出低电量设备",depth:2},{id:"步骤-3格式化消息",text:"步骤 3：格式化消息",depth:2},{id:"步骤-4创建自动化",text:"步骤 4：创建自动化",depth:2},{id:"添加触发器",text:"添加触发器",depth:3},{id:"添加动作",text:"添加动作",depth:3},{id:"步骤-5测试它",text:"步骤 5：测试它",depth:2},{id:"进一步探索",text:"进一步探索",depth:2},{id:"包含低电量二进制传感器",text:"包含低电量二进制传感器",depth:3},{id:"排除特定的电池实体",text:"排除特定的电池实体",depth:3},{id:"下一步",text:"下一步",depth:2}],title:"教程：设备需要更换电池时收到通知",headingTitle:"教程：设备需要更换电池时收到通知",frontmatter:{title:"教程：设备需要更换电池时收到通知",description:"一步步构建一个每日通知，列出电量不足的设备。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/docs/templating/loops-and-conditions/"},{title:"循环与条件"},{docs:"/docs/templating/patterns/"},{title:"常见模板模式"},{docs:"/template-functions/selectattr/"},{title:'"`selectattr` 过滤器"'},{docs:"/template-functions/float/"},{title:'"`float` 过滤器"'},{docs:"/integrations/notify/"},{title:"通知（Notify）动作"}],search:!1},description:"一步步构建一个每日通知，列出电量不足的设备。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:t})}}]);