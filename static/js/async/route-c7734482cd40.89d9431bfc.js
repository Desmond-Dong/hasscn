"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["43p"],{ew(s,e,r){r.N(e);var t=r.r("X1"),i=r.r("l"),n=r.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(e.h1,{id:"重启主机系统",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重启主机系统",children:"#"}),"重启主机系统"]}),`
`,(0,t.jsx)(e.p,{children:"使用此动作重启 Home Assistant 所运行的主机系统。这会重启整台机器，而不仅仅是 Home Assistant，因此所有应用和操作系统都会随之重启。"}),`
`,(0,t.jsx)(n.P,{type:"caution",title:"Caution",children:(0,t.jsx)(e.p,{children:`
重启主机期间，Home Assistant 和您的所有应用将暂时不可用。家中任何在此期间依赖 Home Assistant 的人都将无法访问，直到系统恢复运行。`})}),`
`,(0,t.jsxs)(e.h2,{id:"从用户界面使用此动作",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,t.jsx)(e.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,t.jsx)(e.p,{children:"要在自动化或脚本中重启主机："}),`
`,(0,t.jsxs)(e.ol,{children:[`
`,(0,t.jsxs)(e.li,{children:["前往 ",(0,t.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,t.jsxs)(e.li,{children:["打开现有的自动化或脚本，或选择 ",(0,t.jsx)(e.strong,{children:"创建自动化"})," > ",(0,t.jsx)(e.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,t.jsxs)(e.li,{children:["如果您正在设置新的自动化，请在 ",(0,t.jsx)(e.strong,{children:"当"})," 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,t.jsxs)(e.li,{children:["在 ",(0,t.jsx)(e.strong,{children:"然后执行"})," 部分，选择 ",(0,t.jsx)(e.strong,{children:"添加动作"}),"。"]}),`
`,(0,t.jsxs)(e.li,{children:["搜索并选择 ",(0,t.jsx)(e.strong,{children:"Home Assistant Supervisor: Reboot the host system"}),"。"]}),`
`,(0,t.jsxs)(e.li,{children:["选择 ",(0,t.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,t.jsxs)(e.h3,{id:"界面中的选项",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#界面中的选项",children:"#"}),"界面中的选项"]}),`
`,(0,t.jsx)(e.p,{children:"此动作没有选项。"}),`
`,(0,t.jsxs)(e.h2,{id:"在-yaml-中使用此动作",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,t.jsxs)(e.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,t.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,t.jsx)(e.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,t.jsxs)(e.p,{children:["在 YAML 中，此动作写作 ",(0,t.jsx)(e.code,{children:"hassio.host_reboot"}),"。它不接受任何选项："]}),`
`,(0,t.jsxs)(e.details,{children:[`
`,(0,t.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,t.jsxs)(e.code,{children:[(0,t.jsxs)(e.span,{className:"line",children:[(0,t.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,t.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,t.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,t.jsx)(e.span,{className:"line",children:(0,t.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: hassio.host_reboot"})})]})})}),`
`]}),`
`,(0,t.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,t.jsx)(e.p,{children:"此动作没有选项。"}),`
`,(0,t.jsxs)(e.h2,{id:"了解更多",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#了解更多",children:"#"}),"了解更多"]}),`
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsx)(e.li,{children:"只有管理员才能运行此动作。"}),`
`,(0,t.jsx)(e.li,{children:"此动作仅在您运行 Home Assistant Operating System 或 Supervised 安装方式时可用。在 Home Assistant Container 或 Home Assistant Core 上不可用。"}),`
`,(0,t.jsxs)(e.li,{children:["当您需要干净地重启整台机器时，通常可以从 ",(0,t.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open 设置 > 工具 > 动作 in your Home Assistant instance."})})," 手动运行此动作。"]}),`
`]}),`
`,(0,t.jsxs)(e.h2,{id:"仍然卡住了",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,t.jsxs)(e.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,t.jsx)(e.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,t.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,t.jsx)(e.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,t.jsxs)(e.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,t.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,t.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,t.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,t.jsx)(n.P,{type:"tip",title:"Tip",children:(0,t.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})}),`
`,(0,t.jsxs)(e.h2,{id:"相关动作",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关动作",children:"#"}),"相关动作"]}),`
`,(0,t.jsx)(e.p,{children:"探索相关动作："}),`
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsxs)(e.li,{children:[(0,t.jsx)(e.a,{href:"/home-assistant/actions/hassio.host_shutdown/index.html",children:"关闭主机系统电源"}),"：关闭主机系统电源。"]}),`
`]})]})}function h(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,t.jsx)(e,{...s,children:(0,t.jsx)(a,{...s})}):a(s)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fhassio.host_reboot.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"界面中的选项",text:"界面中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"了解更多",text:"了解更多",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"重启主机系统",headingTitle:"重启主机系统",frontmatter:{title:"重启主机系统",action:"hassio.host_reboot",domain:"hassio",description:"重启主机系统。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_actions:["hassio.host_shutdown"],related:[{docs:"/common-tasks/general/restarting/#rebooting-the-system"},{title:"重启系统"}],search:!1},description:"重启主机系统。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:h})}}]);