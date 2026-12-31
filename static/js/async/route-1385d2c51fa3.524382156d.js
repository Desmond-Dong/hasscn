"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["fd"],{ZG5(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"将组展开为实体expand",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将组展开为实体expand",children:"#"}),"将组展开为实体：expand"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"expand"})," 模板函数接受 groups、zones 或实体 ID 列表，并将它们展开为单个 实体 状态对象的扁平列表。如果传入一个组，它会给出属于该组的所有单个实体，并去除重复项。"]}),`
`,(0,n.jsxs)(e.p,{children:["当您想处理一组实体集合时，这非常有用。例如，您可能有一个温度 传感器 组，并想计算平均值、查找最高读数，或统计有多少个高于阈值。结果包含完整的状态对象，因此您可以访问每个对象上的 ",(0,n.jsx)(e.code,{children:".state"}),"、",(0,n.jsx)(e.code,{children:".entity_id"}),"、",(0,n.jsx)(e.code,{children:".attributes"})," 和 ",(0,n.jsx)(e.code,{children:".last_changed"}),"。"]}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(e.p,{children:[`
`,(0,n.jsx)(e.a,{href:"/home-assistant/integrations/group/index.html",children:"组辅助元素"})," 可以组合实体并公开聚合值（计数、总和、最小值、最大值、平均值），而无需任何模板。当您需要在模板中处理各个实体时，请使用 ",(0,n.jsx)(e.code,{children:"expand()"}),"。"]})}),`
`,(0,n.jsxs)(e.h2,{id:"用法",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用法",children:"#"}),"用法"]}),`
`,(0,n.jsx)(e.p,{children:"以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。"}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"作为函数"})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{ expand("}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"light.living_room_lights"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:") | map(attribute"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"entity_id"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:") | list }}"})]})})})}),`
`,(0,n.jsxs)(e.p,{children:["输出（",(0,n.jsx)(e.code,{children:"list"}),"）："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"["})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:'  "light.living_room_ceiling",'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:'  "light.living_room_lamp",'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:'  "light.living_room_strip",'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"]"})})]})})}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"作为过滤器"})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{ "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"light.living_room_lights"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" | expand | map(attribute"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"entity_id"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:") | list }}"})]})})})}),`
`,(0,n.jsxs)(e.p,{children:["输出（",(0,n.jsx)(e.code,{children:"list"}),"）："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"["})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:'  "light.living_room_ceiling",'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:'  "light.living_room_lamp",'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:'  "light.living_room_strip",'})}),`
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
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"python",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"expand"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"("})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    *"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"args: "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"str"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:" State "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"|"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" list"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:")"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" -> list"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"["}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"State"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"]"})]})]})})}),`
`,(0,n.jsxs)(e.h3,{id:"函数参数",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#函数参数",children:"#"}),"函数参数"]}),`
`,(0,n.jsx)(e.p,{children:"以下参数可提供给此函数。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"args"})}),"（",(0,n.jsx)(e.code,{children:"[string, list]"}),"，必需）：一个或多个实体 ID、状态对象、组，或这些的列表。组会展开为其各个实体。重复项会被移除。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"须知",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#须知",children:"#"}),"须知"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["返回完整的状态对象，而不是实体 ID。添加 ",(0,n.jsx)(e.code,{children:'| map(attribute="entity_id")'})," 以获取 ID。"]}),`
`,(0,n.jsx)(e.li,{children:"不存在的实体会被静默地从结果中丢弃。"}),`
`,(0,n.jsxs)(e.li,{children:["结果已去除重复项，但未排序。要按实体 ID 排序，请添加 ",(0,n.jsx)(e.code,{children:'| sort(attribute="entity_id")'}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["组本身不属于结果的一部分，只有其成员属于结果。这也适用于您使用 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/group/index.html",children:"组"})," 集成创建的组，例如灯组。"]}),`
`,(0,n.jsx)(e.li,{children:"一个地理位置区域会展开为该区域中的人员。"}),`
`,(0,n.jsx)(e.li,{children:"嵌套组会递归展开，因此最终会得到每一个单独的实体。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"自己动手试试",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,n.jsxs)(e.p,{children:["准备好测试了吗？打开 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_template/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_template.svg",alt:"Open Settings > Tools > Template in your Home Assistant instance."})}),"，将示例粘贴到",(0,n.jsx)(e.strong,{children:"模板编辑器"}),"中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。"]}),`
`,(0,n.jsxs)(e.h2,{id:"更多示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,n.jsx)(e.p,{children:"在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。"}),`
`,(0,n.jsxs)(e.h3,{id:"统计一个组中有多少盏灯处于开启状态",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#统计一个组中有多少盏灯处于开启状态",children:"#"}),"统计一个组中有多少盏灯处于开启状态"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  expand("}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"light.home_lights"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | selectattr("}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"state"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"eq"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"on"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | list"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | count"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}}"})})]})})}),`
`,(0,n.jsxs)(e.p,{children:["输出（",(0,n.jsx)(e.code,{children:"integer"}),"）：",(0,n.jsx)(e.code,{children:"5"})]}),`
`,(0,n.jsxs)(e.h3,{id:"计算一个组的平均温度",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#计算一个组的平均温度",children:"#"}),"计算一个组的平均温度"]}),`
`,(0,n.jsxs)(e.p,{children:["将 ",(0,n.jsx)(e.code,{children:"expand"})," 与 ",(0,n.jsx)(e.a,{href:"/home-assistant/template-functions/average/index.html",children:(0,n.jsx)(e.code,{children:"average"})})," 结合使用，以获取一组传感器的平均温度。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  expand("}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sensor.temperature_sensors"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | map(attribute"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"state"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | map("}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"float"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | average"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}}"})})]})})}),`
`,(0,n.jsxs)(e.p,{children:["输出（",(0,n.jsx)(e.code,{children:"float"}),"）：",(0,n.jsx)(e.code,{children:"21.3"})]}),`
`,(0,n.jsxs)(e.h3,{id:"查找值最高的实体",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#查找值最高的实体",children:"#"}),"查找值最高的实体"]}),`
`,(0,n.jsxs)(e.p,{children:["状态是文本，因此将状态从高到低排序会把 ",(0,n.jsx)(e.code,{children:'"9"'})," 排在 ",(0,n.jsx)(e.code,{children:'"21"'})," 之上。要按值排序，此示例会将每个值（作为数字）与其实体 ID 配对。然后它会将这些配对从高到低排序，并选取第一个。没有数字的传感器（例如不可用的传感器）会被排除。如果没有传感器具有数字，则模板不返回任何内容。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"set"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" sensors "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" expand("}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sensor.temperature_sensors"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | selectattr("}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"state"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"is_number"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:") | list %}"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"if"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" sensors %}"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  zip("})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    sensors | map(attribute"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"state"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:") | map("}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"float"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"),"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    sensors | map(attribute"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"entity_id"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  )"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | sort(reverse"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"true"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | first"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | last"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}}"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"endif"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" %}"})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:["输出（",(0,n.jsx)(e.code,{children:"string"}),"）：",(0,n.jsx)(e.code,{children:"sensor.kitchen_temperature"})]}),`
`,(0,n.jsxs)(e.h2,{id:"仍然遇到问题",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然遇到问题",children:"#"}),"仍然遇到问题？"]}),`
`,(0,n.jsxs)(e.p,{children:["Home Assistant 社区乐于快速提供帮助：加入 ",(0,n.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,n.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你的模板和预期结果，或在",(0,n.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。`})}),`
`,(0,n.jsxs)(e.h2,{id:"相关模板函数",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关模板函数",children:"#"}),"相关模板函数"]}),`
`,(0,n.jsx)(e.p,{children:"这些函数与此函数搭配使用效果良好："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/template-functions/states/index.html",children:"获取实体状态：states"})," - 返回实体的状态值，或让你遍历所有实体状态。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/template-functions/is_state/index.html",children:"测试实体状态：is_state"})," - 测试实体（entity）是否处于特定状态。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/template-functions/area_entities/index.html",children:"获取区域中的实体：area_entities"})," - 返回与给定区域关联的实体 ID 列表。"]}),`
`]}),`
`]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(a,{...s})}):a(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Ftemplate-functions%2Fexpand.md"]={toc:[{id:"用法",text:"用法",depth:2},{id:"函数签名",text:"函数签名",depth:2},{id:"函数参数",text:"函数参数",depth:3},{id:"须知",text:"须知",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"统计一个组中有多少盏灯处于开启状态",text:"统计一个组中有多少盏灯处于开启状态",depth:3},{id:"计算一个组的平均温度",text:"计算一个组的平均温度",depth:3},{id:"查找值最高的实体",text:"查找值最高的实体",depth:3},{id:"仍然遇到问题",text:"仍然遇到问题？",depth:2},{id:"相关模板函数",text:"相关模板函数",depth:2}],title:"将组展开为实体：expand",headingTitle:"将组展开为实体：expand",frontmatter:{title:"将组展开为实体：expand",function_name:"expand",description:"将组和地理位置区域展开为单个实体状态对象的列表。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",available_as:["function","filter"],category:"state",return_type:"list",limited:!1,since:.117,related_functions:["states","is_state","area_entities"],search:!1},description:"将组和地理位置区域展开为单个实体状态对象的列表。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:d})}}]);