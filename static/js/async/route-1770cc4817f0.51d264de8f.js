"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["hrx"],{At(e,s,n){n.N(s);var r=n.r("X1"),i=n.r("l"),l=n.r("A");function d(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"序列化为-jsontojson",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#序列化为-jsontojson",children:"#"}),"序列化为 JSON：tojson"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"tojson"})," 过滤器将值（如字典、列表、字符串或数字）转换为 JSON 格式的字符串。这是 Jinja 的标准 ",(0,r.jsx)(s.code,{children:"tojson"})," 过滤器。它接受一个可选的 ",(0,r.jsx)(s.code,{children:"indent"})," 参数，用于以缩进方式美化输出。"]}),`
`,(0,r.jsxs)(s.p,{children:["当您需要为外部服务生成 JSON 输出或进行调试时，此过滤器非常有用。如果您需要对输出进行更多控制，请改用 ",(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/to_json/index.html",children:(0,r.jsx)(s.code,{children:"to_json"})})," 过滤器。它提供了额外的选项，例如保留特殊字符原样不变。"]}),`
`,(0,r.jsxs)(s.h2,{id:"用法",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用法",children:"#"}),"用法"]}),`
`,(0,r.jsx)(s.p,{children:"以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。"}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"作为过滤器"})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ {"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"temperature"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:": 21.5, "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"unit"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:": "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"C"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"} | tojson }}"})]})})})}),`
`,(0,r.jsxs)(s.p,{children:["输出（",(0,r.jsx)(s.code,{children:"string"}),"）：",(0,r.jsx)(s.code,{children:'{"temperature": 21.5, "unit": "C"}'})]}),`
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
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"python",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"value "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"|"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" tojson"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"("})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    indent: "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"int"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:" None "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" None"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:")"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" -> "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"str"})]})]})})}),`
`,(0,r.jsxs)(s.h3,{id:"函数参数",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#函数参数",children:"#"}),"函数参数"]}),`
`,(0,r.jsx)(s.p,{children:"以下参数可以提供给此过滤器。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"indent"})}),"（",(0,r.jsx)(s.code,{children:"integer"}),"，可选，默认 ",(0,r.jsx)(s.code,{children:"none"}),"）：美化输出时用于缩进的空格数。设置为 ",(0,r.jsx)(s.code,{children:"none"}),"（默认值）时，输出为紧凑格式，没有额外的空白。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"美化输出",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#美化输出",children:"#"}),"美化输出"]}),`
`,(0,r.jsxs)(s.p,{children:["使用 ",(0,r.jsx)(s.code,{children:"indent"})," 参数以缩进方式格式化 JSON，提高可读性。"]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"使用 2 空格缩进进行美化输出"})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ {"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"name"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:": "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Living Room"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"temperature"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:": 21.5} | tojson(indent"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"2) }}"})]})})})}),`
`,(0,r.jsxs)(s.p,{children:["输出（",(0,r.jsx)(s.code,{children:"string"}),"）："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"{"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:'  "name": "Living Room",'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:'  "temperature": 21.5'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"}"})})]})})}),`
`,(0,r.jsxs)(s.h2,{id:"注意事项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#注意事项",children:"#"}),"注意事项"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["默认输出中每个逗号和冒号后都有一个空格，这与 ",(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/to_json/index.html",children:(0,r.jsx)(s.code,{children:"to_json"})})," 不同，后者生成紧凑的字符串。"]}),`
`,(0,r.jsx)(s.li,{children:"字典的键总是按字母顺序排序。"}),`
`,(0,r.jsxs)(s.li,{children:["某些字符会被转义：",(0,r.jsx)(s.code,{children:"<"}),"、",(0,r.jsx)(s.code,{children:">"}),"、",(0,r.jsx)(s.code,{children:"&"})," 和 ",(0,r.jsx)(s.code,{children:"'"})," 会变成 ",(0,r.jsx)(s.code,{children:"\\u003c"}),"、",(0,r.jsx)(s.code,{children:"\\u003e"}),"、",(0,r.jsx)(s.code,{children:"\\u0026"})," 和 ",(0,r.jsx)(s.code,{children:"\\u0027"}),"。这使得输出可以安全地放置在 HTML 文本、",(0,r.jsx)(s.code,{children:"<script>"})," 元素或使用单引号的 HTML 属性中。双引号不会被转义，因此不要将输出放置在使用双引号的属性中。"]}),`
`,(0,r.jsxs)(s.li,{children:["ASCII 范围之外的字符也会被转义。例如，",(0,r.jsx)(s.code,{children:"°C"})," 会变成 ",(0,r.jsx)(s.code,{children:"\\u00b0C"}),"。要保留这些字符原样不变，请使用 ",(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/to_json/index.html",children:(0,r.jsx)(s.code,{children:"to_json"})}),"。"]}),`
`,(0,r.jsx)(s.li,{children:"日期和时间值以及状态对象无法被转换，否则会导致错误。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"自己动手试试",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,r.jsxs)(s.p,{children:["准备好测试了吗？打开 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_template/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_template.svg",alt:"Open Settings > Tools > Template in your Home Assistant instance."})}),"，将示例粘贴到",(0,r.jsx)(s.strong,{children:"模板编辑器"}),"中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。"]}),`
`,(0,r.jsxs)(s.h2,{id:"更多示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,r.jsx)(s.p,{children:"在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。"}),`
`,(0,r.jsxs)(s.h3,{id:"通过-mqtt-发送-json-载荷",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通过-mqtt-发送-json-载荷",children:"#"}),"通过 MQTT 发送 JSON 载荷"]}),`
`,(0,r.jsx)(s.p,{children:"从传感器的值构建一个字典，并将其序列化以用于 MQTT 发布动作。"}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: mqtt.publish"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        topic: "home/sensors"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        payload: >"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          {{"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            {"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'              "temperature": states("sensor.temperature") | float,'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'              "humidity": states("sensor.humidity") | float'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            } | tojson"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          }}"})})]})})}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"序列化列表",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#序列化列表",children:"#"}),"序列化列表"]}),`
`,(0,r.jsx)(s.p,{children:"将值列表转换为 JSON 数组字符串。"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"on"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"off"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"on"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"] | tojson }}"})]})})})}),`
`,(0,r.jsxs)(s.p,{children:["输出（",(0,r.jsx)(s.code,{children:"string"}),"）：",(0,r.jsx)(s.code,{children:'["on", "off", "on"]'})]}),`
`,(0,r.jsxs)(s.h2,{id:"仍然遇到问题",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然遇到问题",children:"#"}),"仍然遇到问题？"]}),`
`,(0,r.jsxs)(s.p,{children:["Home Assistant 社区乐于快速提供帮助：加入 ",(0,r.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,r.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你的模板和预期结果，或在",(0,r.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。`})}),`
`,(0,r.jsxs)(s.h2,{id:"相关模板函数",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关模板函数",children:"#"}),"相关模板函数"]}),`
`,(0,r.jsx)(s.p,{children:"这些函数与此函数搭配使用效果良好："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/to_json/index.html",children:"序列化为 JSON：to_json"})," - 将一个值序列化为 JSON 字符串。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/from_json/index.html",children:"解析 JSON 字符串：from_json"})," - 将 JSON 字符串解析为 Python 对象。"]}),`
`]}),`
`]})]})}function c(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(d,{...e})}):d(e)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Ftemplate-functions%2Ftojson.md"]={toc:[{id:"用法",text:"用法",depth:2},{id:"函数签名",text:"函数签名",depth:2},{id:"函数参数",text:"函数参数",depth:3},{id:"美化输出",text:"美化输出",depth:2},{id:"注意事项",text:"注意事项",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"通过-mqtt-发送-json-载荷",text:"通过 MQTT 发送 JSON 载荷",depth:3},{id:"序列化列表",text:"序列化列表",depth:3},{id:"仍然遇到问题",text:"仍然遇到问题？",depth:2},{id:"相关模板函数",text:"相关模板函数",depth:2}],title:"序列化为 JSON：tojson",headingTitle:"序列化为 JSON：tojson",frontmatter:{title:"序列化为 JSON：tojson",function_name:"tojson",description:"将值序列化为 JSON 格式的字符串。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",available_as:["filter"],category:"type",return_type:"string",limited:!0,since:.7,related_functions:["to_json","from_json"],search:!1},description:"将值序列化为 JSON 格式的字符串。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:c})}}]);