"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["veiz"],{N6Q(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),c=r.r("A");function d(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"将值打包为字节pack",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将值打包为字节pack",children:"#"}),"将值打包为字节：pack"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"pack"})," 模板函数使用 Python struct 格式字符串将值转换为 bytes 对象。这与 Python 的 ",(0,n.jsx)(s.code,{children:"struct.pack"})," 函数相同，允许您按照指定的格式将数字和其他值转换为其二进制表示形式。"]}),`
`,(0,n.jsxs)(s.p,{children:["此函数主要用于物联网（IoT）和底层设备通信。许多物联网 设备 使用二进制协议进行通信，您需要以特定的字节格式发送数据。例如，您可能需要将温度值作为大端序 16 位整数发送到蓝牙设备，或者为连接 MQTT 的微控制器打包命令字节序列。格式字符串遵循 ",(0,n.jsx)(s.a,{href:"https://docs.python.org/3/library/struct.html#format-characters",rel:"noopener noreferrer",target:"_blank",children:"Python struct 模块语法"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"用法",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用法",children:"#"}),"用法"]}),`
`,(0,n.jsx)(s.p,{children:"以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。"}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.strong,{children:"作为函数"})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsx)(s.code,{children:(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ pack(1234, "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'">H"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") }}"})]})})})}),`
`,(0,n.jsxs)(s.p,{children:["输出（",(0,n.jsx)(s.code,{children:"bytes"}),"）：",(0,n.jsx)(s.code,{children:"b''\\\\x04\\\\xd2''"})]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.strong,{children:"作为过滤器"})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsx)(s.code,{children:(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ 1234 | pack("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'">H"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") }}"})]})})})}),`
`,(0,n.jsxs)(s.p,{children:["输出（",(0,n.jsx)(s.code,{children:"bytes"}),"）：",(0,n.jsx)(s.code,{children:"b''\\\\x04\\\\xd2''"})]}),`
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
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"python",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"pack"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"("})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    value: Any,"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    format_string: "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"str"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:")"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" -> "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"bytes"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" None"})]})]})})}),`
`,(0,n.jsxs)(s.h3,{id:"函数参数",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#函数参数",children:"#"}),"函数参数"]}),`
`,(0,n.jsx)(s.p,{children:"可以为该函数提供以下参数。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"value"})}),"（",(0,n.jsx)(s.code,{children:"any"}),"，必需）：要打包为字节的值。其类型必须与格式字符串所期望的类型匹配（例如，",(0,n.jsx)(s.code,{children:">H"})," 需要整数）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"format_string"})}),"（",(0,n.jsx)(s.code,{children:"string"}),"，必需）：描述字节布局的 Python struct 格式字符串。常见格式包括 ",(0,n.jsx)(s.code,{children:">H"}),"（大端序无符号短整型）、",(0,n.jsx)(s.code,{children:"<i"}),"（小端序有符号整型）、",(0,n.jsx)(s.code,{children:">f"}),"（大端序浮点型）。所有选项请参阅 ",(0,n.jsx)(s.a,{href:"https://docs.python.org/3/library/struct.html#format-characters",rel:"noopener noreferrer",target:"_blank",children:"Python struct 文档"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"常用格式字符串",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常用格式字符串",children:"#"}),"常用格式字符串"]}),`
`,(0,n.jsxs)(s.p,{children:["以下是您最常使用的格式字符串。",(0,n.jsx)(s.code,{children:">"})," 前缀表示大端序（最高有效字节在前），",(0,n.jsx)(s.code,{children:"<"})," 表示小端序（最低有效字节在前）。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:">B"}),"：大端序无符号字节（1 字节）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:">H"}),"：大端序无符号短整型（2 字节）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:">I"}),"：大端序无符号整型（4 字节）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:">f"}),"：大端序浮点型（4 字节）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"<H"}),"：小端序无符号短整型（2 字节）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"<i"}),"：小端序有符号整型（4 字节）"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"注意事项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#注意事项",children:"#"}),"注意事项"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["值的类型必须与格式说明符匹配，否则打包会失败。",(0,n.jsx)(s.code,{children:">H"})," 需要一个介于 0 到 65535 之间的整数。"]}),`
`,(0,n.jsxs)(s.li,{children:["字节序很重要。",(0,n.jsx)(s.code,{children:">"})," 是大端序（网络字节序），",(0,n.jsx)(s.code,{children:"<"})," 是小端序。"]}),`
`,(0,n.jsxs)(s.li,{children:["返回原始字节。若要通过文本通道传输，请与 ",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/base64_encode/index.html",children:(0,n.jsx)(s.code,{children:"base64_encode"})})," 结合使用。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"自己动手试试",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,n.jsxs)(s.p,{children:["准备好测试了吗？打开 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_template/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_template.svg",alt:"Open Settings > Tools > Template in your Home Assistant instance."})}),"，将示例粘贴到",(0,n.jsx)(s.strong,{children:"模板编辑器"}),"中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。"]}),`
`,(0,n.jsxs)(s.h2,{id:"更多示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,n.jsx)(s.p,{children:"在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。"}),`
`,(0,n.jsxs)(s.h3,{id:"为-ble-设备打包温度值",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为-ble-设备打包温度值",children:"#"}),"为 BLE 设备打包温度值"]}),`
`,(0,n.jsx)(s.p,{children:"将温度读数打包为大端序 16 位整数，以便传输到低功耗蓝牙（Bluetooth Low Energy）设备。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  states("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sensor.temperature"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") | float | round(0) | int"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  | pack("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'">H"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") | base64_encode"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}}"})})]})})}),`
`,(0,n.jsxs)(s.p,{children:["输出（",(0,n.jsx)(s.code,{children:"string"}),"）：",(0,n.jsx)(s.code,{children:"ABU="})]}),`
`,(0,n.jsxs)(s.h3,{id:"打包浮点数值",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#打包浮点数值",children:"#"}),"打包浮点数值"]}),`
`,(0,n.jsx)(s.p,{children:"将浮点数打包为其二进制表示形式。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsx)(s.code,{children:(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ 3.14 | pack("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'">f"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") }}"})]})})})}),`
`,(0,n.jsxs)(s.p,{children:["输出（",(0,n.jsx)(s.code,{children:"bytes"}),"）：",(0,n.jsx)(s.code,{children:"b'@H\\\\xf5\\\\xc3'"})]}),`
`,(0,n.jsxs)(s.h2,{id:"仍然遇到问题",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然遇到问题",children:"#"}),"仍然遇到问题？"]}),`
`,(0,n.jsxs)(s.p,{children:["Home Assistant 社区乐于快速提供帮助：加入 ",(0,n.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,n.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你的模板和预期结果，或在",(0,n.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,n.jsx)(c.P,{type:"tip",title:"Tip",children:(0,n.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。`})}),`
`,(0,n.jsxs)(s.h2,{id:"相关模板函数",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关模板函数",children:"#"}),"相关模板函数"]}),`
`,(0,n.jsx)(s.p,{children:"这些函数与此函数搭配使用效果良好："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/unpack/index.html",children:"将字节解包为值：unpack"})," - 使用 Python struct 格式字符串将字节解包为一个值。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/from_hex/index.html",children:"将十六进制字符串解码为字节：from_hex"})," - 将十六进制字符串解码为字节。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/base64_encode/index.html",children:"编码为 base64：base64_encode"})," - 将字符串或字节编码为 base64 字符串。"]}),`
`]}),`
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(d,{...e})}):d(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Ftemplate-functions%2Fpack.md"]={toc:[{id:"用法",text:"用法",depth:2},{id:"函数签名",text:"函数签名",depth:2},{id:"函数参数",text:"函数参数",depth:3},{id:"常用格式字符串",text:"常用格式字符串",depth:2},{id:"注意事项",text:"注意事项",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"为-ble-设备打包温度值",text:"为 BLE 设备打包温度值",depth:3},{id:"打包浮点数值",text:"打包浮点数值",depth:3},{id:"仍然遇到问题",text:"仍然遇到问题？",depth:2},{id:"相关模板函数",text:"相关模板函数",depth:2}],title:"将值打包为字节：pack",headingTitle:"将值打包为字节：pack",frontmatter:{title:"将值打包为字节：pack",function_name:"pack",description:"使用 Python struct 格式字符串将值打包为字节。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",available_as:["function","filter"],category:"encoding",return_type:"bytes",limited:!0,since:2023.4,related_functions:["unpack","from_hex","base64_encode"],search:!1},description:"使用 Python struct 格式字符串将值打包为字节。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:l})}}]);