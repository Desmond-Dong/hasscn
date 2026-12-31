"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["o3o"],{T3F(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l"),l=n.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"处理日期和时间",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#处理日期和时间",children:"#"}),"处理日期和时间"]}),`
`,(0,i.jsx)(e.p,{children:"在 Home Assistant 模板中，日期和时间无处不在。“门是多久前打开的？”“现在过了日落吗？”“距离下一次垃圾收集还有多少天？”本页将你所需的工具和模式汇集在一处。"}),`
`,(0,i.jsxs)(e.p,{children:["如果你只需要当前时刻，请从 ",(0,i.jsx)(e.code,{children:"now()"})," 开始。如果你要转换或格式化，请跳转到",(0,i.jsx)(e.a,{href:"#formatting-with-strftime",children:"格式化部分"}),"。如果你在处理来自传感器的 UNIX 时间戳，请前往",(0,i.jsx)(e.a,{href:"#converting-between-types",children:"类型转换部分"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"获取当前时间",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取当前时间",children:"#"}),"获取当前时间"]}),`
`,(0,i.jsxs)(e.h3,{id:"now-和-utcnow",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#now-和-utcnow",children:"#"}),"now() 和 utcnow()"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/now/index.html",children:(0,i.jsx)(e.code,{children:"now()"})})," 返回你配置的时区中的当前日期和时间。",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/utcnow/index.html",children:(0,i.jsx)(e.code,{children:"utcnow()"})})," 返回 UTC 时间。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Local: {{ now() }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  UTC:   {{ utcnow() }}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Local: 2026-04-04 14:30:00.123456+02:00"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  UTC:   2026-04-04 12:30:00.123456+00:00"})})]})})}),`
`]}),`
`,(0,i.jsx)(l.P,{type:"important",title:"Important",children:(0,i.jsxs)(e.p,{children:[`
使用 `,(0,i.jsx)(e.code,{children:"now()"}),"、",(0,i.jsx)(e.code,{children:"utcnow()"}),"、",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/today_at/index.html",children:(0,i.jsx)(e.code,{children:"today_at"})}),"、",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/relative_time/index.html",children:(0,i.jsx)(e.code,{children:"relative_time"})}),"、",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/time_since/index.html",children:(0,i.jsx)(e.code,{children:"time_since"})})," 或 ",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/time_until/index.html",children:(0,i.jsx)(e.code,{children:"time_until"})})," 的模板会在每分钟开始时更新，即使它们所用的实体没有任何变化。这就是基于时钟的模板保持最新的方式。这适用于 Home Assistant 监视模板变化的场景，例如模板实体、模板触发器和模板编辑器中。动作（action）中的模板只在动作运行时才会运行。如果你需要更频繁地刷新，请改为基于状态变化。"]})}),`
`,(0,i.jsxs)(e.h3,{id:"today_at",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#today_at",children:"#"}),"today_at"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/today_at/index.html",children:(0,i.jsx)(e.code,{children:"today_at"})})," 返回当天的一个特定时间，非常适合用于“是否已过就寝时间？”之类的检查。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ today_at('22:00') }}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2026-04-04 22:00:00+02:00"'})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"访问日期时间的各个部分",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#访问日期时间的各个部分",children:"#"}),"访问日期时间的各个部分"]}),`
`,(0,i.jsx)(e.p,{children:"一旦你有了日期时间（datetime），就可以用点号取出其中的各个部分。"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Year:    {{ now().year }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Month:   {{ now().month }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Day:     {{ now().day }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Hour:    {{ now().hour }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Minute:  {{ now().minute }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Weekday: {{ now().weekday() }}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Year:    2026"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Month:   4"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Day:     4"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Hour:    14"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Minute:  30"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Weekday: 5"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"weekday()"})," 中星期一为 ",(0,i.jsx)(e.code,{children:"0"}),"，星期日为 ",(0,i.jsx)(e.code,{children:"6"}),"。如果你更喜欢另一种约定，",(0,i.jsx)(e.code,{children:"isoweekday()"})," 中星期一为 ",(0,i.jsx)(e.code,{children:"1"}),"，星期日为 ",(0,i.jsx)(e.code,{children:"7"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"使用-strftime-进行格式化",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-strftime-进行格式化",children:"#"}),"使用 strftime 进行格式化"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"strftime"})," 将日期时间转换为文本，并按照你想要的方式呈现。这是显示日期和时间最有用的方法。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  24-hour:      {{ now().strftime('%H:%M') }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  12-hour:      {{ now().strftime('%I:%M %p') }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Weekday:      {{ now().strftime('%A') }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Short date:   {{ now().strftime('%Y-%m-%d') }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Long date:    {{ now().strftime('%A, %B %-d, %Y') }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Sentence:     {{ now().strftime('It is %A at %H:%M') }}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  24-hour:      14:30"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  12-hour:      02:30 PM"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Weekday:      Saturday"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Short date:   2026-04-04"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Long date:    Saturday, April 4, 2026"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Sentence:     It is Saturday at 14:30"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"常用格式代码",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常用格式代码",children:"#"}),"常用格式代码"]}),`
`,(0,i.jsx)(e.p,{children:"以下是你最常用到的格式代码："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"%Y"}),"：四位年份（例如，",(0,i.jsx)(e.code,{children:"2026"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"%m"}),"：补零的月份（例如，",(0,i.jsx)(e.code,{children:"04"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"%d"}),"：补零的日期（例如，",(0,i.jsx)(e.code,{children:"04"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"%-d"}),"：不带前导零的日期（例如，",(0,i.jsx)(e.code,{children:"4"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"%H"}),"：24 小时制的小时（例如，",(0,i.jsx)(e.code,{children:"14"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"%M"}),"：分钟（例如，",(0,i.jsx)(e.code,{children:"30"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"%S"}),"：秒（例如，",(0,i.jsx)(e.code,{children:"00"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"%I"}),"：12 小时制的小时（例如，",(0,i.jsx)(e.code,{children:"02"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"%p"}),"：",(0,i.jsx)(e.code,{children:"AM"})," 或 ",(0,i.jsx)(e.code,{children:"PM"})]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"%A"}),"：完整的星期名称（例如，",(0,i.jsx)(e.code,{children:"Saturday"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"%a"}),"：简写的星期名称（例如，",(0,i.jsx)(e.code,{children:"Sat"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"%B"}),"：完整的月份名称（例如，",(0,i.jsx)(e.code,{children:"April"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"%b"}),"：简写的月份名称（例如，",(0,i.jsx)(e.code,{children:"Apr"}),"）"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["如果你需要不常见的格式，Python 文档中有",(0,i.jsx)(e.a,{href:"https://docs.python.org/3/library/datetime.html#strftime-and-strptime-format-codes",rel:"noopener noreferrer",target:"_blank",children:"格式代码的完整列表"}),"。"]}),`
`,(0,i.jsx)(l.P,{type:"note",title:"Note",children:(0,i.jsxs)(e.p,{children:[`
`,(0,i.jsx)(e.code,{children:"strftime"})," 生成的星期和月份名称（例如 ",(0,i.jsx)(e.code,{children:"%A"})," 和 ",(0,i.jsx)(e.code,{children:"%B"})," 产生的名称）始终是英文，与你在 Home Assistant 个人资料中设置的语言无关。目前没有内置方法可以用其他语言渲染它们。"]})}),`
`,(0,i.jsxs)(e.h2,{id:"使用-strptime-将文本解析为日期时间",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-strptime-将文本解析为日期时间",children:"#"}),"使用 strptime 将文本解析为日期时间"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/strptime/index.html",children:(0,i.jsx)(e.code,{children:"strptime"})})," 是 ",(0,i.jsx)(e.code,{children:"strftime"})," 的逆操作。它接收一段文本和一个格式字符串，并返回一个日期时间。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set event = strptime('2026-12-25 10:30', '%Y-%m-%d %H:%M') %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ event }}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2026-12-25 10:30:00"'})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["完整签名请参阅 ",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/strptime/index.html",children:(0,i.jsx)(e.code,{children:"strptime"})})," 参考文档。"]}),`
`,(0,i.jsxs)(e.h2,{id:"在类型之间转换",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在类型之间转换",children:"#"}),"在类型之间转换"]}),`
`,(0,i.jsx)(e.p,{children:"传感器、API 和 MQTT 消息会以各种不同的形式提供时间戳。这些函数可以在它们之间进行转换。"}),`
`,(0,i.jsxs)(e.h3,{id:"unix-时间戳转换为日期时间",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#unix-时间戳转换为日期时间",children:"#"}),"UNIX 时间戳转换为日期时间"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"UNIX 时间戳"}),"是自 1970 年 1 月 1 日以来的秒数。许多 API 都使用它。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set ts = 1710510600 %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Local: {{ ts | timestamp_local }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  UTC:   {{ ts | timestamp_utc }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Custom: {{ ts | timestamp_custom('%H:%M on %B %d') }}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Local: 2024-03-15T14:50:00+01:00"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  UTC:   2024-03-15T13:50:00+00:00"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Custom: 14:50 on March 15"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["请参阅 ",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/timestamp_local/index.html",children:(0,i.jsx)(e.code,{children:"timestamp_local"})}),"、",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/timestamp_utc/index.html",children:(0,i.jsx)(e.code,{children:"timestamp_utc"})})," 和 ",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/timestamp_custom/index.html",children:(0,i.jsx)(e.code,{children:"timestamp_custom"})}),"。"]}),`
`,(0,i.jsxs)(e.h3,{id:"日期时间转换为-unix-时间戳",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#日期时间转换为-unix-时间戳",children:"#"}),"日期时间转换为 UNIX 时间戳"]}),`
`,(0,i.jsxs)(e.p,{children:["使用 ",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/as_timestamp/index.html",children:(0,i.jsx)(e.code,{children:"as_timestamp"})}),"："]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{{ as_timestamp(now()) | int }}"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "1743768600"'})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"文本转换为日期时间",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#文本转换为日期时间",children:"#"}),"文本转换为日期时间"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/as_datetime/index.html",children:(0,i.jsx)(e.code,{children:"as_datetime"})})," 是 ",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/strptime/index.html",children:(0,i.jsx)(e.code,{children:"strptime"})})," 的宽容版本，它会自行尝试识别常见格式。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ as_datetime('2026-04-04 14:30:00') }}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2026-04-04 14:30:00"'})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"时间差",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#时间差",children:"#"}),"时间差"]}),`
`,(0,i.jsxs)(e.p,{children:["当两个日期时间相减时，你会得到一个表示两者之间时长的 ",(0,i.jsx)(e.strong,{children:"timedelta"}),"。Timedelta 支持其自身的计算和方法。"]}),`
`,(0,i.jsxs)(e.h3,{id:"某件事是多久前发生的",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#某件事是多久前发生的",children:"#"}),"某件事是多久前发生的？"]}),`
`,(0,i.jsxs)(e.p,{children:["每个状态都有一个 ",(0,i.jsx)(e.code,{children:"last_changed"})," 时间戳。用 ",(0,i.jsx)(e.code,{children:"now()"})," 减去它即可得到一个 timedelta。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set since = now() - states.binary_sensor.front_door.last_changed %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Total seconds: {{ since.total_seconds() | int }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Total minutes: {{ (since.total_seconds() / 60) | int }}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Total seconds: 900"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Total minutes: 15"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["如果需要人类可读的版本，请改用 ",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/time_since/index.html",children:(0,i.jsx)(e.code,{children:"time_since"})}),"："]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ time_since(states.binary_sensor.front_door.last_changed) }} ago"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "15 minutes ago"'})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["如果你已经有一个 timedelta 对象，并想以可读的格式显示它，请使用 ",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/timedelta_string/index.html",children:(0,i.jsx)(e.code,{children:"timedelta_string"})}),"："]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set open_for = trigger.to_state.last_changed - trigger.from_state.last_changed %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Open for {{ timedelta_string(open_for, 2) }}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Open for 15 minutes 30 seconds"'})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"是否已超过-x-分钟",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#是否已超过-x-分钟",children:"#"}),"是否已超过 X 分钟？"]}),`
`,(0,i.jsx)(e.p,{children:"一个常见的模式：当某物处于某个状态的时间过长时触发警报。"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    (now() - states.binary_sensor.front_door.last_changed)"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    .total_seconds() > 600"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  }}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "True (when the door has been in its state for more than 10 minutes)"'})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"倒计时到未来的日期",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#倒计时到未来的日期",children:"#"}),"倒计时到未来的日期"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/time_until/index.html",children:(0,i.jsx)(e.code,{children:"time_until"})})," 将未来的日期时间转换为人类可读的时长。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set birthday = strptime('2026-12-25', '%Y-%m-%d') %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Christmas: {{ time_until(birthday) }}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Christmas: 8 months"'})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"时区",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#时区",children:"#"}),"时区"]}),`
`,(0,i.jsxs)(e.p,{children:["Home Assistant 以 UTC 存储状态时间戳（",(0,i.jsx)(e.code,{children:"last_changed"}),"、",(0,i.jsx)(e.code,{children:"last_updated"}),"）。",(0,i.jsx)(e.code,{children:"now()"})," 返回你配置的时区中的当前时间，而 ",(0,i.jsx)(e.code,{children:"utcnow()"})," 返回 UTC 时间。"]}),`
`,(0,i.jsxs)(e.p,{children:["如果你需要比较日期时间，要么两者都带时区，要么都不带。带不同时区的日期时间可以直接比较，但将带时区的日期时间与不带时区的日期时间进行比较会导致错误。当文本中不包含时区时，",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/as_datetime/index.html",children:(0,i.jsx)(e.code,{children:"as_datetime"})})," 返回不带时区的日期时间，",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/strptime/index.html",children:(0,i.jsx)(e.code,{children:"strptime"})})," 也是如此，除非格式中包含 ",(0,i.jsx)(e.code,{children:"%z"}),"。要添加你的时区，请使用 ",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/as_local/index.html",children:(0,i.jsx)(e.code,{children:"as_local"})}),"，或者用 ",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/as_timestamp/index.html",children:(0,i.jsx)(e.code,{children:"as_timestamp"})})," 将两侧都转换后比较数值。",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/timestamp_local/index.html",children:(0,i.jsx)(e.code,{children:"timestamp_local"})})," 和 ",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/timestamp_utc/index.html",children:(0,i.jsx)(e.code,{children:"timestamp_utc"})})," 返回的是文本而非日期时间，因此不适合用于比较。"]}),`
`,(0,i.jsxs)(e.h2,{id:"常见陷阱",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常见陷阱",children:"#"}),"常见陷阱"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"文本比较与时间比较。"})," 用 ",(0,i.jsx)(e.code,{children:"<"})," 或 ",(0,i.jsx)(e.code,{children:">"})," 比较看起来像日期的文本时，是按字母顺序而非时间顺序比较的。请先将两侧转换为日期时间。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsxs)(e.strong,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/timestamp_custom/index.html",children:(0,i.jsx)(e.code,{children:"timestamp_custom"})})," 不是唯一选择。"]})," 对于日期时间值（如 ",(0,i.jsx)(e.code,{children:"now()"}),"），请直接使用 ",(0,i.jsx)(e.code,{children:".strftime(...)"}),"。",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/timestamp_custom/index.html",children:(0,i.jsx)(e.code,{children:"timestamp_custom"})})," 专门用于 UNIX 时间戳。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"六个函数会使模板每分钟更新一次。"})," 它们是 ",(0,i.jsx)(e.code,{children:"now()"}),"、",(0,i.jsx)(e.code,{children:"utcnow()"}),"、",(0,i.jsx)(e.code,{children:"today_at"}),"、",(0,i.jsx)(e.code,{children:"relative_time"}),"、",(0,i.jsx)(e.code,{children:"time_since"})," 和 ",(0,i.jsx)(e.code,{children:"time_until"}),"。例如，",(0,i.jsx)(e.code,{children:"{{ time_since(states.binary_sensor.door.last_changed) }}"})," 每分钟都会更新，而不仅仅是在门的状态变化时更新。不要将它们用于需要更频繁更新的场景。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"相减得到的是 timedelta，而不是秒数。"})," 当你需要一个数字时，请对结果调用 ",(0,i.jsx)(e.code,{children:".total_seconds()"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"日期运算使用的是时钟时间。"})," ",(0,i.jsx)(e.code,{children:"now() + timedelta(days=1)"})," 会得到第二天相同的时钟时间，即使夏令时在夜间开始或结束也是如此。那一天有 23 或 25 个小时，而 ",(0,i.jsx)(e.code,{children:"timedelta(hours=24)"})," 会给出相同的结果。要加上精确的小时数，请从 ",(0,i.jsx)(e.code,{children:"utcnow()"})," 开始。两个都来自 ",(0,i.jsx)(e.code,{children:"now()"})," 的日期时间相减同样会忽略这一变化。要获得它们之间的精确时间，请将它们的 ",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/as_timestamp/index.html",children:(0,i.jsx)(e.code,{children:"as_timestamp"})})," 值相减，这样得到的是秒数。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"后续步骤",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#后续步骤",children:"#"}),"后续步骤"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["在参考文档中查看",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/index.html#datetime",children:"日期和时间函数的完整列表"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["有关常见的日期/时间配方，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/templating/patterns/index.html",children:"常见模板模式"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/docs/templating/python-methods/index.html",children:"Python 方法"}),"页面介绍了 ",(0,i.jsx)(e.code,{children:".strftime()"}),"、",(0,i.jsx)(e.code,{children:".weekday()"})," 及类似的日期时间方法。"]}),`
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(a,{...s})}):a(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Ftemplating%2Fdates-and-times.md"]={toc:[{id:"获取当前时间",text:"获取当前时间",depth:2},{id:"now-和-utcnow",text:"now() 和 utcnow()",depth:3},{id:"today_at",text:"today_at",depth:3},{id:"访问日期时间的各个部分",text:"访问日期时间的各个部分",depth:2},{id:"使用-strftime-进行格式化",text:"使用 strftime 进行格式化",depth:2},{id:"常用格式代码",text:"常用格式代码",depth:3},{id:"使用-strptime-将文本解析为日期时间",text:"使用 strptime 将文本解析为日期时间",depth:2},{id:"在类型之间转换",text:"在类型之间转换",depth:2},{id:"unix-时间戳转换为日期时间",text:"UNIX 时间戳转换为日期时间",depth:3},{id:"日期时间转换为-unix-时间戳",text:"日期时间转换为 UNIX 时间戳",depth:3},{id:"文本转换为日期时间",text:"文本转换为日期时间",depth:3},{id:"时间差",text:"时间差",depth:2},{id:"某件事是多久前发生的",text:"某件事是多久前发生的？",depth:3},{id:"是否已超过-x-分钟",text:"是否已超过 X 分钟？",depth:3},{id:"倒计时到未来的日期",text:"倒计时到未来的日期",depth:3},{id:"时区",text:"时区",depth:2},{id:"常见陷阱",text:"常见陷阱",depth:2},{id:"后续步骤",text:"后续步骤",depth:2}],title:"处理日期和时间",headingTitle:"处理日期和时间",frontmatter:{title:"处理日期和时间",description:"在模板中读取、格式化、比较和计算日期与时间。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/template-functions/now/"},{title:'"`now` 函数"'},{docs:"/template-functions/strptime/"},{title:'"`strptime` 函数"'},{docs:"/template-functions/timestamp_custom/"},{title:'"`timestamp_custom` 过滤器"'},{docs:"/template-functions/time_since/"},{title:'"`time_since` 函数"'},{docs:"/template-functions/#datetime"},{title:"所有日期和时间函数"},{url:"https://docs.python.org/3/library/datetime.html#strftime-and-strptime-format-codes"},{title:"Python strftime 格式代码"}],search:!1},description:"在模板中读取、格式化、比较和计算日期与时间。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:t})}}]);