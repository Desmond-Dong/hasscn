"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["g6g"],{pa(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),l=r.r("A");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"设置门锁用户",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置门锁用户",children:"#"}),"设置门锁用户"]}),`
`,(0,i.jsx)(s.p,{children:"使用此动作在 Matter 门锁上创建或更新用户。用户是能够解锁门锁的人，每个用户可以拥有一个或多个凭证，例如 PIN 码或 RFID 标签。"}),`
`,(0,i.jsx)(s.p,{children:"如果将用户索引留空，门锁会自动分配下一个可用的槽位。"}),`
`,(0,i.jsxs)(s.p,{children:["您的门锁必须支持 Matter 门锁集群（Door Lock cluster）的用户管理功能，此动作才能正常工作。请使用",(0,i.jsx)(s.a,{href:"/home-assistant/actions/matter.get_lock_info/index.html",children:"获取门锁信息"}),"动作来查看您的门锁支持哪些功能。"]}),`
`,(0,i.jsxs)(s.h2,{id:"从用户界面使用此动作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,i.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,i.jsx)(s.p,{children:"要在自动化或脚本中设置门锁用户："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["打开现有的自动化或脚本，或者选择",(0,i.jsx)(s.strong,{children:"创建自动化"})," > ",(0,i.jsx)(s.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果您正在设置新的自动化，请在",(0,i.jsx)(s.strong,{children:"当"}),"部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,i.jsxs)(s.li,{children:["在",(0,i.jsx)(s.strong,{children:"然后执行"}),"部分，选择",(0,i.jsx)(s.strong,{children:"添加动作"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择您想要控制的对象。在",(0,i.jsx)(s.strong,{children:"按目标"}),"下（参见",(0,i.jsx)(s.a,{href:"#targets",children:"目标"}),"），选择您想要管理的门锁。"]}),`
`,(0,i.jsxs)(s.li,{children:["在该目标显示的动作中，在 ",(0,i.jsx)(s.strong,{children:"Matter"})," 下，选择",(0,i.jsx)(s.strong,{children:"设置门锁用户"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"填写您想要设置的用户详细信息。"}),`
`,(0,i.jsxs)(s.li,{children:["选择",(0,i.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"界面中的选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#界面中的选项",children:"#"}),"界面中的选项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"User index"})}),"（可选）：用户槽位索引（从 1 开始）。留空可让门锁自动查找可用槽位。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"User name"})}),"（可选）：用户的名称。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"User type"})}),"（可选）：要创建的用户类型。请参见下方的用户类型列表。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Credential rule"})}),"（可选）：用户解锁时需要出示多少个凭证：单个（single）、双个（dual）或三个（tri）。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"可用的用户类型有："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"unrestricted_user"}),"：没有任何访问限制的普通用户。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"year_day_schedule_user"}),"：访问仅限于特定的日期范围。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"week_day_schedule_user"}),"：访问仅限于每周特定的日期和时间。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"programming_user"}),"：可以管理门锁上其他用户和凭证的用户。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"non_access_user"}),"：存在于门锁上但无法解锁的用户记录。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"forced_user"}),"：其访问会触发特殊警报或通知的用户，例如胁迫码。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"disposable_user"}),"：其凭证在单次使用后自动失效的用户。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"expiring_user"}),"：其访问权限在设定的时间段后过期的用户。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"schedule_restricted_user"}),"：同时受周日程和年日程限制的用户。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"remote_only_user"}),"：只能远程操作门锁、无法通过物理键盘操作的用户。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"可用的凭证规则有："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"single"}),"：解锁需要一个凭证，例如仅一个 PIN 码。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"dual"}),"：解锁需要两个不同的凭证，例如一个 PIN 码和一个 RFID 标签。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"tri"}),"：解锁需要三个不同的凭证。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"在-yaml-中使用此动作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,i.jsxs)(s.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,i.jsx)(s.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["在 YAML 中，此动作写作 ",(0,i.jsx)(s.code,{children:"matter.set_lock_user"}),"。一个基本示例如下："]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: matter.set_lock_user"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: lock.front_door"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    user_name: "Jane"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    user_type: unrestricted_user"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    credential_rule: single"})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"user_index"})}),"（",(0,i.jsx)(s.code,{children:"integer"}),"，可选）：用户槽位索引（从 1 开始）。省略此字段可让门锁自动查找可用槽位。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"user_name"})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，可选）：用户的名称。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"user_type"})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，可选）：要创建的用户类型。请参见上方的用户类型列表。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"credential_rule"})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，可选）：用户解锁时需要出示多少个凭证：",(0,i.jsx)(s.code,{children:"single"}),"、",(0,i.jsx)(s.code,{children:"dual"})," 或 ",(0,i.jsx)(s.code,{children:"tri"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{id:"targets"}),`
`,(0,i.jsx)(s.a,{id:"targets-of-the-action"})]}),`
`,(0,i.jsxs)(s.h2,{id:"动作的目标",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作的目标",children:"#"}),"动作的目标"]}),`
`,(0,i.jsx)(s.p,{children:"此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 Matter lock 运行动作。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"实体"}),"：一个特定的 Matter lock，例如 ",(0,i.jsx)(s.code,{children:"{{ target_example }}"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"设备"}),"：属于某设备的所有 Matter lock。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"区域"}),"：某个房间或区域中的所有 Matter lock。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"楼层"}),"：某个楼层上的所有 Matter lock。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"标签"}),"：共享某个标签的所有 Matter lock。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。"}),`
`,(0,i.jsxs)(s.p,{children:["要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/targets/index.html",children:"自动化目标"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["要排除其中某些实体，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/targets/index.html#excluding-targets",children:"排除目标"}),"。例如，你可以排除某个区域中的一个 Matter lock。"]}),`
`,(0,i.jsxs)(s.h2,{id:"须知",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#须知",children:"#"}),"须知"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["创建用户并不会让他们获得解锁门锁的方式。请使用",(0,i.jsx)(s.a,{href:"/home-assistant/actions/matter.set_lock_credential/index.html",children:"设置门锁凭证"}),"动作添加凭证，例如 PIN 码。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"仍然卡住了",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,i.jsxs)(s.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,i.jsx)(s.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,i.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,i.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,i.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})}),`
`,(0,i.jsxs)(s.h2,{id:"相关动作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关动作",children:"#"}),"相关动作"]}),`
`,(0,i.jsx)(s.p,{children:"探索相关动作："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/actions/matter.clear_lock_user/index.html",children:"清除锁用户"}),"：从 Matter 门锁中删除一个用户及其凭据。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/actions/matter.get_lock_users/index.html",children:"获取门锁用户"}),"：返回 Matter 门锁上配置的所有用户。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/actions/matter.set_lock_credential/index.html",children:"设置门锁凭据"}),"：在 Matter 门锁上添加或更新凭据，例如 PIN 码。"]}),`
`]}),`
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fmatter.set_lock_user.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"界面中的选项",text:"界面中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"动作的目标",text:"动作的目标",depth:2},{id:"须知",text:"须知",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"设置门锁用户",headingTitle:"设置门锁用户",frontmatter:{title:"设置门锁用户",action:"matter.set_lock_user",domain:"matter",description:"在 Matter 门锁上创建或更新用户。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_actions:["matter.clear_lock_user","matter.get_lock_users","matter.set_lock_credential"],search:!1},description:"在 Matter 门锁上创建或更新用户。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:d})}}]);