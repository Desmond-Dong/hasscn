"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["0xf"],{Zq(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),a=r.r("A");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"重新加载-google-home",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新加载-google-home",children:"#"}),"重新加载 Google Home"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"重新加载 Google Home"})," 动作会从 YAML 重新加载手动配置的 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/google_assistant/index.html",children:"Google Home"})," 配置。当你修改了 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 中的 ",(0,n.jsx)(s.code,{children:"google_assistant"})," 部分（例如暴露了哪些实体（entity）、它们的名称和别名）之后，可以使用它来应用更改，而无需重启 Home Assistant。"]}),`
`,(0,n.jsxs)(s.p,{children:["如果你配置了 ",(0,n.jsx)(s.code,{children:"service_account"}),"，Home Assistant 随后会请求 Google ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/google_assistant/index.html#utilize-device-sync",children:"同步你的设备"}),"，这样 Google Home 应用就能立即显示更改。"]}),`
`,(0,n.jsx)(s.p,{children:"只有拥有管理员权限的用户才能运行此动作。"}),`
`,(0,n.jsxs)(s.h2,{id:"从用户界面使用此动作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,n.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,n.jsx)(s.p,{children:"要在自动化（automation）或脚本（script）中使用此动作："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["打开现有的自动化或脚本，或选择 ",(0,n.jsx)(s.strong,{children:"Create"})," 新建一个。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果你正在设置新的自动化，请在 ",(0,n.jsx)(s.strong,{children:"When"})," 部分添加一个触发器（trigger）。脚本不需要触发器。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"Then do"})," 部分，选择 ",(0,n.jsx)(s.strong,{children:"Add action"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在搜索框中搜索并选择 ",(0,n.jsx)(s.strong,{children:"Reload"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["你也可以从 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/server_controls/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/server_controls.svg",alt:"Open Settings > Tools > YAML in your Home Assistant instance."})})," 重新加载 Google Home 配置。"]}),`
`,(0,n.jsx)(s.p,{children:"此动作不支持目标（target）。在用户界面中，系统不会提示你选择区域（area）、设备（device）、实体或标签（label）。"}),`
`,(0,n.jsxs)(s.h3,{id:"用户界面中的选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用户界面中的选项",children:"#"}),"用户界面中的选项"]}),`
`,(0,n.jsx)(s.p,{children:"此动作在用户界面中没有额外选项。"}),`
`,(0,n.jsxs)(s.h2,{id:"在-yaml-中使用此动作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,n.jsxs)(s.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["在 YAML 中，此动作写作 ",(0,n.jsx)(s.code,{children:"google_assistant.reload"}),"："]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: google_assistant.reload"})})]})})}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,n.jsx)(s.p,{children:"此动作在 YAML 中没有额外选项。"}),`
`,(0,n.jsxs)(s.h2,{id:"了解更多",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#了解更多",children:"#"}),"了解更多"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["更改 ",(0,n.jsx)(s.code,{children:"project_id"})," 或 ",(0,n.jsx)(s.code,{children:"service_account"})," 需要重启。此动作会报告错误并保留当前配置。"]}),`
`,(0,n.jsxs)(s.li,{children:["Google 仅在首次添加设备时使用 ",(0,n.jsx)(s.code,{children:"room"})," 提示，因此更改它不会移动已经位于 Google Home 中的设备。"]}),`
`,(0,n.jsx)(s.li,{children:"如果你的 YAML 配置无效，Home Assistant 会显示错误并保留当前的 Google Home 配置。"}),`
`,(0,n.jsxs)(s.li,{children:["要从 YAML 配置中移除 ",(0,n.jsx)(s.code,{children:"google_assistant"}),"，请重启 Home Assistant。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"亲自试一试",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自试一试",children:"#"}),"亲自试一试"]}),`
`,(0,n.jsxs)(s.p,{children:["准备好测试了吗？打开 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，搜索此动作，填写各字段，然后选择 ",(0,n.jsx)(s.strong,{children:"执行动作"}),"。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。"]}),`
`,(0,n.jsxs)(s.h2,{id:"更多示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,n.jsx)(s.p,{children:"此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。"}),`
`,(0,n.jsx)(a.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(s.kbd,{children:"Cmd"}),"+",(0,n.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(s.h3,{id:"自动化从仪表盘按钮重新加载",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化从仪表盘按钮重新加载",children:"#"}),"自动化：从仪表盘按钮重新加载"]}),`
`,(0,n.jsxs)(s.p,{children:["如果你经常编辑 Google Home 配置，可以在仪表盘（dashboard）上添加一个按钮来应用更改。此示例使用一个需要单独创建的 ",(0,n.jsx)(s.strong,{children:"Button"})," 辅助元素。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"触发器"}),`：State
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"实体"}),"：Reload Google Home（",(0,n.jsx)(s.code,{children:"input_button.reload_google_home"}),"）"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"动作"}),"：Reload"]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"通过仪表盘按钮重新加载的 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Reload Google Home from a button"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: input_button.reload_google_home"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: google_assistant.reload"})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"自动化每晚应用配置更改",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化每晚应用配置更改",children:"#"}),"自动化：每晚应用配置更改"]}),`
`,(0,n.jsx)(s.p,{children:"如果你在文件编辑器中编辑 YAML 配置，又不想手动重新加载，可以每晚重新加载一次 Google Home。你的更改会在第二天早上之前显示在 Google Home 应用中。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"触发器"}),`：Time
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"At"}),"：03:00"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"动作"}),"：Reload"]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"每晚重新加载的 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Reload Google Home every night"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "03:00:00"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: google_assistant.reload"})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"仍然卡住了",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,n.jsxs)(s.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,n.jsx)(s.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,n.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,n.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,n.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,n.jsx)(a.P,{type:"tip",title:"Tip",children:(0,n.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(l,{...e})}):l(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fgoogle_assistant.reload.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"用户界面中的选项",text:"用户界面中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"了解更多",text:"了解更多",depth:2},{id:"亲自试一试",text:"亲自试一试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化从仪表盘按钮重新加载",text:"自动化：从仪表盘按钮重新加载",depth:3},{id:"自动化每晚应用配置更改",text:"自动化：每晚应用配置更改",depth:3},{id:"仍然卡住了",text:"仍然卡住了？",depth:2}],title:"重新加载 Google Home",headingTitle:"重新加载 Google Home",frontmatter:{title:"重新加载 Google Home",action:"google_assistant.reload",domain:"google_assistant",description:"从 YAML 重新加载手动配置的 Google Home 配置。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"从 YAML 重新加载手动配置的 Google Home 配置。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);