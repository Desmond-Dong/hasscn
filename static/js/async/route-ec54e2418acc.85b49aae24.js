"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["3u3"],{FY(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l");function t(s){let e={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"html5-push-notifications",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#html5-push-notifications",children:"#"}),"HTML5 Push Notifications"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"HTML5 推送通知"}),"集成集成（integration）让您可以在支持的浏览器中接收推送通知。"]}),`
`,(0,n.jsxs)(e.h2,{id:"支持的平台",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的平台",children:"#"}),"支持的平台"]}),`
`,(0,n.jsx)(e.p,{children:"以下平台已知支持 Web 推送通知："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"在桌面端（Windows/macOS/Linux）和 Android 上：Chrome/Chromium、Firefox、Edge、Brave、Opera、Vivaldi。"}),`
`,(0,n.jsx)(e.li,{children:"自 iOS / iPadOS 16.4 起，适用于已安装的 Web 应用（PWA）。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"前提条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["在桌面版 Brave 中，打开 ",(0,n.jsx)(e.code,{children:"brave://settings/privacy"})," 或前往 ",(0,n.jsx)(e.strong,{children:"设置 > 隐私和安全"}),"，确保已启用 ",(0,n.jsx)(e.strong,{children:"使用 Google 服务进行推送消息"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["您的 Home Assistant 实例必须能够通过 HTTPS 从本地网络外部访问，或者您必须能够为 Home Assistant 使用的域名完成替代的",(0,n.jsx)(e.a,{href:"https://support.google.com/webmasters/answer/9008080#domain_name_verification",rel:"noopener noreferrer",target:"_blank",children:"域名验证方法"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"如果使用反向代理，必须暂时禁用 HTTP 基本认证（HTTP Basic Authentication），以便注册或注销推送通知。之后可以重新启用。"}),`
`,(0,n.jsxs)(e.li,{children:["您的 Home Assistant 设置必须使用有效的 SSL/TLS 证书。这不需要直接在 Home Assistant 中配置（例如，可以由 Home Assistant 前面的 NGINX 处理）。请参阅",(0,n.jsx)(e.a,{href:"#enabling-html5-push-notifications-behind-an-nginx-reverse-proxy-with-authentication",children:"在带认证的 NGINX 反向代理后启用 HTML5 推送通知"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"您必须在浏览器中接受通知权限提示。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 HTML5 Push Notifications service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=html5",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=html5",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"HTML5 Push Notifications"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Email"})}),"：用于联系信息的电子邮件地址。此地址会包含在每条通知的元数据中。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"VAPID private key"})}),"：用于推送通知认证的私钥。如果省略，将自动生成一个密钥。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"设置您的浏览器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置您的浏览器",children:"#"}),"设置您的浏览器"]}),`
`,(0,n.jsx)(e.p,{children:"假设您已经配置好了该平台："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/profile_browser/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/profile_browser.svg",alt:"Open Browser ID in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.a,{href:"#supported-platforms",children:"受支持的浏览器"}),"中，前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/profile_browser/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/profile_browser.svg",alt:"Open 用户资料 > 此浏览器 in your Home Assistant instance."})}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["要在 Home Assistant 中打开您的个人资料，请选择侧边栏底部的您的名字。然后选择 ",(0,n.jsx)(e.strong,{children:"此浏览器"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["假设您已满足上述所有",(0,n.jsx)(e.a,{href:"#prerequisites",children:"要求"}),"，您应该会看到一个 ",(0,n.jsx)(e.strong,{children:"接收通知"}),` 开关。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果开关呈灰色不可用，请确保您是通过其外部 HTTPS 地址访问 Home Assistant 的。"}),`
`,(0,n.jsxs)(e.li,{children:["另外，请确保您已将 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/?domain=html5",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open HTML5 推送通知 in your Home Assistant instance."})})," 集成添加到 Home Assistant。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.li,{children:"打开该开关并为设备命名。"}),`
`,(0,n.jsx)(e.li,{children:"几秒钟内，系统应该会提示您允许来自 Home Assistant 的通知。"}),`
`,(0,n.jsx)(e.li,{children:"假设您接受了，就大功告成了！"}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"注意："})," 如果在启用通知时没有提示您输入设备名称，请打开配置目录中的 ",(0,n.jsx)(e.code,{children:"html5_push_registrations.conf"})," 文件。您会看到刚刚添加的浏览器对应的新条目。将其从 ",(0,n.jsx)(e.code,{children:"unnamed device"})," 重命名为您选择的名称，以便日后更容易识别。",(0,n.jsx)(e.em,{children:"不要更改此文件中的任何其他内容！"})," 对文件进行任何更改后，您需要重启 Home Assistant。"]}),`
`,(0,n.jsxs)(e.h2,{id:"支持的功能",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsxs)(e.h3,{id:"通知器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通知器",children:"#"}),"通知器"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"HTML5 推送通知"}),"集成集成会为您配置的设备添加一个 notify 实体实体（entity）。要发送通知，您可以使用 ",(0,n.jsx)(e.strong,{children:"Notify: Send message"}),"（",(0,n.jsx)(e.code,{children:"notify.send_message"}),"）动作动作（action）。如需更可自定义的通知，您可以改用 ",(0,n.jsxs)(e.a,{href:"/home-assistant/actions/html5.send_message/index.html",children:[(0,n.jsx)(e.strong,{children:"HTML5 Push Notifications: Send message"}),"（",(0,n.jsx)(e.code,{children:"html5.send_message"}),"）"]}),"动作。有关在自动化（automation）中使用 ",(0,n.jsx)(e.strong,{children:"HTML5 推送通知"})," 的更多说明，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/getting-started/automation/index.html",children:"自动化入门页面"}),"。"]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: html5.send_message"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    title: "Reminder"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    message: "Have you considered frogs?"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: notify.my_desktop"})})]})})}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"事件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件",children:"#"}),"事件"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"HTML5 推送通知"}),"集成集成为每个已配置的设备创建一个 ",(0,n.jsx)(e.strong,{children:"event"}),"（事件）实体实体。每当通知发生以下情况时，Home Assistant 都会更新事件状态："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"received"}),"：通知到达设备。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"clicked"}),"：接收者与通知进行了交互。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"closed"}),"：通知在未交互的情况下被关闭。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["每个事件都包含提供额外上下文的 ",(0,n.jsx)(e.strong,{children:"状态属性"}),"："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"tag"}),"：通知的标识符。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"action"}),"：动作的标识符（如果接收者在通知中选择了动作按钮）。"]}),`
`,(0,n.jsx)(e.li,{children:"通知负载中包含的任何额外数据。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"动作列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"在带认证的-nginx-反向代理后启用-html5-推送通知",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在带认证的-nginx-反向代理后启用-html5-推送通知",children:"#"}),"在带认证的 NGINX 反向代理后启用 HTML5 推送通知"]}),`
`,(0,n.jsx)(e.p,{children:"如果您的 Home Assistant 实例位于启用了认证的 NGINX 反向代理之后，设备事件可能无法到达 Home Assistant。这是因为 HTML5 推送通知集成使用的认证令牌可能无法正确通过代理。"}),`
`,(0,n.jsx)(e.p,{children:"要允许来自设备的回调请求，请将以下 location 块添加到您的 NGINX 配置中："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"location"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /api/notify.html5/callback"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" {"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    if"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ($http_authorization = "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'""'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:") { "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"return"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 403"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"; }"})]}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    allow"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" all"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    proxy_pass"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" http://localhost:8123"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    proxy_set_header"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" Host"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" $host;"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    proxy_redirect"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" http://"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" https://"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsxs)(e.p,{children:["此配置允许对回调端点的请求绕过 ",(0,n.jsx)(e.code,{children:"htpasswd"})," 认证，同时仍要求存在 ",(0,n.jsx)(e.code,{children:"Authorization"})," HTTP 头。"]}),`
`,(0,n.jsx)(e.p,{children:"如果回调仍然无法工作，请通过添加以下内容将 Authorization 头显式转发给 Home Assistant："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    proxy_set_header"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" Authorization"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" $http_authorization;"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    proxy_pass_header"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" Authorization"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:";"})]})]})})}),`
`,(0,n.jsxs)(e.h2,{id:"数据更新",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"HTML5 推送通知"}),"集成通过推送消息服务向目标设备发送通知，而来自设备的事件则直接推送到您的 Home Assistant 实例。"]}),`
`,(0,n.jsxs)(e.h2,{id:"已知限制",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(e.p,{children:["支持的功能可能因您使用的浏览器和平台而异。有关各环境兼容性的详细概述，请参阅 ",(0,n.jsx)(e.a,{href:"https://developer.mozilla.org/en-US/docs/Web/API/Notifications_API#browser_compatibility",rel:"noopener noreferrer",target:"_blank",children:"MDN Notifications API 文档"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"故障排除",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"HTML5 推送通知"}),"集成依赖活动的互联网连接来发送通知和接收事件。如果遇到问题，请验证您的网络连接是否稳定，以及您的 Home Assistant 实例是否可以从互联网访问。"]}),`
`,(0,n.jsxs)(e.p,{children:["无论如何，在报告问题时，请启用",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#debug-logs-and-diagnostics",children:"调试日志"}),"，重启该集成，一旦问题再次出现，立即停止调试日志（",(0,n.jsx)(e.em,{children:"调试日志文件将自动开始下载"}),"）。如果您已收集了调试日志，请将其与问题报告一起提供。"]}),`
`,(0,n.jsxs)(e.h2,{id:"移除集成",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。"}),`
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
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(t,{...s})}):t(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fhtml5.md"]={toc:[{id:"支持的平台",text:"支持的平台",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"设置您的浏览器",text:"设置您的浏览器",depth:3},{id:"支持的功能",text:"支持的功能",depth:2},{id:"通知器",text:"通知器",depth:3},{id:"事件",text:"事件",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"在带认证的-nginx-反向代理后启用-html5-推送通知",text:"在带认证的 NGINX 反向代理后启用 HTML5 推送通知",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"HTML5 Push Notifications",headingTitle:"HTML5 Push Notifications",frontmatter:{title:"HTML5 Push Notifications",ha_release:.27,ha_domain:"html5",related:[{url:"https://developer.mozilla.org/en-US/docs/Web/API/Notifications_API"},{title:"MDN Notifications API 文档"},{url:"https://support.google.com/webmasters/answer/9008080#domain_name_verification"},{title:"域名验证"}],ha_integration_type:"service",ha_category:["Push notifications"],ha_iot_class:"Cloud Push",ha_config_flow:!0,ha_codeowners:["@alexyao2015","@tr4nt0r"],ha_platforms:["event","notify"],description:"关于如何在 Home Assistant 中使用 HTML5 推送通知平台的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中使用 HTML5 推送通知平台的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:a})}}]);