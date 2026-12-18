"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["0v7"],{rw(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),l=r.r("A");function t(e){let s={a:"a",br:"br",code:"code",div:"div",h1:"h1",h2:"h2",iframe:"iframe",img:"img",li:"li",p:"p",pre:"pre",span:"span",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"通用链接nfc-和-qr-标签",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通用链接nfc-和-qr-标签",children:"#"}),"通用链接、NFC 和 QR 标签"]}),`
`,(0,i.jsx)(s.p,{children:"对这些功能的支持正在积极开发中，可能尚未完全发布。"}),`

























`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"功能"}),(0,i.jsx)(s.th,{children:(0,i.jsx)(s.img,{src:"/companion-assets/iOS.svg",alt:"iOS",style:{height:"1em",verticalAlign:"middle"}})}),(0,i.jsxs)(s.th,{children:[(0,i.jsx)(s.img,{src:"/companion-assets/android.svg",alt:"Android",style:{height:"1em",verticalAlign:"middle"}})," Android"]})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"NFC 标签"}),(0,i.jsx)(s.td,{children:"2020.5"}),(0,i.jsx)(s.td,{children:"2.2.0"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"QR 标签"}),(0,i.jsx)(s.td,{children:"2020.5"}),(0,i.jsx)(s.td,{children:"2.2.0"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"旧式链接"}),(0,i.jsx)(s.td,{children:"2019.1"}),(0,i.jsx)(s.td,{children:"不支持"})]})]})]}),`
`,(0,i.jsxs)(s.h2,{id:"nfc-标签和二维码",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#nfc-标签和二维码",children:"#"}),"NFC 标签和二维码"]}),`
`,(0,i.jsxs)(s.p,{children:["Home Assistant 支持扫描标签作为自动化的触发器。扫描的标签会在",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tags/",rel:"noopener noreferrer",target:"_blank",children:"设置中的标签面板"}),"中收集。这允许您轻松管理已使用的标签并为它们提供友好的名称。"]}),`
`,(0,i.jsxs)(s.p,{children:["Home Assistant NFC 标签或二维码包含一个 URL，该 URL 将触发 Home Assistant 中触发标签扫描事件。格式是一个 URL ",(0,i.jsx)(s.code,{children:"https://www.home-assistant.io/tag/<标签ID>"}),"，以便 Android/iOS 知道将其路由到我们的应用。应用将提取标签标识符并将其直接发送到您的实例。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.img,{src:"/companion-assets/iOS.svg",alt:"iOS",style:{height:"1em",verticalAlign:"middle"}}),"将您的设备靠近 NFC 标签或扫描二维码将显示一个通知，点击后将启动应用并触发一个事件。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.img,{src:"/companion-assets/android.svg",alt:"Android",style:{height:"1em",verticalAlign:"middle"}})," 在 Android 上，将您的设备靠近 Home Assistant NFC 标签或扫描二维码将触发一个事件。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["触发的事件在 iOS 和 Android 上是相同的：",(0,i.jsx)(s.code,{children:"tag_scanned"}),"。例如，在自动化中，您可以使用",(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/docs/automation/trigger/#tag-trigger",rel:"noopener noreferrer",target:"_blank",children:"标签触发器"}),"来处理这些事件："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# 对于 https://www.home-assistant.io/tag/50A3C7C8-1FE7-4BE8-8DC9-06E07D41B63D"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 开门"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"platform"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" tag"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      tag_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 50A3C7C8-1FE7-4BE8-8DC9-06E07D41B63D"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"    # ..."})})]})})}),`
`,(0,i.jsx)(s.p,{children:"两个应用都支持读取和写入 NFC 标签。您可以使用随机生成的标签值（如上所示）或自定义值。"}),`
`,(0,i.jsx)(l.P,{type:"info",title:"Info",children:(0,i.jsx)(s.p,{children:`
某些 NFC 标签是只读的，不能用作 Home Assistant NFC 标签。其他标签可能只允许写入一次，之后就会变成只读。`})}),`
`,(0,i.jsxs)(s.h2,{id:"写入-nfc-标签",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#写入-nfc-标签",children:"#"}),"写入 NFC 标签"]}),`
`,(0,i.jsxs)(s.p,{children:["您可以通过打开应用 -> ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config/",rel:"noopener noreferrer",target:"_blank",children:"设置"})," -> 伴侣应用 -> NFC 卡片 -> 写入来写入 NFC 标签。"]}),`
`,(0,i.jsxs)(s.div,{className:"videoWrapper",children:[`
`,(0,i.jsx)(s.iframe,{width:"560",height:"315",src:"https://www.youtube-nocookie.com/embed/Xc120lClUgA",frameBorder:"0",allowFullScreen:!0}),`
`]}),`
`,(0,i.jsxs)(s.div,{className:"videoWrapper",children:[`
`,(0,i.jsx)(s.iframe,{width:"560",height:"315",src:"https://www.youtube-nocookie.com/embed/xE7wm1bxRLs",frameBorder:"0",allowFullScreen:!0}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"旧式通用链接",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#旧式通用链接",children:"#"}),"旧式通用链接"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.img,{src:"/companion-assets/iOS.svg",alt:"iOS",style:{height:"1em",verticalAlign:"middle"}}),(0,i.jsx)(s.br,{}),`
通用链接是 `,(0,i.jsx)(s.a,{href:"/companion/integrations/url-handler.html",children:"URL 处理器"}),"和 ",(0,i.jsx)(s.a,{href:"/companion/integrations/x-callback-url.html",children:"X-Callback-URL"}),"的替代方案。"]}),`
`,(0,i.jsxs)(s.p,{children:["应用已将 ",(0,i.jsx)(s.code,{children:"https://www.home-assistant.io/ios/"})," 下的所有 URL 注册为有效的通用链接。但是，目前应用只理解一个通用链接："]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.code,{children:"https://www.home-assistant.io/ios/nfc/?url=<您可以使用现有 URL 处理器的 URL>"})}),`
`,(0,i.jsx)(s.p,{children:"这允许 NFC 支持。您可以使用上述 URL 写入 NFC 标签，当您的设备看到该 NFC 标签时，将显示一个通知让您打开应用。"}),`
`,(0,i.jsx)(s.p,{children:"一旦您打开应用，它将执行您在 URL 中告诉它的任何操作。"}),`
`,(0,i.jsx)(s.p,{children:"如果多个服务器连接到 iOS 或 mac 应用，在打开通用链接时将提示您选择一个服务器。"})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["companion%2Fintegrations%2Funiversal-links.md"]={toc:[{id:"nfc-标签和二维码",text:"NFC 标签和二维码",depth:2},{id:"写入-nfc-标签",text:"写入 NFC 标签",depth:2},{id:"旧式通用链接",text:"旧式通用链接",depth:2}],title:"通用链接、NFC 和 QR 标签",headingTitle:"通用链接、NFC 和 QR 标签",frontmatter:{title:"通用链接、NFC 和 QR 标签",description:"对这些功能的支持正在积极开发中，可能尚未完全发布。 本页属于 Home Assistant 配套应用文档，适合查阅 iOS、Android、通知、传感器与移动端能力。",id:"universal-links"},description:"对这些功能的支持正在积极开发中，可能尚未完全发布。 本页属于 Home Assistant 配套应用文档，适合查阅 iOS、Android、通知、传感器与移动端能力。"},r.d(s,{},{default:a})}}]);