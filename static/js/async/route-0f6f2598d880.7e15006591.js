"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["uav"],{sY(s,e,r){r.N(e);var i=r.r("X1"),n=r.r("l");function l(s){let e={a:"a",blockquote:"blockquote",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li","lite-youtube":"lite-youtube",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components},r=e["lite-youtube"];return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"google-drive",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#google-drive",children:"#"}),"Google Drive"]}),`
`,(0,i.jsxs)(e.p,{children:["此集成可让您将 ",(0,i.jsx)(e.a,{href:"https://drive.google.com",rel:"noopener noreferrer",target:"_blank",children:"Google Drive"})," 与 ",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/backups/index.html",children:"Home Assistant Backups"})," 连接。"]}),`
`,(0,i.jsxs)(e.p,{children:["设置此集成后，您的 Google Drive 中会出现一个名为 ",(0,i.jsx)(e.code,{children:"Home Assistant"})," 的新文件夹，所有备份都将存储在其中。系统会为您的每个 Home Assistant 实例分别创建一个文件夹。您可以随时在 Google Drive 中将该文件夹重命名为任意名称。如果您删除了该文件夹，只要集成处于启用状态，它就会自动重新创建。"]}),`
`,(0,i.jsxs)(e.p,{children:["要打开备份文件夹，请前往 ",(0,i.jsx)(e.strong,{children:"设置"})," > ",(0,i.jsx)(e.strong,{children:"设备与服务"})," > ",(0,i.jsx)(e.strong,{children:"Google Drive"}),"，然后选择 ",(0,i.jsx)(e.strong,{children:"访问"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:[`有关设置步骤的视频演示，请观看此视频的 13:50 至 19:20 部分
`,(0,i.jsx)(r,{videoid:"pZlYu9bN72U",videostartat:"830",videotitle:"Automate Your Home Assistant Backups Like A Pro!",posterquality:"maxresdefault"})]}),`
`,(0,i.jsxs)(e.h2,{id:"前提条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.p,{children:[`您需要配置开发者凭据，以允许 Home Assistant 访问您的 Google 账户。
这些凭据与 `,(0,i.jsx)(e.a,{href:"/home-assistant/integrations/google_sheets.html",children:"Google Sheets"}),"、",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/nest.html",children:"Nest"}),"、",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/youtube.html",children:"YouTube"})," 和 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/google_mail.html",children:"Google Mail"}),` 所使用的凭据相同。
它们与之前为 `,(0,i.jsx)(e.a,{href:"/home-assistant/integrations/google.html",children:"Google Calendar"})," 推荐的",(0,i.jsx)(e.em,{children:"设备授权"}),"（Device Auth）凭据不同。"]}),`
`,(0,i.jsxs)(e.h3,{id:"场景-1您已有凭据",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#场景-1您已有凭据",children:"#"}),"场景 1：您已有凭据"]}),`
`,(0,i.jsx)(e.p,{children:"在这种情况下，您只需启用 API："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["转到 Google Cloud 控制台的 ",(0,i.jsx)(e.a,{href:"https://console.cloud.google.com/apis/library/drive.googleapis.com",rel:"noopener noreferrer",target:"_blank",children:"Google Drive API"})," 。"]}),`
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
`,(0,i.jsxs)(e.li,{children:["转到 ",(0,i.jsx)(e.a,{href:"https://console.cloud.google.com/apis/library/drive.googleapis.com",rel:"noopener noreferrer",target:"_blank",children:"Google Drive API"})," ，然后选择",(0,i.jsx)(e.strong,{children:"启用"}),"。"]}),`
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
`,(0,i.jsx)(e.p,{children:"要将 Google Drive service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=google_drive",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=google_drive",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"Google Drive"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["集成设置接下来会指导你输入",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html",children:"应用凭据"}),"（OAuth 客户端 ID 和客户端密钥），并授权 Home Assistant 连接到 Google Drive。"]}),`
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
`,(0,i.jsxs)(e.h2,{id:"传感器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsx)(e.p,{children:"该集成提供以下传感器，每 6 小时更新一次："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"总可用存储空间"}),"：存储空间上限（如适用）。如果用户拥有无限存储空间，则此值未知。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"已用存储空间"}),"：所有 Google 服务的总存储使用量。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Drive 中已用存储空间"}),"：Google Drive 中所有文件的使用量。此实体",(0,i.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Drive 回收站中已用存储空间"}),"：Google Drive 回收站中文件的使用量。此实体默认禁用。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"备份总大小"}),"：当前 Home Assistant 安装的所有备份大小之和。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"对于属于使用共享存储空间的组织的用户，有关可用存储空间和所有服务已用存储空间的信息是针对整个组织，而非个人用户。"}),`
`,(0,i.jsxs)(e.h2,{id:"示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,i.jsx)(e.p,{children:"通过以下自动化示例开始使用。"}),`
`,(0,i.jsxs)(e.h3,{id:"当-drive-存储空间接近上限时发送提醒",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#当-drive-存储空间接近上限时发送提醒",children:"#"}),"当 Drive 存储空间接近上限时发送提醒"]}),`
`,(0,i.jsx)(e.p,{children:"当 Drive 使用量接近存储上限并需要清理时，发送提醒。"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"YAML 配置示例"}),`
`,(0,i.jsxs)(e.p,{children:["使用以下代码创建一个自动化。请记得将 ",(0,i.jsx)(e.code,{children:"your_email_gmail_com"})," 替换为您传感器的实际 ID（可在 ",(0,i.jsx)(e.strong,{children:"设置"})," > ",(0,i.jsx)(e.strong,{children:"设备与服务"})," > ",(0,i.jsx)(e.strong,{children:"实体"})," 中找到），并将 ",(0,i.jsx)(e.code,{children:"notify.my_device"})," 替换为您实际的通知器。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Alert when Google Account is close to storage limit"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Send notification to phone when drive needs clean up."})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" template"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    value_template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      {% set used = states('sensor.your_email_gmail_com_used_storage') | float(0) %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      {% set total = states('sensor.your_email_gmail_com_total_available_storage') | float(0) %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      {{ used > (total * 0.9) }}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.send_message"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.my_device"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      title"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Google Account is almost full!"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        Google Account has used up {{ states('sensor.your_email_gmail_com_used_storage') }}GB of {{"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        states('sensor.your_email_gmail_com_total_available_storage') | float }}GB."})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"移除集成",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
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
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"如果您移除该集成，Google Drive 中的备份文件夹不会自动删除。您需要在 Google Drive 中手动删除它。"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"已知限制",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"该集成只能访问它在备份文件夹中创建的文件。它无法访问或修改您 Google Drive 中的任何其他文件。"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"故障排除",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(e.p,{children:["如果您的凭据出现错误，可以在",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html",children:"应用凭据"}),"用户界面中删除它们。"]})]})}function o(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(l,{...s})}):l(s)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fgoogle_drive.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"场景-1您已有凭据",text:"场景 1：您已有凭据",depth:3},{id:"场景-2您尚未设置凭据",text:"场景 2：您尚未设置凭据",depth:3},{id:"配置",text:"配置",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"示例",text:"示例",depth:2},{id:"当-drive-存储空间接近上限时发送提醒",text:"当 Drive 存储空间接近上限时发送提醒",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2}],title:"Google Drive",headingTitle:"Google Drive",frontmatter:{title:"Google Drive",ha_release:2025.2,ha_domain:"google_drive",api:"Google Drive API",api_link:"https://console.cloud.google.com/apis/library/drive.googleapis.com",related:[{docs:"/common-tasks/general/backups/"},{title:"在 Home Assistant 中创建备份"},{url:"https://drive.google.com"},{title:"Google Drive"},{url:"https://console.cloud.google.com/apis/library/drive.googleapis.com"},{title:"Google Cloud 控制台"}],ha_integration_type:"service",ha_category:["Cloud & developer tools","Documents & photos"],ha_iot_class:"Cloud Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@tronikos"],ha_platforms:["diagnostics","sensor"],description:"在 Home Assistant 中使用 Google Drive 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中使用 Google Drive 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:o})}}]);