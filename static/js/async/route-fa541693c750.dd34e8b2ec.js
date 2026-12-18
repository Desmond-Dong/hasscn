"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["fa7"],{uIa(e,s,r){r.N(s);var t=r.r("X1"),n=r.r("l"),i=r.r("A");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(s.h1,{id:"获取所有种子",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取所有种子",children:"#"}),"获取所有种子"]}),`
`,(0,t.jsx)(s.p,{children:"使用此动作可一次性从所有 qBittorrent 实例获取当前的种子，例如在仪表盘上显示一个汇总概览。你可以使用筛选器缩小结果范围，例如仅显示活动或已暂停的种子。"}),`
`,(0,t.jsx)(s.p,{children:"此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。"}),`
`,(0,t.jsxs)(s.h2,{id:"从用户界面使用此动作",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,t.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,t.jsx)(s.p,{children:"要在自动化或脚本中从所有实例获取种子："}),`
`,(0,t.jsxs)(s.ol,{children:[`
`,(0,t.jsxs)(s.li,{children:["前往 ",(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,t.jsxs)(s.li,{children:["打开现有的自动化或脚本，或者选择 ",(0,t.jsx)(s.strong,{children:"Create automation"})," > ",(0,t.jsx)(s.strong,{children:"Create new automation"}),"。"]}),`
`,(0,t.jsxs)(s.li,{children:["如果你正在设置新的自动化，请在 ",(0,t.jsx)(s.strong,{children:"When"})," 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,t.jsxs)(s.li,{children:["在 ",(0,t.jsx)(s.strong,{children:"Then do"})," 部分，选择 ",(0,t.jsx)(s.strong,{children:"Add action"}),"。"]}),`
`,(0,t.jsxs)(s.li,{children:["在搜索框中搜索并选择 ",(0,t.jsx)(s.strong,{children:"qBittorrent: Get all torrents"}),"。"]}),`
`,(0,t.jsxs)(s.li,{children:["选择你想要的 ",(0,t.jsx)(s.strong,{children:"Torrent filter"}),"。"]}),`
`,(0,t.jsxs)(s.li,{children:["选择 ",(0,t.jsx)(s.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,t.jsx)(s.p,{children:"此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。"}),`
`,(0,t.jsxs)(s.h3,{id:"用户界面中的选项",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用户界面中的选项",children:"#"}),"用户界面中的选项"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:(0,t.jsx)(s.code,{children:"Torrent filter"})}),"：返回哪些种子，例如全部（all）、活动（active）、非活动（inactive）、已暂停（paused）、做种（seeding）、已开始（started）或出错（errored）。"]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"在-yaml-中使用此动作",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,t.jsxs)(s.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,t.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,t.jsx)(s.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,t.jsxs)(s.p,{children:["在 YAML 中，此动作写作 ",(0,t.jsx)(s.code,{children:"qbittorrent.get_all_torrents"}),"。将结果存储在响应变量中，以便在后续步骤中使用："]}),`
`,(0,t.jsxs)(s.details,{children:[`
`,(0,t.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,t.jsxs)(s.code,{children:[(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: qbittorrent.get_all_torrents"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    torrent_filter: active"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  response_variable: all_torrents"})})]})})}),`
`]}),`
`,(0,t.jsx)(s.p,{children:"这将返回每个已配置的 qBittorrent 实例中的活动种子。"}),`
`,(0,t.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:(0,t.jsx)(s.code,{children:"torrent_filter"})}),"（",(0,t.jsx)(s.code,{children:"string"}),"，必需）：返回哪些种子。可以是 ",(0,t.jsx)(s.code,{children:"all"}),"、",(0,t.jsx)(s.code,{children:"active"}),"、",(0,t.jsx)(s.code,{children:"inactive"}),"、",(0,t.jsx)(s.code,{children:"paused"}),"、 ",(0,t.jsx)(s.code,{children:"seeding"}),"、",(0,t.jsx)(s.code,{children:"started"})," 或 ",(0,t.jsx)(s.code,{children:"errored"})," 之一。"]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"响应数据",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#响应数据",children:"#"}),"响应数据"]}),`
`,(0,t.jsxs)(s.p,{children:["此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅",(0,t.jsx)(s.a,{href:"/home-assistant/docs/automation/action/index.html#action-response-data",children:"动作响应数据"}),"。"]}),`
`,(0,t.jsx)(s.p,{children:"此动作返回一个以每个 qBittorrent 实例为键的字典，每个实例包含一个以种子名称为键的匹配种子字典。"}),`
`,(0,t.jsxs)(s.h2,{id:"亲自试一试",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自试一试",children:"#"}),"亲自试一试"]}),`
`,(0,t.jsxs)(s.p,{children:["准备好测试了吗？打开 ",(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，搜索此动作，填写各字段，然后选择 ",(0,t.jsx)(s.strong,{children:"执行动作"}),"。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。"]}),`
`,(0,t.jsxs)(s.h2,{id:"仍然卡住了",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,t.jsxs)(s.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,t.jsx)(s.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,t.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,t.jsx)(s.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,t.jsxs)(s.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,t.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,t.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,t.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,t.jsx)(i.P,{type:"tip",title:"Tip",children:(0,t.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})}),`
`,(0,t.jsxs)(s.h2,{id:"相关动作",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关动作",children:"#"}),"相关动作"]}),`
`,(0,t.jsx)(s.p,{children:"探索相关动作："}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.a,{href:"/home-assistant/actions/qbittorrent.get_torrents/index.html",children:"获取种子"}),"：从一个 qBittorrent 实例获取当前的种子。"]}),`
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,t.jsx)(s,{...e,children:(0,t.jsx)(a,{...e})}):a(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fqbittorrent.get_all_torrents.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"用户界面中的选项",text:"用户界面中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"响应数据",text:"响应数据",depth:2},{id:"亲自试一试",text:"亲自试一试",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"获取所有种子",headingTitle:"获取所有种子",frontmatter:{title:"获取所有种子",action:"qbittorrent.get_all_torrents",domain:"qbittorrent",response:"required",description:"从所有 qBittorrent 实例获取当前的种子。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_actions:["qbittorrent.get_torrents"],search:!1},description:"从所有 qBittorrent 实例获取当前的种子。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:d})}}]);