"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["r7p"],{JM(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),l=r.r("A");function d(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"测试设备属性is_device_attr",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#测试设备属性is_device_attr",children:"#"}),"测试设备属性：is_device_attr"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"is_device_attr"})," 模板函数用于检查 设备 的特定属性是否与给定的值匹配。它返回 ",(0,i.jsx)(s.code,{children:"true"})," 或 ",(0,i.jsx)(s.code,{children:"false"}),"。这是设备层面的 ",(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/is_state_attr/index.html",children:(0,i.jsx)(s.code,{children:"is_state_attr"})})," 等价函数，使用的是设备注册表而不是实体状态。"]}),`
`,(0,i.jsx)(s.p,{children:"当你希望根据设备属性在 自动化 或 模板 中做出决策时，这个函数非常有用。例如，你可以检查某个设备是否由特定制造商生产、运行的是否是某个特定的固件版本，或者是否属于某个特定型号。你可以用它根据硬件厂商应用不同的逻辑，或者在设备更新后其软件版本与预期值不匹配时触发警报。"}),`
`,(0,i.jsxs)(s.h2,{id:"用法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用法",children:"#"}),"用法"]}),`
`,(0,i.jsx)(s.p,{children:"以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。"}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"作为函数"})}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,i.jsx)(s.code,{children:(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ is_device_attr("}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"a1b2c3d4e5f6a1b2c3d4e5f6"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"manufacturer"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Philips"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") }}"})]})})})}),`
`,(0,i.jsxs)(s.p,{children:["输出（",(0,i.jsx)(s.code,{children:"boolean"}),"）：",(0,i.jsx)(s.code,{children:"true"})]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"作为测试"})}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"if"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "a1b2c3d4e5f6a1b2c3d4e5f6"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" is"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" is_device_attr("}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"manufacturer"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Philips"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") %}"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  This is a Philips device!"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"endif"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" %}"})]})]})})}),`
`,(0,i.jsxs)(s.p,{children:["输出（",(0,i.jsx)(s.code,{children:"string"}),"）：",(0,i.jsx)(s.code,{children:"This is a Philips device!"})]}),`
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
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"python",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"is_device_attr"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"("})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    device_or_entity_id: "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"str"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    attr_name: "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"str"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    attr_value: Any,"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:")"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" -> "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"bool"})]})]})})}),`
`,(0,i.jsxs)(s.h3,{id:"函数参数",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#函数参数",children:"#"}),"函数参数"]}),`
`,(0,i.jsx)(s.p,{children:"可以向此函数提供以下参数。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"device_or_entity_id"})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，必需）：要检查的设备 ID 或实体 ID。使用实体 ID 时，函数会先解析该实体所属的设备。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"attr_name"})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，必需）：要测试的设备属性名称。常见属性包括 ",(0,i.jsx)(s.code,{children:"manufacturer"}),"、",(0,i.jsx)(s.code,{children:"model"}),"、",(0,i.jsx)(s.code,{children:"sw_version"}),"、",(0,i.jsx)(s.code,{children:"hw_version"})," 和 ",(0,i.jsx)(s.code,{children:"serial_number"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"attr_value"})}),"（",(0,i.jsx)(s.code,{children:"any"}),"，必需）：要与该属性进行比较的值。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"须知",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#须知",children:"#"}),"须知"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["当设备或属性不存在时，返回 ",(0,i.jsx)(s.code,{children:"false"}),"（而不是错误）。"]}),`
`,(0,i.jsxs)(s.li,{children:["设备 ID 或实体 ID 必须是文本。如果它是 ",(0,i.jsx)(s.code,{children:"None"}),"，模板将失败并报错 ",(0,i.jsx)(s.strong,{children:"Must provide a device or entity ID"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["字符串比较区分大小写。",(0,i.jsx)(s.code,{children:'is_device_attr(id, "manufacturer", "philips")'})," 不会匹配 ",(0,i.jsx)(s.code,{children:'"Philips"'}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"接受设备 ID 或实体 ID。使用实体 ID 时，会先解析出设备。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"自己动手试试",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,i.jsxs)(s.p,{children:["准备好测试了吗？打开 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_template/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_template.svg",alt:"Open Settings > Tools > Template in your Home Assistant instance."})}),"，将示例粘贴到",(0,i.jsx)(s.strong,{children:"模板编辑器"}),"中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。"]}),`
`,(0,i.jsxs)(s.h2,{id:"更多示例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,i.jsx)(s.p,{children:"在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。"}),`
`,(0,i.jsxs)(s.h3,{id:"检查设备是否为特定型号",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#检查设备是否为特定型号",children:"#"}),"检查设备是否为特定型号"]}),`
`,(0,i.jsx)(s.p,{children:"验证设备是否与预期型号匹配，例如在自动化中应用针对特定型号的逻辑。"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,i.jsx)(s.code,{children:(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ is_device_attr("}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"light.living_room"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"model"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"LCA001"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") }}"})]})})})}),`
`,(0,i.jsxs)(s.p,{children:["输出（",(0,i.jsx)(s.code,{children:"boolean"}),"）：",(0,i.jsx)(s.code,{children:"true"})]}),`
`,(0,i.jsxs)(s.h3,{id:"在自动化条件中使用",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在自动化条件中使用",children:"#"}),"在自动化条件中使用"]}),`
`,(0,i.jsx)(s.p,{children:"仅当设备来自特定制造商时，才运行 自动化 的其余部分。"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" template"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    value_template"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      {{ is_device_attr("sensor.front_door", "manufacturer", "Aqara") }}'})})]})})}),`
`,(0,i.jsxs)(s.h3,{id:"检查某个区域内各设备的固件版本",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#检查某个区域内各设备的固件版本",children:"#"}),"检查某个区域内各设备的固件版本"]}),`
`,(0,i.jsxs)(s.p,{children:["结合 ",(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/area_devices/index.html",children:(0,i.jsx)(s.code,{children:"area_devices"})})," 找出某个区域内运行特定固件版本的设备。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"for"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" dev_id "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"in"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" area_devices("}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Living Room"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") %}"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  {% "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"if"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" is_device_attr(dev_id, "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sw_version"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"1.104.2"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") %}"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    {{ device_name(dev_id) }}"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  {% "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"endif"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" %}"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"endfor"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" %}"})]})]})})}),`
`,(0,i.jsxs)(s.h2,{id:"仍然遇到问题",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然遇到问题",children:"#"}),"仍然遇到问题？"]}),`
`,(0,i.jsxs)(s.p,{children:["Home Assistant 社区乐于快速提供帮助：加入 ",(0,i.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,i.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你的模板和预期结果，或在",(0,i.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。`})}),`
`,(0,i.jsxs)(s.h2,{id:"相关模板函数",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关模板函数",children:"#"}),"相关模板函数"]}),`
`,(0,i.jsx)(s.p,{children:"这些函数与此函数搭配使用效果良好："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/device_attr/index.html",children:"获取设备属性：device_attr"})," - 返回设备中特定属性的值。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/device_id/index.html",children:"获取设备 ID：device_id"})," - 返回给定实体 ID 或设备名称对应的设备 ID。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/device_name/index.html",children:"获取设备名称：device_name"})," - 根据设备 ID 或实体 ID 返回设备名称。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/device_entities/index.html",children:"获取设备的实体：device_entities"})," - 返回与给定设备关联的实体 ID 列表。"]}),`
`]}),`
`]})]})}function c(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(d,{...e})}):d(e)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Ftemplate-functions%2Fis_device_attr.md"]={toc:[{id:"用法",text:"用法",depth:2},{id:"函数签名",text:"函数签名",depth:2},{id:"函数参数",text:"函数参数",depth:3},{id:"须知",text:"须知",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"检查设备是否为特定型号",text:"检查设备是否为特定型号",depth:3},{id:"在自动化条件中使用",text:"在自动化条件中使用",depth:3},{id:"检查某个区域内各设备的固件版本",text:"检查某个区域内各设备的固件版本",depth:3},{id:"仍然遇到问题",text:"仍然遇到问题？",depth:2},{id:"相关模板函数",text:"相关模板函数",depth:2}],title:"测试设备属性：is_device_attr",headingTitle:"测试设备属性：is_device_attr",frontmatter:{title:"测试设备属性：is_device_attr",function_name:"is_device_attr",description:"测试设备的特定属性是否具有给定的值。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",available_as:["function","test"],category:"device",return_type:"boolean",limited:!1,since:2021.11,related_functions:["device_attr","device_id","device_name","device_entities"],search:!1},description:"测试设备的特定属性是否具有给定的值。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:c})}}]);