"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["9l"],{Dz(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),c=r.r("A");function l(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"显示消息",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#显示消息",children:"#"}),"显示消息"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"LaMetric: Display a message"})," 动作会在您的 LaMetric 设备上显示一条简短的文字消息。您可以为消息添加图标或动画，并同时播放声音。"]}),`
`,(0,i.jsxs)(s.h2,{id:"从用户界面使用此动作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,i.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,i.jsx)(s.p,{children:"要在自动化或脚本中显示消息："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["打开现有的自动化或脚本，或选择 ",(0,i.jsx)(s.strong,{children:"创建自动化"})," > ",(0,i.jsx)(s.strong,{children:"创建新的自动化"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果您正在设置新的自动化，请在 ",(0,i.jsx)(s.strong,{children:"当…时"})," 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"然后执行"})," 部分，选择 ",(0,i.jsx)(s.strong,{children:"添加动作"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在搜索框中搜索并选择 ",(0,i.jsx)(s.strong,{children:"LaMetric: Display a message"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"选择要在其上显示消息的 LaMetric 设备。"}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"消息"})," 字段中输入要显示的文字。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.em,{children:"可选"}),"：添加图标、声音、声音重复次数、循环次数、图标类型和优先级。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"用户界面中的选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用户界面中的选项",children:"#"}),"用户界面中的选项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Device"})}),"：要在其上显示消息的 LaMetric 设备。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Message"})}),"：要显示的消息。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Icon ID"})}),"（可选）：要显示的图标或动画的 ID 编号。完整的图标列表及其 ID 请见 ",(0,i.jsx)(s.a,{href:"https://developer.lametric.com/icons",rel:"noopener noreferrer",target:"_blank",children:"developer.lametric.com/icons"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Sound"})}),"（可选）：要播放的通知声音。完整列表请参见 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/lametric/index.html#notification-sounds",children:"通知声音"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Custom sound"})}),"（可选）：用于替代内置声音播放的 MP3 文件：从您的媒体中选择一个，或输入其 URL。如果同时选择了声音，则在无法获取该文件时播放所选声音。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Cycles"})}),"（可选）：消息显示的次数。设置为 0 可让消息一直显示在屏幕上，直到被关闭。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Icon type"})}),"（可选）：要显示的图标类型，表示通知的性质。可选值为 none、info 或 alert。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Priority"})}),"（可选）：通知的优先级。当设备运行在屏幕保护模式或信息亭模式时，仅接受 critical（紧急）通知。可选值为 info、warning 或 critical。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Repeat"})}),"（可选）：随消息播放声音的次数。设置为 0 可持续播放，直到通知被关闭。不适用于从 URL 获取的声音。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"在-yaml-中使用此动作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,i.jsxs)(s.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,i.jsx)(s.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["在 YAML 中，此动作引用为 ",(0,i.jsx)(s.code,{children:"lametric.message"}),"。一个基本示例如下："]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: lametric.message"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    device_id: 1234567890abcdef1234567890abcdef"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    message: "Hello there!"'})})]})})}),`
`]}),`
`,(0,i.jsx)(s.p,{children:'这会在具有给定 ID 的 LaMetric 设备上显示文字 "Hello there!"。'}),`
`,(0,i.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"device_id"})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，必需）：要在其上显示消息的 LaMetric 设备的 ID。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"message"})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，必需）：要显示的消息。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"icon"})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，可选）：要显示的图标或动画的 ID 编号。完整的图标列表及其 ID 请见 ",(0,i.jsx)(s.a,{href:"https://developer.lametric.com/icons",rel:"noopener noreferrer",target:"_blank",children:"developer.lametric.com/icons"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"sound"})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，可选）：要播放的通知声音。完整列表请参见 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/lametric/index.html#notification-sounds",children:"通知声音"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"sound_url"})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，可选）：用于替代内置声音播放的 MP3 文件：可以是 Home Assistant 中某个文件的媒体源 ID，或该文件的 URL。如果同时设置了 ",(0,i.jsx)(s.code,{children:"sound"}),"，则在无法获取该文件时播放该声音。设备会自行获取文件，因此设备必须能够在网络上访问 Home Assistant 或该 URL。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"cycles"})}),"（",(0,i.jsx)(s.code,{children:"integer"}),"，可选，默认 ",(0,i.jsx)(s.code,{children:"1"}),"）：消息显示的次数。设置为 ",(0,i.jsx)(s.code,{children:"0"})," 可让消息一直显示在屏幕上，直到被关闭。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"icon_type"})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，可选，默认 ",(0,i.jsx)(s.code,{children:"none"}),"）：要显示的图标类型，表示通知的性质。可选值为 ",(0,i.jsx)(s.code,{children:"none"}),"、",(0,i.jsx)(s.code,{children:"info"})," 或 ",(0,i.jsx)(s.code,{children:"alert"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"priority"})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，可选，默认 ",(0,i.jsx)(s.code,{children:"info"}),"）：通知的优先级。当设备运行在屏幕保护模式或信息亭模式时，仅接受 ",(0,i.jsx)(s.code,{children:"critical"}),"（紧急）通知。可选值为 ",(0,i.jsx)(s.code,{children:"info"}),"、",(0,i.jsx)(s.code,{children:"warning"})," 或 ",(0,i.jsx)(s.code,{children:"critical"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"repeat"})}),"（",(0,i.jsx)(s.code,{children:"integer"}),"，可选，默认 ",(0,i.jsx)(s.code,{children:"1"}),"）：随消息播放声音的次数。设置为 ",(0,i.jsx)(s.code,{children:"0"})," 可持续播放，直到通知被关闭。不适用于从 URL 获取的声音。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"亲自试一试",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自试一试",children:"#"}),"亲自试一试"]}),`
`,(0,i.jsxs)(s.p,{children:["准备好测试了吗？打开 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，搜索此动作，填写各字段，然后选择 ",(0,i.jsx)(s.strong,{children:"执行动作"}),"。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。"]}),`
`,(0,i.jsxs)(s.h2,{id:"仍然卡住了",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,i.jsxs)(s.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,i.jsx)(s.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,i.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,i.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,i.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,i.jsx)(c.P,{type:"tip",title:"Tip",children:(0,i.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})}),`
`,(0,i.jsxs)(s.h2,{id:"相关动作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关动作",children:"#"}),"相关动作"]}),`
`,(0,i.jsx)(s.p,{children:"探索相关动作："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/actions/lametric.chart/index.html",children:"显示图表"}),"：在 LaMetric 设备上显示由一组数值数据点组成的图表。"]}),`
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(l,{...e})}):l(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Factions%2Flametric.message.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"用户界面中的选项",text:"用户界面中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"亲自试一试",text:"亲自试一试",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"显示消息",headingTitle:"显示消息",frontmatter:{title:"显示消息",action:"lametric.message",domain:"lametric",description:"在 LaMetric 设备上显示一条消息，可附带图标。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_actions:["lametric.chart"],search:!1},description:"在 LaMetric 设备上显示一条消息，可附带图标。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:d})}}]);