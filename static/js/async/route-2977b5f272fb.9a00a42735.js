"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["qy"],{rE(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),d=r.r("A");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"发送消息草稿",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#发送消息草稿",children:"#"}),"发送消息草稿"]}),`
`,(0,n.jsx)(s.p,{children:"使用此动作可在聊天中显示一条几秒后就会消失的临时消息。你可以用它来在完整消息仍在生成时显示部分消息，或用于表示某个过程正在进行中。使用相同的草稿 ID 发送另一条草稿时，变化会以动画形式呈现。"}),`
`,(0,n.jsxs)(s.h2,{id:"从用户界面使用此动作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,n.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,n.jsx)(s.p,{children:"要从自动化或脚本中发送消息草稿："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["打开现有的自动化或脚本，或选择 ",(0,n.jsx)(s.strong,{children:"创建自动化"})," > ",(0,n.jsx)(s.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果你正在设置新的自动化，请在 ",(0,n.jsx)(s.strong,{children:"当"})," 部分添加一个触发器。脚本不需要触发器。它们会在被其他对象调用时运行。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"则执行"})," 部分，选择 ",(0,n.jsx)(s.strong,{children:"添加动作"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在搜索框中搜索并选择 ",(0,n.jsx)(s.strong,{children:"Telegram bot: 发送消息草稿"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["输入 ",(0,n.jsx)(s.strong,{children:"消息"})," 和 ",(0,n.jsx)(s.strong,{children:"草稿 ID"}),"，并可选填写其他选项。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择要发送到的位置，然后选择 ",(0,n.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"此动作不使用标准目标。取而代之的是，你可以通过以下方式之一选择发送位置："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["选择一个或多个 ",(0,n.jsx)(s.strong,{children:"通知目标"})," 实体。每个实体都已指向特定的 Telegram 机器人和聊天。"]}),`
`,(0,n.jsxs)(s.li,{children:["提供一个 ",(0,n.jsx)(s.strong,{children:"配置条目 ID"})," 以及一个或多个 ",(0,n.jsx)(s.strong,{children:"聊天 ID"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"如果你只有一个机器人且两者都不提供，则默认使用该机器人的第一个聊天。"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"界面中的选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#界面中的选项",children:"#"}),"界面中的选项"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Notify target"})}),"：要向其发送草稿的一个或多个 Telegram 通知实体。每个实体都指向特定的机器人和聊天。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Draft ID"})}),"（必需）：草稿的唯一标识符。共享同一标识符的草稿在变化时会以动画形式呈现。必须是正整数。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Message"})}),"（必需）：要作为临时草稿显示的消息中当前可用的部分。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Parse mode"})}),"：如何解析消息文本中的格式。取值为 html、markdown、markdownv2 或 plain_text 之一。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Message thread ID"})}),"：将草稿发送到论坛超级群组中的特定主题或话题串。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Config entry ID"})}),"：要使用的 Telegram 机器人。如果你有多个机器人，则此项为必填。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Chat ID"})}),"：要发送到的一个或多个预先授权的聊天 ID。默认为该机器人第一个允许的聊天。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"在-yaml-中使用此动作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,n.jsxs)(s.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["在 YAML 中，请将此动作称为 ",(0,n.jsx)(s.code,{children:"telegram_bot.send_message_draft"}),"："]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: telegram_bot.send_message_draft"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    draft_id: 1"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    message: The garage door has been o"})})]})})}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"entity_id"})}),"（",(0,n.jsx)(s.code,{children:"[string, list]"}),"，可选）：要向其发送草稿的一个或多个 Telegram 通知实体。每个实体都指向特定的机器人和聊天。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"draft_id"})}),"（",(0,n.jsx)(s.code,{children:"integer"}),"，必需）：草稿的唯一标识符。共享同一标识符的草稿在变化时会以动画形式呈现。必须是正整数。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"message"})}),"（",(0,n.jsx)(s.code,{children:"string"}),"，必需）：要作为临时草稿显示的消息中当前可用的部分。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"parse_mode"})}),"（",(0,n.jsx)(s.code,{children:"string"}),"，可选）：如何解析消息文本中的格式。取值为 html、markdown、markdownv2 或 plain_text 之一。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"message_thread_id"})}),"（",(0,n.jsx)(s.code,{children:"integer"}),"，可选）：将草稿发送到论坛超级群组中的特定主题或话题串。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"config_entry_id"})}),"（",(0,n.jsx)(s.code,{children:"string"}),"，可选）：要使用的 Telegram 机器人。如果你有多个机器人，则此项为必填。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"chat_id"})}),"（",(0,n.jsx)(s.code,{children:"[integer, list]"}),"，可选）：要发送到的一个或多个预先授权的聊天 ID。默认为该机器人第一个允许的聊天。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"亲自试一试",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自试一试",children:"#"}),"亲自试一试"]}),`
`,(0,n.jsxs)(s.p,{children:["准备好测试了吗？打开 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，搜索此动作，填写各字段，然后选择 ",(0,n.jsx)(s.strong,{children:"执行动作"}),"。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。"]}),`
`,(0,n.jsxs)(s.h2,{id:"仍然卡住了",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,n.jsxs)(s.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,n.jsx)(s.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,n.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,n.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,n.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,n.jsx)(d.P,{type:"tip",title:"Tip",children:(0,n.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(t,{...e})}):t(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Factions%2Ftelegram_bot.send_message_draft.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"界面中的选项",text:"界面中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"亲自试一试",text:"亲自试一试",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2}],title:"发送消息草稿",headingTitle:"发送消息草稿",frontmatter:{title:"发送消息草稿",action:"telegram_bot.send_message_draft",domain:"telegram_bot",description:"在 Telegram 聊天中显示一条临时草稿消息。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Telegram 聊天中显示一条临时草稿消息。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:l})}}]);