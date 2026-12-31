"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["q3b"],{m7Q(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l"),l=i.r("A");function t(s){let e={a:"a",blockquote:"blockquote",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li","lite-youtube":"lite-youtube",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r.R(),...s.components},i=e["lite-youtube"];return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"google-assistant-sdk",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#google-assistant-sdk",children:"#"}),"Google Assistant SDK"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Google Assistant SDK"})," 集成 集成允许 Home Assistant 与 Google Assistant 交互。如果您想使用 Google Assistant（例如，通过手机或 Google Home 设备）来控制由 Home Assistant 管理的设备，那么您需要的是 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/google_assistant.html",children:"Google Home"})," 集成。"]}),`
`,(0,n.jsx)(e.p,{children:"此集成允许："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`向 Google Assistant 发送文本命令，以控制 Google Assistant 支持但 Home Assistant 不支持的设备。例如：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"开始扫地"}),`
`,(0,n.jsx)(e.li,{children:"在客厅电视上播放前门画面"}),`
`,(0,n.jsx)(e.li,{children:"关闭厨房电视"}),`
`,(0,n.jsx)(e.li,{children:"在卧室音箱上播放雨声"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`向 Google Assistant 音箱和显示屏广播消息，而不会中断音乐/视频播放。例如：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"咖啡好了"}),`
`,(0,n.jsx)(e.li,{children:"有人在前门"}),`
`,(0,n.jsx)(e.li,{children:"主卧检测到烟雾"}),`
`,(0,n.jsx)(e.li,{children:"主卫检测到漏水"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`在任何媒体播放器上播放 Google Assistant 对任意查询的语音回复。例如：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"讲个笑话"}),`
`,(0,n.jsx)(e.li,{children:"念一下 ABC"}),`
`,(0,n.jsx)(e.li,{children:"唱首生日快乐歌"}),`
`,(0,n.jsx)(e.li,{children:"大象怎么叫？"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["通过 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/conversation/index.html",children:"conversation"})," 集成，以文本或语音方式与 Google Assistant 对话。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(i,{videoid:"a-Is8GtLJCs",videotitle:"Controlling Google Home With Home Assistant!",posterquality:"maxresdefault"})}),`
`,(0,n.jsxs)(e.h2,{id:"前提条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(e.p,{children:[`您需要配置开发者凭据，以允许 Home Assistant 访问您的 Google 账户。
这些凭据与 `,(0,n.jsx)(e.a,{href:"/home-assistant/integrations/nest.html",children:"Nest"}),"、",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/google_sheets.html",children:"Google Sheets"}),"、",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/youtube.html",children:"YouTube"})," 和 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/google_mail.html",children:"Google Mail"})," 所需的凭据相同。"]}),`
`,(0,n.jsxs)(e.h3,{id:"场景-1您已有凭据",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#场景-1您已有凭据",children:"#"}),"场景 1：您已有凭据"]}),`
`,(0,n.jsx)(e.p,{children:"在这种情况下，您只需启用 API："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["转到 Google Cloud 控制台的 ",(0,n.jsx)(e.a,{href:"https://console.cloud.google.com/apis/library/embeddedassistant.googleapis.com",rel:"noopener noreferrer",target:"_blank",children:"Google Assistant API"})," 。"]}),`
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
`,(0,n.jsxs)(e.li,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://console.cloud.google.com/apis/library/embeddedassistant.googleapis.com",rel:"noopener noreferrer",target:"_blank",children:"Google Assistant API"})," ，然后选择",(0,n.jsx)(e.strong,{children:"启用"}),"。"]}),`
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
`,(0,n.jsx)(e.p,{children:"要将 Google Assistant SDK service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=google_assistant_sdk",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=google_assistant_sdk",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"Google Assistant SDK"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["接下来，集成设置会指导您输入",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html",children:"应用凭据（Application Credentials）"}),"（OAuth 客户端 ID 和客户端密钥），并授权 Home Assistant 访问您的 Google Assistant API。"]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"授权步骤"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"继续执行选择要授权账户的步骤。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["如果您的 Google 账户设置的语言不受 SDK 支持——可以通过 Google 认证界面以该语言本地化显示来发现——授权将会失败且没有明确的错误提示。在错误页面底部将语言更改为 SDK ",(0,n.jsx)(e.a,{href:"https://developers.google.com/assistant/sdk/reference/rpc/languages",rel:"noopener noreferrer",target:"_blank",children:"支持"}),"的语言，即可继续进入 Home Assistant 的链接页面。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(l.P,{type:"note",title:"Note",children:(0,n.jsx)(e.p,{children:`
您可能会收到一条消息，告知您该应用尚未通过验证，您需要确认后才能继续。`})}),`
`,(0,n.jsxs)(e.ol,{start:"3",children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["现在，您可以看到授权 Home Assistant 访问的详细内容，底部有两个选项。选择",(0,n.jsx)(e.strong,{children:"继续"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["页面此时会显示_是否将账户链接到 Home Assistant？",(0,n.jsx)(e.em,{children:"，并注明_您的实例 URL"}),"。如果不正确，请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/my.html",children:"My Home Assistant"}),"。如果一切正常，请选择",(0,n.jsx)(e.strong,{children:"链接账户"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"您可以关闭窗口，返回 Home Assistant，此时您应该会看到来自 Home Assistant 的_成功！_消息。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"启用个人结果面向高级用户",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#启用个人结果面向高级用户",children:"#"}),"启用个人结果（面向高级用户）"]}),`
`,(0,n.jsx)(e.p,{children:"本指南向您展示如何启用个人命令，例如“提醒我明天晚上 9 点倒垃圾”。"}),`
`,(0,n.jsx)(e.p,{children:"本指南仅适用于高级用户。它需要创建桌面应用的 OAuth 客户端 ID、在台式机或笔记本电脑上运行 Python 程序、将生成的凭据复制到您的 Home Assistant 配置文件中，并且很可能需要运行 Android 模拟器。"}),`
`,(0,n.jsxs)(e.h3,{id:"前提条件-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-1",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"已成功安装 Google Assistant 集成。"}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"创建凭据"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://console.cloud.google.com/apis/credentials",rel:"noopener noreferrer",target:"_blank",children:"Google Cloud 控制台 > 凭据"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"从左上角的下拉菜单中选择您之前创建的项目。"}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"创建凭据"}),"（位于屏幕顶部），然后选择 ",(0,n.jsx)(e.strong,{children:"OAuth 客户端 ID"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["将应用类型设置为",(0,n.jsx)(e.strong,{children:"桌面应用"}),"，并为这组凭据命名（例如“Home Assistant Desktop Credentials”）。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"创建"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 OAuth 客户端创建完成的界面中，选择",(0,n.jsx)(e.strong,{children:"下载 JSON"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["将下载的文件重命名为 ",(0,n.jsx)(e.code,{children:"client_secret.json"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"在您的 Windows、Linux 或 Mac 电脑上，如果尚未安装 Python，请先下载安装。"}),`
`,(0,n.jsxs)(e.li,{children:["打开终端（在 Windows 上，选择",(0,n.jsx)(e.strong,{children:"开始"}),"，然后输入 ",(0,n.jsx)(e.code,{children:"cmd"}),"）。"]}),`
`,(0,n.jsx)(e.li,{children:"在终端中，运行以下命令（最好在 Python 虚拟环境中）："}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.code,{children:"python -m pip install --upgrade google-auth-oauthlib[tool]"})}),`
`]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["在 Windows 下：",(0,n.jsx)(e.code,{children:"google-oauthlib-tool --scope https://www.googleapis.com/auth/assistant-sdk-prototype --scope https://www.googleapis.com/auth/gcm --save --client-secrets %userprofile%\\Downloads\\client_secret.json"})]}),`
`,(0,n.jsxs)(e.li,{children:["在 Linux 下：",(0,n.jsx)(e.code,{children:"google-oauthlib-tool --scope https://www.googleapis.com/auth/assistant-sdk-prototype --scope https://www.googleapis.com/auth/gcm --save --client-secrets ~/Downloads/client_secret.json"})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"结果"}),"：将打开一个浏览器窗口，要求您选择账户以继续访问您之前创建的云项目。"]}),`
`]}),`
`,(0,n.jsxs)(e.ol,{start:"12",children:[`
`,(0,n.jsx)(e.li,{children:"选择正确的账户后，勾选两个复选框："}),`
`]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"使用您的 Google Assistant：广泛访问您的 Google 账户"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"向您的 Android 设备发送信息"})}),`
`]}),`
`,(0,n.jsxs)(e.ol,{start:"13",children:[`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"继续"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"结果"}),"：如果一切成功，浏览器中会显示",(0,n.jsx)(e.strong,{children:"身份验证流程已完成。您可以关闭此窗口"}),"的消息。"]}),`
`,(0,n.jsxs)(e.li,{children:["在终端中，您将看到凭据保存的路径。例如：",(0,n.jsx)(e.code,{children:"credentials saved: C:\\Users\\user\\AppData\\Roaming\\google-oauthlib-tool\\credentials.json"})]}),`
`]}),`
`,(0,n.jsxs)(e.ol,{start:"14",children:[`
`,(0,n.jsxs)(e.li,{children:["在文本编辑器中打开 ",(0,n.jsx)(e.code,{children:"credentials.json"}),"。保持其打开状态，因为您需要从中复制多个值。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 Home Assistant 的文件编辑器中，打开 ",(0,n.jsx)(e.code,{children:"/homeassistant/.storage/application_credentials"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["找到 ",(0,n.jsx)(e.code,{children:"google_assistant_sdk"})," 的条目，并将 ",(0,n.jsx)(e.code,{children:"client_id"})," 和 ",(0,n.jsx)(e.code,{children:"client_secret"})," 修改为与 ",(0,n.jsx)(e.code,{children:"credentials.json"})," 中的一致。"]}),`
`,(0,n.jsx)(e.li,{children:"保存文件。"}),`
`]}),`
`,(0,n.jsxs)(e.ol,{start:"16",children:[`
`,(0,n.jsxs)(e.li,{children:["打开 ",(0,n.jsx)(e.code,{children:"/homeassistant/.storage/core.config_entries"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["找到 ",(0,n.jsx)(e.code,{children:"google_assistant_sdk"})," 的条目，并将 ",(0,n.jsx)(e.code,{children:"refresh_token"})," 修改为与 ",(0,n.jsx)(e.code,{children:"credentials.json"})," 中的一致。"]}),`
`,(0,n.jsx)(e.li,{children:"保存文件。"}),`
`]}),`
`,(0,n.jsxs)(e.ol,{start:"17",children:[`
`,(0,n.jsx)(e.li,{children:"重启 Home Assistant。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"启用个人结果"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，发出一个需要个人结果的查询，例如调用 ",(0,n.jsx)(e.code,{children:"google_assistant_sdk.send_text_command"})," 并设置 ",(0,n.jsx)(e.code,{children:'command: "what is my name"'}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在您的手机上，您应该会收到一条通知：",(0,n.jsx)(e.strong,{children:"允许个人回答"})," ",(0,n.jsx)(e.strong,{children:"允许 Google Assistant 回答您关于日历、行程等的问题"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["请勿点击",(0,n.jsx)(e.strong,{children:"允许"}),"（在您输入设备名称之前它不会生效）。相反，请点击通知文本。"]}),`
`,(0,n.jsx)(e.li,{children:"如果应用没有打开，您需要在运行 Android 12 的设备上重试。如果您没有这样的设备，可以使用 Android 模拟器。"}),`
`,(0,n.jsxs)(e.li,{children:["点击",(0,n.jsx)(e.strong,{children:"设备名称"}),"，输入任意设备名称（例如 Home Assistant），然后点击",(0,n.jsx)(e.strong,{children:"确定"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["只有在设备名称非空之后，才启用",(0,n.jsx)(e.strong,{children:"个人结果"}),"旁边的复选框。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"故障排除",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(e.p,{children:["如果您的凭据出现错误，可以在",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html",children:"应用凭据（Application Credentials）"}),"用户界面中删除它们。"]}),`
`,(0,n.jsx)(e.p,{children:"如果命令不起作用，请尝试删除多余的词语，例如“the”。例如，使用“play rain sounds on bedroom speaker”而不是“play rain sounds on the bedroom speaker”。"}),`
`,(0,n.jsxs)(e.p,{children:["如果针对特定设备的命令（例如将摄像头画面投屏到 Google TV）失败，您可能需要在该设备本身上启用“个人结果”。例如，在 Google TV 或 Chromecast with Google TV 上，此设置可能位于 ",(0,n.jsx)(e.code,{children:"Settings > Privacy > Google Assistant > Personal Results"})," 下。除了在 Google Home 应用中启用之外，可能还需要在此处启用。"]}),`
`,(0,n.jsx)(e.p,{children:"如果广播不起作用，请确保：音箱未处于勿扰模式，并且 Home Assistant 服务器与音箱处于同一网络中。"}),`
`,(0,n.jsxs)(e.p,{children:["检查集成是否正常工作的最简单方法是查看 ",(0,n.jsx)(e.a,{href:"https://myactivity.google.com/myactivity",rel:"noopener noreferrer",target:"_blank",children:"My Google Activity"})," 中发出的命令及其响应。"]}),`
`,(0,n.jsxs)(e.h2,{id:"限制已知问题",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#限制已知问题",children:"#"}),"限制/已知问题"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Google Assistant SDK API 不再返回文本响应。"}),"所有响应现在都以音频形式提供。如果您未提供 ",(0,n.jsx)(e.code,{children:"media_player"})," 实体（entity），您将不会收到来自集成的任何反馈。"]}),`
`,(0,n.jsx)(e.li,{children:"不支持多个 Google 账户。"}),`
`,(0,n.jsxs)(e.li,{children:["如果您在 ",(0,n.jsx)(e.a,{href:"https://myactivity.google.com/myactivity",rel:"noopener noreferrer",target:"_blank",children:"My Google Activity"})," 中看到了发出的命令，说明集成工作正常。如果命令没有产生预期结果，请不要在 Home Assistant Core 项目或",(0,n.jsx)(e.a,{href:"https://github.com/tronikos/gassist_text",rel:"noopener noreferrer",target:"_blank",children:"底层库"}),"中提交 issue。您应该直接向 Google ",(0,n.jsx)(e.a,{href:"https://github.com/googlesamples/assistant-sdk-python/issues",rel:"noopener noreferrer",target:"_blank",children:"报告问题"}),`。已知的 Google Assistant API 问题示例：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"媒体播放命令（播放新闻、播放播客、播放白噪音或播放雨声除外）不起作用。"}),`
`,(0,n.jsx)(e.li,{children:"例程（Routines）不起作用。"}),`
`,(0,n.jsxs)(e.li,{children:["使用 ",(0,n.jsx)(e.code,{children:"assistant.event.OkGoogle"})," 作为启动器的 Google Assistant 自动化（automation）无法被触发。"]}),`
`,(0,n.jsx)(e.li,{children:"向特定房间广播对于非英语语言通常不起作用。"}),`
`,(0,n.jsx)(e.li,{children:"需要通过声纹匹配验证您身份的命令不起作用。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"配置-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置-1",children:"#"}),"配置"]}),`
`,(0,n.jsxs)(e.p,{children:["在配置页面上，您可以设置与 Google Assistant 交互的语言代码。如果未配置，集成将根据 Home Assistant 配置的语言和国家/地区自动选择一种。支持的语言列表见",(0,n.jsx)(e.a,{href:"https://developers.google.com/assistant/sdk/reference/rpc/languages",rel:"noopener noreferrer",target:"_blank",children:"此处"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"动作列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"广播消息",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#广播消息",children:"#"}),"广播消息"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"notify.google_assistant_sdk"})," 动作（action）允许您向 Google Assistant 音箱和显示屏广播消息，而不会中断音乐/视频播放。"]}),`























`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"数据属性"}),(0,n.jsx)(e.th,{children:"可选"}),(0,n.jsx)(e.th,{children:"描述"}),(0,n.jsx)(e.th,{children:"示例"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"message"})}),(0,n.jsx)(e.td,{children:"否"}),(0,n.jsx)(e.td,{children:"要广播的消息。"}),(0,n.jsx)(e.td,{children:"someone is at the front door"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"target"})}),(0,n.jsx)(e.td,{children:"是"}),(0,n.jsx)(e.td,{children:"房间（在 Google Assistant 中）"}),(0,n.jsx)(e.td,{children:"bedroom"})]})]})]}),`
`,(0,n.jsx)(e.p,{children:"向所有音箱广播的示例："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.google_assistant_sdk"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  message"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time for dinner"})]})]})})}),`
`,(0,n.jsx)(e.p,{children:"向所选房间中的音箱广播的示例："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.google_assistant_sdk"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  message"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time for dinner"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  target"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"bedroom"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"basement"})]})]})})}),`
`,(0,n.jsxs)(e.h2,{id:"对话代理",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#对话代理",children:"#"}),"对话代理"]}),`
`,(0,n.jsxs)(e.p,{children:[`您可以添加一个对话代理（conversation agent）设置为“Google Assistant SDK”的助手。
请参阅`,(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/voice_remote_local_assistant/index.html",children:"此处"}),`的设置助手部分。
然后，您可以通过点击仪表盘右上角的 Assist 图标与 Google Assistant 对话：`]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/integrations/google_assistant_sdk/conversation.png",alt:"Screenshot Conversation"})}),`
`,(0,n.jsxs)(e.p,{children:["或者通过调用 ",(0,n.jsx)(e.code,{children:"conversation.process"})," 动作。"]}),`
`,(0,n.jsxs)(e.p,{children:["注意：由于 Google Assistant API 中的一个缺陷，并非所有响应都包含文本，尤其是家居控制命令，例如打开灯。这些将显示为 ",(0,n.jsx)(e.code,{children:"<empty response>"}),"。对于这些情况，Google Assistant 以 HTML 格式响应，而 Home Assistant 集成",(0,n.jsx)(e.a,{href:"https://github.com/home-assistant/architecture/blob/master/adr/0004-webscraping.md",rel:"noopener noreferrer",target:"_blank",children:"不允许"}),"解析 HTML。"]}),`
`,(0,n.jsxs)(e.h2,{id:"移除集成",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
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
`]}),`
`,(0,n.jsxs)(e.p,{children:["如果您保留了应用凭据，之后想使用不同的 OAuth 客户端 ID 和客户端密钥，请在再次添加集成之前删除这些应用凭据。相关步骤请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]})]})}function o(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(t,{...s})}):t(s)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fgoogle_assistant_sdk.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"场景-1您已有凭据",text:"场景 1：您已有凭据",depth:3},{id:"场景-2您尚未设置凭据",text:"场景 2：您尚未设置凭据",depth:3},{id:"配置",text:"配置",depth:2},{id:"启用个人结果面向高级用户",text:"启用个人结果（面向高级用户）",depth:2},{id:"前提条件-1",text:"前提条件",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"限制已知问题",text:"限制/已知问题",depth:2},{id:"配置-1",text:"配置",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"广播消息",text:"广播消息",depth:2},{id:"对话代理",text:"对话代理",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Google Assistant SDK",headingTitle:"Google Assistant SDK",frontmatter:{title:"Google Assistant SDK",ha_release:2023.1,ha_domain:"google_assistant_sdk",api:"Google Assistant API",api_link:"https://console.cloud.google.com/apis/library/embeddedassistant.googleapis.com",ha_integration_type:"service",ha_category:["Voice assistants"],ha_iot_class:"Cloud Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@tronikos"],ha_platforms:["conversation","diagnostics","notify"],description:"关于如何在 Home Assistant 中使用 Google Assistant SDK 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中使用 Google Assistant SDK 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:o})}}]);