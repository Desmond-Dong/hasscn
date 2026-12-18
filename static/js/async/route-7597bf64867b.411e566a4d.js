"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["6b"],{SA(s,e,r){r.N(e);var t=r.r("X1"),i=r.r("l"),n=r.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(e.h1,{id:"重新加载历史统计传感器",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新加载历史统计传感器",children:"#"}),"重新加载历史统计传感器"]}),`
`,(0,t.jsxs)(e.p,{children:["使用此操作可以从 YAML 重新加载您的",(0,t.jsx)(e.a,{href:"/home-assistant/integrations/history_stats/index.html",children:"历史统计传感器"}),"，而无需重启 Home Assistant。在 YAML 配置中修改它们之后运行此操作，更改即可立即生效。"]}),`
`,(0,t.jsx)(e.p,{children:"在 UI 中创建或编辑的历史统计传感器会在保存时自动更新，因此这些传感器无需使用此操作。"}),`
`,(0,t.jsxs)(e.h2,{id:"从用户界面使用此动作",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,t.jsx)(e.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,t.jsx)(e.p,{children:"要从自动化或脚本中重新加载历史统计传感器："}),`
`,(0,t.jsxs)(e.ol,{children:[`
`,(0,t.jsxs)(e.li,{children:["进入 ",(0,t.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,t.jsxs)(e.li,{children:["打开现有的自动化或脚本，或者选择 ",(0,t.jsx)(e.strong,{children:"Create automation"})," > ",(0,t.jsx)(e.strong,{children:"Create new automation"}),"。"]}),`
`,(0,t.jsxs)(e.li,{children:["如果您正在创建新的自动化，请在 ",(0,t.jsx)(e.strong,{children:"When"})," 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,t.jsxs)(e.li,{children:["在 ",(0,t.jsx)(e.strong,{children:"Then do"})," 部分，选择 ",(0,t.jsx)(e.strong,{children:"Add action"}),"。"]}),`
`,(0,t.jsxs)(e.li,{children:["在搜索框中搜索并选择 ",(0,t.jsx)(e.strong,{children:"History Stats: Reload history stats sensors"}),"。"]}),`
`,(0,t.jsxs)(e.li,{children:["选择 ",(0,t.jsx)(e.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,t.jsx)(e.p,{children:"此操作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签。"}),`
`,(0,t.jsxs)(e.h3,{id:"ui-中的选项",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ui-中的选项",children:"#"}),"UI 中的选项"]}),`
`,(0,t.jsx)(e.p,{children:"此操作在 UI 中没有其他选项。"}),`
`,(0,t.jsxs)(e.h2,{id:"在-yaml-中使用此动作",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,t.jsxs)(e.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,t.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,t.jsx)(e.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,t.jsxs)(e.p,{children:["在 YAML 中，此操作写作 ",(0,t.jsx)(e.code,{children:"history_stats.reload"}),"。一个基本示例如下："]}),`
`,(0,t.jsxs)(e.details,{children:[`
`,(0,t.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,t.jsxs)(e.code,{children:[(0,t.jsxs)(e.span,{className:"line",children:[(0,t.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,t.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,t.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,t.jsx)(e.span,{className:"line",children:(0,t.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: history_stats.reload"})})]})})}),`
`]}),`
`,(0,t.jsx)(e.p,{children:"这会从您的 YAML 配置中重新加载所有历史统计传感器。"}),`
`,(0,t.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,t.jsx)(e.p,{children:"此操作在 YAML 中没有其他选项。"}),`
`,(0,t.jsxs)(e.h2,{id:"了解更多",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#了解更多",children:"#"}),"了解更多"]}),`
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsx)(e.li,{children:"重新加载会移除您从配置中删除的历史统计传感器，并添加您新添加的传感器。"}),`
`,(0,t.jsx)(e.li,{children:"只有管理员才能运行此操作。"}),`
`,(0,t.jsxs)(e.li,{children:["重新加载完成后，Home Assistant 会触发 ",(0,t.jsx)(e.code,{children:"event_history_stats_reloaded"})," 事件。"]}),`
`,(0,t.jsxs)(e.li,{children:["要一步重新加载所有内容，请使用",(0,t.jsx)(e.a,{href:"/home-assistant/actions/homeassistant.reload_all/index.html",children:"重新加载所有 Home Assistant 配置"}),"。"]}),`
`]}),`
`,(0,t.jsxs)(e.h2,{id:"亲自试一试",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自试一试",children:"#"}),"亲自试一试"]}),`
`,(0,t.jsxs)(e.p,{children:["准备好测试了吗？打开 ",(0,t.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，搜索此动作，填写各字段，然后选择 ",(0,t.jsx)(e.strong,{children:"执行动作"}),"。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。"]}),`
`,(0,t.jsxs)(e.h2,{id:"仍然卡住了",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,t.jsxs)(e.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,t.jsx)(e.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,t.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,t.jsx)(e.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,t.jsxs)(e.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,t.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,t.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,t.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,t.jsx)(n.P,{type:"tip",title:"Tip",children:(0,t.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})}),`
`,(0,t.jsxs)(e.h2,{id:"相关动作",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关动作",children:"#"}),"相关动作"]}),`
`,(0,t.jsx)(e.p,{children:"探索相关动作："}),`
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsxs)(e.li,{children:[(0,t.jsx)(e.a,{href:"/home-assistant/actions/homeassistant.reload_all/index.html",children:"重新加载所有 Home Assistant 配置"}),"：重新加载所有无需重启即可重新加载的 YAML 配置。"]}),`
`]})]})}function h(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,t.jsx)(e,{...s,children:(0,t.jsx)(a,{...s})}):a(s)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fhistory_stats.reload.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"ui-中的选项",text:"UI 中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"了解更多",text:"了解更多",depth:2},{id:"亲自试一试",text:"亲自试一试",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"重新加载历史统计传感器",headingTitle:"重新加载历史统计传感器",frontmatter:{title:"重新加载历史统计传感器",action:"history_stats.reload",domain:"history_stats",description:"从 YAML 配置中重新加载历史统计传感器。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_actions:["homeassistant.reload_all"],search:!1},description:"从 YAML 配置中重新加载历史统计传感器。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:h})}}]);