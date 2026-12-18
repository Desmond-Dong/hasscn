"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["0eb"],{V2(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function l(e){let s={a:"a",blockquote:"blockquote",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li","lite-youtube":"lite-youtube",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components},r=s["lite-youtube"];return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"google-sheets",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#google-sheets",children:"#"}),"Google Sheets"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Google Sheets"})," 集成 允许您将 ",(0,i.jsx)(s.a,{href:"https://drive.google.com",rel:"noopener noreferrer",target:"_blank",children:"Google Drive"})," 连接到 Home Assistant。该集成添加了一个动作，允许您向 Sheets 文档追加行。其理念是您可以在其中存储数据以供进一步处理。当您设置配置条目时，您的云端硬盘中将出现一个名为 Home Assistant 的新表格。您可以随后将其重命名为任意名称。"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"注意"}),`：
该集成目前只能访问设置过程中创建的那一个文档。`]}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.p,{children:[`您需要配置开发者凭据，以允许 Home Assistant 访问您的 Google 账户。
这些凭据与 `,(0,i.jsx)(s.a,{href:"/home-assistant/integrations/nest.html",children:"Nest"}),"、",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/youtube.html",children:"YouTube"})," 和 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/google_mail.html",children:"Google Mail"}),` 所使用的凭据相同。
它们与之前为 `,(0,i.jsx)(s.a,{href:"/home-assistant/integrations/google.html",children:"Google Calendar"})," 推荐的",(0,i.jsx)(s.em,{children:"设备授权"}),"（Device Auth）凭据不同。"]}),`
`,(0,i.jsxs)(s.h3,{id:"场景-1您已有凭据",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#场景-1您已有凭据",children:"#"}),"场景 1：您已有凭据"]}),`
`,(0,i.jsx)(s.p,{children:"在这种情况下，您只需启用 API："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["转到 Google Cloud 控制台的 ",(0,i.jsx)(s.a,{href:"https://console.cloud.google.com/apis/library/drive.googleapis.com",rel:"noopener noreferrer",target:"_blank",children:"Google Drive API"}),"  和 ",(0,i.jsx)(s.a,{href:"https://console.cloud.google.com/apis/library/sheets.googleapis.com",rel:"noopener noreferrer",target:"_blank",children:"Google Sheets API"})," 。"]}),`
`,(0,i.jsxs)(s.li,{children:["确认已选择正确的项目，然后选择",(0,i.jsx)(s.strong,{children:"启用"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["按照",(0,i.jsx)(s.a,{href:"#configuration",children:"配置"}),"部分中所述的步骤继续操作。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"场景-2您尚未设置凭据",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#场景-2您尚未设置凭据",children:"#"}),"场景 2：您尚未设置凭据"]}),`
`,(0,i.jsx)(s.p,{children:"在这种情况下，您需要先生成客户端密钥："}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"生成客户端 ID 和客户端密钥"}),`
`,(0,i.jsx)(s.p,{children:"本节介绍如何在 Google Cloud 控制台中生成客户端 ID 和客户端密钥。"}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["转到 ",(0,i.jsx)(s.a,{href:"https://console.cloud.google.com/",rel:"noopener noreferrer",target:"_blank",children:"Google Cloud 控制台"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择",(0,i.jsx)(s.strong,{children:"创建或选择项目"}),"，然后选择",(0,i.jsx)(s.strong,{children:"新建项目"}),"，输入项目名称，再选择",(0,i.jsx)(s.strong,{children:"创建"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"项目打开后，请确保它已在顶部的控制台工具栏中被选中。如果没有，请选中它。"}),`
`,(0,i.jsxs)(s.li,{children:["转到 ",(0,i.jsx)(s.a,{href:"https://console.cloud.google.com/apis/library/drive.googleapis.com",rel:"noopener noreferrer",target:"_blank",children:"Google Drive API"}),"  和 ",(0,i.jsx)(s.a,{href:"https://console.cloud.google.com/apis/library/sheets.googleapis.com",rel:"noopener noreferrer",target:"_blank",children:"Google Sheets API"})," ，然后选择",(0,i.jsx)(s.strong,{children:"启用"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["转到 Google Auth Platform 控制台中的",(0,i.jsx)(s.a,{href:"https://console.cloud.google.com/auth/branding",rel:"noopener noreferrer",target:"_blank",children:"品牌页面"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果尚未配置 Google Auth Platform，请选择",(0,i.jsx)(s.strong,{children:"开始使用"}),`：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["在",(0,i.jsx)(s.strong,{children:"应用信息"}),"下，输入应用名称（例如 ",(0,i.jsx)(s.em,{children:"Home Assistant"}),"），并在",(0,i.jsx)(s.strong,{children:"用户支持电子邮件"}),"处选择您的电子邮件地址。然后选择",(0,i.jsx)(s.strong,{children:"下一步"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在",(0,i.jsx)(s.strong,{children:"受众群体"}),"下，选择",(0,i.jsx)(s.strong,{children:"外部"}),"，然后选择",(0,i.jsx)(s.strong,{children:"下一步"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在",(0,i.jsx)(s.strong,{children:"联系信息"}),"下，输入您的电子邮件地址，然后选择",(0,i.jsx)(s.strong,{children:"下一步"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["查阅 Google API Services User Data Policy。如果您同意，请勾选复选框，然后选择",(0,i.jsx)(s.strong,{children:"继续"}),"和",(0,i.jsx)(s.strong,{children:"创建"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["在左侧边栏中，选择",(0,i.jsx)(s.strong,{children:"品牌"}),`：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["在",(0,i.jsx)(s.strong,{children:"应用网域"}),"下，为",(0,i.jsx)(s.strong,{children:"应用主页"}),"、",(0,i.jsx)(s.strong,{children:"应用隐私权政策链接"}),"和",(0,i.jsx)(s.strong,{children:"应用服务条款链接"}),"输入 ",(0,i.jsx)(s.code,{children:"https://home-assistant.io"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在",(0,i.jsx)(s.strong,{children:"已获授权的网域"}),"下，添加 ",(0,i.jsx)(s.code,{children:"home-assistant.io"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["在左侧边栏中，选择",(0,i.jsx)(s.strong,{children:"受众群体"}),`：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["在",(0,i.jsx)(s.strong,{children:"发布状态"}),"下，选择",(0,i.jsx)(s.strong,{children:"发布应用"}),`。
`,(0,i.jsxs)(s.blockquote,{children:[`
`,(0,i.jsx)(s.p,{children:"否则，您的凭据将每 7 天过期一次。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["如果您将应用保持在",(0,i.jsx)(s.strong,{children:"测试"}),"状态，请在",(0,i.jsx)(s.strong,{children:"测试用户"}),"下选择",(0,i.jsx)(s.strong,{children:"添加用户"}),"，添加您的 Google 账号电子邮件地址，然后选择",(0,i.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["在左侧边栏中，选择",(0,i.jsx)(s.strong,{children:"客户端"}),`：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["选择",(0,i.jsx)(s.strong,{children:"创建客户端"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["对于",(0,i.jsx)(s.strong,{children:"应用类型"}),"，请选择",(0,i.jsx)(s.strong,{children:"Web 应用"}),"，并为客户端指定一个名称（例如 ",(0,i.jsx)(s.code,{children:"Home Assistant Client"}),"）。"]}),`
`,(0,i.jsxs)(s.li,{children:["在",(0,i.jsx)(s.strong,{children:"已获授权的重定向 URI"}),"下，添加 ",(0,i.jsx)(s.code,{children:"https://my.home-assistant.io/redirect/oauth"}),",，然后选择",(0,i.jsx)(s.strong,{children:"创建"}),`。
`,(0,i.jsxs)(s.blockquote,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"注意"}),"：这不是占位符。这是必须使用的 URI。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["在随后弹出的对话框中，记下",(0,i.jsx)(s.strong,{children:"客户端 ID"})," 和",(0,i.jsx)(s.strong,{children:"客户端密钥"}),"。关闭对话框后，您将_无法_再次获取它们。"]}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["记下这些字符串后，选择",(0,i.jsx)(s.strong,{children:"确定"}),"以关闭。"]}),`
`,(0,i.jsx)(s.li,{children:"恭喜！您现在成为了客户端密钥的守护者。请将它珍藏于您的宝箱之中。在大多数情况下，您的新凭据会在几分钟内生效。不过，Google 表示，在某些情况下，激活可能需要长达五个小时。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Google Sheets service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=google_sheets",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["转到 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[`在右下角，选择
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=google_sheets",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Google Sheets"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["集成设置接下来会指导你输入",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html",children:"应用凭据"}),"（OAuth 客户端 ID 和客户端密钥），并授权 Home Assistant 连接到 Google Sheets。"]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"OAuth 与设备授权步骤"}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"继续执行选择你想要授权的账户的步骤。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"注意"}),"：你可能会收到一条消息，告知该应用尚未通过验证，你需要确认该消息才能继续。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["现在，你可以看到你授权 Home Assistant 访问的内容的详细信息，底部有两个选项。选择",(0,i.jsx)(s.strong,{children:"继续"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["页面此时将显示",(0,i.jsx)(s.strong,{children:"是否将账户链接到 Home Assistant？"}),"，请记下",(0,i.jsx)(s.strong,{children:"你的实例 URL"}),"。如果不正确，请参阅 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/my.html",children:"My Home Assistant"}),"。如果一切看起来正常，请选择",(0,i.jsx)(s.strong,{children:"链接账户"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["你可以关闭该窗口，然后返回 Home Assistant，此时你应该会看到来自 Home Assistant 的",(0,i.jsx)(s.strong,{children:"成功！"}),"消息。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"动作列表",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.p,{children:["如果您的凭据出现错误，可以在",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html",children:"应用凭据"}),"用户界面中删除它们。"]}),`
`,(0,i.jsxs)(s.h3,{id:"视频教程",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#视频教程",children:"#"}),"视频教程"]}),`
`,(0,i.jsx)(s.p,{children:"本视频教程讲解了如何设置 Google Sheets 集成，以及如何将 Home Assistant 中的数据添加到 Google Sheet。"}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(r,{videoid:"hgGMgoxLYwo",videotitle:"How to use Google Sheets in Home Assistant - TUTORIAL",posterquality:"maxresdefault"})})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(l,{...e})}):l(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fgoogle_sheets.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"场景-1您已有凭据",text:"场景 1：您已有凭据",depth:3},{id:"场景-2您尚未设置凭据",text:"场景 2：您尚未设置凭据",depth:3},{id:"配置",text:"配置",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"视频教程",text:"视频教程",depth:3}],title:"Google Sheets",headingTitle:"Google Sheets",frontmatter:{title:"Google Sheets",ha_release:2022.1,ha_domain:"google_sheets",api:"Google Drive API",api_link:"https://console.cloud.google.com/apis/library/drive.googleapis.com",api2:"Google Sheets API",api2_link:"https://console.cloud.google.com/apis/library/sheets.googleapis.com",ha_integration_type:"service",ha_category:["Documents & photos"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@tkdrob"],description:"在 Home Assistant 中使用 Google Sheets 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中使用 Google Sheets 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:o})}}]);