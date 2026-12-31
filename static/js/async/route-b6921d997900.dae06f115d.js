"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["jo7"],{m3(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),d=r.r("A");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"移动邮件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移动邮件",children:"#"}),"移动邮件"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"IMAP: 移动邮件"}),"动作会将您 IMAP 服务器上的一封邮件移动到另一个文件夹，并可选择同时将其标记为已读。它旨在在 ",(0,i.jsx)(s.code,{children:"imap_content"})," 事件之后的自动化中运行，使用事件数据中的条目和邮件 ",(0,i.jsx)(s.code,{children:"uid"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"从用户界面使用此动作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,i.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,i.jsx)(s.p,{children:"要在自动化或脚本中使用此动作："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["打开现有的自动化或脚本，或选择 ",(0,i.jsx)(s.strong,{children:"Create"})," 开始新建一个。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果您正在设置新的自动化，请在 ",(0,i.jsx)(s.strong,{children:"When"})," 部分添加一个触发器。脚本不需要触发器。"]}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"Then do"})," 部分，选择 ",(0,i.jsx)(s.strong,{children:"Add action"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在搜索框中搜索并选择 ",(0,i.jsx)(s.strong,{children:"IMAP: 移动邮件"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"Config entry"}),"，提供邮件的 ",(0,i.jsx)(s.strong,{children:"UID"}),"，并设置 ",(0,i.jsx)(s.strong,{children:"Target folder"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"此动作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签，而是让您选择 IMAP 配置条目。"}),`
`,(0,i.jsxs)(s.h3,{id:"ui-中的选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ui-中的选项",children:"#"}),"UI 中的选项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Config entry"})}),"：包含该邮件的 IMAP 配置条目。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"UID"})}),"：要移动的邮件的 UID。您可以在该邮件的事件数据中找到它。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Target folder"})}),"：要将邮件移动到的文件夹名称，例如 ",(0,i.jsx)(s.code,{children:"INBOX/Trash"}),"，在较旧的系统上为 ",(0,i.jsx)(s.code,{children:"INBOX.Trash"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Seen"})}),"（可选）：在移动邮件时将其标记为已读。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"在-yaml-中使用此动作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,i.jsxs)(s.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,i.jsx)(s.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["在 YAML 中，此动作写作 ",(0,i.jsx)(s.code,{children:"imap.move"}),"。一个基本示例如下："]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: imap.move"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    entry: 91fadb3617c5a3ea692aeb62d92aa869"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    uid: \"{{ trigger.event.data['uid'] }}\""})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    target_folder: "INBOX.Trash"'})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["这会将来自触发事件的邮件移动到 ",(0,i.jsx)(s.code,{children:"INBOX.Trash"})," 文件夹。"]}),`
`,(0,i.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"entry"})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，必需）：包含该邮件的 IMAP 配置条目的 ID。在 UI 模式下，您可以从列表中选择该条目。在 YAML 模式下，您需要找到条目 ID。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"uid"})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，必需）：要移动的邮件的 UID。您可以在该邮件的事件数据中找到它。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"target_folder"})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，必需）：要将邮件移动到的文件夹名称，例如 ",(0,i.jsx)(s.code,{children:"INBOX/Trash"}),"，在较旧的系统上为 ",(0,i.jsx)(s.code,{children:"INBOX.Trash"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"seen"})}),"（",(0,i.jsx)(s.code,{children:"boolean"}),"，可选，默认 ",(0,i.jsx)(s.code,{children:"false"}),"）：在移动邮件时将其标记为已读。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"背景知识",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#背景知识",children:"#"}),"背景知识"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`请为您的邮件服务器使用正确的 IMAP 文件夹分隔符。常见的分隔符有：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Gmail：",(0,i.jsx)(s.code,{children:"/"})]}),`
`,(0,i.jsxs)(s.li,{children:["Dovecot：",(0,i.jsx)(s.code,{children:"."}),"（但通常是 ",(0,i.jsx)(s.code,{children:"/"}),"）"]}),`
`,(0,i.jsxs)(s.li,{children:["Courier IMAP：",(0,i.jsx)(s.code,{children:"."})]}),`
`,(0,i.jsxs)(s.li,{children:["Cyrus IMAP：",(0,i.jsx)(s.code,{children:"/"})]}),`
`,(0,i.jsxs)(s.li,{children:["Microsoft Exchange：",(0,i.jsx)(s.code,{children:"/"})]}),`
`,(0,i.jsxs)(s.li,{children:["Zimbra：",(0,i.jsx)(s.code,{children:"/"})]}),`
`,(0,i.jsxs)(s.li,{children:["Yahoo Mail：",(0,i.jsx)(s.code,{children:"/"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["当您有多个 IMAP 配置条目时，请按 ",(0,i.jsx)(s.code,{children:"entry"})," 过滤触发事件，以便处理正确的邮件。"]}),`
`,(0,i.jsx)(s.li,{children:"被移动的邮件不一定总能恢复。在使用此动作之前，请确保您的触发器和过滤设置正确。"}),`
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
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/actions/imap.seen/index.html",children:"将邮件标记为已读"}),"：将 IMAP 电子邮件标记为已读（seen）。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/actions/imap.delete/index.html",children:"删除邮件"}),"：删除一封 IMAP 电子邮件。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/actions/imap.fetch/index.html",children:"获取邮件"}),"：获取 IMAP 邮件消息的文本正文和部分元数据。"]}),`
`]}),`
`]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(l,{...e})}):l(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fimap.move.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"ui-中的选项",text:"UI 中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"背景知识",text:"背景知识",depth:2},{id:"亲自试一试",text:"亲自试一试",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"移动邮件",headingTitle:"移动邮件",frontmatter:{title:"移动邮件",action:"imap.move",domain:"imap",description:"将一封 IMAP 邮件移动到另一个文件夹。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_actions:["imap.seen","imap.delete","imap.fetch"],search:!1},description:"将一封 IMAP 邮件移动到另一个文件夹。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:h})}}]);