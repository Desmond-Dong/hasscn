"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["cqw"],{QbV(e,s,n){n.N(s);var i=n.r("X1"),r=n.r("l"),l=n.r("A");function d(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"人类可读的剩余时间time_until",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#人类可读的剩余时间time_until",children:"#"}),"人类可读的剩余时间：time_until"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"time_until"}),' 模板函数返回一个人类可读的字符串，描述距离未来某个 datetime（日期时间）还剩多少时间。给它一个未来的日期时间，它会返回类似"3 hours"或"2 days 6 hours"的结果，而不是原始的秒数。']}),`
`,(0,i.jsxs)(s.p,{children:['当你想以自然的格式显示倒计时或剩余时间时，这非常有用。例如，显示距离下一个闹钟响起还有多久、为快递显示"45 分钟后送达"，或报告计时器上还剩多少时间。该函数只适用于未来的日期时间。对于过去的日期时间，请改用 ',(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/time_since/index.html",children:(0,i.jsx)(s.code,{children:"time_since"})}),"。你可以使用可选的 precision 参数来控制详细程度，该参数决定包含多少个时间组成部分（年、月、日、小时、分钟、秒）。"]}),`
`,(0,i.jsxs)(s.h2,{id:"用法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用法",children:"#"}),"用法"]}),`
`,(0,i.jsx)(s.p,{children:"以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。"}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"作为函数"})}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,i.jsx)(s.code,{children:(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ time_until(as_datetime(states("}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sensor.next_alarm"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"))) }}"})]})})})}),`
`,(0,i.jsxs)(s.p,{children:["输出（",(0,i.jsx)(s.code,{children:"string"}),"）：",(0,i.jsx)(s.code,{children:"6 hours"})]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"作为过滤器"})}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,i.jsx)(s.code,{children:(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ as_datetime(states("}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sensor.next_alarm"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:")) | time_until }}"})]})})})}),`
`,(0,i.jsxs)(s.p,{children:["输出（",(0,i.jsx)(s.code,{children:"string"}),"）：",(0,i.jsx)(s.code,{children:"6 hours"})]}),`
`,(0,i.jsxs)(s.h2,{id:"函数签名",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#函数签名",children:"#"}),"函数签名"]}),`
`,(0,i.jsx)(s.p,{children:"签名是该模板函数的技术摘要。它显示了函数的名称、它接受的值（称为参数），以及每个参数期望的数据类型（例如一段文本或一个数字）。"}),`
`,(0,i.jsxs)(s.p,{children:["带有 ",(0,i.jsx)(s.code,{children:"="})," 且其后跟有值的函数参数是可选的。如果省略这些参数，将自动使用所示的默认值。"]}),`
`,(0,i.jsxs)(s.p,{children:["不带 ",(0,i.jsx)(s.code,{children:"="})," 的函数参数通常是必需的。少数可选参数没有默认值，因此签名中它们同样不带 ",(0,i.jsx)(s.code,{children:"="}),"。要确认某个参数是否为必需参数，请查看签名下方的参数列表。每个参数都标记为 ",(0,i.jsx)(s.strong,{children:"Required"}),"（必需）或 ",(0,i.jsx)(s.strong,{children:"Optional"}),"（可选）。"]}),`
`,(0,i.jsxs)(s.p,{children:["最常见的没有默认值的可选参数是 ",(0,i.jsx)(s.code,{children:"default"}),"。",(0,i.jsx)(s.code,{children:"default"})," 参数用于设置函数无法产生结果时返回的值，例如，当 ",(0,i.jsx)(s.code,{children:"float"})," 收到的文本不是数字时。如果省略 ",(0,i.jsx)(s.code,{children:"default"}),"，就没有回退值，因此大多数函数会引发错误，模板也会失败。每个函数的参数列表会说明具体会发生什么。如果设置了 ",(0,i.jsx)(s.code,{children:"default"}),"，函数将改为返回你设置的值。"]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"如何阅读函数签名"}),`
`,(0,i.jsxs)(s.p,{children:["下面以 ",(0,i.jsx)(s.code,{children:"round"})," 过滤器的签名为例："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"round("})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"    value: Any,"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"    precision: int = 0,"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:'    method: str = "common",'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"    default: Any,"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:") -> float | int | Any"})})]})})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"round"})," 是函数的名称。"]}),`
`,(0,i.jsxs)(s.li,{children:["括号内是参数。每个参数都有一个名称，其后是冒号和该参数期望的值类型。类型只是告诉你应传递哪种值。对于 ",(0,i.jsx)(s.code,{children:"default: Any"}),"，你传递的是任意类型的值，例如 ",(0,i.jsx)(s.code,{children:"0"})," 或 ",(0,i.jsx)(s.code,{children:'"unknown"'}),"，而不是 ",(0,i.jsx)(s.code,{children:"Any"})," 这个词。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"= 0"})," 和 ",(0,i.jsx)(s.code,{children:'= "common"'})," 是默认值。你可以省略 ",(0,i.jsx)(s.code,{children:"precision"})," 和 ",(0,i.jsx)(s.code,{children:"method"}),"，",(0,i.jsx)(s.code,{children:"round"})," 会使用这些默认值。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"default"})," 没有 ",(0,i.jsx)(s.code,{children:"="}),"，但参数列表将 ",(0,i.jsx)(s.code,{children:"default"})," 标记为可选。如果省略 ",(0,i.jsx)(s.code,{children:"default"}),"，且 ",(0,i.jsx)(s.code,{children:"round"})," 收到的值不是数字，",(0,i.jsx)(s.code,{children:"round"})," 会引发错误。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"->"})," 显示函数返回值的类型。"]}),`
`,(0,i.jsxs)(s.li,{children:["在签名中，",(0,i.jsx)(s.code,{children:"|"}),' 表示"或"。该函数返回一个小数、一个整数，或你作为 ',(0,i.jsx)(s.code,{children:"default"})," 传递的值。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"round"})," 是一个过滤器，因此第一个参数 ",(0,i.jsx)(s.code,{children:"value"})," 就是 ",(0,i.jsx)(s.code,{children:"|"})," 之前的值。例如，",(0,i.jsx)(s.code,{children:"{{ 3.14159 | round(2) }}"})," 返回 ",(0,i.jsx)(s.code,{children:"3.14"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"你会最常看到的类型："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"str"}),"：文本，例如 ",(0,i.jsx)(s.code,{children:'"hello"'})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"int"}),"：整数，例如 ",(0,i.jsx)(s.code,{children:"5"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"float"}),"：小数，例如 ",(0,i.jsx)(s.code,{children:"3.14"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"bool"}),"：",(0,i.jsx)(s.code,{children:"true"})," 或 ",(0,i.jsx)(s.code,{children:"false"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"list"}),"：值列表，例如 ",(0,i.jsx)(s.code,{children:"[1, 2, 3]"}),"。",(0,i.jsx)(s.code,{children:"list[str]"})," 是一个文本列表。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"dict"}),"：键值对的集合，例如 ",(0,i.jsx)(s.code,{children:'{"name": "Kitchen"}'})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"datetime"})," 和 ",(0,i.jsx)(s.code,{children:"timedelta"}),"：日期和时间，以及持续时间。详情请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/templating/dates-and-times/index.html",children:"日期和时间"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"None"}),"：无值"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"Any"}),"：任意类型的值"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"有些签名使用特殊形式："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"*args"})," 表示你可以传递任意数量的值，以逗号分隔。例如，",(0,i.jsx)(s.code,{children:"average(1, 2, 3)"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"value | name(...)"})," 表示该函数是一个过滤器。",(0,i.jsx)(s.code,{children:"|"})," 之前的值会作为第一个参数传递给该过滤器。有些过滤器的签名（例如 ",(0,i.jsx)(s.code,{children:"round"})," 的示例）则将该值显示为括号内的第一个参数。"]}),`
`]}),`
`]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"python",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"time_until"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"("})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    value: datetime,"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    precision: int "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:")"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" -> "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"str"})]})]})})}),`
`,(0,i.jsxs)(s.h3,{id:"函数参数",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#函数参数",children:"#"}),"函数参数"]}),`
`,(0,i.jsx)(s.p,{children:"可以为该函数提供以下参数。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"value"})}),"（",(0,i.jsx)(s.code,{children:"datetime"}),"，必需）：一个表示未来某个时间点的日期时间对象。该函数计算现在与此日期时间之间的剩余时间。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"precision"})}),"（",(0,i.jsx)(s.code,{children:"integer"}),"，可选，默认 ",(0,i.jsx)(s.code,{children:"1"}),'）：输出中包含的时间组成部分的数量。precision 为 1 时可能返回"6 hours"，而 precision 为 2 时可能返回"6 hours 15 minutes"。precision 越高，细节越多。使用 0 可包含所有非零的时间组成部分。']}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"控制精度",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制精度",children:"#"}),"控制精度"]}),`
`,(0,i.jsxs)(s.p,{children:["默认情况下，",(0,i.jsx)(s.code,{children:"time_until"})," 只返回最大的时间组成部分。提高 precision 可以包含更多细节。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,i.jsx)(s.code,{children:(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ time_until(as_datetime(states("}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sensor.next_alarm"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:")), 1) }}"})]})})})}),`
`,(0,i.jsxs)(s.p,{children:["输出（",(0,i.jsx)(s.code,{children:"string"}),"）：",(0,i.jsx)(s.code,{children:"6 hours"})]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,i.jsx)(s.code,{children:(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ time_until(as_datetime(states("}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sensor.next_alarm"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:")), 3) }}"})]})})})}),`
`,(0,i.jsxs)(s.p,{children:["输出（",(0,i.jsx)(s.code,{children:"string"}),"）：",(0,i.jsx)(s.code,{children:"6 hours 15 minutes 30 seconds"})]}),`
`,(0,i.jsxs)(s.h2,{id:"需要了解的事项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#需要了解的事项",children:"#"}),"需要了解的事项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["只适用于未来的日期时间。过去的日期时间会原样返回，不会报错。对于过去的日期时间，请改用 ",(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/time_since/index.html",children:(0,i.jsx)(s.code,{children:"time_since"})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["显示的最后一个单位会四舍五入到最接近的整数。所有其他单位都会被截断。例如，2 小时 45 分钟在 precision 为 1 时会得到 ",(0,i.jsx)(s.code,{children:'"3 hours"'}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["由于这种舍入，结果不会进位到下一个单位。例如，59 分 40 秒会得到 ",(0,i.jsx)(s.code,{children:'"60 minutes"'}),"，而不是 ",(0,i.jsx)(s.code,{children:'"1 hour"'}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["为零的单位会被跳过，不计入 precision。例如，2 小时 15 秒在 precision 为 2 时会得到 ",(0,i.jsx)(s.code,{children:'"2 hours 15 seconds"'}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["短于半秒的时长会返回 ",(0,i.jsx)(s.code,{children:'"0 seconds"'}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果输入不是日期时间，则会原样返回。这包括 ",(0,i.jsx)(s.code,{children:"none"}),"，即 ",(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/as_datetime/index.html",children:(0,i.jsx)(s.code,{children:"as_datetime"})})," 对 ",(0,i.jsx)(s.code,{children:"unknown"})," 等状态返回的值。"]}),`
`,(0,i.jsx)(s.li,{children:"接受没有时区的日期时间。它们会被视为你的本地时间。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"自己动手试试",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,i.jsxs)(s.p,{children:["准备好测试了吗？打开 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_template/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_template.svg",alt:"Open Settings > Tools > Template in your Home Assistant instance."})}),"，将示例粘贴到",(0,i.jsx)(s.strong,{children:"模板编辑器"}),"中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。"]}),`
`,(0,i.jsxs)(s.h2,{id:"更多示例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,i.jsx)(s.p,{children:"在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。"}),`
`,(0,i.jsxs)(s.h3,{id:"显示距离下一个闹钟的时间",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#显示距离下一个闹钟的时间",children:"#"}),"显示距离下一个闹钟的时间"]}),`
`,(0,i.jsx)(s.p,{children:"在仪表盘上显示距离下一个闹钟的倒计时。"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,i.jsx)(s.code,{children:(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Alarm in "'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ~ time_until(as_datetime(states("}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sensor.next_alarm"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"))) }}"})]})})})}),`
`,(0,i.jsxs)(s.p,{children:["输出（",(0,i.jsx)(s.code,{children:"string"}),"）：",(0,i.jsx)(s.code,{children:"Alarm in 6 hours"})]}),`
`,(0,i.jsxs)(s.h3,{id:"距离计划事件的倒计时",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#距离计划事件的倒计时",children:"#"}),"距离计划事件的倒计时"]}),`
`,(0,i.jsx)(s.p,{children:"以更多细节显示距离日历事件开始还有多久。"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"set"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" event_time "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" as_datetime(states("}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sensor.next_appointment"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:")) %}"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"Starts in {{ time_until(event_time, 2) }}"})})]})})}),`
`,(0,i.jsxs)(s.p,{children:["输出（",(0,i.jsx)(s.code,{children:"string"}),"）：",(0,i.jsx)(s.code,{children:"Starts in 2 hours 30 minutes"})]}),`
`,(0,i.jsxs)(s.h3,{id:"在自动化条件中使用剩余时间",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在自动化条件中使用剩余时间",children:"#"}),"在自动化条件中使用剩余时间"]}),`
`,(0,i.jsxs)(s.p,{children:["仅当计划事件距离现在不到 1 小时时，才运行 自动化的其余部分。",(0,i.jsx)(s.code,{children:"time_until"})," 返回文本，因此无法将其结果与时长进行比较。相反，应从事件时间中减去 ",(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/now/index.html",children:(0,i.jsx)(s.code,{children:"now"})}),"，并将结果与 ",(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/timedelta/index.html",children:(0,i.jsx)(s.code,{children:"timedelta"})})," 进行比较。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" template"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    value_template"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      {{"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        as_datetime(states("sensor.next_event")) - now()'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        < timedelta(hours=1)"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      }}"})})]})})}),`
`,(0,i.jsxs)(s.h2,{id:"仍然遇到问题",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然遇到问题",children:"#"}),"仍然遇到问题？"]}),`
`,(0,i.jsxs)(s.p,{children:["Home Assistant 社区乐于快速提供帮助：加入 ",(0,i.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,i.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你的模板和预期结果，或在",(0,i.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。`})}),`
`,(0,i.jsxs)(s.h2,{id:"相关模板函数",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关模板函数",children:"#"}),"相关模板函数"]}),`
`,(0,i.jsx)(s.p,{children:"这些函数与此函数搭配使用效果良好："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/time_since/index.html",children:"人类可读的时间间隔：time_since"})," - 返回一个人类可读的字符串，描述自某个日期时间以来经过了多少时间。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/timedelta_string/index.html",children:"人类可读的时长：timedelta_string"})," - 返回 timedelta 时长的人类可读字符串表示。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/now/index.html",children:"当前本地日期和时间：now"})," - 返回您所在本地时区的当前日期和时间。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/as_datetime/index.html",children:"转换为日期时间：as_datetime"})," - 将字符串或时间戳转换为日期时间对象。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/today_at/index.html",children:"在指定时间：today_at"})," - 返回今天的日期与指定时间的组合。"]}),`
`]}),`
`]})]})}function c(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(d,{...e})}):d(e)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Ftemplate-functions%2Ftime_until.md"]={toc:[{id:"用法",text:"用法",depth:2},{id:"函数签名",text:"函数签名",depth:2},{id:"函数参数",text:"函数参数",depth:3},{id:"控制精度",text:"控制精度",depth:2},{id:"需要了解的事项",text:"需要了解的事项",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"显示距离下一个闹钟的时间",text:"显示距离下一个闹钟的时间",depth:3},{id:"距离计划事件的倒计时",text:"距离计划事件的倒计时",depth:3},{id:"在自动化条件中使用剩余时间",text:"在自动化条件中使用剩余时间",depth:3},{id:"仍然遇到问题",text:"仍然遇到问题？",depth:2},{id:"相关模板函数",text:"相关模板函数",depth:2}],title:"人类可读的剩余时间：time_until",headingTitle:"人类可读的剩余时间：time_until",frontmatter:{title:"人类可读的剩余时间：time_until",function_name:"time_until",description:"返回一个人类可读的字符串，描述距离某个日期时间还剩多少时间。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",available_as:["function","filter"],category:"datetime",return_type:"string",limited:!1,since:2024.11,related_functions:["time_since","timedelta_string","now","as_datetime","today_at"],search:!1},description:"返回一个人类可读的字符串，描述距离某个日期时间还剩多少时间。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:c})}}]);