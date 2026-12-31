"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["8ex"],{fZ(e,r,s){s.N(r);var n=s.r("X1"),i=s.r("l"),t=s.r("A");function a(e){let r={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.h1,{id:"创建系统性能分析",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建系统性能分析",children:"#"}),"创建系统性能分析"]}),`
`,(0,n.jsx)(r.p,{children:"使用此动作可在指定的秒数内启动性能分析器（profiler）。它会收集一组统计数据，显示 Home Assistant 的每个部分各占用多少时间，从而帮助您排查性能问题或行为异常的集成（integration）。"}),`
`,(0,n.jsx)(r.p,{children:"此动作需要管理员账户。"}),`
`,(0,n.jsxs)(r.h2,{id:"从用户界面使用此动作",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,n.jsx)(r.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,n.jsx)(r.p,{children:"要从自动化或脚本中启动性能分析器："}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:["前往 ",(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(r.li,{children:["打开现有的自动化或脚本，或选择 ",(0,n.jsx)(r.strong,{children:"Create automation"})," > ",(0,n.jsx)(r.strong,{children:"Create new automation"}),"。"]}),`
`,(0,n.jsxs)(r.li,{children:["如果您正在创建新的自动化，请在 ",(0,n.jsx)(r.strong,{children:"When"})," 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,n.jsxs)(r.li,{children:["在 ",(0,n.jsx)(r.strong,{children:"Then do"})," 部分，选择 ",(0,n.jsx)(r.strong,{children:"Add action"}),"。"]}),`
`,(0,n.jsxs)(r.li,{children:["搜索并选择 ",(0,n.jsx)(r.strong,{children:"Profiler: Create system profile"}),"。"]}),`
`,(0,n.jsxs)(r.li,{children:["可选：设置运行性能分析的 ",(0,n.jsx)(r.strong,{children:"Seconds"})," 数量。"]}),`
`,(0,n.jsxs)(r.li,{children:["选择 ",(0,n.jsx)(r.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:"界面中的选项",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#界面中的选项",children:"#"}),"界面中的选项"]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Seconds"})}),"（可选）：运行性能分析的秒数。默认为 60。"]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:"在-yaml-中使用此动作",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,n.jsxs)(r.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,n.jsx)(r.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,n.jsx)(r.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,n.jsxs)(r.p,{children:["在 YAML 中，此动作写作 ",(0,n.jsx)(r.code,{children:"profiler.start"}),"。一个基本示例如下："]}),`
`,(0,n.jsxs)(r.details,{children:[`
`,(0,n.jsx)(r.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(r.code,{children:[(0,n.jsxs)(r.span,{className:"line",children:[(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(r.span,{className:"line",children:(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:"  action: profiler.start"})}),`
`,(0,n.jsx)(r.span,{className:"line",children:(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,n.jsx)(r.span,{className:"line",children:(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:"    seconds: 120"})})]})})}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"这会运行性能分析器 120 秒。"}),`
`,(0,n.jsxs)(r.h3,{id:"yaml-中的选项",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"seconds"})}),"（",(0,n.jsx)(r.code,{children:"float"}),"，可选）：运行性能分析的秒数。默认为 60。"]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"此动作不支持目标（target）。"}),`
`,(0,n.jsxs)(r.h2,{id:"了解更多",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#了解更多",children:"#"}),"了解更多"]}),`
`,(0,n.jsxs)(r.p,{children:["性能分析完成后，性能分析器会在您的配置目录中生成一个 Python ",(0,n.jsx)(r.code,{children:"cprof"})," 文件和一个 ",(0,n.jsx)(r.code,{children:"callgrind.out"})," 文件。这些文件的确切路径会显示在通知中，方便您查找并复制它们。"]}),`
`,(0,n.jsxs)(r.p,{children:["要查看 ",(0,n.jsx)(r.code,{children:"cprof"})," 文件，请使用："]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"https://jiffyclub.github.io/snakeviz/",rel:"noopener noreferrer",target:"_blank",children:"SnakeViz"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"https://github.com/jrfonseca/gprof2dot",rel:"noopener noreferrer",target:"_blank",children:"Gprof2dot"})}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:["要查看 ",(0,n.jsx)(r.code,{children:"callgrind.out"})," 文件，请使用："]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"https://kcachegrind.github.io/",rel:"noopener noreferrer",target:"_blank",children:"KCachegrind 或 QCachegrind"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"https://github.com/jrfonseca/gprof2dot",rel:"noopener noreferrer",target:"_blank",children:"Gprof2dot"})}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:["gprof2dot 工具会生成 ",(0,n.jsx)(r.a,{href:"https://www.graphviz.org/doc/info/lang.html",rel:"noopener noreferrer",target:"_blank",children:"DOT"})," 文件，您可以使用 ",(0,n.jsx)(r.a,{href:"https://www.graphviz.org/",rel:"noopener noreferrer",target:"_blank",children:"Graphviz"})," 中的 ",(0,n.jsx)(r.code,{children:"dot"})," 工具将其转换为图片，或使用 ",(0,n.jsx)(r.a,{href:"https://github.com/jrfonseca/xdot.py",rel:"noopener noreferrer",target:"_blank",children:"xdot"})," 直接查看。",(0,n.jsx)(r.code,{children:"-e"})," 和 ",(0,n.jsx)(r.code,{children:"-n"}),` 参数用于设置将函数包含在输出文件中所需的最低百分比。
例如：`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"要生成 DOT 文件："}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:"亲自试一试",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自试一试",children:"#"}),"亲自试一试"]}),`
`,(0,n.jsxs)(r.p,{children:["准备好测试了吗？打开 ",(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，搜索此动作，填写各字段，然后选择 ",(0,n.jsx)(r.strong,{children:"执行动作"}),"。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。"]}),`
`,(0,n.jsxs)(r.h2,{id:"仍然卡住了",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,n.jsxs)(r.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,n.jsx)(r.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,n.jsx)(r.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,n.jsx)(r.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,n.jsxs)(r.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,n.jsx)(r.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,n.jsx)(r.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,n.jsx)(r.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,n.jsx)(t.P,{type:"tip",title:"Tip",children:(0,n.jsx)(r.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})}),`
`,(0,n.jsxs)(r.h2,{id:"相关动作",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关动作",children:"#"}),"相关动作"]}),`
`,(0,n.jsx)(r.p,{children:"探索相关动作："}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:"/home-assistant/actions/profiler.memory/index.html",children:"创建内存分析"}),"：在设定的秒数内启动内存分析器。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:"/home-assistant/actions/profiler.start_log_objects/index.html",children:"开始记录对象"}),"：开始记录内存中对象的增长情况。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:"/home-assistant/actions/profiler.dump_log_objects/index.html",children:"转储日志对象"}),"：将内存中给定类型的对象的表示形式记录到日志中。"]}),`
`]}),`
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...i.R(),...e.components};return r?(0,n.jsx)(r,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fprofiler.start.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"界面中的选项",text:"界面中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"了解更多",text:"了解更多",depth:2},{id:"亲自试一试",text:"亲自试一试",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"创建系统性能分析",headingTitle:"创建系统性能分析",frontmatter:{title:"创建系统性能分析",action:"profiler.start",domain:"profiler",description:"在设定的秒数内启动性能分析器。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_actions:["profiler.memory","profiler.start_log_objects","profiler.dump_log_objects"],search:!1},description:"在设定的秒数内启动性能分析器。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(r,{},{default:l})}}]);