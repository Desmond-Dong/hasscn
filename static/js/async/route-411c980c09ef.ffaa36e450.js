"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["34p"],{Di(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l");function t(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"home-assistant-companion-android-app-2021-q1-版本发布",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-companion-android-app-2021-q1-版本发布",children:"#"}),"Home Assistant Companion Android App 2021 Q1 版本发布"]}),`
`,(0,n.jsxs)(s.p,{children:["大家好！距离我们上次介绍 Android 应用的新功能已经有一段时间了。你可能已经注意到，我们将发布版本号改为与 Home Assistant Core 一致。事实上，我们将尝试让我们的发布与 Core 的发布更加紧密地保持同步。这样我们就能快速支持全新的功能，例如最近发布的 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"My Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"安全检查",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安全检查",children:"#"}),"安全检查"]}),`
`,(0,n.jsxs)(s.p,{children:["自 Home Assistant Core 2021.1.5 起，一些",(0,n.jsx)(s.a,{href:"https://www.home-assistant.io/blog/2021/01/23/security-disclosure2/",rel:"noopener noreferrer",target:"_blank",children:"安全漏洞"}),"已被修复，所有用户务必将其实例至少更新到该版本。应用现在会每 24 小时进行一次检查，以确保实例至少处于安全警报中提到的版本。每当发布新的安全警报时，此检查都会随之更新。"]}),`
`,(0,n.jsxs)(s.h2,{id:"位置权限禁用检查",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#位置权限禁用检查",children:"#"}),"位置权限禁用检查"]}),`
`,(0,n.jsx)(s.p,{children:"某些依赖已连接 WiFi 网络（SSID）的应用功能，不仅要求授予应用位置权限，还要求在设备上启用该权限。否则，应用将无法读取已连接的 SSID，从而影响内部 URL 以及任何基于 WiFi 的传感器的使用。以前，应用会继续运行并静默失败，同时为传感器显示错误数据。虽然应用仍能运行，但某些部分因静默失败而出现了问题。"}),`
`,(0,n.jsxs)(s.p,{children:["从 android-2021.1 开始，应用会在用户与 Home Assistant 前端交互之前显示一个提示。我们收到反馈，用户认为这个弹窗过于打扰。从 ",(0,n.jsx)(s.code,{children:"android-2021.2"})," 开始，该弹窗已改为一条持久的 Android 通知，并拥有独立的通知渠道。这让用户可以完全控制它在设备上的显示方式，包括关闭该渠道。此通知的新渠道名称为 ",(0,n.jsx)(s.code,{children:"Location disabled"}),"。"]}),`
`,(0,n.jsxs)(s.p,{className:"img",children:[`
`,(0,n.jsx)(s.img,{src:"/home-assistant/images/blog/2021-03-06-android-q1-releases/location_disabled.png",alt:"Screenshot of the location disabled notification"}),`
位置权限禁用通知的截图。
`]}),`
`,(0,n.jsxs)(s.h2,{id:"高精度模式",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#高精度模式",children:"#"}),"高精度模式"]}),`
`,(0,n.jsxs)(s.p,{children:["高精度模式是 android-2021.2 中的新功能，让用户能够以额外的电池消耗为代价获得更快的定位更新。后台定位更新通常每 30 秒到几分钟上报一次。这个新功能允许用户指定更新间隔，默认为每 5 秒。启用后，将显示一条包含部分位置数据的持久通知。此功能是对后台位置传感器的增强，你可以从传感器设置界面访问它。你还可以通过一个新的通知命令来即时启用/禁用此功能。你可以在",(0,n.jsx)(s.a,{href:"https://companion.home-assistant.io/docs/core/location#high-accuracy-mode",rel:"noopener noreferrer",target:"_blank",children:"文档"}),"中了解更多关于此功能的信息。"]}),`
`,(0,n.jsxs)(s.p,{className:"img",children:[`
`,(0,n.jsx)(s.img,{src:"/home-assistant/images/blog/2021-03-06-android-q1-releases/high_accuracy.png",alt:"Screenshot of the high accuracy mode notification"}),`
高精度模式通知的截图。
`]}),`
`,(0,n.jsxs)(s.h2,{id:"新传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#新传感器",children:"#"}),"新传感器"]}),`
`,(0,n.jsx)(s.p,{children:"我们为应用带来了几个新传感器，它们默认都是禁用的："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"https://companion.home-assistant.io/docs/core/sensors#active-notification",rel:"noopener noreferrer",target:"_blank",children:"活动通知"})," - 用户可见的活动通知总数。属性将包含所有通知数据。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"https://companion.home-assistant.io/docs/core/sensors#app-data-sensors",rel:"noopener noreferrer",target:"_blank",children:"应用数据传感器"})," - 用于确定自上次设备重启以来应用使用了多少数据的传感器。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"https://companion.home-assistant.io/docs/core/sensors#app-importance-sensor",rel:"noopener noreferrer",target:"_blank",children:"应用重要性传感器"})," - 用于确定应用处于 ",(0,n.jsx)(s.code,{children:"foreground"}),"、",(0,n.jsx)(s.code,{children:"background"})," 还是任何其他重要性级别的传感器。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"https://companion.home-assistant.io/docs/core/sensors#app-memory-sensor",rel:"noopener noreferrer",target:"_blank",children:"应用内存传感器"})," - 用于确定应用使用了多少内存的传感器。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"https://companion.home-assistant.io/docs/core/sensors#app-usage-sensors",rel:"noopener noreferrer",target:"_blank",children:"应用使用情况传感器"})," - 帮助用户排查应用是否被视为不活跃以及当前应用待机分组的传感器。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"https://companion.home-assistant.io/docs/core/sensors#bluetooth-sensors",rel:"noopener noreferrer",target:"_blank",children:"BLE 发射器传感器"})," - 用于控制应用是否主动发送信标，以支持 ",(0,n.jsx)(s.a,{href:"https://www.room-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"Room Assistant"})," 等服务的传感器。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"https://companion.home-assistant.io/docs/core/sensors#activity-sensors",rel:"noopener noreferrer",target:"_blank",children:"睡眠传感器"})," - 基于 Google 为运行完整版本的设备提供的新 API 的传感器。这些传感器可用于确定用户是否正在睡觉。传感器会在我们从 Google 获取到数据时更新，所以不要指望你一入睡它们就立即更新。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"通知增强",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通知增强",children:"#"}),"通知增强"]}),`
`,(0,n.jsx)(s.p,{children:"通知方面有多项新增和改进："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"控制 Bluetooth"}),`
`,(0,n.jsx)(s.li,{children:"广播 intent 命令已更新，允许用户发送 intent extras"}),`
`,(0,n.jsxs)(s.li,{children:["启动 activity 的命令，详见",(0,n.jsx)(s.a,{href:"#intents-and-activities",children:"下文"})]}),`
`,(0,n.jsx)(s.li,{children:"一个新命令，可直接启动应用并跳转到任意仪表盘或视图，无需点击任何内容"}),`
`,(0,n.jsxs)(s.li,{children:["一种新的可操作通知类型 ",(0,n.jsx)(s.code,{children:"REPLY"}),"，它会在通知上添加回复按钮，回复内容将通过 ",(0,n.jsx)(s.code,{children:"mobile_app_notification_action"})," 事件发回"]}),`
`,(0,n.jsx)(s.li,{children:"用于控制 BLE 发射器传感器是否启用的命令"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"intent-与-activity",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#intent-与-activity",children:"#"}),"Intent 与 Activity"]}),`
`,(0,n.jsxs)(s.p,{children:["我们进行了多项增强，以进一步将 Home Assistant 融入 Android 生态系统。首先，",(0,n.jsx)(s.a,{href:"https://companion.home-assistant.io/docs/core/sensors#last-update-trigger-sensor",rel:"noopener noreferrer",target:"_blank",children:"最后更新触发器传感器"}),"在 2021.2 中进行了更新，允许用户注册任意他们想要的 intent。",(0,n.jsx)(s.a,{href:"https://developer.android.com/guide/components/intents-filters",rel:"noopener noreferrer",target:"_blank",children:"Intent"})," 是应用程序之间相互通信、来回发送数据的一种方式。事实上，应用本身就使用了 Android 提供的许多 intent，这也是某些传感器比其他传感器更新更快的原因。这意味着用户现在可以从具有 Intent API 的应用获取数据。你需要知道想要注册的 intent action 字符串。一旦接收到 intent，应用将以 ",(0,n.jsx)(s.code,{children:"android.intent_received"})," 的形式向 Home Assistant 触发一个事件，并附带 intent action 以及 intent 提供的任何额外数据。就我个人而言，我将我的小米手环 5 与 ",(0,n.jsx)(s.a,{href:"https://play.google.com/store/apps/details?id=com.mc.miband1",rel:"noopener noreferrer",target:"_blank",children:"Notify for Mi Band"})," 应用配合使用，该应用会在我入睡、记录步数甚至心率时发送 intent。"]}),`
`,(0,n.jsx)(s.p,{children:'我们新增了一个通知命令，允许用户在其 Android 设备上启动一个 activity。此命令需要授予一项新权限才能从后台启动 activity，即"显示在其他应用上层"。首次使用此通知时，会将用户带到权限页面，以便用户授予相应的访问权限。需要注意的是，如果应用不被视为活跃状态，则由于缺少权限，该权限页面将不会显示。请尝试在应用打开的情况下进行测试，或者你可以在设备设置中手动授予该权限。此功能有很多用例，例如启动 Google Maps 驾驶模式，甚至在设备上设置闹钟。'}),`
`,(0,n.jsxs)(s.p,{children:["遗憾的是，要确定应用支持哪些 intent 和 activity 并不简单。你确实需要知道要找什么，而应用在这方面提供的文档并不多。可以尝试联系你喜欢的应用的开发者，看看他们是否有可供使用的 intent。我们在",(0,n.jsx)(s.a,{href:"https://companion.home-assistant.io/docs/notifications/notification-commands#activity",rel:"noopener noreferrer",target:"_blank",children:"伴侣应用文档"}),"中提供了几个实际示例。我还在论坛开了一个新帖子，以维护我们所能找到的所有内容的列表，见",(0,n.jsx)(s.a,{href:"https://community.home-assistant.io/t/android-intents-sending-receiving-list-starting-activities-too/276192",rel:"noopener noreferrer",target:"_blank",children:"这里"}),"。我会尽量保持第一篇帖子及时更新。"]}),`
`,(0,n.jsxs)(s.h2,{id:"其他增强",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他增强",children:"#"}),"其他增强"]}),`
`,(0,n.jsx)(s.p,{children:"我们还在其他所有方面进行了改进："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["支持来自 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"My Home Assistant"})," 的链接"]}),`
`,(0,n.jsx)(s.li,{children:"电源菜单的修复和增强，包括对吸尘器实体的支持"}),`
`,(0,n.jsx)(s.li,{children:"前端中的触觉反馈支持"}),`
`,(0,n.jsx)(s.li,{children:"从前端覆盖某些 URL 类型以启动应用或 intent"}),`
`,(0,n.jsxs)(s.li,{children:["三指下滑手势以触发",(0,n.jsx)(s.a,{href:"https://www.home-assistant.io/docs/tools/quick-search/",rel:"noopener noreferrer",target:"_blank",children:"快速栏"})]}),`
`]}),`
`,(0,n.jsxs)(s.p,{className:"img",children:[`
`,(0,n.jsx)(s.img,{src:"/home-assistant/images/blog/2021-03-06-android-q1-releases/3_finger_swipe_gesture.gif",alt:"3 finger swipe gesture to trigger Quick Bar",height:"550"}),`
触发快速栏的三指下滑手势
`]}),`
`,(0,n.jsx)(s.p,{children:"非常感谢所有参与其中的人。请继续提交错误报告和功能请求！"}),`
`,(0,n.jsxs)(s.h2,{id:"更新日志",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新日志",children:"#"}),"更新日志"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["2021.1.1 - ",(0,n.jsx)(s.a,{href:"https://github.com/home-assistant/android/releases/tag/2021.1.1",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/android/releases/tag/2021.1.1"})]}),`
`,(0,n.jsxs)(s.li,{children:["2021.1.2 - ",(0,n.jsx)(s.a,{href:"https://github.com/home-assistant/android/releases/tag/2021.1.2",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/android/releases/tag/2021.1.2"})]}),`
`,(0,n.jsxs)(s.li,{children:["2021.2.1 - ",(0,n.jsx)(s.a,{href:"https://github.com/home-assistant/android/releases/tag/2021.2.1",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/android/releases/tag/2021.2.1"})]}),`
`,(0,n.jsxs)(s.li,{children:["2021.2.2 - ",(0,n.jsx)(s.a,{href:"https://github.com/home-assistant/android/releases/tag/2021.2.2",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/android/releases/tag/2021.2.2"})]}),`
`,(0,n.jsxs)(s.li,{children:["2021.3.1 - ",(0,n.jsx)(s.a,{href:"https://github.com/home-assistant/android/releases/tag/2021.3.1",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/android/releases/tag/2021.3.1"})]}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2021-03-06-android-2021-q1-releases.md"]={toc:[{id:"安全检查",text:"安全检查",depth:2},{id:"位置权限禁用检查",text:"位置权限禁用检查",depth:2},{id:"高精度模式",text:"高精度模式",depth:2},{id:"新传感器",text:"新传感器",depth:2},{id:"通知增强",text:"通知增强",depth:2},{id:"intent-与-activity",text:"Intent 与 Activity",depth:2},{id:"其他增强",text:"其他增强",depth:2},{id:"更新日志",text:"更新日志",depth:2}],title:"Home Assistant Companion Android App 2021 Q1 版本发布",headingTitle:"Home Assistant Companion Android App 2021 Q1 版本发布",frontmatter:{title:"Home Assistant Companion Android App 2021 Q1 版本发布",description:"Home Assistant Companion Android App 的 2021 Q1 更新 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"Home Assistant Companion Android App 的 2021 Q1 更新 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},r.d(s,{},{default:a})}}]);