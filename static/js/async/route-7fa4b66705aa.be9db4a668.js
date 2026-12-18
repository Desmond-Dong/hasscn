"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["e4r"],{uqI(s,e,r){r.N(e);var o=r.r("X1"),n=r.r("l");function i(s){let e={a:"a",blockquote:"blockquote",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)(e.h1,{id:"google-photos",children:[(0,o.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#google-photos",children:"#"}),"Google Photos"]}),`
`,(0,o.jsxs)(e.p,{children:[(0,o.jsx)(e.strong,{children:"Google Photos"})," 集成允许您使用 Home Assistant 将照片上传到 ",(0,o.jsx)(e.a,{href:"https://photos.google.com/",rel:"noopener noreferrer",target:"_blank",children:"Google Photos"}),"。该集成添加了一个用于上传照片的动作（action），以及一个",(0,o.jsx)(e.a,{href:"/home-assistant/integrations/media_source.html",children:"媒体来源"}),"，用于查看或投屏 Home Assistant 上传的内容。此集成不会让 Home Assistant 访问您的整个 Google Photos 媒体库。"]}),`
`,(0,o.jsxs)(e.h2,{id:"前提条件",children:[(0,o.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,o.jsxs)(e.p,{children:[`您需要配置开发者凭据，以允许 Home Assistant 访问您的 Google 账户。
这些凭据与 `,(0,o.jsx)(e.a,{href:"/home-assistant/integrations/nest.html",children:"Nest"}),"、",(0,o.jsx)(e.a,{href:"/home-assistant/integrations/google_tasks.html",children:"Google Tasks"})," 和 ",(0,o.jsx)(e.a,{href:"/home-assistant/integrations/google_mail.html",children:"Google Mail"}),` 所使用的凭据相同。
它们与之前为 `,(0,o.jsx)(e.a,{href:"/home-assistant/integrations/google.html",children:"Google 日历"})," 推荐的",(0,o.jsx)(e.em,{children:"设备授权（Device Auth）"}),"凭据不同。"]}),`
`,(0,o.jsxs)(e.h3,{id:"场景-1您已有凭据",children:[(0,o.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#场景-1您已有凭据",children:"#"}),"场景 1：您已有凭据"]}),`
`,(0,o.jsx)(e.p,{children:"在这种情况下，您只需启用 API："}),`
`,(0,o.jsxs)(e.ol,{children:[`
`,(0,o.jsxs)(e.li,{children:["转到 Google Cloud 控制台的 ",(0,o.jsx)(e.a,{href:"https://console.cloud.google.com/apis/library/photoslibrary.googleapis.com",rel:"noopener noreferrer",target:"_blank",children:"Google Photos Library API"})," 。"]}),`
`,(0,o.jsxs)(e.li,{children:["确认已选择正确的项目，然后选择",(0,o.jsx)(e.strong,{children:"启用"}),"。"]}),`
`,(0,o.jsxs)(e.li,{children:["按照",(0,o.jsx)(e.a,{href:"#configuration",children:"配置"}),"部分中所述的步骤继续操作。"]}),`
`]}),`
`,(0,o.jsxs)(e.h3,{id:"场景-2您尚未设置凭据",children:[(0,o.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#场景-2您尚未设置凭据",children:"#"}),"场景 2：您尚未设置凭据"]}),`
`,(0,o.jsx)(e.p,{children:"在这种情况下，您需要先生成客户端密钥："}),`
`,(0,o.jsxs)(e.details,{children:[`
`,(0,o.jsx)(e.summary,{children:"生成客户端 ID 和客户端密钥"}),`
`,(0,o.jsx)(e.p,{children:"本节介绍如何在 Google Cloud 控制台中生成客户端 ID 和客户端密钥。"}),`
`,(0,o.jsxs)(e.ol,{children:[`
`,(0,o.jsxs)(e.li,{children:["转到 ",(0,o.jsx)(e.a,{href:"https://console.cloud.google.com/",rel:"noopener noreferrer",target:"_blank",children:"Google Cloud 控制台"}),"。"]}),`
`,(0,o.jsxs)(e.li,{children:["选择",(0,o.jsx)(e.strong,{children:"创建或选择项目"}),"，然后选择",(0,o.jsx)(e.strong,{children:"新建项目"}),"，输入项目名称，再选择",(0,o.jsx)(e.strong,{children:"创建"}),"。"]}),`
`,(0,o.jsx)(e.li,{children:"项目打开后，请确保它已在顶部的控制台工具栏中被选中。如果没有，请选中它。"}),`
`,(0,o.jsxs)(e.li,{children:["转到 ",(0,o.jsx)(e.a,{href:"https://console.cloud.google.com/apis/library/photoslibrary.googleapis.com",rel:"noopener noreferrer",target:"_blank",children:"Google Photos Library API"})," ，然后选择",(0,o.jsx)(e.strong,{children:"启用"}),"。"]}),`
`,(0,o.jsxs)(e.li,{children:["转到 Google Auth Platform 控制台中的",(0,o.jsx)(e.a,{href:"https://console.cloud.google.com/auth/branding",rel:"noopener noreferrer",target:"_blank",children:"品牌页面"}),"。"]}),`
`,(0,o.jsxs)(e.li,{children:["如果尚未配置 Google Auth Platform，请选择",(0,o.jsx)(e.strong,{children:"开始使用"}),`：
`,(0,o.jsxs)(e.ul,{children:[`
`,(0,o.jsxs)(e.li,{children:["在",(0,o.jsx)(e.strong,{children:"应用信息"}),"下，输入应用名称（例如 ",(0,o.jsx)(e.em,{children:"Home Assistant"}),"），并在",(0,o.jsx)(e.strong,{children:"用户支持电子邮件"}),"处选择您的电子邮件地址。然后选择",(0,o.jsx)(e.strong,{children:"下一步"}),"。"]}),`
`,(0,o.jsxs)(e.li,{children:["在",(0,o.jsx)(e.strong,{children:"受众群体"}),"下，选择",(0,o.jsx)(e.strong,{children:"外部"}),"，然后选择",(0,o.jsx)(e.strong,{children:"下一步"}),"。"]}),`
`,(0,o.jsxs)(e.li,{children:["在",(0,o.jsx)(e.strong,{children:"联系信息"}),"下，输入您的电子邮件地址，然后选择",(0,o.jsx)(e.strong,{children:"下一步"}),"。"]}),`
`,(0,o.jsxs)(e.li,{children:["查阅 Google API Services User Data Policy。如果您同意，请勾选复选框，然后选择",(0,o.jsx)(e.strong,{children:"继续"}),"和",(0,o.jsx)(e.strong,{children:"创建"}),"。"]}),`
`]}),`
`]}),`
`,(0,o.jsxs)(e.li,{children:["在左侧边栏中，选择",(0,o.jsx)(e.strong,{children:"品牌"}),`：
`,(0,o.jsxs)(e.ul,{children:[`
`,(0,o.jsxs)(e.li,{children:["在",(0,o.jsx)(e.strong,{children:"应用网域"}),"下，为",(0,o.jsx)(e.strong,{children:"应用主页"}),"、",(0,o.jsx)(e.strong,{children:"应用隐私权政策链接"}),"和",(0,o.jsx)(e.strong,{children:"应用服务条款链接"}),"输入 ",(0,o.jsx)(e.code,{children:"https://home-assistant.io"}),"。"]}),`
`,(0,o.jsxs)(e.li,{children:["在",(0,o.jsx)(e.strong,{children:"已获授权的网域"}),"下，添加 ",(0,o.jsx)(e.code,{children:"home-assistant.io"}),"。"]}),`
`]}),`
`]}),`
`,(0,o.jsxs)(e.li,{children:["在左侧边栏中，选择",(0,o.jsx)(e.strong,{children:"受众群体"}),`：
`,(0,o.jsxs)(e.ul,{children:[`
`,(0,o.jsxs)(e.li,{children:["在",(0,o.jsx)(e.strong,{children:"发布状态"}),"下，选择",(0,o.jsx)(e.strong,{children:"发布应用"}),`。
`,(0,o.jsxs)(e.blockquote,{children:[`
`,(0,o.jsx)(e.p,{children:"否则，您的凭据将每 7 天过期一次。"}),`
`]}),`
`]}),`
`,(0,o.jsxs)(e.li,{children:["如果您将应用保持在",(0,o.jsx)(e.strong,{children:"测试"}),"状态，请在",(0,o.jsx)(e.strong,{children:"测试用户"}),"下选择",(0,o.jsx)(e.strong,{children:"添加用户"}),"，添加您的 Google 账号电子邮件地址，然后选择",(0,o.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`]}),`
`,(0,o.jsxs)(e.li,{children:["在左侧边栏中，选择",(0,o.jsx)(e.strong,{children:"客户端"}),`：
`,(0,o.jsxs)(e.ul,{children:[`
`,(0,o.jsxs)(e.li,{children:["选择",(0,o.jsx)(e.strong,{children:"创建客户端"}),"。"]}),`
`,(0,o.jsxs)(e.li,{children:["对于",(0,o.jsx)(e.strong,{children:"应用类型"}),"，请选择",(0,o.jsx)(e.strong,{children:"Web 应用"}),"，并为客户端指定一个名称（例如 ",(0,o.jsx)(e.code,{children:"Home Assistant Client"}),"）。"]}),`
`,(0,o.jsxs)(e.li,{children:["在",(0,o.jsx)(e.strong,{children:"已获授权的重定向 URI"}),"下，添加 ",(0,o.jsx)(e.code,{children:"https://my.home-assistant.io/redirect/oauth"}),",，然后选择",(0,o.jsx)(e.strong,{children:"创建"}),`。
`,(0,o.jsxs)(e.blockquote,{children:[`
`,(0,o.jsxs)(e.p,{children:[(0,o.jsx)(e.strong,{children:"注意"}),"：这不是占位符。这是必须使用的 URI。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,o.jsxs)(e.li,{children:["在随后弹出的对话框中，记下",(0,o.jsx)(e.strong,{children:"客户端 ID"})," 和",(0,o.jsx)(e.strong,{children:"客户端密钥"}),"。关闭对话框后，您将_无法_再次获取它们。"]}),`
`]}),`
`,(0,o.jsxs)(e.ul,{children:[`
`,(0,o.jsxs)(e.li,{children:["记下这些字符串后，选择",(0,o.jsx)(e.strong,{children:"确定"}),"以关闭。"]}),`
`,(0,o.jsx)(e.li,{children:"恭喜！您现在成为了客户端密钥的守护者。请将它珍藏于您的宝箱之中。在大多数情况下，您的新凭据会在几分钟内生效。不过，Google 表示，在某些情况下，激活可能需要长达五个小时。"}),`
`]}),`
`]}),`
`,(0,o.jsxs)(e.h2,{id:"配置",children:[(0,o.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,o.jsx)(e.p,{children:"要将 Google Photos service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,o.jsx)(e.p,{children:(0,o.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=google_photos",rel:"noopener noreferrer",target:"_blank",children:(0,o.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,o.jsxs)(e.details,{children:[`
`,(0,o.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,o.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,o.jsxs)(e.ul,{children:[`
`,(0,o.jsxs)(e.li,{children:[`
`,(0,o.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,o.jsxs)(e.li,{children:[`
`,(0,o.jsxs)(e.p,{children:["转到 ",(0,o.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,o.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,o.jsxs)(e.li,{children:[`
`,(0,o.jsxs)(e.p,{children:[`在右下角，选择
`,(0,o.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=google_photos",rel:"noopener noreferrer",target:"_blank",children:(0,o.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,o.jsxs)(e.li,{children:[`
`,(0,o.jsxs)(e.p,{children:["搜索 ",(0,o.jsx)(e.strong,{children:"Google Photos"})," 并选择它。"]}),`
`]}),`
`,(0,o.jsxs)(e.li,{children:[`
`,(0,o.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,o.jsxs)(e.p,{children:["接下来，集成设置会指导您输入",(0,o.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html",children:"应用凭据"}),"（OAuth 客户端 ID 和客户端密钥），并授权 Home Assistant 访问您的 Google Photos。"]}),`
`,(0,o.jsxs)(e.details,{children:[`
`,(0,o.jsx)(e.summary,{children:"OAuth 和设备授权步骤"}),`
`,(0,o.jsxs)(e.ol,{children:[`
`,(0,o.jsxs)(e.li,{children:[`
`,(0,o.jsx)(e.p,{children:"继续执行选择您要授权的账户的步骤。"}),`
`]}),`
`,(0,o.jsxs)(e.li,{children:[`
`,(0,o.jsxs)(e.p,{children:[(0,o.jsx)(e.strong,{children:"注意"}),"：您可能会收到一条消息，告知您该应用尚未通过验证，您需要确认后才能继续。"]}),`
`]}),`
`,(0,o.jsxs)(e.li,{children:[`
`,(0,o.jsxs)(e.p,{children:["现在，您可以看到您授权 Home Assistant 访问的内容的详细信息，底部有两个选项。选择",(0,o.jsx)(e.strong,{children:"继续"}),"。请记住，这将授予对您的私人照片库的敏感访问权限。"]}),`
`]}),`
`,(0,o.jsxs)(e.li,{children:[`
`,(0,o.jsxs)(e.p,{children:["页面现在将显示",(0,o.jsx)(e.strong,{children:"是否将账户链接到 Home Assistant？"}),"，请记下",(0,o.jsx)(e.strong,{children:"您的实例 URL"}),"。如果不正确，请参阅 ",(0,o.jsx)(e.a,{href:"/home-assistant/integrations/my.html",children:"My Home Assistant"}),"。如果一切正常，请选择",(0,o.jsx)(e.strong,{children:"链接账户"}),"。"]}),`
`]}),`
`,(0,o.jsxs)(e.li,{children:[`
`,(0,o.jsxs)(e.p,{children:["您可以关闭窗口，返回 Home Assistant，在那里您应该会看到来自 Home Assistant 的",(0,o.jsx)(e.strong,{children:"成功！"}),"消息。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,o.jsxs)(e.h2,{id:"动作列表",children:[(0,o.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,o.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,o.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,o.jsxs)(e.h2,{id:"故障排除",children:[(0,o.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,o.jsxs)(e.p,{children:["如果您的凭据出现错误，您可以在",(0,o.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html",children:"应用凭据"}),"用户界面中删除它们。"]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,o.jsx)(e,{...s,children:(0,o.jsx)(i,{...s})}):i(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fgoogle_photos.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"场景-1您已有凭据",text:"场景 1：您已有凭据",depth:3},{id:"场景-2您尚未设置凭据",text:"场景 2：您尚未设置凭据",depth:3},{id:"配置",text:"配置",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"故障排除",text:"故障排除",depth:2}],title:"Google Photos",headingTitle:"Google Photos",frontmatter:{title:"Google Photos",ha_release:2024.1,ha_domain:"google_photos",api:"Google Photos Library API",api_link:"https://console.cloud.google.com/apis/library/photoslibrary.googleapis.com",related:[{docs:"/integrations/media_source"},{title:"媒体来源集成文档"},{url:"https://photos.google.com/"},{title:"Google Photos"},{url:"https://console.cloud.google.com/apis/library/photoslibrary.googleapis.com"},{title:"Google Cloud 控制台"}],ha_integration_type:"service",ha_category:["Documents & photos"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@allenporter"],description:"关于如何在 Home Assistant 中使用 Google Photos 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中使用 Google Photos 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:l})}}]);