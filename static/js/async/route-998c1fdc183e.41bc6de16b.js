"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["mt"],{hWN(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l"),t=i.r("A");function a(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"pi-pi",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pi-pi",children:"#"}),"Pi: pi"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"pi"})," 模板常量提供数学常数 pi，约等于 3.14159。它是圆的周长与直径之比，是三角函数和几何计算的基础。"]}),`
`,(0,r.jsxs)(s.p,{children:["它常用于在三角函数计算中进行角度与弧度之间的转换。例如，在将基于角度的 传感器 值传递给 ",(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/sin/index.html",children:(0,r.jsx)(s.code,{children:"sin"})}),"、",(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/cos/index.html",children:(0,r.jsx)(s.code,{children:"cos"})})," 或 ",(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/tan/index.html",children:(0,r.jsx)(s.code,{children:"tan"})})," 之前，你可能需要将其乘以 ",(0,r.jsx)(s.code,{children:"pi / 180"}),"。在 模板 中进行与圆相关的几何计算时，它也非常有用。"]}),`
`,(0,r.jsxs)(s.h2,{id:"用法",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用法",children:"#"}),"用法"]}),`
`,(0,r.jsx)(s.p,{children:"以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。"}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"作为函数"})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsx)(s.code,{children:(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ pi }}"})})})})}),`
`,(0,r.jsxs)(s.p,{children:["输出（",(0,r.jsx)(s.code,{children:"float"}),"）：",(0,r.jsx)(s.code,{children:"3.141592653589793"})]}),`
`,(0,r.jsxs)(s.h2,{id:"良好实践",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#良好实践",children:"#"}),"良好实践"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"这是一个约等于 3.14159 的数学常数。"}),`
`,(0,r.jsxs)(s.li,{children:["直接使用，无需加括号。",(0,r.jsx)(s.code,{children:"pi"})," 是一个值，而不是一个可供调用的函数。"]}),`
`,(0,r.jsxs)(s.li,{children:["像 ",(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/sin/index.html",children:(0,r.jsx)(s.code,{children:"sin"})}),"、",(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/cos/index.html",children:(0,r.jsx)(s.code,{children:"cos"})})," 和 ",(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/tan/index.html",children:(0,r.jsx)(s.code,{children:"tan"})})," 这样的三角函数需要弧度值，因此请先将角度值乘以 ",(0,r.jsx)(s.code,{children:"pi / 180"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"自己动手试试",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,r.jsxs)(s.p,{children:["准备好测试了吗？打开 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_template/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_template.svg",alt:"Open Settings > Tools > Template in your Home Assistant instance."})}),"，将示例粘贴到",(0,r.jsx)(s.strong,{children:"模板编辑器"}),"中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。"]}),`
`,(0,r.jsxs)(s.h2,{id:"更多示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,r.jsx)(s.p,{children:"在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。"}),`
`,(0,r.jsxs)(s.h3,{id:"将角度转换为弧度",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将角度转换为弧度",children:"#"}),"将角度转换为弧度"]}),`
`,(0,r.jsx)(s.p,{children:"将以角度为单位的传感器值转换为弧度，以便与三角函数一起使用。"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"set"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" degrees "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" states("}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sensor.wind_direction"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") | float %}"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ degrees "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"*"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" (pi "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"/"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" 180) }}"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:["输出（",(0,r.jsx)(s.code,{children:"float"}),"）：",(0,r.jsx)(s.code,{children:"3.141592653589793"})]}),`
`,(0,r.jsxs)(s.h2,{id:"仍然遇到问题",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然遇到问题",children:"#"}),"仍然遇到问题？"]}),`
`,(0,r.jsxs)(s.p,{children:["Home Assistant 社区乐于快速提供帮助：加入 ",(0,r.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,r.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你的模板和预期结果，或在",(0,r.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,r.jsx)(t.P,{type:"tip",title:"Tip",children:(0,r.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。`})}),`
`,(0,r.jsxs)(s.h2,{id:"相关模板函数",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关模板函数",children:"#"}),"相关模板函数"]}),`
`,(0,r.jsx)(s.p,{children:"这些函数与此函数搭配使用效果良好："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/tau/index.html",children:"Tau: tau"})," - 数学常数 tau（2 * pi），约为 6.28318。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/e/index.html",children:"欧拉数：e"})," - 数学常数 e（欧拉数），约等于 2.71828。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/sin/index.html",children:"正弦：sin"})," - 返回以弧度表示的值的正弦。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/cos/index.html",children:"余弦：cos"})," - 返回以弧度表示的值的余弦。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/tan/index.html",children:"正切：tan"})," - 返回以弧度给出的值的正切。"]}),`
`]}),`
`]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(a,{...e})}):a(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Ftemplate-functions%2Fpi.md"]={toc:[{id:"用法",text:"用法",depth:2},{id:"良好实践",text:"良好实践",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"将角度转换为弧度",text:"将角度转换为弧度",depth:3},{id:"仍然遇到问题",text:"仍然遇到问题？",depth:2},{id:"相关模板函数",text:"相关模板函数",depth:2}],title:"Pi: pi",headingTitle:"Pi: pi",frontmatter:{title:"Pi: pi",function_name:"pi",description:"数学常数 pi，约等于 3.14159。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",available_as:["function"],category:"math",return_type:"float",limited:!0,since:.117,related_functions:["tau","e","sin","cos","tan"],search:!1},description:"数学常数 pi，约等于 3.14159。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:h})}}]);