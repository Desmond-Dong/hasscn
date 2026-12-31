"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["f3t"],{me3(e,s,n){n.N(s);var r=n.r("X1"),i=n.r("l"),l=n.r("A");function d(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"获取实体状态states",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取实体状态states",children:"#"}),"获取实体状态：states"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"states"})," 模板函数以文本值的形式返回某个实体的当前状态。例如，灯可能返回 ",(0,r.jsx)(s.code,{children:"on"})," 或 ",(0,r.jsx)(s.code,{children:"off"}),"，温度传感器可能返回 ",(0,r.jsx)(s.code,{children:"21.5"}),"，人可能返回 ",(0,r.jsx)(s.code,{children:"home"})," 或 ",(0,r.jsx)(s.code,{children:"away"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["这是 Home Assistant 中最基础的模板函数。每当你想读取传感器的显示值、检查某个设备是否开启，或在通知或计算中使用某个值时，都会用到 ",(0,r.jsx)(s.code,{children:"states()"}),"。它也是一种安全的读取状态的方式。如果实体不存在，它会返回 ",(0,r.jsx)(s.code,{children:"unknown"})," 而不会引发错误。"]}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(s.p,{children:[`
对于仪表盘，`,(0,r.jsx)(s.a,{href:"/home-assistant/dashboards/tile/index.html",children:"Tile 卡片"}),"无需任何模板即可显示实体的状态。当你需要在自动化、通知消息或其他模板中使用该值时，再使用 ",(0,r.jsx)(s.code,{children:"states()"}),"。"]})}),`
`,(0,r.jsxs)(s.h2,{id:"用法",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用法",children:"#"}),"用法"]}),`
`,(0,r.jsx)(s.p,{children:"以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。"}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"作为函数"})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ states("}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sensor.living_room_temperature"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") }}"})]})})})}),`
`,(0,r.jsxs)(s.p,{children:["输出（",(0,r.jsx)(s.code,{children:"string"}),"）：",(0,r.jsx)(s.code,{children:"21.5"})]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"作为过滤器"})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sensor.living_room_temperature"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" | states }}"})]})})})}),`
`,(0,r.jsxs)(s.p,{children:["输出（",(0,r.jsx)(s.code,{children:"string"}),"）：",(0,r.jsx)(s.code,{children:"21.5"})]}),`
`,(0,r.jsxs)(s.h2,{id:"函数签名",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#函数签名",children:"#"}),"函数签名"]}),`
`,(0,r.jsx)(s.p,{children:"签名是该模板函数的技术摘要。它显示了函数的名称、它接受的值（称为参数），以及每个参数期望的数据类型（例如一段文本或一个数字）。"}),`
`,(0,r.jsxs)(s.p,{children:["带有 ",(0,r.jsx)(s.code,{children:"="})," 且其后跟有值的函数参数是可选的。如果省略这些参数，将自动使用所示的默认值。"]}),`
`,(0,r.jsxs)(s.p,{children:["不带 ",(0,r.jsx)(s.code,{children:"="})," 的函数参数通常是必需的。少数可选参数没有默认值，因此签名中它们同样不带 ",(0,r.jsx)(s.code,{children:"="}),"。要确认某个参数是否为必需参数，请查看签名下方的参数列表。每个参数都标记为 ",(0,r.jsx)(s.strong,{children:"Required"}),"（必需）或 ",(0,r.jsx)(s.strong,{children:"Optional"}),"（可选）。"]}),`
`,(0,r.jsxs)(s.p,{children:["最常见的没有默认值的可选参数是 ",(0,r.jsx)(s.code,{children:"default"}),"。",(0,r.jsx)(s.code,{children:"default"})," 参数用于设置函数无法产生结果时返回的值，例如，当 ",(0,r.jsx)(s.code,{children:"float"})," 收到的文本不是数字时。如果省略 ",(0,r.jsx)(s.code,{children:"default"}),"，就没有回退值，因此大多数函数会引发错误，模板也会失败。每个函数的参数列表会说明具体会发生什么。如果设置了 ",(0,r.jsx)(s.code,{children:"default"}),"，函数将改为返回你设置的值。"]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"如何阅读函数签名"}),`
`,(0,r.jsxs)(s.p,{children:["下面以 ",(0,r.jsx)(s.code,{children:"round"})," 过滤器的签名为例："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"round("})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"    value: Any,"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"    precision: int = 0,"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:'    method: str = "common",'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"    default: Any,"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:") -> float | int | Any"})})]})})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"round"})," 是函数的名称。"]}),`
`,(0,r.jsxs)(s.li,{children:["括号内是参数。每个参数都有一个名称，其后是冒号和该参数期望的值类型。类型只是告诉你应传递哪种值。对于 ",(0,r.jsx)(s.code,{children:"default: Any"}),"，你传递的是任意类型的值，例如 ",(0,r.jsx)(s.code,{children:"0"})," 或 ",(0,r.jsx)(s.code,{children:'"unknown"'}),"，而不是 ",(0,r.jsx)(s.code,{children:"Any"})," 这个词。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"= 0"})," 和 ",(0,r.jsx)(s.code,{children:'= "common"'})," 是默认值。你可以省略 ",(0,r.jsx)(s.code,{children:"precision"})," 和 ",(0,r.jsx)(s.code,{children:"method"}),"，",(0,r.jsx)(s.code,{children:"round"})," 会使用这些默认值。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"default"})," 没有 ",(0,r.jsx)(s.code,{children:"="}),"，但参数列表将 ",(0,r.jsx)(s.code,{children:"default"})," 标记为可选。如果省略 ",(0,r.jsx)(s.code,{children:"default"}),"，且 ",(0,r.jsx)(s.code,{children:"round"})," 收到的值不是数字，",(0,r.jsx)(s.code,{children:"round"})," 会引发错误。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"->"})," 显示函数返回值的类型。"]}),`
`,(0,r.jsxs)(s.li,{children:["在签名中，",(0,r.jsx)(s.code,{children:"|"}),' 表示"或"。该函数返回一个小数、一个整数，或你作为 ',(0,r.jsx)(s.code,{children:"default"})," 传递的值。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"round"})," 是一个过滤器，因此第一个参数 ",(0,r.jsx)(s.code,{children:"value"})," 就是 ",(0,r.jsx)(s.code,{children:"|"})," 之前的值。例如，",(0,r.jsx)(s.code,{children:"{{ 3.14159 | round(2) }}"})," 返回 ",(0,r.jsx)(s.code,{children:"3.14"}),"。"]}),`
`,(0,r.jsx)(s.p,{children:"你会最常看到的类型："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"str"}),"：文本，例如 ",(0,r.jsx)(s.code,{children:'"hello"'})]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"int"}),"：整数，例如 ",(0,r.jsx)(s.code,{children:"5"})]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"float"}),"：小数，例如 ",(0,r.jsx)(s.code,{children:"3.14"})]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"bool"}),"：",(0,r.jsx)(s.code,{children:"true"})," 或 ",(0,r.jsx)(s.code,{children:"false"})]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"list"}),"：值列表，例如 ",(0,r.jsx)(s.code,{children:"[1, 2, 3]"}),"。",(0,r.jsx)(s.code,{children:"list[str]"})," 是一个文本列表。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"dict"}),"：键值对的集合，例如 ",(0,r.jsx)(s.code,{children:'{"name": "Kitchen"}'})]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"datetime"})," 和 ",(0,r.jsx)(s.code,{children:"timedelta"}),"：日期和时间，以及持续时间。详情请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/templating/dates-and-times/index.html",children:"日期和时间"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"None"}),"：无值"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Any"}),"：任意类型的值"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"有些签名使用特殊形式："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"*args"})," 表示你可以传递任意数量的值，以逗号分隔。例如，",(0,r.jsx)(s.code,{children:"average(1, 2, 3)"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"value | name(...)"})," 表示该函数是一个过滤器。",(0,r.jsx)(s.code,{children:"|"})," 之前的值会作为第一个参数传递给该过滤器。有些过滤器的签名（例如 ",(0,r.jsx)(s.code,{children:"round"})," 的示例）则将该值显示为括号内的第一个参数。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"python",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"states"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"("})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    entity_id: "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"str"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    rounded: bool "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" False"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    with_unit: bool "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" False"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:")"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" -> "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"str"})]})]})})}),`
`,(0,r.jsxs)(s.h3,{id:"函数参数",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#函数参数",children:"#"}),"函数参数"]}),`
`,(0,r.jsx)(s.p,{children:"以下参数可以提供给此函数。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"entity_id"})}),"（",(0,r.jsx)(s.code,{children:"string"}),"，必需）：要获取状态的实体 ID。以字符串形式返回状态，如果实体不存在或 ID 格式错误，则返回 ",(0,r.jsx)(s.code,{children:"unknown"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"rounded"})}),"（",(0,r.jsx)(s.code,{children:"boolean"}),"，可选，默认 ",(0,r.jsx)(s.code,{children:"false"}),"）：当为 ",(0,r.jsx)(s.code,{children:"true"})," 时，传感器实体的状态会四舍五入到其显示精度，即 UI 中显示的相同舍入方式。你可以在传感器的设置中设置显示精度，或由集成建议一个。其他实体的状态保持不变。省略时，跟随 ",(0,r.jsx)(s.code,{children:"with_unit"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"with_unit"})}),"（",(0,r.jsx)(s.code,{children:"boolean"}),"，可选，默认 ",(0,r.jsx)(s.code,{children:"false"}),"）：当为 ",(0,r.jsx)(s.code,{children:"true"})," 时，在状态后添加一个空格和实体的测量单位，例如 ",(0,r.jsx)(s.code,{children:"21.5 °C"}),"。除非显式设置了 ",(0,r.jsx)(s.code,{children:"rounded"}),"，否则隐含 ",(0,r.jsx)(s.code,{children:"rounded"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"遍历状态",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#遍历状态",children:"#"}),"遍历状态"]}),`
`,(0,r.jsxs)(s.p,{children:["你也可以不带参数使用 ",(0,r.jsx)(s.code,{children:"states"})," 来遍历所有实体，或使用 ",(0,r.jsx)(s.code,{children:"states.domain"})," 来遍历特定域的实体。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"for"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" state "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"in"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" states.sensor %}"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  {{ state.entity_id }}: {{ state.state }}"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"endfor"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" %}"})]})]})})}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(s.p,{children:[`
不确定实体处于什么状态？前往 `,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_states/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_states.svg",alt:"Open Settings > Tools > States in your Home Assistant instance."})})," 查看系统中每个实体的当前状态和所有属性。"]})}),`
`,(0,r.jsxs)(s.h2,{id:"重要状态始终是字符串",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重要状态始终是字符串",children:"#"}),"重要：状态始终是字符串"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"states()"})," 返回的值始终是文本字符串，即使是数值型传感器也是如此。如果你需要用它进行数学运算，请先使用 ",(0,r.jsx)(s.code,{children:"| float"})," 或 ",(0,r.jsx)(s.code,{children:"| int"})," 进行转换。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ states("}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sensor.living_room_temperature"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") | float(0) "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"+"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" 1 }}"})]})})})}),`
`,(0,r.jsxs)(s.p,{children:["输出（",(0,r.jsx)(s.code,{children:"float"}),"）：",(0,r.jsx)(s.code,{children:"22.5"})]}),`
`,(0,r.jsxs)(s.h2,{id:"需要知道的事项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#需要知道的事项",children:"#"}),"需要知道的事项"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["当实体不存在时，返回文本 ",(0,r.jsx)(s.code,{children:"unknown"}),"，而不是 ",(0,r.jsx)(s.code,{children:"None"}),"，也不会报错。"]}),`
`,(0,r.jsxs)(s.li,{children:["结果始终是字符串，即使是数值型传感器。在进行数学运算前，请使用 ",(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/float/index.html",children:(0,r.jsx)(s.code,{children:"float"})})," 或 ",(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/int/index.html",children:(0,r.jsx)(s.code,{children:"int"})})," 进行转换。"]}),`
`,(0,r.jsxs)(s.li,{children:["对不存在的实体使用 ",(0,r.jsx)(s.code,{children:"states.sensor.name.state"}),"（点号表示法）会得到空值并记录一条警告。错误可能发生在下一步，例如当你使用 ",(0,r.jsx)(s.code,{children:"| float"})," 转换空值时。而使用 ",(0,r.jsx)(s.code,{children:'states("sensor.name")'}),"，你会得到 ",(0,r.jsx)(s.code,{children:"unknown"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在启动期间，或当实体不可用时，状态为 ",(0,r.jsx)(s.code,{children:"unknown"})," 或 ",(0,r.jsx)(s.code,{children:"unavailable"}),"。在没有默认值的情况下使用 ",(0,r.jsx)(s.code,{children:"| float"})," 转换该文本会导致错误。请添加默认值，例如 ",(0,r.jsx)(s.code,{children:"| float(0)"}),"，或先使用 ",(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/has_value/index.html",children:(0,r.jsx)(s.code,{children:"has_value"})})," 检查实体。"]}),`
`,(0,r.jsx)(s.li,{children:"当你遍历状态时，实体的顺序是不确定的。它们不会被排序。"}),`
`,(0,r.jsxs)(s.li,{children:["在没有触发器的模板实体中，遍历状态的更新频率较低。遍历所有状态（",(0,r.jsx)(s.code,{children:"states"}),"）最多每分钟更新一次。遍历单个域（如 ",(0,r.jsx)(s.code,{children:"states.light"}),"）最多每秒更新一次。对模板中直接提到的实体的更改仍会立即更新它。详情请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/template/index.html#rate-limiting-updates",children:"更新速率限制"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"自己动手试试",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,r.jsxs)(s.p,{children:["准备好测试了吗？打开 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_template/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_template.svg",alt:"Open Settings > Tools > Template in your Home Assistant instance."})}),"，将示例粘贴到",(0,r.jsx)(s.strong,{children:"模板编辑器"}),"中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。"]}),`
`,(0,r.jsxs)(s.h2,{id:"更多示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,r.jsx)(s.p,{children:"在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。"}),`
`,(0,r.jsxs)(s.h3,{id:"在通知中使用传感器值",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在通知中使用传感器值",children:"#"}),"在通知中使用传感器值"]}),`
`,(0,r.jsxs)(s.p,{children:["在通知消息中包含当前温度读数。使用 ",(0,r.jsx)(s.code,{children:"with_unit=true"})," 自动附加实体的测量单位，这样输出将使用传感器报告的任何单位（°C、°F、K），而无需硬编码。"]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.mobile"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        message: >"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'          The temperature is {{ states("sensor.outside_temperature", with_unit=true) }}'})})]})})}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"在执行操作前检查数值",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在执行操作前检查数值",children:"#"}),"在执行操作前检查数值"]}),`
`,(0,r.jsx)(s.p,{children:"读取传感器值，将其转换为数字，并在条件中使用它。"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ states("}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sensor.humidity"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") | float(0) "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" 70 }}"})]})})})}),`
`,(0,r.jsxs)(s.p,{children:["输出（",(0,r.jsx)(s.code,{children:"boolean"}),"）：",(0,r.jsx)(s.code,{children:"true"})]}),`
`,(0,r.jsxs)(s.h2,{id:"仍然遇到问题",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然遇到问题",children:"#"}),"仍然遇到问题？"]}),`
`,(0,r.jsxs)(s.p,{children:["Home Assistant 社区乐于快速提供帮助：加入 ",(0,r.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,r.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你的模板和预期结果，或在",(0,r.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。`})}),`
`,(0,r.jsxs)(s.h2,{id:"相关模板函数",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关模板函数",children:"#"}),"相关模板函数"]}),`
`,(0,r.jsx)(s.p,{children:"这些函数与此函数搭配使用效果良好："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/is_state/index.html",children:"测试实体状态：is_state"})," - 测试实体（entity）是否处于特定状态。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/state_attr/index.html",children:"获取状态属性：state_attr"})," - 从实体的状态中返回特定属性的值。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/has_value/index.html",children:"检查实体是否有值：has_value"})," - 测试实体是否存在并具有有效状态（不是 unavailable 或 unknown）。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/expand/index.html",children:"将组展开为实体：expand"})," - 将组和地理位置区域展开为单个实体状态对象的列表。"]}),`
`]}),`
`]})]})}function c(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(d,{...e})}):d(e)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Ftemplate-functions%2Fstates.md"]={toc:[{id:"用法",text:"用法",depth:2},{id:"函数签名",text:"函数签名",depth:2},{id:"函数参数",text:"函数参数",depth:3},{id:"遍历状态",text:"遍历状态",depth:2},{id:"重要状态始终是字符串",text:"重要：状态始终是字符串",depth:2},{id:"需要知道的事项",text:"需要知道的事项",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"在通知中使用传感器值",text:"在通知中使用传感器值",depth:3},{id:"在执行操作前检查数值",text:"在执行操作前检查数值",depth:3},{id:"仍然遇到问题",text:"仍然遇到问题？",depth:2},{id:"相关模板函数",text:"相关模板函数",depth:2}],title:"获取实体状态：states",headingTitle:"获取实体状态：states",frontmatter:{title:"获取实体状态：states",function_name:"states",description:"返回实体的状态值，或让你遍历所有实体状态。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",available_as:["function","filter"],category:"state",return_type:"string",limited:!1,since:.7,related_functions:["is_state","state_attr","has_value","expand"],search:!1},description:"返回实体的状态值，或让你遍历所有实体状态。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:c})}}]);