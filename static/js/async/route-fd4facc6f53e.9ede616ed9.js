"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["6vo"],{cz(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function o(s){let e={a:"a",blockquote:"blockquote",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li","lite-youtube":"lite-youtube",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components},r=e["lite-youtube"];return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"google-calendar",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#google-calendar",children:"#"}),"Google Calendar"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Google 日历"}),"（Google Calendar）集成 允许您将 ",(0,n.jsx)(e.a,{href:"https://calendar.google.com",rel:"noopener noreferrer",target:"_blank",children:"Google 日历"})," 连接到 Home Assistant。该集成会添加 日历 实体（entity），显示在",(0,n.jsx)(e.em,{children:"日历"}),"仪表盘上，并可用于基于任意事件的自动化，或仅限于特定匹配条件。"]}),`
`,(0,n.jsxs)(e.h2,{id:"前提条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(e.p,{children:["您需要配置开发者凭据，以允许 Home Assistant 访问您的 Google 账户。目前推荐的做法是为 Google 日历创建 ",(0,n.jsx)(e.em,{children:"Web Auth"}),` 凭据，因为
相同的凭据适用于所有 Google 集成。以前，此集成仅支持
`,(0,n.jsx)(e.em,{children:"Device Auth"}),"，这些凭据已不再推荐。您可以继续使用 ",(0,n.jsx)(e.em,{children:"Device Auth"}),`
凭据，但它们只能用于 Google 日历。`]}),`
`,(0,n.jsxs)(e.h3,{id:"场景-1您已有凭据",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#场景-1您已有凭据",children:"#"}),"场景 1：您已有凭据"]}),`
`,(0,n.jsx)(e.p,{children:"在这种情况下，您只需启用 API："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["转到 Google Cloud 控制台的 ",(0,n.jsx)(e.a,{href:"https://console.cloud.google.com/apis/library/calendar-json.googleapis.com",rel:"noopener noreferrer",target:"_blank",children:"Google Calendar API"})," 。"]}),`
`,(0,n.jsxs)(e.li,{children:["确认已选择正确的项目，然后选择",(0,n.jsx)(e.strong,{children:"启用"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["按照",(0,n.jsx)(e.a,{href:"#configuration",children:"配置"}),"部分中所述的步骤继续操作。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"场景-2您尚未设置凭据",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#场景-2您尚未设置凭据",children:"#"}),"场景 2：您尚未设置凭据"]}),`
`,(0,n.jsx)(e.p,{children:"在这种情况下，您需要先生成客户端密钥："}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"生成客户端 ID 和客户端密钥"}),`
`,(0,n.jsx)(e.p,{children:"本节介绍如何在 Google Cloud 控制台中生成客户端 ID 和客户端密钥。"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://console.cloud.google.com/",rel:"noopener noreferrer",target:"_blank",children:"Google Cloud 控制台"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"创建或选择项目"}),"，然后选择",(0,n.jsx)(e.strong,{children:"新建项目"}),"，输入项目名称，再选择",(0,n.jsx)(e.strong,{children:"创建"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"项目打开后，请确保它已在顶部的控制台工具栏中被选中。如果没有，请选中它。"}),`
`,(0,n.jsxs)(e.li,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://console.cloud.google.com/apis/library/calendar-json.googleapis.com",rel:"noopener noreferrer",target:"_blank",children:"Google Calendar API"})," ，然后选择",(0,n.jsx)(e.strong,{children:"启用"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["转到 Google Auth Platform 控制台中的",(0,n.jsx)(e.a,{href:"https://console.cloud.google.com/auth/branding",rel:"noopener noreferrer",target:"_blank",children:"品牌页面"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果尚未配置 Google Auth Platform，请选择",(0,n.jsx)(e.strong,{children:"开始使用"}),`：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"应用信息"}),"下，输入应用名称（例如 ",(0,n.jsx)(e.em,{children:"Home Assistant"}),"），并在",(0,n.jsx)(e.strong,{children:"用户支持电子邮件"}),"处选择您的电子邮件地址。然后选择",(0,n.jsx)(e.strong,{children:"下一步"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"受众群体"}),"下，选择",(0,n.jsx)(e.strong,{children:"外部"}),"，然后选择",(0,n.jsx)(e.strong,{children:"下一步"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"联系信息"}),"下，输入您的电子邮件地址，然后选择",(0,n.jsx)(e.strong,{children:"下一步"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["查阅 Google API Services User Data Policy。如果您同意，请勾选复选框，然后选择",(0,n.jsx)(e.strong,{children:"继续"}),"和",(0,n.jsx)(e.strong,{children:"创建"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["在左侧边栏中，选择",(0,n.jsx)(e.strong,{children:"品牌"}),`：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"应用网域"}),"下，为",(0,n.jsx)(e.strong,{children:"应用主页"}),"、",(0,n.jsx)(e.strong,{children:"应用隐私权政策链接"}),"和",(0,n.jsx)(e.strong,{children:"应用服务条款链接"}),"输入 ",(0,n.jsx)(e.code,{children:"https://home-assistant.io"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"已获授权的网域"}),"下，添加 ",(0,n.jsx)(e.code,{children:"home-assistant.io"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["在左侧边栏中，选择",(0,n.jsx)(e.strong,{children:"受众群体"}),`：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"发布状态"}),"下，选择",(0,n.jsx)(e.strong,{children:"发布应用"}),`。
`,(0,n.jsxs)(e.blockquote,{children:[`
`,(0,n.jsx)(e.p,{children:"否则，您的凭据将每 7 天过期一次。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["如果您将应用保持在",(0,n.jsx)(e.strong,{children:"测试"}),"状态，请在",(0,n.jsx)(e.strong,{children:"测试用户"}),"下选择",(0,n.jsx)(e.strong,{children:"添加用户"}),"，添加您的 Google 账号电子邮件地址，然后选择",(0,n.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["在左侧边栏中，选择",(0,n.jsx)(e.strong,{children:"客户端"}),`：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"创建客户端"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["对于",(0,n.jsx)(e.strong,{children:"应用类型"}),"，请选择",(0,n.jsx)(e.strong,{children:"Web 应用"}),"，并为客户端指定一个名称（例如 ",(0,n.jsx)(e.code,{children:"Home Assistant Client"}),"）。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"已获授权的重定向 URI"}),"下，添加 ",(0,n.jsx)(e.code,{children:"https://my.home-assistant.io/redirect/oauth"}),",，然后选择",(0,n.jsx)(e.strong,{children:"创建"}),`。
`,(0,n.jsxs)(e.blockquote,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"注意"}),"：这不是占位符。这是必须使用的 URI。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["在随后弹出的对话框中，记下",(0,n.jsx)(e.strong,{children:"客户端 ID"})," 和",(0,n.jsx)(e.strong,{children:"客户端密钥"}),"。关闭对话框后，您将_无法_再次获取它们。"]}),`
`]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["记下这些字符串后，选择",(0,n.jsx)(e.strong,{children:"确定"}),"以关闭。"]}),`
`,(0,n.jsx)(e.li,{children:"恭喜！您现在成为了客户端密钥的守护者。请将它珍藏于您的宝箱之中。在大多数情况下，您的新凭据会在几分钟内生效。不过，Google 表示，在某些情况下，激活可能需要长达五个小时。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 Google Calendar service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=google",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[`在右下角，选择
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=google",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"Google Calendar"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["集成设置接下来会指导你输入",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html",children:"应用凭据"}),"（OAuth 客户端 ID 和客户端密钥），并授权 Home Assistant 连接到 Google Calendar。"]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"OAuth 与设备授权步骤"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"继续执行选择你想要授权的账户的步骤。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"注意"}),"：你可能会收到一条消息，告知该应用尚未通过验证，你需要确认该消息才能继续。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["现在，你可以看到你授权 Home Assistant 访问的内容的详细信息，底部有两个选项。选择",(0,n.jsx)(e.strong,{children:"继续"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["页面此时将显示",(0,n.jsx)(e.strong,{children:"是否将账户链接到 Home Assistant？"}),"，请记下",(0,n.jsx)(e.strong,{children:"你的实例 URL"}),"。如果不正确，请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/my.html",children:"My Home Assistant"}),"。如果一切看起来正常，请选择",(0,n.jsx)(e.strong,{children:"链接账户"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["你可以关闭该窗口，然后返回 Home Assistant，此时你应该会看到来自 Home Assistant 的",(0,n.jsx)(e.strong,{children:"成功！"}),"消息。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,n.jsx)(e.p,{children:"要为 Google Calendar 定义选项，请按照以下步骤操作："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在 Home Assistant 中，前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"如果配置了多个 Google Calendar 实例，请选择要配置的实例。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"在卡片上，选择齿轮图标 [mdi:cog-outline]。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果卡片上没有齿轮图标，则该集成不支持此服务的选项。"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/screenshots/service-options.png",alt:'屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标'})}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["编辑选项，然后选择 ",(0,n.jsx)(e.strong,{children:"提交"})," 以保存更改。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Home Assistant access to Google Calendar"})}),"：",(0,n.jsx)(e.strong,{children:"读/写访问权限（可创建事件）"}),"是默认选项，允许 Home Assistant 在您可编辑的日历中创建和删除事件。",(0,n.jsx)(e.strong,{children:"只读访问权限"}),"仅读取您的日历。更改后，Home Assistant 会要求您重新登录 Google，以使其访问权限与新设置相匹配。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"故障排除",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(e.p,{children:["如果设置过程失败，并且您看到诸如",(0,n.jsx)(e.em,{children:"身份验证代码已过期，请重试"}),"之类的错误消息，您可以尝试重新执行该流程。您还可以查看日志以获取其他错误消息，这些消息可能表明配置有误，例如无效的客户端 ID 或密钥。"]}),`
`,(0,n.jsxs)(e.p,{children:["如果您的凭据出现错误，可以在",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html",children:"应用凭据"}),"用户界面中删除它们。"]}),`
`,(0,n.jsxs)(e.h3,{id:"视频教程",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#视频教程",children:"#"}),"视频教程"]}),`
`,(0,n.jsx)(e.p,{children:"本视频教程讲解了如何在 Home Assistant 中设置 Google 日历，以及如何基于日历事件触发自动化。"}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(r,{videoid:"r2WbpxKDOD4",videotitle:"How To Use Calendar Events in Home Assistant - Tutorial",posterquality:"maxresdefault"})}),`
`,(0,n.jsxs)(e.h2,{id:"日历实体",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#日历实体",children:"#"}),"日历实体"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.em,{children:"我的日历"}),"（My Calendars）中的每个 Google 日历（",(0,n.jsx)(e.a,{href:"https://support.google.com/calendar/answer/37095",rel:"noopener noreferrer",target:"_blank",children:"更多信息"}),"）在 Home Assistant 中都表示为一个",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/calendar.html",children:"日历"}),"实体。"]}),`
`,(0,n.jsxs)(e.p,{children:["例如，您名为 ",(0,n.jsx)(e.em,{children:"Personal"})," 的日历会被创建为实体 ",(0,n.jsx)(e.code,{children:"calendar.personal"}),"。您可以重命名实体，或禁用任何不需要的实体。"]}),`
`,(0,n.jsxs)(e.h2,{id:"日历事件自动化",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#日历事件自动化",children:"#"}),"日历事件自动化"]}),`
`,(0,n.jsxs)(e.p,{children:["单个日历",(0,n.jsx)(e.em,{children:"事件"}),"（Event）是以下自动化运行的基础，例如："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["在名为 ",(0,n.jsx)(e.em,{children:"Front Yard Light"})," 的事件",(0,n.jsx)(e.em,{children:"开始"}),"时打开灯"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.em,{children:"任意事件开始前 5 分钟"}),"发送通知"]}),`
`,(0,n.jsxs)(e.li,{children:["在名为 ",(0,n.jsx)(e.em,{children:"Exercise"})," 的事件",(0,n.jsx)(e.em,{children:"结束后 30 分钟"}),"停止媒体播放器。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/calendar.html#automation",children:"日历自动化"}),"了解概览，并阅读有关",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/trigger-data/index.html#calendar-triggers",children:"日历触发器变量"}),"的更多信息，以了解可在条件或动作中使用的信息，例如事件的 ",(0,n.jsx)(e.code,{children:"summary"}),"、",(0,n.jsx)(e.code,{children:"description"}),"、",(0,n.jsx)(e.code,{children:"location"})," 等。"]}),`
`,(0,n.jsxs)(e.h2,{id:"日历实体属性",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#日历实体属性",children:"#"}),"日历实体属性"]}),`
`,(0,n.jsx)(e.p,{children:"日历实体具有与下一个即将到来的单个事件相关的附加属性。"}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsx)(e.p,{children:`
使用实体状态和属性比使用日历自动化更容易出错且不够灵活。日历实体本身可能只能跟踪一个即将到来的活动事件，无法处理具有相同开始时间的多个事件或重叠的事件。`})}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"Attributes"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"all_day"}),": 如果是全天事件，则为 ",(0,n.jsx)(e.code,{children:"true"}),"/",(0,n.jsx)(e.code,{children:"false"}),"。如果未找到事件，则为 ",(0,n.jsx)(e.code,{children:"false"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"message"}),": 事件摘要。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"description"}),": 事件描述。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"location"}),": 事件地点。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"start_time"}),": 事件开始时间。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"end_time"}),": 事件结束时间。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"动作列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"更多配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多配置",children:"#"}),"更多配置"]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"More Configuration"}),`
`,(0,n.jsx)(l.P,{type:"warning",title:"Warning",children:(0,n.jsx)(e.p,{children:`
不建议新用户使用这些设置，因为它们与其他 Home Assistant 功能不兼容，但本文档可供现有用户使用。`})}),`
`,(0,n.jsxs)(e.p,{children:["该集成支持来自文件 ",(0,n.jsx)(e.code,{children:"google_calendars.yaml"})," 的额外配置，该文件适用于 ",(0,n.jsx)(e.code,{children:"2022.06"})," 版本之前的现有用户。此文件不再自动生成。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"cal_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Google 为此日历*生成*的唯一 ID。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "**DO NOT CHANGE THE DEFAULT VALUE**"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"entities"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 是的，您可以为同一个日历设置多个传感器！"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  keys"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    device_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        您的所有自动化/脚本将用于引用此设备的名称。"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    name"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 您将在前端看到的传感器名称。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    search"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 如果设置，将仅对匹配的事件触发。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    offset"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        事件标题中位于数字之前的一组字符，用于指定传感器"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        的预触发状态变化。"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        其格式应为 HH:MM 或 MM。"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      default"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "!!"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    ignore_availability"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "是否应遵守 `free`/`busy` 标志？"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" boolean"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      default"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]})]})})}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(o,{...s})}):o(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fgoogle.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"场景-1您已有凭据",text:"场景 1：您已有凭据",depth:3},{id:"场景-2您尚未设置凭据",text:"场景 2：您尚未设置凭据",depth:3},{id:"配置",text:"配置",depth:2},{id:"选项",text:"选项",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"视频教程",text:"视频教程",depth:3},{id:"日历实体",text:"日历实体",depth:2},{id:"日历事件自动化",text:"日历事件自动化",depth:2},{id:"日历实体属性",text:"日历实体属性",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"更多配置",text:"更多配置",depth:2}],title:"Google Calendar",headingTitle:"Google Calendar",frontmatter:{title:"Google Calendar",ha_release:.33,ha_domain:"google",api:"Google Calendar API",api_link:"https://console.cloud.google.com/apis/library/calendar-json.googleapis.com",ha_integration_type:"service",ha_category:["Calendars & to-dos"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@allenporter"],ha_platforms:["calendar","diagnostics"],description:"在 Home Assistant 中使用 Google 日历的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中使用 Google 日历的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:a})}}]);