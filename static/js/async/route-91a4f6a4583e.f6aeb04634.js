"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["5bx"],{IQ(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l"),t=n.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"使用状态",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用状态",children:"#"}),"使用状态"]}),`
`,(0,i.jsxs)(e.p,{children:["Home Assistant 将你家中的一切都作为一组实体（entities）来进行跟踪。每个实体都有一个",(0,i.jsx)(e.strong,{children:"状态"}),"（state，即其当前值），通常还有几个",(0,i.jsx)(e.strong,{children:"属性"}),"（attributes，即关于它的额外细节）。当你编写模板时，几乎总是在从一个或多个实体读取状态或属性。"]}),`
`,(0,i.jsx)(e.p,{children:"本页介绍如何在模板中获取这些信息。"}),`
`,(0,i.jsxs)(e.h2,{id:"首先去看看你的状态",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#首先去看看你的状态",children:"#"}),"首先，去看看你的状态"]}),`
`,(0,i.jsxs)(e.p,{children:["在编写任何一行模板之前，先花五分钟看看",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_states/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_states.svg",alt:"Open 设置 > 工具 > 状态 in your Home Assistant instance."})}),"页面。Home Assistant 在这里显示它所知道的每一个实体、其当前状态以及所有属性。"]}),`
`,(0,i.jsx)(e.p,{children:"例如，你的室外温度传感器可能会显示如下内容："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"Entity:     sensor.outdoor_temperature"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"State:      22.5"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"Attributes:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"  unit_of_measurement: °C"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"  device_class: temperature"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"  friendly_name: Outdoor temperature"})})]})})}),`
`,(0,i.jsx)(e.p,{children:"这一个实体包含："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["一个",(0,i.jsx)(e.strong,{children:"实体 ID"}),"（",(0,i.jsx)(e.code,{children:"sensor.outdoor_temperature"}),"）。这是你用来查找它的名称。"]}),`
`,(0,i.jsxs)(e.li,{children:["一个",(0,i.jsx)(e.strong,{children:"状态"}),"（",(0,i.jsx)(e.code,{children:"22.5"}),"）。这是实体的主要值。"]}),`
`,(0,i.jsxs)(e.li,{children:["几个",(0,i.jsx)(e.strong,{children:"属性"}),"（计量单位、设备类型、友好名称）。这些是伴随状态的额外信息。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["当你编写 ",(0,i.jsx)(e.code,{children:"{{ states('sensor.outdoor_temperature') }}"})," 时，Home Assistant 会查找那个确切的实体 ID 并返回其状态。就是这么直接。"]}),`
`,(0,i.jsx)(t.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(e.p,{children:[`
在编写模板时，请在单独的浏览器标签页中保持`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_states/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_states.svg",alt:"Open 设置 > 工具 > 状态 in your Home Assistant instance."})}),"页面打开。你可以搜索实体，确切查看它们的状态和属性，并确保实体 ID 拼写正确。这是你能养成的最有用的调试习惯。"]})}),`
`,(0,i.jsxs)(e.h2,{id:"读取状态",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#读取状态",children:"#"}),"读取状态"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/states/index.html",children:(0,i.jsx)(e.code,{children:"states"})})," 函数返回实体的当前状态。你将实体 ID 作为文本传给它。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  The kitchen light is {{ states('light.kitchen') }}."})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "The kitchen light is on."'})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"每个状态都是文本",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#每个状态都是文本",children:"#"}),"每个状态都是文本"]}),`
`,(0,i.jsxs)(e.p,{children:["这里有一个几乎每个人都会至少踩一次的坑。",(0,i.jsx)(e.strong,{children:"Home Assistant 将每个实体的状态都存储为文本。"}),"即使传感器看起来在给你一个数字，",(0,i.jsx)(e.code,{children:"states()"})," 返回的也是一段文本。所以 ",(0,i.jsx)(e.code,{children:"states('sensor.outdoor_temperature')"})," 返回的是文本 ",(0,i.jsx)(e.code,{children:"'22.5'"}),"，而不是数字 ",(0,i.jsx)(e.code,{children:"22.5"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["为什么这很重要？因为你无法用文本进行数学运算，而且将文本与数字比较会产生令人意外的结果。例如，",(0,i.jsx)(e.code,{children:"'6' < '10'"})," 是 ",(0,i.jsx)(e.code,{children:"False"}),"（文本按字母顺序排序，所以 ",(0,i.jsx)(e.code,{children:"'6'"})," 排在 ",(0,i.jsx)(e.code,{children:"'1'"})," 之后）。如果你直接进行数学运算，会得到错误或错误的结果。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ states('sensor.outdoor_temperature') | float(0) + 5 }}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "27.5"'})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"| float(0)"})," 部分将文本转换为数字。",(0,i.jsx)(e.code,{children:"0"})," 是一个回退值：如果转换失败（也许传感器离线了），模板会使用 ",(0,i.jsx)(e.code,{children:"0"})," 而不是崩溃。"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"经验法则："}),"每当你要对传感器状态进行数学运算或数字比较时，先加上 ",(0,i.jsx)(e.code,{children:"| float(0)"})," 或 ",(0,i.jsx)(e.code,{children:"| int(0)"}),"。这不是可选项，这就是模板的工作方式。"]}),`
`,(0,i.jsxs)(e.h3,{id:"状态有-255-个字符的限制",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#状态有-255-个字符的限制",children:"#"}),"状态有 255 个字符的限制"]}),`
`,(0,i.jsx)(e.p,{children:"存储在实体状态中的文本最多只能有 255 个字符。Home Assistant 强制执行此限制，以便状态能够放入数据库和仪表盘中。如果你的模板传感器需要生成更长的内容（比如一个名称列表、一个格式化的表格或一段长文字），请将其存储在属性中。属性没有同样的限制。"}),`
`,(0,i.jsxs)(e.h3,{id:"当实体缺失或不可用时",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#当实体缺失或不可用时",children:"#"}),"当实体缺失或不可用时"]}),`
`,(0,i.jsx)(e.p,{children:"Home Assistant 有两个特殊的状态值用于处理出错的情况："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"unknown"})})," 表示实体存在，但 Home Assistant 目前不知道它的值。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"unavailable"})})," 表示实体完全无法访问。可能是设备离线，或者某个集成（integration）加载失败。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["如果你请求一个根本不存在的实体，也会得到文本 ",(0,i.jsx)(e.code,{children:"unknown"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["依赖实时值的模板应该优雅地处理这些情况。添加数字回退值（",(0,i.jsx)(e.code,{children:"| float(0)"}),"）可以解决大多数数学问题。对于判断逻辑，请使用 ",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/has_value/index.html",children:(0,i.jsx)(e.code,{children:"has_value"})}),"（下文介绍）。"]}),`
`,(0,i.jsxs)(e.h2,{id:"读取属性",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#读取属性",children:"#"}),"读取属性"]}),`
`,(0,i.jsx)(e.p,{children:"属性携带关于实体的额外细节。灯具有亮度和颜色的属性。天气实体有预报数据的属性。媒体播放器有当前曲目的属性。"}),`
`,(0,i.jsxs)(e.p,{children:["要读取属性，请使用 ",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/state_attr/index.html",children:(0,i.jsx)(e.code,{children:"state_attr"})}),"："]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  The kitchen light is at {{ state_attr('light.kitchen', 'brightness') }}."})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "The kitchen light is at 192."'})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["与状态一样，如果实体不存在或属性未设置，你将得不到任何内容（",(0,i.jsx)(e.code,{children:"none"}),"）。对于数学运算，请添加回退值："]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ state_attr('light.kitchen', 'brightness') | int(0) }}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "192"'})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["你可以通过查看",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_states/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_states.svg",alt:"Open 设置 > 工具 > 状态 in your Home Assistant instance."})}),"页面来找到实体的属性名称。"]}),`
`,(0,i.jsxs)(e.h2,{id:"读取状态对象",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#读取状态对象",children:"#"}),"读取状态对象"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/states/index.html",children:(0,i.jsx)(e.code,{children:"states"})})," 只返回文本形式的状态。要读取关于实体的更多信息，请使用其状态对象：",(0,i.jsx)(e.code,{children:"states."})," 后跟实体 ID，例如 ",(0,i.jsx)(e.code,{children:"states.sensor.outdoor_temperature"}),"。"]}),`
`,(0,i.jsx)(e.p,{children:"状态对象具有以下属性："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"state"}),": The state, as text."]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"state_with_unit"}),": The state followed by its unit, such as ",(0,i.jsx)(e.code,{children:"22.5 °C"}),". For sensors, the value is rounded the way Home Assistant shows it. Only available in templates."]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"attributes"}),": The attributes, such as ",(0,i.jsx)(e.code,{children:"attributes.brightness"}),"."]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"name"}),": The full name of the entity. By default, it includes the device name if the entity belongs to a device. To get only the entity name, use ",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/entity_name/index.html",children:(0,i.jsx)(e.code,{children:"entity_name"})}),". For an entity without a ",(0,i.jsx)(e.a,{href:"/home-assistant/faq/unique_id/index.html",children:"unique ID"}),", ",(0,i.jsx)(e.code,{children:"entity_name"})," returns the same value as ",(0,i.jsx)(e.code,{children:"name"}),"."]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"entity_id"}),", ",(0,i.jsx)(e.code,{children:"domain"}),", and ",(0,i.jsx)(e.code,{children:"object_id"}),": The entity ID, and its two parts. For ",(0,i.jsx)(e.code,{children:"sensor.outdoor_temperature"}),", the domain is ",(0,i.jsx)(e.code,{children:"sensor"})," and the object ID is ",(0,i.jsx)(e.code,{children:"outdoor_temperature"}),"."]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"last_changed"}),", ",(0,i.jsx)(e.code,{children:"last_updated"}),", and ",(0,i.jsx)(e.code,{children:"last_reported"}),": When the state last changed, when the state or attributes last changed, and when the entity last reported its state. All three are in UTC."]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"context"}),": The ",(0,i.jsx)(e.a,{href:"/home-assistant/docs/configuration/state_object/index.html#context",children:"context"})," of the state, which tells you what caused the change."]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  It is {{ states.sensor.outdoor_temperature.state_with_unit }} outside."})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "It is 22.5 °C outside."'})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["如果实体不存在，状态对象为 ",(0,i.jsx)(e.code,{children:"none"}),"。读取其某个属性会得到空结果，但进一步读取，例如 ",(0,i.jsx)(e.code,{children:".attributes.unit_of_measurement"}),"，会导致错误。请先检查是否为 ",(0,i.jsx)(e.code,{children:"none"}),"，例如，",(0,i.jsx)(e.code,{children:"{% if states.sensor.outdoor_temperature is not none %}"}),"。如果只需要读取状态或属性，",(0,i.jsx)(e.code,{children:"states()"})," 和 ",(0,i.jsx)(e.code,{children:"state_attr()"})," 更安全。有关所有细节，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/configuration/state_object/index.html#state-object",children:"状态对象"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"检查状态",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#检查状态",children:"#"}),"检查状态"]}),`
`,(0,i.jsxs)(e.p,{children:["你可以使用 ",(0,i.jsx)(e.code,{children:"=="})," 比较状态，但有一个专门的函数更简洁，并且能毫无意外地处理缺失的实体：",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/is_state/index.html",children:(0,i.jsx)(e.code,{children:"is_state"})}),"。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ is_state('light.kitchen', 'on') }}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "True"'})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["这读起来很自然：“",(0,i.jsx)(e.code,{children:"light.kitchen"})," 的状态是否等于 ",(0,i.jsx)(e.code,{children:"on"}),"？”。答案是 ",(0,i.jsx)(e.code,{children:"True"})," 或 ",(0,i.jsx)(e.code,{children:"False"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["对于属性也有一个对应的函数 ",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/is_state_attr/index.html",children:(0,i.jsx)(e.code,{children:"is_state_attr"})}),"："]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ is_state_attr('media_player.living_room', 'source', 'Spotify') }}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "True"'})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["而 ",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/has_value/index.html",children:(0,i.jsx)(e.code,{children:"has_value"})})," 检查实体是否具有可用的状态（不是 ",(0,i.jsx)(e.code,{children:"unknown"})," 或 ",(0,i.jsx)(e.code,{children:"unavailable"}),"）："]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% if has_value('sensor.outdoor_temperature') %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    It is {{ states('sensor.outdoor_temperature') }}°C outside."})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% else %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    The outdoor sensor is unavailable."})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% endif %}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "It is 22.5°C outside."'})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["每当你想在仪表盘或通知中显示友好的消息而不是“unavailable”时，都可以使用 ",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/has_value/index.html",children:(0,i.jsx)(e.code,{children:"has_value"})}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"获取实体列表",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取实体列表",children:"#"}),"获取实体列表"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"states.domain"})," 返回该域（domain，即实体 ID 的第一部分，如 ",(0,i.jsx)(e.code,{children:"light."})," 或 ",(0,i.jsx)(e.code,{children:"sensor."}),"）中的每个实体。这就是你对实体组进行计数、过滤和遍历的方式。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  There are {{ states.light | count }} lights in total."})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "There are 12 lights in total."'})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["将其与 ",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/selectattr/index.html",children:(0,i.jsx)(e.code,{children:"selectattr"})})," 结合使用，可以将列表过滤为你关心的内容。",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/selectattr/index.html",children:(0,i.jsx)(e.code,{children:"selectattr"})})," 可以读作“选择此属性等于此值的实体”："]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Lights that are on:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% for light in states.light | selectattr('state', 'eq', 'on') %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - {{ light.name }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% endfor %}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Lights that are on:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - Kitchen"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - Hallway"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - Desk"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"模板更新的频率",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#模板更新的频率",children:"#"}),"模板更新的频率"]}),`
`,(0,i.jsxs)(e.p,{children:["自动更新的模板，例如",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/template/index.html",children:"模板实体"}),"或 Markdown 卡片中的模板，会在其使用的实体发生更改时重新渲染。为了保持轻量，Home Assistant 限制了使用许多实体的模板重新渲染的频率："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["遍历所有状态的模板，例如 ",(0,i.jsx)(e.code,{children:"states | selectattr('state', 'eq', 'unavailable') | list | count"}),"，最多每分钟重新渲染一次。仅对所有实体计数的模板，例如 ",(0,i.jsx)(e.code,{children:"states | count"}),"，不受限制。它只在添加或删除实体时重新渲染。"]}),`
`,(0,i.jsxs)(e.li,{children:["遍历某个域中所有实体的模板，例如 ",(0,i.jsx)(e.code,{children:"states.light"}),"，最多每秒重新渲染一次。"]}),`
`,(0,i.jsxs)(e.li,{children:["对模板中直接提到的实体的更改，例如 ",(0,i.jsx)(e.code,{children:"states('sensor.outdoor_temperature')"})," 中的实体，总是会让模板立即重新渲染。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["有关详细信息，以及如何使用触发器（trigger）避免此限制，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/template/index.html#rate-limiting-updates",children:"更新速率限制"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"按区域设备标签或楼层查找实体",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按区域设备标签或楼层查找实体",children:"#"}),"按区域、设备、标签或楼层查找实体"]}),`
`,(0,i.jsx)(e.p,{children:"Home Assistant 提供了一系列函数，用于按你的组织方式查找分组的实体："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/area_entities/index.html",children:(0,i.jsx)(e.code,{children:"area_entities"})})," 返回某个区域（area）中的每个实体。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/device_entities/index.html",children:(0,i.jsx)(e.code,{children:"device_entities"})})," 返回与某个设备（device）关联的每个实体。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/label_entities/index.html",children:(0,i.jsx)(e.code,{children:"label_entities"})})," 返回带有给定标签（label）的每个实体。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/floor_entities/index.html",children:(0,i.jsx)(e.code,{children:"floor_entities"})})," 返回某个楼层（floor）上的每个实体。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/integration_entities/index.html",children:(0,i.jsx)(e.code,{children:"integration_entities"})})," 返回由给定集成（integration）创建的每个实体。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["每个函数都有对应的反向函数（例如，",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/area_devices/index.html",children:(0,i.jsx)(e.code,{children:"area_devices"})})," 列出某个区域中的设备）。请在参考文档中浏览",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/areas/index.html",children:"区域"}),"、",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/area_devices/index.html",children:"设备"}),"、",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/floors/index.html",children:"楼层"}),"和",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/labels/index.html",children:"标签"}),"类别以查看完整集合。"]}),`
`,(0,i.jsx)(e.p,{children:"下面是如何列出卧室中已打开的灯："}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Bedroom lights on:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% for entity in area_entities('bedroom') %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {% if entity.startswith('light.') and is_state(entity, 'on') %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - {{ state_attr(entity, 'friendly_name') }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {% endif %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% endfor %}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Bedroom lights on:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - Bedroom ceiling"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - Bedside lamp"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"this-变量在模板实体中",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#this-变量在模板实体中",children:"#"}),(0,i.jsx)(e.code,{children:"this"})," 变量（在模板实体中）"]}),`
`,(0,i.jsxs)(e.p,{children:["当你编写定义",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/template/index.html",children:"模板实体"}),"的模板时，",(0,i.jsx)(e.code,{children:"this"})," 指的是实体本身。当实体需要读取自身的状态或属性而不想硬编码其实体 ID 时，这很有用。例如，下面的传感器在室外传感器不可用时保持其上一个值："]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  template:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - sensor:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        - name: "Outdoor temperature (last known)"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'          unit_of_measurement: "°C"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          state: >"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            {% if has_value('sensor.outdoor_temperature') %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"              {{ states('sensor.outdoor_temperature') }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            {% else %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"              {{ this.state | float(none) }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            {% endif %}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "22.5 (the last value, while the outdoor sensor is unavailable)"'})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["该传感器有单位，因此其状态必须是数字。在它获得值之前，",(0,i.jsx)(e.code,{children:"this.state"})," 是 ",(0,i.jsx)(e.code,{children:"unknown"}),"，因此 ",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/float/index.html",children:(0,i.jsx)(e.code,{children:"float(none)"})})," 会将其转换为 ",(0,i.jsx)(e.code,{children:"none"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["读取自身实体的模板会在该实体更改时重新渲染。如果模板每次都更改该值，例如一个给自己的状态加一的计数器，它会不断自我更新。Home Assistant 会检测到这种循环，停止它，并记录一条“Template loop detected”警告。要计数某些内容，请改用",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/counter/index.html",children:"计数器（counter）"}),"辅助元素。"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"this"})," 仅在 Home Assistant 知道模板属于哪个实体的情况下才存在。这意味着模板实体和某些自动化上下文中可用，但在",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_template/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_template.svg",alt:"Open 设置 > 工具 > 模板 in your Home Assistant instance."})}),"中的",(0,i.jsx)(e.strong,{children:"模板编辑器"}),"中不可用。"]}),`
`,(0,i.jsxs)(e.h2,{id:"trigger-变量在自动化中",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#trigger-变量在自动化中",children:"#"}),(0,i.jsx)(e.code,{children:"trigger"})," 变量（在自动化中）"]}),`
`,(0,i.jsxs)(e.p,{children:["当自动化运行时，它会接收一个 ",(0,i.jsx)(e.code,{children:"trigger"})," 变量，其中包含导致其运行的原因的详细信息。具体字段取决于触发器（trigger）类型；",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/trigger-data/index.html",children:"自动化触发器变量"}),"页面列出了所有这些字段。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.front_door"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        message: >"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ trigger.to_state.name }} was opened at"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ as_local(trigger.to_state.last_changed).strftime('%H:%M') }}."})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Front door was opened at 14:32."'})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"last_changed"})," 是 UTC 时间，因此示例在格式化之前使用 ",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/as_local/index.html",children:(0,i.jsx)(e.code,{children:"as_local"})})," 将其转换为你本地的时区。"]}),`
`,(0,i.jsxs)(e.h2,{id:"后续步骤",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#后续步骤",children:"#"}),"后续步骤"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["结合这些工具的现成示例位于",(0,i.jsx)(e.a,{href:"/home-assistant/docs/templating/patterns/index.html",children:"常见模板模式"}),"页面。"]}),`
`,(0,i.jsxs)(e.li,{children:["状态和实体函数的完整列表在",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/index.html",children:"模板函数参考"}),"中。"]}),`
`,(0,i.jsxs)(e.li,{children:["当模板没有给你预期的结果时，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/templating/debugging/index.html",children:"调试模板"}),"。"]}),`
`]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(a,{...s})}):a(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Ftemplating%2Fstates.md"]={toc:[{id:"首先去看看你的状态",text:"首先，去看看你的状态",depth:2},{id:"读取状态",text:"读取状态",depth:2},{id:"每个状态都是文本",text:"每个状态都是文本",depth:3},{id:"状态有-255-个字符的限制",text:"状态有 255 个字符的限制",depth:3},{id:"当实体缺失或不可用时",text:"当实体缺失或不可用时",depth:3},{id:"读取属性",text:"读取属性",depth:2},{id:"读取状态对象",text:"读取状态对象",depth:2},{id:"检查状态",text:"检查状态",depth:2},{id:"获取实体列表",text:"获取实体列表",depth:2},{id:"模板更新的频率",text:"模板更新的频率",depth:2},{id:"按区域设备标签或楼层查找实体",text:"按区域、设备、标签或楼层查找实体",depth:2},{id:"this-变量在模板实体中",text:"`this` 变量（在模板实体中）",depth:2},{id:"trigger-变量在自动化中",text:"`trigger` 变量（在自动化中）",depth:2},{id:"后续步骤",text:"后续步骤",depth:2}],title:"使用状态",headingTitle:"使用状态",frontmatter:{title:"使用状态",description:"在模板中读取状态、属性和实体信息。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/docs/templating/types/"},{title:"类型与转换"},{docs:"/template-functions/states/"},{title:'"`states` 函数"'},{docs:"/template-functions/state_attr/"},{title:'"`state_attr` 函数"'},{docs:"/template-functions/is_state/"},{title:'"`is_state` 函数"'},{docs:"/template-functions/has_value/"},{title:'"`has_value` 函数"'},{docs:"/template-functions/#state"},{title:"所有状态函数"},{docs:"/template-functions/#entity"},{title:"所有实体函数"}],search:!1},description:"在模板中读取状态、属性和实体信息。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:l})}}]);