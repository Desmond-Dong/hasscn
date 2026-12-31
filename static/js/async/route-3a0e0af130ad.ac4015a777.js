"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["0lj"],{I0(s,e,n){n.N(e);var r=n.r("X1"),i=n.r("l"),l=n.r("A");function c(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"序列化为-jsonto_json",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#序列化为-jsonto_json",children:"#"}),"序列化为 JSON：to_json"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"to_json"})," 过滤器将 Python 对象（如字典、列表、字符串或数字）转换为 JSON 格式的字符串。它与 ",(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/from_json/index.html",children:(0,r.jsx)(e.code,{children:"from_json"})})," 相反，后者是将 JSON 字符串解析回对象。"]}),`
`,(0,r.jsxs)(e.p,{children:["当您需要向外部服务发送结构化数据时，这至关重要。许多集成（如 MQTT、REST 和 webhook）都期望接收 JSON 格式的负载。例如，您可以用传感器数据构建一个字典，并将其转换为 JSON 以便通过 MQTT 发布，或者为 REST API 调用格式化负载。可选参数让您可以控制输出格式：",(0,r.jsx)(e.code,{children:"pretty_print"})," 添加缩进以提高可读性，",(0,r.jsx)(e.code,{children:"sort_keys"})," 按字母顺序排列键，",(0,r.jsx)(e.code,{children:"ensure_ascii"})," 转义非 ASCII 字符。"]}),`
`,(0,r.jsxs)(e.h2,{id:"用法",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用法",children:"#"}),"用法"]}),`
`,(0,r.jsx)(e.p,{children:"以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。"}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"作为过滤器"})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsx)(e.code,{children:(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{ {"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"temperature"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:": 21.5, "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"humidity"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:": 45} | to_json }}"})]})})})}),`
`,(0,r.jsxs)(e.p,{children:["输出（",(0,r.jsx)(e.code,{children:"string"}),"）：",(0,r.jsx)(e.code,{children:'{"temperature":21.5,"humidity":45}'})]}),`
`,(0,r.jsxs)(e.h2,{id:"函数签名",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#函数签名",children:"#"}),"函数签名"]}),`
`,(0,r.jsx)(e.p,{children:"签名是该模板函数的技术摘要。它显示了函数的名称、它接受的值（称为参数），以及每个参数期望的数据类型（例如一段文本或一个数字）。"}),`
`,(0,r.jsxs)(e.p,{children:["带有 ",(0,r.jsx)(e.code,{children:"="})," 且其后跟有值的函数参数是可选的。如果省略这些参数，将自动使用所示的默认值。"]}),`
`,(0,r.jsxs)(e.p,{children:["不带 ",(0,r.jsx)(e.code,{children:"="})," 的函数参数通常是必需的。少数可选参数没有默认值，因此签名中它们同样不带 ",(0,r.jsx)(e.code,{children:"="}),"。要确认某个参数是否为必需参数，请查看签名下方的参数列表。每个参数都标记为 ",(0,r.jsx)(e.strong,{children:"Required"}),"（必需）或 ",(0,r.jsx)(e.strong,{children:"Optional"}),"（可选）。"]}),`
`,(0,r.jsxs)(e.p,{children:["最常见的没有默认值的可选参数是 ",(0,r.jsx)(e.code,{children:"default"}),"。",(0,r.jsx)(e.code,{children:"default"})," 参数用于设置函数无法产生结果时返回的值，例如，当 ",(0,r.jsx)(e.code,{children:"float"})," 收到的文本不是数字时。如果省略 ",(0,r.jsx)(e.code,{children:"default"}),"，就没有回退值，因此大多数函数会引发错误，模板也会失败。每个函数的参数列表会说明具体会发生什么。如果设置了 ",(0,r.jsx)(e.code,{children:"default"}),"，函数将改为返回你设置的值。"]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"如何阅读函数签名"}),`
`,(0,r.jsxs)(e.p,{children:["下面以 ",(0,r.jsx)(e.code,{children:"round"})," 过滤器的签名为例："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"round("})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"    value: Any,"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"    precision: int = 0,"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'    method: str = "common",'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"    default: Any,"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:") -> float | int | Any"})})]})})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"round"})," 是函数的名称。"]}),`
`,(0,r.jsxs)(e.li,{children:["括号内是参数。每个参数都有一个名称，其后是冒号和该参数期望的值类型。类型只是告诉你应传递哪种值。对于 ",(0,r.jsx)(e.code,{children:"default: Any"}),"，你传递的是任意类型的值，例如 ",(0,r.jsx)(e.code,{children:"0"})," 或 ",(0,r.jsx)(e.code,{children:'"unknown"'}),"，而不是 ",(0,r.jsx)(e.code,{children:"Any"})," 这个词。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"= 0"})," 和 ",(0,r.jsx)(e.code,{children:'= "common"'})," 是默认值。你可以省略 ",(0,r.jsx)(e.code,{children:"precision"})," 和 ",(0,r.jsx)(e.code,{children:"method"}),"，",(0,r.jsx)(e.code,{children:"round"})," 会使用这些默认值。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"default"})," 没有 ",(0,r.jsx)(e.code,{children:"="}),"，但参数列表将 ",(0,r.jsx)(e.code,{children:"default"})," 标记为可选。如果省略 ",(0,r.jsx)(e.code,{children:"default"}),"，且 ",(0,r.jsx)(e.code,{children:"round"})," 收到的值不是数字，",(0,r.jsx)(e.code,{children:"round"})," 会引发错误。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"->"})," 显示函数返回值的类型。"]}),`
`,(0,r.jsxs)(e.li,{children:["在签名中，",(0,r.jsx)(e.code,{children:"|"}),' 表示"或"。该函数返回一个小数、一个整数，或你作为 ',(0,r.jsx)(e.code,{children:"default"})," 传递的值。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"round"})," 是一个过滤器，因此第一个参数 ",(0,r.jsx)(e.code,{children:"value"})," 就是 ",(0,r.jsx)(e.code,{children:"|"})," 之前的值。例如，",(0,r.jsx)(e.code,{children:"{{ 3.14159 | round(2) }}"})," 返回 ",(0,r.jsx)(e.code,{children:"3.14"}),"。"]}),`
`,(0,r.jsx)(e.p,{children:"你会最常看到的类型："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"str"}),"：文本，例如 ",(0,r.jsx)(e.code,{children:'"hello"'})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"int"}),"：整数，例如 ",(0,r.jsx)(e.code,{children:"5"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"float"}),"：小数，例如 ",(0,r.jsx)(e.code,{children:"3.14"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"bool"}),"：",(0,r.jsx)(e.code,{children:"true"})," 或 ",(0,r.jsx)(e.code,{children:"false"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"list"}),"：值列表，例如 ",(0,r.jsx)(e.code,{children:"[1, 2, 3]"}),"。",(0,r.jsx)(e.code,{children:"list[str]"})," 是一个文本列表。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"dict"}),"：键值对的集合，例如 ",(0,r.jsx)(e.code,{children:'{"name": "Kitchen"}'})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"datetime"})," 和 ",(0,r.jsx)(e.code,{children:"timedelta"}),"：日期和时间，以及持续时间。详情请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/templating/dates-and-times/index.html",children:"日期和时间"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"None"}),"：无值"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"Any"}),"：任意类型的值"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"有些签名使用特殊形式："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"*args"})," 表示你可以传递任意数量的值，以逗号分隔。例如，",(0,r.jsx)(e.code,{children:"average(1, 2, 3)"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"value | name(...)"})," 表示该函数是一个过滤器。",(0,r.jsx)(e.code,{children:"|"})," 之前的值会作为第一个参数传递给该过滤器。有些过滤器的签名（例如 ",(0,r.jsx)(e.code,{children:"round"})," 的示例）则将该值显示为括号内的第一个参数。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"python",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"value "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"|"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" to_json"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"("})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    ensure_ascii: bool "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" False"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    pretty_print: bool "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" False"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    sort_keys: bool "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" False"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:")"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" -> "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"str"})]})]})})}),`
`,(0,r.jsxs)(e.h3,{id:"函数参数",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#函数参数",children:"#"}),"函数参数"]}),`
`,(0,r.jsx)(e.p,{children:"以下参数可以提供给此过滤器。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"ensure_ascii"})}),"（",(0,r.jsx)(e.code,{children:"boolean"}),"，可选，默认 ",(0,r.jsx)(e.code,{children:"false"}),"）：如果为 ",(0,r.jsx)(e.code,{children:"true"}),"，输出中的所有非 ASCII 字符都会被转义。默认为 ",(0,r.jsx)(e.code,{children:"false"}),"，即允许 Unicode 字符原样通过。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"pretty_print"})}),"（",(0,r.jsx)(e.code,{children:"boolean"}),"，可选，默认 ",(0,r.jsx)(e.code,{children:"false"}),"）：如果为 ",(0,r.jsx)(e.code,{children:"true"}),"，输出将以缩进格式化以提高可读性。适用于调试或展示结构化数据。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"sort_keys"})}),"（",(0,r.jsx)(e.code,{children:"boolean"}),"，可选，默认 ",(0,r.jsx)(e.code,{children:"false"}),"）：如果为 ",(0,r.jsx)(e.code,{children:"true"}),"，字典键将在输出中按字母顺序排序。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"格式化缩进的输出",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#格式化缩进的输出",children:"#"}),"格式化缩进的输出"]}),`
`,(0,r.jsxs)(e.p,{children:["使用 ",(0,r.jsx)(e.code,{children:"pretty_print"})," 以缩进格式化 JSON，使其在日志或仪表盘中更易于阅读。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  {"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"name"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:": "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Living Room"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"temperature"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:": 21.5}"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | to_json(pretty_print"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"true"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}}"})})]})})}),`
`,(0,r.jsxs)(e.p,{children:["输出（",(0,r.jsx)(e.code,{children:"string"}),"）："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"{"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'  "name": "Living Room",'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'  "temperature": 21.5'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"}"})})]})})}),`
`,(0,r.jsxs)(e.h2,{id:"注意事项",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#注意事项",children:"#"}),"注意事项"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["默认情况下，输出中键和值之间没有空格，这非常适合 MQTT 或 API 负载，但可读性较差。调试时可开启 ",(0,r.jsx)(e.code,{children:"pretty_print"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"无法进行 JSON 序列化的值（如 datetime 对象）会引发错误。请先将它们转换为字符串或数字。"}),`
`,(0,r.jsxs)(e.li,{children:["除非设置 ",(0,r.jsx)(e.code,{children:"sort_keys=true"}),"，否则字典键将保持其原始顺序。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"自己动手试试",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,r.jsxs)(e.p,{children:["准备好测试了吗？打开 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_template/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_template.svg",alt:"Open Settings > Tools > Template in your Home Assistant instance."})}),"，将示例粘贴到",(0,r.jsx)(e.strong,{children:"模板编辑器"}),"中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。"]}),`
`,(0,r.jsxs)(e.h2,{id:"更多示例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,r.jsx)(e.p,{children:"在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。"}),`
`,(0,r.jsxs)(e.h3,{id:"通过-mqtt-发布传感器数据",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通过-mqtt-发布传感器数据",children:"#"}),"通过 MQTT 发布传感器数据"]}),`
`,(0,r.jsx)(e.p,{children:"根据传感器数值构建 JSON 负载，并将其发布到 MQTT 主题。"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: mqtt.publish"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        topic: "home/sensors/living_room"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        payload: >"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {{"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            {"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'              "temperature": states("sensor.living_room_temperature") | float,'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'              "humidity": states("sensor.living_room_humidity") | float,'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'              "timestamp": now() | as_timestamp | int'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            } | to_json"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          }}"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"向-rest-api-发送数据",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#向-rest-api-发送数据",children:"#"}),"向 REST API 发送数据"]}),`
`,(0,r.jsx)(e.p,{children:"将字典格式化为 JSON，用于 RESTful 通知或 webhook。"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: rest_command.send_data"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        payload: >"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {{"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            {"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'              "event": "door_opened",'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'              "entity": "binary_sensor.front_door",'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'              "state": states("binary_sensor.front_door")'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            } | to_json"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          }}"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"排序键以获得一致的输出",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#排序键以获得一致的输出",children:"#"}),"排序键以获得一致的输出"]}),`
`,(0,r.jsxs)(e.p,{children:["当您需要确定性的输出时，请使用 ",(0,r.jsx)(e.code,{children:"sort_keys"}),"，例如在比较 JSON 字符串时。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsx)(e.code,{children:(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{ {"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"z"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:": 1, "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"a"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:": 2, "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"m"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:": 3} | to_json(sort_keys"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"true"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:") }}"})]})})})}),`
`,(0,r.jsxs)(e.p,{children:["输出（",(0,r.jsx)(e.code,{children:"string"}),"）：",(0,r.jsx)(e.code,{children:'{"a":2,"m":3,"z":1}'})]}),`
`,(0,r.jsxs)(e.h2,{id:"仍然遇到问题",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然遇到问题",children:"#"}),"仍然遇到问题？"]}),`
`,(0,r.jsxs)(e.p,{children:["Home Assistant 社区乐于快速提供帮助：加入 ",(0,r.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,r.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你的模板和预期结果，或在",(0,r.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。`})}),`
`,(0,r.jsxs)(e.h2,{id:"相关模板函数",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关模板函数",children:"#"}),"相关模板函数"]}),`
`,(0,r.jsx)(e.p,{children:"这些函数与此函数搭配使用效果良好："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/from_json/index.html",children:"解析 JSON 字符串：from_json"})," - 将 JSON 字符串解析为 Python 对象。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/combine/index.html",children:"合并字典：combine"})," - 将多个字典合并为一个。"]}),`
`]}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(c,{...s})}):c(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Ftemplate-functions%2Fto_json.md"]={toc:[{id:"用法",text:"用法",depth:2},{id:"函数签名",text:"函数签名",depth:2},{id:"函数参数",text:"函数参数",depth:3},{id:"格式化缩进的输出",text:"格式化缩进的输出",depth:2},{id:"注意事项",text:"注意事项",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"通过-mqtt-发布传感器数据",text:"通过 MQTT 发布传感器数据",depth:3},{id:"向-rest-api-发送数据",text:"向 REST API 发送数据",depth:3},{id:"排序键以获得一致的输出",text:"排序键以获得一致的输出",depth:3},{id:"仍然遇到问题",text:"仍然遇到问题？",depth:2},{id:"相关模板函数",text:"相关模板函数",depth:2}],title:"序列化为 JSON：to_json",headingTitle:"序列化为 JSON：to_json",frontmatter:{title:"序列化为 JSON：to_json",function_name:"to_json",description:"将一个值序列化为 JSON 字符串。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",available_as:["filter"],category:"collection",return_type:"string",limited:!0,since:.7,related_functions:["from_json","combine"],search:!1},description:"将一个值序列化为 JSON 字符串。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:a})}}]);