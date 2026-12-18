"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["zhs"],{DHs(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),d=r.r("A");function c(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"写入交流充电时段",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#写入交流充电时段",children:"#"}),"写入交流充电时段"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Growatt Server: 写入交流充电时段"})," 动作会将交流充电设置以及最多三个充电时段写入受支持的 SPH 逆变器。你只需提供想要更改的字段。任何未提供的字段都会保留其当前值。"]}),`
`,(0,i.jsx)(d.P,{type:"important",title:"Important",children:(0,i.jsx)(s.p,{children:`
此动作会更改逆变器的充电行为。错误的设置可能会影响电池寿命和充电成本。只有在你了解自己的电池和电价方案的情况下才进行更改。`})}),`
`,(0,i.jsxs)(s.h2,{id:"从用户界面使用此动作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,i.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,i.jsx)(s.p,{children:"要从自动化或脚本写入交流充电时段："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["转到 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["打开现有的自动化或脚本，或选择 ",(0,i.jsx)(s.strong,{children:"创建自动化"})," > ",(0,i.jsx)(s.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果你正在设置新的自动化，请在 ",(0,i.jsx)(s.strong,{children:"当"})," 部分添加一个触发器。脚本不需要触发器。它们在被其他对象调用时运行。"]}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"然后执行"})," 部分，选择 ",(0,i.jsx)(s.strong,{children:"添加动作"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在搜索框中，搜索并选择 ",(0,i.jsx)(s.strong,{children:"Growatt Server: 写入交流充电时段"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"设备"}),"，然后设置你想要更改的值。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"此动作不支持目标。在 UI 中，系统不会提示你选择区域、设备、实体或标签。"}),`
`,(0,i.jsxs)(s.h3,{id:"ui-中的选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ui-中的选项",children:"#"}),"UI 中的选项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Device"})}),"（必需）：要写入的 Growatt SPH 逆变器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Charge power"})}),"（可选）：充电功率限制，以百分比表示（0 到 100）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Charge stop SOC"})}),"（可选）：停止充电时的电量状态（state of charge），以百分比表示（0 到 100）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Mains charging enabled"})}),"（可选）：是否启用交流（市电）充电。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Period 1 start"})}),"（可选）：时段 1 的开始时间，格式为 ",(0,i.jsx)(s.code,{children:"HH:MM"})," 或 ",(0,i.jsx)(s.code,{children:"HH:MM:SS"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Period 1 end"})}),"（可选）：时段 1 的结束时间，格式为 ",(0,i.jsx)(s.code,{children:"HH:MM"})," 或 ",(0,i.jsx)(s.code,{children:"HH:MM:SS"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Period 1 enabled"})}),"（可选）：时段 1 是否启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Period 2 start"})}),"（可选）：时段 2 的开始时间，格式为 ",(0,i.jsx)(s.code,{children:"HH:MM"})," 或 ",(0,i.jsx)(s.code,{children:"HH:MM:SS"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Period 2 end"})}),"（可选）：时段 2 的结束时间，格式为 ",(0,i.jsx)(s.code,{children:"HH:MM"})," 或 ",(0,i.jsx)(s.code,{children:"HH:MM:SS"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Period 2 enabled"})}),"（可选）：时段 2 是否启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Period 3 start"})}),"（可选）：时段 3 的开始时间，格式为 ",(0,i.jsx)(s.code,{children:"HH:MM"})," 或 ",(0,i.jsx)(s.code,{children:"HH:MM:SS"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Period 3 end"})}),"（可选）：时段 3 的结束时间，格式为 ",(0,i.jsx)(s.code,{children:"HH:MM"})," 或 ",(0,i.jsx)(s.code,{children:"HH:MM:SS"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Period 3 enabled"})}),"（可选）：时段 3 是否启用。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"在-yaml-中使用此动作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,i.jsxs)(s.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,i.jsx)(s.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["在 YAML 中，将此动作引用为 ",(0,i.jsx)(s.code,{children:"growatt_server.write_ac_charge_times"}),"。一个基本示例如下所示："]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: growatt_server.write_ac_charge_times"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    device_id: a1b2c3d4e5f6"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    charge_power: 100"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    charge_stop_soc: 95"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    mains_enabled: true"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    period_1_start: "00:00"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    period_1_end: "06:00"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    period_1_enabled: true"})})]})})}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"此示例会在午夜至早上 6 点之间从电网为电池充电，直至电量状态达到 95%。"}),`
`,(0,i.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"device_id"})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，必需）：要写入的 Growatt SPH 逆变器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"charge_power"})}),"（",(0,i.jsx)(s.code,{children:"integer"}),"，可选）：充电功率限制，以百分比表示（0 到 100）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"charge_stop_soc"})}),"（",(0,i.jsx)(s.code,{children:"integer"}),"，可选）：停止充电时的电量状态，以百分比表示 （0 到 100）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"mains_enabled"})}),"（",(0,i.jsx)(s.code,{children:"boolean"}),"，可选，默认 ",(0,i.jsx)(s.code,{children:"false"}),"）：是否启用交流（市电）充电。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"period_1_start"})}),"（",(0,i.jsx)(s.code,{children:"time"}),"，可选）：时段 1 的开始时间，格式为 ",(0,i.jsx)(s.code,{children:"HH:MM"})," 或 ",(0,i.jsx)(s.code,{children:"HH:MM:SS"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"period_1_end"})}),"（",(0,i.jsx)(s.code,{children:"time"}),"，可选）：时段 1 的结束时间，格式为 ",(0,i.jsx)(s.code,{children:"HH:MM"})," 或 ",(0,i.jsx)(s.code,{children:"HH:MM:SS"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"period_1_enabled"})}),"（",(0,i.jsx)(s.code,{children:"boolean"}),"，可选，默认 ",(0,i.jsx)(s.code,{children:"false"}),"）：时段 1 是否启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"period_2_start"})}),"（",(0,i.jsx)(s.code,{children:"time"}),"，可选）：时段 2 的开始时间，格式为 ",(0,i.jsx)(s.code,{children:"HH:MM"})," 或 ",(0,i.jsx)(s.code,{children:"HH:MM:SS"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"period_2_end"})}),"（",(0,i.jsx)(s.code,{children:"time"}),"，可选）：时段 2 的结束时间，格式为 ",(0,i.jsx)(s.code,{children:"HH:MM"})," 或 ",(0,i.jsx)(s.code,{children:"HH:MM:SS"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"period_2_enabled"})}),"（",(0,i.jsx)(s.code,{children:"boolean"}),"，可选，默认 ",(0,i.jsx)(s.code,{children:"false"}),"）：时段 2 是否启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"period_3_start"})}),"（",(0,i.jsx)(s.code,{children:"time"}),"，可选）：时段 3 的开始时间，格式为 ",(0,i.jsx)(s.code,{children:"HH:MM"})," 或 ",(0,i.jsx)(s.code,{children:"HH:MM:SS"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"period_3_end"})}),"（",(0,i.jsx)(s.code,{children:"time"}),"，可选）：时段 3 的结束时间，格式为 ",(0,i.jsx)(s.code,{children:"HH:MM"})," 或 ",(0,i.jsx)(s.code,{children:"HH:MM:SS"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"period_3_enabled"})}),"（",(0,i.jsx)(s.code,{children:"boolean"}),"，可选，默认 ",(0,i.jsx)(s.code,{children:"false"}),"）：时段 3 是否启用。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"亲自试一试",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自试一试",children:"#"}),"亲自试一试"]}),`
`,(0,i.jsxs)(s.p,{children:["准备好测试了吗？打开 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，搜索此动作，填写各字段，然后选择 ",(0,i.jsx)(s.strong,{children:"执行动作"}),"。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。"]}),`
`,(0,i.jsxs)(s.h2,{id:"仍然卡住了",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,i.jsxs)(s.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,i.jsx)(s.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,i.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,i.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,i.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,i.jsx)(d.P,{type:"tip",title:"Tip",children:(0,i.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})}),`
`,(0,i.jsxs)(s.h2,{id:"相关动作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关动作",children:"#"}),"相关动作"]}),`
`,(0,i.jsx)(s.p,{children:"探索相关动作："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/actions/growatt_server.read_ac_charge_times/index.html",children:"读取交流充电时段"}),"：从受支持的 SPH 逆变器读取交流充电时段。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/actions/growatt_server.write_ac_discharge_times/index.html",children:"写入交流放电时段"}),"：将交流放电设置和时段写入支持的 SPH 逆变器。"]}),`
`]}),`
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(c,{...e})}):c(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fgrowatt_server.write_ac_charge_times.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"ui-中的选项",text:"UI 中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"亲自试一试",text:"亲自试一试",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"写入交流充电时段",headingTitle:"写入交流充电时段",frontmatter:{title:"写入交流充电时段",action:"growatt_server.write_ac_charge_times",domain:"growatt_server",description:"将交流充电设置和时段写入受支持的 SPH 逆变器。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_actions:["growatt_server.read_ac_charge_times","growatt_server.write_ac_discharge_times"],search:!1},description:"将交流充电设置和时段写入受支持的 SPH 逆变器。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:l})}}]);