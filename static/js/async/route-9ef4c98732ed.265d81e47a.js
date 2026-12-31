"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["myy"],{jIN(s,e,r){r.N(e);var i=r.r("X1"),n=r.r("l"),l=r.r("A");function o(s){let e={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"discord",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#discord",children:"#"}),"Discord"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Discord"})," 集成 集成让你可以通过机器人从 Home Assistant 向 ",(0,i.jsx)(e.a,{href:"https://discord.com/",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 频道和用户发送通知。你可以将频道或用户添加为通知目标，以便从 UI 发送消息。你可以使用 notify 动作从本地路径或远程 URL 附加文件（例如图片或视频），并使用 Discord embeds 实现富文本格式。"]}),`
`,(0,i.jsx)(l.P,{type:"note",title:"Note",children:(0,i.jsx)(e.p,{children:`
此集成仅用于发送消息。它无法读取传入的 Discord 消息，也无法将其用作自动化的触发器。`})}),`
`,(0,i.jsxs)(e.h2,{id:"前提条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.h3,{id:"创建-discord-应用",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建-discord-应用",children:"#"}),"创建 Discord 应用"]}),`
`,(0,i.jsx)(e.p,{children:"要从 Home Assistant 发送通知，首先需要创建一个带有机器人的 Discord 应用："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["打开 ",(0,i.jsx)(e.a,{href:"https://discord.com/developers/applications",rel:"noopener noreferrer",target:"_blank",children:"Discord Developer Portal"}),"，选择 ",(0,i.jsx)(e.strong,{children:"New Application"}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"为应用命名并创建它。"}),`
`,(0,i.jsxs)(e.li,{children:["在应用设置中，打开 ",(0,i.jsx)(e.strong,{children:"Bot"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Token"})," 下，选择 ",(0,i.jsx)(e.strong,{children:"Reset Token"})," 生成机器人令牌并妥善保存。将 Discord 集成添加到 Home Assistant 时需要此令牌。"]}),`
`]}),`
`,(0,i.jsx)(l.P,{type:"important",title:"Important",children:(0,i.jsxs)(e.p,{children:[`
请使用 `,(0,i.jsx)(e.strong,{children:"Bot"})," 页面中的 ",(0,i.jsx)(e.strong,{children:"bot token"}),"。不要使用 ",(0,i.jsx)(e.strong,{children:"Public Key"})," 或其他应用凭据。请像对待密码一样保管机器人令牌，不要与他人分享。"]})}),`
`,(0,i.jsxs)(e.p,{children:['你为应用指定的名称决定了 notify 动作的名称。例如，如果你输入 "Home Assistant Notifications"，该动作将被命名为 ',(0,i.jsx)(e.code,{children:"notify.home_assistant_notifications"}),"。"]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.img,{src:"/home-assistant/images/integrations/discord/bot.png",alt:"Discord Developer Portal 中 Bot 页面的截图，显示机器人用户名和令牌控件"})}),`
`,(0,i.jsxs)(e.h3,{id:"在-discord-服务器上安装机器人",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-discord-服务器上安装机器人",children:"#"}),"在 Discord 服务器上安装机器人"]}),`
`,(0,i.jsx)(e.p,{children:"要允许机器人向服务器发送消息："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["在 Discord Developer Portal 中，打开你的应用的 ",(0,i.jsx)(e.strong,{children:"Installation"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Installation Contexts"})," 下，确保 ",(0,i.jsx)(e.strong,{children:"Guild Install"})," 已启用。",(0,i.jsx)(e.strong,{children:"User Install"})," 不会被此 Home Assistant 集成使用，可以禁用。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Install Link"})," 下，选择 ",(0,i.jsx)(e.strong,{children:"Discord Provided Link"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Guild Install"})," 的 ",(0,i.jsx)(e.strong,{children:"Default Install Settings"})," 下，添加 ",(0,i.jsx)(e.code,{children:"bot"})," scope。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择机器人所需的权限。要发送通知，请授予 ",(0,i.jsx)(e.strong,{children:"Send Messages"}),"。如果你计划使用 embeds 或附件，还需授予 ",(0,i.jsx)(e.strong,{children:"Embed Links"})," 或 ",(0,i.jsx)(e.strong,{children:"Attach Files"}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"保存更改，复制安装链接，并在浏览器中打开它。"}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"Add to server"}),"，选择服务器，并授权该应用。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"你需要拥有管理服务器的权限才能安装该应用。"}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.img,{src:"/home-assistant/images/integrations/discord/installation.png",alt:"Discord Developer Portal 中 Installation 页面的截图，显示 Guild Install 的 scopes 和权限"})}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.img,{src:"/home-assistant/images/integrations/discord/authorize.png",alt:"将 Home Assistant Notifications 机器人添加到服务器的 Discord 授权对话框截图"})}),`
`,(0,i.jsxs)(e.p,{children:["更多信息，请参阅 Discord 的",(0,i.jsx)(e.a,{href:"https://docs.discord.com/developers/resources/application#install-links",rel:"noopener noreferrer",target:"_blank",children:"应用安装文档"}),"。"]}),`
`,(0,i.jsxs)(e.h3,{id:"获取频道-id",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取频道-id",children:"#"}),"获取频道 ID"]}),`
`,(0,i.jsx)(e.p,{children:"机器人添加到你的服务器后，获取你希望机器人向其发送消息的频道的频道 ID："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["打开 Discord，进入 ",(0,i.jsx)(e.strong,{children:"User Settings"})," > ",(0,i.jsx)(e.strong,{children:"Advanced"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["启用 ",(0,i.jsx)(e.strong,{children:"Developer Mode"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["右键点击频道名称，选择 ",(0,i.jsx)(e.strong,{children:"Copy Channel ID"}),"。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"添加通知目标或调用通知动作时，需要使用频道 ID，或用于私信的用户 ID。"}),`
`,(0,i.jsxs)(e.h2,{id:"将-discord-集成添加到-home-assistant",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将-discord-集成添加到-home-assistant",children:"#"}),"将 Discord 集成添加到 Home Assistant"]}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 Discord service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=discord",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["转到 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[`在右下角，选择
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=discord",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"Discord"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["添加 Discord 集成时，在要求输入 API 密钥时，请输入 Discord 应用 ",(0,i.jsx)(e.strong,{children:"Bot"})," 页面中的 ",(0,i.jsx)(e.strong,{children:"bot token"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"通知目标",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通知目标",children:"#"}),"通知目标"]}),`
`,(0,i.jsxs)(e.p,{children:["通知目标是机器人可以向其发送消息的 Discord 频道、用户或私信。你添加的每个目标都会成为一个 ",(0,i.jsx)(e.code,{children:"notify"})," 类型的 实体 实体（entity），因此你可以从 UI、自动化或脚本向它发送消息，而无需每次都提供频道或用户 ID。"]}),`
`,(0,i.jsxs)(e.h3,{id:"添加通知目标",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加通知目标",children:"#"}),"添加通知目标"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，选择 Discord 集成。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 Discord 机器人旁边，选择 ",(0,i.jsx)(e.strong,{children:"Add target"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Target ID"})," 中，输入你想要向其发送通知的频道、用户或私信的 ID。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"Submit"}),"。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"Home Assistant 会创建一个以频道或用户命名的 notify 实体。重复这些步骤以添加更多目标。"}),`
`,(0,i.jsxs)(e.h3,{id:"测试通知目标",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#测试通知目标",children:"#"}),"测试通知目标"]}),`
`,(0,i.jsx)(e.p,{children:"添加目标后，你可以先进行测试而无需创建自动化："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/developer_services/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/developer_services.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"Notify entity: Send a message"})," 动作。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Target"})," 中，选择你的 Discord 目标对应的 notify 实体。"]}),`
`,(0,i.jsx)(e.li,{children:"输入一条消息。"}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"Perform action"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"旧版-notify-动作",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#旧版-notify-动作",children:"#"}),"旧版 notify 动作"]}),`
`,(0,i.jsxs)(e.p,{children:["Discord 还提供一个与你的 Discord 应用名称匹配的 ",(0,i.jsx)(e.code,{children:"notify"})," 动作。当你需要使用 Discord embeds 或文件附件时，请使用此动作，因为 notify 实体不支持这些功能。"]}),`
`,(0,i.jsxs)(e.h3,{id:"测试-discord-通知",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#测试-discord-通知",children:"#"}),"测试 Discord 通知"]}),`
`,(0,i.jsx)(e.p,{children:"设置好集成后，你可以先测试旧版动作而无需创建自动化："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["在 Home Assistant 中，前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择与你的 Discord 应用名称匹配的 ",(0,i.jsx)(e.code,{children:"notify"})," 动作，例如 ",(0,i.jsx)(e.code,{children:"notify.home_assistant_notifications"}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"输入一条消息。"}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Target"})," 中，输入 Discord 频道 ID 或用户 ID。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"Perform action"}),"。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"如果该动作没有出现，请检查 Discord 集成是否已成功配置。"}),`
`,(0,i.jsxs)(e.h2,{id:"在自动化中使用-discord",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在自动化中使用-discord",children:"#"}),"在自动化中使用 Discord"]}),`
`,(0,i.jsx)(e.p,{children:"要从自动化编辑器向通知目标发送消息："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，创建或编辑一个自动化。"]}),`
`,(0,i.jsxs)(e.li,{children:["添加一个动作，并选择 ",(0,i.jsx)(e.strong,{children:"Notify entity: Send a message"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Target"})," 中，选择你的 Discord 目标对应的 notify 实体，并输入消息。"]}),`
`,(0,i.jsx)(e.li,{children:"保存自动化。"}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["要使用 Discord embeds 或文件附件，请改用旧版 ",(0,i.jsx)(e.code,{children:"notify"})," 动作。下面的示例展示了可用的 Discord 特有选项。"]}),`
`,(0,i.jsxs)(e.h2,{id:"设置-message-条目",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置-message-条目",children:"#"}),"设置 Message 条目"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"message"})," 字段将所有输入视为字面文本，包括引号。"]}),`
`,(0,i.jsxs)(e.p,{children:["例如：",(0,i.jsx)(e.code,{children:"message: Hello, world!"})," 将按原样显示，而 ",(0,i.jsx)(e.code,{children:'message: "Hello, world!"'})," 则会在消息中包含引号。"]}),`
`,(0,i.jsxs)(e.h2,{id:"根据需要设置频道-id",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#根据需要设置频道-id",children:"#"}),"根据需要设置频道 ID"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"target"})," 字段用于指定消息应发送到的频道 ID。接受的数据类型为单个频道使用 ",(0,i.jsx)(e.code,{children:"string"}),"，多个频道使用 ",(0,i.jsx)(e.code,{children:"string[]"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["例如：",(0,i.jsx)(e.code,{children:'"someChannelID"'})," 或 ",(0,i.jsx)(e.code,{children:'["someChannelID", "anotherChannelID"]'})]}),`
`,(0,i.jsxs)(e.h2,{id:"在同一服务器中提醒用户角色或链接到其他频道",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在同一服务器中提醒用户角色或链接到其他频道",children:"#"}),"在同一服务器中提醒用户、角色或链接到其他频道"]}),`
`,(0,i.jsx)(e.p,{children:"你可以使用标准的 Discord 方法在服务器内提醒用户、角色和频道。"}),`





















`,(0,i.jsxs)(e.table,{children:[(0,i.jsx)(e.thead,{children:(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.th,{children:"类型"}),(0,i.jsx)(e.th,{children:"格式"})]})}),(0,i.jsxs)(e.tbody,{children:[(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"User"})}),(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"<@userID>"})})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"Role"})}),(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"<@&roleID>"})})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"Channel"})}),(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"<#channelID>"})})]})]})]}),`
`,(0,i.jsxs)(e.h2,{id:"discord-动作数据",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#discord-动作数据",children:"#"}),"Discord 动作数据"]}),`
`,(0,i.jsxs)(e.p,{children:["以下属性可以放在动作的 ",(0,i.jsx)(e.code,{children:"data"})," 键内以实现扩展功能："]}),`






























`,(0,i.jsxs)(e.table,{children:[(0,i.jsx)(e.thead,{children:(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.th,{children:"属性"}),(0,i.jsx)(e.th,{children:"可选"}),(0,i.jsx)(e.th,{children:"描述"})]})}),(0,i.jsxs)(e.tbody,{children:[(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"images"})}),(0,i.jsx)(e.td,{children:"是"}),(0,i.jsx)(e.td,{children:"要附加到消息的文件。"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"urls"})}),(0,i.jsx)(e.td,{children:"是"}),(0,i.jsx)(e.td,{children:"要从远程 URL 下载并附加到消息的文件。"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"verify_ssl"})}),(0,i.jsx)(e.td,{children:"是"}),(0,i.jsxs)(e.td,{children:["一个布尔值，用于确定在调用 ",(0,i.jsx)(e.code,{children:"url"})," 属性中的远程 URL 时是否应验证 SSL 证书。默认为 ",(0,i.jsx)(e.code,{children:"True"}),"。"]})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"embed"})}),(0,i.jsx)(e.td,{children:"是"}),(0,i.jsxs)(e.td,{children:[(0,i.jsx)(e.a,{href:"https://discordpy.readthedocs.io/en/latest/api.html#embed",rel:"noopener noreferrer",target:"_blank",children:"Discord embeds"})," 数组。",(0,i.jsx)(e.em,{children:"注意"}),"：如果使用 ",(0,i.jsx)(e.code,{children:"embed"}),"，",(0,i.jsx)(e.code,{children:"message"})," 仍然是必需的。"]})]})]})]}),`
`,(0,i.jsxs)(e.p,{children:["要在消息中包含嵌入内容，请在 ",(0,i.jsx)(e.code,{children:"embed"})," 键下使用这些属性："]}),`























































`,(0,i.jsxs)(e.table,{children:[(0,i.jsx)(e.thead,{children:(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.th,{children:"属性"}),(0,i.jsx)(e.th,{children:"可选"}),(0,i.jsx)(e.th,{children:"描述"})]})}),(0,i.jsxs)(e.tbody,{children:[(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"title"})}),(0,i.jsx)(e.td,{children:"是"}),(0,i.jsx)(e.td,{children:"嵌入内容的标题。"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"description"})}),(0,i.jsx)(e.td,{children:"是"}),(0,i.jsx)(e.td,{children:"嵌入内容的描述。"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"color"})}),(0,i.jsx)(e.td,{children:"是"}),(0,i.jsxs)(e.td,{children:["嵌入内容的颜色代码。此值为 ",(0,i.jsx)(e.em,{children:"int"})," 类型。"]})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"url"})}),(0,i.jsx)(e.td,{children:"是"}),(0,i.jsx)(e.td,{children:"为标题设置一个嵌入链接。"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"author"})}),(0,i.jsx)(e.td,{children:"是"}),(0,i.jsx)(e.td,{children:"设置嵌入内容的作者。"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"footer"})}),(0,i.jsx)(e.td,{children:"是"}),(0,i.jsx)(e.td,{children:"设置嵌入内容的页脚。"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"thumbnail"})}),(0,i.jsx)(e.td,{children:"是"}),(0,i.jsx)(e.td,{children:"设置嵌入内容的缩略图。"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"image"})}),(0,i.jsx)(e.td,{children:"是"}),(0,i.jsx)(e.td,{children:"设置嵌入内容的图片。"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"fields"})}),(0,i.jsx)(e.td,{children:"是"}),(0,i.jsxs)(e.td,{children:["向嵌入对象添加字段。",(0,i.jsx)(e.code,{children:"name"})," 和 ",(0,i.jsx)(e.code,{children:"value"})," 为",(0,i.jsx)(e.em,{children:"必填"}),"，",(0,i.jsx)(e.code,{children:"inline"})," 默认为 ",(0,i.jsx)(e.em,{children:"true"}),"。"]})]})]})]}),`
`,(0,i.jsxs)(e.h3,{id:"动作示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作示例",children:"#"}),"动作示例"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.home_assistant_notifications"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    message"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "A message from Home Assistant"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"1234567890"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "0987654321"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      images"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"/tmp/garage_cam"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"/tmp/garage.jpg"'})]})]})})}),`
`,(0,i.jsxs)(e.h3,{id:"从远程-url-获取附件的动作示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从远程-url-获取附件的动作示例",children:"#"}),"从远程 URL 获取附件的动作示例"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.home_assistant_notifications"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    message"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "A message from Home Assistant"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"1234567890"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "0987654321"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      verify_ssl"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      urls"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"https://example.com/image.jpg"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"https://example.com/video.mp4"'})]})]})})}),`
`,(0,i.jsxs)(e.p,{children:["请注意，",(0,i.jsx)(e.code,{children:"verify_ssl"})," 默认为 ",(0,i.jsx)(e.code,{children:"True"}),"，并且任何远程主机都需要添加到你的 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/homeassistant/index.html#allowlist_external_urls",children:(0,i.jsx)(e.code,{children:"allowlist_external_urls"})})," 列表中。Discord 将附件大小限制为 8MB，超过此大小的任何内容都将被跳过并记录在错误日志中。"]}),`
`,(0,i.jsxs)(e.h3,{id:"嵌入动作示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#嵌入动作示例",children:"#"}),"嵌入动作示例"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.home_assistant_notifications"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    message"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' ""'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"1234567890"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "0987654321"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      embed"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        title"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'title'"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'description'"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        url"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'https://www.home-assistant.io'"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        color"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 199363"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        author"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'Author Home Assistant'"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          url"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'https://www.home-assistant.io'"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          icon_url"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'https://www.home-assistant.io/images/favicon-192x192-full.png'"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        footer"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          text"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'Footer Text'"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          icon_url"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'https://www.home-assistant.io'"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        thumbnail"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          url"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'https://www.home-assistant.io/images/favicon-192x192-full.png'"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        image"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          url"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'https://www.home-assistant.io/images/favicon-192x192-full.png'"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        fields"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'fieldname1'"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"            value"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'valuename1'"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"            inline"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'fieldname2'"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"            value"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'valuename2'"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'fieldname3'"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"            value"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'valuename3'"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'fieldname4'"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"            value"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'valuename4'"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"            inline"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]})]})})}),`
`,(0,i.jsxs)(e.h2,{id:"备注",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#备注",children:"#"}),"备注"]}),`
`,(0,i.jsxs)(e.p,{children:["你可以在频道内通过在消息中使用用户 ID 来提醒任何用户，例如：",(0,i.jsx)(e.code,{children:"<@userid>"}),"，将 ",(0,i.jsx)(e.code,{children:"userid"})," 替换为你复制的 ID。要获取用户 ID，请像上面获取频道 ID 那样，右键点击用户名以复制 ID。"]}),`
`,(0,i.jsxs)(e.p,{children:["有关创建和授权机器人的更多信息，请参阅 Discord 的",(0,i.jsx)(e.a,{href:"https://docs.discord.com/developers/quick-start/getting-started",rel:"noopener noreferrer",target:"_blank",children:"开发者文档"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["要有效使用通知，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/getting-started/automation/index.html",children:"自动化入门页面"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["图片在消息发送时会上传到 Discord。因此，需要提供图片的本地路径（即 ",(0,i.jsx)(e.code,{children:"/config/www/garage.jpg"}),"，而不是 ",(0,i.jsx)(e.code,{children:"/local/garage.jpg"}),"），并且在消息中发送图片后更新图片不会更新 Discord 中的消息。"]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(o,{...s})}):o(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fdiscord.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"创建-discord-应用",text:"创建 Discord 应用",depth:3},{id:"在-discord-服务器上安装机器人",text:"在 Discord 服务器上安装机器人",depth:3},{id:"获取频道-id",text:"获取频道 ID",depth:3},{id:"将-discord-集成添加到-home-assistant",text:"将 Discord 集成添加到 Home Assistant",depth:2},{id:"配置",text:"配置",depth:2},{id:"通知目标",text:"通知目标",depth:2},{id:"添加通知目标",text:"添加通知目标",depth:3},{id:"测试通知目标",text:"测试通知目标",depth:3},{id:"旧版-notify-动作",text:"旧版 notify 动作",depth:2},{id:"测试-discord-通知",text:"测试 Discord 通知",depth:3},{id:"在自动化中使用-discord",text:"在自动化中使用 Discord",depth:2},{id:"设置-message-条目",text:"设置 Message 条目",depth:2},{id:"根据需要设置频道-id",text:"根据需要设置频道 ID",depth:2},{id:"在同一服务器中提醒用户角色或链接到其他频道",text:"在同一服务器中提醒用户、角色或链接到其他频道",depth:2},{id:"discord-动作数据",text:"Discord 动作数据",depth:2},{id:"动作示例",text:"动作示例",depth:3},{id:"从远程-url-获取附件的动作示例",text:"从远程 URL 获取附件的动作示例",depth:3},{id:"嵌入动作示例",text:"嵌入动作示例",depth:3},{id:"备注",text:"备注",depth:2}],title:"Discord",headingTitle:"Discord",frontmatter:{title:"Discord",ha_release:.37,ha_domain:"discord",ha_integration_type:"service",ha_category:["Chat apps"],ha_iot_class:"Cloud Push",ha_config_flow:!0,ha_codeowners:["@tkdrob"],ha_platforms:["notify"],description:"关于如何向 Home Assistant 添加 Discord 通知的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何向 Home Assistant 添加 Discord 通知的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:d})}}]);