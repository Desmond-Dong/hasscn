"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["rg8"],{X3s(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l");function t(s){let e={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"通过-assist-获取每日摘要",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通过-assist-获取每日摘要",children:"#"}),"通过 Assist 获取每日摘要"]}),`
`,(0,n.jsx)(e.p,{children:"在本教程中，我们将创建一个自动化，让 Assist 每天向您发送一份摘要。Assist 会告诉您今天的天气和日历日程。它还会将摘要发送到您的即时通讯软件。"}),`
`,(0,n.jsxs)(e.p,{className:"img",children:[`
`,(0,n.jsx)(e.img,{className:"no-shadow",src:"/home-assistant/images/assist/assist-daily-summary.png",alt:"每日摘要通知"}),`每日摘要通知 - 使用中性语气
`]}),`
`,(0,n.jsx)(e.p,{children:"我们将使用 OpenAI，这需要一个 OpenAI 账户。对于本教程中的操作，免费试用选项就足够了，无需留下您的信用卡信息。"}),`
`,(0,n.jsxs)(e.h2,{id:"前提条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsx)(e.p,{children:"本教程假设您已经完成了一些设置："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"https://www.nabucasa.com",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Link"})," 或手动配置的",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/voice_remote_local_assistant/index.html",children:"本地助手管道"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["本教程使用了",(0,n.jsx)(e.strong,{children:"本地日历"}),"、",(0,n.jsx)(e.strong,{children:"Meteorologisk institutt"})," 和 ",(0,n.jsx)(e.strong,{children:"Telegram"})," 集成。尚未使用其他通知或日历类别的集成进行测试。"]}),`
`,(0,n.jsxs)(e.h3,{id:"添加日历",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加日历",children:"#"}),"添加日历"]}),`
`,(0,n.jsx)(e.p,{children:"如果您已经在使用日历，请跳过此步骤。"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/index.html",children:"集成页面"}),"，选择日历 ",(0,n.jsx)(e.strong,{children:"Calendar"})," 筛选器。"]}),`
`,(0,n.jsx)(e.li,{children:"选择您喜欢的日历，并按照文档中的说明进行安装。"}),`
`,(0,n.jsxs)(e.li,{children:["如果您只想跟随本教程操作，请安装",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/local_calendar/index.html",children:"本地日历"}),`集成。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["当提示输入名称时，将其命名为 ",(0,n.jsx)(e.code,{children:"Local calendar"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"在左侧导航栏中，您现在应该能看到日历的新条目。打开它。"}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/assist/calendar_01.png",alt:"Calendar"})}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"为今天和接下来几天添加一些日程。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"添加天气集成",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加天气集成",children:"#"}),"添加天气集成"]}),`
`,(0,n.jsx)(e.p,{children:"如果您已经在使用天气集成，请跳过此步骤。"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/index.html",children:"集成页面"}),"，选择 ",(0,n.jsx)(e.strong,{children:"Weather"})," 筛选器。"]}),`
`,(0,n.jsx)(e.li,{children:"选择您喜欢的日历，并按照文档中的说明进行安装。"}),`
`,(0,n.jsxs)(e.li,{children:["如果不确定，请选择 ",(0,n.jsx)(e.strong,{children:"Meteorologisk institutt"}),` 并添加该集成。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"当提示时，输入您家的纬度和经度。"}),`
`,(0,n.jsx)(e.li,{children:"这些坐标使集成能够显示您所在位置的天气预报。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"将-home-assistant-连接到即时通讯服务",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将-home-assistant-连接到即时通讯服务",children:"#"}),"将 Home Assistant 连接到即时通讯服务"]}),`
`,(0,n.jsx)(e.p,{children:"如果您已经在使用通知集成，请跳过此步骤。"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/index.html",children:"集成页面"}),"，选择 ",(0,n.jsx)(e.strong,{children:"Notifications"})," 筛选器。"]}),`
`,(0,n.jsx)(e.li,{children:"选择您喜欢的即时通讯服务，并按照文档中的说明进行安装。"}),`
`,(0,n.jsxs)(e.li,{children:["如果不确定，请选择 ",(0,n.jsx)(e.strong,{children:"Telegram bot"})," 并添加该集成。"]}),`
`,(0,n.jsx)(e.li,{children:"如果还没有安装，请在手机上安装 Telegram。"}),`
`,(0,n.jsxs)(e.li,{children:["要开始在 Home Assistant 上使用 Telegram，请逐步设置 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/telegram_bot/index.html#prerequisites",children:"Telegram bot"}),"，并添加您想要接收摘要的聊天 ID。"]}),`
`,(0,n.jsxs)(e.li,{children:["您现在拥有了一个可用的 ",(0,n.jsx)(e.strong,{children:"Notification"})," 集成。Home Assistant 现在可以向您发送消息了。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"创建-openai-语音助手个性",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建-openai-语音助手个性",children:"#"}),"创建 OpenAI 语音助手个性"]}),`
`,(0,n.jsx)(e.p,{children:`OpenAI 个性为消息增添了特别的风格。
使用 OpenAI 需要一个 OpenAI 账户。对于本教程，免费试用选项就足够了，无需留下您的信用卡信息。`}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/assist_create_open_ai_personality/index.html",children:"创建一个 Mario 个性"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"从蓝图创建自动化",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从蓝图创建自动化",children:"#"}),"从蓝图创建自动化"]}),`
`,(0,n.jsxs)(e.p,{children:["我们使用一个蓝图（由 ",(0,n.jsx)(e.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," 提供），它会轮询日历日程并收集天气信息，然后让 ChatGPT 对其进行总结，并将结果发送到您的手机。"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"要导入蓝图，请选择下面的按钮："}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["选择 ",(0,n.jsx)(e.strong,{children:"Preview"}),"，然后选择 ",(0,n.jsx)(e.strong,{children:"Import blueprint"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["从列表中选择蓝图 ",(0,n.jsx)(e.strong,{children:"Conversation agent agenda notification"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[`为每个类别输入相应的值。
`,(0,n.jsx)(e.img,{src:"/home-assistant/images/assist/blueprint_daily_summary_notification_01.png",alt:"Add prompt for Mario personality"})]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"Notify entity"})," 下，选择您之前设置的聊天的通知实体（entity）。例如 ",(0,n.jsx)(e.code,{children:"notify.telegram_bot_chat"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果您的通知集成提供的是通知动作（action）而不是通知实体，请将 ",(0,n.jsx)(e.strong,{children:"Notify entity"})," 留空。在 ",(0,n.jsx)(e.strong,{children:"Notify service name"})," 下，输入该动作以代替默认值。例如 ",(0,n.jsx)(e.code,{children:"notify.mobile_app_pixel"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"保存"}),"您的更改。"]}),`
`,(0,n.jsxs)(e.li,{children:["在对话框中，为您的新自动化输入一个名称。例如，",(0,n.jsx)(e.code,{children:"Daily summary by Mario"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["要查看该自动化，请前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & Scenes in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["要测试该自动化，请选择自动化上的三个点，然后选择 ",(0,n.jsx)(e.strong,{children:"Run"}),"。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"您现在应该在即时通讯应用中收到来自 Assist 的通知。"}),`
`]}),`
`]}),`
`]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(t,{...s})}):t(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fvoice_control%2Fassist_daily_summary.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"添加日历",text:"添加日历",depth:3},{id:"添加天气集成",text:"添加天气集成",depth:3},{id:"将-home-assistant-连接到即时通讯服务",text:"将 Home Assistant 连接到即时通讯服务",depth:3},{id:"创建-openai-语音助手个性",text:"创建 OpenAI 语音助手个性",depth:3},{id:"从蓝图创建自动化",text:"从蓝图创建自动化",depth:3}],title:"通过 Assist 获取每日摘要",headingTitle:"通过 Assist 获取每日摘要",frontmatter:{title:"通过 Assist 获取每日摘要",related:[{docs:"/voice_control/voice_remote_local_assistant/"},{title:"本地助手管道"},{docs:"/integrations/local_calendar/"},{title:"本地日历"},{docs:"/integrations/telegram_bot/#notifiers"},{title:"Telegram 通知"},{docs:"/voice_control/assist_create_open_ai_personality/"},{title:"Telegram 通知"},{url:"https://www.nabucasa.com"},{title:"Home Assistant Link"}],description:"在本教程中，我们将创建一个自动化，让 Assist 每天向您发送一份摘要。Assist 会告诉您今天的天气和日历日程。它还会将摘要发送到您的即时通讯软件。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在本教程中，我们将创建一个自动化，让 Assist 每天向您发送一份摘要。Assist 会告诉您今天的天气和日历日程。它还会将摘要发送到您的即时通讯软件。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:l})}}]);