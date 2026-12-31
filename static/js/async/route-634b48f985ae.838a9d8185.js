"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["jy"],{LZ(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l"),l=i.r("A");function d(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"获取特定的修复问题issue",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取特定的修复问题issue",children:"#"}),"获取特定的修复问题：issue"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"issue"})," 模板函数按集成域和问题 ID 查找特定修复问题。修复问题是 Home Assistant 检测到并标记出来供你注意的问题。如果该问题存在，此函数会以字典形式返回该问题；如果未找到此类问题，则返回 ",(0,r.jsx)(e.code,{children:"None"}),"。"]}),`
`,(0,r.jsx)(e.p,{children:"当你想要检查某个特定的已知问题当前是否存在时，这会很有用。例如，你可能想监控某个特定集成是否存在配置问题、在仪表盘上显示某个特定修复的状态，或仅当某个特定问题存在时才触发 自动化。"}),`
`,(0,r.jsxs)(e.h2,{id:"用法",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用法",children:"#"}),"用法"]}),`
`,(0,r.jsx)(e.p,{children:"以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。"}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"作为函数"})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsx)(e.code,{children:(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{ issue("}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"backup"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"automatic_backup_failed"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:") }}"})]})})})}),`
`,(0,r.jsxs)(e.p,{children:["输出（",(0,r.jsx)(e.code,{children:"dict"}),"）：",(0,r.jsx)(e.code,{children:"{'domain': 'backup', 'issue_id': 'automatic_backup_failed', 'dismissed_version': None, ...}"})]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"作为过滤器"})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsx)(e.code,{children:(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{ "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"backup"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" | issue("}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"automatic_backup_failed"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:") }}"})]})})})}),`
`,(0,r.jsxs)(e.p,{children:["输出（",(0,r.jsx)(e.code,{children:"dict"}),"）：",(0,r.jsx)(e.code,{children:"{'domain': 'backup', 'issue_id': 'automatic_backup_failed', 'dismissed_version': None, ...}"})]}),`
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
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"python",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"issue"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"("})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    domain: "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"str"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    issue_id: "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"str"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:")"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" -> dict"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"["}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"str"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" Any"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"]"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" None"})]})]})})}),`
`,(0,r.jsxs)(e.h3,{id:"函数参数",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#函数参数",children:"#"}),"函数参数"]}),`
`,(0,r.jsx)(e.p,{children:"可以向此函数提供以下参数。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"domain"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，必需）：创建该问题的集成域（例如 ",(0,r.jsx)(e.code,{children:"hue"}),"、",(0,r.jsx)(e.code,{children:"zwave_js"})," 或 ",(0,r.jsx)(e.code,{children:"mqtt"}),"）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"issue_id"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，必需）：该域中特定问题的唯一标识符。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"问题详情",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#问题详情",children:"#"}),"问题详情"]}),`
`,(0,r.jsx)(e.p,{children:"每个返回的问题都包含以下键："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"domain"}),"：创建该问题的集成。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"issue_id"}),"：该问题在其域中的唯一标识符。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"created"}),"：问题首次出现的时间，采用 ISO 8601 时间戳字符串。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"dismissed_version"}),"：你忽略该问题时所处的 Home Assistant 版本；如果尚未忽略，则为 ",(0,r.jsx)(e.code,{children:"None"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"config_entry_id"}),"：提出该问题的集成条目 ID；如果该问题未关联条目，则为 ",(0,r.jsx)(e.code,{children:"None"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"is_persistent"}),"：Home Assistant 是否在重启后保留该问题。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["大多数问题不是持久性的。只有持久性问题（",(0,r.jsx)(e.code,{children:"is_persistent"})," 为 ",(0,r.jsx)(e.code,{children:"true"}),"）才会额外包含 ",(0,r.jsx)(e.code,{children:"severity"}),"、",(0,r.jsx)(e.code,{children:"translation_key"}),"、",(0,r.jsx)(e.code,{children:"translation_placeholders"}),"、",(0,r.jsx)(e.code,{children:"learn_more_url"})," 和 ",(0,r.jsx)(e.code,{children:"breaks_in_ha_version"})," 等详细信息。当存在 ",(0,r.jsx)(e.code,{children:"severity"})," 时，其值为 ",(0,r.jsx)(e.code,{children:"critical"}),"、",(0,r.jsx)(e.code,{children:"error"})," 或 ",(0,r.jsx)(e.code,{children:"warning"}),"。",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/repairs/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/repairs.svg",alt:"Open Settings > System > Repairs in your Home Assistant instance."})})," 会为每个问题显示严重性，但模板仅对持久性问题提供 ",(0,r.jsx)(e.code,{children:"severity"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"检查问题是否存在",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#检查问题是否存在",children:"#"}),"检查问题是否存在"]}),`
`,(0,r.jsxs)(e.p,{children:["由于未找到问题时该函数返回 ",(0,r.jsx)(e.code,{children:"None"}),"，因此可以直接在条件中使用它。"]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"检查特定问题"})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"if"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" issue("}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"backup"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"automatic_backup_failed"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:") %}"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  Backup issue found"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"else"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" %}"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  No backup issue"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"endif"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" %}"})]})]})})}),`
`,(0,r.jsxs)(e.p,{children:["输出（",(0,r.jsx)(e.code,{children:"string"}),"）：",(0,r.jsx)(e.code,{children:"Backup issue found"})]}),`
`,(0,r.jsxs)(e.h2,{id:"注意事项",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#注意事项",children:"#"}),"注意事项"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["当问题不存在时返回 ",(0,r.jsx)(e.code,{children:"None"}),"，因此像 ",(0,r.jsx)(e.code,{children:"if issue(...)"})," 这样的检查可直接生效。"]}),`
`,(0,r.jsxs)(e.li,{children:["你忽略的问题也会返回。被忽略的问题会有 ",(0,r.jsx)(e.code,{children:"dismissed_version"}),"，因此如果你只关心尚未忽略的问题，请检查该键。"]}),`
`,(0,r.jsxs)(e.li,{children:["你已禁用的集成条目中的问题也会返回，即使 ",(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/issues/index.html",children:(0,r.jsx)(e.code,{children:"issues"})})," 会将它们排除在外。"]}),`
`,(0,r.jsx)(e.li,{children:"重启后，该函数可能返回重启前存在、但集成尚未再次上报的问题。"}),`
`,(0,r.jsxs)(e.li,{children:["诸如 ",(0,r.jsx)(e.code,{children:"severity"})," 之类的详细信息仅适用于持久性问题。使用某个键之前，请先检查它是否存在。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"自己动手试试",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,r.jsxs)(e.p,{children:["准备好测试了吗？打开 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_template/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_template.svg",alt:"Open Settings > Tools > Template in your Home Assistant instance."})}),"，将示例粘贴到",(0,r.jsx)(e.strong,{children:"模板编辑器"}),"中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。"]}),`
`,(0,r.jsxs)(e.h2,{id:"更多示例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,r.jsx)(e.p,{children:"在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。"}),`
`,(0,r.jsxs)(e.h3,{id:"显示问题是否被忽略",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#显示问题是否被忽略",children:"#"}),"显示问题是否被忽略"]}),`
`,(0,r.jsx)(e.p,{children:"查找特定问题并显示你是否忽略了它。"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"set"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" backup_issue "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" issue("}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"backup"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"automatic_backup_failed"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:") %}"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"if"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" not"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" backup_issue %}"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  No issue found"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"elif"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" backup_issue.dismissed_version %}"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  Backup issue ignored in {{ backup_issue.dismissed_version }}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"else"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" %}"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  Backup issue is open"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"endif"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" %}"})]})]})})}),`
`,(0,r.jsxs)(e.p,{children:["输出（",(0,r.jsx)(e.code,{children:"string"}),"）：",(0,r.jsx)(e.code,{children:"Backup issue is open"})]}),`
`,(0,r.jsxs)(e.h3,{id:"基于问题发送条件通知",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#基于问题发送条件通知",children:"#"}),"基于问题发送条件通知"]}),`
`,(0,r.jsx)(e.p,{children:"仅当特定修复问题存在且你尚未忽略它时，才发送通知。"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: template"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      value_template: >"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        {% set zwave_issue = issue("zwave_js", "invalid_server_version") %}'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        {{ zwave_issue is not none and not zwave_issue.dismissed_version }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.mobile"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "Z-Wave server version isn\'t supported. Check repairs."'})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"仍然遇到问题",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然遇到问题",children:"#"}),"仍然遇到问题？"]}),`
`,(0,r.jsxs)(e.p,{children:["Home Assistant 社区乐于快速提供帮助：加入 ",(0,r.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,r.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你的模板和预期结果，或在",(0,r.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。`})}),`
`,(0,r.jsxs)(e.h2,{id:"相关模板函数",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关模板函数",children:"#"}),"相关模板函数"]}),`
`,(0,r.jsx)(e.p,{children:"这些函数与此函数搭配使用效果良好："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/issues/index.html",children:"获取所有修复问题：issues"})," - 返回 Home Assistant 中所有当前的修复问题，包括已忽略的问题。"]}),`
`]})]})}function c(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(d,{...s})}):d(s)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Ftemplate-functions%2Fissue.md"]={toc:[{id:"用法",text:"用法",depth:2},{id:"函数签名",text:"函数签名",depth:2},{id:"函数参数",text:"函数参数",depth:3},{id:"问题详情",text:"问题详情",depth:2},{id:"检查问题是否存在",text:"检查问题是否存在",depth:2},{id:"注意事项",text:"注意事项",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"显示问题是否被忽略",text:"显示问题是否被忽略",depth:3},{id:"基于问题发送条件通知",text:"基于问题发送条件通知",depth:3},{id:"仍然遇到问题",text:"仍然遇到问题？",depth:2},{id:"相关模板函数",text:"相关模板函数",depth:2}],title:"获取特定的修复问题：issue",headingTitle:"获取特定的修复问题：issue",frontmatter:{title:"获取特定的修复问题：issue",function_name:"issue",description:"按集成域和问题 ID 返回特定修复问题；如果不存在，则返回 None。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",available_as:["function","filter"],category:"repairs",return_type:"dict | None",limited:!0,requires_hass:!0,since:2024.6,related_functions:["issues"],search:!1},description:"按集成域和问题 ID 返回特定修复问题；如果不存在，则返回 None。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:c})}}]);