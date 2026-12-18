"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["krz"],{XF(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l");function l(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"模板简介",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#模板简介",children:"#"}),"模板简介"]}),`
`,(0,r.jsx)(e.p,{children:"当你想要一条内容为“客厅现在是 22°C”而不是固定文字的通知，或者一个只在打开的门超过三扇时才触发的自动化（automation）时，你就需要编写模板。"}),`
`,(0,r.jsx)(e.p,{children:"模板是一小段代码，Home Assistant 会在每次需要某个值时运行它。你不用写死一段文字或一个固定数字，而是编写指令，说明这个值应该如何根据你家中当前的数据计算得出。"}),`
`,(0,r.jsxs)(e.p,{children:["Home Assistant 的模板功能由 ",(0,r.jsx)(e.a,{href:"https://jinja.palletsprojects.com/",rel:"noopener noreferrer",target:"_blank",children:"Jinja2"})," 驱动，这是 Python 世界中广泛使用的模板引擎。这意味着你可以在网上搜索 Jinja2 的示例，其中大部分内容在 Home Assistant 中同样适用。我们还在其之上添加了许多自己的函数，用于读取状态、查找实体（entity）、操作区域（area）等智能家居特有的任务。"]}),`
`,(0,r.jsxs)(e.p,{children:["因为模板是代码，所以这是 Home Assistant 中偏技术的一个角落。可以把它看作一种轻量级的编程。你需要编写一些小的计算，学习如何同时处理文本和数字，有时还会遇到令人费解的错误信息。别担心，遇到这种情况时，",(0,r.jsx)(e.a,{href:"/home-assistant/docs/templating/debugging/index.html",children:"调试模板"}),"页面会帮到你。"]}),`
`,(0,r.jsxs)(e.h2,{id:"你可能并不需要模板",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#你可能并不需要模板",children:"#"}),"你可能并不需要模板"]}),`
`,(0,r.jsx)(e.p,{children:"Home Assistant 的设计目标是通过其界面来使用。你可以配置 设备、构建 自动化、创建仪表盘，并管理整个智能家居，而完全无需查看配置文件或编写任何代码。自动化 编辑器足够强大，几乎可以应对所有现实场景，并且每次发布都在不断改进。"}),`
`,(0,r.jsx)(e.p,{children:"所以，在你在这页上投入任何时间之前：使用 Home Assistant _并不_需要模板。如果可视化编辑器能满足你的需求，那就大功告成了。可以心安理得地跳过本节。"}),`
`,(0,r.jsx)(e.p,{children:"模板适用于你想超越界面本身能力的情况。你可能会在以下场景用到它："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"你希望通知内容是动态的，比如“客厅是 22°C，地下室是 14°C”，使用传感器的实时数值。"}),`
`,(0,r.jsx)(e.li,{children:"你需要一个依赖于跨多个实体计算的条件，例如“只有在打开的门超过三扇时才运行”。"}),`
`,(0,r.jsxs)(e.li,{children:["你正在创建",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/template/index.html",children:"模板实体"}),"，即一个由其他实体计算得出数值的 传感器。"]}),`
`,(0,r.jsx)(e.li,{children:"你正在处理来自 REST API、MQTT 主题或命令行输出的原始数据，需要将其重塑为 Home Assistant 可以使用的形式。"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"如果这些听起来确实是你遇到的问题，请继续阅读。如果不是，请收藏本页，需要时再回来。"}),`
`,(0,r.jsxs)(e.h2,{id:"一个示例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#一个示例",children:"#"}),"一个示例"]}),`
`,(0,r.jsx)(e.p,{children:"假设你想让手机在你到家时告诉你温度。普通通知只能说出一种内容："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsx)(e.code,{children:(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"It is warm outside."})})})})}),`
`,(0,r.jsx)(e.p,{children:"使用模板，你可以包含来自室外传感器的实际温度："}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  It is {{ states('sensor.outdoor_temperature') }}°C outside."})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["每次发送通知时，Home Assistant 都会把 ",(0,r.jsx)(e.code,{children:"{{"})," 和 ",(0,r.jsx)(e.code,{children:"}}"})," 之间的部分替换为当前值。你可能会得到："]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsx)(e.code,{children:(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "It is 22.5°C outside."'})]})})})}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"当天晚些时候，天气变凉时，同一个模板会生成："}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsx)(e.code,{children:(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "It is 14.8°C outside."'})]})})})}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"模板能做什么",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#模板能做什么",children:"#"}),"模板能做什么"]}),`
`,(0,r.jsx)(e.p,{children:"掌握了基础知识后，模板可以帮你："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"读取家中数据"}),"。获取任意 实体 的状态、其属性，或有关 设备、区域 和 楼层 的信息。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"做出决策"}),"。有人在家时显示一条消息，没人在家时显示另一条。只有在多个条件同时满足时才触发自动化。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"进行计算"}),"。对多个传感器的数值求平均、转换单位、统计有多少盏灯开着，或按你想要的方式格式化数字。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"组织文本"}),"。将原始数值转换为友好的句子、列表或类似表格的摘要，用于通知和仪表盘。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"处理传入数据"}),"。解析来自 Web API 的 JSON、清理杂乱的传感器读数，或只提取你需要的部分。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"模板的写法",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#模板的写法",children:"#"}),"模板的写法"]}),`
`,(0,r.jsx)(e.p,{children:"每个模板都是普通文本与特殊标记内的小段代码的组合："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"{{ ... }}"})," 计算某个值并将结果插入输出中。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"{% ... %}"})," 运行 ",(0,r.jsxs)(e.a,{href:"/home-assistant/docs/templating/loops-and-conditions/index.html",children:[(0,r.jsx)(e.code,{children:"if"})," 和 ",(0,r.jsx)(e.code,{children:"for"})]})," 等逻辑，但不会添加到输出中。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"{# ... #}"})," 是给你自己看的备注，不会出现在任何地方。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/docs/templating/syntax/index.html",children:"模板语法"}),"页面详细解释了这些标记。"]}),`
`,(0,r.jsxs)(e.h2,{id:"亲自尝试",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自尝试",children:"#"}),"亲自尝试"]}),`
`,(0,r.jsxs)(e.p,{children:["Home Assistant 内置了一个",(0,r.jsx)(e.strong,{children:"模板编辑器"}),"，可以在你输入时实时显示模板的结果。这是进行实验最快的方式。"]}),`
`,(0,r.jsxs)(e.p,{children:["从 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_template/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_template.svg",alt:"Open Settings > Tools > Template in your Home Assistant instance."})})," 打开它。试着粘贴以下内容："]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  It is {{ now().strftime("%A") }}, and the time is {{'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    now().strftime("%H:%M") }}.'})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "It is Saturday, and the time is 14:32."'})]})]})})}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"你应该会看到一句包含当前星期几和时间的话。修改引号内的内容来尝试不同的格式，并观察结果随着你的输入实时更新。"}),`
`,(0,r.jsxs)(e.h2,{id:"下一步",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#下一步",children:"#"}),"下一步"]}),`
`,(0,r.jsx)(e.p,{children:"选择对你最有用的主题继续："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["好奇模板会出现在哪里？阅读",(0,r.jsx)(e.a,{href:"/home-assistant/docs/templating/where-to-use/index.html",children:"在哪里使用模板"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["想了解基本构建模块？从",(0,r.jsx)(e.a,{href:"/home-assistant/docs/templating/syntax/index.html",children:"模板语法"}),"开始。"]}),`
`,(0,r.jsxs)(e.li,{children:["寻找现成的示例？前往",(0,r.jsx)(e.a,{href:"/home-assistant/docs/templating/patterns/index.html",children:"常见模板模式"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["遇到问题？",(0,r.jsx)(e.a,{href:"/home-assistant/docs/templating/debugging/index.html",children:"调试模板"}),"页面可以帮到你。"]}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(l,{...s})}):l(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Ftemplating%2Fintroduction.md"]={toc:[{id:"你可能并不需要模板",text:"你可能并不需要模板",depth:2},{id:"一个示例",text:"一个示例",depth:2},{id:"模板能做什么",text:"模板能做什么",depth:2},{id:"模板的写法",text:"模板的写法",depth:2},{id:"亲自尝试",text:"亲自尝试",depth:2},{id:"下一步",text:"下一步",depth:2}],title:"模板简介",headingTitle:"模板简介",frontmatter:{title:"模板简介",description:"了解什么是模板、什么时候需要模板，以及它们为什么在 Home Assistant 中很有用。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/docs/templating/where-to-use/"},{title:"在哪里使用模板"},{docs:"/docs/templating/syntax/"},{title:"模板语法"},{docs:"/template-functions/"},{title:"模板函数参考"}],search:!1},description:"了解什么是模板、什么时候需要模板，以及它们为什么在 Home Assistant 中很有用。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:a})}}]);