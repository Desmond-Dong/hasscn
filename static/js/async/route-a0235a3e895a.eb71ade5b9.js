"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["kg"],{ALb(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function d(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"获取所有楼层floors",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取所有楼层floors",children:"#"}),"获取所有楼层：floors"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"floors"})," 模板函数返回 Home Assistant 实例中所有 楼层 ID 的列表。你在 Home Assistant 中创建的每个楼层都有一个唯一的 ID，此函数会为你提供所有这些 ID。"]}),`
`,(0,n.jsxs)(e.p,{children:["当你想要遍历家中的每个楼层并对其进行某些操作时，这会非常有用。例如，你可以检查哪些楼层的灯是开着的，统计每个楼层有多少个 区域，或者构建整个家中活动情况的摘要。由于楼层可以随时添加或删除，使用 ",(0,n.jsx)(e.code,{children:"floors()"})," 可以确保你的 模板 始终反映当前的设置。"]}),`
`,(0,n.jsxs)(e.h2,{id:"用法",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用法",children:"#"}),"用法"]}),`
`,(0,n.jsx)(e.p,{children:"以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。"}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"作为函数"})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsx)(e.code,{children:(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{ floors() }}"})})})})}),`
`,(0,n.jsxs)(e.p,{children:["输出（",(0,n.jsx)(e.code,{children:"list"}),"）："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"["})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:'  "ground_floor",'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:'  "first_floor",'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:'  "basement",'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"]"})})]})})}),`
`,(0,n.jsxs)(e.h2,{id:"函数签名",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#函数签名",children:"#"}),"函数签名"]}),`
`,(0,n.jsx)(e.p,{children:"签名是该模板函数的技术摘要。它显示了函数的名称、它接受的值（称为参数），以及每个参数期望的数据类型（例如一段文本或一个数字）。"}),`
`,(0,n.jsxs)(e.p,{children:["带有 ",(0,n.jsx)(e.code,{children:"="})," 且其后跟有值的函数参数是可选的。如果省略这些参数，将自动使用所示的默认值。"]}),`
`,(0,n.jsxs)(e.p,{children:["不带 ",(0,n.jsx)(e.code,{children:"="})," 的函数参数通常是必需的。少数可选参数没有默认值，因此签名中它们同样不带 ",(0,n.jsx)(e.code,{children:"="}),"。要确认某个参数是否为必需参数，请查看签名下方的参数列表。每个参数都标记为 ",(0,n.jsx)(e.strong,{children:"Required"}),"（必需）或 ",(0,n.jsx)(e.strong,{children:"Optional"}),"（可选）。"]}),`
`,(0,n.jsxs)(e.p,{children:["最常见的没有默认值的可选参数是 ",(0,n.jsx)(e.code,{children:"default"}),"。",(0,n.jsx)(e.code,{children:"default"})," 参数用于设置函数无法产生结果时返回的值，例如，当 ",(0,n.jsx)(e.code,{children:"float"})," 收到的文本不是数字时。如果省略 ",(0,n.jsx)(e.code,{children:"default"}),"，就没有回退值，因此大多数函数会引发错误，模板也会失败。每个函数的参数列表会说明具体会发生什么。如果设置了 ",(0,n.jsx)(e.code,{children:"default"}),"，函数将改为返回你设置的值。"]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"如何阅读函数签名"}),`
`,(0,n.jsxs)(e.p,{children:["下面以 ",(0,n.jsx)(e.code,{children:"round"})," 过滤器的签名为例："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"round("})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"    value: Any,"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"    precision: int = 0,"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:'    method: str = "common",'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"    default: Any,"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:") -> float | int | Any"})})]})})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"round"})," 是函数的名称。"]}),`
`,(0,n.jsxs)(e.li,{children:["括号内是参数。每个参数都有一个名称，其后是冒号和该参数期望的值类型。类型只是告诉你应传递哪种值。对于 ",(0,n.jsx)(e.code,{children:"default: Any"}),"，你传递的是任意类型的值，例如 ",(0,n.jsx)(e.code,{children:"0"})," 或 ",(0,n.jsx)(e.code,{children:'"unknown"'}),"，而不是 ",(0,n.jsx)(e.code,{children:"Any"})," 这个词。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"= 0"})," 和 ",(0,n.jsx)(e.code,{children:'= "common"'})," 是默认值。你可以省略 ",(0,n.jsx)(e.code,{children:"precision"})," 和 ",(0,n.jsx)(e.code,{children:"method"}),"，",(0,n.jsx)(e.code,{children:"round"})," 会使用这些默认值。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"default"})," 没有 ",(0,n.jsx)(e.code,{children:"="}),"，但参数列表将 ",(0,n.jsx)(e.code,{children:"default"})," 标记为可选。如果省略 ",(0,n.jsx)(e.code,{children:"default"}),"，且 ",(0,n.jsx)(e.code,{children:"round"})," 收到的值不是数字，",(0,n.jsx)(e.code,{children:"round"})," 会引发错误。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"->"})," 显示函数返回值的类型。"]}),`
`,(0,n.jsxs)(e.li,{children:["在签名中，",(0,n.jsx)(e.code,{children:"|"}),' 表示"或"。该函数返回一个小数、一个整数，或你作为 ',(0,n.jsx)(e.code,{children:"default"})," 传递的值。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"round"})," 是一个过滤器，因此第一个参数 ",(0,n.jsx)(e.code,{children:"value"})," 就是 ",(0,n.jsx)(e.code,{children:"|"})," 之前的值。例如，",(0,n.jsx)(e.code,{children:"{{ 3.14159 | round(2) }}"})," 返回 ",(0,n.jsx)(e.code,{children:"3.14"}),"。"]}),`
`,(0,n.jsx)(e.p,{children:"你会最常看到的类型："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"str"}),"：文本，例如 ",(0,n.jsx)(e.code,{children:'"hello"'})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"int"}),"：整数，例如 ",(0,n.jsx)(e.code,{children:"5"})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"float"}),"：小数，例如 ",(0,n.jsx)(e.code,{children:"3.14"})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"bool"}),"：",(0,n.jsx)(e.code,{children:"true"})," 或 ",(0,n.jsx)(e.code,{children:"false"})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"list"}),"：值列表，例如 ",(0,n.jsx)(e.code,{children:"[1, 2, 3]"}),"。",(0,n.jsx)(e.code,{children:"list[str]"})," 是一个文本列表。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"dict"}),"：键值对的集合，例如 ",(0,n.jsx)(e.code,{children:'{"name": "Kitchen"}'})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"datetime"})," 和 ",(0,n.jsx)(e.code,{children:"timedelta"}),"：日期和时间，以及持续时间。详情请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/templating/dates-and-times/index.html",children:"日期和时间"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"None"}),"：无值"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"Any"}),"：任意类型的值"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"有些签名使用特殊形式："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"*args"})," 表示你可以传递任意数量的值，以逗号分隔。例如，",(0,n.jsx)(e.code,{children:"average(1, 2, 3)"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"value | name(...)"})," 表示该函数是一个过滤器。",(0,n.jsx)(e.code,{children:"|"})," 之前的值会作为第一个参数传递给该过滤器。有些过滤器的签名（例如 ",(0,n.jsx)(e.code,{children:"round"})," 的示例）则将该值显示为括号内的第一个参数。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"python",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"floors"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"()"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" -> list"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"["}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"str"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"]"})]})})})}),`
`,(0,n.jsxs)(e.h2,{id:"需要了解的信息",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#需要了解的信息",children:"#"}),"需要了解的信息"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["返回的是楼层 ID，而不是名称。可以配合 ",(0,n.jsx)(e.a,{href:"/home-assistant/template-functions/floor_name/index.html",children:(0,n.jsx)(e.code,{children:"floor_name"})})," 来显示名称。"]}),`
`,(0,n.jsx)(e.li,{children:"返回的顺序没有保证，因此如果需要稳定的排序，请在显示前先进行排序。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"自己动手试试",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,n.jsxs)(e.p,{children:["准备好测试了吗？打开 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_template/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_template.svg",alt:"Open Settings > Tools > Template in your Home Assistant instance."})}),"，将示例粘贴到",(0,n.jsx)(e.strong,{children:"模板编辑器"}),"中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。"]}),`
`,(0,n.jsxs)(e.h2,{id:"更多示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,n.jsx)(e.p,{children:"在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。"}),`
`,(0,n.jsxs)(e.h3,{id:"统计你有多少个楼层",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#统计你有多少个楼层",children:"#"}),"统计你有多少个楼层"]}),`
`,(0,n.jsx)(e.p,{children:"一种查看 Home Assistant 实例中设置了多少个楼层的便捷方法。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsx)(e.code,{children:(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{ floors() | count }}"})})})})}),`
`,(0,n.jsxs)(e.p,{children:["输出（",(0,n.jsx)(e.code,{children:"integer"}),"）：",(0,n.jsx)(e.code,{children:"3"})]}),`
`,(0,n.jsxs)(e.h3,{id:"列出所有楼层名称",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#列出所有楼层名称",children:"#"}),"列出所有楼层名称"]}),`
`,(0,n.jsxs)(e.p,{children:["遍历所有楼层，并使用 ",(0,n.jsx)(e.a,{href:"/home-assistant/template-functions/floor_name/index.html",children:(0,n.jsx)(e.code,{children:"floor_name"})})," 显示它们的名称。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"for"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" floor_id "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"in"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" floors() %}"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  {{ floor_name(floor_id) }}"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"endfor"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" %}"})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:["输出（",(0,n.jsx)(e.code,{children:"string"}),"）："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"Ground Floor"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"First Floor"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"Basement"})})]})})}),`
`,(0,n.jsxs)(e.h3,{id:"统计每个楼层开着的灯的数量",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#统计每个楼层开着的灯的数量",children:"#"}),"统计每个楼层开着的灯的数量"]}),`
`,(0,n.jsxs)(e.p,{children:["构建一个摘要，显示每个楼层有多少盏灯是开着的。此示例遍历所有楼层，使用 ",(0,n.jsx)(e.a,{href:"/home-assistant/template-functions/floor_entities/index.html",children:(0,n.jsx)(e.code,{children:"floor_entities"})})," 获取每个楼层上的 实体，并统计处于开启状态的灯的数量。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"for"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" id "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"in"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" floors() %}"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  {% "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"set"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" lights "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" floor_entities(id)"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    | select("}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"match"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"light."'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    | select("}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"is_state"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"on"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    | list %}"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  {% "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"if"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" lights | count "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" 0 %}"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    {{ floor_name(id) }}: {{ lights | count }} lights on"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  {% "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"endif"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" %}"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"endfor"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" %}"})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:["输出（",(0,n.jsx)(e.code,{children:"string"}),"）："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"Ground Floor: 5 lights on"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"First Floor: 2 lights on"})})]})})}),`
`,(0,n.jsxs)(e.h2,{id:"仍然遇到问题",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然遇到问题",children:"#"}),"仍然遇到问题？"]}),`
`,(0,n.jsxs)(e.p,{children:["Home Assistant 社区乐于快速提供帮助：加入 ",(0,n.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,n.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你的模板和预期结果，或在",(0,n.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。`})}),`
`,(0,n.jsxs)(e.h2,{id:"相关模板函数",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关模板函数",children:"#"}),"相关模板函数"]}),`
`,(0,n.jsx)(e.p,{children:"这些函数与此函数搭配使用效果良好："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/template-functions/floor_id/index.html",children:"获取楼层 ID：floor_id"})," - 根据给定的楼层名称、区域名称、设备 ID 或实体 ID 返回对应的楼层 ID。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/template-functions/floor_name/index.html",children:"获取楼层名称：floor_name"})," - 根据楼层 ID、区域名称、设备 ID 或实体 ID 返回楼层的名称。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/template-functions/floor_areas/index.html",children:"获取楼层上的区域：floor_areas"})," - 返回属于给定楼层的区域 ID 列表。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/template-functions/floor_entities/index.html",children:"获取楼层上的实体：floor_entities"})," - 返回指定楼层上所有实体的实体 ID 列表。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/template-functions/areas/index.html",children:"获取所有区域：areas"})," - 返回你的 Home Assistant 实例中所有区域 ID 的列表。"]}),`
`]}),`
`]})]})}function o(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(d,{...s})}):d(s)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Ftemplate-functions%2Ffloors.md"]={toc:[{id:"用法",text:"用法",depth:2},{id:"函数签名",text:"函数签名",depth:2},{id:"需要了解的信息",text:"需要了解的信息",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"统计你有多少个楼层",text:"统计你有多少个楼层",depth:3},{id:"列出所有楼层名称",text:"列出所有楼层名称",depth:3},{id:"统计每个楼层开着的灯的数量",text:"统计每个楼层开着的灯的数量",depth:3},{id:"仍然遇到问题",text:"仍然遇到问题？",depth:2},{id:"相关模板函数",text:"相关模板函数",depth:2}],title:"获取所有楼层：floors",headingTitle:"获取所有楼层：floors",frontmatter:{title:"获取所有楼层：floors",function_name:"floors",description:"返回 Home Assistant 实例中所有楼层 ID 的列表。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",available_as:["function"],category:"floor",return_type:"list",limited:!0,since:2024.1,related_functions:["floor_id","floor_name","floor_areas","floor_entities","areas"],search:!1},description:"返回 Home Assistant 实例中所有楼层 ID 的列表。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:o})}}]);