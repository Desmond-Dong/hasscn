"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ce3"],{NuPw(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function t(e){let s={a:"a",br:"br",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",h5:"h5",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Google Nest"})," 集成 允许您将一些",(0,n.jsx)(s.a,{href:"https://developers.google.com/nest/device-access/supported-devices",rel:"noopener noreferrer",target:"_blank",children:"受支持的"})," Google ",(0,n.jsx)(s.a,{href:"https://store.google.com/us/category/connected_home?",rel:"noopener noreferrer",target:"_blank",children:"Nest"})," 设备集成到 Home Assistant 中。此集成使用 ",(0,n.jsx)(s.a,{href:"https://developers.google.com/nest/device-access/api",rel:"noopener noreferrer",target:"_blank",children:"Smart Device Management"})," API 和 Google 的 Cloud Pubsub 来高效地监听设备状态变化或其他事件。请参阅",(0,n.jsx)(s.a,{href:"https://developers.google.com/nest/device-access/supported-devices",rel:"noopener noreferrer",target:"_blank",children:"受支持的设备"}),"以了解 SDM API 支持的所有设备。"]}),`
`,(0,n.jsx)(s.p,{children:"目前 Home Assistant 中支持以下设备类型："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#climate",children:"气候"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#sensor",children:"传感器"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#camera",children:"摄像头"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#event",children:"事件"})}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["摄像头和门铃使用",(0,n.jsx)(s.a,{href:"#automation-and-device-triggers",children:"自动化和设备触发器"}),"来处理事件，并使用",(0,n.jsx)(s.a,{href:"#media-source",children:"媒体源"}),"在受支持的设备上捕获媒体图像。其他设备类型（如烟雾和一氧化碳报警器或安防系统）目前不受 SDM API 支持。"]}),`
`,(0,n.jsx)(s.p,{children:"您可以控制向 Home Assistant 公开的信息和功能。您可以授权单个设备、多个设备，或为任何特定设备授权不同级别的功能，例如运动事件、实时视频流。该集成足够灵活，可以根据您的授权进行调整。"}),`
`,(0,n.jsxs)(s.h1,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["自 2025 年 1 月 23 日起，Nest Device Access Console 的 Pub/Sub 设置流程已发生变化。",(0,n.jsx)(s.strong,{children:"请确保您使用的是最新版本的 Home Assistant。"})]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["Nest Smart Device Management（SDM）API ",(0,n.jsx)(s.strong,{children:"需要支付 5 美元的费用"}),"。在购买之前，请确保您的设备是",(0,n.jsx)(s.a,{href:"https://developers.google.com/nest/device-access/supported-devices",rel:"noopener noreferrer",target:"_blank",children:"受支持的"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["SDM API 还与某些 Google 账户类型或安全设置不兼容，包括 Google Workspace 和高级保护计划（Advanced Protection Program）。请参阅下方的",(0,n.jsx)(s.a,{href:"#known-limitations",children:"已知限制"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"重要提示：请先移除现有的 Google 凭据"}),`
`,(0,n.jsx)(s.p,{children:"如果您之前设置过 Google 集成或 Nest 集成，应在继续之前移除任何现有的 Google 集成凭据。"}),`
`,(0,n.jsx)(s.p,{children:"要移除现有凭据："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"选择右上角的三点（⋮）菜单。"}),`
`,(0,n.jsx)(s.li,{children:"检查列表中是否有之前的 Google 或 Nest 集成。"}),`
`,(0,n.jsx)(s.li,{children:"通过选择并点击“删除”来移除任何现有的 Google/Nest 集成。"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"这可确保 Home Assistant 使用您最新的 Google 集成配置，并防止身份验证冲突。"}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["要将 ",(0,n.jsx)(s.strong,{children:"Nest"}),` 集成添加到您的 Home Assistant，请使用此 My 按钮：
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=nest",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/nest/setup_prompt.png",alt:"设置提示的截图"})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"浏览到您的 Home Assistant 实例。"}),`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[`在右下角，选择
`,(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=nest",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})})," 按钮。"]}),`
`,(0,n.jsxs)(s.li,{children:["从列表中选择 ",(0,n.jsx)(s.strong,{children:"Nest"}),"，然后按照屏幕上的说明操作。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"集成设置步骤将引导您完成配置 Google Cloud 项目、Device Access 项目，最后将您的账户链接到 Home Assistant 的过程。请确保您运行的是最新版本的 Home Assistant。"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"创建并配置 Cloud 项目 [Cloud Console]"}),`
`,(0,n.jsx)(s.p,{children:"完成本节后，您将拥有一个已启用必要 API 的 Cloud 项目"}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://console.developers.google.com/apis/credentials",rel:"noopener noreferrer",target:"_blank",children:"Google Cloud Console"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["如果这是您第一次访问，您可能需要创建一个新的 Google Cloud 项目。点击 ",(0,n.jsx)(s.strong,{children:"Create Project"}),"，然后点击 ",(0,n.jsx)(s.strong,{children:`New
Project`}),`。
`,(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/nest/api_project_needed.png",alt:"没有现有项目的 APIs and Services Cloud Console 截图"})]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["为您的 Cloud 项目命名，然后点击 ",(0,n.jsx)(s.strong,{children:"Create"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["您需要保留您的 ",(0,n.jsx)(s.em,{children:"Cloud Project ID"})," 以启用订阅来接收设备的更新。访问 ",(0,n.jsx)(s.a,{href:"https://console.cloud.google.com/home/dashboard",rel:"noopener noreferrer",target:"_blank",children:"Cloud Console"})," 并复制 Home Assistant 所需的 ",(0,n.jsx)(s.em,{children:"Project ID"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/nest/console_project_id.png",alt:"成功截图"})}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://console.cloud.google.com/apis/library",rel:"noopener noreferrer",target:"_blank",children:"APIs & Services > Library"}),"，您可以在其中启用 API。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["在 API 库中搜索 ",(0,n.jsx)(s.a,{href:"https://console.cloud.google.com/apis/library/smartdevicemanagement.googleapis.com",rel:"noopener noreferrer",target:"_blank",children:"Smart Device management"})," 并点击 ",(0,n.jsx)(s.strong,{children:"Enable"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/nest/enable_sdm_api.png",alt:"搜索 SDM API 的截图"})}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["在 Cloud Console 的 API 库中搜索 ",(0,n.jsx)(s.a,{href:"https://console.developers.google.com/apis/library/pubsub.googleapis.com",rel:"noopener noreferrer",target:"_blank",children:"Cloud Pub/Sub API"})," 并点击 ",(0,n.jsx)(s.strong,{children:"Enable"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"现在您已拥有一个云项目，可用于下一节配置 OAuth 身份验证。"}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"配置 OAuth 同意屏幕 [Cloud Console]"}),`
`,(0,n.jsx)(s.p,{children:"完成本节后，您将配置好 OAuth 同意屏幕，这是让 Home Assistant 访问您的云项目所必需的。"}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["前往 Google Auth Platform Console 中的",(0,n.jsx)(s.a,{href:"https://console.cloud.google.com/auth/branding",rel:"noopener noreferrer",target:"_blank",children:"品牌信息页面"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["如果提示配置 OAuth，请点击 ",(0,n.jsx)(s.strong,{children:"Get started"})," 并按照设置向导操作。当向导询问用户类型时，选择 ",(0,n.jsx)(s.strong,{children:"External"}),"，并且仅在 OAuth 同意配置创建完成后才继续。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["点击左侧边栏中的 ",(0,n.jsx)(s.strong,{children:"Branding"}),"。填写必填字段："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"App name"}),"：输入一个名称（例如 Home Assistant）。这将在 OAuth 登录流程中显示。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"User support email"}),"：选择您的 Google 账户电子邮箱。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Application home page"}),"：输入一个占位符 URL，例如 ",(0,n.jsx)(s.code,{children:"https://www.home-assistant.io"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Application privacy policy link"}),"：输入一个占位符 URL，例如 ",(0,n.jsx)(s.code,{children:"https://www.home-assistant.io/privacy"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Authorized domains"}),"：选择 ",(0,n.jsx)(s.strong,{children:"Add Domain"}),"，然后包含前两点中 URL 的域名，例如：",(0,n.jsx)(s.code,{children:"home-assistant.io"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Developer contact email"}),"：在开发者联系信息下输入您的电子邮箱地址。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["将所有其他字段（App logo、Application terms of service）留空，以避免触发 Google 的验证流程。选择 ",(0,n.jsx)(s.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["点击左侧边栏中的 ",(0,n.jsx)(s.strong,{children:"Audience"}),"。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"User type"})," 下，确认显示为 ",(0,n.jsx)(s.strong,{children:"External"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"Test users"})," 下，点击 ",(0,n.jsx)(s.strong,{children:"+ Add users"})," 并添加您的 Google 账户电子邮箱（例如您的 @gmail.com 地址）。点击 ",(0,n.jsx)(s.strong,{children:"Save"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["仍在 ",(0,n.jsx)(s.strong,{children:"Audience"})," 页面上，在 ",(0,n.jsx)(s.strong,{children:"Publishing status"})," 下，点击 ",(0,n.jsx)(s.strong,{children:"Publish app"})," 并选择 ",(0,n.jsx)(s.strong,{children:"Confirm"}),"，将状态设置为 ",(0,n.jsx)(s.strong,{children:"In production"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["请确保状态不是 ",(0,n.jsx)(s.strong,{children:"Testing"}),"，否则您将每 7 天被注销一次。"]}),`
`,(0,n.jsx)(s.p,{children:"警告提示您的应用将对任何拥有 Google 账户的用户可用。这指的是如果有人找到 URL 时，您在品牌信息页面上输入的字段。这不会暴露您的 Google 账户或 Nest 数据。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"配置 OAuth 应用凭据 [Cloud Console]"}),`
`,(0,n.jsxs)(s.p,{children:["完成本节后，您将获得应用凭据设置所需的 OAuth ",(0,n.jsx)(s.em,{children:"Client ID"})," 和 ",(0,n.jsx)(s.em,{children:"Client Secret"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["以下步骤使用 ",(0,n.jsx)(s.em,{children:"Web Application Auth"})," 和 ",(0,n.jsx)(s.em,{children:"My Home Assistant"})," 来处理 Google 严格的 URL 验证规则，例如要求 SSL 和可公开解析的重定向 URL。"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["导航到",(0,n.jsx)(s.a,{href:"https://console.cloud.google.com/apis/credentials",rel:"noopener noreferrer",target:"_blank",children:"凭据"}),"页面并点击 ",(0,n.jsx)(s.strong,{children:"Create Credentials"}),`。
`,(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/nest/create_credentials.png",alt:"APIs and Services Cloud Console 截图"})]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["从下拉列表中选择 ",(0,n.jsx)(s.em,{children:"OAuth client ID"}),`。
`,(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/nest/oauth_client_id.png",alt:"OAuth client ID 选择截图"})]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["在 Application type 中输入 ",(0,n.jsx)(s.em,{children:"Web Application"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"为您的凭据选择一个名称。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["添加 ",(0,n.jsx)(s.strong,{children:"Authorized redirect URIs"})," 并输入 ",(0,n.jsx)(s.code,{children:"https://my.home-assistant.io/redirect/oauth"})]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["点击 ",(0,n.jsx)(s.em,{children:"Create"}),` 创建凭据。
`,(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/nest/oauth_redirect_uri.png",alt:"创建 OAuth 凭据的截图"})]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["您现在应该会看到 ",(0,n.jsx)(s.em,{children:"OAuth client created"})," 消息。"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/nest/oauth_created.png",alt:"OAuth Client ID 和 Client Secret 的截图"})}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["复制 ",(0,n.jsx)(s.em,{children:"OAuth Client ID"})," 和 ",(0,n.jsx)(s.em,{children:"OAuth Client Secret"})," 并在关闭此窗口之前安全地保存它们。Google 仅在创建时显示完整的客户端密钥，因此您以后无法检索它。如果您丢失了密钥，则需要生成一个新的。按照",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials.html",children:"应用凭据的说明"}),"在 Home Assistant 中添加凭据。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"创建 Device Access 项目 [Device Access Console]"}),`
`,(0,n.jsxs)(s.p,{children:["现在您已经配置好了身份验证，接下来将创建一个 Nest Device Access 项目，这",(0,n.jsx)(s.em,{children:"需要支付 5 美元的费用"}),"。完成后，您将拥有一个 ",(0,n.jsx)(s.em,{children:"Device Access Project ID"}),"。"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://developers.google.com/nest/device-access/registration",rel:"noopener noreferrer",target:"_blank",children:"Device Access Registration"})," 页面。"]}),`
`]}),`
`,(0,n.jsx)(l.P,{type:"note",title:"Note",children:(0,n.jsx)(s.p,{children:`
在继续之前，请阅读页面上的警告，包括 Google 账户类型的限制。`})}),`
`,(0,n.jsxs)(s.ol,{start:"2",children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["选择按钮 ",(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.a,{href:"https://console.nest.google.com/device-access/",rel:"noopener noreferrer",target:"_blank",children:"Go to the Device Access Console"})}),`。
`,(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/nest/device_access.png",alt:"Device Access Registration 的截图"})]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["勾选“接受服务条款”复选框，并选择 ",(0,n.jsx)(s.strong,{children:"Continue to Payment"}),`，您需要支付费用（目前为 5 美元）。
`,(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/nest/accept_terms.png",alt:"接受条款的截图"})]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["现在 ",(0,n.jsx)(s.a,{href:"https://console.nest.google.com/device-access/project-list",rel:"noopener noreferrer",target:"_blank",children:"Device Access Console"})," 应该可见了。选择 ",(0,n.jsx)(s.strong,{children:"Create project"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["为您的 Device Access 项目命名并选择 ",(0,n.jsx)(s.strong,{children:"Next"}),`。
`,(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/nest/project_name.png",alt:"为项目命名的截图"})]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["接下来，系统会要求您提供在上一步中创建的 ",(0,n.jsx)(s.strong,{children:"OAuth client ID"}),"，然后选择 ",(0,n.jsx)(s.strong,{children:"Next"}),`。
`,(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/nest/device_access_oauth_client_id.png",alt:"Device Access Console OAuth client ID 的截图"})]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["暂时保持 ",(0,n.jsx)(s.strong,{children:"Enable Events"})," 未勾选，然后 ",(0,n.jsx)(s.strong,{children:"Create project"}),`。您需要一个 Pub/Sub 主题
（在下一节中创建）来启用事件。这需要在
Google Cloud Pub/Sub 控制台中进行额外的设置，所以我们暂时跳过这一步，在
下一节中再回来处理。`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["您现在已拥有 Home Assistant 所需的 ",(0,n.jsx)(s.em,{children:"Device Access Project ID"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"启用事件和 Pub/Sub 主题 [Device Access & Cloud Console]"}),`
`,(0,n.jsxs)(s.p,{children:["自 2025 年 1 月 23 日起，Nest Device Access Console 的 Pub/Sub 设置流程已发生变化。",(0,n.jsx)(s.strong,{children:"请确保您使用的是最新版本的 Home Assistant。"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:[`本节介绍如何为您的 Device Access 项目配置 Pub/Sub 主题，
以发布您家中设备的事件。Home Assistant 和 Device Access 项目必须配置为使用 `,(0,n.jsx)(s.em,{children:"Topic Name"}),"，否则您将无法接收事件。"]}),`
`,(0,n.jsxs)(s.p,{children:["Home Assistant 可以在 ",(0,n.jsx)(s.strong,{children:"Link Google Account"})," 或 ",(0,n.jsx)(s.strong,{children:"Reconfigure"})," 步骤中自动在您的 Google Cloud 项目中创建 Pub/Sub 主题并为您配置权限。或者，如果您希望在链接账户之前在 Google Cloud Console 中手动创建和配置主题，请按照以下说明操作。"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://console.cloud.google.com/cloudpubsub/topic/list",rel:"noopener noreferrer",target:"_blank",children:"Pub/Sub Google Cloud Console"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Create Topic"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["输入一个 ",(0,n.jsx)(s.strong,{children:"Topic ID"}),"，例如 ",(0,n.jsx)(s.code,{children:"home-assistant-nest"}),"。您可以保留默认设置。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/nest/cloud_pubsub_create_topic.png",alt:"OAuth 确认的截图"})}),`
`,(0,n.jsxs)(s.ol,{start:"4",children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Create"})," 创建主题。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["您现在已拥有 Device Access Console 和 Home Assistant 所需的 ",(0,n.jsx)(s.strong,{children:"Topic Name"}),"。包含您的 Cloud Project ID 和 ",(0,n.jsx)(s.strong,{children:"Topic ID"})," 的完整 ",(0,n.jsx)(s.strong,{children:"Topic Name"}),"，例如 ",(0,n.jsx)(s.code,{children:"projects/<cloud console id>/topics/home-assistant-nest"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["接下来，您需要授予 Device Access Console 向您的主题发布的权限。从 ",(0,n.jsx)(s.a,{href:"https://console.cloud.google.com/cloudpubsub/topic/list",rel:"noopener noreferrer",target:"_blank",children:"Pub/Sub 主题列表"}),"中，选择您刚创建的主题以打开它，然后打开 ",(0,n.jsx)(s.strong,{children:"Permissions"})," 标签页并选择 ",(0,n.jsx)(s.strong,{children:"Add principal"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/nest/cloud_pubsub_add_principal.png",alt:"向 Pub/Sub 主题添加 principal 的截图"})}),`
`,(0,n.jsxs)(s.ol,{start:"7",children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["在 ",(0,n.jsx)(s.strong,{children:"New principals"})," 中，输入 ",(0,n.jsx)(s.code,{children:"sdm-publisher@googlegroups.com"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["在 ",(0,n.jsx)(s.strong,{children:"Assign roles"})," 部分，选择 ",(0,n.jsx)(s.strong,{children:"Role"})," 下拉菜单。在 ",(0,n.jsx)(s.strong,{children:"Pub/Sub"})," 下，选择 ",(0,n.jsx)(s.strong,{children:"Pub/Sub Publisher"}),"（或在搜索框中输入 ",(0,n.jsx)(s.code,{children:"Pub/Sub Publisher"})," 来查找它）。选择 ",(0,n.jsx)(s.strong,{children:"Save"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/nest/cloud_pubsub_add_principal_role.png",alt:"选择 Pub/Sub Publisher 角色的截图"})}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(s.p,{children:[`
请在`,(0,n.jsx)(s.strong,{children:"主题"}),"本身上授予该角色（使用主题的 ",(0,n.jsx)(s.strong,{children:"Permissions"})," 标签页），而不是在项目的 ",(0,n.jsx)(s.strong,{children:"IAM & Admin"})," 页面上。"]})}),`
`,(0,n.jsxs)(s.ol,{start:"9",children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["接下来，您可以配置 Device Access Console 以使用此主题。访问 ",(0,n.jsx)(s.a,{href:"https://console.nest.google.com/device-access/",rel:"noopener noreferrer",target:"_blank",children:"Device Access Console"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:`选择您之前创建的 Device Access 项目。它应该显示 Pub/Sub 主题
为已禁用。如果显示了现有主题，您可以将其删除并使用
您刚创建的主题，以避免混淆。`}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/nest/device_access_topic_disabled.png",alt:"OAuth 确认的截图"})}),`
`,(0,n.jsxs)(s.ol,{start:"11",children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Pub/Sub topic"})," 旁边的 ",(0,n.jsx)(s.em,{children:"..."}),"，然后选择 ",(0,n.jsx)(s.strong,{children:"Enable events with PubSub topic"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["输入完整的 Pub/Sub ",(0,n.jsx)(s.strong,{children:"Topic Name"})," 并选择 ",(0,n.jsx)(s.strong,{children:"Add & Validate"}),`。如果您看到错误，请
再次检查前面的步骤，并配置主题和权限。`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/nest/device_access_validate_pubsub.png",alt:"OAuth 确认的截图"})}),`
`,(0,n.jsxs)(s.ol,{start:"13",children:[`
`,(0,n.jsx)(s.li,{children:"您已成功配置了 Home Assistant 使用的事件和 Pub/Sub 主题。"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/nest/device_access_complete.png",alt:"OAuth 确认的截图"})}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"链接 Google 账户"}),`
`,(0,n.jsxs)(s.p,{children:["在本节中，您将通过生成",(0,n.jsx)(s.em,{children:"身份验证令牌"}),"来授权 Home Assistant 访问您的账户。"]}),`
`,(0,n.jsxs)(s.p,{children:["请参阅下方的",(0,n.jsx)(s.a,{href:"#troubleshooting",children:"故障排除"}),"，了解解决常见配置错误的步骤，这些错误会导致来自 Google 的 ",(0,n.jsx)(s.em,{children:"Can't link..."})," 或 ",(0,n.jsx)(s.em,{children:"Error 400"})," 等错误。"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["在 Home Assistant 中，您应该已经在进行设置流程。如果没有，请返回并点击上方的 ",(0,n.jsx)(s.em,{children:"My: Add Integration"})," 按钮以开始设置。该集成将要求您提供所有必要的集成配置。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"在 Home Assistant 中输入所有配置信息后，会打开一个新标签页，允许您选择一个 Google 账户。这应该是您在上面配置的同一个开发者账户。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.em,{children:"Google Nest permissions"})," 屏幕将允许您选择要配置的设备，并让您从多个家庭中选择设备。您可能希望启用所有功能，但是，您可以不选择任何您不希望与 Home Assistant 一起使用的功能。"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/nest/oauth_approve.png",alt:"Nest 权限授权的截图"})}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"您将被重定向到另一个账户选择页面。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["您可能会看到一个警告屏幕，提示 ",(0,n.jsx)(s.em,{children:"Google hasn't verified this app"}),"，因为您设置了一个未经验证的开发者项目。选择 ",(0,n.jsx)(s.strong,{children:"Advanced"}),"，然后选择 ",(0,n.jsx)(s.strong,{children:"Go to home-assistant.io (unsafe)"})," 以继续。"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/nest/oauth_app_verification.png",alt:"OAuth 警告的截图"})}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["查看 Home Assistant 请求的访问权限，然后选择 ",(0,n.jsx)(s.strong,{children:"Continue"})," 以允许它访问您的 Google 账户。"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/nest/oauth_grant1.png",alt:"授予访问您的 Google 账户权限的截图"})}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["您现在将看到一个由 ",(0,n.jsx)(s.em,{children:"My Home Assistant"})," 托管的页面，询问您是否希望",(0,n.jsx)(s.em,{children:"将账户链接到 Home Assistant？"}),"选择 ",(0,n.jsx)(s.strong,{children:"Link Account"})," 以继续。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["如果一切顺利，接下来您将配置事件和 Pub/Sub 主题。从您的 Google Cloud 项目中选择一个现有的 Pub/Sub 主题，或选择 ",(0,n.jsx)(s.strong,{children:"Create new topic"})," 让 Home Assistant 自动创建一个主题并授予 ",(0,n.jsx)(s.code,{children:"sdm-publisher@googlegroups.com"})," 向其发布的权限。"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/nest/config_flow_with_topic.png",alt:"Pub/Sub 主题选择的截图"})}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["确认 Device Access Console 已配置为使用所选的 Pub/Sub ",(0,n.jsx)(s.strong,{children:"Topic Name"}),"（如果您尚未这样做，请按照上方 ",(0,n.jsx)(s.strong,{children:"启用事件和 Pub/Sub 主题"})," 中的步骤 9–13 在 Device Access Console 中使用此主题名称启用事件），然后选择 ",(0,n.jsx)(s.strong,{children:"Submit"})," 以继续。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["Home Assistant 使用",(0,n.jsx)(s.em,{children:"订阅（Subscription）"}),"来订阅发布在主题上的设备事件。选择 ",(0,n.jsx)(s.strong,{children:"Create new subscription"}),` 让 Home Assistant 自动创建一个订阅，或为该主题选择一个现有的订阅。
`,(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/nest/config_flow_subscription.png",alt:"Pub/Sub 订阅选择的截图"})]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"如果一切顺利，您已准备就绪！"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"气候",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#气候",children:"#"}),"气候"]}),`
`,(0,n.jsxs)(s.p,{children:["所有 Google Nest 温控器型号都会以 ",(0,n.jsx)(s.code,{children:"climate"})," 实体的形式呈现，这些实体使用 SDM API 中的 ",(0,n.jsx)(s.a,{href:"https://developers.google.com/nest/device-access/traits/device/thermostat-hvac",rel:"noopener noreferrer",target:"_blank",children:"Thermostat Traits"}),"。温控器的状态变化会通过 Cloud Pubsub 订阅者报告给 Home Assistant。"]}),`
`,(0,n.jsxs)(s.p,{children:["假设有一个名为 ",(0,n.jsx)(s.code,{children:"Upstairs"})," 的温控器，则会创建一个类似 ",(0,n.jsx)(s.code,{children:"climate.upstairs"})," 的 climate 实体。"]}),`
`,(0,n.jsx)(s.p,{children:`:::note
此功能由以下权限启用：`}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.em,{children:"允许 Home Assistant 访问和控制您的温控器"}),`
:::`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsx)(s.p,{children:"所有 Google Nest 温控器型号都具有从 SDM API 公开的特性（trait）。传感器的初始值在启动时获取，然后通过 Cloud Pubsub 订阅者定期更新。以下特性支持传感器："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"https://developers.google.com/nest/device-access/traits/device/temperature",rel:"noopener noreferrer",target:"_blank",children:"Temperature"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"https://developers.google.com/nest/device-access/traits/device/humidity",rel:"noopener noreferrer",target:"_blank",children:"Humidity"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"https://developers.google.com/nest/device-access/traits/device/fan",rel:"noopener noreferrer",target:"_blank",children:"Fan"})}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["如果您的温控器支持风扇定时器，Home Assistant 会基于 Fan 特性添加一个时间戳传感器，显示风扇将关闭的时间。该值表示特定的日期和时间，而不是倒计时或剩余时长。当风扇定时器未激活时，传感器状态为 ",(0,n.jsx)(s.code,{children:"unknown"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["假设有一个名为 ",(0,n.jsx)(s.code,{children:"Upstairs"})," 的温控器，则会创建类似 ",(0,n.jsx)(s.code,{children:"sensor.upstairs_temperature"}),"、",(0,n.jsx)(s.code,{children:"sensor.upstairs_humidity"})," 或 ",(0,n.jsx)(s.code,{children:"sensor.upstairs_fan_timer_timeout"}),"（如果支持）的传感器。"]}),`
`,(0,n.jsx)(s.p,{children:`:::note
此功能由以下权限启用：`}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.em,{children:"允许 Home Assistant 访问和控制您的温控器"}),`
:::`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"摄像头",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#摄像头",children:"#"}),"摄像头"]}),`
`,(0,n.jsx)(s.p,{children:"Home Assistant 支持 SDM API 的所有功能。但是，每个摄像头或门铃设备都有一组不同的内置功能。摄像头设备具有以下一种实时流类型："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"RTSP"}),"：这些设备的 HLS 流由 Home Assistant Core 提供。这些摄像头支持服务器端的 ",(0,n.jsx)(s.code,{children:"camera"})," 操作，例如流录制或图像预览。请参阅 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/stream.html#ll-hls",children:"Low Latency HLS"}),"，这是降低流延迟的一个很好的启用选项。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"WebRTC"}),"：这些设备支持浏览器与摄像头之间的直接通信以及超低延迟的流。",(0,n.jsx)(s.a,{href:"/home-assistant/dashboards/picture-glance/index.html",children:"Picture Glance Card"})," 可以在网格中显示实时流，并将 ",(0,n.jsx)(s.em,{children:"Camera View"})," 设置为 ",(0,n.jsx)(s.code,{children:"live"}),"（不推荐用于电池供电的摄像头）。不支持流录制等 ",(0,n.jsx)(s.code,{children:"camera"})," 操作。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["假设有一个名为 ",(0,n.jsx)(s.code,{children:"Front Yard"})," 的摄像头，则会创建一个类似 ",(0,n.jsx)(s.code,{children:"camera.front_yard"})," 的摄像头。"]}),`
`,(0,n.jsx)(s.p,{children:`:::note
此功能由以下权限启用：`}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.em,{children:"允许 Home Assistant 查看和显示您摄像头的实时流"})}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.em,{children:"Nest 或 Google Home 应用中的其他权限"}),`。
:::`]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["所有摄像头还公开用于自动化的事件实体。某些摄像头型号还支持通过设备触发器捕获媒体（快照或片段）。下表总结了每个设备",(0,n.jsx)(s.a,{href:"https://developers.google.com/nest/device-access/supported-devices",rel:"noopener noreferrer",target:"_blank",children:"支持的 SDM API 功能"}),"。"]}),`





















































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"设备"}),(0,n.jsx)(s.th,{style:{textAlign:"center"},children:"实时流"}),(0,n.jsx)(s.th,{style:{textAlign:"center"},children:"事件实体 / 触发器"}),(0,n.jsxs)(s.th,{style:{textAlign:"center"},children:["触发器的",(0,n.jsx)(s.br,{}),"媒体来源"]})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:["Nest Cam (indoor, wired)",(0,n.jsx)(s.br,{}),"Nest Cam (outdoor, battery)"]}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"WebRTC"}),(0,n.jsxs)(s.td,{style:{textAlign:"center"},children:["移动",(0,n.jsx)(s.br,{}),"人员"]}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"不适用"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:["Nest Cam Indoor",(0,n.jsx)(s.br,{}),"Nest Cam IQ Indoor",(0,n.jsx)(s.br,{}),"Nest Cam IQ Outdoor",(0,n.jsx)(s.br,{}),"Nest Cam Outdoor"]}),(0,n.jsxs)(s.td,{style:{textAlign:"center"},children:["RTSP",(0,n.jsx)(s.br,{}),"录制"]}),(0,n.jsxs)(s.td,{style:{textAlign:"center"},children:["移动",(0,n.jsx)(s.br,{}),"人员",(0,n.jsx)(s.br,{}),"声音"]}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"快照 (jpg)"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Nest Cam with floodlight"}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"WebRTC"}),(0,n.jsxs)(s.td,{style:{textAlign:"center"},children:["移动",(0,n.jsx)(s.br,{}),"人员"]}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"不适用"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Nest Doorbell (battery)"}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"WebRTC"}),(0,n.jsxs)(s.td,{style:{textAlign:"center"},children:["移动",(0,n.jsx)(s.br,{}),"人员",(0,n.jsx)(s.br,{}),"门铃"]}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"片段预览 (mp4, gif)"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Nest Doorbell (wired, 1st gen)"}),(0,n.jsxs)(s.td,{style:{textAlign:"center"},children:["RTSP",(0,n.jsx)(s.br,{}),"录制"]}),(0,n.jsxs)(s.td,{style:{textAlign:"center"},children:["移动",(0,n.jsx)(s.br,{}),"人员",(0,n.jsx)(s.br,{}),"声音",(0,n.jsx)(s.br,{}),"门铃"]}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"快照 (jpg)"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Nest Doorbell (wired, 2nd gen)"}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"WebRTC"}),(0,n.jsxs)(s.td,{style:{textAlign:"center"},children:["移动",(0,n.jsx)(s.br,{}),"人员",(0,n.jsx)(s.br,{}),"门铃"]}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"片段预览 (mp4, gif)"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Nest Hub Max"}),(0,n.jsxs)(s.td,{style:{textAlign:"center"},children:["RTSP",(0,n.jsx)(s.br,{}),"录制"]}),(0,n.jsxs)(s.td,{style:{textAlign:"center"},children:["移动",(0,n.jsx)(s.br,{}),"人员",(0,n.jsx)(s.br,{}),"声音",(0,n.jsx)(s.br,{})]}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"快照 (jpg)"})]})]})]}),`
`,(0,n.jsxs)(s.h2,{id:"事件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件",children:"#"}),"事件"]}),`
`,(0,n.jsxs)(s.p,{children:["所有门铃和摄像头都支持事件实体。有关如何在自动化中使用事件实体的更多信息，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/event/index.html",children:"事件（Event）"}),"集成文档。"]}),`
`,(0,n.jsx)(s.p,{children:"根据上述摄像头功能，有两类可用的事件实体："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"motion"}),"：适用于支持 ",(0,n.jsx)(s.code,{children:"camera_motion"}),"、",(0,n.jsx)(s.code,{children:"camera_person"})," 或 ",(0,n.jsx)(s.code,{children:"camera_sound"})," 中任意事件类型的摄像头"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"doorbell"}),"：适用于所有作为门铃并支持 ",(0,n.jsx)(s.code,{children:"ring"})," 事件的摄像头。在上面的摄像头功能表中，此功能列为“门铃”。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"Nest 事件实体在收到事件消息时会立即更新，而无需等待任何媒体被获取。媒体支持请参阅设备触发器。"}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"设备触发器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备触发器",children:"#"}),"设备触发器"]}),`
`,(0,n.jsxs)(s.p,{children:["Nest 集成可与",(0,n.jsx)(s.a,{href:"/home-assistant/triggers/device/index.html",children:"设备触发器"}),"配合使用，以在 Home Assistant 中启用自动化。您应查阅",(0,n.jsx)(s.a,{href:"/home-assistant/getting-started/automation/index.html",children:"教程：创建您的第一个自动化"}),"或",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/index.html",children:"自动化"}),"文档以了解完整详情。"]}),`
`,(0,n.jsx)(s.p,{children:"设备触发器会等待与事件关联的任何媒体下载完成后才触发。如需无需媒体的即时通知，请使用事件实体。"}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})})}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/nest/device_triggers.png",alt:"Screenshot Device Triggers"})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"设备触发器 / 事件 payload 示例"}),`
`,(0,n.jsxs)(s.p,{children:["这是一个设备触发器的 ",(0,n.jsx)(s.code,{children:"nest_event"})," 载荷示例，您可以用它来驱动自动化。"]}),`
`,(0,n.jsxs)(s.p,{children:["门铃设备触发器载荷使用 ",(0,n.jsx)(s.code,{children:"doorbell_chime"})," 事件，而不是 ",(0,n.jsx)(s.code,{children:"ring"}),"。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "event_type"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "nest_event"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "data"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "device_id"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "EXAMPLE_DEVICE_ID"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "type"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "doorbell_chime"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "timestamp"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2022-01-26T04:56:54.031000+00:00"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "nest_event_id"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "EXAMPLE_EVENT_ID"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "attachment"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'          "image"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/api/nest/event_media/DEVICE_ID/EVENT_ID/thumbnail"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'          "video"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/api/nest/event_media/DEVICE_ID/EVENT_ID"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"        }"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'        "zones"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:": ["}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Zone 1"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    }"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"device_id"}),"：摄像头的 Home Assistant 设备标识符"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"nest_event_id"}),"：标识该事件的不透明标识符。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"attachment"}),"：如果设备支持快照或片段，则可能存在，具体取决于设备的功能。这是一个可以从媒体来源获取媒体的 URL。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"zones"}),"：触发事件的地理位置区域（zone）（如果可用）。区域在 Google Home 应用中配置，但并非所有摄像头都支持。命名区域之外区域中的事件的区域名称将为空。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["继续阅读下文的 ",(0,n.jsx)(s.em,{children:"媒体来源附件"}),"，了解如何在通知操作中使用媒体。"]}),`
`,(0,n.jsx)(s.p,{children:`:::note
此功能由以下权限启用：`}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.em,{children:"允许 Home Assistant 知道摄像头何时有事件"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.em,{children:"允许 Home Assistant 知道门铃何时有事件"})}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.em,{children:"Nest 或 Google Home 应用中的其他权限和通知设置"}),`。
:::`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"google-home-应用通知设置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#google-home-应用通知设置",children:"#"}),"Google Home 应用通知设置"]}),`
`,(0,n.jsx)(s.p,{children:"Google Home 应用的通知设置不仅控制哪些通知发送到您的手机，还控制哪些内容发布到 Pub/Sub 订阅源。"}),`
`,(0,n.jsxs)(s.p,{children:["例如，如果您启用了 ",(0,n.jsx)(s.em,{children:"Away-only notifications"}),"（仅离开时通知），Home Assistant 将只在您的手机离开家时才接收事件。"]}),`
`,(0,n.jsx)(s.p,{children:"另一个可能不直观的事情是，在设备历史记录中看到事件并不意味着它已发布到订阅源。但是，如果您收到了推送通知，则设置很可能正常工作。"}),`
`,(0,n.jsx)(s.p,{children:"注意：具体设置及其对订阅源的影响可能因摄像头型号或应用版本而异。"}),`
`,(0,n.jsxs)(s.p,{children:["如果您仍然没有收到通知，可以阅读这份[来自 Google 的故障排除指南]",`
(`,(0,n.jsx)(s.a,{href:"https://support.google.com/googlenest/answer/9230439#zippy=%2Cyour-camera-detected-something-but-you-didnt-get-a-camera-alert",rel:"noopener noreferrer",target:"_blank",children:"https://support.google.com/googlenest/answer/9230439#zippy=%2Cyour-camera-detected-something-but-you-didnt-get-a-camera-alert"}),")"]}),`
`,`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"Google Home App Notification Settings"}),`

























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"Google Home 应用设置"}),(0,n.jsx)(s.th,{style:{textAlign:"center"},children:"说明"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"通知：推送"}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"任何检测事件要发布所必需的"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"通知：仅离开时"}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"仅在检测到用户离开家时才会发布事件"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"已查看：移动"}),(0,n.jsxs)(s.td,{style:{textAlign:"center"},children:[(0,n.jsx)(s.code,{children:"移动"})," 事件要发布所必需的"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"已查看：人员"}),(0,n.jsxs)(s.td,{style:{textAlign:"center"},children:[(0,n.jsx)(s.code,{children:"人员"})," 事件要发布所必需的"]})]})]})]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/nest/google_home_notification_settings.png",alt:"Screenshot of Google Home App Notification Settings"})}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"媒体来源",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体来源",children:"#"}),"媒体来源"]}),`
`,(0,n.jsxs)(s.p,{children:["Nest ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/media_source.html",children:"媒体来源"}),"平台允许您浏览最近摄像头事件的片段。Home Assistant 并非旨在作为网络视频录像机（NVR）平台，但是，支持对最近事件的基本捕获。"]}),`
`,(0,n.jsx)(s.p,{children:"上表描述了哪些设备支持图像快照或 10 帧 mp4 视频片段。"}),`
`,(0,n.jsxs)(s.h3,{id:"媒体附件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体附件",children:"#"}),"媒体附件"]}),`
`,(0,n.jsxs)(s.p,{children:["媒体来源 API 可用于",(0,n.jsx)(s.a,{href:"https://companion.home-assistant.io/docs/notifications/notification-attachments",rel:"noopener noreferrer",target:"_blank",children:"伴侣应用附件"}),"，作为上述设备触发器（如 ",(0,n.jsx)(s.em,{children:"门铃按下"}),"）的通知操作。您需要熟悉您的摄像头支持的媒体来源，以及伴侣应用的媒体功能。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"/api/nest/event_media/DEVICE_ID/EVENT_ID"}),"：事件的媒体，根据摄像头类型支持图像快照（jpg）或片段预览（mp4）。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"/api/nest/event_media/DEVICE_ID/EVENT_ID/thumbnail"}),"：媒体的缩略图预览，根据摄像头类型支持图像快照（jpg）或片段预览（gif）。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["您可以在",(0,n.jsx)(s.a,{href:"/home-assistant/getting-started/automation/index.html",children:"自动化"}),"中使用 Nest 设备触发器载荷字段 ",(0,n.jsx)(s.code,{children:"attachment.image"})," 或 ",(0,n.jsx)(s.code,{children:"attachment.video"}),"，通过",(0,n.jsx)(s.a,{href:"https://www.home-assistant.io/getting-started/automation-action/",rel:"noopener noreferrer",target:"_blank",children:"动作"}),"发送通知，如下面的示例所示。"]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 action：面向 Android 或 iOS 的 Clip Preview（mp4）附件"}),`
`,(0,n.jsx)(s.p,{children:"适用于支持片段预览并配合 iOS 使用的摄像头示例，iOS 可以在通知中渲染视频。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.mobile_app_iphone"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  message"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Doorbell Pressed"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  title"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Someone pressed the doorbell"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    image"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{{ trigger.event.data.attachment.image }}"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    video"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{{ trigger.event.data.attachment.video }}"'})]})]})})}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 action：面向 Android 或 iOS 的 Clip Preview 缩略图（gif）"}),`
`,(0,n.jsx)(s.p,{children:"适用于支持片段预览但转码为动态 gif 的摄像头示例（Android 无法渲染视频通知）。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.mobile_app_android"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  message"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Doorbell Pressed"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  title"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Someone pressed the doorbell"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    image"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{{ trigger.event.data.attachment.image }}"'})]})]})})}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 action：面向 Android 或 iOS 的 Snapshot（jpg）附件"}),`
`,(0,n.jsx)(s.p,{children:"适用于在 Android 或 iOS 上支持快照（jpg）的摄像头示例。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.mobile_app"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  message"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Doorbell Pressed"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  title"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Someone pressed the doorbell"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    image"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{{ trigger.event.data.attachment.image }}"'})]})]})})}),`
`]}),`
`,(0,n.jsx)(s.p,{children:`:::note
此功能由以下权限启用：`}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.em,{children:"根据您选择从此设备共享的事件，允许 Home Assistant 访问摄像头视频片段"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.em,{children:"根据您选择从此设备共享的事件，允许 Home Assistant 访问摄像头快照"})}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.em,{children:"Nest 或 Google Home 应用中的其他权限"}),`。
:::`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"已知限制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(s.h3,{id:"google-账户类型",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#google-账户类型",children:"#"}),"Google 账户类型"]}),`
`,(0,n.jsxs)(s.p,{children:["可以使用 SDM API 的 Google 账户存在限制。详情请参阅",(0,n.jsx)(s.a,{href:"https://developers.google.com/nest/device-access/registration",rel:"noopener noreferrer",target:"_blank",children:"设备访问注册"}),"文档。"]}),`
`,(0,n.jsx)(s.p,{children:"主要限制如下："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"不支持 Google Workspace 账户。只能使用消费者账户（例如 gmail.com）。"}),`
`,(0,n.jsx)(s.li,{children:"一旦 Google 账户与您的设备访问项目关联，就无法更改。在继续之前，请确保您已登录正确的 Google 账户。"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"请记住，5 美元的注册费不予退还。"}),`
`,(0,n.jsxs)(s.h3,{id:"google-高级保护计划",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#google-高级保护计划",children:"#"}),"Google 高级保护计划"]}),`
`,(0,n.jsxs)(s.p,{children:["设备控制所需的“受限”API 范围会被自动阻止 ",(0,n.jsx)(s.a,{href:"https://landing.google.com/intl/en_in/advancedprotection/",rel:"noopener noreferrer",target:"_blank",children:"Google 高级保护计划"}),"用户使用。"]}),`
`,(0,n.jsx)(s.p,{children:`:::important
解决方法：如果您已启用 AP，请创建并使用一个次要的标准 Google 账户（非 AP）来托管设备：`}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["创建一个",(0,n.jsx)(s.em,{children:"没有"}),"高级保护的新 Google 账户（如果您还没有的话）。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["使用这个新账户在 Google Home 应用中创建一个新的",(0,n.jsx)(s.strong,{children:"家庭（Home）"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["将您的 Nest 设备从主账户中移除，并重新添加到这个新的",(0,n.jsx)(s.strong,{children:"家庭"}),"中。请注意，这可能会删除某些设备已保存的视频历史记录或设置。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["邀请您的主账户（启用 AP 的账户）作为新",(0,n.jsx)(s.strong,{children:"家庭"}),"的",(0,n.jsx)(s.strong,{children:"家庭成员"}),"。这使您可以在手机上的 Google Home 应用中保留控制权。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:`使用新的标准账户凭据连接 Home Assistant。
:::`}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"*[AP]: Advanced Protection Program"}),`
`,(0,n.jsxs)(s.h3,{id:"google-home-应用迁移与摄像头",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#google-home-应用迁移与摄像头",children:"#"}),"Google Home 应用迁移与摄像头"]}),`
`,(0,n.jsx)(s.p,{children:"将摄像头迁移到 Google Home 应用会将摄像头从 RTSP 转换为 WebRTC，这会导致快照功能丢失。此外，还有一个已知问题，即这些事件的媒体目前不会发布；此问题已报告给 Nest SDM 团队，是其迁移过程中一个意外的副作用。"}),`
`,(0,n.jsxs)(s.h3,{id:"部分支持的温度传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#部分支持的温度传感器",children:"#"}),"部分支持的温度传感器"]}),`
`,(0,n.jsx)(s.p,{children:"SDM API 不支持额外的 Nest 温度传感器。API 报告的温度将从当前配置为活动传感器的设备中获取，可以通过手动选择或 Nest 应用中提供的日程进行调整。如果有多个传感器可用，则仅显示来自活动传感器的温度。"}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.h3,{id:"无法关联-google-账户",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法关联-google-账户",children:"#"}),"无法关联 Google 账户"]}),`
`,(0,n.jsxs)(s.h4,{id:"症状无法关联到-project-name如果问题仍然存在请联系-project-name",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状无法关联到-project-name如果问题仍然存在请联系-project-name",children:"#"}),"症状：无法关联到 [Project Name]：如果问题仍然存在，请联系 [Project Name]"]}),`
`,(0,n.jsxs)(s.h5,{id:"描述",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,n.jsxs)(s.p,{children:["错误 ",(0,n.jsx)(s.em,{children:"无法关联到 [Project Name]"})," 通常意味着所使用的 ",(0,n.jsx)(s.em,{children:"OAuth Client ID"})," 在 Home Assistant 的",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html",children:"应用凭据"}),"中不匹配。"]}),`
`,(0,n.jsxs)(s.h5,{id:"解决方法",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.p,{children:["最简单的方法是从 Home Assistant 中移除应用凭据，然后验证所使用的 ",(0,n.jsx)(s.em,{children:"OAuth Client ID"})," 在以下三个位置必须保持一致："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"https://console.cloud.google.com/apis/credentials",rel:"noopener noreferrer",target:"_blank",children:"Google Cloud Console"})," - 如有需要，请参阅上面的说明创建新的 Web Auth OAuth 凭据。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"https://console.nest.google.com/device-access/project-list",rel:"noopener noreferrer",target:"_blank",children:"设备访问项目"})," - 您的设备访问项目的 OAuth Client ID 必须指向 Google Cloud Console 中的 Web Auth OAuth Client ID。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"确保您在设备访问控制台和 Google Cloud Console 中使用的是同一个 Google 账户。例如，请仔细检查屏幕右上角的头像和账户名称。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html",children:"应用凭据"})," - Home Assistant 需要使用相同的凭据进行配置。如果不匹配，请删除任何现有条目，然后手动输入或在设置过程中重新输入。"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/nest/application_credentials.png",alt:"Screenshot of success"})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h4,{id:"症状无法访问合作伙伴信息或无法检索信息",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状无法访问合作伙伴信息或无法检索信息",children:"#"}),"症状：无法访问合作伙伴信息或无法检索信息"]}),`
`,(0,n.jsxs)(s.h5,{id:"描述-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,n.jsxs)(s.p,{children:["在账户关联过程中显示的错误 ",(0,n.jsx)(s.em,{children:"无法访问合作伙伴信息"})," 或 ",(0,n.jsx)(s.em,{children:"无法检索信息"})," 意味着所使用的 Google 账户无法访问 Google Home。"]}),`
`,(0,n.jsxs)(s.h5,{id:"解决方法-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["您可以在 Google Home 应用中整理您的家庭和设备，并跨账户",(0,n.jsx)(s.a,{href:"https://support.google.com/googlenest/answer/9155535",rel:"noopener noreferrer",target:"_blank",children:"共享家庭和设备"}),"。确保所使用的账户有权访问该家庭。"]}),`
`,(0,n.jsx)(s.li,{children:"如果您以前有 Nest 账户，请确保它已成功迁移到 Google 账户。如果您的 Google Home 有多个成员，则最初设置该家庭的个人必须先完成将其 Nest 账户迁移到 Google 账户的操作，然后您才能与 Home Assistant 建立连接。"}),`
`]}),`
`,(0,n.jsxs)(s.h4,{id:"症状错误-400redirect_uri_mismatch",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状错误-400redirect_uri_mismatch",children:"#"}),"症状：错误 400：redirect_uri_mismatch"]}),`
`,(0,n.jsxs)(s.h5,{id:"描述-2",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,n.jsxs)(s.p,{children:["此错误 ",(0,n.jsx)(s.em,{children:"错误 400：redirect_uri_mismatch"})," 意味着您的 OAuth Client ID 未配置为与 ",(0,n.jsx)(s.em,{children:"My Home Assistant"})," 回调 URL 匹配。自您最初设置以来，Home Assistant 的重定向 URL 行为可能已经发生了变化！"]}),`
`,(0,n.jsxs)(s.h5,{id:"解决方法-2",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,n.jsx)(s.p,{children:"对于使用默认配置的用户："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["错误消息中应显示重定向 URI ",(0,n.jsx)(s.code,{children:"https://my.home-assistant.io/redirect/oauth"}),"。如果错误消息中的 URL 不同，则说明您运行的是较旧版本的 Home Assistant，需要升级或手动禁用了 My Home Assistant（见下文）。"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/nest/redirect_uri_mismatch.png",alt:"Screenshot of success"})}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["返回 ",(0,n.jsx)(s.a,{href:"https://console.developers.google.com/apis/credentials",rel:"noopener noreferrer",target:"_blank",children:"API Console"})," 并选择您的 ",(0,n.jsx)(s.em,{children:"OAuth 2.0 Client ID"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["将 URL ",(0,n.jsx)(s.code,{children:"https://my.home-assistant.io/redirect/oauth"})," 添加到 ",(0,n.jsx)(s.em,{children:"Authorized redirect URIs"})," 列表中，点击 ",(0,n.jsx)(s.strong,{children:"Save"})," 并重新开始流程。"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/nest/redirect_uris_fix.png",alt:"Screenshot of success"})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["对于手动禁用了 ",(0,n.jsx)(s.em,{children:"My Home Assistant"})," 的用户："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["Google 应用严格的",(0,n.jsx)(s.a,{href:"https://developers.google.com/identity/protocols/oauth2/web-server#uri-validation",rel:"noopener noreferrer",target:"_blank",children:"重定向 URI 验证规则"}),"以确保您的登录凭据安全。实际上，这意味着您必须",(0,n.jsx)(s.em,{children:"通过 SSL"})," 和",(0,n.jsx)(s.em,{children:"公共顶级域名"}),"访问 Home Assistant。请参阅有关",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/securing/index.html",children:"安全保护"}),"的文档，并注意您实际上并不需要启用远程访问。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["如果您的安装中没有 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/my.html",children:"My Home Assistant"}),"，您可以使用 ",(0,n.jsx)(s.code,{children:"<HOME_ASSISTANT_URL>/auth/external/callback"})," 作为重定向 URI。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"<HOME_ASSISTANT_URL>"})," 必须与配置/身份验证过程中使用的相同。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h4,{id:"症状出现问题如果问题仍然存在请联系此应用的开发者",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状出现问题如果问题仍然存在请联系此应用的开发者",children:"#"}),"症状：出现问题：如果问题仍然存在，请联系此应用的开发者"]}),`
`,(0,n.jsxs)(s.h5,{id:"描述-3",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-3",children:"#"}),"描述"]}),`
`,(0,n.jsx)(s.p,{children:"这通常意味着您使用了错误类型的凭据，或者账户之间的凭据混淆了。"}),`
`,(0,n.jsxs)(s.h5,{id:"解决方法-3",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-3",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.p,{children:["请确保 ",(0,n.jsx)(s.a,{href:"https://console.developers.google.com/apis/credentials",rel:"noopener noreferrer",target:"_blank",children:"Google Cloud Console"})," 中的凭据是按照上述说明创建的 ",(0,n.jsx)(s.em,{children:"Web Application"})," 凭据。如果您在当前浏览器会话中登录了多个 Google 账户，Google 在切换页面时可能会默认使用第一个登录的账户。为避免这种情况，请退出其他账户，或使用仅登录所需 Google 账户的隐私/无痕浏览器窗口。"]}),`
`,(0,n.jsxs)(s.h4,{id:"症状出现问题请在几分钟后重试",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状出现问题请在几分钟后重试",children:"#"}),"症状：出现问题，请在几分钟后重试"]}),`
`,(0,n.jsxs)(s.h5,{id:"描述-4",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-4",children:"#"}),"描述"]}),`
`,(0,n.jsxs)(s.p,{children:["根据 Google 的",(0,n.jsx)(s.a,{href:"https://developers.google.com/nest/device-access/reference/errors/pcm",rel:"noopener noreferrer",target:"_blank",children:"合作伙伴连接管理器错误参考"}),"，此错误涵盖了合作伙伴连接中所有其他未记录的内部错误。导致此错误的问题之一是 Nest 应用和 Google Home 应用之间的同步问题。"]}),`
`,(0,n.jsxs)(s.h5,{id:"解决方法-4",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-4",children:"#"}),"解决方法"]}),`
`,(0,n.jsx)(s.p,{children:"确认您的 Nest 设备在 Google Home 应用和 Nest 应用中的同一个家庭下可见。如果在 Google Home 中缺失，请在 Nest 应用中创建一个新的虚拟家庭，这会触发同步过程。（这是 Google 支持团队推荐的解决方法）。一旦 Nest 设备在 Google Home 应用中可见，即可删除该虚拟条目。"}),`
`,(0,n.jsxs)(s.h4,{id:"症状错误-403access_denied-或-访问被阻止home-assistantio-尚未完成-google-的验证流程",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状错误-403access_denied-或-访问被阻止home-assistantio-尚未完成-google-的验证流程",children:"#"}),"症状：错误 403：access_denied 或 访问被阻止：home-assistant.io 尚未完成 Google 的验证流程"]}),`
`,(0,n.jsxs)(s.h5,{id:"描述-5",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-5",children:"#"}),"描述"]}),`
`,(0,n.jsxs)(s.p,{children:["错误 ",(0,n.jsx)(s.em,{children:"错误 403：access_denied"})," 意味着 OAuth 同意屏幕可能配置有误，原因可能是它不允许访问您的 Google 账户，或者您输入了触发 Google 验证流程的额外信息。当您向品牌页面添加额外信息时，Google 会要求进行验证。"]}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-5",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-5",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.p,{children:["访问 OAuth ",(0,n.jsx)(s.a,{href:"https://console.cloud.google.com/auth/verification",rel:"noopener noreferrer",target:"_blank",children:"验证中心"}),"并确认 ",(0,n.jsx)(s.em,{children:"Verification Status"})," 为 ",(0,n.jsx)(s.em,{children:"Verification not required"}),"。如果需要验证："]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://console.cloud.google.com/auth/branding",rel:"noopener noreferrer",target:"_blank",children:"品牌信息"})," 页面。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"删除不需要的多余字段并保存。请参阅上方的设置说明，确保不要输入额外的字段。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["删除应用徽标以及上方设置说明中未列出的任何字段，然后选择",(0,n.jsx)(s.strong,{children:"保存"}),"。保留应用主页、隐私政策链接和已获授权的网域，因为 Google 在发布应用时需要这些信息。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["在左侧边栏中，选择",(0,n.jsx)(s.strong,{children:"品牌信息"}),"。填写必填字段："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"应用名称"}),"：输入一个名称（例如 Home Assistant）。该名称会在 OAuth 登录流程中显示。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"用户支持电子邮件"}),"：选择您的 Google 账户电子邮箱。"]}),`
`,(0,n.jsxs)(s.li,{children:["在",(0,n.jsx)(s.strong,{children:"应用网域"}),"下，为",(0,n.jsx)(s.strong,{children:"应用主页"}),"输入 ",(0,n.jsx)(s.code,{children:"https://home-assistant.io"}),"，为",(0,n.jsx)(s.strong,{children:"应用隐私政策链接"}),"输入 ",(0,n.jsx)(s.code,{children:"https://home-assistant.io/privacy"}),"。在发布应用之前，Google 要求提供这两项。"]}),`
`,(0,n.jsxs)(s.li,{children:["在",(0,n.jsx)(s.strong,{children:"已获授权的网域"}),"下，选择",(0,n.jsx)(s.strong,{children:"添加网域"}),"并输入 ",(0,n.jsx)(s.code,{children:"home-assistant.io"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"开发者联系电子邮件"}),"：在开发者联系信息下输入您的电子邮箱地址。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["将",(0,n.jsx)(s.strong,{children:"应用徽标"}),"留空，因为上传徽标会触发 Google 的验证流程。",(0,n.jsx)(s.strong,{children:"应用服务条款"}),"为可选项。选择",(0,n.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"此外，您需要按照以下步骤确保受众（Audience）配置正确："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["访问 OAuth ",(0,n.jsx)(s.a,{href:"https://console.cloud.google.com/auth/audience",rel:"noopener noreferrer",target:"_blank",children:"受众"})," 页面。"]}),`
`,(0,n.jsxs)(s.li,{children:["确保账户设置为",(0,n.jsx)(s.em,{children:"正式版（In production）"}),"。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"现在您可以重复集成设置和账户关联步骤。"}),`
`,(0,n.jsxs)(s.h4,{id:"症状错误invalid_client-no-application-name",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状错误invalid_client-no-application-name",children:"#"}),"症状：错误：invalid_client no application name"]}),`
`,(0,n.jsxs)(s.h5,{id:"描述-6",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-6",children:"#"}),"描述"]}),`
`,(0,n.jsxs)(s.p,{children:["错误 ",(0,n.jsx)(s.em,{children:"Error: invalid_client no application name"})," 表示该项目的 OAuth 同意屏幕尚未完全配置，需要补充更多信息。"]}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-6",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-6",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.p,{children:["访问 ",(0,n.jsx)(s.a,{href:"https://console.developers.google.com/apis/credentials/consent",rel:"noopener noreferrer",target:"_blank",children:"OAuth 同意屏幕"}),"，填写必填字段（应用名称、支持电子邮件、应用主页、应用隐私政策链接、已获授权的网域、开发者电子邮箱），其余保持默认设置。"]}),`
`,(0,n.jsxs)(s.h3,{id:"找不到设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#找不到设备",children:"#"}),"找不到设备"]}),`
`,(0,n.jsxs)(s.h4,{id:"症状设备未出现在-home-assistant-中",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设备未出现在-home-assistant-中",children:"#"}),"症状：设备未出现在 Home Assistant 中"]}),`
`,(0,n.jsxs)(s.h5,{id:"描述-7",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-7",children:"#"}),"描述"]}),`
`,(0,n.jsx)(s.p,{children:"这通常意味着 Home Assistant 无法访问该设备，因为 SDM API 未返回该设备。"}),`
`,(0,n.jsxs)(s.h5,{id:"解决方法-7",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-7",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.p,{children:["您可以在 Nest ",(0,n.jsx)(s.a,{href:"https://nestservices.google.com/partnerconnections",rel:"noopener noreferrer",target:"_blank",children:"合作伙伴连接管理器"})," 中管理与 Home Assistant 共享的设备和权限。Home Assistant 会自动更新以反映您所做的任何更改。更多详情，请参阅 ",(0,n.jsx)(s.a,{href:"https://developers.google.com/nest/device-access/authorize#modify_account_permissions",rel:"noopener noreferrer",target:"_blank",children:"SDM API 故障排除"})," 文档。"]}),`
`,(0,n.jsxs)(s.h4,{id:"症状温控器未出现在-home-assistant-中或不可用",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状温控器未出现在-home-assistant-中或不可用",children:"#"}),"症状：温控器未出现在 Home Assistant 中或不可用"]}),`
`,(0,n.jsx)(s.p,{children:"有报告称，由于 SDM API 中的错误，温控器可能不会出现或不可用。让 API 恢复工作的一个常见解决方法是尝试以下步骤："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["重启温控器设备。更多详情，请参阅",(0,n.jsx)(s.a,{href:"https://support.google.com/googlenest/answer/9247296",rel:"noopener noreferrer",target:"_blank",children:"如何重启或重置 Nest 温控器"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在官方 Nest 应用或 ",(0,n.jsx)(s.a,{href:"https://home.nest.com",rel:"noopener noreferrer",target:"_blank",children:"https://home.nest.com"})," 上：将温控器移动到另一个房间或虚拟/临时房间。"]}),`
`,(0,n.jsx)(s.li,{children:"Home Assistant 会自动更新以反映您所做的任何更改，并会发现 API 中出现的新设备。"}),`
`]}),`
`,(0,n.jsxs)(s.h4,{id:"症状api-被禁用时设备不出现",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状api-被禁用时设备不出现",children:"#"}),"症状：API 被禁用时设备不出现"]}),`
`,(0,n.jsxs)(s.h5,{id:"描述-8",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-8",children:"#"}),"描述"]}),`
`,(0,n.jsx)(s.p,{children:"当 SDM API 被禁用时，它可能不会为已授权的账户返回设备。"}),`
`,(0,n.jsxs)(s.h5,{id:"解决方法-8",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-8",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.p,{children:["请仔细检查 GCP 配置是否正确，并",(0,n.jsx)(s.a,{href:"https://developers.google.com/nest/device-access/get-started#set_up_google_cloud_platform",rel:"noopener noreferrer",target:"_blank",children:"启用 API"}),"，然后在 OAuth 设置流程中授权至少一台设备。如果在此处遇到问题，您可能需要按照 Google 的说明操作，并直接对 API 发出命令，直到成功获取设备。"]}),`
`,(0,n.jsxs)(s.h3,{id:"身份验证问题",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#身份验证问题",children:"#"}),"身份验证问题"]}),`
`,(0,n.jsxs)(s.h4,{id:"症状经常需要重新进行身份验证",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状经常需要重新进行身份验证",children:"#"}),"症状：经常需要重新进行身份验证"]}),`
`,(0,n.jsxs)(s.h5,{id:"描述-9",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-9",children:"#"}),"描述"]}),`
`,(0,n.jsx)(s.p,{children:"您可能会被要求比预期更频繁地重新进行身份验证，例如每 7 天一次。这意味着 OAuth 同意屏幕配置有误，或者您的身份验证令牌因其他原因被 Google 撤销。"}),`
`,(0,n.jsxs)(s.h5,{id:"解决方法-9",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-9",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["最可能的原因是 ",(0,n.jsx)(s.em,{children:"OAuth 同意屏幕"})," 默认设置为",(0,n.jsx)(s.em,{children:"测试（Testing）"}),"，这会使令牌在 7 天后过期。"]}),`
`,(0,n.jsxs)(s.li,{children:["按照上述步骤将其设置为",(0,n.jsx)(s.em,{children:"正式版（Production）"}),"以解决此问题，并再次重新授权您的集成以获取新令牌。"]}),`
`,(0,n.jsxs)(s.li,{children:["您也可能会看到错误消息 ",(0,n.jsx)(s.em,{children:"invalid_grant: Token has been expired or revoked"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["有关令牌可能过期的更多原因，请参阅 ",(0,n.jsx)(s.a,{href:"https://developers.google.com/identity/protocols/oauth2#expiration",rel:"noopener noreferrer",target:"_blank",children:"Google Identity: Refresh token expiration"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"集成设置失败",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成设置失败",children:"#"}),"集成设置失败"]}),`
`,(0,n.jsxs)(s.h4,{id:"症状配置错误无法创建订阅者未找到-subscriptionname",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状配置错误无法创建订阅者未找到-subscriptionname",children:"#"}),"症状：配置错误：无法创建订阅者，未找到 ",(0,n.jsx)(s.code,{children:"subscription/name"})]}),`
`,(0,n.jsxs)(s.h5,{id:"描述-10",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-10",children:"#"}),"描述"]}),`
`,(0,n.jsxs)(s.p,{children:["集成启动失败，因为它尝试使用一个在您的 Google 账户中未找到的订阅名称来创建订阅者。默认情况下，Google pub/sub 订阅在 31 天不活动后会被删除（",(0,n.jsx)(s.a,{href:"https://cloud.google.com/knowledge/kb/pub-sub-subscriptions-disappeared-without-any-deletion-logs-000004170",rel:"noopener noreferrer",target:"_blank",children:"参考"}),"）。如果发生这种情况，集成将失败，您会在 Home Assistant 日志中看到上述日志行。"]}),`
`,(0,n.jsxs)(s.h5,{id:"解决方法-10",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-10",children:"#"}),"解决方法"]}),`
`,(0,n.jsx)(s.p,{children:"要修复订阅者："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://console.nest.google.com/device-access/project-list",rel:"noopener noreferrer",target:"_blank",children:"Device Access 控制台"}),"，确认 Pub/Sub 主题已启用。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 Home Assistant 中，前往 ",(0,n.jsxs)(s.strong,{children:[(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," > Nest"]}),"，打开集成条目菜单，选择",(0,n.jsx)(s.strong,{children:"重新配置"}),"以选择或创建 Pub/Sub 主题和订阅。"]}),`
`,(0,n.jsxs)(s.li,{children:["（可选）为防止将来过期，请前往您的 ",(0,n.jsx)(s.a,{href:"https://console.cloud.google.com/cloudpubsub/subscription/list",rel:"noopener noreferrer",target:"_blank",children:"Google Cloud Console Pub/Sub 订阅页面"}),"，编辑由 Nest 创建的 Pub/Sub 订阅，使其默认不过期。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"nest-集成数据问题",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#nest-集成数据问题",children:"#"}),"Nest 集成数据问题"]}),`
`,(0,n.jsxs)(s.h4,{id:"症状未收到摄像头移动和人员事件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状未收到摄像头移动和人员事件",children:"#"}),"症状：未收到摄像头移动和人员事件"]}),`
`,(0,n.jsx)(s.p,{children:"Nest 集成订阅一个 Google Pub/sub 订阅以监听摄像头移动或人员事件。Google Home 应用中的设置也控制着发布哪些事件，因此如果设置不当，您可能无法收到事件。"}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-11",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-11",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["确认您已允许 Home Assistant 访问摄像头视频流，并且权限已在",(0,n.jsx)(s.a,{href:"https://nestservices.google.com/partnerconnections",rel:"noopener noreferrer",target:"_blank",children:"合作伙伴连接管理器"}),"中正确设置。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果您仍然没有看到事件，可能需要调整 Google Home 应用的设置。详情请参阅 ",(0,n.jsx)(s.a,{href:"#google-home-app-notification-settings",children:"Google Home 应用通知设置"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h4,{id:"症状设备未收到更新的信息",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设备未收到更新的信息",children:"#"}),"症状：设备未收到更新的信息"]}),`
`,(0,n.jsxs)(s.h5,{id:"描述-11",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-11",children:"#"}),"描述"]}),`
`,(0,n.jsx)(s.p,{children:"您可能会发现 Google Home 中的更改意外地未反映在 Home Assistant 中。Nest 集成订阅来自 Google Pub/sub 订阅的更新，信息过时的问题通常表明订阅者配置存在问题。"}),`
`,(0,n.jsx)(s.p,{children:"在一切配置正确的情况下，传感器或温控器温度设定点等内容的更改应立即发布到主题，并由 Home Assistant 订阅者接收。"}),`
`,(0,n.jsxs)(s.h5,{id:"解决方法-12",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-12",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["要了解有关 Google Pub/Sub 工作原理的更多信息，请参阅",(0,n.jsx)(s.a,{href:"https://cloud.google.com/pubsub/docs/pull#pull-workflow",rel:"noopener noreferrer",target:"_blank",children:"拉取订阅工作流文档"}),"。以下部分中的步骤将："]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"验证 Nest Device Access 控制台是否已配置用于发布消息的 Pub/Sub 主题"}),`
`,(0,n.jsx)(s.li,{children:"（可选）验证主题消息发布。这些步骤适用于某些主题配置。"}),`
`,(0,n.jsx)(s.li,{children:"验证 Pub/Sub 订阅消息路由"}),`
`,(0,n.jsx)(s.li,{children:"验证 Home Assistant 是否正在 Pub/Sub 订阅上接收消息"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.strong,{children:"验证 Nest Device Access 控制台配置"})}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["访问 ",(0,n.jsx)(s.a,{href:"https://console.nest.google.com/device-access/project-list",rel:"noopener noreferrer",target:"_blank",children:"Device Access 控制台"})]}),`
`,(0,n.jsx)(s.li,{children:"点击 Home Assistant 设备访问项目"}),`
`,(0,n.jsxs)(s.li,{children:["验证 ",(0,n.jsx)(s.em,{children:"Pub/Sub 主题"})," 是否为",(0,n.jsx)(s.em,{children:"已启用"}),"。如果不是，请按照集成配置说明操作。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Pub/Sub 主题以 ",(0,n.jsx)(s.code,{children:"projects/<your cloud project>/topics/home-assistant-"})," 开头，则您使用的是由 Home Assistant 创建的主题。您可以按照下一部分中的步骤验证该主题。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Pub/Sub 主题以 ",(0,n.jsx)(s.code,{children:"projects/sdm-prod/topics"})," 开头，则您使用的是旧版 Google 托管的主题。Google 将于 2026 年 11 月 30 日停止向这些主题发布事件。要进行迁移，请前往 ",(0,n.jsxs)(s.strong,{children:[(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," > Nest"]}),"，打开集成条目菜单，选择",(0,n.jsx)(s.strong,{children:"重新配置"}),"。选择",(0,n.jsx)(s.strong,{children:"创建新主题"}),"（或选择您的 Google Cloud 项目中的现有主题），然后按照屏幕上的说明禁用旧主题，并在创建新订阅之前在 Device Access 控制台中启用新主题的事件。更多信息，请参阅 Google 的",(0,n.jsx)(s.a,{href:"https://developers.google.com/nest/device-access/subscribe-to-events#enable_events",rel:"noopener noreferrer",target:"_blank",children:"事件迁移说明"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.strong,{children:"（可选）验证主题消息发布。"})}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["访问 Pub/Sub 主题的 ",(0,n.jsx)(s.a,{href:"https://console.cloud.google.com/cloudpubsub/topic/list",rel:"noopener noreferrer",target:"_blank",children:"Cloud Console"})]}),`
`,(0,n.jsx)(s.li,{children:"点击与 Device Access 控制台配置匹配的 Home Assistant 主题 ID。"}),`
`,(0,n.jsxs)(s.li,{children:["查看",(0,n.jsx)(s.em,{children:"订阅"}),"标签页，确认存在一个订阅 ID。这将在下一部分中进行验证。"]}),`
`,(0,n.jsxs)(s.li,{children:["点击",(0,n.jsx)(s.em,{children:"指标"}),"标签页，将缩放设置为",(0,n.jsx)(s.em,{children:"6 小时"}),"或",(0,n.jsx)(s.em,{children:"1 天"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["查看",(0,n.jsx)(s.em,{children:"已发布消息数"}),`。这统计的是设备发布到主题的消息。如果消息数量与您的预期不符，则表明：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"设备连接到 Google 时出现问题：验证该设备在 Google Home 应用中是否正常工作。"}),`
`,(0,n.jsxs)(s.li,{children:["SDM API 存在问题：这需要 ",(0,n.jsx)(s.a,{href:"https://developers.google.com/nest/device-access/support",rel:"noopener noreferrer",target:"_blank",children:"Device Access 支持"})," 来诊断或解决。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.strong,{children:"验证 Pub/Sub 订阅消息路由"})}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["访问 Pub/Sub 订阅的 ",(0,n.jsx)(s.a,{href:"https://console.cloud.google.com/cloudpubsub/subscription/list",rel:"noopener noreferrer",target:"_blank",children:"Cloud Console"})]}),`
`,(0,n.jsx)(s.li,{children:"点击 Home Assistant 订阅 ID"}),`
`,(0,n.jsxs)(s.li,{children:["确认",(0,n.jsx)(s.em,{children:"主题名称"}),"与上方 Nest Device Access 控制台中的相同。"]}),`
`,(0,n.jsxs)(s.li,{children:["查看底部面板中的",(0,n.jsx)(s.em,{children:"指标"}),"标签页，其中包括："]}),`
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.em,{children:"投递指标"}),"：",(0,n.jsx)(s.em,{children:"发布消息数"}),"显示发布到主题并路由到订阅的消息。您可能需要向下滚动才能看到此内容。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.em,{children:"最旧未确认消息的存续时间"}),"显示 Home Assistant nest 集成未完全接收的消息。有关诊断此问题，请参阅下一部分。"]}),`
`]}),`
`,(0,n.jsxs)(s.ol,{start:"5",children:[`
`,(0,n.jsxs)(s.li,{children:["点击",(0,n.jsx)(s.em,{children:"消息"}),"标签页"]}),`
`,(0,n.jsxs)(s.li,{children:["点击",(0,n.jsx)(s.em,{children:"拉取"}),"以查看在主题上发布的已接收消息的样本。这些对应于上一部分中通过",(0,n.jsx)(s.em,{children:"已发布消息数"}),"可选验证的消息。如果没有发布任何消息，则表明："]}),`
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["订阅配置错误：确认",(0,n.jsx)(s.em,{children:"主题 ID"})," 与 Device Access 控制台匹配。如果不匹配，请按照集成配置说明解决此问题。"]}),`
`,(0,n.jsx)(s.li,{children:"设备连接到 Google 时出现问题：验证该设备在 Google Home 应用中是否正常工作。"}),`
`,(0,n.jsxs)(s.li,{children:["SDM API 存在问题：这需要 ",(0,n.jsx)(s.a,{href:"https://developers.google.com/nest/device-access/support",rel:"noopener noreferrer",target:"_blank",children:"Device Access 支持"})," 来诊断或解决。"]}),`
`]}),`
`,(0,n.jsxs)(s.ol,{start:"7",children:[`
`,(0,n.jsxs)(s.li,{children:["点击某条已接收消息的箭头以",(0,n.jsx)(s.em,{children:"查看所有行内容"}),"，以便更轻松地查看已接收消息的完整内容。您可以确认消息包含您期望看到的信息，并与下一部分中 Home Assistant 接收到的消息相对应。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.strong,{children:"验证 Home Assistant 是否正在接收消息"})}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["为 Nest 集成启用调试日志。有关说明，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#debug-logs-and-diagnostics",children:"调试日志和诊断"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"查看原始日志"}),`
`,(0,n.jsx)(s.li,{children:"成功接收的事件消息将出现在调试日志中，类似于以下内容："}),`
`]}),`
`,(0,n.jsx)(s.details,{children:`
`})]}),`
`]}),`
`,(0,n.jsx)(s.summary,{children:"调试日志示例：收到 1 条消息"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"  2025-11-08 09:15:57.620 DEBUG (MainThread) [google_nest_sdm.streaming_manager] Received 1 messages"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"  2025-11-08 09:15:57.621 DEBUG (MainThread) [google_nest_sdm.event] EventMessage raw_data={'eventId': 'xxxxxx-yyyy-zzzz-aaaa', 'timestamp': '2025-11-08T17:15:56.470930Z', 'resourceUpdate': {'name': 'enterprises/...'}}"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"  2025-11-08 09:15:57.621 DEBUG (MainThread) [google_nest_sdm.device] Processing update xxxxxx-yyyy-zzzz-aaaa @ 2025-11-08 17:15:56.470930+00:00"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"  2025-11-08 09:15:57.621 DEBUG (MainThread) [google_nest_sdm.device] Trait update {'sdm.devices.traits.ThermostatMode': {'mode': 'COOL', 'availableModes': ['HEAT', 'COOL', 'HEATCOOL', 'OFF']}, 'sdm.devices.traits.ThermostatEco': {'availableModes': ['OFF', 'MANUAL_ECO'], 'mode': 'OFF', 'heatCelsius': 4.4444427, 'coolCelsius': 24.444443}, 'sdm.devices.traits.ThermostatTemperatureSetpoint': {'coolCelsius': 25.997345}, 'name': 'enterprises/<project id>/devices/<device_id>'}"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"  2025-11-08 09:17:14.406 DEBUG (MainThread) [google_nest_sdm.subscriber_client] Sending streaming pull request (acking 1 messages)"})})]})})}),`

`,(0,n.jsxs)(s.ol,{start:"4",children:[`
`,(0,n.jsxs)(s.li,{children:["订阅拉取请求是长时间运行的，并且每隔几分钟会重新连接一次。这是正常现象，您会看到类似 ",(0,n.jsx)(s.code,{children:"API error in streaming pull"})," 然后是 ",(0,n.jsx)(s.code,{children:"Event stream connection established"})," 的调试消息。",(0,n.jsx)(s.a,{href:"https://cloud.google.com/pubsub/docs/pull#pull-workflow",rel:"noopener noreferrer",target:"_blank",children:"拉取订阅工作流文档"}),"更详细地描述了其工作原理。以下调试日志表明订阅连接工作正常。"]}),`
`]}),`
  `,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"调试日志示例：事件流连接已建立"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"  2025-11-08 09:19:50.827 DEBUG (MainThread) [google_nest_sdm.subscriber_client] API error in streaming pull: 503 The service was unable to fulfill your request. Please try again. [code=8a75]"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"  2025-11-08 09:19:50.828 DEBUG (MainThread) [google_nest_sdm.streaming_manager] Disconnected from event stream: API error when streaming iterator: 503 The service was unable to fulfill your request. Please try again. [code=8a75]"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"  2025-11-08 09:19:50.830 DEBUG (MainThread) [google_nest_sdm.streaming_manager] Reconnecting stream in 10.0 seconds"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"  ..."})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"  2025-11-08 09:20:00.837 DEBUG (MainThread) [google_nest_sdm.subscriber_client] Sending streaming pull request for projects/<your cloud project>/subscriptions/home-assistant-prod"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"  ..."})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"  2025-11-08 09:20:01.004 DEBUG (MainThread) [google_nest_sdm.streaming_manager] Event stream connection established"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"  2025-11-08 09:20:01.004 DEBUG (MainThread) [google_nest_sdm.subscriber_client] Starting streaming iterator"})})]})})}),`
`]}),`
`,(0,n.jsxs)(s.ol,{start:"5",children:[`
`,(0,n.jsxs)(s.li,{children:["确认调试日志中 ",(0,n.jsx)(s.code,{children:"Sending streaming pull request"})," 消息里的订阅 ID 与上文在云控制台中验证的订阅 ID 相匹配。如果不匹配，请按照集成配置说明解决此问题。"]}),`
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"在报告 Nest 集成的问题时，请包含诸如设备发布的消息以及调试日志中的详细信息。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
`,(0,n.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"设备"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集线器"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"服务"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["要确认，请选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(s.strong,{children:"移除"}),"或",(0,n.jsx)(s.strong,{children:"保留"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"删除集成后，您可能还希望移除在设置过程中添加到 Google 账户中的未使用信息。有关如何查找 OAuth 凭据和 Device Access 项目的配置位置，请参阅集成配置说明。"})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(t,{...e})}):t(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fnest.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"气候",text:"气候",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"摄像头",text:"摄像头",depth:2},{id:"事件",text:"事件",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"设备触发器",text:"设备触发器",depth:2},{id:"google-home-应用通知设置",text:"Google Home 应用通知设置",depth:2},{id:"媒体来源",text:"媒体来源",depth:2},{id:"媒体附件",text:"媒体附件",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"google-账户类型",text:"Google 账户类型",depth:3},{id:"google-高级保护计划",text:"Google 高级保护计划",depth:3},{id:"google-home-应用迁移与摄像头",text:"Google Home 应用迁移与摄像头",depth:3},{id:"部分支持的温度传感器",text:"部分支持的温度传感器",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"无法关联-google-账户",text:"无法关联 Google 账户",depth:3},{id:"症状无法关联到-project-name如果问题仍然存在请联系-project-name",text:"症状：无法关联到 [Project Name]：如果问题仍然存在，请联系 [Project Name]",depth:4},{id:"症状无法访问合作伙伴信息或无法检索信息",text:"症状：无法访问合作伙伴信息或无法检索信息",depth:4},{id:"症状错误-400redirect_uri_mismatch",text:"症状：错误 400：redirect_uri_mismatch",depth:4},{id:"症状出现问题如果问题仍然存在请联系此应用的开发者",text:"症状：出现问题：如果问题仍然存在，请联系此应用的开发者",depth:4},{id:"症状出现问题请在几分钟后重试",text:"症状：出现问题，请在几分钟后重试",depth:4},{id:"症状错误-403access_denied-或-访问被阻止home-assistantio-尚未完成-google-的验证流程",text:"症状：错误 403：access_denied 或 访问被阻止：home-assistant.io 尚未完成 Google 的验证流程",depth:4},{id:"解决方法-5",text:"解决方法",depth:4},{id:"症状错误invalid_client-no-application-name",text:"症状：错误：invalid_client no application name",depth:4},{id:"解决方法-6",text:"解决方法",depth:4},{id:"找不到设备",text:"找不到设备",depth:3},{id:"症状设备未出现在-home-assistant-中",text:"症状：设备未出现在 Home Assistant 中",depth:4},{id:"症状温控器未出现在-home-assistant-中或不可用",text:"症状：温控器未出现在 Home Assistant 中或不可用",depth:4},{id:"症状api-被禁用时设备不出现",text:"症状：API 被禁用时设备不出现",depth:4},{id:"身份验证问题",text:"身份验证问题",depth:3},{id:"症状经常需要重新进行身份验证",text:"症状：经常需要重新进行身份验证",depth:4},{id:"集成设置失败",text:"集成设置失败",depth:3},{id:"症状配置错误无法创建订阅者未找到-subscriptionname",text:"症状：配置错误：无法创建订阅者，未找到 `subscription/name`",depth:4},{id:"nest-集成数据问题",text:"Nest 集成数据问题",depth:3},{id:"症状未收到摄像头移动和人员事件",text:"症状：未收到摄像头移动和人员事件",depth:4},{id:"解决方法-11",text:"解决方法",depth:4},{id:"症状设备未收到更新的信息",text:"症状：设备未收到更新的信息",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Google Nest",headingTitle:"前提条件",frontmatter:{title:"Google Nest",ha_release:.7,ha_domain:"nest",ha_integration_type:"hub",ha_category:["Thermostats & heating","Cameras","Doorbells & intercoms"],ha_iot_class:"Cloud Push",ha_config_flow:!0,ha_codeowners:["@allenporter"],ha_platforms:["camera","climate","diagnostics","event","sensor"],description:"如何将 Nest 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何将 Nest 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:o})}}]);