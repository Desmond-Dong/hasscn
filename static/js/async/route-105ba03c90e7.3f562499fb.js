"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["h5"],{li(e,s,r){r.N(s);var t=r.r("X1"),n=r.r("l"),i=r.r("A");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(s.h1,{id:"清除锁具凭据",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#清除锁具凭据",children:"#"}),"清除锁具凭据"]}),`
`,(0,t.jsx)(s.p,{children:"使用此动作从 Matter 锁具中移除单个凭据，例如 PIN 码或 RFID 标签。一个常见用途是撤销某个凭据，同时保留该用户及其其他凭据。"}),`
`,(0,t.jsxs)(s.h2,{id:"从用户界面使用此动作",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,t.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,t.jsx)(s.p,{children:"要从自动化或脚本中清除锁具凭据："}),`
`,(0,t.jsxs)(s.ol,{children:[`
`,(0,t.jsxs)(s.li,{children:["前往 ",(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,t.jsxs)(s.li,{children:["打开现有的自动化或脚本，或选择 ",(0,t.jsx)(s.strong,{children:"Create automation"})," > ",(0,t.jsx)(s.strong,{children:"Create new automation"}),"。"]}),`
`,(0,t.jsxs)(s.li,{children:["如果您正在设置新的自动化，请在 ",(0,t.jsx)(s.strong,{children:"When"})," 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,t.jsxs)(s.li,{children:["在 ",(0,t.jsx)(s.strong,{children:"Then do"})," 部分，选择 ",(0,t.jsx)(s.strong,{children:"Add action"}),"。"]}),`
`,(0,t.jsxs)(s.li,{children:["选择您要控制的对象。在 ",(0,t.jsx)(s.strong,{children:"By target"})," 下（参见",(0,t.jsx)(s.a,{href:"#targets",children:"目标"}),"），选择您要管理的锁具。"]}),`
`,(0,t.jsxs)(s.li,{children:["在该目标显示的动作中，在 ",(0,t.jsx)(s.strong,{children:"Matter"})," 下，选择 ",(0,t.jsx)(s.strong,{children:"Clear lock credential"}),"。"]}),`
`,(0,t.jsxs)(s.li,{children:["设置要移除的 ",(0,t.jsx)(s.strong,{children:"Credential type"})," 和 ",(0,t.jsx)(s.strong,{children:"Credential index"}),"。"]}),`
`,(0,t.jsxs)(s.li,{children:["选择 ",(0,t.jsx)(s.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"界面中的选项",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#界面中的选项",children:"#"}),"界面中的选项"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:(0,t.jsx)(s.code,{children:"Credential type"})}),"：要移除的凭据类型。请参阅“设置 Matter 锁具凭据”动作中的凭据类型。"]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:(0,t.jsx)(s.code,{children:"Credential index"})}),"：要清除的凭据槽位索引（从 0 开始）。"]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"在-yaml-中使用此动作",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,t.jsxs)(s.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,t.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,t.jsx)(s.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,t.jsxs)(s.p,{children:["在 YAML 中，此动作写作 ",(0,t.jsx)(s.code,{children:"matter.clear_lock_credential"}),"。一个基本示例如下："]}),`
`,(0,t.jsxs)(s.details,{children:[`
`,(0,t.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,t.jsxs)(s.code,{children:[(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: matter.clear_lock_credential"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: lock.front_door"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    credential_type: pin"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    credential_index: 1"})})]})})}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:(0,t.jsx)(s.code,{children:"credential_type"})}),"（",(0,t.jsx)(s.code,{children:"string"}),"，必需）：要移除的凭据类型。请参阅",(0,t.jsx)(s.a,{href:"/home-assistant/actions/matter.set_lock_credential/index.html",children:"设置锁具凭据"}),"动作中的凭据类型。"]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:(0,t.jsx)(s.code,{children:"credential_index"})}),"（",(0,t.jsx)(s.code,{children:"integer"}),"，必需）：要清除的凭据槽位索引（从 0 开始）。"]}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.a,{id:"targets"}),`
`,(0,t.jsx)(s.a,{id:"targets-of-the-action"})]}),`
`,(0,t.jsxs)(s.h2,{id:"动作的目标",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作的目标",children:"#"}),"动作的目标"]}),`
`,(0,t.jsx)(s.p,{children:"此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 Matter lock 运行动作。"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"实体"}),"：一个特定的 Matter lock，例如 ",(0,t.jsx)(s.code,{children:"{{ target_example }}"}),"。"]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"设备"}),"：属于某设备的所有 Matter lock。"]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"区域"}),"：某个房间或区域中的所有 Matter lock。"]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"楼层"}),"：某个楼层上的所有 Matter lock。"]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"标签"}),"：共享某个标签的所有 Matter lock。"]}),`
`]}),`
`,(0,t.jsx)(s.p,{children:"你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。"}),`
`,(0,t.jsxs)(s.p,{children:["要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅",(0,t.jsx)(s.a,{href:"/home-assistant/docs/automation/targets/index.html",children:"自动化目标"}),"。"]}),`
`,(0,t.jsxs)(s.p,{children:["要排除其中某些实体，请参阅",(0,t.jsx)(s.a,{href:"/home-assistant/docs/automation/targets/index.html#excluding-targets",children:"排除目标"}),"。例如，你可以排除某个区域中的一个 Matter lock。"]}),`
`,(0,t.jsxs)(s.h2,{id:"了解更多",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#了解更多",children:"#"}),"了解更多"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["此动作仅移除您指定的凭据。该凭据所属的用户仍保留在锁具上，其其他凭据也保持不变。要移除用户及其所有凭据，请使用",(0,t.jsx)(s.a,{href:"/home-assistant/actions/matter.clear_lock_user/index.html",children:"清除锁具用户"}),"动作。"]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"仍然卡住了",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,t.jsxs)(s.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,t.jsx)(s.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,t.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,t.jsx)(s.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,t.jsxs)(s.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,t.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,t.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,t.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,t.jsx)(i.P,{type:"tip",title:"Tip",children:(0,t.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})}),`
`,(0,t.jsxs)(s.h2,{id:"相关动作",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关动作",children:"#"}),"相关动作"]}),`
`,(0,t.jsx)(s.p,{children:"探索相关动作："}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.a,{href:"/home-assistant/actions/matter.set_lock_credential/index.html",children:"设置门锁凭据"}),"：在 Matter 门锁上添加或更新凭据，例如 PIN 码。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.a,{href:"/home-assistant/actions/matter.get_lock_credential_status/index.html",children:"获取锁具凭据状态"}),"：返回 Matter 锁具上某个凭据槽位的状态。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.a,{href:"/home-assistant/actions/matter.clear_lock_user/index.html",children:"清除锁用户"}),"：从 Matter 门锁中删除一个用户及其凭据。"]}),`
`]}),`
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,t.jsx)(s,{...e,children:(0,t.jsx)(a,{...e})}):a(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fmatter.clear_lock_credential.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"界面中的选项",text:"界面中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"动作的目标",text:"动作的目标",depth:2},{id:"了解更多",text:"了解更多",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"清除锁具凭据",headingTitle:"清除锁具凭据",frontmatter:{title:"清除锁具凭据",action:"matter.clear_lock_credential",domain:"matter",description:"从 Matter 锁具中移除一个凭据，例如 PIN 码。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_actions:["matter.set_lock_credential","matter.get_lock_credential_status","matter.clear_lock_user"],search:!1},description:"从 Matter 锁具中移除一个凭据，例如 PIN 码。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:l})}}]);