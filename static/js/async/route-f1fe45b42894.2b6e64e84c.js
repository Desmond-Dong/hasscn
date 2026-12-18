"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["mlm"],{bq(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"设置日志记录器级别",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置日志记录器级别",children:"#"}),"设置日志记录器级别"]}),`
`,(0,n.jsx)(s.p,{children:"使用此操作为一个或多个特定集成设置日志级别。当您只想从某一个集成获取更多详细信息时，这非常方便，例如在排查问题时将单个集成的级别提升到 debug，而不会让其余日志变得嘈杂。"}),`
`,(0,n.jsx)(s.p,{children:"只有拥有管理员权限的用户才能运行此操作。"}),`
`,(0,n.jsxs)(s.h2,{id:"从用户界面使用此动作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,n.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,n.jsx)(s.p,{children:"要在自动化或脚本中为特定集成设置日志级别："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["打开现有的自动化或脚本，或选择 ",(0,n.jsx)(s.strong,{children:"创建自动化"})," > ",(0,n.jsx)(s.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果您正在设置新的自动化，请在 ",(0,n.jsx)(s.strong,{children:"当…时"})," 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"然后执行"})," 部分，选择 ",(0,n.jsx)(s.strong,{children:"添加动作"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在动作列表中，搜索并选择 ",(0,n.jsx)(s.strong,{children:"Logger: Set logger level"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"在 YAML 中编辑"}),"，并提供一个或多个日志记录器名称及其对应的级别。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"ui-中的选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ui-中的选项",children:"#"}),"UI 中的选项"]}),`
`,(0,n.jsx)(s.p,{children:"此操作没有固定选项。您需要提供一个或多个日志记录器名称，每个名称都带有要设置的级别。"}),`
`,(0,n.jsxs)(s.h2,{id:"在-yaml-中使用此动作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,n.jsxs)(s.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["在 YAML 中，此操作写作 ",(0,n.jsx)(s.code,{children:"logger.set_level"}),"。提供一个或多个日志记录器名称及其对应的级别："]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: logger.set_level"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    homeassistant.core: fatal"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    homeassistant.components.mqtt: warning"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    homeassistant.components.smartthings.light: info"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    custom_components.my_integration: debug"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    aiohttp: error"})})]})})}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,n.jsx)(s.p,{children:"此操作没有固定选项。您需要提供一个或多个条目，其中每个键是日志记录器名称，每个值是要为其设置的级别。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["日志记录器名称遵循模块路径，例如集成使用 ",(0,n.jsx)(s.code,{children:"homeassistant.components.mqtt"}),"，自定义集成使用 ",(0,n.jsx)(s.code,{children:"custom_components.my_integration"}),"，或库名称如 ",(0,n.jsx)(s.code,{children:"aiohttp"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["级别为以下之一：",(0,n.jsx)(s.code,{children:"debug"}),"、",(0,n.jsx)(s.code,{children:"info"}),"、",(0,n.jsx)(s.code,{children:"warning"}),"、",(0,n.jsx)(s.code,{children:"error"}),"、",(0,n.jsx)(s.code,{children:"fatal"})," 或 ",(0,n.jsx)(s.code,{children:"critical"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"了解更多",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#了解更多",children:"#"}),"了解更多"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["日志级别设置了会被记录的最低严重程度。您会看到该级别以及所有更严重级别的消息，而较不严重的消息会被隐藏。从最不严重到最严重，级别依次为 ",(0,n.jsx)(s.code,{children:"debug"}),"、",(0,n.jsx)(s.code,{children:"info"}),"、",(0,n.jsx)(s.code,{children:"warning"}),"、",(0,n.jsx)(s.code,{children:"error"})," 和 ",(0,n.jsx)(s.code,{children:"critical"}),"。",(0,n.jsx)(s.code,{children:"fatal"})," 是 ",(0,n.jsx)(s.code,{children:"critical"})," 的另一个名称。例如，",(0,n.jsx)(s.code,{children:"info"})," 会记录 info、warning、error 和 critical 消息，但不会记录 debug 消息。更多详情，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/logger/index.html#log-levels",children:"日志级别"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["一些集成有自己额外的日志级别。例如，Z-Wave 驱动程序有 ",(0,n.jsx)(s.code,{children:"verbose"})," 和 ",(0,n.jsx)(s.code,{children:"silly"})," 等级别，您可以在 Z-Wave 集成设置中选择它们。详情请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/zwave_js/index.html#how-do-i-access-the-z-wave-logs",children:"如何访问 Z-Wave 日志"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["您在此处设置的级别会应用在默认级别之上。要更改没有自己级别的集成的默认值，请使用",(0,n.jsx)(s.a,{href:"/home-assistant/actions/logger.set_default_level/index.html",children:"设置日志记录器默认级别"}),"操作。"]}),`
`,(0,n.jsx)(s.li,{children:"您在此处设置的级别会在重启 Home Assistant 时重置，除非您在配置中设置了它们。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"仍然卡住了",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,n.jsxs)(s.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,n.jsx)(s.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,n.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,n.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,n.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})}),`
`,(0,n.jsxs)(s.h2,{id:"相关动作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关动作",children:"#"}),"相关动作"]}),`
`,(0,n.jsx)(s.p,{children:"探索相关动作："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/actions/logger.set_default_level/index.html",children:"设置记录器默认级别"}),"：为没有显式级别的记录器设置默认日志级别。"]}),`
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Factions%2Flogger.set_level.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"ui-中的选项",text:"UI 中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"了解更多",text:"了解更多",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"设置日志记录器级别",headingTitle:"设置日志记录器级别",frontmatter:{title:"设置日志记录器级别",action:"logger.set_level",domain:"logger",description:"为一个或多个集成设置日志级别。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_actions:["logger.set_default_level"],search:!1},description:"为一个或多个集成设置日志级别。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);