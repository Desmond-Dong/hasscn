"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["db"],{iY(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l"),t=n.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"更新实体",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新实体",children:"#"}),"更新实体"]}),`
`,(0,i.jsx)(e.p,{children:"使用此动作可强制一个或多个实体立即刷新其数据，而无需等待下一次计划更新。常见用法是从仅每隔几分钟轮询一次的传感器获取最新读数，例如在自动化读取其值之前。"}),`
`,(0,i.jsx)(e.p,{children:"此动作只是请求实体现在更新。它不会改变实体自行更新的频率。"}),`
`,(0,i.jsxs)(e.h2,{id:"从用户界面使用此动作",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,i.jsx)(e.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,i.jsx)(e.p,{children:"要从自动化或脚本更新实体："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["打开现有的自动化或脚本，或选择 ",(0,i.jsx)(e.strong,{children:"创建自动化"})," > ",(0,i.jsx)(e.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果你正在设置新自动化，请在 ",(0,i.jsx)(e.strong,{children:"当"})," 部分添加触发器。脚本不需要触发器。它们在其他对象调用它们时运行。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"然后执行"})," 部分，选择 ",(0,i.jsx)(e.strong,{children:"添加动作"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["搜索并选择 ",(0,i.jsx)(e.strong,{children:"Home Assistant Core Integration: Update entity"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"要更新的实体"})," 下，选择一个或多个要刷新的实体。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"ui-中的选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ui-中的选项",children:"#"}),"UI 中的选项"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Entities to update"})}),"：一个或多个要立即刷新的实体。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"在-yaml-中使用此动作",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,i.jsxs)(e.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,i.jsx)(e.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["在 YAML 中，请将此动作称为 ",(0,i.jsx)(e.code,{children:"homeassistant.update_entity"}),"。一个基本示例如下所示："]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: homeassistant.update_entity"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - sensor.outdoor_temperature"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - sensor.living_room_humidity"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"entity_id"})}),"（",(0,i.jsx)(e.code,{children:"list"}),"，必需）：一个或多个要立即刷新的实体。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"此动作对轮询实体和推送实体的工作方式",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#此动作对轮询实体和推送实体的工作方式",children:"#"}),"此动作对轮询实体和推送实体的工作方式"]}),`
`,(0,i.jsx)(e.p,{children:`每个实体都由某个集成提供，而由该集成决定实体如何获取其数据。
轮询实体获取数据，是因为集成定期向设备或服务请求数据。推送实体则在设备或服务发送数据时获取其数据。
此动作请求实体所属的集成立即更新它，因此当该实体支持按需更新时它就有效，这在轮询实体中很常见。某些集成同时支持推送更新和按需轮询。
实体能否刷新取决于集成的实现，而不仅仅取决于它是否接收推送数据。`}),`
`,(0,i.jsxs)(e.p,{children:["要了解你的实体是轮询还是推送数据，请",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/index.html#checking-how-an-entity-gets-its-data",children:"查看实体如何获取其数据"}),"。"]}),`
`,(0,i.jsx)(e.p,{children:"如果你对不进行轮询的实体使用此动作，具体会发生什么取决于其集成的构建方式，可能是以下情况之一："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"什么也不发生。该实体会忽略该请求。"}),`
`,(0,i.jsx)(e.li,{children:"Home Assistant 会向日志写入错误，且该实体不会被刷新。"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"在这两种情况下，动作本身不会失败，你选择的其他实体仍会更新。"}),`
`,(0,i.jsxs)(e.h2,{id:"须知",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#须知",children:"#"}),"须知"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"此动作请求立即更新。实体的正常更新计划保持不变。"}),`
`,(0,i.jsxs)(e.li,{children:["仅对 Home Assistant 轮询 的实体使用此动作。有关详细信息，请参阅",(0,i.jsx)(e.a,{href:"#how-this-action-works-for-polled-and-pushed-entities",children:"此动作对轮询实体和推送实体的工作方式"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["要按你自己的计划刷新轮询实体，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/index.html#defining-a-custom-polling-interval",children:"定义自定义轮询间隔"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"仍然卡住了",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,i.jsxs)(e.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,i.jsx)(e.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,i.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,i.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,i.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,i.jsx)(t.P,{type:"tip",title:"Tip",children:(0,i.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})}),`
`,(0,i.jsxs)(e.h2,{id:"相关动作",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关动作",children:"#"}),"相关动作"]}),`
`,(0,i.jsx)(e.p,{children:"探索相关动作："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/actions/homeassistant.reload_config_entry/index.html",children:"重新加载配置条目"}),"：在不重启 Home Assistant 的情况下重新加载集成的配置条目。"]}),`
`]})]})}function h(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(a,{...s})}):a(s)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fhomeassistant.update_entity.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"ui-中的选项",text:"UI 中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"此动作对轮询实体和推送实体的工作方式",text:"此动作对轮询实体和推送实体的工作方式",depth:2},{id:"须知",text:"须知",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"更新实体",headingTitle:"更新实体",frontmatter:{title:"更新实体",action:"homeassistant.update_entity",domain:"homeassistant",description:"强制一个或多个实体立即刷新其数据。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_actions:["homeassistant.reload_config_entry"],search:!1},description:"强制一个或多个实体立即刷新其数据。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:h})}}]);