"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["yc2"],{Oq(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),d=r.r("A");function a(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.p,{children:["以下是常见问题列表和解决这些问题的故障排除建议。如需更多支持，请",(0,i.jsx)(s.a,{href:"/companion/troubleshooting/more-help.html",children:"查看更多帮助页面"})]}),`
`,(0,i.jsxs)(s.h2,{id:"应用在设置时崩溃",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#应用在设置时崩溃",children:"#"}),"应用在设置时崩溃"]}),`
`,(0,i.jsxs)(s.p,{children:['如果您运行的是 Home Assistant 0.110，并且应用在设置期间点击"继续"后崩溃，您需要为 ',(0,i.jsx)(s.code,{children:"internal_url"})," 和 ",(0,i.jsx)(s.code,{children:"external_url"})," 添加值。这可以通过用户界面在您的",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/general/",rel:"noopener noreferrer",target:"_blank",children:"常规设置"}),'中完成。如果您没有看到此部分，可能需要先从个人资料页面打开"高级模式"。如果这些字段被禁用，很可能是您的配置存储在 ',(0,i.jsx)(s.code,{children:"configuration.yaml"})," 中，在这种情况下，在 ",(0,i.jsx)(s.code,{children:"homeassistant:"})," 下添加条目，即："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"homeassistant"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"  ..."})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  external_url"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" URL"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  internal_url"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" URL"})]})]})})}),`
`,(0,i.jsxs)(s.p,{children:["将 ",(0,i.jsx)(s.code,{children:"URL"})," 替换为您用于访问 Home Assistant 实例的地址。",(0,i.jsx)(s.code,{children:"internal_url"})," 和 ",(0,i.jsx)(s.code,{children:"external_url"})," 的值可以相同，并且应该与您在 ",(0,i.jsx)(s.code,{children:"configuration.yaml"})," 的 ",(0,i.jsx)(s.code,{children:"http:"})," 中的 ",(0,i.jsx)(s.code,{children:"url:"})," 相同。"]}),`
`,(0,i.jsx)(s.p,{children:"当您保存这些更改后，重启 Home Assistant，在 Home Assistant 完成重启后，重新打开应用。"}),`
`,(0,i.jsxs)(s.h2,{id:"我在-dev-services-面板中看不到我设备的-notifymobile_app-操作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我在-dev-services-面板中看不到我设备的-notifymobile_app-操作",children:"#"}),"我在 ",(0,i.jsx)(s.code,{children:"dev-services"})," 面板中看不到我设备的 ",(0,i.jsx)(s.code,{children:"notify.mobile_app"})," 操作"]}),`
`,(0,i.jsxs)(s.p,{children:["一旦您",(0,i.jsx)(s.a,{href:"/companion/getting_started/index.html",children:"设置"}),"了伴侣应用，您需要重启 Home Assistant 才能注册 ",(0,i.jsx)(s.code,{children:"notify.mobile_app"})," 操作。在 iOS 上，如果您在设置期间授予了通知权限，将创建 ",(0,i.jsx)(s.code,{children:"notify.mobile_app_<Device_ID>"})," 操作；在 Android 上，操作将在重启后出现。如果您看不到这个，请在 iOS 上",(0,i.jsx)(s.a,{href:"https://support.apple.com/HT201330",rel:"noopener noreferrer",target:"_blank",children:"强制退出"}),"或在 Android 上强制停止。然后重新启动伴侣应用，最后重启您的 Home Assistant 实例。该操作现在应该列在 ",(0,i.jsx)(s.code,{children:"开发者工具 > 操作"})," 面板中。"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.img,{src:"/companion-assets/iOS.svg",alt:"iOS",style:{height:"1em",verticalAlign:"middle"}}),' 如果您在 iOS 上看不到该操作，请检查应用内的通知设置（向右滑动以显示侧边栏，然后点击"',(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config/",rel:"noopener noreferrer",target:"_blank",children:"设置"}),'"，然后点击"伴侣应用"，再点击"通知"）。如果"Push ID"框为空，请点击其下方的重置按钮。']}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.img,{src:"/companion-assets/android.svg",alt:"Android",style:{height:"1em",verticalAlign:"middle"}})," 如果您在 Android 上仍然看不到该操作，请按照步骤",(0,i.jsx)(s.a,{href:"#%E9%87%8D%E6%96%B0%E5%BC%80%E5%A7%8B%E4%BD%BF%E7%94%A8-android-%E5%BA%94%E7%94%A8",children:"重新开始"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"我有-notifymobile_app_device_id-操作但没有收到通知",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我有-notifymobile_app_device_id-操作但没有收到通知",children:"#"}),"我有 ",(0,i.jsx)(s.code,{children:"notify.mobile_app_<Device_ID>"})," 操作但没有收到通知"]}),`
`,(0,i.jsxs)(s.p,{children:["首先，检查您的消息负载是否有效。查看",(0,i.jsx)(s.a,{href:"/companion/notifications/basic.html",children:"通知文档"}),"中的示例，或在 ",(0,i.jsx)(s.code,{children:"开发者工具 > 服务"})," 页面上尝试向您的 ",(0,i.jsx)(s.code,{children:"notify.mobile_app_<Device_ID>"})," 服务发送以下简单示例。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsx)(s.code,{children:(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"message"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Hello World"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})]})})})}),`
`,(0,i.jsx)(s.p,{children:"如果此通知被送达，问题很可能出在您的负载上。"}),`
`,(0,i.jsx)(s.p,{children:"如果上述方法不起作用，请尝试以下操作："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.em,{children:"检查您的消息限制："})," 为了让我们提供免费的通知服务，每个应用目标每天限制 500 条通知。",(0,i.jsx)(s.a,{href:"/companion/notifications/commands.html#request-location-updates",children:"位置更新"}),"和其他特殊通知不计入此限制。",(0,i.jsx)(s.img,{src:"/companion-assets/iOS.svg",alt:"iOS",style:{height:"1em",verticalAlign:"middle"}}),' 在 iOS 中，您可以在伴侣应用中检查剩余通知，方法是向右滑动打开侧边栏，点击"',(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config/",rel:"noopener noreferrer",target:"_blank",children:"设置"}),'"，然后点击"伴侣应用"再点击"通知"，滚动到页面底部。限制每天午夜 UTC 重置。']}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.em,{children:"重置您的 Push ID 令牌："})," ",(0,i.jsx)(s.img,{src:"/companion-assets/iOS.svg",alt:"iOS",style:{height:"1em",verticalAlign:"middle"}})," 如果您检查后仍有剩余通知，您可以在",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config/",rel:"noopener noreferrer",target:"_blank",children:"设置"}),'的"伴侣应用"页面内的"通知"页面顶部重置您的通知。执行此操作后，您可能需要',(0,i.jsx)(s.a,{href:"https://support.apple.com/HT201330",rel:"noopener noreferrer",target:"_blank",children:"强制退出"})," iOS 伴侣应用，然后重新打开应用，最后重启您的 Home Assistant 实例。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.em,{children:"检查您的系统设置："})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.img,{src:"/companion-assets/iOS.svg",alt:"iOS",style:{height:"1em",verticalAlign:"middle"}}),' 在 iOS 设置应用中，导航到通知，然后选择 Home Assistant，并确保"允许通知"已打开。']}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.img,{src:"/companion-assets/android.svg",alt:"Android",style:{height:"1em",verticalAlign:"middle"}}),' 在 Android 设置应用中，导航到应用，然后选择 Home Assistant，然后选择通知，并确保"所有 Home Assistant 通知"已打开。如果您只收到部分通知，请检查您使用的',(0,i.jsx)(s.a,{href:"/companion/notifications/basic.html",children:"通知渠道"}),"#notification-channels)是否已打开。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.em,{children:"重新开始使用 Android 应用："})," ",(0,i.jsx)(s.img,{src:"/companion-assets/android.svg",alt:"Android",style:{height:"1em",verticalAlign:"middle"}})," 如果您仍然无法在 Android 应用中收到通知，请尝试",(0,i.jsx)(s.a,{href:"#%E9%87%8D%E6%96%B0%E5%BC%80%E5%A7%8B%E4%BD%BF%E7%94%A8-android-%E5%BA%94%E7%94%A8",children:"重新开始"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"我收到-ssl-错误和或离家时无法连接到我的-home-assistant-实例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我收到-ssl-错误和或离家时无法连接到我的-home-assistant-实例",children:"#"}),"我收到 SSL 错误和/或离家时无法连接到我的 Home Assistant 实例"]}),`
`,(0,i.jsxs)(s.p,{children:["这通常发生在您启用了 ",(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/cloud/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Cloud"})," 但没有打开",(0,i.jsx)(s.a,{href:"https://www.nabucasa.com/config/remote/",rel:"noopener noreferrer",target:"_blank",children:"远程 UI"})," 时。要解决此问题，请启用",(0,i.jsx)(s.a,{href:"https://www.nabucasa.com/config/remote/",rel:"noopener noreferrer",target:"_blank",children:"远程 UI"}),'，或向右滑动打开侧边栏，点击"设置"，然后点击"伴侣应用"，在"设置"下点击"连接"。确保"通过云连接"旁边的开关已关闭，并在"外部 URL"字段中输入您的 Home Assistant 实例的远程地址。此地址必须是加密连接，有关设置到 Home Assistant 实例的加密远程连接的说明，请参阅 ',(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/docs/configuration/remote/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant 文档"}),"或",(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/docs/ecosystem/certificates/lets_encrypt/",rel:"noopener noreferrer",target:"_blank",children:"此使用 Duck DNS 设置 Let's Encrypt 的指南"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["如果您根本没有设置 ",(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/cloud/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Cloud"}),"，问题很可能是远程连接不安全。伴侣应用需要加密连接来进行远程连接。请参阅 ",(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/docs/configuration/remote/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant 文档"}),"或",(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/docs/ecosystem/certificates/lets_encrypt/",rel:"noopener noreferrer",target:"_blank",children:"此使用 Duck DNS 设置 Let's Encrypt 的指南"}),"以获取设置安全连接的说明。"]}),`
`,(0,i.jsxs)(s.h2,{id:"home-assistant-中的某些功能在桌面上的工作方式不同",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-中的某些功能在桌面上的工作方式不同",children:"#"}),"Home Assistant 中的某些功能在桌面上的工作方式不同"]}),`
`,(0,i.jsx)(s.p,{children:"这可能不是伴侣应用的问题，而更可能是 Home Assistant 或表现异常的特定组件的问题。要测试原因，请尝试以下步骤。"}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"首先，在 iOS 伴侣应用中向下滑动以刷新您的视图。在 Android 应用中强制停止应用程序并重新启动它。"}),`
`,(0,i.jsxs)(s.li,{children:["如果问题仍然存在，在 Safari/Chrome 浏览器中打开您的 Home Assistant 实例（您可能需要登录）。如果问题在 Safari/Chrome 中存在，请在 ",(0,i.jsx)(s.a,{href:"https://github.com/home-assistant/frontend/issues",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant 前端 GitHub"})," 或如果是自定义组件，与该组件的开发者提出问题。在您的问题报告中，说明问题在移动浏览器上查看时存在，不一定是伴侣应用。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果问题在 Safari 中没有发生，请在 ",(0,i.jsx)(s.a,{href:"https://github.com/home-assistant/iOS/issues",rel:"noopener noreferrer",target:"_blank",children:"iOS 伴侣应用 GitHub"})," 或 ",(0,i.jsx)(s.a,{href:"https://github.com/home-assistant/android/issues",rel:"noopener noreferrer",target:"_blank",children:"Android 伴侣应用 GitHub"})," 提出问题。请说明您遵循了这些步骤，问题只发生在伴侣应用中。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"状态栏顶部带有手机wi-fi-信号强度的栏与我的主题不匹配",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#状态栏顶部带有手机wi-fi-信号强度的栏与我的主题不匹配",children:"#"}),"状态栏（顶部带有手机/Wi-Fi 信号强度的栏）与我的主题不匹配"]}),`
`,(0,i.jsxs)(s.p,{children:["如果您使用的是 2020.2 之前的 iOS 应用或 Android 应用，要将状态栏的颜色更改为与您的 Home Assistant 主题匹配，请使用 ",(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/components/frontend/#theme-automation",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.code,{children:"frontend.set_theme"})})," 操作而不是 Home Assistant 个人资料页面中的下拉菜单。使用该操作将生成一个事件，允许伴侣应用检测主题更改并将正确的颜色应用于状态栏。有关使用哪些键的详细信息，请参阅",(0,i.jsx)(s.a,{href:"/companion/integrations/theming.html",children:"主题"}),"文档。请注意，颜色必须在您的主题中指定为十六进制值（例如 ",(0,i.jsx)(s.code,{children:"#0099ff"}),"），不支持通过变量名指定元素颜色。"]}),`
`,(0,i.jsxs)(s.h2,{id:"我在多个设备上运行伴侣应用sensor-名称太相似且令人困惑我该怎么办",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我在多个设备上运行伴侣应用sensor-名称太相似且令人困惑我该怎么办",children:"#"}),"我在多个设备上运行伴侣应用，",(0,i.jsx)(s.code,{children:"sensor"})," 名称太相似且令人困惑，我该怎么办？"]}),`
`,(0,i.jsxs)(s.p,{children:["从 Home Assistant Core 0.106 开始，默认传感器名称将在 iOS 设置应用或 Android 伴侣应用配置页面中设置您的设备名称注册。目前，您需要按照以下步骤从 Home Assistant 配置页面的",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:"集成仪表板"}),"中重命名每个传感器。"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["转到配置中的",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:"集成仪表板"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:['找到与您希望重命名传感器的设备对应的"移动应用：',(0,i.jsx)(s.em,{children:"设备名称"}),'"集成并打开它']}),`
`,(0,i.jsx)(s.li,{children:"对于您希望重命名的每个传感器，点击或点击传感器名称，然后点击齿轮符号。"}),`
`,(0,i.jsxs)(s.li,{children:['在"实体 ID"下，根据需要更改实体 ID。',(0,i.jsx)(s.strong,{children:"不要"}),"更改 ID 的 ",(0,i.jsx)(s.code,{children:"sensor."})," 或 ",(0,i.jsx)(s.code,{children:"device_tracker."})," 部分"]}),`
`,(0,i.jsx)(s.li,{children:"对您希望重命名的每个传感器重复步骤 4 和 5"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"下拉手动刷新应用更新位置时出现-kclerror",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#下拉手动刷新应用更新位置时出现-kclerror",children:"#"}),"下拉手动刷新应用/更新位置时出现 ",(0,i.jsx)(s.code,{children:"kCLError"})]}),`
`,(0,i.jsx)(s.p,{children:'要解决此问题，请在 iOS 设置 > 隐私 > 位置服务中将 Home Assistant 应用的位置权限更改为"始终"。'}),`
`,(0,i.jsxs)(s.h2,{id:"人员实体未更新最近位置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#人员实体未更新最近位置",children:"#"}),"人员实体未更新最近位置"]}),`
`,(0,i.jsxs)(s.p,{children:["如果您使用的是 ",(0,i.jsx)(s.code,{children:"person"})," 实体而不是提供的 ",(0,i.jsx)(s.code,{children:"device_tracker"})," 实体，您有时可能会注意到 ",(0,i.jsx)(s.code,{children:"person"})," 实体状态没有按您的预期更新。默认情况下，您使用应用登录的任何新设备都将作为跟踪器添加到登录的人员中，这可能会导致此问题。您可以按照以下步骤检查 ",(0,i.jsx)(s.code,{children:"person"})," 实体："]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["转到",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/people/",rel:"noopener noreferrer",target:"_blank",children:"人员"})]}),`
`,(0,i.jsx)(s.li,{children:"选择有跟踪器问题的人员"}),`
`,(0,i.jsx)(s.li,{children:"查看属于此人员的设备"}),`
`,(0,i.jsx)(s.li,{children:"移除任何位于家中或不再使用的设备。在此列表中只保留与您一起出行的设备。"}),`
`,(0,i.jsx)(s.li,{children:"保存更改"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"重新开始使用-android-应用",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新开始使用-android-应用",children:"#"}),"重新开始使用 Android 应用"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.img,{src:"/companion-assets/android.svg",alt:"Android",style:{height:"1em",verticalAlign:"middle"}})," 有时您可能需要重新开始使用 Android 应用，因为新功能可能无法正常工作或出现一些奇怪的情况。请确保精确遵循每一步，不要跳过任何内容。"]}),`
`,(0,i.jsx)(d.P,{type:"info",title:"Info",children:(0,i.jsxs)(s.p,{children:[`
并非所有但有些问题可以通过简单地从应用注销并重新登录来解决。如果您在服务器中设置了`,(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/docs/authentication/providers/#trusted-networks",rel:"noopener noreferrer",target:"_blank",children:"受信任的网络"}),"，请确保输入您的凭据登录应用，以便应用在不在受信任网络时仍能继续工作。如果您尝试注销并重新登录后问题仍然存在，请继续执行以下步骤。"]})}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["检查 Home Assistant Core、",(0,i.jsx)(s.a,{href:"https://play.google.com/store/apps/details?id=io.homeassistant.companion.android",rel:"noopener noreferrer",target:"_blank",children:"Android 应用"}),"和 ",(0,i.jsx)(s.a,{href:"https://play.google.com/store/apps/details?id=com.google.android.webview",rel:"noopener noreferrer",target:"_blank",children:"Android System WebView"})," 是否都是最新的。"]}),`
`,(0,i.jsx)(s.li,{children:"清除 Android 应用中的存储或应用数据。不要假设卸载和重新安装是安全的，因为这会触发自动备份，而我们要避免这种情况。"}),`
`,(0,i.jsxs)(s.li,{children:["在 Home Assistant 中导航到",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:"集成仪表板"}),"。移除相关设备的移动应用条目。如果您看到超过 1 个，请全部移除。"]}),`
`,(0,i.jsx)(s.li,{children:"重启 Home Assistant。"}),`
`,(0,i.jsx)(s.li,{children:"重新登录 Android 应用。如果您有超过 1 个设备，请确保在入门期间重命名设备。记得使用您的凭据而不是受信任网络登录。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"android-应用中设备跟踪器未更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#android-应用中设备跟踪器未更新",children:"#"}),"Android 应用中设备跟踪器未更新"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.img,{src:"/companion-assets/android.svg",alt:"Android",style:{height:"1em",verticalAlign:"middle"}})," 如果您发现设备跟踪器没有按您的预期更新，请按照以下步骤确保最佳设置。"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`确保您的设备和服务器满足位置跟踪的先决条件：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["为您的服务器启用",(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/docs/configuration/remote/",rel:"noopener noreferrer",target:"_blank",children:"远程访问"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config/",rel:"noopener noreferrer",target:"_blank",children:"设置"})," > 伴侣应用 > 管理传感器中，启用以下",(0,i.jsx)(s.strong,{children:"位置传感器"}),`：后台位置、位置区域和单次精确位置。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"如果您使用多个服务器，请确保每个传感器在正确的服务器上已启用。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["如果您不是从 Play 商店安装的应用，请验证您使用的是",(0,i.jsxs)(s.a,{href:"/companion/core/android-flavors.html",children:[(0,i.jsx)(s.code,{children:"full"})," 版本"]}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果您使用 ",(0,i.jsx)(s.code,{children:"person"})," 实体进行跟踪，请仔细检查它是否",(0,i.jsx)(s.a,{href:"#%E4%BA%BA%E5%91%98%E5%AE%9E%E4%BD%93%E6%9C%AA%E6%9B%B4%E6%96%B0%E6%9C%80%E8%BF%91%E4%BD%8D%E7%BD%AE",children:"设置正确"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.li,{children:"确保应用已授予位置权限，始终允许。（在 Android 12 及更新版本上，提示时允许精确位置）"}),`
`,(0,i.jsx)(s.li,{children:"确保设备上已启用位置（GPS）。"}),`
`,(0,i.jsxs)(s.li,{children:[`允许后台访问并为应用关闭"电池优化"。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["您可以在",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config/",rel:"noopener noreferrer",target:"_blank",children:"设置"})," > 伴侣应用中检查后台访问。设置应显示勾号 ✔️。"]}),`
`,(0,i.jsx)(s.li,{children:"某些制造商可能会添加额外的电池节省功能（例如：省电模式），请确保也禁用所有这些功能。您通常可以从系统设置应用访问这些功能。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`为应用开启无限制数据。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"如果数据节省模式开启，Home Assistant 可能无法正确发送/接收数据。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"有时上述步骤仍然不会导致位置更新到达您的服务器。应用可能会收到大量位置更新并跳过其中一些。要确定原因，请查看应用位置历史日志。"}),`
`,(0,i.jsxs)(s.p,{children:["转到",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config/",rel:"noopener noreferrer",target:"_blank",children:"设置"})," > 伴侣应用 > 故障排除 > 位置跟踪并启用位置历史。应用现在将保留过去 48 小时内收到的所有位置更新的日志。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:'每次更新将显示来源（例如，"后台位置"）和结果（例如，"已发送"）。应用在发送之前会验证位置是否有效，更新可能会由于时间、准确性、重复或其他原因而被跳过。'}),`
`,(0,i.jsx)(s.li,{children:"应用应该每小时多次接收更新。如果您在启用历史记录后没有看到更新，请确保遵循前面提到的步骤。没有位置历史通常是由于 Home Assistant 应用的后台访问受限，或 Android 系统杀死了应用。"}),`
`,(0,i.jsxs)(s.li,{children:["如果由于准确性而跳过多次更新，请检查 GPS 坐标以确保它们正确，并考虑增加",(0,i.jsx)(s.a,{href:"/companion/core/location.html#location-sensor-settings",children:"准确性的传感器设置"}),"。例如，如果您看到有效位置被跳过，准确性约为 ",(0,i.jsx)(s.code,{children:"350"}),"，则将最小准确性设置设为 ",(0,i.jsx)(s.code,{children:"400"})," 作为缓冲。较大的值也可能导致不一致的结果，因此以日志中的有效报告为准。"]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"手动审查步骤"}),`
`,(0,i.jsxs)(s.p,{children:["您还可以使用",(0,i.jsx)(s.a,{href:"#android-crash-logs",children:"崩溃日志"}),"手动查看位置历史以确定发生了什么。这些日志包含更多详细信息，但仅在应用打开时保留。整个位置决策过程都会打印到日志中，以帮助您了解正在发生的事情。当您查看日志时，请注意包含 ",(0,i.jsx)(s.code,{children:"LocBroadcastReceiver"})," 的行以跟踪决策。请记住，您需要大约 10 分钟的日志，因此您可能需要在问题发生时保持应用打开以生成更长的日志。"]}),`
`,(0,i.jsx)(s.p,{children:"下面是一个您可以期望看到的示例，以确保位置更新传到手机。应用在将其发送回去之前会验证位置是否有效。这些是收到重复位置时您可以期望看到的日志。如果自上次更新发送以来位置没有更改 15 分钟，应用将不会向服务器发送相同的位置更新。"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"2021-02-03 09:03:00.900 7306-7306/? D/LocBroadcastReceiver: Received location update."})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"2021-02-03 09:03:00.903 7306-7306/? D/LocBroadcastReceiver: Last Location: "})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"    Coords:(37.4220656, -122.0840897)"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"    Accuracy: 4.663"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"    Bearing: 86.759346"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"2021-02-03 09:03:00.903 7306-7306/? D/LocBroadcastReceiver: Begin evaluating if location update should be skipped"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"2021-02-03 09:03:00.903 7306-7306/? D/LocBroadcastReceiver: Received location that is 74 milliseconds old, 1612371780829 compared to 1612371780903 with source fused"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"2021-02-03 09:03:00.903 7306-7306/? D/LocBroadcastReceiver: Duplicate location received, not sending to HA"})})]})})}),`
`,(0,i.jsx)(s.p,{children:"下面您将找到成功位置结果的预期日志。如果您没有看到这样的行，请确保遵循前面提到的步骤。"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"2021-02-03 09:06:34.241 7306-7306/? D/LocBroadcastReceiver: Received location update."})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"2021-02-03 09:06:34.245 7306-7306/? D/LocBroadcastReceiver: Last Location: "})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"    Coords:(37.4220656, -122.0840897)"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"    Accuracy: 13.279"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"    Bearing: 0.0"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"2021-02-03 09:06:34.245 7306-7306/? D/LocBroadcastReceiver: Begin evaluating if location update should be skipped"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"2021-02-03 09:06:34.245 7306-7306/? D/LocBroadcastReceiver: Received location that is 1126 milliseconds old, 1612371993119 compared to 1612371994245 with source fused"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"2021-02-03 09:06:34.309 7306-7430/? D/LocBroadcastReceiver: Location update sent successfully"})})]})})}),`
`,(0,i.jsx)(s.p,{children:"日志将指示报告是否由于时间、准确性、重复或其他原因而被跳过。"}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["如果您在遵循上述步骤后仍然没有收到位置更新，并认为这不正确，请提交 GitHub ",(0,i.jsx)(s.a,{href:"https://github.com/home-assistant/android/issues/new?assignees=&labels=bug&template=Bug_report.md&title=",rel:"noopener noreferrer",target:"_blank",children:"问题"}),"。如果可能，请附上此故障排除步骤的至少 10 分钟日志，以便其他人更容易帮助您（可能会被请求）。"]}),`
`,(0,i.jsxs)(s.h2,{id:"在-android-上使用自签名证书导致空白页面",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-android-上使用自签名证书导致空白页面",children:"#"}),"在 Android 上使用自签名证书导致空白页面"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.img,{src:"/companion-assets/android.svg",alt:"Android",style:{height:"1em",verticalAlign:"middle"}})," 如果您在 Android 上使用自签名证书，那么在输入和/或选择您的 Home Assistant 实例后，您可能会卡在空白屏幕上。要解决此问题，您需要确保 URL 有效，并将证书导入到 Android 的受信任证书中。执行此操作的步骤可以在",(0,i.jsx)(s.a,{href:"https://support.google.com/nexus/answer/2844832?hl=en",rel:"noopener noreferrer",target:"_blank",children:"这里"}),"找到。这些步骤是为 Android 9+ 的设备编写的，但对于较旧的受支持设备非常接近。"]}),`
`,(0,i.jsxs)(s.h2,{id:"android-小部件不工作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#android-小部件不工作",children:"#"}),"Android 小部件不工作"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.img,{src:"/companion-assets/android.svg",alt:"Android",style:{height:"1em",verticalAlign:"middle"}})," 如果您发现小部件不再工作，这些步骤可能会帮助您解决问题。"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"检查设备上的数据节省模式是否已禁用，小部件在启用时将不工作。"}),`
`,(0,i.jsx)(s.li,{children:"检查 Home Assistant 应用的后台数据是否已启用。"}),`
`,(0,i.jsx)(s.li,{children:"移除并重新创建小部件。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"通知操作太相似或在-android-中不显示",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通知操作太相似或在-android-中不显示",children:"#"}),"通知操作太相似或在 Android 中不显示"]}),`
`,(0,i.jsx)(s.p,{children:"如果您有超过 1 台相同型号的设备，并且登录后在伴侣应用配置中没有重命名您的设备，那么您可能会有冲突。"}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["在侧边栏中导航到",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config/",rel:"noopener noreferrer",target:"_blank",children:"设置"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:'点击"伴侣应用"'}),`
`,(0,i.jsx)(s.li,{children:"在设备注册下更改设备名称。"}),`
`,(0,i.jsxs)(s.li,{children:["重启 Home Assistant 以注册新的通知操作。（即 ",(0,i.jsx)(s.code,{children:"notify.mobile_app_<device_name>"}),"）"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"传感器缺失或未更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器缺失或未更新",children:"#"}),"传感器缺失或未更新"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.img,{src:"/companion-assets/iOS.svg",alt:"iOS",style:{height:"1em",verticalAlign:"middle"}}),' 当应用不在前台时，传感器更新与位置更新绑定，因此您需要确保在 iOS 设置中将位置权限设置为"始终允许"。']}),`
`,(0,i.jsx)(s.p,{children:"应用也会尝试在后台发送更新，但是这些更新的频率由 iOS 决定，并且为了保护电池寿命而受到严格限制。iOS 使用一个内部指标（对应用开发者不可见）来优先处理应用的后台活动。您更多使用的应用将被允许更频繁地在后台做更多事情，这意味着您越多使用伴侣应用，iOS 将学习到该应用对您很重要，并允许通过后台获取更频繁地更新。"}),`
`,(0,i.jsxs)(s.p,{children:["如果您想确保在设备开始充电或电池电量低于或高于某个限制时更新传感器，最可靠的方法是在 iOS 的",(0,i.jsx)(s.a,{href:"/companion/integrations/siri-shortcuts.html",children:"快捷指令"}),'应用中使用自动化。将"When"部分设置为所需条件，在"Do"部分选择 Home Assistant 的"更新传感器"操作。您很可能想要关闭"运行前询问"以避免在发送更新之前被提示。由于 iOS 的限制，当这些更新发送时，您将始终看到来自快捷指令应用的通知。']}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.img,{src:"/companion-assets/android.svg",alt:"Android",style:{height:"1em",verticalAlign:"middle"}})," 在 Android 上，传感器会在有更新时显示。有些会在启用后立即显示，其他的会在授予权限并检索状态后显示。如果您没有看到传感器，您可能需要等待传感器获取状态更新，以便它可以将其发送到您的 Home Assistant 服务器。"]}),`
`,(0,i.jsxs)(s.h2,{id:"文本转语音通知不工作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#文本转语音通知不工作",children:"#"}),"文本转语音通知不工作"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.img,{src:"/companion-assets/android.svg",alt:"Android",style:{height:"1em",verticalAlign:"middle"}})," 检查",(0,i.jsx)(s.a,{href:"https://play.google.com/store/apps/details?id=com.google.android.tts",rel:"noopener noreferrer",target:"_blank",children:"语音识别与合成"}),"是否已更新。检查它是否也设置为默认的文本转语音引擎，这可能是某些制造商所要求的。"]}),`
`,(0,i.jsxs)(s.h2,{id:"android-崩溃日志",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#android-崩溃日志",children:"#"}),"Android 崩溃日志"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.img,{src:"/companion-assets/android.svg",alt:"Android",style:{height:"1em",verticalAlign:"middle"}})," Android 应用使用 Google 的 ADB ",(0,i.jsx)(s.a,{href:"https://developer.android.com/studio/command-line/logcat",rel:"noopener noreferrer",target:"_blank",children:"Logcat"})," 功能来记录错误。有时您可能希望检查日志，或者开发者可能会要求提供崩溃日志以解决您的问题。在",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config/",rel:"noopener noreferrer",target:"_blank",children:"设置"}),"伴侣应用 > 故障排除 > 显示和分享日志下有一个选项。此功能使刷新、分享和查看日志变得更加容易。然后，当您想要创建",(0,i.jsx)(s.a,{href:"https://github.com/home-assistant/android/issues/new?assignees=&labels=bug&template=Bug_report.md&title=",rel:"noopener noreferrer",target:"_blank",children:"问题"}),"或当开发者要求它们来解决问题时，可以使用这些日志。需要注意的是，设备日志可能包含也可能不包含敏感信息，如您的 Home Assistant URL，因此在分享之前确保删除敏感信息。"]}),`
`,(0,i.jsxs)(s.h2,{id:"android-应用电池消耗",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#android-应用电池消耗",children:"#"}),"Android 应用电池消耗"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.img,{src:"/companion-assets/android.svg",alt:"Android",style:{height:"1em",verticalAlign:"middle"}})," Android 应用提供许多功能，其中一些可能比其他功能消耗更多电池。应用上的默认设置力求使应用尽可能省电。可能会出现您启用某个功能导致比预期更多电池消耗的情况。本节将列出在您决定",(0,i.jsx)(s.a,{href:"#%E9%87%8D%E6%96%B0%E5%BC%80%E5%A7%8B%E4%BD%BF%E7%94%A8-android-%E5%BA%94%E7%94%A8",children:"重新开始"}),"之前需要在应用程序上检查的所有内容。对于以下选项，您需要转到伴侣应用设置逐个检查并禁用它们。"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"如果在完整版上，检查高精度模式是否没有一直启用。"}),`
`,(0,i.jsx)(s.li,{children:'如果在完整版上，检查单次精确位置传感器是否没有启用"包含在传感器更新中"选项。'}),`
`,(0,i.jsx)(s.li,{children:'检查持久连接是否设置为"从不"。'}),`
`,(0,i.jsx)(s.li,{children:"如果蓝牙发射器传感器已启用，检查发射器是否没有一直开启，只在您希望使用时启用它。"}),`
`,(0,i.jsx)(s.li,{children:'检查传感器更新频率是否设置为"正常"。'}),`
`,(0,i.jsx)(s.li,{children:"检查没有任何通知传感器在其各自的设置中禁用允许列表。您总是希望定义一个允许列表以防止严重的电池使用。"}),`
`,(0,i.jsx)(s.li,{children:"如果您的默认仪表板包含任何类型的直播流，请尝试移除或将默认仪表板替换为没有直播流的仪表板。"}),`
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(a,{...e})}):a(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["companion%2Ftroubleshooting%2Fsetup.md"]={toc:[{id:"应用在设置时崩溃",text:"应用在设置时崩溃",depth:2},{id:"我在-dev-services-面板中看不到我设备的-notifymobile_app-操作",text:"我在 `dev-services` 面板中看不到我设备的 `notify.mobile_app` 操作",depth:2},{id:"我有-notifymobile_app_device_id-操作但没有收到通知",text:"我有 `notify.mobile_app_<Device_ID>` 操作但没有收到通知",depth:2},{id:"我收到-ssl-错误和或离家时无法连接到我的-home-assistant-实例",text:"我收到 SSL 错误和/或离家时无法连接到我的 Home Assistant 实例",depth:2},{id:"home-assistant-中的某些功能在桌面上的工作方式不同",text:"Home Assistant 中的某些功能在桌面上的工作方式不同",depth:2},{id:"状态栏顶部带有手机wi-fi-信号强度的栏与我的主题不匹配",text:"状态栏（顶部带有手机/Wi-Fi 信号强度的栏）与我的主题不匹配",depth:2},{id:"我在多个设备上运行伴侣应用sensor-名称太相似且令人困惑我该怎么办",text:"我在多个设备上运行伴侣应用，`sensor` 名称太相似且令人困惑，我该怎么办？",depth:2},{id:"下拉手动刷新应用更新位置时出现-kclerror",text:"下拉手动刷新应用/更新位置时出现 `kCLError`",depth:2},{id:"人员实体未更新最近位置",text:"人员实体未更新最近位置",depth:2},{id:"重新开始使用-android-应用",text:"重新开始使用 Android 应用",depth:2},{id:"android-应用中设备跟踪器未更新",text:"Android 应用中设备跟踪器未更新",depth:2},{id:"在-android-上使用自签名证书导致空白页面",text:"在 Android 上使用自签名证书导致空白页面",depth:2},{id:"android-小部件不工作",text:"Android 小部件不工作",depth:2},{id:"通知操作太相似或在-android-中不显示",text:"通知操作太相似或在 Android 中不显示",depth:2},{id:"传感器缺失或未更新",text:"传感器缺失或未更新",depth:2},{id:"文本转语音通知不工作",text:"文本转语音通知不工作",depth:2},{id:"android-崩溃日志",text:"Android 崩溃日志",depth:2},{id:"android-应用电池消耗",text:"Android 应用电池消耗",depth:2}],title:"故障排除",headingTitle:"故障排除",frontmatter:{title:"故障排除",description:"以下是常见问题列表和解决这些问题的故障排除建议。如需更多支持，请查看更多帮助页面(more-help.md)。 本页属于 Home Assistant 配套应用文档，适合查阅 iOS、Android、通知、传感器与移动端能力。",id:"faqs"},description:"以下是常见问题列表和解决这些问题的故障排除建议。如需更多支持，请查看更多帮助页面(more-help.md)。 本页属于 Home Assistant 配套应用文档，适合查阅 iOS、Android、通知、传感器与移动端能力。"},r.d(s,{},{default:l})}}]);