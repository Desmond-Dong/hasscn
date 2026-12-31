"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["n6b"],{tM(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l");function a(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"home-assistant-android-伴侣应用新功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-android-伴侣应用新功能",children:"#"}),"Home Assistant Android 伴侣应用：新功能"]}),`
`,(0,n.jsx)(s.p,{children:"嘿，大家好！距离我们上次更新移动应用的消息已经很久了，是时候给大家带来更多更新了！这次我们将重点介绍 Android 应用的新功能。期间发布了几个版本，所以我们将涵盖直到刚刚发布到 Google Play 商店的 2.3.0 版本为止的所有新内容。"}),`
`,(0,n.jsxs)(s.h2,{id:"管理传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#管理传感器",children:"#"}),"管理传感器"]}),`
`,(0,n.jsx)(s.p,{children:"从 2.2.0 版本开始，在应用配置（App Configuration）下新增了一个管理传感器（Manage Sensors）界面。用户现在可以禁用不想要的传感器，同时继续接收他们关心的传感器的更新。这包括关闭地理编码传感器，同时保持位置追踪开启。顺便说一下，以前位于应用配置中的两个位置开关现在也移到了这个新界面中。你还可以看到最近发送到 Home Assistant 实例的实时数据，以及属性和其他传感器详情。"}),`
`,(0,n.jsxs)(s.p,{className:"img",children:[`
`,(0,n.jsx)(s.img,{src:"/home-assistant/images/blog/2020-08-28-android-230-release/manage_sensors.png",alt:"Screenshot of Manage Sensors"}),`
管理传感器界面截图。
`]}),`
`,(0,n.jsxs)(s.p,{className:"img",children:[`
`,(0,n.jsx)(s.img,{src:"/home-assistant/images/blog/2020-08-28-android-230-release/sensor_management.png",alt:"Screenshot of Sensor Management"}),`
传感器管理界面截图。
`]}),`
`,(0,n.jsxs)(s.h2,{id:"新传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#新传感器",children:"#"}),"新传感器"]}),`
`,(0,n.jsxs)(s.p,{children:["自上次交流以来，我们添加了相当多的传感器，以下是新增内容。其中一些传感器会在特定状态变化时更新 Home Assistant 实例中的状态。下面列出的所有传感器也会在正常的 15 分钟更新间隔内更新。要了解每个传感器的更多详细信息，请查看",(0,n.jsx)(s.a,{href:"https://companion.home-assistant.io/docs/core/sensors",rel:"noopener noreferrer",target:"_blank",children:"文档"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:"仅适用于 Google Play 商店版本："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"活动"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"适用于所有用户："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"音频"}),`
`,(0,n.jsx)(s.li,{children:"蓝牙"}),`
`,(0,n.jsx)(s.li,{children:"请勿打扰"}),`
`,(0,n.jsx)(s.li,{children:"上次重启"}),`
`,(0,n.jsx)(s.li,{children:"光线"}),`
`,(0,n.jsx)(s.li,{children:"电话"}),`
`,(0,n.jsx)(s.li,{children:"气压"}),`
`,(0,n.jsx)(s.li,{children:"接近"}),`
`,(0,n.jsx)(s.li,{children:"下一个闹钟"}),`
`,(0,n.jsx)(s.li,{children:"SIM 1 和 2"}),`
`,(0,n.jsx)(s.li,{children:"步数"}),`
`,(0,n.jsx)(s.li,{children:"存储"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"传感器增强",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器增强",children:"#"}),"传感器增强"]}),`
`,(0,n.jsx)(s.p,{children:"除了上述所有新传感器之外，我们还对现有传感器进行了一些改进。电池状态传感器现在将电池健康状况作为属性包含在内，并且在插入电源几秒后会发出第二次更新调用，以便更快地更新状态。WiFi 连接传感器也进行了更新，当检测到任何网络变化时，状态和某些属性会随之更新。这一状态变化还意味着，如果你有多个接入点，你将能够实时看到设备的切换。"}),`
`,(0,n.jsxs)(s.h2,{id:"nfc",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#nfc",children:"#"}),"NFC"]}),`
`,(0,n.jsxs)(s.p,{children:["应用现在支持读取和写入 NFC 标签，因此你可以基于扫描标签来构建自动化。此功能需要 Home Assistant Core 0.114+。请注意，某些手机需要先解锁才能读取标签。有关其工作原理的更多详细信息，请参阅",(0,n.jsx)(s.a,{href:"https://companion.home-assistant.io/docs/integrations/universal-links",rel:"noopener noreferrer",target:"_blank",children:"文档"}),"。"]}),`
`,(0,n.jsxs)(s.p,{className:"img",children:[`
`,(0,n.jsx)(s.img,{src:"/home-assistant/images/blog/2020-08-28-android-230-release/nfc.png",alt:"Screenshot of NFC"}),`
NFC 界面截图。
`]}),`
`,(0,n.jsxs)(s.h2,{id:"模板小部件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#模板小部件",children:"#"}),"模板小部件"]}),`
`,(0,n.jsx)(s.p,{children:"我们添加了一个新小部件，让用户可以完全掌控创建包含几乎任何所需数据的模板小部件！用户在构建模板时可以实时看到模板的渲染效果。我个人建议先在桌面上构建模板，因为在手机或平板上操作会感觉有些繁琐。此小部件每 15 分钟更新一次，或在被点击时更新。"}),`
`,(0,n.jsxs)(s.p,{className:"img",children:[`
`,(0,n.jsx)(s.img,{src:"/home-assistant/images/blog/2020-08-28-android-230-release/template_widget.png",alt:"Screenshot of the Template Widget"}),`
模板小部件截图。
`]}),`
`,(0,n.jsxs)(s.h2,{id:"主题",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主题",children:"#"}),"主题"]}),`
`,(0,n.jsx)(s.p,{children:"你现在可以独立于设备主题来设置应用的主题。这对于喜欢设备使用深色主题、但 Home Assistant 使用浅色主题的用户非常有用。除了这一变化之外，我们还对主题进行了其他一些修复。"}),`
`,(0,n.jsxs)(s.p,{className:"img",children:[`
`,(0,n.jsx)(s.img,{src:"/home-assistant/images/blog/2020-08-28-android-230-release/app_theme.png",alt:"Screenshot of App Theme selection"}),`
应用主题选择截图。
`]}),`
`,(0,n.jsxs)(s.h2,{id:"其他改进",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他改进",children:"#"}),"其他改进"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"新增了对 H265 视频的支持"}),`
`,(0,n.jsx)(s.li,{children:"实体状态小部件得到增强，支持多个属性和自定义分隔符"}),`
`,(0,n.jsx)(s.li,{children:"小部件整体得到增强，支持 material 图标"}),`
`,(0,n.jsxs)(s.li,{children:["通知现在可以使用 ",(0,n.jsx)(s.code,{children:":smiley:"}),"，就像在 Discord 中那样"]}),`
`,(0,n.jsx)(s.li,{children:"各方面的诸多修复"}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["特别感谢 ",(0,n.jsx)(s.a,{href:"https://github.com/chriss158",rel:"noopener noreferrer",target:"_blank",children:"chriss158"}),"、",(0,n.jsx)(s.a,{href:"https://github.com/colincachia",rel:"noopener noreferrer",target:"_blank",children:"colincachia"}),"、",(0,n.jsx)(s.a,{href:"https://github.com/David-Development",rel:"noopener noreferrer",target:"_blank",children:"David-Development"}),"、",(0,n.jsx)(s.a,{href:"https://github.com/JBassett",rel:"noopener noreferrer",target:"_blank",children:"JBassett"}),"、",(0,n.jsx)(s.a,{href:"https://github.com/klejejs",rel:"noopener noreferrer",target:"_blank",children:"klejejs"}),"、",(0,n.jsx)(s.a,{href:"https://github.com/noam148",rel:"noopener noreferrer",target:"_blank",children:"noam148"}),"、",(0,n.jsx)(s.a,{href:"https://github.com/skynetua",rel:"noopener noreferrer",target:"_blank",children:"skynetua"})," 和 ",(0,n.jsx)(s.a,{href:"https://github.com/uvjustin",rel:"noopener noreferrer",target:"_blank",children:"uvjustin"})," 的所有贡献。请继续",(0,n.jsx)(s.a,{href:"https://github.com/home-assistant/android/issues/new/choose",rel:"noopener noreferrer",target:"_blank",children:"提交"}),"错误报告和功能请求，我们很快会再聊！"]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2020-08-28-android-230-release.md"]={toc:[{id:"管理传感器",text:"管理传感器",depth:2},{id:"新传感器",text:"新传感器",depth:2},{id:"传感器增强",text:"传感器增强",depth:2},{id:"nfc",text:"NFC",depth:2},{id:"模板小部件",text:"模板小部件",depth:2},{id:"主题",text:"主题",depth:2},{id:"其他改进",text:"其他改进",depth:2}],title:"Home Assistant Android 伴侣应用：新功能",headingTitle:"Home Assistant Android 伴侣应用：新功能",frontmatter:{title:"Home Assistant Android 伴侣应用：新功能",description:"Home Assistant Android 伴侣应用 2.3.0 版本的新功能 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"Home Assistant Android 伴侣应用 2.3.0 版本的新功能 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},r.d(s,{},{default:t})}}]);