"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["jxpi"],{wn(e,s,r){r.N(s);var t=r.r("X1"),n=r.r("l"),i=r.r("A");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(s.h1,{id:"恢复电池运行",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#恢复电池运行",children:"#"}),"恢复电池运行"]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"Teslemetry: Resume battery operation"}),"（恢复电池运行）动作会在",(0,t.jsx)(s.a,{href:"/home-assistant/actions/teslemetry.dispatch_battery_power/index.html",children:"电池电力调度"}),"的持续时间结束之前将其结束，并让 Powerwall 恢复正常运行。如果能源站点已",(0,t.jsx)(s.a,{href:"/home-assistant/integrations/teslemetry/index.html#local-powerwall-control",children:"配对用于本地控制"}),"，则会首先通过本地网络直接发送到您的 Powerwall，当无法连接到您的 Powerwall 时再通过 Teslemetry 发送。否则，将通过 Teslemetry 发送。"]}),`
`,(0,t.jsx)(s.p,{children:"当调度的原因消失时（例如需求响应事件提前结束），可以使用它立即将控制权交还给您的 Powerwall。"}),`
`,(0,t.jsxs)(s.h2,{id:"从用户界面使用此动作",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,t.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,t.jsx)(s.p,{children:"要从自动化或脚本中恢复电池运行："}),`
`,(0,t.jsxs)(s.ol,{children:[`
`,(0,t.jsxs)(s.li,{children:["前往 ",(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,t.jsxs)(s.li,{children:["打开现有的自动化或脚本，或者选择 ",(0,t.jsx)(s.strong,{children:"Create automation"})," > ",(0,t.jsx)(s.strong,{children:"Create new automation"}),"。"]}),`
`,(0,t.jsxs)(s.li,{children:["如果您正在设置新的自动化，请在 ",(0,t.jsx)(s.strong,{children:"When"})," 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,t.jsxs)(s.li,{children:["在 ",(0,t.jsx)(s.strong,{children:"Then do"})," 部分，选择 ",(0,t.jsx)(s.strong,{children:"Add action"}),"。"]}),`
`,(0,t.jsxs)(s.li,{children:["在搜索框中搜索并选择 ",(0,t.jsx)(s.strong,{children:"Teslemetry: Resume battery operation"}),"。"]}),`
`,(0,t.jsxs)(s.li,{children:["选择要控制的 ",(0,t.jsx)(s.strong,{children:"Energy site"}),"。"]}),`
`,(0,t.jsxs)(s.li,{children:["选择 ",(0,t.jsx)(s.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"ui-中的选项",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ui-中的选项",children:"#"}),"UI 中的选项"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:(0,t.jsx)(s.code,{children:"Energy site"})}),"：要控制的能源站点。"]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"在-yaml-中使用此动作",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,t.jsxs)(s.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,t.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,t.jsx)(s.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,t.jsxs)(s.p,{children:["在 YAML 中，此动作引用为 ",(0,t.jsx)(s.code,{children:"teslemetry.resume_battery_operation"}),"。一个基本示例如下："]}),`
`,(0,t.jsxs)(s.details,{children:[`
`,(0,t.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,t.jsxs)(s.code,{children:[(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: teslemetry.resume_battery_operation"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31"})})]})})}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:(0,t.jsx)(s.code,{children:"device_id"})}),"（",(0,t.jsx)(s.code,{children:"string"}),"，必需）：要控制的能源站点的 ID。"]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"了解更多",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#了解更多",children:"#"}),"了解更多"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:"调度结束并不需要此动作。当持续时间结束时，Powerwall 会自行恢复正常运行。"}),`
`,(0,t.jsx)(s.li,{children:"在没有活动调度时调用它不会有任何效果。"}),`
`]}),`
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
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.a,{href:"/home-assistant/actions/teslemetry.dispatch_battery_power/index.html",children:"调度电池功率"}),"：以设定的功率在设定的时间内对 Powerwall 进行充电或放电。"]}),`
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,t.jsx)(s,{...e,children:(0,t.jsx)(a,{...e})}):a(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fteslemetry.resume_battery_operation.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"ui-中的选项",text:"UI 中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"了解更多",text:"了解更多",depth:2},{id:"亲自试一试",text:"亲自试一试",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"恢复电池运行",headingTitle:"恢复电池运行",frontmatter:{title:"恢复电池运行",action:"teslemetry.resume_battery_operation",domain:"teslemetry",description:"提前结束电池电力调度，并让 Powerwall 恢复正常运行。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_actions:["teslemetry.dispatch_battery_power"],search:!1},description:"提前结束电池电力调度，并让 Powerwall 恢复正常运行。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:l})}}]);