"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ys5"],{dsc(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l");function l(s){let e={a:"a",blockquote:"blockquote",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"youtube",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#youtube",children:"#"}),"YouTube"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"YouTube"})," 集成 允许您将 YouTube 频道连接到 Home Assistant。"]}),`
`,(0,n.jsx)(e.p,{children:"对于您添加的每个频道，它将创建以下传感器："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"观看次数"}),`
`,(0,n.jsx)(e.li,{children:"订阅者数量"}),`
`,(0,n.jsx)(e.li,{children:"视频数量"}),`
`,(0,n.jsx)(e.li,{children:"最新上传（视频和 Shorts）"}),`
`,(0,n.jsx)(e.li,{children:"最新上传的 Short"}),`
`,(0,n.jsx)(e.li,{children:"最新上传的视频（不包括 Shorts）"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"前提条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(e.p,{children:[`要能够配置该 集成，您需要拥有一个 YouTube 频道。
要了解如何创建频道，请参阅 `,(0,n.jsx)(e.a,{href:"https://support.google.com/youtube/answer/1646861",rel:"noopener noreferrer",target:"_blank",children:"YouTube 文档"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:[`您需要配置开发者凭据，以允许 Home Assistant 访问您的 Google 账户。
这些凭据与 `,(0,n.jsx)(e.a,{href:"/home-assistant/integrations/nest.html",children:"Nest"}),"、",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/google_mail.html",children:"Google Mail"})," 和 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/google_sheets.html",children:"Google Sheets"}),` 所使用的凭据相同。
它们与 `,(0,n.jsx)(e.a,{href:"/home-assistant/integrations/google.html",children:"Google Calendar"})," 所使用的凭据不同。"]}),`
`,(0,n.jsxs)(e.h3,{id:"场景-1您已有凭据",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#场景-1您已有凭据",children:"#"}),"场景 1：您已有凭据"]}),`
`,(0,n.jsx)(e.p,{children:"在这种情况下，您只需启用 API："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["转到 Google Cloud 控制台的 ",(0,n.jsx)(e.a,{href:"https://console.cloud.google.com/apis/library/youtube.googleapis.com",rel:"noopener noreferrer",target:"_blank",children:"YouTube Data API v3"})," 。"]}),`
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
`,(0,n.jsxs)(e.li,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://console.cloud.google.com/apis/library/youtube.googleapis.com",rel:"noopener noreferrer",target:"_blank",children:"YouTube Data API v3"})," ，然后选择",(0,n.jsx)(e.strong,{children:"启用"}),"。"]}),`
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
`,(0,n.jsx)(e.p,{children:"要将 YouTube service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=youtube",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=youtube",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"YouTube"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["集成设置接下来会指导你输入",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html",children:"应用凭据"}),"（OAuth 客户端 ID 和客户端密钥），并授权 Home Assistant 连接到 YouTube。"]}),`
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
`,(0,n.jsxs)(e.h2,{id:"移除集成",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(e.p,{children:"该集成遵循标准的集成移除流程，无需额外的步骤。"}),`
`,(0,n.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"设备"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集线器"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"服务"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["要确认，请选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(e.strong,{children:"移除"}),"或",(0,n.jsx)(e.strong,{children:"保留"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(l,{...s})}):l(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fyoutube.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"场景-1您已有凭据",text:"场景 1：您已有凭据",depth:3},{id:"场景-2您尚未设置凭据",text:"场景 2：您尚未设置凭据",depth:3},{id:"配置",text:"配置",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"YouTube",headingTitle:"YouTube",frontmatter:{title:"YouTube",ha_release:2023.6,ha_domain:"youtube",api:"YouTube Data API v3",api_link:"https://console.cloud.google.com/apis/library/youtube.googleapis.com",ha_integration_type:"service",ha_category:["News & social media"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@joostlek"],ha_platforms:["diagnostics","sensor"],description:"如何在 Home Assistant 中集成 YouTube 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何在 Home Assistant 中集成 YouTube 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:t})}}]);