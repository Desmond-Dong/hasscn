"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["eu"],{vfc(e,r,s){s.N(r);var i=s.r("X1"),n=s.r("l"),d=s.r("A");function a(e){let r={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(r.h1,{id:"禁用-recorder",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#禁用-recorder",children:"#"}),"禁用 Recorder"]}),`
`,(0,i.jsx)(r.p,{children:"使用此操作可停止 Recorder 将事件和状态变更保存到数据库。当你希望在一段嘈杂或临时的时段内跳过记录时，这会很有用，例如在运行测试时，否则数据库会被你并不需要保留的值填满。"}),`
`,(0,i.jsx)(r.p,{children:"只有具有管理员权限的用户才能运行此操作。"}),`
`,(0,i.jsxs)(r.h2,{id:"从用户界面使用此动作",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,i.jsx)(r.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,i.jsx)(r.p,{children:"要从自动化或脚本中禁用 Recorder："}),`
`,(0,i.jsxs)(r.ol,{children:[`
`,(0,i.jsxs)(r.li,{children:["转到 ",(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(r.li,{children:["打开现有的自动化或脚本，或选择 ",(0,i.jsx)(r.strong,{children:"创建自动化"})," > ",(0,i.jsx)(r.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,i.jsxs)(r.li,{children:["如果你正在设置新的自动化，请在 ",(0,i.jsx)(r.strong,{children:"当"})," 部分添加一个触发器。脚本不需要触发器。它们会在被其他对象调用时运行。"]}),`
`,(0,i.jsxs)(r.li,{children:["在 ",(0,i.jsx)(r.strong,{children:"然后执行"})," 部分，选择 ",(0,i.jsx)(r.strong,{children:"添加动作"}),"。"]}),`
`,(0,i.jsxs)(r.li,{children:["在动作列表中，搜索并选择 ",(0,i.jsx)(r.strong,{children:"Recorder: 禁用 Recorder"}),"。"]}),`
`,(0,i.jsxs)(r.li,{children:["选择 ",(0,i.jsx)(r.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(r.h3,{id:"界面中的选项",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#界面中的选项",children:"#"}),"界面中的选项"]}),`
`,(0,i.jsx)(r.p,{children:"此操作没有选项。"}),`
`,(0,i.jsxs)(r.h2,{id:"在-yaml-中使用此动作",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,i.jsxs)(r.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,i.jsx)(r.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,i.jsx)(r.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,i.jsxs)(r.p,{children:["在 YAML 中，将此操作称为 ",(0,i.jsx)(r.code,{children:"recorder.disable"}),"。一个基本示例如下："]}),`
`,(0,i.jsxs)(r.details,{children:[`
`,(0,i.jsx)(r.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(r.code,{children:[(0,i.jsxs)(r.span,{className:"line",children:[(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(r.span,{className:"line",children:(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:"  action: recorder.disable"})})]})})}),`
`]}),`
`,(0,i.jsxs)(r.h3,{id:"yaml-中的选项",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,i.jsx)(r.p,{children:"此操作没有选项。"}),`
`,(0,i.jsxs)(r.h2,{id:"须知",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#须知",children:"#"}),"须知"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:["记录会一直保持禁用，直到你调用 ",(0,i.jsx)(r.a,{href:"/home-assistant/actions/recorder.enable/index.html",children:"启用 Recorder"})," 操作或重启 Home Assistant。重启后，记录会再次启用。"]}),`
`,(0,i.jsx)(r.li,{children:"在 Recorder 禁用期间发生的任何事件和状态变更都不会被存储，因此它们不会出现在你的历史记录中。"}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"仍然卡住了",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,i.jsxs)(r.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,i.jsx)(r.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,i.jsx)(r.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,i.jsx)(r.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,i.jsxs)(r.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,i.jsx)(r.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,i.jsx)(r.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,i.jsx)(r.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,i.jsx)(d.P,{type:"tip",title:"Tip",children:(0,i.jsx)(r.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})}),`
`,(0,i.jsxs)(r.h2,{id:"相关动作",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关动作",children:"#"}),"相关动作"]}),`
`,(0,i.jsx)(r.p,{children:"探索相关动作："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:[(0,i.jsx)(r.a,{href:"/home-assistant/actions/recorder.enable/index.html",children:"启用 Recorder"}),"：恢复将事件和状态变化记录到数据库。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:[(0,i.jsx)(r.a,{href:"/home-assistant/actions/recorder.purge/index.html",children:"清理 Recorder 数据库"}),"：从 Recorder 数据库中清理旧数据。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:[(0,i.jsx)(r.a,{href:"/home-assistant/actions/recorder.purge_entities/index.html",children:"清除 Recorder 实体"}),"：删除特定实体、域或匹配模式所对应的已记录数据。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:[(0,i.jsx)(r.a,{href:"/home-assistant/actions/recorder.get_statistics/index.html",children:"获取 Recorder 统计数据"}),"：获取一个或多个实体的长期统计数据。"]}),`
`]}),`
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...n.R(),...e.components};return r?(0,i.jsx)(r,{...e,children:(0,i.jsx)(a,{...e})}):a(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Factions%2Frecorder.disable.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"界面中的选项",text:"界面中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"须知",text:"须知",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"禁用 Recorder",headingTitle:"禁用 Recorder",frontmatter:{title:"禁用 Recorder",action:"recorder.disable",domain:"recorder",description:"停止将事件和状态变更记录到数据库中。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_actions:["recorder.enable","recorder.purge","recorder.purge_entities","recorder.get_statistics"],search:!1},description:"停止将事件和状态变更记录到数据库中。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(r,{},{default:t})}}]);