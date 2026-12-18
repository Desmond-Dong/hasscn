"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["bf6"],{bL(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l");function a(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"home-assistant-companion-android-应用-2021-年-4-月版发布",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-companion-android-应用-2021-年-4-月版发布",children:"#"}),"Home Assistant Companion Android 应用 2021 年 4 月版发布"]}),`
`,(0,n.jsx)(s.p,{children:"大家好！2021 年 4 月的 Android 版本发布时间到了。上个月我们说过将使我们的发布节奏与 Home Assistant core 更加一致，现在我们做到了！又一个月过去了，Android 应用迎来了更多贡献者。希望下个月你也能加入我们，因为我们始终需要更多贡献者来加快前进的步伐。"}),`
`,(0,n.jsxs)(s.h2,{id:"应用内日志查看器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#应用内日志查看器",children:"#"}),"应用内日志查看器"]}),`
`,(0,n.jsxs)(s.p,{children:["本次发布包含一项新功能，将使查看和共享日志变得容易得多。你们中的一些人可能还记得，在提交 issue 时获取 Android 日志需要大量的步骤。这通常需要安装 ",(0,n.jsx)(s.a,{href:"https://developer.android.com/studio",rel:"noopener noreferrer",target:"_blank",children:"Android Studio"})," 或其他应用，并且必须将设备连接到电脑以授予一些特殊的 ADB 权限。这对普通用户来说非常难以设置，实在不够友好。"]}),`
`,(0,n.jsxs)(s.p,{children:['我们在应用配置中添加了一个名为"显示并共享日志"的新选项。它将显示我们应用的所有日志，包括调试日志，以帮助排查诸如位置未更新或应用是否使用了正确 URL 等问题。你不仅可以查看这些日志，还可以共享并从中选择内容，以便将日志复制到 ',(0,n.jsx)(s.a,{href:"https://github.com/home-assistant/android/issues/new?assignees=&labels=bug&template=Bug_report.md&title=",rel:"noopener noreferrer",target:"_blank",children:"GitHub issue"})," 中供我们的团队调查。"]}),`
`,(0,n.jsxs)(s.p,{className:"img",children:[`
`,(0,n.jsx)(s.img,{src:"/home-assistant/images/blog/2021-04-09-android-april-2021/log_viewer.png",alt:"Screenshot of in-app log viewer"}),`
应用内日志查看器截图
`]}),`
`,(0,n.jsxs)(s.h2,{id:"设置改进",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置改进",children:"#"}),"设置改进"]}),`
`,(0,n.jsxs)(s.p,{children:["我们对应用配置页面的整体设计进行了多项改进，以更好地利用空间并添加了一些实用功能。首先，每个设置页面现在都有一个新的帮助图标，可将你带到",(0,n.jsx)(s.a,{href:"https://companion.home-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"文档"}),"中的相应位置，例如位置设置甚至通知。如果页面提供的信息不够，只需寻找右上角的新帮助图标即可。"]}),`
`,(0,n.jsx)(s.p,{children:"自本次发布起，应用现在总共有 71 个传感器，如果你的设备不支持全部，你的数量可能会更少。传感器非常多，我们不期望很多用户真的全部使用。我们添加了 2 个新功能，使这个页面更易于浏览。你现在可以筛选仅显示已启用的传感器，以去掉你不想使用的传感器；如果你启用了所有传感器，则不会看到这个筛选器。你还可以对传感器列表进行搜索，以快速找到并管理某个传感器。"}),`
`,(0,n.jsxs)(s.p,{children:["通知历史现在允许你按发送到设备的 ",(0,n.jsx)(s.code,{children:"message"})," 进行搜索。搜索将绕过我们现有的筛选选项，该筛选选项将视图限制为最近 100 条通知。筛选和删除选项已移至右上角，以更好地利用空间。"]}),`
`,(0,n.jsxs)(s.p,{className:"img",children:[`
`,(0,n.jsx)(s.img,{src:"/home-assistant/images/blog/2021-04-09-android-april-2021/action_bar.png",alt:"Screenshot of Sensor Search and Filter"}),`
传感器搜索与筛选截图。
`]}),`
`,(0,n.jsxs)(s.h2,{id:"快捷方式",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#快捷方式",children:"#"}),"快捷方式"]}),`
`,(0,n.jsxs)(s.p,{children:["有时当你打开应用时，可能已经明确知道自己想去哪里。你可能经常停留在同一个视图上查看摄像头，或者快速看一眼婴儿房以确保一切正常。你甚至可能想快速查看某个实体的历史记录，比如门最后一次打开是什么时候。在本次发布中，我们推出了 ",(0,n.jsx)(s.a,{href:"https://developer.android.com/guide/topics/ui/shortcuts",rel:"noopener noreferrer",target:"_blank",children:"Android 快捷方式"}),"，让你可以直接从主屏幕快速前往 Home Assistant 前端的任何位置。快捷方式在主屏幕上看起来就像一个独立的应用，方便你轻松访问，甚至可以将它们放入文件夹以便更好地整理。你可以导航到任何 Lovelace ",(0,n.jsx)(s.a,{href:"/home-assistant/dashboards/dashboards/index.html",children:"视图或仪表盘"}),"，包括",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/shopping_list/index.html",children:"购物清单"}),"等其他页面。你还可以直接导航到任何实体以获取更多信息，例如历史记录或查看图表。"]}),`
`,(0,n.jsxs)(s.p,{children:["有几种不同的快捷方式类型，本着 Home Assistant 的精神，我们选择不添加静态快捷方式，因为它们是静态的！我们支持动态快捷方式，它们会显示在应用的长按菜单中。创建快捷方式后，你可以将其拖到主屏幕上。我们还支持固定快捷方式，如果你的设备和启动器支持，它们可以自动添加到主屏幕，无需拖动图标。更多详情（包括已知限制）请查看",(0,n.jsx)(s.a,{href:"https://companion.home-assistant.io/docs/integrations/android-shortcuts",rel:"noopener noreferrer",target:"_blank",children:"文档"}),"。"]}),`
`,(0,n.jsxs)(s.p,{className:"img",children:[`
`,(0,n.jsx)(s.img,{src:"/home-assistant/images/blog/2021-04-09-android-april-2021/shortcuts.png",alt:"Screenshot of Shortcuts"}),`
快捷方式截图
`]}),`
`,(0,n.jsxs)(s.h2,{id:"其他变更",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他变更",children:"#"}),"其他变更"]}),`
`,(0,n.jsx)(s.p,{children:"以下是你可能会注意到的其他变更列表："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"https://companion.home-assistant.io/docs/core/sensors#battery-sensors",rel:"noopener noreferrer",target:"_blank",children:"电池温度传感器"})}),`
`,(0,n.jsxs)(s.li,{children:["用于",(0,n.jsx)(s.a,{href:"https://companion.home-assistant.io/docs/notifications/notification-commands#screen-on",rel:"noopener noreferrer",target:"_blank",children:"打开屏幕"}),"的通知命令"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"https://companion.home-assistant.io/docs/core/sensors#bluetooth-sensors",rel:"noopener noreferrer",target:"_blank",children:"BLE 发射器"}),"新增了一个启用/禁用发射器的设置，以便传感器可以保持启用状态。此新设置将与现有的通知命令相对应。"]}),`
`,(0,n.jsxs)(s.li,{children:["高精度模式新增了基于地理位置区域的自动化功能，让你可以更快地触发此模式。更多详情请参阅",(0,n.jsx)(s.a,{href:"https://companion.home-assistant.io/docs/core/location#high-accuracy-mode",rel:"noopener noreferrer",target:"_blank",children:"文档"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{className:"img",children:[`
`,(0,n.jsx)(s.img,{src:"/home-assistant/images/blog/2021-04-09-android-april-2021/high_accuracy_zone.png",alt:"Screenshot of High Accuracy Zoning"}),`
高精度地理位置区域截图。
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"在 Android 的电源菜单中长按实体现在将直接跳转到该实体，而不是主页。"}),`
`,(0,n.jsx)(s.li,{children:"支持设置位置的窗帘现在也在 Android 的电源菜单中受支持。"}),`
`,(0,n.jsx)(s.li,{children:"应用的其他所有领域都有大量修复和改进。"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"非常感谢所有参与其中的人。请继续提交错误报告和功能请求！"}),`
`,(0,n.jsxs)(s.h2,{id:"更新日志",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新日志",children:"#"}),"更新日志"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["2021.4.1 - ",(0,n.jsx)(s.a,{href:"https://github.com/home-assistant/android/releases/tag/2021.4.1",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/android/releases/tag/2021.4.1"})]}),`
`]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2021-04-09-android-april-2021-release.md"]={toc:[{id:"应用内日志查看器",text:"应用内日志查看器",depth:2},{id:"设置改进",text:"设置改进",depth:2},{id:"快捷方式",text:"快捷方式",depth:2},{id:"其他变更",text:"其他变更",depth:2},{id:"更新日志",text:"更新日志",depth:2}],title:"Home Assistant Companion Android 应用 2021 年 4 月版发布",headingTitle:"Home Assistant Companion Android 应用 2021 年 4 月版发布",frontmatter:{title:"Home Assistant Companion Android 应用 2021 年 4 月版发布",description:"2021 年 4 月 Android 版本中的搜索/筛选、应用内日志查看器与快捷方式 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"2021 年 4 月 Android 版本中的搜索/筛选、应用内日志查看器与快捷方式 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},r.d(s,{},{default:o})}}]);