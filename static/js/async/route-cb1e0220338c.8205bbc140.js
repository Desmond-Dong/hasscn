"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["bgl"],{No(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),d=r.r("A");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"解析时间字符串strptime",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解析时间字符串strptime",children:"#"}),"解析时间字符串：strptime"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"strptime"}),' 模板函数根据你指定的格式解析日期/时间字符串，并返回一个 datetime 对象。给它一个类似 "15/03/2024 14:30" 的字符串，以及与之匹配的格式 "%d/%m/%Y %H:%M"，它就会把文本转换成可以使用的 datetime 对象。']}),`
`,(0,n.jsxs)(s.p,{children:["虽然 ",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/as_datetime/index.html",children:(0,n.jsx)(s.code,{children:"as_datetime"})}),' 可以自动处理 ISO 8601 格式的字符串，但许多 传感器 和外部数据源提供的日期格式并不标准。天气服务可能返回 "March 15, 2024"，日历集成（integration）可能给你 "15/03/2024"，或者自定义传感器可能报告 "2024.03.15 14:30"。',(0,n.jsx)(s.code,{children:"strptime"})," 让你通过准确告知字符串的结构来解析任何日期格式。格式代码遵循 Python 的 strftime/strptime 约定。"]}),`
`,(0,n.jsxs)(s.h2,{id:"用法",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用法",children:"#"}),"用法"]}),`
`,(0,n.jsx)(s.p,{children:"以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。"}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.strong,{children:"作为函数"})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsx)(s.code,{children:(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ strptime("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"15/03/2024 14:30"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"%d/%m/%Y %H:%M"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") }}"})]})})})}),`
`,(0,n.jsxs)(s.p,{children:["输出（",(0,n.jsx)(s.code,{children:"datetime"}),"）：",(0,n.jsx)(s.code,{children:"2024-03-15 14:30:00"})]}),`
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
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"python",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"strptime"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"("})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    string: "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"str"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    fmt: "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"str"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    default: Any,"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:")"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" -> datetime "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"|"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" Any"})]})]})})}),`
`,(0,n.jsxs)(s.h3,{id:"函数参数",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#函数参数",children:"#"}),"函数参数"]}),`
`,(0,n.jsx)(s.p,{children:"以下参数可以提供给此函数。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"string"})}),"（",(0,n.jsx)(s.code,{children:"string"}),"，必需）：要解析的日期/时间字符串。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"fmt"})}),"（",(0,n.jsx)(s.code,{children:"string"}),"，必需）：描述日期/时间字符串结构的格式字符串。使用 Python 的 strftime 格式代码，例如 ",(0,n.jsx)(s.code,{children:"%Y"}),"（年）、",(0,n.jsx)(s.code,{children:"%m"}),"（月）、",(0,n.jsx)(s.code,{children:"%d"}),"（日）、",(0,n.jsx)(s.code,{children:"%H"}),"（小时）、",(0,n.jsx)(s.code,{children:"%M"}),"（分钟）、",(0,n.jsx)(s.code,{children:"%S"}),"（秒）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"default"})}),"（",(0,n.jsx)(s.code,{children:"any"}),"，可选）：当文本无法用给定格式解析时返回的值，例如 ",(0,n.jsx)(s.code,{children:'"unknown"'}),"。如果省略 ",(0,n.jsx)(s.code,{children:"default"})," 且文本无法解析，",(0,n.jsx)(s.code,{children:"strptime"})," 会抛出错误，模板将失败。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"常用格式代码",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常用格式代码",children:"#"}),"常用格式代码"]}),`
`,(0,n.jsx)(s.p,{children:"以下是最常用的格式代码及其含义："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"%Y"}),"：四位年份（例如，",(0,n.jsx)(s.code,{children:"2024"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"%m"}),"：补零的月份（例如，",(0,n.jsx)(s.code,{children:"03"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"%d"}),"：补零的日期（例如，",(0,n.jsx)(s.code,{children:"15"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"%H"}),"：24 小时制的小时（例如，",(0,n.jsx)(s.code,{children:"14"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"%M"}),"：分钟（例如，",(0,n.jsx)(s.code,{children:"30"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"%S"}),"：秒（例如，",(0,n.jsx)(s.code,{children:"00"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"%B"}),"：完整的月份名称（例如，",(0,n.jsx)(s.code,{children:"March"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"%A"}),"：完整的星期名称（例如，",(0,n.jsx)(s.code,{children:"Friday"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"%I"}),"：12 小时制的小时（例如，",(0,n.jsx)(s.code,{children:"02"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"%p"}),"：AM 或 PM"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"使用默认值",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用默认值",children:"#"}),"使用默认值"]}),`
`,(0,n.jsx)(s.p,{children:"如果字符串可能不符合预期的格式，请提供默认值以避免错误。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsx)(s.code,{children:(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ strptime("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"invalid"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"%Y-%m-%d"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:", default"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"unknown"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") }}"})]})})})}),`
`,(0,n.jsxs)(s.p,{children:["输出（",(0,n.jsx)(s.code,{children:"string"}),"）：",(0,n.jsx)(s.code,{children:"unknown"})]}),`
`,(0,n.jsxs)(s.h2,{id:"需要知道的事",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#需要知道的事",children:"#"}),"需要知道的事"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["返回的 datetime 不附带时区，除非格式字符串中包含时区（例如，使用 ",(0,n.jsx)(s.code,{children:"%z"}),"）。请将其与另一个无时区的 datetime 比较，或在与 ",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/now/index.html",children:(0,n.jsx)(s.code,{children:"now"})})," 比较之前添加时区。"]}),`
`,(0,n.jsxs)(s.li,{children:["缺失的组成部分默认为其最小值。只解析时间的格式会给你一个 ",(0,n.jsx)(s.code,{children:"1900-01-01"})," 的 datetime。"]}),`
`,(0,n.jsx)(s.li,{children:"格式字符串必须与输入完全匹配。多余的空格、不同的分隔符或月份名称大小写不匹配都会导致解析失败。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"自己动手试试",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,n.jsxs)(s.p,{children:["准备好测试了吗？打开 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_template/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_template.svg",alt:"Open Settings > Tools > Template in your Home Assistant instance."})}),"，将示例粘贴到",(0,n.jsx)(s.strong,{children:"模板编辑器"}),"中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。"]}),`
`,(0,n.jsxs)(s.h2,{id:"更多示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,n.jsx)(s.p,{children:"在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。"}),`
`,(0,n.jsxs)(s.h3,{id:"解析包含月份名称的日期",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解析包含月份名称的日期",children:"#"}),"解析包含月份名称的日期"]}),`
`,(0,n.jsx)(s.p,{children:"解析使用完整月份名称的日期字符串。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsx)(s.code,{children:(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ strptime("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"March 15, 2024"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"%B %d, %Y"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") }}"})]})})})}),`
`,(0,n.jsxs)(s.p,{children:["输出（",(0,n.jsx)(s.code,{children:"datetime"}),"）：",(0,n.jsx)(s.code,{children:"2024-03-15 00:00:00"})]}),`
`,(0,n.jsxs)(s.h3,{id:"解析-12-小时制时间格式",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解析-12-小时制时间格式",children:"#"}),"解析 12 小时制时间格式"]}),`
`,(0,n.jsx)(s.p,{children:"解析使用 AM/PM 表示法的时间。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsx)(s.code,{children:(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ strptime("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"2:30 PM"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"%I:%M %p"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") }}"})]})})})}),`
`,(0,n.jsxs)(s.p,{children:["输出（",(0,n.jsx)(s.code,{children:"datetime"}),"）：",(0,n.jsx)(s.code,{children:"1900-01-01 14:30:00"})]}),`
`,(0,n.jsxs)(s.h3,{id:"解析并与-now-比较",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解析并与-now-比较",children:"#"}),"解析并与 now 比较"]}),`
`,(0,n.jsx)(s.p,{children:"解析来自传感器的日期字符串，并检查它是否已过去。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"set"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" event_date "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" strptime(states("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sensor.next_event"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"), "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"%Y-%m-%d %H:%M"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") %}"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ event_date "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"<"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" now().replace(tzinfo"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"none"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") }}"})]})]})})}),`
`,(0,n.jsxs)(s.p,{children:["输出（",(0,n.jsx)(s.code,{children:"boolean"}),"）：",(0,n.jsx)(s.code,{children:"false"})]}),`
`,(0,n.jsxs)(s.h2,{id:"仍然遇到问题",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然遇到问题",children:"#"}),"仍然遇到问题？"]}),`
`,(0,n.jsxs)(s.p,{children:["Home Assistant 社区乐于快速提供帮助：加入 ",(0,n.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,n.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你的模板和预期结果，或在",(0,n.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,n.jsx)(d.P,{type:"tip",title:"Tip",children:(0,n.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。`})}),`
`,(0,n.jsxs)(s.h2,{id:"相关模板函数",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关模板函数",children:"#"}),"相关模板函数"]}),`
`,(0,n.jsx)(s.p,{children:"这些函数与此函数搭配使用效果良好："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/as_datetime/index.html",children:"转换为日期时间：as_datetime"})," - 将字符串或时间戳转换为日期时间对象。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/as_timestamp/index.html",children:"转换为 UNIX 时间戳：as_timestamp"})," - 将日期时间对象或字符串转换为 UNIX 时间戳。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/now/index.html",children:"当前本地日期和时间：now"})," - 返回您所在本地时区的当前日期和时间。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/timestamp_custom/index.html",children:"使用自定义格式格式化时间戳：timestamp_custom"})," - 使用自定义格式将 UNIX 时间戳格式化为字符串。"]}),`
`]}),`
`]})]})}function c(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(l,{...e})}):l(e)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Ftemplate-functions%2Fstrptime.md"]={toc:[{id:"用法",text:"用法",depth:2},{id:"函数签名",text:"函数签名",depth:2},{id:"函数参数",text:"函数参数",depth:3},{id:"常用格式代码",text:"常用格式代码",depth:2},{id:"使用默认值",text:"使用默认值",depth:2},{id:"需要知道的事",text:"需要知道的事",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"解析包含月份名称的日期",text:"解析包含月份名称的日期",depth:3},{id:"解析-12-小时制时间格式",text:"解析 12 小时制时间格式",depth:3},{id:"解析并与-now-比较",text:"解析并与 now 比较",depth:3},{id:"仍然遇到问题",text:"仍然遇到问题？",depth:2},{id:"相关模板函数",text:"相关模板函数",depth:2}],title:"解析时间字符串：strptime",headingTitle:"解析时间字符串：strptime",frontmatter:{title:"解析时间字符串：strptime",function_name:"strptime",description:"按指定格式将时间字符串解析为 datetime 对象。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",available_as:["function"],category:"datetime",return_type:"datetime",limited:!0,since:.7,related_functions:["as_datetime","as_timestamp","now","timestamp_custom"],search:!1},description:"按指定格式将时间字符串解析为 datetime 对象。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:c})}}]);