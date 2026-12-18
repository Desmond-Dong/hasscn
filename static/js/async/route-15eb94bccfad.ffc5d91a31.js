"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["rmu"],{DrD(s,e,r){r.N(e);var i=r.r("X1"),n=r.r("l");function l(s){let e={a:"a",blockquote:"blockquote",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",h5:"h5",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"google-tasks",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#google-tasks",children:"#"}),"Google Tasks"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Google Tasks"})," 集成 允许你将 ",(0,i.jsx)(e.a,{href:"https://support.google.com/tasks/answer/7675772",rel:"noopener noreferrer",target:"_blank",children:"Google Tasks"})," 连接到 Home Assistant。该集成会为每个任务列表添加一个",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/todo.html",children:"待办事项列表实体"}),"（to-do list entity），让你可以从",(0,i.jsx)(e.strong,{children:"待办事项列表"}),"仪表盘创建、更新或删除列表中的项目。"]}),`
`,(0,i.jsxs)(e.p,{children:["你可以在自动化中使用待办事项列表，例如当 Home Assistant 检测到设备电池电量低时添加一个新任务。结合 Home Assistant 语音助手使用时，你可以通过说类似 ",(0,i.jsx)(e.em,{children:"Add clean out garage to personal task list"})," 的话来管理你的 Google Tasks。"]}),`
`,(0,i.jsxs)(e.h2,{id:"前提条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.p,{children:["你需要配置开发者凭据，以允许 Home Assistant 访问你的 Google 账户。这些凭据与 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/nest.html",children:"Nest"}),"、",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/google_mail.html",children:"Google Mail"})," 以及大多数其他 Google 集成所使用的凭据相同。它们与之前为 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/google.html",children:"Google 日历"}),"推荐的 ",(0,i.jsx)(e.em,{children:"Device Auth"})," 凭据不同。"]}),`
`,(0,i.jsxs)(e.h3,{id:"场景-1您已有凭据",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#场景-1您已有凭据",children:"#"}),"场景 1：您已有凭据"]}),`
`,(0,i.jsx)(e.p,{children:"在这种情况下，您只需启用 API："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["转到 Google Cloud 控制台的 ",(0,i.jsx)(e.a,{href:"https://console.cloud.google.com/apis/library/tasks.googleapis.com",rel:"noopener noreferrer",target:"_blank",children:"Google Tasks API"})," 。"]}),`
`,(0,i.jsxs)(e.li,{children:["确认已选择正确的项目，然后选择",(0,i.jsx)(e.strong,{children:"启用"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["按照",(0,i.jsx)(e.a,{href:"#configuration",children:"配置"}),"部分中所述的步骤继续操作。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"场景-2您尚未设置凭据",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#场景-2您尚未设置凭据",children:"#"}),"场景 2：您尚未设置凭据"]}),`
`,(0,i.jsx)(e.p,{children:"在这种情况下，您需要先生成客户端密钥："}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"生成客户端 ID 和客户端密钥"}),`
`,(0,i.jsx)(e.p,{children:"本节介绍如何在 Google Cloud 控制台中生成客户端 ID 和客户端密钥。"}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["转到 ",(0,i.jsx)(e.a,{href:"https://console.cloud.google.com/",rel:"noopener noreferrer",target:"_blank",children:"Google Cloud 控制台"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择",(0,i.jsx)(e.strong,{children:"创建或选择项目"}),"，然后选择",(0,i.jsx)(e.strong,{children:"新建项目"}),"，输入项目名称，再选择",(0,i.jsx)(e.strong,{children:"创建"}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"项目打开后，请确保它已在顶部的控制台工具栏中被选中。如果没有，请选中它。"}),`
`,(0,i.jsxs)(e.li,{children:["转到 ",(0,i.jsx)(e.a,{href:"https://console.cloud.google.com/apis/library/tasks.googleapis.com",rel:"noopener noreferrer",target:"_blank",children:"Google Tasks API"})," ，然后选择",(0,i.jsx)(e.strong,{children:"启用"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["转到 Google Auth Platform 控制台中的",(0,i.jsx)(e.a,{href:"https://console.cloud.google.com/auth/branding",rel:"noopener noreferrer",target:"_blank",children:"品牌页面"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果尚未配置 Google Auth Platform，请选择",(0,i.jsx)(e.strong,{children:"开始使用"}),`：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"应用信息"}),"下，输入应用名称（例如 ",(0,i.jsx)(e.em,{children:"Home Assistant"}),"），并在",(0,i.jsx)(e.strong,{children:"用户支持电子邮件"}),"处选择您的电子邮件地址。然后选择",(0,i.jsx)(e.strong,{children:"下一步"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"受众群体"}),"下，选择",(0,i.jsx)(e.strong,{children:"外部"}),"，然后选择",(0,i.jsx)(e.strong,{children:"下一步"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"联系信息"}),"下，输入您的电子邮件地址，然后选择",(0,i.jsx)(e.strong,{children:"下一步"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["查阅 Google API Services User Data Policy。如果您同意，请勾选复选框，然后选择",(0,i.jsx)(e.strong,{children:"继续"}),"和",(0,i.jsx)(e.strong,{children:"创建"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["在左侧边栏中，选择",(0,i.jsx)(e.strong,{children:"品牌"}),`：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"应用网域"}),"下，为",(0,i.jsx)(e.strong,{children:"应用主页"}),"、",(0,i.jsx)(e.strong,{children:"应用隐私权政策链接"}),"和",(0,i.jsx)(e.strong,{children:"应用服务条款链接"}),"输入 ",(0,i.jsx)(e.code,{children:"https://home-assistant.io"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"已获授权的网域"}),"下，添加 ",(0,i.jsx)(e.code,{children:"home-assistant.io"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["在左侧边栏中，选择",(0,i.jsx)(e.strong,{children:"受众群体"}),`：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"发布状态"}),"下，选择",(0,i.jsx)(e.strong,{children:"发布应用"}),`。
`,(0,i.jsxs)(e.blockquote,{children:[`
`,(0,i.jsx)(e.p,{children:"否则，您的凭据将每 7 天过期一次。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["如果您将应用保持在",(0,i.jsx)(e.strong,{children:"测试"}),"状态，请在",(0,i.jsx)(e.strong,{children:"测试用户"}),"下选择",(0,i.jsx)(e.strong,{children:"添加用户"}),"，添加您的 Google 账号电子邮件地址，然后选择",(0,i.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["在左侧边栏中，选择",(0,i.jsx)(e.strong,{children:"客户端"}),`：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["选择",(0,i.jsx)(e.strong,{children:"创建客户端"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["对于",(0,i.jsx)(e.strong,{children:"应用类型"}),"，请选择",(0,i.jsx)(e.strong,{children:"Web 应用"}),"，并为客户端指定一个名称（例如 ",(0,i.jsx)(e.code,{children:"Home Assistant Client"}),"）。"]}),`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"已获授权的重定向 URI"}),"下，添加 ",(0,i.jsx)(e.code,{children:"https://my.home-assistant.io/redirect/oauth"}),",，然后选择",(0,i.jsx)(e.strong,{children:"创建"}),`。
`,(0,i.jsxs)(e.blockquote,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"注意"}),"：这不是占位符。这是必须使用的 URI。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["在随后弹出的对话框中，记下",(0,i.jsx)(e.strong,{children:"客户端 ID"})," 和",(0,i.jsx)(e.strong,{children:"客户端密钥"}),"。关闭对话框后，您将_无法_再次获取它们。"]}),`
`]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["记下这些字符串后，选择",(0,i.jsx)(e.strong,{children:"确定"}),"以关闭。"]}),`
`,(0,i.jsx)(e.li,{children:"恭喜！您现在成为了客户端密钥的守护者。请将它珍藏于您的宝箱之中。在大多数情况下，您的新凭据会在几分钟内生效。不过，Google 表示，在某些情况下，激活可能需要长达五个小时。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 Google Tasks service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=google_tasks",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=google_tasks",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"Google Tasks"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["集成设置接下来会指导你输入",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html",children:"应用凭据"}),"（OAuth 客户端 ID 和客户端密钥），并授权 Home Assistant 连接到 Google Tasks。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"OAuth 与设备授权步骤"}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"继续执行选择你想要授权的账户的步骤。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"注意"}),"：你可能会收到一条消息，告知该应用尚未通过验证，你需要确认该消息才能继续。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["现在，你可以看到你授权 Home Assistant 访问的内容的详细信息，底部有两个选项。选择",(0,i.jsx)(e.strong,{children:"继续"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["页面此时将显示",(0,i.jsx)(e.strong,{children:"是否将账户链接到 Home Assistant？"}),"，请记下",(0,i.jsx)(e.strong,{children:"你的实例 URL"}),"。如果不正确，请参阅 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/my.html",children:"My Home Assistant"}),"。如果一切看起来正常，请选择",(0,i.jsx)(e.strong,{children:"链接账户"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["你可以关闭该窗口，然后返回 Home Assistant，此时你应该会看到来自 Home Assistant 的",(0,i.jsx)(e.strong,{children:"成功！"}),"消息。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"支持的功能",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(e.h3,{id:"实体",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体",children:"#"}),"实体"]}),`
`,(0,i.jsx)(e.p,{children:"Google Tasks 集成提供以下实体。"}),`
`,(0,i.jsxs)(e.h4,{id:"待办事项列表",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#待办事项列表",children:"#"}),"待办事项列表"]}),`
`,(0,i.jsxs)(e.p,{children:["该集成会为每个任务列表创建一个",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/todo.html",children:"待办事项列表实体"}),"。例如，一个名为 ",(0,i.jsx)(e.em,{children:"My Tasks"})," 的 Google Tasks 列表将拥有一个名为 ",(0,i.jsx)(e.em,{children:"My Tasks"})," 的 Home Assistant 待办事项列表实体。"]}),`
`,(0,i.jsx)(e.p,{children:"Google Tasks 集成可以创建、更新或删除待办事项列表中的项目。待办事项列表实体支持创建、更新和删除待办事项列表中的项目。待办事项列表项目支持以下字段："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"项目"}),"：该字段对应 Google Task 的 ",(0,i.jsx)(e.em,{children:"Title"})," 字段。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"截止日期"}),"：Google Tasks 的日期。Google Tasks API 不支持 Google Tasks 中的时间字段。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：Google Tasks 的 ",(0,i.jsx)(e.em,{children:"Details"})," 字段。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"状态"}),"：Google Tasks 的 ",(0,i.jsx)(e.em,{children:"Completed"})," 复选框对应待办事项列表状态，未勾选时为 ",(0,i.jsx)(e.code,{children:"needs_action"}),"，勾选时为 ",(0,i.jsx)(e.code,{children:"completed"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"动作",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作",children:"#"}),"动作"]}),`
`,(0,i.jsxs)(e.p,{children:["Google Tasks 集成提供待办事项列表实体支持的所有动作，包括检索、创建、更新和删除待办事项列表项目的动作，以及上述字段。详情请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/todo.html#actions",children:"待办事项列表：动作"}),"文档。"]}),`
`,(0,i.jsxs)(e.h2,{id:"示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,i.jsxs)(e.h3,{id:"低电量电池维护",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#低电量电池维护",children:"#"}),"低电量电池维护"]}),`
`,(0,i.jsx)(e.p,{children:"你可以使用 Google Tasks 帮助你自动化电池维护。为此，你可以使用此蓝图，向电量低的设备发送通知。该通知包含一个按钮，可以将项目添加到你的 Google Tasks 待办事项列表中。"}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://community.home-assistant.io/t/653754",rel:"noopener noreferrer",target:"_blank",children:"低电量电池通知与动作"})}),`
`,(0,i.jsxs)(e.h2,{id:"数据更新",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(e.p,{children:"Google Tasks 集成初始时会获取一次任务列表，并为每个任务列表创建一个待办事项列表。每个待办事项列表的数据通过每 30 分钟轮询一次来刷新。"}),`
`,(0,i.jsx)(e.p,{children:"在 Home Assistant 中对待办事项列表的更新使用 Google Tasks API，更改会立即反映在 Google Tasks 中。这也会刷新待办事项列表的内容，再次轮询以获取任何新的更改。"}),`
`,(0,i.jsxs)(e.h2,{id:"已知限制",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsx)(e.p,{children:"存在一些已知的 Google Tasks API 限制会影响此集成："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"仅支持轮询。Google Tasks 中的更新不会立即反映在 Home Assistant 中。"}),`
`,(0,i.jsxs)(e.li,{children:["仅支持查看或设置任务截止日期。不支持任务截止",(0,i.jsx)(e.em,{children:"时间"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"故障排除",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(e.h3,{id:"无法设置集成",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法设置集成",children:"#"}),"无法设置集成"]}),`
`,(0,i.jsxs)(e.h4,{id:"症状the-oauth-client-was-not-found",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状the-oauth-client-was-not-found",children:"#"}),"症状：“The OAuth client was not found.”"]}),`
`,(0,i.jsxs)(e.p,{children:["在尝试配置集成时，Google OAuth 流程显示消息 ",(0,i.jsx)(e.em,{children:"The OAuth client was not found"})," 和 ",(0,i.jsx)(e.em,{children:"Error 401: invalid_client"}),"。"]}),`
`,(0,i.jsxs)(e.h5,{id:"描述",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,i.jsx)(e.p,{children:"这意味着 Home Assistant 中的应用程序凭据与 Google Cloud 控制台中的 OAuth 凭据不匹配。"}),`
`,(0,i.jsxs)(e.h5,{id:"解决方法",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsx)(e.p,{children:"要解决此问题："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["按照",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"应用程序凭据"}),"中的说明删除任何现有的凭据。"]}),`
`,(0,i.jsxs)(e.li,{children:["按照上面",(0,i.jsx)(e.a,{href:"#prerequisites",children:"前提条件"}),"中的步骤操作。"]}),`
`,(0,i.jsxs)(e.li,{children:["按照上面",(0,i.jsx)(e.a,{href:"#configuration",children:"配置"}),"中的步骤操作。"]}),`
`]}),`
`,(0,i.jsxs)(e.h4,{id:"症状unable-to-access-the-google-api-tasks-api-has-not-been-used-in-project-before-or-it-is-disabled",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状unable-to-access-the-google-api-tasks-api-has-not-been-used-in-project-before-or-it-is-disabled",children:"#"}),'症状："Unable to access the Google API: Tasks API has not been used in project before or it is disabled"']}),`
`,(0,i.jsxs)(e.p,{children:["Home Assistant 配置集成失败，错误为 ",(0,i.jsx)(e.em,{children:"Unable to access the Google API: Google Tasks API has not been used in project before or it is disabled"}),"。"]}),`
`,(0,i.jsxs)(e.h5,{id:"描述-1",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,i.jsx)(e.p,{children:"这意味着 Home Assistant 无法使用 Google Tasks API，因为它未在 Google Cloud 控制台中启用。"}),`
`,(0,i.jsxs)(e.h5,{id:"解决方法-1",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(e.p,{children:["按照上面",(0,i.jsx)(e.a,{href:"#prerequisites",children:"前提条件"}),"中的步骤启用 Google Tasks API。"]}),`
`,(0,i.jsxs)(e.h2,{id:"移除集成",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(e.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
`,(0,i.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"设备"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集线器"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"服务"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["要确认，请选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(e.strong,{children:"移除"}),"或",(0,i.jsx)(e.strong,{children:"保留"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["如果没有其他集成使用你在",(0,i.jsx)(e.a,{href:"#prerequisites",children:"前提条件"}),"中在 Google Cloud 控制台创建的凭据，你也可以在那里删除它们。"]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(l,{...s})}):l(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fgoogle_tasks.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"场景-1您已有凭据",text:"场景 1：您已有凭据",depth:3},{id:"场景-2您尚未设置凭据",text:"场景 2：您尚未设置凭据",depth:3},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"实体",text:"实体",depth:3},{id:"待办事项列表",text:"待办事项列表",depth:4},{id:"动作",text:"动作",depth:2},{id:"示例",text:"示例",depth:2},{id:"低电量电池维护",text:"低电量电池维护",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"无法设置集成",text:"无法设置集成",depth:3},{id:"症状the-oauth-client-was-not-found",text:"症状：“The OAuth client was not found.”",depth:4},{id:"症状unable-to-access-the-google-api-tasks-api-has-not-been-used-in-project-before-or-it-is-disabled",text:'症状："Unable to access the Google API: Tasks API has not been used in project before or it is disabled"',depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Google Tasks",headingTitle:"Google Tasks",frontmatter:{title:"Google Tasks",ha_release:2023.11,ha_domain:"google_tasks",related:[{docs:"/integrations/todo"},{title:"待办事项列表集成文档"},{docs:"/integrations/#to-do-list"},{title:"待办事项列表集成列表"},{docs:"/dashboards/todo-list/"},{title:"待办事项列表卡片"},{url:"https://support.google.com/tasks/answer/7675772"},{title:"Google Tasks"},{url:"https://console.cloud.google.com/apis/library/tasks.googleapis.com"},{title:"Google Cloud 控制台"}],api:"Google Tasks API",api_link:"https://console.cloud.google.com/apis/library/tasks.googleapis.com",ha_integration_type:"service",ha_category:["Calendars & to-dos"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@allenporter"],ha_platforms:["todo"],description:"在 Home Assistant 中使用 Google Tasks 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中使用 Google Tasks 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:t})}}]);