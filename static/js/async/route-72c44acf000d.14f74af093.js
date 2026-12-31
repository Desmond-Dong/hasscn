"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["jzm"],{Qn2(e,s,n){n.N(s);var r=n.r("X1"),i=n.r("l"),l=n.r("A");function o(e){let s={a:"a",code:"code",details:"details",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Google Home"})," 集成 集成允许您通过手机、平板电脑或 Google Nest 设备上的 Google Home 控制 Home Assistant 设备。"]}),`
`,(0,r.jsxs)(s.p,{children:["如果您想向 Google Assistant 发送命令以控制 Google Assistant 支持但 Home Assistant 不支持的设备，或者在不中断音乐/视频播放的情况下向 Google Assistant 扬声器和显示屏广播消息，请查看 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/google_assistant_sdk.html",children:"Google Assistant SDK"})," 集成。"]}),`
`,(0,r.jsxs)(s.h2,{id:"通过-home-assistant-link-自动设置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通过-home-assistant-link-自动设置",children:"#"}),"通过 Home Assistant Link 自动设置"]}),`
`,(0,r.jsxs)(s.p,{children:["借助 ",(0,r.jsx)(s.a,{href:"https://www.home-assistant.io/link/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Link"}),"，您只需简单几步点击即可将 Home Assistant 实例连接到 Google Home。使用 Home Assistant Link，您无需处理动态 DNS、SSL 证书或在路由器上开放端口。只需通过用户界面登录，即可建立与云的安全连接。Home Assistant Link 在 30 天免费试用后需要付费订阅。"]}),`
`,(0,r.jsxs)(s.p,{children:["Home Assistant Link 用户的文档可在",(0,r.jsx)(s.a,{href:"https://www.nabucasa.com/config/google_assistant/",rel:"noopener noreferrer",target:"_blank",children:"这里"}),"找到。"]}),`
`,(0,r.jsxs)(s.h2,{id:"手动设置如果您没有-home-assistant-link",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#手动设置如果您没有-home-assistant-link",children:"#"}),"手动设置（如果您没有 Home Assistant Link）"]}),`
`,(0,r.jsx)(s.p,{children:"由于 Google 要求 Assistant 应用（Assistant Apps）的设置方式，Google Home 集成（不使用 Home Assistant Link）比大多数集成需要更多的设置步骤。"}),`
`,(0,r.jsxs)(s.h3,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(s.p,{children:["要使用 Google Home，您的 Home Assistant 配置必须",(0,r.jsx)(s.a,{href:"/home-assistant/docs/configuration/remote/index.html",children:"可通过主机名和 SSL 证书从外部访问"}),"。"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"如果您尚未进行此配置，请在继续之前完成。"}),`
`,(0,r.jsx)(s.li,{children:"如果您为此进行了 DNS 更改，请确保预留完整的 48 小时让 DNS 更改传播，否则 Google 可能无法访问您的服务器。"}),`
`,(0,r.jsx)(s.li,{children:"一旦确认可以从家庭网络之外访问您的 Home Assistant，即可设置 Google 集成："}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"google-cloud-platform-配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#google-cloud-platform-配置",children:"#"}),"Google Cloud Platform 配置"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["在 ",(0,r.jsx)(s.a,{href:"https://console.home.google.com/projects",rel:"noopener noreferrer",target:"_blank",children:"Google Home Developer Console"})," 中创建一个新项目。"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"Create a Project"})]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.strong,{children:"Get started"})," 页面上，选择 ",(0,r.jsx)(s.strong,{children:"Create project"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["为您的项目命名并选择 ",(0,r.jsx)(s.strong,{children:"Create project"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.li,{children:"保存您的 Project ID（位于主项目名称下方），供下文使用。"}),`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"Add a Cloud-to-Cloud integration"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在右下角，选择 ",(0,r.jsx)(s.strong,{children:"Next: Develop"}),"，然后选择 ",(0,r.jsx)(s.strong,{children:"Next: Setup"}),"。"]}),`
`,(0,r.jsx)(s.li,{children:"选择所有适用的设备类型（您可以全选）。"}),`
`,(0,r.jsx)(s.li,{children:"创建一个 144 x 144 像素的应用图标并上传。"}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.strong,{children:"Account Linking"})," 下，在 ",(0,r.jsx)(s.strong,{children:"OAuth Client ID"})," 字段中输入 ",(0,r.jsx)(s.code,{children:"https://oauth-redirect.googleusercontent.com/r/[YOUR_PROJECT_ID]"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["将 ",(0,r.jsx)(s.code,{children:"[YOUR_PROJECT_ID]"})," 替换为上文的您的项目 ID。"]}),`
`,(0,r.jsxs)(s.li,{children:[`填写详细信息：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.strong,{children:"Client Secret"})," 字段中，添加任意字符串（不含特殊字符）。Home Assistant 不需要此字段。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.strong,{children:"Authorization URL"})," 字段中，输入 ",(0,r.jsx)(s.code,{children:"https://[yourdomain:port]/auth/authorize"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.strong,{children:"Token URL"})," 字段中，输入 ",(0,r.jsx)(s.code,{children:"https://[yourdomain:port]/auth/token"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.strong,{children:"Cloud fulfillment URL"})," 字段中，输入 ",(0,r.jsx)(s.code,{children:"https://[yourdomain:port]/api/google_assistant"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["目前，跳过 ",(0,r.jsx)(s.strong,{children:"Local fulfillment"})," 和 ",(0,r.jsx)(s.strong,{children:"App Flip"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.strong,{children:"Scope(s)"})," 下，输入 ",(0,r.jsx)(s.code,{children:"email"}),"。选择 ",(0,r.jsx)(s.strong,{children:"Add scope"})," 并输入 ",(0,r.jsx)(s.code,{children:"name"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["保持复选框 ",(0,r.jsx)(s.strong,{children:"Have Google transmit Client ID and secret via HTTP basic auth header"})," 未勾选/清除。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"Save"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"结果"}),"：您将看到您的项目已保存，状态为 ",(0,r.jsx)(s.strong,{children:"Draft"}),"。"]}),`
`,(0,r.jsx)(s.li,{children:"您无需进行测试。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["在项目的左侧菜单中，选择 ",(0,r.jsx)(s.strong,{children:"Analytics"})," 链接。"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["选择左上角的汉堡 [mdi:hamburger-menu] 菜单，然后选择 ",(0,r.jsx)(s.strong,{children:"APIs and Services"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["启用设备同步（",(0,r.jsx)(s.a,{href:"#utilize-device-sync",children:"更多信息见下文"}),"）。"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["在左侧菜单中，选择 ",(0,r.jsx)(s.strong,{children:"Credentials"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.strong,{children:"Credentials"})," 视图中，选择 ",(0,r.jsx)(s.strong,{children:"Create credentials"}),"，然后选择 ",(0,r.jsx)(s.strong,{children:"Service account"}),`。
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Service account name"}),"：为您的账户自行命名。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"Create and Continue"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.strong,{children:"Select a role"})," 下，选择 ",(0,r.jsx)(s.strong,{children:"Service Accounts"})," > ",(0,r.jsx)(s.strong,{children:"Service Account Token Creator"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"Continue"}),"，然后选择 ",(0,r.jsx)(s.strong,{children:"Done"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.strong,{children:"Service Accounts"})," 下，现在应该有一个名为 [3.2.1 中的名称]@[projectname].iam.gserviceaccount.com 的账户。"]}),`
`,(0,r.jsx)(s.li,{children:"选择该服务账户的铅笔按钮。"}),`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.strong,{children:"Keys"})," 并选择 ",(0,r.jsx)(s.strong,{children:"Add key"}),"。"]}),`
`,(0,r.jsx)(s.li,{children:"创建一个 JSON 格式的私钥。"}),`
`,(0,r.jsxs)(s.li,{children:[`这将开始下载一个 JSON 文件。
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["将文件重命名为 ",(0,r.jsx)(s.code,{children:"SERVICE_ACCOUNT.json"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 Home Assistant 中，将此文件添加到您的配置文件夹中。这将是与您的 ",(0,r.jsx)(s.code,{children:"configuration.yaml"})," 相同的文件夹。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["在 Google Cloud 的导航栏中，选择",(0,r.jsx)(s.strong,{children:"放大镜"}),"图标，搜索 ",(0,r.jsx)(s.strong,{children:"Homegraph API"}),"，然后选择它。"]}),`
`,(0,r.jsx)(s.li,{children:"启用 HomeGraph API。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["将 ",(0,r.jsx)(s.code,{children:"google_assistant"})," 集成配置添加到您的 ",(0,r.jsx)(s.code,{children:"configuration.yaml"})," 文件中，并按照下方的",(0,r.jsx)(s.a,{href:"#yaml-configuration",children:"配置指南"}),"重启 Home Assistant。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"在 Google Home 应用中添加服务（注意应用版本可能略有不同）。"}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"打开 Google Home 应用。"}),`
`,(0,r.jsxs)(s.li,{children:["选择底部的设备（Devices）选项卡，并选择右下角的 ",(0,r.jsx)(s.code,{children:"+ Add"})," 按钮。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.strong,{children:"Choose a device"})," 屏幕上，选择 ",(0,r.jsx)(s.strong,{children:"Works with Google Home"}),"。您应该会在 ",(0,r.jsx)(s.strong,{children:"Add new"})," 下看到 ",(0,r.jsx)(s.code,{children:"[test] <Action Name>"}),"。选择它应该会引导您进入浏览器登录您的 Home Assistant 实例，然后重定向回一个屏幕，您可以在其中为设备设置房间和昵称（如果需要）。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(l.P,{type:"important",title:"Important",children:(0,r.jsx)(s.p,{children:`
如果您已将 Home Assistant 添加到手机的主屏幕，则必须先将其从主屏幕移除。否则，此 HTML5 应用将显示而不是浏览器。使用它会阻止 Home Assistant 重定向回 Google Home 应用。`})}),`
`,(0,r.jsxs)(s.h3,{id:"允许其他用户",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#允许其他用户",children:"#"}),"允许其他用户"]}),`
`,(0,r.jsx)(s.p,{children:"如果您想允许家庭中的其他用户控制设备："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["打开您在 ",(0,r.jsx)(s.a,{href:"https://console.home.google.com/projects",rel:"noopener noreferrer",target:"_blank",children:"Google Home Developer Console"})," 中创建的项目。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择页面顶部的 ",(0,r.jsx)(s.strong,{children:"Members"}),"。这会将您重定向到 Google Cloud Platform IAM 权限页面。"]}),`
`,(0,r.jsxs)(s.li,{children:["在页面中间选择 ",(0,r.jsx)(s.strong,{children:"Grant access"}),`。
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"输入您要添加的用户的电子邮件地址。"}),`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"Select a role"})," 并选择 ",(0,r.jsx)(s.strong,{children:"Project"})," > ",(0,r.jsx)(s.strong,{children:"Viewer"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"Save"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["复制项目链接（",(0,r.jsx)(s.code,{children:"https://console.home.google.com/projects/YOUR_PROJECT_ID"}),"）并与新用户共享。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["让新用户使用自己的 Google 账户打开该链接，并同意 ",(0,r.jsx)(s.strong,{children:"Terms of Service"})," 弹窗。"]}),`
`,(0,r.jsxs)(s.li,{children:["让新用户前往其 ",(0,r.jsx)(s.strong,{children:"Google Assistant"})," 应用，将 ",(0,r.jsx)(s.code,{children:"[test] your app name"})," 添加到其账户。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"使用设备同步",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用设备同步",children:"#"}),"使用设备同步"]}),`
`,(0,r.jsxs)(s.p,{children:["您现在可以支持向 Google 服务器主动报告状态（配置选项 ",(0,r.jsx)(s.code,{children:"report_state"}),"），并将 Home Assistant 设备与 Google Home 应用同步（",(0,r.jsx)(s.code,{children:"google_assistant.request_sync"})," 服务）。"]}),`
`,(0,r.jsx)(s.p,{children:'试试"OK Google, sync my devices"——Google Home 应用应该会导入您已暴露的 Home Assistant 设备，并提示您将它们分配到房间。'}),`
`,(0,r.jsxs)(s.h3,{id:"启用本地执行local-fulfillment",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#启用本地执行local-fulfillment",children:"#"}),"启用本地执行（local fulfillment）"]}),`
`,(0,r.jsx)(s.p,{children:"Google Home 设备可以在本地将其命令发送到 Home Assistant，从而更快地响应。"}),`
`,(0,r.jsx)(s.p,{children:"您的 Home Assistant 实例需要与您正在对话的 Google Home 设备连接到同一网络，以便通过 mDNS 发现（UDP 广播）被发现。"}),`
`,(0,r.jsx)(s.p,{children:"您的 Google Home 设备仍将通过互联网进行通信以："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"获取建立本地连接的凭据。"}),`
`,(0,r.jsxs)(s.li,{children:["发送涉及",(0,r.jsx)(s.a,{href:"#secure-devices",children:"安全设备"}),"的命令。"]}),`
`,(0,r.jsx)(s.li,{children:"在本地执行失败时发送命令。"}),`
`]}),`
`,(0,r.jsxs)(l.P,{type:"important",title:"Important",children:[(0,r.jsxs)(s.p,{children:[`
`,(0,r.jsx)(s.a,{href:"/home-assistant/integrations/http.html",children:"HTTP 集成"})," ",(0,r.jsx)(s.strong,{children:"不得"}),"配置为使用带有 ",(0,r.jsxs)(s.a,{href:"/home-assistant/integrations/http/index.html#ssl_certificate",children:[(0,r.jsx)(s.code,{children:"ssl_certificate"})," 选项"]})," 的 SSL 证书。"]}),(0,r.jsx)(s.p,{children:"这是因为 Google Home 设备将直接连接到您的 Home Assistant 实例的 IP，如果遇到无效的 SSL 证书则会失败。"}),(0,r.jsxs)(s.p,{children:["对于安全的远程访问，请使用反向代理，例如 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/supervisor_addon.svg",alt:"Open NGINX SSL in your Home Assistant instance."})})," 应用（以前称为 NGINX SSL 附加组件），而不是将外部流量直接引导到 Home Assistant。"]})]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["打开您在 ",(0,r.jsx)(s.a,{href:"https://console.home.google.com/projects",rel:"noopener noreferrer",target:"_blank",children:"Google Home Developer Console"})," 中创建的项目。"]}),`
`,(0,r.jsxs)(s.li,{children:["展开左侧的 ",(0,r.jsx)(s.strong,{children:"Cloud-to-cloud"})," 菜单并选择 ",(0,r.jsx)(s.strong,{children:"Develop"}),"，然后在您的集成旁边选择 ",(0,r.jsx)(s.strong,{children:"Edit"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["向下滚动并启用 ",(0,r.jsx)(s.strong,{children:"Local fulfillment"})]}),`
`,(0,r.jsxs)(s.li,{children:[`上传 JavaScript 文件
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["从",(0,r.jsx)(s.a,{href:"https://github.com/NabuCasa/home-assistant-google-assistant-local-sdk/releases/latest",rel:"noopener noreferrer",target:"_blank",children:"这里"}),"下载 ",(0,r.jsx)(s.code,{children:"app.js"})]}),`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"Upload your JavaScript targeting Node"})," 并上传步骤 4.1 中的 ",(0,r.jsx)(s.code,{children:"app.js"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"Upload your JavaScript targeting Chrome (browser)"})," 并上传步骤 4.1 中相同的 ",(0,r.jsx)(s.code,{children:"app.js"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["勾选 ",(0,r.jsx)(s.strong,{children:"Support local queries"})," 复选框。"]}),`
`,(0,r.jsxs)(s.li,{children:[`添加设备扫描配置：
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["如果不存在配置，选择 ",(0,r.jsx)(s.strong,{children:"+ Add scan configuration"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["对于发现协议（Discovery protocol），选择 ",(0,r.jsx)(s.strong,{children:"mDNS"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["将 ",(0,r.jsx)(s.strong,{children:"Enter mDNS service name"})," 设置为 ",(0,r.jsx)(s.code,{children:"_home-assistant._tcp.local"})]}),`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"Add field"}),"，然后在 ",(0,r.jsx)(s.strong,{children:"Select a field"})," 下，选择 ",(0,r.jsx)(s.strong,{children:"Name"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["输入一个新的 ",(0,r.jsx)(s.strong,{children:"Value"})," 字段，设置为 ",(0,r.jsx)(s.code,{children:".*\\._home-assistant\\._tcp\\.local"})]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["滚动到页面底部并",(0,r.jsx)(s.strong,{children:"保存"}),"您的更改。"]}),`
`,(0,r.jsx)(s.li,{children:"等待 30 分钟，或重启所有 Google Home 设备。"}),`
`,(0,r.jsx)(s.li,{children:"重启 Home Assistant Core。"}),`
`,(0,r.jsx)(s.li,{children:'使用 Google Assistant 设备，尝试说"OK Google, sync my devices"。这有助于避免问题，尤其是在添加云端 Google Home 支持一段时间后才启用本地执行的情况下。'}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["您可以按照",(0,r.jsx)(s.a,{href:"https://developers.home.google.com/local-home/test#debugging_from_chrome",rel:"noopener noreferrer",target:"_blank",children:"这些说明"}),"调试设置。"]}),`
`,(0,r.jsxs)(s.h3,{id:"yaml-配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-配置",children:"#"}),"YAML 配置"]}),`
`,(0,r.jsxs)(s.p,{children:["现在将您的设置添加到您的 ",(0,r.jsx)(s.code,{children:"configuration.yaml"})," 文件中，例如："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"google_assistant"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  project_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" YOUR_PROJECT_ID"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  service_account"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" !include"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" SERVICE_ACCOUNT.json"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  report_state"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  exposed_domains"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"switch"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"light"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  entity_config"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    switch.kitchen"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      name"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" CUSTOM_NAME_FOR_GOOGLE_ASSISTANT"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      aliases"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"BRIGHT_LIGHTS"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"ENTRY_LIGHTS"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    light.living_room"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      expose"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      room"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" LIVING_ROOM"})]})]})})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"project_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "来自 Google Home Developer Console 的项目 ID（形如 `words-2ab12`）。"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"secure_devices_pin"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "当您想与安全设备交互时要说的 PIN 码。"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' ""'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"service_account"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 服务账户信息。您可以使用 include 语句引用下载的 JSON 文件，直接在此处输入数据，或使用 secrets 文件填充。"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" map"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  keys"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    private_key"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" PEM 格式的私钥"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    client_email"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 服务电子邮件地址"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"report_state"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 主动报告实体的状态变化。这可以加快影响多个实体的动作的响应时间，因为 Google Home 事先知道它们的状态。某些视觉控件功能也需要它。"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" boolean"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"expose_by_default"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "默认暴露所有支持域中的设备。如果设置了 `exposed_domains` 域，则默认只暴露这些域。如果 `expose_by_default` 设置为 false，则必须在 `entity_config` 中手动暴露设备。"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" boolean"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"exposed_domains"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 当 `expose_by_default` 设置为 true 时，要暴露给 Google Home 的实体域列表。如果 `expose_by_default` 设置为 false，则此选项无效。"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"entity_config"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Google Home 的实体特定配置"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" map"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  keys"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    YOUR_ENTITY_ID"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 要配置的实体"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" map"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      keys"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        name"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          description"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 在 Google Home 中显示的实体名称"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          required"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        expose"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          description"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 强制实体被暴露/排除。"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          required"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" boolean"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          default"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        aliases"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          description"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 也可用于指代此实体的别名"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          required"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        room"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          description"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 允许将此设备关联到 Google Home 中的房间。"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          required"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:["要在不重启 Home Assistant 的情况下应用此配置的更改，请使用 ",(0,r.jsx)(s.a,{href:"/home-assistant/actions/google_assistant.reload/index.html",children:(0,r.jsx)(s.code,{children:"google_assistant.reload"})})," 动作。更改 ",(0,r.jsx)(s.code,{children:"project_id"})," 或 ",(0,r.jsx)(s.code,{children:"service_account"})," 仍需要重启。"]}),`
`,(0,r.jsxs)(s.h3,{id:"可用域",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可用域",children:"#"}),"可用域"]}),`
`,(0,r.jsx)(s.p,{children:"目前，以下域可用于 Google Home，并列出了它们的默认类型："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"alarm_control_panel（布防/撤防）"}),`
`,(0,r.jsxs)(s.li,{children:["binary_sensor（具有以下设备类别的实体：",(0,r.jsx)(s.code,{children:"carbon_monoxide"}),"、",(0,r.jsx)(s.code,{children:"door"}),"、",(0,r.jsx)(s.code,{children:"garage_door"}),"、",(0,r.jsx)(s.code,{children:"lock"}),"、",(0,r.jsx)(s.code,{children:"moisture"}),"、",(0,r.jsx)(s.code,{children:"opening"}),"、",(0,r.jsx)(s.code,{children:"smoke"}),"、",(0,r.jsx)(s.code,{children:"window"}),"）"]}),`
`,(0,r.jsx)(s.li,{children:"button（场景）"}),`
`,(0,r.jsx)(s.li,{children:"camera（流媒体，需要兼容的摄像头）"}),`
`,(0,r.jsx)(s.li,{children:"climate（开/关、温度设置、hvac_mode）"}),`
`,(0,r.jsx)(s.li,{children:"cover（开/关/设置位置/停止/启动=切换盖板）"}),`
`,(0,r.jsxs)(s.li,{children:["event（仅支持设备类别为 ",(0,r.jsx)(s.code,{children:"doorbell"})," 的实体）"]}),`
`,(0,r.jsx)(s.li,{children:"fan（开/关/速度百分比/预设模式）"}),`
`,(0,r.jsx)(s.li,{children:"group（开/关）"}),`
`,(0,r.jsx)(s.li,{children:"humidifier（湿度设置/开/关/模式）"}),`
`,(0,r.jsx)(s.li,{children:"input_boolean（开/关）"}),`
`,(0,r.jsx)(s.li,{children:"input_button（场景）"}),`
`,(0,r.jsx)(s.li,{children:"input_select（选项/设置/模式/值）"}),`
`,(0,r.jsx)(s.li,{children:"light（开/关/亮度/RGB 颜色/色温）"}),`
`,(0,r.jsx)(s.li,{children:"lawn_mower（回坞/启动/暂停）"}),`
`,(0,r.jsx)(s.li,{children:"lock"}),`
`,(0,r.jsx)(s.li,{children:"media_player（开/关/设置音量（通过设置音量）/音源（通过设置输入源）/控制播放）"}),`
`,(0,r.jsx)(s.li,{children:"scene"}),`
`,(0,r.jsx)(s.li,{children:"script（场景）"}),`
`,(0,r.jsx)(s.li,{children:"select"}),`
`,(0,r.jsxs)(s.li,{children:["sensor（具有以下设备类别的实体：",(0,r.jsx)(s.code,{children:"aqi"}),"、",(0,r.jsx)(s.code,{children:"carbon_dioxide"}),"、",(0,r.jsx)(s.code,{children:"carbon_monoxide"}),"、",(0,r.jsx)(s.code,{children:"humidity"}),"、",(0,r.jsx)(s.code,{children:"pm10"}),"、",(0,r.jsx)(s.code,{children:"pm25"}),"、",(0,r.jsx)(s.code,{children:"temperature"}),"、",(0,r.jsx)(s.code,{children:"volatile_organic_compounds"}),"）"]}),`
`,(0,r.jsx)(s.li,{children:"switch（开/关）"}),`
`,(0,r.jsx)(s.li,{children:"vacuum（回坞/启动/停止/暂停）"}),`
`,(0,r.jsx)(s.li,{children:"valve（打开/关闭/设置位置/停止/启动=切换阀门）"}),`
`,(0,r.jsx)(s.li,{children:"water_heater（开-关/温度设置/运行模式）"}),`
`]}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsx)(s.p,{children:`
其中一些设备在 Google Home 应用中可能无法正确显示，例如 media_player，但语音命令仍然有效。`})}),`
`,(0,r.jsxs)(s.h3,{id:"安全设备",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安全设备",children:"#"}),"安全设备"]}),`
`,(0,r.jsxs)(s.p,{children:["某些设备被视为安全设备。这包括 ",(0,r.jsx)(s.code,{children:"lock"})," 域、",(0,r.jsx)(s.code,{children:"alarm_control_panel"})," 域中的设备，以及设备类型为 ",(0,r.jsx)(s.code,{children:"door"}),"、",(0,r.jsx)(s.code,{children:"garage"})," 或 ",(0,r.jsx)(s.code,{children:"gate"})," 的盖板（covers）。"]}),`
`,(0,r.jsxs)(s.p,{children:["默认情况下，除非设置了 ",(0,r.jsx)(s.code,{children:"secure_devices_pin"})," 码，否则 Google Home 无法打开安全设备。要允许打开，请将 ",(0,r.jsx)(s.code,{children:"secure_devices_pin"})," 设置为某个值。然后，在打开设备时系统会提示您说出 PIN 码。关闭或锁定这些设备不需要 PIN 码。"]}),`
`,(0,r.jsxs)(s.p,{children:["如果为警报控制面板（Alarm control panel）设置了码，它必须与 ",(0,r.jsx)(s.code,{children:"secure_devices_pin"})," 相同。如果 ",(0,r.jsx)(s.code,{children:"code_arm_required"})," 设置为 ",(0,r.jsx)(s.code,{children:"false"}),"，系统将在不提示输入 PIN 的情况下布防。"]}),`
`,(0,r.jsxs)(s.h3,{id:"房间区域roomarea支持",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#房间区域roomarea支持",children:"#"}),"房间/区域（Room/Area）支持"]}),`
`,(0,r.jsx)(s.p,{children:"未明确分配到房间但已放置在 Home Assistant 区域（area）中的实体，将随这些区域中的设备一起向 Google 返回房间提示。"}),`
`,(0,r.jsxs)(l.P,{type:"note",title:"Note",children:[(0,r.jsxs)(s.p,{children:[`
某些设备（例如 `,(0,r.jsx)(s.code,{children:"scene"})," 或 ",(0,r.jsx)(s.code,{children:"script"}),"）必须先分配到 ",(0,r.jsx)(s.code,{children:"area"}),"，共享 Google Home 家庭中的其他成员才能使用它们。这是因为共享 Google Home 中的家庭成员无法查看未分配到房间的设备，_除非_他们是将服务链接到 Google Home 的用户。这个问题并不明显，因为 ",(0,r.jsx)(s.code,{children:"script"})," 和 ",(0,r.jsx)(s.code,{children:"scene"})," 设备在 Google Home 主仪表盘中不可见。"]}),(0,r.jsx)(s.p,{children:"当您的 Google 账户中设置了多个住宅时，自动房间分配将无法工作。"})]}),`
`,(0,r.jsxs)(s.h3,{id:"空调运行模式",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#空调运行模式",children:"#"}),"空调运行模式"]}),`
`,(0,r.jsx)(s.p,{children:`Home Assistant 与 Google Home 之间可用的运行模式没有精确的一一对应关系。
以下是当前可用的模式：`}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"off"}),`
`,(0,r.jsx)(s.li,{children:"heat"}),`
`,(0,r.jsx)(s.li,{children:"cool"}),`
`,(0,r.jsx)(s.li,{children:"heatcool（自动）"}),`
`,(0,r.jsx)(s.li,{children:"fan-only"}),`
`,(0,r.jsx)(s.li,{children:"dry"}),`
`,(0,r.jsx)(s.li,{children:"eco"}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"电视频道",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电视频道",children:"#"}),"电视频道"]}),`
`,(0,r.jsxs)(s.p,{children:["Home Assistant 中没有电视频道对象。电视频道只能通过数字更改，而不能通过名称更改（例如，",(0,r.jsx)(s.code,{children:"Turn to channel two"}),"）。"]}),`
`,(0,r.jsxs)(s.h3,{id:"故障排除",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsxs)(s.p,{children:[`
下面的一些故障排除步骤引用了旧版 `,(0,r.jsx)(s.a,{href:"https://console.actions.google.com/",rel:"noopener noreferrer",target:"_blank",children:"Actions on Google 控制台"}),"。此控制台与上述设置步骤中使用的 ",(0,r.jsx)(s.a,{href:"https://console.home.google.com/projects",rel:"noopener noreferrer",target:"_blank",children:"Google Home Developer Console"})," 是分开的。如果您按照当前的设置说明配置了集成，您的项目位于 Google Home Developer Console 中，某些旧版步骤可能不适用。"]})}),`
`,(0,r.jsxs)(s.h4,{id:"请求同步时出现-404-错误",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#请求同步时出现-404-错误",children:"#"}),"请求同步时出现 404 错误"]}),`
`,(0,r.jsxs)(s.p,{children:['由于您的 Actions on Google 应用在技术上处于测试模式且从未发布过，从 Google Home 同步可能会在一段时间后（大约 30 天）失败。最终，测试似乎会过期。设备控制将继续工作，但同步可能不行。如果您说"Ok Google, sync my devices"并收到"Unable to sync Home Assistant"（或您为项目命名的任何名称）的响应，通常可以通过返回 ',(0,r.jsx)(s.a,{href:"https://console.actions.google.com/",rel:"noopener noreferrer",target:"_blank",children:"Actions on Google 控制台"}),"中的测试应用并点击 ",(0,r.jsx)(s.code,{children:"TEST"})," 下的 ",(0,r.jsx)(s.code,{children:"Simulator"})," 来解决。重新生成草稿版本的测试应用，然后再次尝试让 Google 同步您的设备。如果重新生成草稿无效，请返回 ",(0,r.jsx)(s.code,{children:"Action"})," 部分，只需按 ",(0,r.jsx)(s.code,{children:"enter"})," 键输入 URL 以重新创建预览。"]}),`
`,(0,r.jsx)(s.p,{children:"从 Home Assistant 同步始终有效，并且会自动更新实体更改。"}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"request_sync"})," 服务要求来自 Google 的初始同步包含 ",(0,r.jsx)(s.code,{children:"agent_user_id"}),'。否则，该服务将记录类似"Request contains an invalid argument"的错误。如果发生这种情况，请从家庭控制（Home Control）中',(0,r.jsx)(s.a,{href:"https://support.google.com/googlenest/answer/7126338",rel:"noopener noreferrer",target:"_blank",children:"取消链接该账户"}),"并重新链接。"]}),`
`,(0,r.jsxs)(s.p,{children:["如果 HomeGraph API 的 ",(0,r.jsx)(s.code,{children:"project_id"})," 与 ",(0,r.jsx)(s.a,{href:"https://console.actions.google.com",rel:"noopener noreferrer",target:"_blank",children:"Actions on Google 控制台"}),"上您项目首选项中的 Actions SDK 的 ",(0,r.jsx)(s.code,{children:"project_id"})," 不同，",(0,r.jsx)(s.code,{children:"request_sync"})," 服务可能会因 404 而失败。通过以下方式解决："]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["从 ",(0,r.jsx)(s.a,{href:"https://console.cloud.google.com",rel:"noopener noreferrer",target:"_blank",children:"Google Cloud API Console"})," 中移除您的项目。"]}),`
`,(0,r.jsxs)(s.li,{children:["向 ",(0,r.jsx)(s.a,{href:"https://console.actions.google.com",rel:"noopener noreferrer",target:"_blank",children:"Actions on Google 控制台"}),"添加一个新项目。在这里您会得到一个新的 ",(0,r.jsx)(s.code,{children:"project_id"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["按照前面提到的 [Actions on Google 控制台]设置说明进行操作，直到创建 ",(0,r.jsx)(s.code,{children:"service_account"})," 的步骤。"]}),`
`,(0,r.jsxs)(s.li,{children:["一旦您开始在 [Google Cloud API Console] 中创建新的 ",(0,r.jsx)(s.code,{children:"service_account"}),"，请确保通过验证 ",(0,r.jsx)(s.code,{children:"project_id"})," 来选择在 [Actions on Google 控制台]中创建的项目。"]}),`
`,(0,r.jsx)(s.li,{children:"为新项目启用 HomeGraph API。"}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["验证 Google Home 在 ",(0,r.jsx)(s.code,{children:"https://[YOUR HOME ASSISTANT URL:PORT]/api/google_assistant"})," 上是否可用。如果正常工作，在浏览器或通过 curl 打开时应返回 ",(0,r.jsx)(s.code,{children:"405: Method Not Allowed"}),"。"]}),`
`,(0,r.jsxs)(s.h4,{id:"请求同步时出现-403-错误",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#请求同步时出现-403-错误",children:"#"}),"请求同步时出现 403 错误"]}),`
`,(0,r.jsxs)(s.p,{children:["如果 HomeGraph API 未启用，",(0,r.jsx)(s.code,{children:"request_sync"})," 动作可能会因 403 而失败。前往 ",(0,r.jsx)(s.a,{href:"https://console.cloud.google.com/apis/api/homegraph.googleapis.com/overview",rel:"noopener noreferrer",target:"_blank",children:"Google API Console"})," 并验证您的项目已启用 HomeGraph API。"]}),`
`,(0,r.jsxs)(s.h4,{id:"报告状态时出现-404-错误",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#报告状态时出现-404-错误",children:"#"}),"报告状态时出现 404 错误"]}),`
`,(0,r.jsxs)(s.p,{children:["如果您在日志中收到与报告状态相关的 404 错误，说明 Home Assistant 正在为从未同步到 Google 的实体报告状态。让您的 Google Home ",(0,r.jsx)(s.code,{children:"Sync my devices"})," 或运行 ",(0,r.jsx)(s.code,{children:"google_assistant.request_sync"})," 动作。"]}),`
`,(0,r.jsxs)(s.h4,{id:"链接期间出错could-not-update-the-setting-please-check-your-connection",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#链接期间出错could-not-update-the-setting-please-check-your-connection",children:"#"}),'链接期间出错："Could not update the setting. Please check your connection"']}),`
`,(0,r.jsxs)(s.p,{children:["您的 ",(0,r.jsx)(s.strong,{children:"Cloud fulfillment URL"})," 可能无效或无法访问。重新检查",(0,r.jsx)(s.a,{href:"#manual-setup-if-you-dont-have-home-assistant-link",children:"手动设置"}),"中指定的 ",(0,r.jsx)(s.strong,{children:"Cloud fulfillment URL"}),"，并验证它可以从公共网络访问。"]}),`
`,(0,r.jsxs)(s.h4,{id:"请求同步时出现-500--429-错误",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#请求同步时出现-500--429-错误",children:"#"}),"请求同步时出现 500 / 429 错误"]}),`
`,(0,r.jsx)(s.p,{children:"如果服务密钥无效，可能会发生此错误。尝试删除并创建一个新的服务账户和密钥。"}),`
`,(0,r.jsxs)(s.h4,{id:"nginx",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#nginx",children:"#"}),"NGINX"]}),`
`,(0,r.jsxs)(s.p,{children:["使用 NGINX 时，请确保您的 ",(0,r.jsx)(s.code,{children:"proxy_pass"})," 行_没有_尾部斜杠 ",(0,r.jsx)(s.code,{children:"/"}),"，否则会导致错误。您的行应如下所示："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,r.jsx)(s.code,{children:(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"proxy_pass http://localhost:8123;"})})})})}),`
`,(0,r.jsxs)(s.h3,{id:"取消链接并重新链接",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#取消链接并重新链接",children:"#"}),"取消链接并重新链接"]}),`
`,(0,r.jsx)(s.p,{children:"如果您在取消链接服务后遇到_账户链接失败_的问题，请尝试清除浏览器历史记录和缓存。"}),`
`,(0,r.jsxs)(s.h3,{id:"链接失败---could-not-update-the-setting-please-check-your-connection",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#链接失败---could-not-update-the-setting-please-check-your-connection",children:"#"}),"链接失败 - Could not update the setting. Please check your connection"]}),`
`,(0,r.jsxs)(s.p,{children:["如果您在登录 Home Assistant 实例后链接账户时遇到问题，并收到错误消息 ",(0,r.jsx)(s.code,{children:"Could not update the setting. Please check your connection"}),"，请尝试设置 ",(0,r.jsx)(s.code,{children:"expose_by_default: false"}),"，然后暴露一个简单的设备（最好是灯或开关）。如果遇到问题，也值得检查是否禁用了任何家庭广告拦截器。"]}),`
`,(0,r.jsxs)(s.h2,{id:"动作列表",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"google-home-自动化示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#google-home-自动化示例",children:"#"}),"Google Home 自动化示例"]}),`
`,(0,r.jsx)(s.p,{children:"使用手动设置时，Google 并不总是能立即注意到您的设备发生变化。这些示例可帮助您保持 Google Home 应用的最新状态。"}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,r.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,r.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,r.jsx)(s.kbd,{children:"Cmd"}),"+",(0,r.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,r.jsxs)(s.h3,{id:"自动化home-assistant-启动后与-google-同步",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化home-assistant-启动后与-google-同步",children:"#"}),"自动化：Home Assistant 启动后与 Google 同步"]}),`
`,(0,r.jsxs)(s.p,{children:["当您在 YAML 配置中添加或移除设备时，请使用 ",(0,r.jsx)(s.a,{href:"/home-assistant/actions/google_assistant.reload/index.html",children:(0,r.jsx)(s.code,{children:"google_assistant.reload"})})," 动作，它会要求 Google 立即同步。此自动化涵盖重启情况：它在 Home Assistant 启动后要求 Google 同步，以便 Google Home 应用显示您的设备。"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"触发器"}),`：Home Assistant
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"事件"}),"：启动"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"动作"}),`：Google Home: Request sync
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Agent user ID"}),"：您的 Home Assistant 用户 ID"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"重启后与 Google 同步的 YAML 示例"}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Sync devices with Google after a restart"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: homeassistant"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      event: start"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: google_assistant.request_sync"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        agent_user_id: "YOUR_USER_ID"'})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"自动化添加新实体时与-google-同步",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化添加新实体时与-google-同步",children:"#"}),"自动化：添加新实体时与 Google 同步"]}),`
`,(0,r.jsx)(s.p,{children:'当新实体添加到 Home Assistant 时，要求 Google 同步，这样新设备就会显示在 Google Home 应用中，而无需说"Hey Google, sync my devices"。'}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"触发器"}),`：收到手动事件
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"事件类型"}),"：",(0,r.jsx)(s.code,{children:"entity_registry_updated"})]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"事件数据"}),"：",(0,r.jsx)(s.code,{children:"action: create"})]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"动作"}),`：Google Home: Request sync
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Agent user ID"}),"：您的 Home Assistant 用户 ID"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"添加实体时与 Google 同步的 YAML 示例"}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Sync devices with Google when an entity is added"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: event"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      event_type: entity_registry_updated"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      event_data:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        action: create"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: google_assistant.request_sync"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        agent_user_id: "YOUR_USER_ID"'})})]})})}),`
`]}),`
`]})]})}function c(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(o,{...e})}):o(e)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fgoogle_assistant.md"]={toc:[{id:"通过-home-assistant-link-自动设置",text:"通过 Home Assistant Link 自动设置",depth:2},{id:"手动设置如果您没有-home-assistant-link",text:"手动设置（如果您没有 Home Assistant Link）",depth:2},{id:"前提条件",text:"前提条件",depth:3},{id:"google-cloud-platform-配置",text:"Google Cloud Platform 配置",depth:3},{id:"允许其他用户",text:"允许其他用户",depth:3},{id:"使用设备同步",text:"使用设备同步",depth:3},{id:"启用本地执行local-fulfillment",text:"启用本地执行（local fulfillment）",depth:3},{id:"yaml-配置",text:"YAML 配置",depth:3},{id:"可用域",text:"可用域",depth:3},{id:"安全设备",text:"安全设备",depth:3},{id:"房间区域roomarea支持",text:"房间/区域（Room/Area）支持",depth:3},{id:"空调运行模式",text:"空调运行模式",depth:3},{id:"电视频道",text:"电视频道",depth:3},{id:"故障排除",text:"故障排除",depth:3},{id:"请求同步时出现-404-错误",text:"请求同步时出现 404 错误",depth:4},{id:"请求同步时出现-403-错误",text:"请求同步时出现 403 错误",depth:4},{id:"报告状态时出现-404-错误",text:"报告状态时出现 404 错误",depth:4},{id:"链接期间出错could-not-update-the-setting-please-check-your-connection",text:'链接期间出错："Could not update the setting. Please check your connection"',depth:4},{id:"请求同步时出现-500--429-错误",text:"请求同步时出现 500 / 429 错误",depth:4},{id:"nginx",text:"NGINX",depth:4},{id:"取消链接并重新链接",text:"取消链接并重新链接",depth:3},{id:"链接失败---could-not-update-the-setting-please-check-your-connection",text:"链接失败 - Could not update the setting. Please check your connection",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"google-home-自动化示例",text:"Google Home 自动化示例",depth:2},{id:"自动化home-assistant-启动后与-google-同步",text:"自动化：Home Assistant 启动后与 Google 同步",depth:3},{id:"自动化添加新实体时与-google-同步",text:"自动化：添加新实体时与 Google 同步",depth:3}],title:"Google Home",headingTitle:"",frontmatter:{title:"Google Home",ha_categories:["other_ecosystems"],featured:!0,ha_release:.56,ha_domain:"google_assistant",ha_integration_type:"system",ha_iot_class:"Cloud Push",ha_codeowners:["@home-assistant/cloud"],ha_platforms:["button","diagnostics"],description:"Google Home 集成的设置 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"Google Home 集成的设置 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:c})}}]);