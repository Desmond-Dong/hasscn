"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["n"],{yo(e,s,n){n.N(s);var r=n.r("X1"),i=n.r("l"),l=n.r("A");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"设置选项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置选项",children:"#"}),"设置选项"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"NETGEAR LTE: 设置选项"}),"动作会更改 NETGEAR LTE 调制解调器上的连接设置，与调制解调器网页界面中提供的选项相同。您可以设置故障转移（failover）模式、自动连接模式，或两者同时设置。"]}),`
`,(0,r.jsx)(s.p,{children:"当您希望通过自动化来调整调制解调器管理连接的方式时，这个功能非常实用，例如仅在您离家时才允许使用移动数据。"}),`
`,(0,r.jsxs)(s.h2,{id:"从用户界面使用此动作",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,r.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,r.jsx)(s.p,{children:"要从自动化或脚本中设置调制解调器选项："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["打开现有的自动化或脚本，或选择",(0,r.jsx)(s.strong,{children:"创建自动化"})," > ",(0,r.jsx)(s.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果您正在设置新的自动化，请在",(0,r.jsx)(s.strong,{children:"当…时"}),"部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,r.jsxs)(s.li,{children:["在",(0,r.jsx)(s.strong,{children:"然后执行"}),"部分，选择",(0,r.jsx)(s.strong,{children:"添加动作"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在搜索框中搜索并选择 ",(0,r.jsx)(s.strong,{children:"NETGEAR LTE: 设置选项"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["设置",(0,r.jsx)(s.strong,{children:"故障转移"}),"模式、",(0,r.jsx)(s.strong,{children:"自动连接"}),"模式，或两者同时设置。如果您有多个调制解调器，还需输入",(0,r.jsx)(s.strong,{children:"主机"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择",(0,r.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["此动作不支持目标。在用户界面中，您需要通过",(0,r.jsx)(s.strong,{children:"主机"}),"字段选择调制解调器，而不是选择区域、设备、实体或标签。当您只配置了一个调制解调器时，可以将其留空。"]}),`
`,(0,r.jsxs)(s.h3,{id:"用户界面中的选项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用户界面中的选项",children:"#"}),"用户界面中的选项"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Host"})}),"（可选）：要设置选项的调制解调器。仅配置了一个调制解调器时为可选。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Failover"})}),"（可选）：故障转移模式：",(0,r.jsx)(s.code,{children:"wire"}),"（仅有线连接）、",(0,r.jsx)(s.code,{children:"mobile"}),"（仅移动网络连接）或 ",(0,r.jsx)(s.code,{children:"auto"}),"（有线连接，故障时转移到移动网络）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Auto-connect"})}),"（可选）：自动连接模式：",(0,r.jsx)(s.code,{children:"never"}),"、",(0,r.jsx)(s.code,{children:"home"}),"（仅在不漫游时连接）或 ",(0,r.jsx)(s.code,{children:"always"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["您至少需要设置",(0,r.jsx)(s.strong,{children:"故障转移"}),"或",(0,r.jsx)(s.strong,{children:"自动连接"}),"中的一项。"]}),`
`,(0,r.jsxs)(s.h2,{id:"在-yaml-中使用此动作",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,r.jsxs)(s.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,r.jsx)(s.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["在 YAML 中，此动作写作 ",(0,r.jsx)(s.code,{children:"netgear_lte.set_option"}),"。一个基本示例如下："]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: netgear_lte.set_option"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    host: 192.168.5.1"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    failover: auto"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    autoconnect: home"})})]})})}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"这会在调制解调器上设置故障转移和自动连接模式。"}),`
`,(0,r.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"host"})}),"（",(0,r.jsx)(s.code,{children:"string"}),"，可选）：要设置选项的调制解调器。仅配置了一个调制解调器时为可选。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"failover"})}),"（",(0,r.jsx)(s.code,{children:"string"}),"，可选）：故障转移模式。可选 ",(0,r.jsx)(s.code,{children:"wire"}),"（仅有线连接）、",(0,r.jsx)(s.code,{children:"mobile"}),"（仅移动 网络连接）或 ",(0,r.jsx)(s.code,{children:"auto"}),"（有线连接，故障时转移到移动网络）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"autoconnect"})}),"（",(0,r.jsx)(s.code,{children:"string"}),"，可选）：自动连接模式。可选 ",(0,r.jsx)(s.code,{children:"never"}),"、",(0,r.jsx)(s.code,{children:"home"}),"（仅在不 漫游时连接）或 ",(0,r.jsx)(s.code,{children:"always"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["您至少需要设置 ",(0,r.jsx)(s.code,{children:"failover"})," 或 ",(0,r.jsx)(s.code,{children:"autoconnect"})," 中的一项。"]}),`
`,(0,r.jsxs)(s.h2,{id:"亲自试一试",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自试一试",children:"#"}),"亲自试一试"]}),`
`,(0,r.jsxs)(s.p,{children:["准备好测试了吗？打开 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，搜索此动作，填写各字段，然后选择 ",(0,r.jsx)(s.strong,{children:"执行动作"}),"。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。"]}),`
`,(0,r.jsxs)(s.h2,{id:"更多示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,r.jsx)(s.p,{children:"此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。"}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,r.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,r.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,r.jsx)(s.kbd,{children:"Cmd"}),"+",(0,r.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,r.jsxs)(s.h3,{id:"自动化离家时设置自动连接模式",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化离家时设置自动连接模式",children:"#"}),"自动化：离家时设置自动连接模式"]}),`
`,(0,r.jsx)(s.p,{children:"当您离家时，将调制解调器设置为始终连接。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"触发器"}),`：状态改变
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"实体"}),"：我（person）"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"到"}),"：Away"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"动作"}),"：NETGEAR LTE: 设置选项"]}),`
`]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"根据在家状态更改自动连接的 YAML 示例"}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Mobile data only while away"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: person.me"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      to: not_home"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: netgear_lte.set_option"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        host: 192.168.5.1"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        autoconnect: always"})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"仍然卡住了",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,r.jsxs)(s.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,r.jsx)(s.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,r.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,r.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,r.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})}),`
`,(0,r.jsxs)(s.h2,{id:"相关动作",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关动作",children:"#"}),"相关动作"]}),`
`,(0,r.jsx)(s.p,{children:"探索相关动作："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/actions/netgear_lte.connect_lte/index.html",children:"连接 LTE"}),"：请求 NETGEAR LTE 调制解调器建立其 LTE 连接。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/actions/netgear_lte.disconnect_lte/index.html",children:"断开 LTE 连接"}),"：请求 NETGEEAR LTE 调制解调器关闭其 LTE 连接。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/actions/netgear_lte.delete_sms/index.html",children:"删除短信"}),"：从 NETGEEAR LTE 调制解调器收件箱中删除消息。"]}),`
`]}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fnetgear_lte.set_option.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"用户界面中的选项",text:"用户界面中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"亲自试一试",text:"亲自试一试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化离家时设置自动连接模式",text:"自动化：离家时设置自动连接模式",depth:3},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"设置选项",headingTitle:"设置选项",frontmatter:{title:"设置选项",action:"netgear_lte.set_option",domain:"netgear_lte",description:"在 NETGEAR LTE 调制解调器上设置连接选项。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_actions:["netgear_lte.connect_lte","netgear_lte.disconnect_lte","netgear_lte.delete_sms"],search:!1},description:"在 NETGEAR LTE 调制解调器上设置连接选项。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:a})}}]);