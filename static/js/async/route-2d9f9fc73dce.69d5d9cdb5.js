"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["e9o"],{ep(e,s,i){i.N(s);var t=i.r("X1"),r=i.r("l"),n=i.r("A");function l(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(s.h1,{id:"本地推送",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#本地推送",children:"#"}),"本地推送"]}),`
`,(0,t.jsxs)(s.p,{children:["本地推送使用 ",(0,t.jsx)(s.a,{href:"https://developers.home-assistant.io/docs/api/websocket",rel:"noopener noreferrer",target:"_blank",children:"WebSocket API"})," 将通知传递到您的设备，而不是使用 Apple 的推送通知服务或 Google 的 Firebase 云消息传递。"]}),`





















`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"平台"}),(0,t.jsx)(s.th,{children:"版本"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.img,{src:"/companion-assets/iOS.svg",alt:"iOS",style:{height:"1em",verticalAlign:"middle"}})}),(0,t.jsx)(s.td,{children:"2021.7"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.img,{src:"/companion-assets/macOS.svg",alt:"macOS",style:{height:"1em",verticalAlign:"middle"}})}),(0,t.jsx)(s.td,{children:"2021.7"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.img,{src:"/companion-assets/android.svg",alt:"Android",style:{height:"1em",verticalAlign:"middle"}})}),(0,t.jsx)(s.td,{children:"2022.2"})]})]})]}),`
`,(0,t.jsx)(n.P,{type:"info",title:"Info",children:(0,t.jsx)(s.p,{children:`
本地推送需要 HA core-2021.6 或更高版本，并结合上述支持的平台。`})}),`
`,(0,t.jsxs)(s.h2,{id:"要求",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#要求",children:"#"}),"要求"]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.img,{src:"/companion-assets/iOS.svg",alt:"iOS",style:{height:"1em",verticalAlign:"middle"}})," 有一些限制："]}),`
`,(0,t.jsxs)(s.ol,{children:[`
`,(0,t.jsx)(s.li,{children:"本地推送仅在通过内部 URL 连接时发生，并且需要配置 SSIDs 以将其视为内部。这是操作系统的限制，因为此功能是为低或最小连接情况设计的。"}),`
`,(0,t.jsx)(s.li,{children:"虽然很小，但当启用本地推送时，电池使用量会增加少量，因为它会保持与您的 HA 服务器的持续连接。您可以在服务器的连接设置中禁用它。"}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.img,{src:"/companion-assets/macOS.svg",alt:"macOS",style:{height:"1em",verticalAlign:"middle"}})," 只要应用正在运行，就会始终维持本地推送连接，并且不会对电池产生额外影响。"]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.img,{src:"/companion-assets/android.svg",alt:"Android",style:{height:"1em",verticalAlign:"middle"}})," 将按照您的配置维持本地推送连接。为了保持此连接，应用需要创建一个持久通知，您将能够在设备上最小化 ",(0,t.jsx)(s.code,{children:"Persistent Connection"}),' 的通知渠道以隐藏它。根据您的设置，这可能会对电池寿命产生不利影响。如果您使用的是精简版本，您需要将此设置保持为"始终"，并考虑授予应用后台访问权限以使连接更可靠。']}),`
`,(0,t.jsxs)(s.h2,{id:"速率限制",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#速率限制",children:"#"}),"速率限制"]}),`
`,(0,t.jsxs)(s.p,{children:["通过本地推送传递的通知不计入",(0,t.jsx)(s.a,{href:"/companion/notifications/details.html",children:"速率限制"}),"。"]}),`
`,(0,t.jsxs)(s.h2,{id:"配置",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.img,{src:"/companion-assets/iOS.svg",alt:"iOS",style:{height:"1em",verticalAlign:"middle"}})," 可以通过编辑服务器的内部连接设置来禁用本地推送。转到",(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config/",rel:"noopener noreferrer",target:"_blank",children:"设置"}),"，然后伴侣应用，点击服务器行，然后点击内部 URL。"]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.img,{src:"/companion-assets/macOS.svg",alt:"macOS",style:{height:"1em",verticalAlign:"middle"}})," 没有禁用本地推送的选项，请参阅上面的要求了解更多信息。"]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.img,{src:"/companion-assets/android.svg",alt:"Android",style:{height:"1em",verticalAlign:"middle"}})," 可以在",(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config/",rel:"noopener noreferrer",target:"_blank",children:"设置"}),"中配置本地推送设置，然后伴侣应用，点击服务器行，然后选择持久连接。"]}),`
`,(0,t.jsxs)(s.h2,{id:"查看状态",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#查看状态",children:"#"}),"查看状态"]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.img,{src:"/companion-assets/iOS.svg",alt:"iOS",style:{height:"1em",verticalAlign:"middle"}})," 和 ",(0,t.jsx)(s.img,{src:"/companion-assets/macOS.svg",alt:"macOS",style:{height:"1em",verticalAlign:"middle"}}),`：
您可以在`,(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config/",rel:"noopener noreferrer",target:"_blank",children:"设置"}),"的伴侣应用服务器部分查看本地推送的状态。这将显示以下几种状态之一："]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:"已禁用，当连接设置关闭或当前不在内部网络时。"}),`
`,(0,t.jsx)(s.li,{children:"不支持，当 iOS 版本不支持本地推送时。"}),`
`,(0,t.jsx)(s.li,{children:"不可用，当核心版本不支持本地推送时。"}),`
`,(0,t.jsx)(s.li,{children:"正在建立，当它最初连接到服务器时。"}),`
`,(0,t.jsx)(s.li,{children:"可用，当它已连接并准备好接收推送时。后面的数字表示自连接开始以来收到的消息数，这对于调试很有用。"}),`
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,t.jsx)(s,{...e,children:(0,t.jsx)(l,{...e})}):l(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["companion%2Fnotifications%2Flocal.md"]={toc:[{id:"要求",text:"要求",depth:2},{id:"速率限制",text:"速率限制",depth:2},{id:"配置",text:"配置",depth:2},{id:"查看状态",text:"查看状态",depth:2}],title:"本地推送",headingTitle:"本地推送",frontmatter:{title:"本地推送",description:"本地推送使用 WebSocket API(https://developers.home-assistant.io/docs/api/websocket) 将通知传递到您的设备，而不是使用 Apple 的推送通知服务或 Google 的 Firebase 云消息传递。",id:"notification-local"},description:"本地推送使用 WebSocket API(https://developers.home-assistant.io/docs/api/websocket) 将通知传递到您的设备，而不是使用 Apple 的推送通知服务或 Google 的 Firebase 云消息传递。"},i.d(s,{},{default:d})}}]);