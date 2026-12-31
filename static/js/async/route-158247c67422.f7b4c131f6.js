"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["cyt"],{BMP(e,r,n){n.N(r);var s=n.r("X1"),i=n.r("l");function o(e){let r={a:"a",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",ul:"ul",...i.R(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(r.h1,{id:"android-伴侣应用好久不见",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#android-伴侣应用好久不见",children:"#"}),"Android 伴侣应用：好久不见"]}),`
`,(0,s.jsx)(r.img,{src:"/home-assistant/images/blog/2025-07-android-companion/art.png",style:{border:"0",boxShadow:"none"},alt:"Companion app for Android: It’s been a while"}),`
`,(0,s.jsxs)(r.p,{children:["Home Assistant 的 Android 伴侣应用每次发布都在不断进步，最近，它还获得了一些专门的支持来加速其开发。几个月前，我（Timothy Nibeaudeau，也被称为 ",(0,s.jsx)(r.a,{href:"https://github.com/TimoPtr",rel:"noopener noreferrer",target:"_blank",children:"@TimoPtr"}),"）加入了 Open Home Foundation，成为我们专职的 Android 开发者 🎉。"]}),`
`,(0,s.jsxs)(r.p,{children:["距离我们上次就应用开发向社区发布专门更新已经",(0,s.jsx)(r.a,{href:"https://www.home-assistant.io/blog/2023-03-30-android-20233/",rel:"noopener noreferrer",target:"_blank",children:"超过两年"}),"了，期间安装量已达数十万，我想向大家快速介绍一下近期的改进以及接下来的计划。"]}),`
`,(0,s.jsxs)(r.h2,{id:"幕后故事",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#幕后故事",children:"#"}),"幕后故事"]}),`
`,(0,s.jsxs)(r.p,{children:["最初，Home Assistant 的所有官方",(0,s.jsx)(r.a,{href:"https://companion.home-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"伴侣应用"}),"都是由社区成员在业余时间开发的，其中许多至今仍是兼职项目。他们为构建这些应用所付出的努力令人惊叹。这不仅让你能够在外出时（或在家中）查看你的 Home Assistant 实例，还能利用设备上的众多传感器，并为用户提供丰富的通知。"]}),`
`,(0,s.jsxs)(r.p,{className:"img",children:[(0,s.jsx)(r.img,{src:"/home-assistant/images/blog/2025-07-android-companion/download-growth.png",alt:"Screenshot of Android installation growth over time"}),"这些年来安装量的增长非常惊人！"]}),`
`,(0,s.jsxs)(r.p,{children:["仅 Android 应用就收到了超过 ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/android",rel:"noopener noreferrer",target:"_blank",children:"2,700"})," 次贡献！跟进 Android 版本、Home Assistant 的新功能以及修复错误需要大量的工作。这款应用不仅支持 Android 手机和平板电脑，还支持它们所连接的设备，特别是 Android Auto、Android Automotive 和 Wear OS。"]}),`
`,(0,s.jsxs)(r.h3,{id:"数以百万计的进展",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数以百万计的进展",children:"#"}),"数以百万计的进展"]}),`
`,(0,s.jsxs)(r.p,{children:["他们在完成所有这些工作的同时，安装量已接近 ",(0,s.jsx)(r.strong,{children:"150 万"}),"，多年来的总安装量超过 600 万。目前有 40 万日活跃用户和 100 万月活跃用户。手机应用在 ",(0,s.jsx)(r.a,{href:"https://play.google.com/store/apps/details?id=io.homeassistant.companion.android",rel:"noopener noreferrer",target:"_blank",children:"Play Store"})," 上还获得了非常不错的 ",(0,s.jsx)(r.strong,{children:"4.3 星评分"}),"，在 ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/android",rel:"noopener noreferrer",target:"_blank",children:"GitHub"})," 上有 ",(0,s.jsx)(r.strong,{children:"2,800 颗星"})," 🤩。这些反馈真正帮助我们不断改进。"]}),`
`,(0,s.jsxs)(r.p,{children:["自从出色的 ",(0,s.jsx)(r.a,{href:"/home-assistant/blog/2023-12-27-companion-app-for-ios-202312-lets-go/index.html",children:"Bruno Pantaleão"})," 😎 加入、Apple 伴侣应用拥有全职开发者以来，已经过去一年半多了。大约在 Bruno 被聘用的同时，我们开始寻找一名 Android 开发者，可以说这花了更长的时间。"]}),`
`,(0,s.jsx)(r.p,{children:"我叫 Timothy Nibeaudeau，正如开头所说，我是你们新的专职 Android 工程师。作为一个从 2018 年就开始使用 Home Assistant 的人，我对开源和智能家居技术充满热情。我从事软件开发工作已近十年，为各种项目开发应用，从医疗级 IoT 产品到智能牙刷 🪥。"}),`
`,(0,s.jsxs)(r.p,{children:["我致力于将自己的才能贡献给这个项目，但我无法独自完成。社区正是让 Home Assistant 与众不同的原因，只要齐心协力，我们就能取得更多成就。特别要感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/dshokouhi",rel:"noopener noreferrer",target:"_blank",children:"@dshokouhi"}),"、",(0,s.jsx)(r.a,{href:"https://github.com/jpelgrom",rel:"noopener noreferrer",target:"_blank",children:"@jpelgrom"})," 和 ",(0,s.jsx)(r.a,{href:"https://github.com/JBassett",rel:"noopener noreferrer",target:"_blank",children:"@JBassett"})," 多年来的辛勤工作，才让这款应用有了今天的模样！"]}),`
`,(0,s.jsxs)(r.p,{children:["我还要感谢你们！你们的支持（通过订阅 ",(0,s.jsx)(r.a,{href:"/home-assistant/cloud/index.html",children:"Home Assistant Link"}),"（前身为 Home Assistant Cloud）和购买",(0,s.jsx)(r.a,{href:"https://www.nabucasa.com/#:~:text=the%20first%20boot.-,Official%20Home%20Assistant%20hardware,-Get%20the%20best",rel:"noopener noreferrer",target:"_blank",children:"官方硬件"}),"）使 ",(0,s.jsx)(r.a,{href:"https://www.openhomefoundation.org/",rel:"noopener noreferrer",target:"_blank",children:"Open Home Foundation"})," 能够聘请专职开发者。专职开发者让开发保持专注，帮助社区共同交付他们热衷的功能。"]}),`
`,(0,s.jsxs)(r.h2,{id:"自上一篇博客以来",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自上一篇博客以来",children:"#"}),"自上一篇博客以来"]}),`
`,(0,s.jsx)(r.img,{src:"/home-assistant/images/blog/2025-07-android-companion/playstore-cards.jpg",className:"no-shadow",alt:"Google Play Store screenshot cards for Home Assistant"}),`
`,(0,s.jsx)(r.p,{children:"正如我在开头所说，距离我们发布一篇重点介绍 Android 应用改进的博客已经很久了（超过两年 🫢）。你可能已经享受这些新功能有一段时间了，但如果你错过了，以下是社区在这段时间内做出的一些最大的改进。"}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsx)(r.p,{children:"新增了与 Android 手机关联的 Health Connect 传感器，包括心率、健身数据和血糖水平（一如既往，你可以完全控制与 Home Assistant 实例共享的内容，并且这些数据保留在本地）。"}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsxs)(r.p,{children:["通过",(0,s.jsx)(r.a,{href:"/home-assistant/blog/2023-07-20-year-of-the-voice-chapter-3/index.html#native-assist-on-android",children:"原生"}),"方式与 Android 集成，Assist 现在可以取代你手机（或 Wear OS 设备）的语音助手。"]}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsx)(r.p,{children:"你现在可以将 Home Assistant 应用设置为设备的默认启动器，这对墙面面板设置非常有用。"}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsx)(r.p,{children:"我们更新了小组件以支持一些新功能，例如待办事项列表。"}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsx)(r.p,{children:"Wear OS 的磁贴功能得到了改进，并新增了一个恒温器磁贴。"}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsx)(r.p,{children:"现在有更多的 Android Auto 传感器，例如速度和剩余续航里程。"}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsxs)(r.p,{children:["提供了一种更简单的方式，通过蓝牙使用 ",(0,s.jsx)(r.a,{href:"https://www.improv-wifi.com/",rel:"noopener noreferrer",target:"_blank",children:"Improv Wi-Fi"})," 将兼容 Wi-Fi 的设备连接到家庭网络（例如 Home Assistant Voice Preview Edition）（这是由 Open Home Foundation 构建的开放标准，用于通过蓝牙将设备连接到 Wi-Fi）。"]}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsx)(r.p,{children:"通过新增二维码扫描器，改进了 Z-Wave 设备的入门体验。"}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsx)(r.p,{children:"我们还提升了应用的速度和稳定性。"}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsx)(r.p,{children:"现在对于新贡献者来说，比以往任何时候都更容易加入并开始为应用提供帮助（下文有更多相关内容 👇）。"}),`
`]}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:["有关该应用功能的完整列表，请查看",(0,s.jsx)(r.a,{href:"https://companion.home-assistant.io/docs/core/",rel:"noopener noreferrer",target:"_blank",children:"伴侣文档中对伴侣应用的详细介绍"}),"。"]}),`
`,(0,s.jsxs)(r.h2,{id:"android-应用的下一步计划",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#android-应用的下一步计划",children:"#"}),"Android 应用的下一步计划"]}),`
`,(0,s.jsxs)(r.p,{children:["在 Android 应用的最新更新 ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/android/releases/tag/2025.7.1",rel:"noopener noreferrer",target:"_blank",children:"2025.7.1"})," 中，我们添加了几个实用的功能。包括一个新的基础邀请流程，它将在 Android 和 iOS 之间共享，为我们最常用的两个伴侣应用之间增加了一层良好的一致性。其目的是让添加新用户或设置新设备变得更加无缝（无需在 Android Automotive 设备上输入 URL！）。"]}),`
`,(0,s.jsxs)(r.p,{children:["我们还让 ",(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"My Links"})," 的使用体验更好。如果你不熟悉 My Links，它们是一些很酷的链接（",(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/create-link/",rel:"noopener noreferrer",target:"_blank",children:"任何人都可以创建"}),"），可以直接带你进入某个集成、蓝图、附加组件或设置页面。它们在桌面上一直运行良好，但直到最近，在移动设备上使用起来还有些笨拙。现在你只需单击一下即可到达链接的目标页面。"]}),`
`,(0,s.jsx)(r.p,{children:"Android 有许多不同的屏幕尺寸和布局，我们正在通过全面屏（edge-to-edge）支持来更好地利用它们。我们最近的更新已使全面屏显示在 Android 原生 UI 元素（如设置页面）上生效，我们希望在未来的更新中将其应用到其他地方，以充分利用你的屏幕空间。"}),`
`,(0,s.jsxs)(r.h2,{id:"对-android-用户的重要变更",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#对-android-用户的重要变更",children:"#"}),"对 Android 用户的重要变更"]}),`
`,(0,s.jsxs)(r.p,{className:"img",children:[(0,s.jsx)(r.img,{src:"/home-assistant/images/blog/2025-07-android-companion/android-distribution.png",alt:"Pie chart of installations over different Android versions from the Play Store"}),"我们的很大一部分用户使用的是相当新的 Android 版本，但我们希望尽可能支持更多的旧设备。"]}),`
`,(0,s.jsxs)(r.p,{children:["即将到来的一项重大变更是对 Android 5.0 和 5.1（也称为 Android Lollipop，发布于 2014 年……它有过辉煌的岁月 🫡）停止支持。",(0,s.jsx)(r.a,{href:"https://developer.android.com/jetpack/androidx/versions/all-channel#:~:text=Note%3A%20Starting%20in%20June%202025%2C%20new%20releases%20of%20many%20AndroidX%20libraries%20previously%20targeting%20minSdk%2021%20will%20be%20updated%20to%20require%20minSdk%2023.%20Some%20libraries%20won%27t%20be%20re%2Dreleased%20and%20will%20therefore%20continue%20to%20support%20minSdk%2021.",rel:"noopener noreferrer",target:"_blank",children:"Google 已宣布"}),"，从 2025 年 6 月开始，许多 AndroidX 库将要求最低 Android 6.0（API 23）。Google 已经更新了 ",(0,s.jsx)(r.a,{href:"https://firebase.google.com/support/release-notes/android#messaging_v25-0-0",rel:"noopener noreferrer",target:"_blank",children:"Firebase Cloud Messaging"})," 以要求满足这一条件。这意味着为了跟上新功能和安全更新，我们将不得不停止支持 Android 5.0 和 5.1（API 21 和 22）。低于 API 23（Android 6.0）的 Android 版本上的安装量不到 0.3%，我们一直在努力让旧设备继续工作，但有时我们别无选择。如果你使用的是旧设备，应用不会被移除，但在我们做出此变更后，你将不再收到新的更新。我们计划在支持结束前为这些旧版本发布最后一次更新。此次发布预计在夏末之前进行，因此在我们继续前进之前，你的设备将能获得最新的更新。"]}),`
`,(0,s.jsxs)(r.h2,{id:"让我们携手合作",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#让我们携手合作",children:"#"}),"让我们携手合作"]}),`
`,(0,s.jsxs)(r.p,{children:["我们希望让你更容易做出贡献，无论你是经验丰富的开发者还是刚刚起步。这包括让贡献之旅更加顺畅，并为人们提供一个容易上手的起点。我们甚至为希望提供帮助的潜在开发者整理了一份",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/android/contribute",rel:"noopener noreferrer",target:"_blank",children:'"入门问题"清单'}),"。我们已开始编写专门的 ",(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/docs/android",rel:"noopener noreferrer",target:"_blank",children:"Android 开发者文档"}),"，其中将提供有关此应用内部运作的深入信息。"]}),`
`,(0,s.jsxs)(r.p,{children:["我们在幕后进行了许多改进开发者体验的变更（定义最佳实践、用于更快/自动化反馈的 linter，以及用于更快获得 PR 反馈的持续集成）。我们的重点始终是提高稳定性、降低崩溃率并及早发现问题。其中一个例子是我们新的快速失败（fail-fast）",(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/docs/android/best_practices/?_highlight=failfa#fail-fast",rel:"noopener noreferrer",target:"_blank",children:"方法"}),"，它已经帮助我们及早发现并修复了问题。"]}),`
`,(0,s.jsx)(r.p,{children:"我们希望增加更多 Android 原生/专属功能，同时平衡保持 Android 和 iOS 伴侣应用之间一致性的需求（iOS 应用非常出色，两个应用的社区也在相互学习）。"}),`
`,(0,s.jsxs)(r.h3,{id:"你可以如何提供帮助",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#你可以如何提供帮助",children:"#"}),"你可以如何提供帮助"]}),`
`,(0,s.jsx)(r.p,{children:"Android 伴侣应用是一项社区努力，你的帮助会带来真正的改变。以下是你可以参与的方式："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.a,{href:"https://play.google.com/apps/testing/io.homeassistant.companion.android",rel:"noopener noreferrer",target:"_blank",children:"加入测试计划"}),"以测试新功能。"]}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.a,{href:"https://community.home-assistant.io/c/feature-requests/13",rel:"noopener noreferrer",target:"_blank",children:"建议新功能"}),"并分享你的想法。"]}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsxs)(r.p,{children:["帮助在 ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/android/issues",rel:"noopener noreferrer",target:"_blank",children:"GitHub"}),"、",(0,s.jsx)(r.a,{href:"https://discord.com/channels/330944238910963714/1284965926336335993",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 或 ",(0,s.jsx)(r.a,{href:"https://community.home-assistant.io/tag/android",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant 论坛"}),"上对问题进行分类。"]}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsxs)(r.p,{children:["加入 Discord 上的 Android Project ",(0,s.jsx)(r.a,{href:"https://discord.com/channels/330944238910963714/1346948551892009101",rel:"noopener noreferrer",target:"_blank",children:"讨论帖"}),"。（前往 ",(0,s.jsx)(r.em,{children:"Channels & Roles"}),' 并选择"I want to contribute developer skills!"，如果你看不到该讨论帖，可以为自己分配 Developer 角色。）']}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/android/issues",rel:"noopener noreferrer",target:"_blank",children:"提交问题"}),"、审查拉取请求、",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/android/issues?q=is%3Aissue+state%3Aopen+label%3A%22good+first+issue%22",rel:"noopener noreferrer",target:"_blank",children:"发起你的第一个拉取请求"}),"，并提出问题——你的反馈非常宝贵。"]}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsxs)(r.p,{children:["帮助我们",(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/docs/translations",rel:"noopener noreferrer",target:"_blank",children:"翻译该应用"}),"。"]}),`
`]}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:["再次感谢你们",(0,s.jsx)(r.a,{href:"/home-assistant/cloud/index.html",children:"让这一切成为可能"}),"。我期待着你们的帮助，让这款应用变得更加出色！"]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...i.R(),...e.components};return r?(0,s.jsx)(r,{...e,children:(0,s.jsx)(o,{...e})}):o(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2025-07-23-companion-app-for-android.md"]={toc:[{id:"幕后故事",text:"幕后故事",depth:2},{id:"数以百万计的进展",text:"数以百万计的进展",depth:3},{id:"自上一篇博客以来",text:"自上一篇博客以来",depth:2},{id:"android-应用的下一步计划",text:"Android 应用的下一步计划",depth:2},{id:"对-android-用户的重要变更",text:"对 Android 用户的重要变更",depth:2},{id:"让我们携手合作",text:"让我们携手合作",depth:2},{id:"你可以如何提供帮助",text:"你可以如何提供帮助",depth:3}],title:"Android 伴侣应用：好久不见",headingTitle:"Android 伴侣应用：好久不见",frontmatter:{title:"Android 伴侣应用：好久不见",description:"该应用现在将拥有一位专职开发者。我们回顾了过去两年的开发历程，并展望应用的未来。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"该应用现在将拥有一位专职开发者。我们回顾了过去两年的开发历程，并展望应用的未来。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},n.d(r,{},{default:t})}}]);