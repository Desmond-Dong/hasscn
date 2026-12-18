"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["rma"],{qXI(e,r,n){n.N(r);var t=n.r("X1"),s=n.r("l");function o(e){let r={a:"a",br:"br",center:"center",code:"code",details:"details",h2:"h2",h3:"h3",hr:"hr",img:"img",li:"li","lite-youtube":"lite-youtube",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...s.R(),...e.components},n=r["lite-youtube"];return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(r.p,{children:(0,t.jsx)(r.a,{href:"/home-assistant/integrations/#version/2023.11",children:(0,t.jsx)(r.img,{src:"/home-assistant/images/blog/2023-11/social.png",style:{border:"0",boxShadow:"none"}})})}),`
`,(0,t.jsx)(r.p,{children:"Home Assistant 2023.11！🎃"}),`
`,(0,t.jsx)(r.p,{children:"看来我忘了给这个版本起一个发布标题，标题里还留了个占位符。要是能把它记在某个待办事项清单上就好了…… 🤔"}),`
`,(0,t.jsx)(r.p,{children:"在深入介绍这个相当庞大的版本之前，我想先快速回顾一下过去一个月发生的两件精彩的事情。"}),`
`,(0,t.jsxs)(r.p,{children:["首先，我们发布了",(0,t.jsx)(r.a,{href:"/home-assistant/blog/2023-10-12-year-of-the-voice-chapter-4-wakewords/index.html",children:'"语音之年"的第四章'}),"，介绍了 Home Assistant 中全新的唤醒词功能。这真正将语音助手的体验提升到了一个新的水平，我们对此感到非常兴奋！你看过",(0,t.jsx)(r.a,{href:"https://www.youtube.com/watch?v=vQ7Hmeume9g",rel:"noopener noreferrer",target:"_blank",children:"基于 R5 的语音助手机器人"}),"吗？😍"]}),`
`,(0,t.jsxs)(r.p,{children:["其次，我们请世界顶级的安全审计机构之一对 Home Assistant 进行了安全审计！你可以在",(0,t.jsx)(r.a,{href:"/home-assistant/blog/2023-10-19-security-audits-of-home-assistant/index.html",children:"这篇博客文章"}),"中了解全部内容。特别感谢所有订阅 ",(0,t.jsx)(r.a,{href:"https://www.nabucasa.com",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Link"}),"（前身为 Home Assistant Cloud）的用户，是你们让我们能够做这些事情！🥰"]}),`
`,(0,t.jsx)(r.p,{children:"好了，来说说这个版本！它非常庞大！我很喜欢磁贴卡片（tile card），现在可以轻松自定义它显示的信息，真是太棒了。🤩 但最让我兴奋的是全新的待办事项清单，它很可能会成为我家庭生活中非常核心的一部分。"}),`
`,(0,t.jsx)(r.p,{children:"祝您使用愉快！"}),`
`,(0,t.jsx)(r.p,{children:"../Frenck"}),`
`,`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#there-is-a-lot-to-do",children:"有很多待办事项！"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#shopping-lists-are-now-to-dos-too",children:"购物清单现在也是待办事项了！"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#integrations-providing-your-to-dos",children:"提供待办事项的集成"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#matter-12-is-here",children:"Matter 1.2 来了！"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#customize-the-information-shown-in-your-tile-cards",children:"自定义磁贴卡片中显示的信息"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#select-any-date-range-in-the-energy-dashboard",children:"在能源仪表盘中选择任意日期范围"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#new-conditions-for-the-conditional-card",children:"条件卡片的新条件"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#restarting-into-safe-mode",children:"重启进入安全模式"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#set-up-improv-devices-directly-from-home-assistant",children:"直接从 Home Assistant 设置 Improv 设备！"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#configuring-script-fields-for-your-script-in-the-ui",children:"在 UI 中为脚本配置脚本字段"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#other-noteworthy-changes",children:"其他值得关注的变更"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#new-integrations",children:"新增集成"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#integrations-now-available-to-set-up-from-the-ui",children:"现在可以通过 UI 设置的集成"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#release-2023111---november-4",children:"2023.11.1 版本 - 11 月 4 日"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#release-2023112---november-10",children:"2023.11.2 版本 - 11 月 10 日"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#release-2023113---november-22",children:"2023.11.3 版本 - 11 月 22 日"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#need-help-join-the-community",children:"需要帮助？加入社区！"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#backward-incompatible-changes",children:"不向后兼容的变更"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#farewell-to-the-following",children:"告别以下内容"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#all-changes",children:"所有变更"})}),`
`]}),`
`,(0,t.jsxs)(r.p,{children:["别忘了",(0,t.jsx)(r.a,{href:"https://www.youtube.com/watch?v=QlpC0LFM8l8",rel:"noopener noreferrer",target:"_blank",children:"参加我们在 YouTube 上的发布派对直播"}),"，时间是 2023 年 11 月 1 日 13:00 PDT / 21:00 CET！"]}),`
`,(0,t.jsx)(r.p,{children:(0,t.jsx)(n,{videoid:"QlpC0LFM8l8",videotitle:"Home Assistant 2023.11 Release Party"})}),`
`,(0,t.jsxs)(r.h2,{id:"有很多待办事项",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#有很多待办事项",children:"#"}),"有很多待办事项！"]}),`
`,(0,t.jsxs)(r.p,{children:["我们的生活中有很多事情要做，",(0,t.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," 也意识到了这一点！我们现在在 Home Assistant 中有了一种新的实体类型：",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/todo.html",children:"待办事项清单实体"}),"！"]}),`
`,(0,t.jsxs)(r.p,{children:["待办事项清单实体代表一个任务列表，其状态是尚未完成的待办任务数量。你可以创建一个或多个待办事项清单，并通过在侧边栏中选择新的",(0,t.jsx)(r.strong,{children:"待办事项清单"}),"项来查看和管理它们。"]}),`
`,(0,t.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2023-11/todo-local.png",alt:"Screenshot showing the new to-do lists dashboard, where you can manage multiple to-do lists and even create new ones."}),`
`,(0,t.jsx)(r.p,{children:"除了实体之外，还有新的服务可用，让你也能对待办事项清单进行自动化。可以使用自动化来创建、完成或清理待办事项清单上的任务。"}),`
`,(0,t.jsx)(r.p,{children:"那么，你能用这些做什么呢？能做的太多了！例如，你可以创建一个购物待办清单，为你的孩子或其他家庭成员自动化一个家务清单，或者在传感器电量低时自动将更换电池的任务添加到清单上。当你靠近家居用品商店并且待办事项清单上有需要在那里购买的东西时，你甚至可以向手机发送推送通知。"}),`
`,(0,t.jsxs)(r.p,{children:["感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," 以及所有参与者为 Home Assistant 带来这个精彩的补充！我们现在可以从愿望清单上勾掉这一项了！✔"]}),`
`,(0,t.jsxs)(r.h2,{id:"购物清单现在也是待办事项了",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#购物清单现在也是待办事项了",children:"#"}),"购物清单现在也是待办事项了！"]}),`
`,(0,t.jsx)(r.p,{children:"这些待办事项清单看起来很像购物清单，对吧？没错！"}),`
`,(0,t.jsx)(r.p,{children:"它们非常相似，因此我们也把购物清单迁移成了待办事项清单！升级到这个版本后，你现有的购物清单将自动转换为待办事项清单。"}),`
`,(0,t.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2023-11/todo-shopping-list.png",alt:"Screenshot showing the shopping list, which now is a to-do list."}),`
`,(0,t.jsxs)(r.p,{children:["不仅如此，我们还更新了仪表盘中的",(0,t.jsx)(r.strong,{children:"购物清单"}),"卡片，现在恰如其分地命名为",(0,t.jsx)(r.strong,{children:"待办事项清单卡片"}),"，以支持多个待办事项清单。你现在可以选择要在仪表盘卡片上显示哪个待办事项清单。"]}),`
`,(0,t.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2023-11/todo-list-card.png",alt:"Screenshot showing configuration of a to-do list card, that allows selecting the to-do list to display."}),`
`,(0,t.jsxs)(r.h2,{id:"提供待办事项的集成",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#提供待办事项的集成",children:"#"}),"提供待办事项的集成"]}),`
`,(0,t.jsx)(r.p,{children:"等等！除了本地待办事项清单和购物清单之外，还有更多内容。既然我们有了待办事项清单实体，我们也可以开始将它与其他集成一起使用，例如，可以从外部服务获取你的待办事项清单的集成。"}),`
`,(0,t.jsxs)(r.p,{children:["从本版本开始，你还可以将 ",(0,t.jsx)(r.a,{href:"/integrations/todoist",children:"Todoist"})," 和 ",(0,t.jsx)(r.a,{href:"/integrations/google_tasks",children:"Google Tasks"})," 的待办事项清单导入 Home Assistant！"]}),`
`,(0,t.jsx)(r.p,{children:"这太棒了，因为它将所有这些待办事项清单汇集到一个地方，而且最重要的是，为你提供了 Home Assistant 的强大功能来对它们进行自动化。"}),`
`,(0,t.jsxs)(r.h2,{id:"matter-12-来了",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#matter-12-来了",children:"#"}),"Matter 1.2 来了！"]}),`
`,(0,t.jsxs)(r.p,{children:["连接标准联盟发布了 ",(0,t.jsx)(r.a,{href:"https://csa-iot.org/newsroom/matter-1-2-arrives-with-nine-new-device-types-improvements-across-the-board/",rel:"noopener noreferrer",target:"_blank",children:"Matter 规范的 1.2 版本"}),"，同时发布了官方 Matter SDK 的新版本，它不仅为新设备类型做好了准备，还包含各种较小的稳定性和错误修复。"]}),`
`,(0,t.jsx)(r.center,{children:(0,t.jsx)(r.img,{src:"/home-assistant/images/supported_brands/matter.png",alt:"Matter logo",className:"no-shadow"})}),(0,t.jsx)(r.br,{}),`
`,(0,t.jsx)(r.p,{children:"虽然只有在实际设备发布后你才能受益于新设备类型，但我们已将 Matter 实现升级到 1.2 版本，以受益于稳定性改进并为新设备类型做好准备。"}),`
`,(0,t.jsxs)(r.p,{children:[(0,t.jsx)(r.strong,{children:"有趣的事实"}),"：你知道吗，许多设备制造商都使用 Home Assistant 作为测试平台？这可能意味着设备会在其他平台之前先在 Home Assistant Matter 控制器上进行实现和测试；太酷了！"]}),`
`,(0,t.jsxs)(r.h2,{id:"自定义磁贴卡片中显示的信息",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自定义磁贴卡片中显示的信息",children:"#"}),"自定义磁贴卡片中显示的信息"]}),`
`,(0,t.jsxs)(r.p,{children:["磁贴卡片现在会在卡片上显示实体的状态信息。但如果你想显示其他内容呢？",(0,t.jsx)(r.a,{href:"https://github.com/piitaya",rel:"noopener noreferrer",target:"_blank",children:"@piitaya"})," 来帮忙了！"]}),`
`,(0,t.jsx)(r.p,{children:"你现在可以根据自己的喜好进行自定义。显示实体的状态、它的任意属性，或者两者的组合！"}),`
`,(0,t.jsxs)(r.p,{className:"img",children:[`
`,(0,t.jsx)(r.img,{src:"/home-assistant/images/blog/2023-11/customize-tile-card-state-content.png"}),`
你可以将实体的任意属性添加到磁贴卡片的状态内容中。
`]}),`
`,(0,t.jsx)(r.p,{children:"这不仅适用于气候实体，还适用于所有实体！例如，你可以添加灯的亮度百分比或传感器的电池电量。只需将属性添加到状态内容中，然后按照你希望它们出现的顺序拖放即可。"}),`
`,(0,t.jsxs)(r.h2,{id:"在能源仪表盘中选择任意日期范围",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在能源仪表盘中选择任意日期范围",children:"#"}),"在能源仪表盘中选择任意日期范围"]}),`
`,(0,t.jsx)(r.p,{children:"能源仪表盘现在允许你选择自定义日期范围。这让你可以查看家庭在特定时期内的能源使用情况。"}),`
`,(0,t.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2023-11/date-range-energy-dashboard.png",alt:"Screenshot showing the energy dashboard, which now allows you to select a custom date range."}),`
`,(0,t.jsxs)(r.p,{children:["这是能源仪表盘的一个很棒的补充。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/TillFleisch",rel:"noopener noreferrer",target:"_blank",children:"@TillFleisch"}),"！"]}),`
`,(0,t.jsxs)(r.h2,{id:"条件卡片的新条件",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#条件卡片的新条件",children:"#"}),"条件卡片的新条件"]}),`
`,(0,t.jsxs)(r.p,{children:[(0,t.jsx)(r.a,{href:"/home-assistant/dashboards/conditional/index.html",children:"条件卡片"}),"是一种根据条件显示或隐藏卡片的好方法。例如，你可以只在日落时或当你在家时显示某张卡片。"]}),`
`,(0,t.jsx)(r.p,{children:"在使用此类状态时，你还可以将其与多个值进行匹配。例如，你可以在单个条件中设置在日落时或太阳位于地平线以下时显示某张卡片。"}),`
`,(0,t.jsxs)(r.p,{children:["更有趣的是，",(0,t.jsx)(r.a,{href:"https://github.com/piitaya",rel:"noopener noreferrer",target:"_blank",children:"@piitaya"})," 为这张卡片添加了一大堆可供你使用的新条件！让我们深入了解……"]}),`
`,(0,t.jsxs)(r.h3,{id:"用户条件",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用户条件",children:"#"}),"用户条件 "]}),`
`,(0,t.jsx)(r.p,{children:"用户条件允许你根据当前登录的用户来显示或隐藏卡片。如果你的 Home Assistant 实例中有多个用户，并且希望根据正在查看仪表盘的用户来显示或隐藏卡片，这会非常有用。"}),`
`,(0,t.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2023-11/conditional-card-per-user.png",alt:"Screenshot showing the configuration dialog of the conditional card, which now allows you to set which users to show the card at."}),`
`,(0,t.jsx)(r.p,{children:"上面的截图显示了该卡片仅在登录用户为 Frenck 时才显示。对所有其他用户则隐藏。"}),`
`,(0,t.jsxs)(r.h3,{id:"数值状态条件",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数值状态条件",children:"#"}),"数值状态条件 "]}),`
`,(0,t.jsx)(r.p,{children:"与状态条件类似，数值状态条件允许你根据实体的状态来显示或隐藏卡片，只不过这次是基于其数值。如果你想根据温度、湿度或任何其他数值实体来显示或隐藏卡片，这会非常有用。"}),`
`,(0,t.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2023-11/conditional-card-numeric-state.png",alt:"Screenshot showing the configuration dialog of the conditional card, on which you can now configure a numeric condition when to show the card."}),`
`,(0,t.jsx)(r.p,{children:"在上面的截图中，只有当室外温度降至 18 摄氏度以下时，这个恒温器卡片才会在仪表盘上显示。"}),`
`,(0,t.jsxs)(r.h3,{id:"屏幕条件",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#屏幕条件",children:"#"}),"屏幕条件 "]}),`
`,(0,t.jsx)(r.p,{children:"最后但同样重要的是，屏幕条件允许你根据你查看 Home Assistant 所用设备的屏幕尺寸来显示或隐藏卡片。"}),`
`,(0,t.jsx)(r.p,{children:"例如，你可以只在台式机或平板电脑上查看 Home Assistant 时显示某些卡片，而在移动设备上查看时隐藏它们。"}),`
`,(0,t.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2023-11/conditional-card-screen-type.png",alt:"Screenshot showing the configuration dialog of the conditional card, which you can now configure to show the card only on a specific screen type."}),`
`,(0,t.jsx)(r.p,{children:"截图显示了车库门的控制仅在移动设备上显示，因为它通常是在到家时从移动设备使用的。"}),`
`,(0,t.jsxs)(r.h2,{id:"重启进入安全模式",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重启进入安全模式",children:"#"}),"重启进入安全模式"]}),`
`,(0,t.jsx)(r.p,{children:"你现在可以在安全模式下重启 Home Assistant。此模式将禁用所有自定义集成和自定义前端资源（例如，自定义卡片和主题）。"}),`
`,(0,t.jsx)(r.p,{children:"如果你的 Home Assistant 遇到问题，并且想快速排除自定义集成或自定义仪表盘资源作为这些问题的原因，这会非常有用。"}),`
`,(0,t.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2023-11/restart-in-safe-mode.png",alt:"Screenshot showing the restart dialog, which now provides a new option: Restart Home Assistant in safe mode."}),`
`,(0,t.jsx)(r.p,{children:"想退出安全模式？只需再重启一次 Home Assistant，一切就会恢复正常。"}),`
`,(0,t.jsxs)(r.p,{children:["这很有用！感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"}),"！"]}),`
`,(0,t.jsxs)(r.h2,{id:"直接从-home-assistant-设置-improv-设备",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#直接从-home-assistant-设置-improv-设备",children:"#"}),"直接从 Home Assistant 设置 Improv 设备！"]}),`
`,(0,t.jsxs)(r.p,{children:["如果你购买了支持通过蓝牙使用 ",(0,t.jsx)(r.a,{href:"https://improv-wifi.com/",rel:"noopener noreferrer",target:"_blank",children:"Improv Wi-Fi"})," 的设备，并且你在 Home Assistant 中使用了蓝牙，那么你现在可以直接从 Home Assistant 本身设置你的设备！"]}),`
`,(0,t.jsx)(r.p,{children:"接通你全新设备的电源，Home Assistant 将会发现它，并通过将其连接到你的 Wi-Fi 网络并将其添加到 Home Assistant 来帮助你完成设置。"}),`
`,(0,t.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2023-11/improv-wifi.png",alt:"Screenshot showing a discovered Improv Wi-Fi device over Bluetooth, which can be set up and added to your Wi-Fi network straight from Home Assistant."}),`
`,(0,t.jsxs)(r.p,{children:[(0,t.jsx)(r.a,{href:"https://improv-wifi.com/",rel:"noopener noreferrer",target:"_blank",children:"Improv Wi-Fi"})," 是一个完全开放的标准，任何硬件制造商，无论规模大小，都可以自由采用和实现。Improv Wi-Fi 也受到 ",(0,t.jsx)(r.a,{href:"https://esphome.io/components/esp32_improv#improv-via-ble",rel:"noopener noreferrer",target:"_blank",children:"ESPHome"})," 的支持。"]}),`
`,(0,t.jsxs)(r.p,{children:["这件事干得漂亮，",(0,t.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"}),"！"]}),`
`,(0,t.jsxs)(r.h2,{id:"在-ui-中为脚本配置脚本字段",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-ui-中为脚本配置脚本字段",children:"#"}),"在 UI 中为脚本配置脚本字段"]}),`
`,(0,t.jsxs)(r.p,{children:["脚本有一个非常巧妙的功能：",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/script/index.html#fields",children:"字段"}),"。字段允许你在脚本中定义变量，并在将脚本作为服务调用时传入这些变量。"]}),`
`,(0,t.jsx)(r.p,{children:"例如，你可以创建一个向特定人员发送通知的脚本，并使用一个字段来定义要发送的消息。"}),`
`,(0,t.jsxs)(r.p,{children:["这些字段支持",(0,t.jsx)(r.a,{href:"/home-assistant/docs/blueprint/selectors/index.html",children:"我们的 UI 选择器"}),"，因此你可以为脚本字段提供 UI。然而，这仅在以 YAML 格式创建脚本时才可用。"]}),`
`,(0,t.jsxs)(r.p,{children:["但现在不再是这样了！感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/karwosts",rel:"noopener noreferrer",target:"_blank",children:"@karwosts"}),"，你现在也可以在 UI 中配置脚本字段了！"]}),`
`,(0,t.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2023-11/script-fields.png",alt:"Screenshot showing the scripts fields in the UI while editing a script in the script editor."}),`
`,(0,t.jsxs)(r.p,{children:["你可以在脚本编辑器中找到字段：选择编辑器右上角的三个点，然后从下拉菜单中选择",(0,t.jsx)(r.strong,{children:"添加字段"}),"。"]}),`
`,(0,t.jsxs)(r.h2,{id:"其他值得关注的变更",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他值得关注的变更",children:"#"}),"其他值得关注的变更"]}),`
`,(0,t.jsx)(r.p,{children:"本版本还有更多改进；以下是本版本其他一些值得关注的变更："}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"/integrations/homekit",children:"HomeKit Bridge"})," 现在会自动处理设备功能的变化以及设备的移除/添加！感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:["你在待办事项清单中看到的漂亮的新双栏视图也已被添加到日历仪表盘中。干得漂亮，",(0,t.jsx)(r.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"@bramkragten"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"/integrations/zha",children:"ZHA"})," 现在会在发现网络设置被外部更改时提出修复问题。这可以帮助你迅速恢复运行。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/puddly",rel:"noopener noreferrer",target:"_blank",children:"@puddly"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"https://github.com/gjohansson-ST",rel:"noopener noreferrer",target:"_blank",children:"@gjohansson-ST"})," 添加了一个全新的[国家/地区选择器]，可用于你的蓝图和脚本字段。不错！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"/integrations/withings",children:"Withings"})," 集成已达到白金质量标准。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/joostlek",rel:"noopener noreferrer",target:"_blank",children:"@joostlek"}),"！干得好！"]}),`
`,(0,t.jsxs)(r.li,{children:["我们现在为 [IKEA IDÅSEN 书桌] 提供了更好的连接管理。不错，",(0,t.jsx)(r.a,{href:"https://github.com/abmantis",rel:"noopener noreferrer",target:"_blank",children:"@abmantis"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"/integrations/fitbit",children:"Fitbit"})," 集成得到了全面改进，可以通过 UI 设置，并且现在支持 Fitbit 营养传感器。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"/integrations/switchbot_cloud",children:"SwitchBot Cloud"})," 集成现在支持气候设备。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/SeraphicRav",rel:"noopener noreferrer",target:"_blank",children:"@SeraphicRav"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"https://github.com/rappenze",rel:"noopener noreferrer",target:"_blank",children:"@rappenze"})," 为 ",(0,t.jsx)(r.a,{href:"/integrations/fibaro",children:"Fibaro"})," 集成添加了事件实体支持。酷！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"/integrations/system_bridge",children:"System Bridge"})," 集成现在支持媒体播放器。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/timmo001",rel:"noopener noreferrer",target:"_blank",children:"@timmo001"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"https://github.com/raman325",rel:"noopener noreferrer",target:"_blank",children:"@raman325"})," 扩展了我们的模板引擎，增加了[检查变量类型]的功能。对复杂模板超级有用！感谢！"]}),`
`]}),`
`,(0,t.jsxs)(r.h2,{id:"新增集成",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#新增集成",children:"#"}),"新增集成"]}),`
`,(0,t.jsx)(r.p,{children:"我们欢迎本版本中以下新增的集成："}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/google_tasks",children:"Google Tasks"})}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," 添加",(0,t.jsx)(r.br,{}),`
从新的待办事项仪表盘访问你的 Google Tasks 待办事项清单。`]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/improv_ble",children:"Improv BLE"})}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," 添加",(0,t.jsx)(r.br,{}),`
轻松将支持 Improv Wi-Fi 的设备接入你的 Wi-Fi 网络。`]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:"[本地待办事项清单]"}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," 添加",(0,t.jsx)(r.br,{}),`
创建和管理你自己的 Home Assistant 本地待办事项清单。`]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/tami4",children:"Tami4 Edge / Edge+"})}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/Guy293",rel:"noopener noreferrer",target:"_blank",children:"@Guy293"})," 添加",(0,t.jsx)(r.br,{}),`
集成你的 Tami 饮水吧，提供烧水和滤芯传感器。`]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:"[待办事项清单]"}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," 添加",(0,t.jsx)(r.br,{}),`
新的实体类型，为其他集成提供待办事项清单功能。`]}),`
`]}),`
`,(0,t.jsx)(r.p,{children:"本版本还有一个新的虚拟集成。虚拟集成是由其他（现有）集成处理的存根，用于帮助提高可发现性。以下虚拟集成已被添加："}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/cribl",children:"Cribl"})}),"，由 ",(0,t.jsx)(r.a,{href:"/integrations/splunk",children:"Splunk"})," 提供"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/eastron",children:"Eastron"})}),"，由 ",(0,t.jsx)(r.a,{href:"/integrations/homewizard",children:"HomeWizard Energy"})," 提供"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/portlandgeneral",children:"Portland General Electric"})}),"，由 ",(0,t.jsx)(r.a,{href:"/integrations/opower",children:"Opower"})," 提供"]}),`
`]}),`
`,(0,t.jsxs)(r.h2,{id:"现在可以通过-ui-设置的集成",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#现在可以通过-ui-设置的集成",children:"#"}),"现在可以通过 UI 设置的集成"]}),`
`,(0,t.jsx)(r.p,{children:"以下集成现在可以通过 Home Assistant UI 使用："}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/fitbit",children:"Fitbit"})}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," 完成"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/random",children:"Random"})}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/joostlek",rel:"noopener noreferrer",target:"_blank",children:"@joostlek"})," 完成"]}),`
`]}),`
`,(0,t.jsxs)(r.h2,{id:"2023111-版本---11-月-4-日",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#2023111-版本---11-月-4-日",children:"#"}),"2023.11.1 版本 - 11 月 4 日"]}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:["将 python-holidays 升级到 0.35（",(0,t.jsx)(r.a,{href:"https://github.com/gjohansson-ST",rel:"noopener noreferrer",target:"_blank",children:"@gjohansson-ST"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103092",rel:"noopener noreferrer",target:"_blank",children:"#103092"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 aiowaqi 升级到 3.0.0（",(0,t.jsx)(r.a,{href:"https://github.com/joostlek",rel:"noopener noreferrer",target:"_blank",children:"@joostlek"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103166",rel:"noopener noreferrer",target:"_blank",children:"#103166"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["在 Honeywell 中捕获意外响应（",(0,t.jsx)(r.a,{href:"https://github.com/mkmer",rel:"noopener noreferrer",target:"_blank",children:"@mkmer"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103169",rel:"noopener noreferrer",target:"_blank",children:"#103169"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 roomba 翻译键不匹配的问题（",(0,t.jsx)(r.a,{href:"https://github.com/Xitee1",rel:"noopener noreferrer",target:"_blank",children:"@Xitee1"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103191",rel:"noopener noreferrer",target:"_blank",children:"#103191"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 roomba 在电池统计信息不可用时的错误（",(0,t.jsx)(r.a,{href:"https://github.com/Xitee1",rel:"noopener noreferrer",target:"_blank",children:"@Xitee1"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103196",rel:"noopener noreferrer",target:"_blank",children:"#103196"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 mqtt 配置验证错误处理（",(0,t.jsx)(r.a,{href:"https://github.com/jbouwh",rel:"noopener noreferrer",target:"_blank",children:"@jbouwh"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103210",rel:"noopener noreferrer",target:"_blank",children:"#103210"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 Fronius 实体初始化（",(0,t.jsx)(r.a,{href:"https://github.com/farmio",rel:"noopener noreferrer",target:"_blank",children:"@farmio"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103211",rel:"noopener noreferrer",target:"_blank",children:"#103211"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 pyenphase 升级到 1.14.1（",(0,t.jsx)(r.a,{href:"https://github.com/cgarwood",rel:"noopener noreferrer",target:"_blank",children:"@cgarwood"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103239",rel:"noopener noreferrer",target:"_blank",children:"#103239"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["移除 gardena bluetooth 中时间戳的测量标志（",(0,t.jsx)(r.a,{href:"https://github.com/elupus",rel:"noopener noreferrer",target:"_blank",children:"@elupus"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103245",rel:"noopener noreferrer",target:"_blank",children:"#103245"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 Plugwise 日程选择（",(0,t.jsx)(r.a,{href:"https://github.com/CoMPaTech",rel:"noopener noreferrer",target:"_blank",children:"@CoMPaTech"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103262",rel:"noopener noreferrer",target:"_blank",children:"#103262"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 yalexs-ble 升级到 2.3.2（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103267",rel:"noopener noreferrer",target:"_blank",children:"#103267"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["在 ecoforest 集成清单中添加库日志信息（",(0,t.jsx)(r.a,{href:"https://github.com/pjanuario",rel:"noopener noreferrer",target:"_blank",children:"@pjanuario"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103274",rel:"noopener noreferrer",target:"_blank",children:"#103274"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复支持特定 unlatch/unbolt 的 Matter 1.2 锁（",(0,t.jsx)(r.a,{href:"https://github.com/marcelveldt",rel:"noopener noreferrer",target:"_blank",children:"@marcelveldt"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103275",rel:"noopener noreferrer",target:"_blank",children:"#103275"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复固件更新失败的问题（",(0,t.jsx)(r.a,{href:"https://github.com/raman325",rel:"noopener noreferrer",target:"_blank",children:"@raman325"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103277",rel:"noopener noreferrer",target:"_blank",children:"#103277"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 opower 升级到 0.0.39（",(0,t.jsx)(r.a,{href:"https://github.com/tronikos",rel:"noopener noreferrer",target:"_blank",children:"@tronikos"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103292",rel:"noopener noreferrer",target:"_blank",children:"#103292"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 reolink-aio 升级到 0.7.14 并改进 Reolink 的类型标注（",(0,t.jsx)(r.a,{href:"https://github.com/starkillerOG",rel:"noopener noreferrer",target:"_blank",children:"@starkillerOG"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103129",rel:"noopener noreferrer",target:"_blank",children:"#103129"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 py_nextbusnext 升级到 v1.0.2 以修复 TypeError（",(0,t.jsx)(r.a,{href:"https://github.com/ViViDboarder",rel:"noopener noreferrer",target:"_blank",children:"@ViViDboarder"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103214",rel:"noopener noreferrer",target:"_blank",children:"#103214"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["添加将 zwave_js 设备诊断转换为 fixture 的脚本（",(0,t.jsx)(r.a,{href:"https://github.com/raman325",rel:"noopener noreferrer",target:"_blank",children:"@raman325"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/102799",rel:"noopener noreferrer",target:"_blank",children:"#102799"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 Todoist 配置流程中的拼写错误（",(0,t.jsx)(r.a,{href:"https://github.com/jpbede",rel:"noopener noreferrer",target:"_blank",children:"@jpbede"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103317",rel:"noopener noreferrer",target:"_blank",children:"#103317"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["从 traccar webhook 中移除多余内容（",(0,t.jsx)(r.a,{href:"https://github.com/ludeeus",rel:"noopener noreferrer",target:"_blank",children:"@ludeeus"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103319",rel:"noopener noreferrer",target:"_blank",children:"#103319"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["为 Met 报告夜间正确的天气状况（",(0,t.jsx)(r.a,{href:"https://github.com/jrieger",rel:"noopener noreferrer",target:"_blank",children:"@jrieger"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103334",rel:"noopener noreferrer",target:"_blank",children:"#103334"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["处理旧版本不支持的 UniFi 流量规则（",(0,t.jsx)(r.a,{href:"https://github.com/Kane610",rel:"noopener noreferrer",target:"_blank",children:"@Kane610"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103346",rel:"noopener noreferrer",target:"_blank",children:"#103346"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复伊斯兰祈祷时间中的传感器唯一 ID（",(0,t.jsx)(r.a,{href:"https://github.com/engrbm87",rel:"noopener noreferrer",target:"_blank",children:"@engrbm87"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103356",rel:"noopener noreferrer",target:"_blank",children:"#103356"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 zwave_js 窗帘遮罩 CC 值的窗帘错误（",(0,t.jsx)(r.a,{href:"https://github.com/raman325",rel:"noopener noreferrer",target:"_blank",children:"@raman325"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103289",rel:"noopener noreferrer",target:"_blank",children:"#103289"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.h2,{id:"2023112-版本---11-月-10-日",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#2023112-版本---11-月-10-日",children:"#"}),"2023.11.2 版本 - 11 月 10 日"]}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:["在 Tractive 集成中不再假设 ",(0,t.jsx)(r.code,{children:"sleep"})," 值是字典（",(0,t.jsx)(r.a,{href:"https://github.com/bieniu",rel:"noopener noreferrer",target:"_blank",children:"@bieniu"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103138",rel:"noopener noreferrer",target:"_blank",children:"#103138"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 aioairzone-cloud 更新到 v0.3.2（",(0,t.jsx)(r.a,{href:"https://github.com/Noltari",rel:"noopener noreferrer",target:"_blank",children:"@Noltari"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103258",rel:"noopener noreferrer",target:"_blank",children:"#103258"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 aioairzone-cloud 更新到 v0.3.5（",(0,t.jsx)(r.a,{href:"https://github.com/Noltari",rel:"noopener noreferrer",target:"_blank",children:"@Noltari"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103315",rel:"noopener noreferrer",target:"_blank",children:"#103315"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["处理 WeatherFlow 传感器中的空数据（",(0,t.jsx)(r.a,{href:"https://github.com/natekspencer",rel:"noopener noreferrer",target:"_blank",children:"@natekspencer"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103349",rel:"noopener noreferrer",target:"_blank",children:"#103349"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["处理 smarttub 传感器值为 None 的情况（",(0,t.jsx)(r.a,{href:"https://github.com/mdz",rel:"noopener noreferrer",target:"_blank",children:"@mdz"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103385",rel:"noopener noreferrer",target:"_blank",children:"#103385"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["固定 jaraco.functools 版本以修复构建和 CI（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103406",rel:"noopener noreferrer",target:"_blank",children:"#103406"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 tailscale 更新到 0.6.0（",(0,t.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103409",rel:"noopener noreferrer",target:"_blank",children:"#103409"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 pyatmo 升级到 v7.6.0（",(0,t.jsx)(r.a,{href:"https://github.com/cgtobi",rel:"noopener noreferrer",target:"_blank",children:"@cgtobi"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103410",rel:"noopener noreferrer",target:"_blank",children:"#103410"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 Flo 设备信息中的序列号（",(0,t.jsx)(r.a,{href:"https://github.com/mib1185",rel:"noopener noreferrer",target:"_blank",children:"@mib1185"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103427",rel:"noopener noreferrer",target:"_blank",children:"#103427"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["modbus 允许 datatype: string 使用 swap: byte。（",(0,t.jsx)(r.a,{href:"https://github.com/janiversen",rel:"noopener noreferrer",target:"_blank",children:"@janiversen"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103441",rel:"noopener noreferrer",target:"_blank",children:"#103441"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["Modbus 在从站中设置 device_class（",(0,t.jsx)(r.a,{href:"https://github.com/janiversen",rel:"noopener noreferrer",target:"_blank",children:"@janiversen"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103442",rel:"noopener noreferrer",target:"_blank",children:"#103442"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 KNX 在属性为 ",(0,t.jsx)(r.code,{children:"None"})," 时的默认暴露值（",(0,t.jsx)(r.a,{href:"https://github.com/farmio",rel:"noopener noreferrer",target:"_blank",children:"@farmio"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103446",rel:"noopener noreferrer",target:"_blank",children:"#103446"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["按结束日期对 Withings 睡眠数据进行排序（",(0,t.jsx)(r.a,{href:"https://github.com/joostlek",rel:"noopener noreferrer",target:"_blank",children:"@joostlek"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103454",rel:"noopener noreferrer",target:"_blank",children:"#103454"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["在 DSMR 设置中使用正确的设备标识符（",(0,t.jsx)(r.a,{href:"https://github.com/dupondje",rel:"noopener noreferrer",target:"_blank",children:"@dupondje"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103494",rel:"noopener noreferrer",target:"_blank",children:"#103494"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 litterrobot 因时区依赖导致的测试失败（",(0,t.jsx)(r.a,{href:"https://github.com/mdz",rel:"noopener noreferrer",target:"_blank",children:"@mdz"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103444",rel:"noopener noreferrer",target:"_blank",children:"#103444"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["还原 #103210 的 binary_sensor 部分（",(0,t.jsx)(r.a,{href:"https://github.com/edenhaus",rel:"noopener noreferrer",target:"_blank",children:"@edenhaus"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103499",rel:"noopener noreferrer",target:"_blank",children:"#103499"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["ESPHome：从设备信息中添加 suggested_area（",(0,t.jsx)(r.a,{href:"https://github.com/jesserockz",rel:"noopener noreferrer",target:"_blank",children:"@jesserockz"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/102834",rel:"noopener noreferrer",target:"_blank",children:"#102834"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 aioesphomeapi 升级到 18.2.1（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103156",rel:"noopener noreferrer",target:"_blank",children:"#103156"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 bluetooth-data-tools 升级到 0.14.0（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103413",rel:"noopener noreferrer",target:"_blank",children:"#103413"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 blinkpy 升级到 0.22.3（",(0,t.jsx)(r.a,{href:"https://github.com/mkmer",rel:"noopener noreferrer",target:"_blank",children:"@mkmer"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103438",rel:"noopener noreferrer",target:"_blank",children:"#103438"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 dsmr 中的 5B 燃气表（",(0,t.jsx)(r.a,{href:"https://github.com/dupondje",rel:"noopener noreferrer",target:"_blank",children:"@dupondje"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103506",rel:"noopener noreferrer",target:"_blank",children:"#103506"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 samsungtv 中的无效 MAC（",(0,t.jsx)(r.a,{href:"https://github.com/epenet",rel:"noopener noreferrer",target:"_blank",children:"@epenet"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103512",rel:"noopener noreferrer",target:"_blank",children:"#103512"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 aioesphomeapi 升级到 18.2.4（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103552",rel:"noopener noreferrer",target:"_blank",children:"#103552"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 pyenphase 升级到 1.14.2（",(0,t.jsx)(r.a,{href:"https://github.com/cgarwood",rel:"noopener noreferrer",target:"_blank",children:"@cgarwood"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103553",rel:"noopener noreferrer",target:"_blank",children:"#103553"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 dsmr-parser 更新到 1.3.1 以修复解析问题（",(0,t.jsx)(r.a,{href:"https://github.com/dupondje",rel:"noopener noreferrer",target:"_blank",children:"@dupondje"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103572",rel:"noopener noreferrer",target:"_blank",children:"#103572"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复：get_devices 只检查第一个类型（",(0,t.jsx)(r.a,{href:"https://github.com/suaveolent",rel:"noopener noreferrer",target:"_blank",children:"@suaveolent"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103583",rel:"noopener noreferrer",target:"_blank",children:"#103583"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["在 Opensky 中无法获取数据时抛出异常（",(0,t.jsx)(r.a,{href:"https://github.com/joostlek",rel:"noopener noreferrer",target:"_blank",children:"@joostlek"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103596",rel:"noopener noreferrer",target:"_blank",children:"#103596"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 yt-dlp 升级到 2023.10.13（",(0,t.jsx)(r.a,{href:"https://github.com/joostlek",rel:"noopener noreferrer",target:"_blank",children:"@joostlek"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103616",rel:"noopener noreferrer",target:"_blank",children:"#103616"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 Reolink 的 DHCP IP 更新（",(0,t.jsx)(r.a,{href:"https://github.com/starkillerOG",rel:"noopener noreferrer",target:"_blank",children:"@starkillerOG"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103654",rel:"noopener noreferrer",target:"_blank",children:"#103654"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["增加 tplink 的设置超时时间（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103671",rel:"noopener noreferrer",target:"_blank",children:"#103671"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["为 Withings 协调器添加名称（",(0,t.jsx)(r.a,{href:"https://github.com/joostlek",rel:"noopener noreferrer",target:"_blank",children:"@joostlek"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103692",rel:"noopener noreferrer",target:"_blank",children:"#103692"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将前端更新到 20231030.2（",(0,t.jsx)(r.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"@bramkragten"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103706",rel:"noopener noreferrer",target:"_blank",children:"#103706"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.h2,{id:"2023113-版本---11-月-22-日",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#2023113-版本---11-月-22-日",children:"#"}),"2023.11.3 版本 - 11 月 22 日"]}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:["将 accuweather 升级到 2.0.1 版本（",(0,t.jsx)(r.a,{href:"https://github.com/bieniu",rel:"noopener noreferrer",target:"_blank",children:"@bieniu"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103532",rel:"noopener noreferrer",target:"_blank",children:"#103532"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["移除 rainbird 的 yaml 配置测试 fixture（",(0,t.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103607",rel:"noopener noreferrer",target:"_blank",children:"#103607"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["锁定 Withings 令牌刷新（",(0,t.jsx)(r.a,{href:"https://github.com/joostlek",rel:"noopener noreferrer",target:"_blank",children:"@joostlek"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103688",rel:"noopener noreferrer",target:"_blank",children:"#103688"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 accuweather 升级到 2.1.0 版本（",(0,t.jsx)(r.a,{href:"https://github.com/bieniu",rel:"noopener noreferrer",target:"_blank",children:"@bieniu"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103744",rel:"noopener noreferrer",target:"_blank",children:"#103744"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 python-matter-server 升级到 4.0.2（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103760",rel:"noopener noreferrer",target:"_blank",children:"#103760"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 subarulink 升级到 0.7.9（",(0,t.jsx)(r.a,{href:"https://github.com/G-Two",rel:"noopener noreferrer",target:"_blank",children:"@G-Two"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103761",rel:"noopener noreferrer",target:"_blank",children:"#103761"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 Matter 开关的发现模式（",(0,t.jsx)(r.a,{href:"https://github.com/marcelveldt",rel:"noopener noreferrer",target:"_blank",children:"@marcelveldt"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103762",rel:"noopener noreferrer",target:"_blank",children:"#103762"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 mqtt 配置验证时抛出 vol.Invalid 而非 ValueError 的问题（",(0,t.jsx)(r.a,{href:"https://github.com/jbouwh",rel:"noopener noreferrer",target:"_blank",children:"@jbouwh"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103764",rel:"noopener noreferrer",target:"_blank",children:"#103764"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 Matter 取消订阅方法中的竞态条件（",(0,t.jsx)(r.a,{href:"https://github.com/marcelveldt",rel:"noopener noreferrer",target:"_blank",children:"@marcelveldt"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103770",rel:"noopener noreferrer",target:"_blank",children:"#103770"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复日历翻译中的拼写错误（",(0,t.jsx)(r.a,{href:"https://github.com/jrieger",rel:"noopener noreferrer",target:"_blank",children:"@jrieger"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103789",rel:"noopener noreferrer",target:"_blank",children:"#103789"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 Rainbird 唯一标识，改用更可靠的来源（MAC 地址）（",(0,t.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/101603",rel:"noopener noreferrer",target:"_blank",children:"#101603"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 pyOverkiz 升级到 1.13.0（",(0,t.jsx)(r.a,{href:"https://github.com/iMicknl",rel:"noopener noreferrer",target:"_blank",children:"@iMicknl"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103582",rel:"noopener noreferrer",target:"_blank",children:"#103582"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 pyOverkiz 升级到 1.13.2（",(0,t.jsx)(r.a,{href:"https://github.com/iMicknl",rel:"noopener noreferrer",target:"_blank",children:"@iMicknl"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103790",rel:"noopener noreferrer",target:"_blank",children:"#103790"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 aiocomelit 升级到 0.5.2（",(0,t.jsx)(r.a,{href:"https://github.com/chemelli74",rel:"noopener noreferrer",target:"_blank",children:"@chemelli74"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103791",rel:"noopener noreferrer",target:"_blank",children:"#103791"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 velbusaio 升级到 2023.11.0（",(0,t.jsx)(r.a,{href:"https://github.com/Cereal2nd",rel:"noopener noreferrer",target:"_blank",children:"@Cereal2nd"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103798",rel:"noopener noreferrer",target:"_blank",children:"#103798"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 pyunifiprotect 升级到 4.21.0（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103832",rel:"noopener noreferrer",target:"_blank",children:"#103832"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 lupupy 升级到 0.3.1（",(0,t.jsx)(r.a,{href:"https://github.com/suaveolent",rel:"noopener noreferrer",target:"_blank",children:"@suaveolent"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103835",rel:"noopener noreferrer",target:"_blank",children:"#103835"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 gcal_sync 升级到 6.0.1（",(0,t.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103861",rel:"noopener noreferrer",target:"_blank",children:"#103861"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 Fitbit 配置流程中的错误，并改为优先使用显示名称（",(0,t.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103869",rel:"noopener noreferrer",target:"_blank",children:"#103869"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 Google Calendar API 返回无效 RRULE:DATE 规则的问题（",(0,t.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103870",rel:"noopener noreferrer",target:"_blank",children:"#103870"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["更新 Fitbit 以避免在 ",(0,t.jsx)(r.code,{children:"restingHeartRate"})," 不存在时出现 KeyError（",(0,t.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103872",rel:"noopener noreferrer",target:"_blank",children:"#103872"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 Comelit 窗帘停止功能（",(0,t.jsx)(r.a,{href:"https://github.com/chemelli74",rel:"noopener noreferrer",target:"_blank",children:"@chemelli74"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103911",rel:"noopener noreferrer",target:"_blank",children:"#103911"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 Coinbase 以适配新的 API 结构（",(0,t.jsx)(r.a,{href:"https://github.com/TomBrien",rel:"noopener noreferrer",target:"_blank",children:"@TomBrien"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103930",rel:"noopener noreferrer",target:"_blank",children:"#103930"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 zwave-js-server-python 升级到 0.54.0（",(0,t.jsx)(r.a,{href:"https://github.com/raman325",rel:"noopener noreferrer",target:"_blank",children:"@raman325"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103943",rel:"noopener noreferrer",target:"_blank",children:"#103943"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 smarttub 更新到 0.0.36（",(0,t.jsx)(r.a,{href:"https://github.com/mdz",rel:"noopener noreferrer",target:"_blank",children:"@mdz"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103948",rel:"noopener noreferrer",target:"_blank",children:"#103948"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复重复的 Ban 文件条目（",(0,t.jsx)(r.a,{href:"https://github.com/fosterchuck",rel:"noopener noreferrer",target:"_blank",children:"@fosterchuck"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103953",rel:"noopener noreferrer",target:"_blank",children:"#103953"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 openexchangerates 表单数据描述（",(0,t.jsx)(r.a,{href:"https://github.com/MartinHjelmare",rel:"noopener noreferrer",target:"_blank",children:"@MartinHjelmare"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103974",rel:"noopener noreferrer",target:"_blank",children:"#103974"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 emulated_hue 处理 None 值的问题（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/104020",rel:"noopener noreferrer",target:"_blank",children:"#104020"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复使用云端认证凭据时的 netatmo 认证问题（",(0,t.jsx)(r.a,{href:"https://github.com/deosrc",rel:"noopener noreferrer",target:"_blank",children:"@deosrc"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/104021",rel:"noopener noreferrer",target:"_blank",children:"#104021"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复设备追踪器 see 的 GPS 精度选择器（",(0,t.jsx)(r.a,{href:"https://github.com/MartinHjelmare",rel:"noopener noreferrer",target:"_blank",children:"@MartinHjelmare"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/104022",rel:"noopener noreferrer",target:"_blank",children:"#104022"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 pyenphase 升级到 1.14.3（",(0,t.jsx)(r.a,{href:"https://github.com/catsmanac",rel:"noopener noreferrer",target:"_blank",children:"@catsmanac"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/104101",rel:"noopener noreferrer",target:"_blank",children:"#104101"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 ESPHome BLE 客户端在未连接时抛出令人困惑的错误（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/104146",rel:"noopener noreferrer",target:"_blank",children:"#104146"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 ESPHome 断开连接回调中的内存泄漏（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/104149",rel:"noopener noreferrer",target:"_blank",children:"#104149"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["添加用于连接蓝牙设备的适配器的调试日志（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103264",rel:"noopener noreferrer",target:"_blank",children:"#103264"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["防止蓝牙重连阻塞关机过程（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/104150",rel:"noopener noreferrer",target:"_blank",children:"#104150"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 boschshcpy 升级到 0.2.75（",(0,t.jsx)(r.a,{href:"https://github.com/tschamm",rel:"noopener noreferrer",target:"_blank",children:"@tschamm"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/104159",rel:"noopener noreferrer",target:"_blank",children:"#104159"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复本地待办列表重命名条目的错误（",(0,t.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/104182",rel:"noopener noreferrer",target:"_blank",children:"#104182"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 aiosomecomfort 升级到 0.0.22（",(0,t.jsx)(r.a,{href:"https://github.com/mkmer",rel:"noopener noreferrer",target:"_blank",children:"@mkmer"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/104202",rel:"noopener noreferrer",target:"_blank",children:"#104202"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["增加 Tomato 的请求超时时间（",(0,t.jsx)(r.a,{href:"https://github.com/ertechdesign",rel:"noopener noreferrer",target:"_blank",children:"@ertechdesign"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/104203",rel:"noopener noreferrer",target:"_blank",children:"#104203"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 imap 无法正确解码文本正文的问题（",(0,t.jsx)(r.a,{href:"https://github.com/jbouwh",rel:"noopener noreferrer",target:"_blank",children:"@jbouwh"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/104217",rel:"noopener noreferrer",target:"_blank",children:"#104217"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 mqtt json 灯允许设置大于 255 的亮度值的问题（",(0,t.jsx)(r.a,{href:"https://github.com/jbouwh",rel:"noopener noreferrer",target:"_blank",children:"@jbouwh"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/104220",rel:"noopener noreferrer",target:"_blank",children:"#104220"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["处理 prometheus 中设置为 None 的属性（",(0,t.jsx)(r.a,{href:"https://github.com/knyar",rel:"noopener noreferrer",target:"_blank",children:"@knyar"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/104247",rel:"noopener noreferrer",target:"_blank",children:"#104247"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["在 renault 集成中捕获 ClientOSError（",(0,t.jsx)(r.a,{href:"https://github.com/epenet",rel:"noopener noreferrer",target:"_blank",children:"@epenet"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/104248",rel:"noopener noreferrer",target:"_blank",children:"#104248"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["在 Alexa 中恢复针对非字符串输入的保护（",(0,t.jsx)(r.a,{href:"https://github.com/jbouwh",rel:"noopener noreferrer",target:"_blank",children:"@jbouwh"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/104263",rel:"noopener noreferrer",target:"_blank",children:"#104263"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 bimmer_connected 升级到 0.14.3（",(0,t.jsx)(r.a,{href:"https://github.com/rikroe",rel:"noopener noreferrer",target:"_blank",children:"@rikroe"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/104282",rel:"noopener noreferrer",target:"_blank",children:"#104282"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 pyrainbird 升级到 4.0.1（",(0,t.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/104293",rel:"noopener noreferrer",target:"_blank",children:"#104293"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 pychromecast 升级到 13.0.8（",(0,t.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/104320",rel:"noopener noreferrer",target:"_blank",children:"#104320"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 ical 升级到 6.0.0（",(0,t.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103482",rel:"noopener noreferrer",target:"_blank",children:"#103482"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 ical 升级到 6.1.0（",(0,t.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/103759",rel:"noopener noreferrer",target:"_blank",children:"#103759"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.h2,{id:"需要帮助加入我们的社区",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#需要帮助加入我们的社区",children:"#"}),"需要帮助？加入我们的社区！"]}),`
`,(0,t.jsx)(r.p,{children:"Home Assistant 拥有一个出色的用户社区，大家都非常乐于互相帮助。所以，加入我们吧！"}),`
`,(0,t.jsxs)(r.p,{children:["我们非常活跃的 ",(0,t.jsx)(r.a,{href:"https://www.home-assistant.io/join-chat",rel:"noopener noreferrer",target:"_blank",children:"Discord 聊天服务器"})," 是一个绝佳的去处，别忘了加入我们精彩的",(0,t.jsx)(r.a,{href:"https://community.home-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"论坛"}),"。"]}),`
`,(0,t.jsxs)(r.p,{children:["发现了错误或问题？请在我们的",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/issues",rel:"noopener noreferrer",target:"_blank",children:"问题追踪器"}),"中报告，以便得到修复！或者，查看",(0,t.jsx)(r.a,{href:"/home-assistant/help.html",children:"我们的帮助页面"}),"，了解更多可以前往的地方。"]}),`
`,(0,t.jsxs)(r.p,{children:["您更喜欢电子邮件？",(0,t.jsx)(r.a,{href:"https://www.home-assistant.io/newsletter",rel:"noopener noreferrer",target:"_blank",children:"注册我们的 Building the Open Home Newsletter"}),"，即可在收件箱中直接获取有关功能、社区动态以及构建开放家庭的其他新闻。"]}),`
`,(0,t.jsxs)(r.h2,{id:"向后不兼容的更改",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#向后不兼容的更改",children:"#"}),"向后不兼容的更改"]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"Demo"}),`
`,(0,t.jsx)(r.p,{children:"在极少数情况下，如果您正在使用演示集成，您需要确保演示集成的 YAML 配置仅通过集成域键启用，而不是通过实体平台配置启用。后者已被移除。"}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,t.jsxs)(r.code,{children:[(0,t.jsx)(r.span,{className:"line",children:(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml"})}),`
`,(0,t.jsx)(r.span,{className:"line"}),`
`,(0,t.jsx)(r.span,{className:"line",children:(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-comment)"},children:"# This is correct"})}),`
`,(0,t.jsxs)(r.span,{className:"line",children:[(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"demo"}),(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,t.jsx)(r.span,{className:"line"}),`
`,(0,t.jsx)(r.span,{className:"line",children:(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-comment)"},children:"# This no longer works and should be removed"})}),`
`,(0,t.jsxs)(r.span,{className:"line",children:[(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"light"}),(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,t.jsxs)(r.span,{className:"line",children:[(0,t.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"platform"}),(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" demo"})]})]})})}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/gjohansson-ST",rel:"noopener noreferrer",target:"_blank",children:"@gjohansson-ST"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/100867",rel:"noopener noreferrer",target:"_blank",children:"#100867"}),"）（",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/demo.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"OpenUV"}),`
`,(0,t.jsx)(r.p,{children:'OpenUV 的"UV Level"传感器已更新其可能的状态值，以便进行翻译。新值为：'}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.code,{children:"extreme"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.code,{children:"high"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.code,{children:"low"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.code,{children:"moderate"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.code,{children:"very_high"})}),`
`]}),`
`,(0,t.jsx)(r.p,{children:"如果您之前在自动化中使用了此传感器的状态值，则需要将其更新为使用新值。"}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/bachya",rel:"noopener noreferrer",target:"_blank",children:"@bachya"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/101978",rel:"noopener noreferrer",target:"_blank",children:"#101978"}),"）（",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/openuv.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"OpenWeatherMap"}),`
`,(0,t.jsxs)(r.p,{children:["OpenWeatherMap 的降雨和降雪传感器现在使用不同的测量单位（",(0,t.jsx)(r.code,{children:"mm/h"})," 而非 ",(0,t.jsx)(r.code,{children:"mm"}),"）和不同的设备类别（",(0,t.jsx)(r.code,{children:"precipitation_itensity"})," 而非 ",(0,t.jsx)(r.code,{children:"precipitation"}),"）。"]}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/MatteoGheza",rel:"noopener noreferrer",target:"_blank",children:"@MatteoGheza"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/101485",rel:"noopener noreferrer",target:"_blank",children:"#101485"}),"）（",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/openweathermap.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"Transmission"}),`
`,(0,t.jsxs)(r.p,{children:["设置自定义轮询间隔的选项已被移除。如果您正在使用自定义间隔并且确实需要它，可以在自动化中使用 ",(0,t.jsx)(r.code,{children:"homeassistant.update_entity"})," 以自定义的节奏进行轮询。有关更多信息，请参阅我们关于",(0,t.jsx)(r.a,{href:"https://www.home-assistant.io/common-tasks/general/#defining-a-custom-polling-interval",rel:"noopener noreferrer",target:"_blank",children:"定义自定义轮询间隔"}),"的文档。"]}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/engrbm87",rel:"noopener noreferrer",target:"_blank",children:"@engrbm87"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/98858",rel:"noopener noreferrer",target:"_blank",children:"#98858"}),"）（",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/transmission.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"Västtrafik"}),`
`,(0,t.jsx)(r.p,{children:"Västtrafik 已升级其处理外部访问的全部基础设施，包括为第三方应用程序处理用户账户。"}),`
`,(0,t.jsxs)(r.p,{children:[`这意味着旧基础设施的用户现在需要迁移到新环境。请在
`,(0,t.jsx)(r.a,{href:"https://developer.vasttrafik.se",rel:"noopener noreferrer",target:"_blank",children:"https://developer.vasttrafik.se"}),`
创建一个新账户，然后`,(0,t.jsx)(r.a,{href:"https://developer.vasttrafik.se/applications",rel:"noopener noreferrer",target:"_blank",children:"创建一个新应用程序"}),`
并订阅 Planera Resa v4 API。`]}),`
`,(0,t.jsx)(r.p,{children:"接下来，在您的 Home Assistant 配置中替换旧的客户端标识符和密钥。"}),`
`,(0,t.jsxs)(r.p,{children:["更多信息，请参阅 Västtrafik 的",(0,t.jsx)(r.a,{href:"https://developer.vasttrafik.se/news/3",rel:"noopener noreferrer",target:"_blank",children:"这篇官方帖子"}),"。"]}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/Miicroo",rel:"noopener noreferrer",target:"_blank",children:"@Miicroo"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/102570",rel:"noopener noreferrer",target:"_blank",children:"#102570"}),"）（",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/vasttrafik.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"WeatherFlow"}),`
`,(0,t.jsx)(r.p,{children:"VOC 设备类别已从空气密度传感器中移除，其测量单位已更改为 kg/m³。"}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/natekspencer",rel:"noopener noreferrer",target:"_blank",children:"@natekspencer"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/101777",rel:"noopener noreferrer",target:"_blank",children:"#101777"}),"）（",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/weatherflow.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"Withings"}),`
`,(0,t.jsx)(r.p,{children:"Withings 睡眠传感器现在将只显示昨晚的数据，而不是自前一天中午以来的数据聚合。"}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/joostlek",rel:"noopener noreferrer",target:"_blank",children:"@joostlek"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/101993",rel:"noopener noreferrer",target:"_blank",children:"#101993"}),"）（",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/withings.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"World Air Quality Index (WAQI)"}),`
`,(0,t.jsx)(r.p,{children:"WAQI 空气质量传感器的状态属性已被移至独立的传感器。先前的状态属性现已弃用，并将在 2024.5 中移除。"}),`
`,(0,t.jsx)(r.p,{children:"如果您正在使用 WAQI 空气质量传感器的状态属性，则需要更新您的自动化以使用新的传感器。"}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/joostlek",rel:"noopener noreferrer",target:"_blank",children:"@joostlek"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/101217",rel:"noopener noreferrer",target:"_blank",children:"#101217"}),"）（",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/waqi.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"ZHA（King of Fans）"}),`
`,(0,t.jsxs)(r.p,{children:["对 King of Fans（Hampton Bay）的改进支持打破了先前的变通方法，例如模板风扇（",(0,t.jsx)(r.a,{href:"https://community.home-assistant.io/t/king-of-fans-mr101z-missing-max-setting/267131/45",rel:"noopener noreferrer",target:"_blank",children:"示例"}),`）
或设置风扇速度百分比或预设的自动化/脚本。`]}),`
`,(0,t.jsx)(r.p,{children:'如果您有一个设置速度的自动化，现在它将处于高一级的速度。如果您之前将速度设置为 100%，它实际上会将速度设置为 75%，但现在将是 100%。如果您有一个将预设设置为"on"以获得 100% 速度的自动化，现在该请求将失败，您必须改为将速度设置为 100%。'}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/tronikos",rel:"noopener noreferrer",target:"_blank",children:"@tronikos"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/101859",rel:"noopener noreferrer",target:"_blank",children:"#101859"}),"）（",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/zha.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"Z-Wave"}),`
`,(0,t.jsxs)(r.p,{children:["在此版本中，您需要更新您的 zwave-js-server 实例。您必须使用 zwave-js-server ",(0,t.jsx)(r.code,{children:"1.33.0"})," 或更高版本（模式 ",(0,t.jsx)(r.code,{children:"33"}),"）。"]}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:["如果您使用 Z-Wave JS 附加组件，您至少需要 ",(0,t.jsx)(r.code,{children:"0.2.1"})," 版本。"]}),`
`,(0,t.jsxs)(r.li,{children:["如果您使用 Z-Wave JS UI 附加组件，您至少需要 ",(0,t.jsx)(r.code,{children:"2.2.3"})," 版本。"]}),`
`,(0,t.jsxs)(r.li,{children:["如果您使用 Z-Wave JS UI Docker 容器，您至少需要 ",(0,t.jsx)(r.code,{children:"9.2.3"})," 版本。"]}),`
`,(0,t.jsxs)(r.li,{children:[`如果您运行自己的 Docker 容器或其他安装方式，
您需要将您的 zwave-js-server 实例更新到至少 `,(0,t.jsx)(r.code,{children:"1.33.0"}),"。"]}),`
`]}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/raman325",rel:"noopener noreferrer",target:"_blank",children:"@raman325"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/102790",rel:"noopener noreferrer",target:"_blank",children:"#102790"}),"）（",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/zwave_js.html",children:"文档"}),"）"]}),`
`,(0,t.jsx)(r.hr,{}),`
`,(0,t.jsxs)(r.p,{children:["基本命令类（Basic Command Class）值之前作为 ",(0,t.jsx)(r.code,{children:"number"})," 实体暴露，并且默认禁用。它们现在作为 ",(0,t.jsx)(r.code,{children:"light"})," 实体暴露，并且默认启用。"]}),`
`,(0,t.jsxs)(r.p,{children:["如果您有使用这些 ",(0,t.jsx)(r.code,{children:"number"})," 实体的脚本或自动化，应将其更新为使用新的 ",(0,t.jsx)(r.code,{children:"light"})," 实体。一旦您确认您的脚本和自动化已更新，之前为此命令类创建的任何 ",(0,t.jsx)(r.code,{children:"number"})," 实体都可以安全删除。"]}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/raman325",rel:"noopener noreferrer",target:"_blank",children:"@raman325"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/101438",rel:"noopener noreferrer",target:"_blank",children:"#101438"}),"）（",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/zwave_js.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.p,{children:["如果您是一名自定义集成开发者，并且想了解可用于您的集成的破坏性更改和新功能：请务必关注我们的",(0,t.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/",rel:"noopener noreferrer",target:"_blank",children:"开发者博客"}),"。以下是此版本中最值得注意的内容："]}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2023/10/12/country_selector/",rel:"noopener noreferrer",target:"_blank",children:"国家/地区选择器"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2023/10/03/conversion-functions-cleanup/",rel:"noopener noreferrer",target:"_blank",children:"移除已弃用的单位转换工具"})}),`
`]}),`
`,(0,t.jsxs)(r.h2,{id:"告别以下内容",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#告别以下内容",children:"#"}),"告别以下内容"]}),`
`,(0,t.jsx)(r.p,{children:"以下集成自本版本起也不再可用："}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:"Eight Sleep"}),` 已被移除。其 API 已变更且不再可访问，导致该集成无法使用。
(`,(0,t.jsx)(r.a,{href:"https://github.com/raman325",rel:"noopener noreferrer",target:"_blank",children:"@raman325"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/102669",rel:"noopener noreferrer",target:"_blank",children:"#102669"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:"IMAP email content"})," 已被移除。此功能现已在 ",(0,t.jsx)(r.a,{href:"/integrations/imap",children:"IMAP"}),` 集成中提供。过去几个月里，我们已协助用户迁移到新集成。
(`,(0,t.jsx)(r.a,{href:"https://github.com/jbouwh",rel:"noopener noreferrer",target:"_blank",children:"@jbouwh"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/101233",rel:"noopener noreferrer",target:"_blank",children:"#101233"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:"Shiftr"}),` 已被移除。Shiftr.io 已关闭其平台，不再可用。
(`,(0,t.jsx)(r.a,{href:"https://github.com/stefanroelofs",rel:"noopener noreferrer",target:"_blank",children:"@stefanroelofs"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/102224",rel:"noopener noreferrer",target:"_blank",children:"#102224"}),")"]}),`
`]}),`
`,(0,t.jsxs)(r.h2,{id:"所有变更",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#所有变更",children:"#"}),"所有变更"]}),`
`,(0,t.jsxs)(r.p,{children:["当然，本版本还包含更多内容。您可以在此处找到所有变更的列表：",(0,t.jsx)(r.a,{href:"/home-assistant/changelogs/core-2023.11.html",children:"Home Assistant Core 2023.11 完整更新日志"})]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...s.R(),...e.components};return r?(0,t.jsx)(r,{...e,children:(0,t.jsx)(o,{...e})}):o(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2023-11-01-release-202311.md"]={toc:[{id:"有很多待办事项",text:"有很多待办事项！",depth:2},{id:"购物清单现在也是待办事项了",text:"购物清单现在也是待办事项了！",depth:2},{id:"提供待办事项的集成",text:"提供待办事项的集成",depth:2},{id:"matter-12-来了",text:"Matter 1.2 来了！",depth:2},{id:"自定义磁贴卡片中显示的信息",text:"自定义磁贴卡片中显示的信息",depth:2},{id:"在能源仪表盘中选择任意日期范围",text:"在能源仪表盘中选择任意日期范围",depth:2},{id:"条件卡片的新条件",text:"条件卡片的新条件",depth:2},{id:"用户条件",text:"用户条件",depth:3},{id:"数值状态条件",text:"数值状态条件",depth:3},{id:"屏幕条件",text:"屏幕条件",depth:3},{id:"重启进入安全模式",text:"重启进入安全模式",depth:2},{id:"直接从-home-assistant-设置-improv-设备",text:"直接从 Home Assistant 设置 Improv 设备！",depth:2},{id:"在-ui-中为脚本配置脚本字段",text:"在 UI 中为脚本配置脚本字段",depth:2},{id:"其他值得关注的变更",text:"其他值得关注的变更",depth:2},{id:"新增集成",text:"新增集成",depth:2},{id:"现在可以通过-ui-设置的集成",text:"现在可以通过 UI 设置的集成",depth:2},{id:"2023111-版本---11-月-4-日",text:"2023.11.1 版本 - 11 月 4 日",depth:2},{id:"2023112-版本---11-月-10-日",text:"2023.11.2 版本 - 11 月 10 日",depth:2},{id:"2023113-版本---11-月-22-日",text:"2023.11.3 版本 - 11 月 22 日",depth:2},{id:"需要帮助加入我们的社区",text:"需要帮助？加入我们的社区！",depth:2},{id:"向后不兼容的更改",text:"向后不兼容的更改",depth:2},{id:"告别以下内容",text:"告别以下内容",depth:2},{id:"所有变更",text:"所有变更",depth:2}],title:"2023.11 待办事项：添加发布标题",headingTitle:"",frontmatter:{title:"2023.11 待办事项：添加发布标题",description:"推出全新的待办事项实体类型，并可在本地搭配 Todoist 或 Google Tasks 使用。Matter 1.2 来了！条件卡片新增条件，让你量身定制仪表盘；能源仪表盘支持选择自定义日期范围；支持以安全模式重启，帮助排查问题；还可直接从 Home Assistant 设置 Improv Wi-Fi 设备；以及更多精彩内容！ 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"推出全新的待办事项实体类型，并可在本地搭配 Todoist 或 Google Tasks 使用。Matter 1.2 来了！条件卡片新增条件，让你量身定制仪表盘；能源仪表盘支持选择自定义日期范围；支持以安全模式重启，帮助排查问题；还可直接从 Home Assistant 设置 Improv Wi-Fi 设备；以及更多精彩内容！ 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},n.d(r,{},{default:l})}}]);