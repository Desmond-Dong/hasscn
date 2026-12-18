"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["26v"],{LE(e,s,r){r.N(s);var a=r.r("X1"),n=r.r("l"),i=r.r("A");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)(s.h1,{id:"重新加载仪表盘资源",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新加载仪表盘资源",children:"#"}),"重新加载仪表盘资源"]}),`
`,(0,a.jsxs)(s.p,{children:["使用此操作可以从 YAML 重新加载您的",(0,a.jsx)(s.a,{href:"/home-assistant/dashboards/dashboards/index.html#adding-yaml-dashboards",children:"仪表盘资源"}),"，而无需重启 Home Assistant。资源是您的仪表盘加载的额外 JavaScript 和 CSS 文件，例如自定义卡片。在 ",(0,a.jsx)(s.code,{children:"configuration.yaml"})," 文件中修改 ",(0,a.jsx)(s.code,{children:"lovelace:"})," 下的 ",(0,a.jsx)(s.code,{children:"resources"})," 列表后，请运行此操作。"]}),`
`,(0,a.jsxs)(s.p,{children:["仅当您使用 ",(0,a.jsx)(s.code,{children:"resource_mode: yaml"})," 从 YAML 加载资源时，此操作才可用。如果您在 UI 中管理资源，即在 ",(0,a.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/lovelace_dashboards/",rel:"noopener noreferrer",target:"_blank",children:(0,a.jsx)(s.img,{src:"https://my.home-assistant.io/badges/lovelace_dashboards.svg",alt:"Open Settings > Dashboards in your Home Assistant instance."})})," 中 ",(0,a.jsx)(s.strong,{children:"Resources"})," 下的三个点 [mdi:dots-vertical] 菜单中，则无需此操作。"]}),`
`,(0,a.jsxs)(s.h2,{id:"从用户界面使用此动作",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,a.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,a.jsx)(s.p,{children:"要从自动化或脚本中重新加载仪表盘资源："}),`
`,(0,a.jsxs)(s.ol,{children:[`
`,(0,a.jsxs)(s.li,{children:["前往 ",(0,a.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,a.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,a.jsxs)(s.li,{children:["打开现有的自动化或脚本，或者选择 ",(0,a.jsx)(s.strong,{children:"Create automation"})," > ",(0,a.jsx)(s.strong,{children:"Create new automation"}),"。"]}),`
`,(0,a.jsxs)(s.li,{children:["如果您正在设置新的自动化，请在 ",(0,a.jsx)(s.strong,{children:"When"})," 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,a.jsxs)(s.li,{children:["在 ",(0,a.jsx)(s.strong,{children:"Then do"})," 部分，选择 ",(0,a.jsx)(s.strong,{children:"Add action"}),"。"]}),`
`,(0,a.jsxs)(s.li,{children:["在搜索框中搜索并选择 ",(0,a.jsx)(s.strong,{children:"Dashboards: Reload dashboard resources"}),"。"]}),`
`,(0,a.jsxs)(s.li,{children:["选择 ",(0,a.jsx)(s.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,a.jsx)(s.p,{children:"此操作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签。"}),`
`,(0,a.jsxs)(s.h3,{id:"ui-中的选项",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ui-中的选项",children:"#"}),"UI 中的选项"]}),`
`,(0,a.jsx)(s.p,{children:"此操作在 UI 中没有其他选项。"}),`
`,(0,a.jsxs)(s.h2,{id:"在-yaml-中使用此动作",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,a.jsxs)(s.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,a.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,a.jsx)(s.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,a.jsxs)(s.p,{children:["在 YAML 中，此操作写作 ",(0,a.jsx)(s.code,{children:"lovelace.reload_resources"}),"。一个基本示例如下："]}),`
`,(0,a.jsxs)(s.details,{children:[`
`,(0,a.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,a.jsx)(a.Fragment,{children:(0,a.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,a.jsxs)(s.code,{children:[(0,a.jsxs)(s.span,{className:"line",children:[(0,a.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,a.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,a.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: lovelace.reload_resources"})})]})})}),`
`]}),`
`,(0,a.jsx)(s.p,{children:"这将从您的 YAML 配置重新加载仪表盘资源。"}),`
`,(0,a.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,a.jsx)(s.p,{children:"此操作在 YAML 中没有其他选项。"}),`
`,(0,a.jsxs)(s.h2,{id:"了解更多",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#了解更多",children:"#"}),"了解更多"]}),`
`,(0,a.jsxs)(s.ul,{children:[`
`,(0,a.jsx)(s.li,{children:"只有管理员才能运行此操作。"}),`
`,(0,a.jsxs)(s.li,{children:["您也可以从仪表盘中重新加载资源：选择右上角的三个点 [mdi:dots-vertical] 菜单，然后选择 ",(0,a.jsx)(s.strong,{children:"Reload resources"}),"。"]}),`
`,(0,a.jsx)(s.li,{children:"如果您的 YAML 配置无法加载，则不会重新加载任何内容，并且此操作会因错误而失败。请查看日志以了解出了什么问题。"}),`
`,(0,a.jsx)(s.li,{children:"重新加载后，请刷新浏览器以在已打开的仪表盘中加载新资源。"}),`
`]}),`
`,(0,a.jsxs)(s.h2,{id:"自己试试看",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己试试看",children:"#"}),"自己试试看"]}),`
`,(0,a.jsxs)(s.p,{children:["要测试此操作，请打开 ",(0,a.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,a.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，搜索 ",(0,a.jsx)(s.strong,{children:"Dashboards: Reload dashboard resources"}),"，然后选择 ",(0,a.jsx)(s.strong,{children:"Perform action"}),"。刷新浏览器以加载重新加载后的资源。"]}),`
`,(0,a.jsxs)(s.h2,{id:"仍然卡住了",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,a.jsxs)(s.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,a.jsx)(s.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,a.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,a.jsx)(s.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,a.jsxs)(s.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,a.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,a.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,a.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,a.jsx)(i.P,{type:"tip",title:"Tip",children:(0,a.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})}),`
`,(0,a.jsxs)(s.h2,{id:"相关动作",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关动作",children:"#"}),"相关动作"]}),`
`,(0,a.jsx)(s.p,{children:"探索相关动作："}),`
`,(0,a.jsxs)(s.ul,{children:[`
`,(0,a.jsxs)(s.li,{children:[(0,a.jsx)(s.a,{href:"/home-assistant/actions/frontend.reload_themes/index.html",children:"重新加载主题"}),"：从您的 configuration.yaml 文件中重新加载主题配置。"]}),`
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,a.jsx)(s,{...e,children:(0,a.jsx)(t,{...e})}):t(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Factions%2Flovelace.reload_resources.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"ui-中的选项",text:"UI 中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"了解更多",text:"了解更多",depth:2},{id:"自己试试看",text:"自己试试看",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"重新加载仪表盘资源",headingTitle:"重新加载仪表盘资源",frontmatter:{title:"重新加载仪表盘资源",action:"lovelace.reload_resources",domain:"lovelace",description:"从 YAML 配置重新加载仪表盘资源。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_actions:["frontend.reload_themes"],search:!1},description:"从 YAML 配置重新加载仪表盘资源。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:d})}}]);