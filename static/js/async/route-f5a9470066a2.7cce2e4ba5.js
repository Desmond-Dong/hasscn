"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["xfq"],{Qll(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function d(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"解析-json-字符串from_json",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解析-json-字符串from_json",children:"#"}),"解析 JSON 字符串：from_json"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"from_json"})," 过滤器接收一个 JSON 格式的字符串，并将其解析为 Python 对象（字典、列表、字符串、数字或布尔值）。它与 ",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/to_json/index.html",children:(0,n.jsx)(s.code,{children:"to_json"})})," 相反，后者是将对象转换为 JSON 字符串。"]}),`
`,(0,n.jsxs)(s.p,{children:["在处理从外部服务接收的数据时，这至关重要。许多集成将 JSON 数据以字符串形式存储在实体状态或属性中。例如，MQTT 消息、REST 传感器响应和 webhook 负载通常以 JSON 字符串的形式到达，你需要先解析它们才能访问其中的各个值。解析后，你可以使用标准的字典和列表操作来提取所需的数据。可选的 ",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/default/index.html",children:(0,n.jsx)(s.code,{children:"default"})})," 参数让你可以在 JSON 无效时提供一个回退值，从而避免模板中出现错误。"]}),`
`,(0,n.jsxs)(s.h2,{id:"用法",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用法",children:"#"}),"用法"]}),`
`,(0,n.jsx)(s.p,{children:"以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。"}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.strong,{children:"作为过滤器"})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsx)(s.code,{children:(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"''"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"temperature"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:": 21.5, "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"humidity"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:": 45}"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"''"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" | from_json }}"})]})})})}),`
`,(0,n.jsxs)(s.p,{children:["输出（",(0,n.jsx)(s.code,{children:"dict"}),"）：",(0,n.jsx)(s.code,{children:"{'temperature': 21.5, 'humidity': 45}"})]}),`
`,(0,n.jsxs)(s.h2,{id:"函数签名",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#函数签名",children:"#"}),"函数签名"]}),`
`,(0,n.jsx)(s.p,{children:"签名是该模板函数的技术摘要。它显示了函数的名称、它接受的值（称为参数），以及每个参数期望的数据类型（例如一段文本或一个数字）。"}),`
`,(0,n.jsxs)(s.p,{children:["带有 ",(0,n.jsx)(s.code,{children:"="})," 且其后跟有值的函数参数是可选的。如果省略这些参数，将自动使用所示的默认值。"]}),`
`,(0,n.jsxs)(s.p,{children:["不带 ",(0,n.jsx)(s.code,{children:"="})," 的函数参数通常是必需的。少数可选参数没有默认值，因此签名中它们同样不带 ",(0,n.jsx)(s.code,{children:"="}),"。要确认某个参数是否为必需参数，请查看签名下方的参数列表。每个参数都标记为 ",(0,n.jsx)(s.strong,{children:"Required"}),"（必需）或 ",(0,n.jsx)(s.strong,{children:"Optional"}),"（可选）。"]}),`
`,(0,n.jsxs)(s.p,{children:["最常见的没有默认值的可选参数是 ",(0,n.jsx)(s.code,{children:"default"}),"。",(0,n.jsx)(s.code,{children:"default"})," 参数用于设置函数无法产生结果时返回的值，例如，当 ",(0,n.jsx)(s.code,{children:"float"})," 收到的文本不是数字时。如果省略 ",(0,n.jsx)(s.code,{children:"default"}),"，就没有回退值，因此大多数函数会引发错误，模板也会失败。每个函数的参数列表会说明具体会发生什么。如果设置了 ",(0,n.jsx)(s.code,{children:"default"}),"，函数将改为返回你设置的值。"]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"如何阅读函数签名"}),`
`,(0,n.jsxs)(s.p,{children:["下面以 ",(0,n.jsx)(s.code,{children:"round"})," 过滤器的签名为例："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"round("})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"    value: Any,"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"    precision: int = 0,"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:'    method: str = "common",'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"    default: Any,"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:") -> float | int | Any"})})]})})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"round"})," 是函数的名称。"]}),`
`,(0,n.jsxs)(s.li,{children:["括号内是参数。每个参数都有一个名称，其后是冒号和该参数期望的值类型。类型只是告诉你应传递哪种值。对于 ",(0,n.jsx)(s.code,{children:"default: Any"}),"，你传递的是任意类型的值，例如 ",(0,n.jsx)(s.code,{children:"0"})," 或 ",(0,n.jsx)(s.code,{children:'"unknown"'}),"，而不是 ",(0,n.jsx)(s.code,{children:"Any"})," 这个词。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"= 0"})," 和 ",(0,n.jsx)(s.code,{children:'= "common"'})," 是默认值。你可以省略 ",(0,n.jsx)(s.code,{children:"precision"})," 和 ",(0,n.jsx)(s.code,{children:"method"}),"，",(0,n.jsx)(s.code,{children:"round"})," 会使用这些默认值。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"default"})," 没有 ",(0,n.jsx)(s.code,{children:"="}),"，但参数列表将 ",(0,n.jsx)(s.code,{children:"default"})," 标记为可选。如果省略 ",(0,n.jsx)(s.code,{children:"default"}),"，且 ",(0,n.jsx)(s.code,{children:"round"})," 收到的值不是数字，",(0,n.jsx)(s.code,{children:"round"})," 会引发错误。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"->"})," 显示函数返回值的类型。"]}),`
`,(0,n.jsxs)(s.li,{children:["在签名中，",(0,n.jsx)(s.code,{children:"|"}),' 表示"或"。该函数返回一个小数、一个整数，或你作为 ',(0,n.jsx)(s.code,{children:"default"})," 传递的值。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"round"})," 是一个过滤器，因此第一个参数 ",(0,n.jsx)(s.code,{children:"value"})," 就是 ",(0,n.jsx)(s.code,{children:"|"})," 之前的值。例如，",(0,n.jsx)(s.code,{children:"{{ 3.14159 | round(2) }}"})," 返回 ",(0,n.jsx)(s.code,{children:"3.14"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:"你会最常看到的类型："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"str"}),"：文本，例如 ",(0,n.jsx)(s.code,{children:'"hello"'})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"int"}),"：整数，例如 ",(0,n.jsx)(s.code,{children:"5"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"float"}),"：小数，例如 ",(0,n.jsx)(s.code,{children:"3.14"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"bool"}),"：",(0,n.jsx)(s.code,{children:"true"})," 或 ",(0,n.jsx)(s.code,{children:"false"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"list"}),"：值列表，例如 ",(0,n.jsx)(s.code,{children:"[1, 2, 3]"}),"。",(0,n.jsx)(s.code,{children:"list[str]"})," 是一个文本列表。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"dict"}),"：键值对的集合，例如 ",(0,n.jsx)(s.code,{children:'{"name": "Kitchen"}'})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"datetime"})," 和 ",(0,n.jsx)(s.code,{children:"timedelta"}),"：日期和时间，以及持续时间。详情请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/templating/dates-and-times/index.html",children:"日期和时间"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"None"}),"：无值"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"Any"}),"：任意类型的值"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"有些签名使用特殊形式："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"*args"})," 表示你可以传递任意数量的值，以逗号分隔。例如，",(0,n.jsx)(s.code,{children:"average(1, 2, 3)"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"value | name(...)"})," 表示该函数是一个过滤器。",(0,n.jsx)(s.code,{children:"|"})," 之前的值会作为第一个参数传递给该过滤器。有些过滤器的签名（例如 ",(0,n.jsx)(s.code,{children:"round"})," 的示例）则将该值显示为括号内的第一个参数。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"python",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"value "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"|"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" from_json"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"("})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    default: Any "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"raises error"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:")"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" -> Any"})]})]})})}),`
`,(0,n.jsxs)(s.h3,{id:"函数参数",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#函数参数",children:"#"}),"函数参数"]}),`
`,(0,n.jsx)(s.p,{children:"可以为该过滤器提供以下参数。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"default"})}),"（",(0,n.jsx)(s.code,{children:"any"}),"，可选）：当 JSON 字符串无效或无法解析时返回的值。如果未提供，则在输入无效时会引发错误。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"使用默认值",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用默认值",children:"#"}),"使用默认值"]}),`
`,(0,n.jsx)(s.p,{children:"如果输入可能不是有效的 JSON，请提供一个默认值以避免错误。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsx)(s.code,{children:(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"not valid json"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" | from_json(default"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{}) }}"})]})})})}),`
`,(0,n.jsxs)(s.p,{children:["输出（",(0,n.jsx)(s.code,{children:"dict"}),"）：",(0,n.jsx)(s.code,{children:"{}"})]}),`
`,(0,n.jsxs)(s.h2,{id:"值得了解的信息",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#值得了解的信息",children:"#"}),"值得了解的信息"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果不提供默认值，无效的 JSON 会引发错误，这可能会破坏你的模板。"}),`
`,(0,n.jsxs)(s.li,{children:["JSON 仅使用双引号。像 ",(0,n.jsx)(s.code,{children:"'{\"a\": 1}'"})," 这样的单引号字符串需要包裹一个内部本身使用双引号的字符串。"]}),`
`,(0,n.jsxs)(s.li,{children:["返回匹配的 Python 类型：对象变为 dict，数组变为 list，",(0,n.jsx)(s.code,{children:"null"})," 变为 ",(0,n.jsx)(s.code,{children:"None"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"自己动手试试",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,n.jsxs)(s.p,{children:["准备好测试了吗？打开 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_template/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_template.svg",alt:"Open Settings > Tools > Template in your Home Assistant instance."})}),"，将示例粘贴到",(0,n.jsx)(s.strong,{children:"模板编辑器"}),"中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。"]}),`
`,(0,n.jsxs)(s.h2,{id:"更多示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,n.jsx)(s.p,{children:"在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。"}),`
`,(0,n.jsxs)(s.h3,{id:"解析-mqtt-消息",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解析-mqtt-消息",children:"#"}),"解析 MQTT 消息"]}),`
`,(0,n.jsx)(s.p,{children:"从 JSON 格式的 MQTT 传感器负载中提取一个值。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"set"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" payload "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" states("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sensor.mqtt_sensor"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") | from_json %}"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"Temperature: {{ payload.temperature }}"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"Humidity: {{ payload.humidity }}"})})]})})}),`
`,(0,n.jsxs)(s.p,{children:["输出（",(0,n.jsx)(s.code,{children:"string"}),"）："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"Temperature: 21.5"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"Humidity: 45"})})]})})}),`
`,(0,n.jsxs)(s.h3,{id:"解析-rest-传感器响应",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解析-rest-传感器响应",children:"#"}),"解析 REST 传感器响应"]}),`
`,(0,n.jsx)(s.p,{children:"访问以 JSON 字符串形式存储的 REST API 响应中的嵌套数据。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"set"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" data "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" states("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sensor.api_response"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") | from_json %}"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ data.results | map(attribute"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"name"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") | list }}"})]})]})})}),`
`,(0,n.jsxs)(s.p,{children:["输出（",(0,n.jsx)(s.code,{children:"list"}),"）：",(0,n.jsx)(s.code,{children:'["Item A", "Item B", "Item C"]'})]}),`
`,(0,n.jsxs)(s.h3,{id:"使用默认值进行安全解析",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用默认值进行安全解析",children:"#"}),"使用默认值进行安全解析"]}),`
`,(0,n.jsx)(s.p,{children:"在处理可能并非总是有效 JSON 的数据时，使用默认值可以让你的模板保持正常工作。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"set"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" data "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" states("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sensor.maybe_json"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"   | from_json(default"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"status"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:": "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"unknown"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}) %}"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"Status: {{ data.status }}"})})]})})}),`
`,(0,n.jsxs)(s.p,{children:["输出（",(0,n.jsx)(s.code,{children:"string"}),"）：",(0,n.jsx)(s.code,{children:"Status: unknown"})]}),`
`,(0,n.jsxs)(s.h2,{id:"仍然遇到问题",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然遇到问题",children:"#"}),"仍然遇到问题？"]}),`
`,(0,n.jsxs)(s.p,{children:["Home Assistant 社区乐于快速提供帮助：加入 ",(0,n.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,n.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你的模板和预期结果，或在",(0,n.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。`})}),`
`,(0,n.jsxs)(s.h2,{id:"相关模板函数",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关模板函数",children:"#"}),"相关模板函数"]}),`
`,(0,n.jsx)(s.p,{children:"这些函数与此函数搭配使用效果良好："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/to_json/index.html",children:"序列化为 JSON：to_json"})," - 将一个值序列化为 JSON 字符串。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/combine/index.html",children:"合并字典：combine"})," - 将多个字典合并为一个。"]}),`
`]}),`
`]})]})}function c(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(d,{...e})}):d(e)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Ftemplate-functions%2Ffrom_json.md"]={toc:[{id:"用法",text:"用法",depth:2},{id:"函数签名",text:"函数签名",depth:2},{id:"函数参数",text:"函数参数",depth:3},{id:"使用默认值",text:"使用默认值",depth:2},{id:"值得了解的信息",text:"值得了解的信息",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"解析-mqtt-消息",text:"解析 MQTT 消息",depth:3},{id:"解析-rest-传感器响应",text:"解析 REST 传感器响应",depth:3},{id:"使用默认值进行安全解析",text:"使用默认值进行安全解析",depth:3},{id:"仍然遇到问题",text:"仍然遇到问题？",depth:2},{id:"相关模板函数",text:"相关模板函数",depth:2}],title:"解析 JSON 字符串：from_json",headingTitle:"解析 JSON 字符串：from_json",frontmatter:{title:"解析 JSON 字符串：from_json",function_name:"from_json",description:"将 JSON 字符串解析为 Python 对象。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",available_as:["filter"],category:"collection",return_type:"any",limited:!0,since:.7,related_functions:["to_json","combine"],search:!1},description:"将 JSON 字符串解析为 Python 对象。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:c})}}]);