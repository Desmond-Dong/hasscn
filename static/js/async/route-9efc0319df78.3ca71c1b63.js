"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["bhe"],{gPt(s,e,n){n.N(e);var r=n.r("X1"),i=n.r("l"),t=n.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"重新加载配置条目",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新加载配置条目",children:"#"}),"重新加载配置条目"]}),`
`,(0,r.jsx)(e.p,{children:"使用此操作可以重新加载单个集成的配置条目。重新加载会卸载并重新设置该条目，这是在无需重启整个 Home Assistant 的情况下恢复无响应集成的一种快速方法。一个常见的用途是在集成的设备或服务短暂不可用后重新连接该集成。"}),`
`,(0,r.jsx)(e.p,{children:"选择要重新加载的配置条目，Home Assistant 将只重新加载该条目。"}),`
`,(0,r.jsx)(e.p,{children:"只有拥有管理员权限的用户才能运行此操作。"}),`
`,(0,r.jsxs)(e.h2,{id:"从用户界面使用此动作",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,r.jsx)(e.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,r.jsx)(e.p,{children:"要从自动化或脚本中重新加载配置条目："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["打开现有的自动化或脚本，或者选择 ",(0,r.jsx)(e.strong,{children:"Create automation"})," > ",(0,r.jsx)(e.strong,{children:"Create new automation"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果您正在设置新的自动化，请在 ",(0,r.jsx)(e.strong,{children:"When"})," 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"Then do"})," 部分，选择 ",(0,r.jsx)(e.strong,{children:"Add action"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["搜索并选择 ",(0,r.jsx)(e.strong,{children:"Home Assistant Core Integration: Reload config entry"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["对于 ",(0,r.jsx)(e.strong,{children:"Config entry ID"}),"，选择要重新加载的配置条目。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"界面中的选项",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#界面中的选项",children:"#"}),"界面中的选项"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Config entry ID"})}),"（必需）：要重新加载的配置条目。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"在-yaml-中使用此动作",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,r.jsxs)(e.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,r.jsx)(e.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["在 YAML 中，此操作写作 ",(0,r.jsx)(e.code,{children:"homeassistant.reload_config_entry"}),"。要通过 ID 重新加载配置条目："]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: homeassistant.reload_config_entry"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    entry_id: "8d1f3a2b9c4e5f60718293a4b5c6d7e8"'})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"entry_id"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，必需）：要重新加载的配置条目。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"了解更多",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#了解更多",children:"#"}),"了解更多"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"重新加载会短暂卸载该集成，因此在重新设置期间其实体（entity）会暂时不可用。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"仍然卡住了",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,r.jsxs)(e.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,r.jsx)(e.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,r.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,r.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,r.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,r.jsx)(t.P,{type:"tip",title:"Tip",children:(0,r.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})}),`
`,(0,r.jsxs)(e.h2,{id:"相关动作",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关动作",children:"#"}),"相关动作"]}),`
`,(0,r.jsx)(e.p,{children:"探索相关动作："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/actions/homeassistant.reload_all/index.html",children:"重新加载所有 Home Assistant 配置"}),"：重新加载所有无需重启即可重新加载的 YAML 配置。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/actions/homeassistant.update_entity/index.html",children:"更新实体"}),"：强制一个或多个实体立即刷新其数据。"]}),`
`]}),`
`]})]})}function h(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(a,{...s})}):a(s)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fhomeassistant.reload_config_entry.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"界面中的选项",text:"界面中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"了解更多",text:"了解更多",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"重新加载配置条目",headingTitle:"重新加载配置条目",frontmatter:{title:"重新加载配置条目",action:"homeassistant.reload_config_entry",domain:"homeassistant",description:"在不重启 Home Assistant 的情况下重新加载集成的配置条目。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_actions:["homeassistant.reload_all","homeassistant.update_entity"],search:!1},description:"在不重启 Home Assistant 的情况下重新加载集成的配置条目。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:h})}}]);