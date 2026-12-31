"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["4d"],{nLm(e,s,n){n.N(s);var r=n.r("X1"),i=n.r("l"),d=n.r("A");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"转换为日期时间as_datetime",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#转换为日期时间as_datetime",children:"#"}),"转换为日期时间：as_datetime"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"as_datetime"}),' 模板函数将日期/时间字符串或 UNIX 时间戳转换为 datetime 对象。给它一个 ISO 8601 格式的字符串（如 "2024-03-15T14:30:00"）或一个数值时间戳，它会返回一个可在模板中使用的正确日期时间。']}),`
`,(0,r.jsxs)(s.p,{children:["许多 传感器 和 集成 会将日期和时间以纯文本字符串或 UNIX 时间戳的形式提供。要将这些值与 ",(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/now/index.html",children:(0,r.jsx)(s.code,{children:"now"})})," 比较、计算时间差或格式化以便显示，你需要先将它们转换为日期时间对象。",(0,r.jsx)(s.code,{children:"as_datetime"})," 会为你处理此转换。它接受 ISO 8601 格式的字符串（Home Assistant 中最常见的格式）以及数值型 UNIX 时间戳。"]}),`
`,(0,r.jsxs)(s.h2,{id:"用法",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用法",children:"#"}),"用法"]}),`
`,(0,r.jsx)(s.p,{children:"以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。"}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"作为函数"})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ as_datetime("}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"2024-03-15T14:30:00+01:00"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") }}"})]})})})}),`
`,(0,r.jsxs)(s.p,{children:["输出（",(0,r.jsx)(s.code,{children:"datetime"}),"）：",(0,r.jsx)(s.code,{children:"2024-03-15 14:30:00+01:00"})]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"作为过滤器"})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"2024-03-15T14:30:00+01:00"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" | as_datetime }}"})]})})})}),`
`,(0,r.jsxs)(s.p,{children:["输出（",(0,r.jsx)(s.code,{children:"datetime"}),"）：",(0,r.jsx)(s.code,{children:"2024-03-15 14:30:00+01:00"})]}),`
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
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"python",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"as_datetime"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"("})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    value: "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"str"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" int"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" float"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    default: Any,"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:")"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" -> datetime "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"|"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" Any"})]})]})})}),`
`,(0,r.jsxs)(s.h3,{id:"函数参数",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#函数参数",children:"#"}),"函数参数"]}),`
`,(0,r.jsx)(s.p,{children:"以下参数可提供给此函数。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"value"})}),"（",(0,r.jsx)(s.code,{children:"[string, float]"}),"，必需）：要转换为日期时间的值。可以是 ISO 8601 格式的字符串或数值型 UNIX 时间戳。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"default"})}),"（",(0,r.jsx)(s.code,{children:"any"}),"，可选）：转换失败时要返回的值，例如 ",(0,r.jsx)(s.code,{children:'"unknown"'}),"。如果省略 ",(0,r.jsx)(s.code,{children:"default"})," 且输入为无效文本，",(0,r.jsx)(s.code,{children:"as_datetime"})," 会返回 ",(0,r.jsx)(s.code,{children:"None"}),"。对于其他无效输入，",(0,r.jsx)(s.code,{children:"as_datetime"})," 会引发错误，模板会失败。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"从-unix-时间戳转换",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-unix-时间戳转换",children:"#"}),"从 UNIX 时间戳转换"]}),`
`,(0,r.jsx)(s.p,{children:"你也可以将数值型 UNIX 时间戳（自 1970 年 1 月 1 日以来的秒数）转换为日期时间对象。"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsx)(s.code,{children:(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ as_datetime(1710510600) }}"})})})})}),`
`,(0,r.jsxs)(s.p,{children:["输出（",(0,r.jsx)(s.code,{children:"datetime"}),"）：",(0,r.jsx)(s.code,{children:"2024-03-15 13:50:00+00:00"})]}),`
`,(0,r.jsxs)(s.h2,{id:"使用默认值",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用默认值",children:"#"}),"使用默认值"]}),`
`,(0,r.jsxs)(s.p,{children:["如果输入字符串可能无效，请提供一个默认值以替代 ",(0,r.jsx)(s.code,{children:"None"}),"。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ as_datetime("}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"not a date"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:", default"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"unknown"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") }}"})]})})})}),`
`,(0,r.jsxs)(s.p,{children:["输出（",(0,r.jsx)(s.code,{children:"string"}),"）：",(0,r.jsx)(s.code,{children:"unknown"})]}),`
`,(0,r.jsxs)(s.h2,{id:"须知",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#须知",children:"#"}),"须知"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["不带时区的字符串会生成不带时区的日期时间。要将其与 ",(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/now/index.html",children:(0,r.jsx)(s.code,{children:"now"})})," 比较，请添加 ",(0,r.jsx)(s.code,{children:"| as_local"})," 将其视为本地时间。带偏移量或 ",(0,r.jsx)(s.code,{children:"Z"})," 后缀的字符串会保留其时区。"]}),`
`,(0,r.jsxs)(s.li,{children:["UNIX 时间戳按 UTC 解释，因此如果需要本地时间，请与 ",(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/as_local/index.html",children:(0,r.jsx)(s.code,{children:"as_local"})})," 串联。"]}),`
`,(0,r.jsxs)(s.li,{children:["未提供默认值时，无效文本会返回 ",(0,r.jsx)(s.code,{children:"None"}),"。其他无效输入（例如列表）会引发错误。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"自己动手试试",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,r.jsxs)(s.p,{children:["准备好测试了吗？打开 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_template/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_template.svg",alt:"Open Settings > Tools > Template in your Home Assistant instance."})}),"，将示例粘贴到",(0,r.jsx)(s.strong,{children:"模板编辑器"}),"中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。"]}),`
`,(0,r.jsxs)(s.h2,{id:"更多示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,r.jsx)(s.p,{children:"在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。"}),`
`,(0,r.jsxs)(s.h3,{id:"将传感器值转换为日期时间",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将传感器值转换为日期时间",children:"#"}),"将传感器值转换为日期时间"]}),`
`,(0,r.jsx)(s.p,{children:"许多传感器将日期存储为字符串。将其转换为日期时间对象以进行比较或计算。"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ as_datetime(states("}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sensor.next_appointment"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:")) }}"})]})})})}),`
`,(0,r.jsxs)(s.p,{children:["输出（",(0,r.jsx)(s.code,{children:"datetime"}),"）：",(0,r.jsx)(s.code,{children:"2024-03-15 14:30:00+01:00"})]}),`
`,(0,r.jsxs)(s.h3,{id:"计算距离未来事件的时间",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#计算距离未来事件的时间",children:"#"}),"计算距离未来事件的时间"]}),`
`,(0,r.jsx)(s.p,{children:"转换来自传感器的日期字符串，并计算距离该事件还有多少小时。"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"set"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" event "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" as_datetime(states("}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sensor.next_appointment"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:")) %}"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ ((event "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"-"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" now()).total_seconds() "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"/"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" 3600) | round(1) }}"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:["输出（",(0,r.jsx)(s.code,{children:"float"}),"）：",(0,r.jsx)(s.code,{children:"3.5"})]}),`
`,(0,r.jsxs)(s.h3,{id:"与-as_local-串联",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#与-as_local-串联",children:"#"}),"与 as_local 串联"]}),`
`,(0,r.jsxs)(s.p,{children:["通过将 ",(0,r.jsx)(s.code,{children:"as_datetime"})," 与 ",(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/as_local/index.html",children:(0,r.jsx)(s.code,{children:"as_local"})})," 串联，将 UTC 日期时间字符串转换为你的本地时区。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ as_datetime("}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"2024-03-15T13:30:00+00:00"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") | as_local }}"})]})})})}),`
`,(0,r.jsxs)(s.p,{children:["输出（",(0,r.jsx)(s.code,{children:"datetime"}),"）：",(0,r.jsx)(s.code,{children:"2024-03-15 14:30:00+01:00"})]}),`
`,(0,r.jsxs)(s.h2,{id:"仍然遇到问题",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然遇到问题",children:"#"}),"仍然遇到问题？"]}),`
`,(0,r.jsxs)(s.p,{children:["Home Assistant 社区乐于快速提供帮助：加入 ",(0,r.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,r.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你的模板和预期结果，或在",(0,r.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,r.jsx)(d.P,{type:"tip",title:"Tip",children:(0,r.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。`})}),`
`,(0,r.jsxs)(s.h2,{id:"相关模板函数",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关模板函数",children:"#"}),"相关模板函数"]}),`
`,(0,r.jsx)(s.p,{children:"这些函数与此函数搭配使用效果良好："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/as_timestamp/index.html",children:"转换为 UNIX 时间戳：as_timestamp"})," - 将日期时间对象或字符串转换为 UNIX 时间戳。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/datetime_test/index.html",children:"测试是否为 datetime：datetime"})," - 测试一个值是否为 datetime。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/as_local/index.html",children:"转换为本地时区：as_local"})," - 将 datetime 对象转换到您的本地时区。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/as_timedelta/index.html",children:"解析持续时间字符串：as_timedelta"})," - 将 ISO 8601 持续时间字符串解析为 timedelta 对象。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/strptime/index.html",children:"解析时间字符串：strptime"})," - 按指定格式将时间字符串解析为 datetime 对象。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/now/index.html",children:"当前本地日期和时间：now"})," - 返回您所在本地时区的当前日期和时间。"]}),`
`]}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(l,{...e})}):l(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Ftemplate-functions%2Fas_datetime.md"]={toc:[{id:"用法",text:"用法",depth:2},{id:"函数签名",text:"函数签名",depth:2},{id:"函数参数",text:"函数参数",depth:3},{id:"从-unix-时间戳转换",text:"从 UNIX 时间戳转换",depth:2},{id:"使用默认值",text:"使用默认值",depth:2},{id:"须知",text:"须知",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"将传感器值转换为日期时间",text:"将传感器值转换为日期时间",depth:3},{id:"计算距离未来事件的时间",text:"计算距离未来事件的时间",depth:3},{id:"与-as_local-串联",text:"与 as_local 串联",depth:3},{id:"仍然遇到问题",text:"仍然遇到问题？",depth:2},{id:"相关模板函数",text:"相关模板函数",depth:2}],title:"转换为日期时间：as_datetime",headingTitle:"转换为日期时间：as_datetime",frontmatter:{title:"转换为日期时间：as_datetime",function_name:"as_datetime",description:"将字符串或时间戳转换为日期时间对象。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",available_as:["function","filter"],category:"datetime",return_type:"datetime",limited:!0,since:2021.12,related_functions:["as_timestamp","datetime","as_local","as_timedelta","strptime","now"],search:!1},description:"将字符串或时间戳转换为日期时间对象。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:a})}}]);