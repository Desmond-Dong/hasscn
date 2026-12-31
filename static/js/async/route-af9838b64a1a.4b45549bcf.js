"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["xe9"],{YMV(e,r,n){n.N(r);var s=n.r("X1"),t=n.r("l");function i(e){let r={a:"a",code:"code",details:"details",div:"div",em:"em",h1:"h1",h2:"h2",h3:"h3",hr:"hr",iframe:"iframe",img:"img",li:"li",p:"p",path:"path",pre:"pre",span:"span",strong:"strong",summary:"summary",svg:"svg",ul:"ul",...t.R(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(r.h1,{id:"20224-groups-groups-groups",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#20224-groups-groups-groups",children:"#"}),"2022.4: Groups! Groups! Groups!"]}),`
`,(0,s.jsx)(r.p,{children:(0,s.jsx)(r.a,{href:"/home-assistant/integrations/#version/2022.4",children:(0,s.jsx)(r.img,{src:"/home-assistant/images/blog/2022-04/social.png",style:{border:"0",boxShadow:"none"}})})}),`
`,(0,s.jsxs)(r.p,{children:["👋 我不知道该从哪里开始介绍这个版本；现在是四月，我可以向你保证：这个版本可不是开玩笑。说真的，它",(0,s.jsx)(r.strong,{children:"满载"}),"着各种功能和令人惊叹的新东西 🤯。"]}),`
`,(0,s.jsx)(r.p,{children:"本版本的重点是为用户界面添加功能，将以前只有使用 YAML 配置的用户才能体验到的用户体验和功能引入进来，让所有用户都能使用！这是在简化所有用户体验方面迈出的一大步。"}),`
`,(0,s.jsxs)(r.p,{children:["这些发布说明已经装不下更多内容了，但还有更多要说的！Zack 和 Paulus 承诺会在",(0,s.jsx)(r.a,{href:"https://www.home-assistant.io/newsletter",rel:"noopener noreferrer",target:"_blank",children:"时事通讯"}),"中添加几个精彩的（独家）公告！顺便说一句，时事通讯已更名为：",(0,s.jsx)(r.em,{children:(0,s.jsx)(r.a,{href:"https://www.home-assistant.io/newsletter",rel:"noopener noreferrer",target:"_blank",children:"Building the Open Home"})}),"。一定要去看看！"]}),`
`,(0,s.jsx)(r.p,{children:"我想邀请你阅读下面这份（很长的）发布说明。我相信里面一定有很多你会喜欢和热爱的内容 ❤️。"}),`
`,(0,s.jsx)(r.p,{children:"告诉我你认为这个版本的杀手级功能是什么？"}),`
`,(0,s.jsx)(r.p,{children:"祝你使用愉快！"}),`
`,(0,s.jsx)(r.p,{children:"../Frenck"}),`
`,`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#goodbye-lovelace-hello-dashboards",children:"再见 Lovelace，你好仪表盘"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#hide-entities",children:"隐藏实体"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#now-available-in-the-ui-groups",children:"现已在 UI 中可用：分组！"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#switch-as-x",children:"Switch as X"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#more-helpers-now-available-via-the-ui",children:"更多辅助元素现可通过 UI 使用"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#introducing-update-entities",children:"介绍更新实体"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#backups-for-home-assistant-core--container-installs",children:"Home Assistant Core 和 Container 安装方式的备份"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#testing-your-automation-conditions",children:"测试你的自动化条件"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#zones-now-have-a-state",children:"地理位置区域现在有状态了！"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#adjusting-unit-of-measurement-for-sensors",children:"调整传感器的测量单位"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#adjusting-long-term-statistics",children:"调整长期统计数据"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#optimizing-performance",children:"优化性能"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#new-and-updated-selectors",children:"全新和更新的选择器！"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#variables-on-trigger",children:"触发器上的变量"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#other-noteworthy-changes",children:"其他值得关注的变更"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#new-integrations",children:"新集成"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#integrations-now-available-to-set-up-from-the-ui",children:"现可通过 UI 设置的集成"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#release-202241---april-7",children:"Release 2022.4.1 - 4月7日"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#release-202242---april-11",children:"Release 2022.4.2 - 4月11日"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#release-202243---april-12",children:"Release 2022.4.3 - 4月12日"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#release-202244---april-14",children:"Release 2022.4.4 - 4月14日"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#release-202245---april-16",children:"Release 2022.4.5 - 4月16日"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#release-202246---april-20",children:"Release 2022.4.6 - 4月20日"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#release-202247---april-24",children:"Release 2022.4.7 - 4月24日"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#need-help-join-the-community",children:"需要帮助？加入社区！"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#backward-incompatible-changes",children:"不向后兼容的变更"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#farewell-to-the-following",children:"告别以下内容"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#all-changes",children:"所有变更"})}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"再见-lovelace你好仪表盘",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#再见-lovelace你好仪表盘",children:"#"}),"再见 Lovelace，你好仪表盘"]}),`
`,(0,s.jsx)(r.p,{children:'在本版本中，我们要和"Lovelace"说再见了；我们将其更名为"仪表盘"。'}),`
`,(0,s.jsx)(r.p,{children:'在很长一段时间里，我们一直在逐步引入"仪表盘"这个术语，让每个人都能慢慢习惯。从本版本开始，"Lovelace"这个术语已被"仪表盘"完全取代。'}),`
`,(0,s.jsx)(r.p,{children:'此次更名是为了改善用户体验并简化 Home Assistant。"Lovelace"这个术语对新用户来说意义不大，他们需要专门学习才能了解。而"仪表盘"则不言自明。'}),`
`,(0,s.jsx)(r.p,{children:"那么，你的 Home Assistant 仪表盘是什么样子的呢？"}),`
`,(0,s.jsxs)(r.h2,{id:"隐藏实体",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#隐藏实体",children:"#"}),"隐藏实体"]}),`
`,(0,s.jsx)(r.p,{children:"除了启用/禁用实体之外，现在还可以隐藏它们。"}),`
`,(0,s.jsxs)(r.p,{className:"img",children:[`
`,(0,s.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2022-04/entity-hidden.png",alt:"Screenshot showing the new option to hide an entity"}),`
你现在可以在实体设置中将实体标记为隐藏。
`]}),`
`,(0,s.jsx)(r.p,{children:"隐藏实体会让它们从 UI 的大多数地方消失，但它们仍然存在，并且仍在被记录。"}),`
`,(0,s.jsx)(r.p,{children:"不过，它们不再显示在自动生成的仪表盘上；它们会自动从 HomeKit、Alexa 和 Google Assistant 中隐藏，并且当服务调用针对其所在区域时也不会被调用。"}),`
`,(0,s.jsx)(r.p,{children:"隐藏实体可以用来清理自动生成的仪表盘，或者隐藏那些你已放入分组的灯实体。说到分组……"}),`
`,(0,s.jsxs)(r.h2,{id:"现已在-ui-中可用分组",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#现已在-ui-中可用分组",children:"#"}),"现已在 UI 中可用：分组！"]}),`
`,(0,s.jsx)(r.p,{children:"分组可以让你将多个实体组合成一个实体。作为分组成员的实体可以作为一个整体进行控制和监控。当你想在 Home Assistant 中将一个灯具中的多个灯泡作为一个灯来控制时，这非常有用。"}),`
`,(0,s.jsx)(r.p,{children:"使用分组是非常常见的用例，但直到现在，分组仍属于高级用例，只有 YAML 配置才能使用。从今天起，分组在 UI 中可用了！🎉"}),`
`,(0,s.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2022-04/groups.png",alt:"Screenshot showing adding groups from the UI"}),`
`,(0,s.jsx)(r.p,{children:"选择你想要分组的实体类型，然后选择要添加的分组成员：完成！你可以对多种类型的实体进行分组：二进制传感器、卷帘、风扇、灯和媒体播放器；本版本还添加了对锁和开关分组的支持。"}),`
`,(0,s.jsx)(r.p,{children:"还记得上面描述的隐藏实体功能吗？它对于隐藏灯具中的各个灯实体非常有用。因此，当你在 UI 中创建新分组时，可以选择自动隐藏所有分组成员！"}),`
`,(0,s.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2022-04/group-hide-members.png",alt:"Screenshot showing how to hide group members"}),`
`,(0,s.jsxs)(r.p,{children:["你的分组可以在 ",(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/helpers/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/helpers.svg",alt:"Open Configuration > Automations & Scripts > Helpers in your Home Assistant instance."})})," 下找到，或者，如果你已经更新到此版本，点击下面的 my 按钮立即添加一个新分组："]}),`
`,(0,s.jsx)(r.p,{children:(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=group",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,s.jsxs)(r.h2,{id:"switch-as-x",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#switch-as-x",children:"#"}),"Switch as X"]}),`
`,(0,s.jsx)(r.p,{children:"在 Home Assistant 的世界里，墙壁插座是一个开关。虽然对于墙壁插座来说这通常是正确的，但这些插座（或继电器）通常用于灯具、风扇、车库门，或者你的圣诞树彩灯。🎄"}),`
`,(0,s.jsx)(r.p,{children:'本版本引入了"Switch as X"辅助元素，它让你可以将任何 Home Assistant 开关转换为灯、卷帘、风扇、锁或警报器，以更好地匹配你的实际用途。'}),`
`,(0,s.jsxs)(r.p,{children:["Switch as X 可以在 ",(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/helpers/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/helpers.svg",alt:"Open Configuration > Automations & Scripts > Helpers in your Home Assistant instance."})})," 下找到，但等等！我们让它更简单了：在编辑开关实体时，你也可以直接更改开关本身："]}),`
`,(0,s.jsxs)(r.div,{className:"videoWrapper",children:[`
`,(0,s.jsx)(r.iframe,{width:"560",height:"315",src:"https://www.youtube-nocookie.com/embed/FLH4SXMAQS4",frameBorder:"0",allowFullScreen:!0}),`
`]}),`
`,(0,s.jsx)(r.p,{children:"上面的视频展示了如何创建一个使用原始开关的新灯实体。原始开关现在会自动从 Home Assistant UI 的大部分地方隐藏，但仍可在该设备页面上使用。"}),`
`,(0,s.jsx)(r.p,{children:"如果你已经更新到此版本，点击下面的 my 按钮立即转换你的一个开关："}),`
`,(0,s.jsx)(r.p,{children:(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=switch_as_x",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,s.jsxs)(r.h2,{id:"更多辅助元素现可通过-ui-使用",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多辅助元素现可通过-ui-使用",children:"#"}),"更多辅助元素现可通过 UI 使用"]}),`
`,(0,s.jsx)(r.p,{children:"上面的分组和 Switch as X，都可以在我们所说的：辅助元素中找到。"}),`
`,(0,s.jsx)(r.p,{children:"辅助元素是一种集成，它为用户提供一种方式来提供输入或使用 Home Assistant 中的现有数据，以提供新的实体。"}),`
`,(0,s.jsx)(r.p,{children:"后一类辅助元素在本版本中得到了极大的扩展！不仅仅是分组和 Switch as X，我们现在在 UI 中还有更多辅助元素集成可用！"}),`
`,(0,s.jsx)(r.p,{children:"本版本为 UI 带来了以下辅助元素："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"/integrations/derivative",children:"Derivative"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"/integrations/group",children:"Groups"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"/integrations/integration",children:"Integration - Riemann sum integral"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"/integrations/min_max",children:"Min/Max"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"/integrations/switch_as_x",children:"Switch as X"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"/integrations/threshold",children:"Threshold"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"/integrations/tod",children:"Times of day"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"/integrations/utility_meter",children:"Utility Meter"})}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"介绍更新实体",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#介绍更新实体",children:"#"}),"介绍更新实体"]}),`
`,(0,s.jsxs)(r.p,{children:["向一种全新的实体类型问好：",(0,s.jsx)(r.code,{children:"update"}),"。"]}),`
`,(0,s.jsx)(r.p,{children:"更新实体可以告诉你设备和服务的更新是否可用，并且在某些情况下，允许你直接从 Home Assistant 安装更新！"}),`
`,(0,s.jsx)(r.p,{children:"最棒的是：它们会显示在你的配置仪表盘中，就像 Home Assistant、Home Assistant OS 或附加组件的更新一样。事实上，那些现在也是更新实体了！"}),`
`,(0,s.jsx)(r.p,{children:"既然更新现在是实体，其他集成也可以提供它们了！例如，你的 LED 灯条的 WLED 固件更新将会显示出来，并且只需点击一下即可安装。"}),`
`,(0,s.jsxs)(r.p,{className:"img",children:[`
`,(0,s.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2022-04/update-install.gif",alt:"Screen recording showing a WLED firmware update can be installed with a click"}),`
WLED 固件更新现在可以像其他任何更新一样安装。
`]}),`
`,(0,s.jsxs)(r.p,{children:["这些 ",(0,s.jsx)(r.code,{children:"update"})," 实体可以由集成提供，并提供有关更新的更多信息，例如：版本信息、发布说明的链接，以及跳过所提供的特定版本的可能性。"]}),`
`,(0,s.jsx)(r.p,{children:"侧边栏中配置齿轮图标上的蓝色数字指示器会告诉你有多少更新待处理。"}),`
`,(0,s.jsx)(r.p,{children:"Home Assistant Supervisor（提供 Core、OS 和附加组件更新）、WLED、Pi-hole 和 Synology DSM 集成在本版本中实现了这些全新的更新实体。"}),`
`,(0,s.jsx)(r.p,{children:"而且因为它们都是实体，这意味着你可以用它们进行自动化。例如，当有新的附加组件更新可供安装时，你可以发送通知。"}),`
`,(0,s.jsxs)(r.h2,{id:"home-assistant-core-和-container-安装方式的备份",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-core-和-container-安装方式的备份",children:"#"}),"Home Assistant Core 和 Container 安装方式的备份"]}),`
`,(0,s.jsx)(r.p,{children:"如果你运行的是 Home Assistant OS 或 Supervised，你已经可以使用 Home Assistant 非常实用的备份功能。然而，如果你在 Python 中运行 Home Assistant Core，或在 Docker 中使用 Home Assistant Container，此功能则不可用。"}),`
`,(0,s.jsx)(r.p,{children:"这一切在本版本中都将改变：为 Home Assistant Core 和 Container 安装类型推出备份集成！"}),`
`,(0,s.jsxs)(r.p,{className:"img",children:[`
`,(0,s.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2022-04/backups.png",alt:"Screenshot showing backup creation in progress on a Home Assistant Core installation type."}),`
Home Assistant Core 和 Container 安装现在也可以备份其实例了。
`]}),`
`,(0,s.jsx)(r.p,{children:"如果你想要或需要恢复之前的备份，可以下载并解压这些备份。此外，这些备份与 Home Assistant OS 安装兼容。所以，如果你计划在未来迁移安装类型，现在变得非常简单！"}),`
`,(0,s.jsx)(r.p,{children:"你可以在配置菜单中找到备份仪表盘，或者，如果你已经升级，点击下面的 my 按钮立即创建一个新备份："}),`
`,(0,s.jsx)(r.p,{children:(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/backup/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/backup.svg",alt:"Open Backups in your Home Assistant instance."})})}),`
`,(0,s.jsxs)(r.h2,{id:"测试你的自动化条件",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#测试你的自动化条件",children:"#"}),"测试你的自动化条件"]}),`
`,(0,s.jsxs)(r.p,{children:["在上一个版本中，我们",(0,s.jsx)(r.a,{href:"/blog/2022/03/02/release-20223/#triggered",children:"添加了一个功能"}),"，用于查看你创建的自动化是否正确触发。在发布派对直播期间，我们收到了提问：",(0,s.jsx)(r.em,{children:'"条件也可以这样做吗？"'}),"；当然可以！"]}),`
`,(0,s.jsxs)(r.p,{className:"img",children:[`
`,(0,s.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2022-04/test-condition.gif",alt:"Screen recording showing the new test button that allows you to test the condition"}),`
每个条件现在都有一个小测试按钮，用于测试该条件当前是否通过。
`]}),`
`,(0,s.jsx)(r.p,{children:'此外，"已触发"栏也增加了一个新功能！你可以点击它来查看所有触发器变量数据的原始视图。如果你想使用这些信息创建高级条件或模板，这些数据会很有帮助。'}),`
`,(0,s.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2022-04/triggered-variables.png",alt:"Screenshot showing variable trigger data when the triggered notification is clicked"}),`
`,(0,s.jsxs)(r.h2,{id:"地理位置区域现在有状态了",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#地理位置区域现在有状态了",children:"#"}),"地理位置区域现在有状态了！"]}),`
`,(0,s.jsxs)(r.p,{children:["如果你曾经查看过 ",(0,s.jsx)(r.code,{children:"zone"})," 实体的状态，你会注意到它总是显示：",(0,s.jsx)(r.em,{children:'"Zoning"'}),"。这实在没什么用 🙃"]}),`
`,(0,s.jsxs)(r.p,{children:["因此，为了改进这一点，我们改变了这个行为。",(0,s.jsx)(r.code,{children:"zone"})," 实体的状态现在将显示当前在该地理位置区域中的[人数]；这更有用！此外，这也意味着地理位置区域现在也有历史记录了！"]}),`
`,(0,s.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2022-04/zone-state.png",alt:"Screenshot showing the new numeric state of our zones"}),`
`,(0,s.jsx)(r.p,{children:"这将大大简化自动化和脚本，例如，触发条件为：没人在家、所有人都在家、有人离开了家（或任何其他地理位置区域）。或者将其用作条件，在没人在家时阻止自动化运行。"}),`
`,(0,s.jsxs)(r.p,{className:"img",children:[`
`,(0,s.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2022-04/zone-condition.png",alt:"Screenshot showing how to use zone with in a numeric condition"}),`
该条件确保此自动化只会在有人在家时触发。
`]}),`
`,(0,s.jsxs)(r.h2,{id:"调整传感器的测量单位",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#调整传感器的测量单位",children:"#"}),"调整传感器的测量单位"]}),`
`,(0,s.jsx)(r.p,{children:"有一个传感器以摄氏度测量温度，但你更希望它以华氏度显示？没问题！你现在可以直接从 UI 更改温度和压力传感器的测量单位。"}),`
`,(0,s.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2022-04/adjust-unit-of-measurement.png",alt:"Screenshot showing adjusting the unit for measurement for a temperature entity"}),`
`,(0,s.jsxs)(r.h2,{id:"调整长期统计数据",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#调整长期统计数据",children:"#"}),"调整长期统计数据"]}),`
`,(0,s.jsx)(r.p,{children:"长期统计数据很棒！直到……出了点问题 😅"}),`
`,(0,s.jsx)(r.p,{children:"不幸的是，意外总会发生。例如，它记录了一个巨大的峰值，或者你的太阳能或电表提供了一次异常读数。这些事件会影响你的长期统计数据，可能导致历史记录永远不正确。"}),`
`,(0,s.jsx)(r.p,{children:"我们现在提供了一个小型开发者工具，允许你纠正/调整长期历史数据来解决这些问题。"}),`
`,(0,s.jsxs)(r.p,{children:["新工具可以在 ",(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/developer_statistics/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/developer_statistics.svg",alt:"Open Developer tools > Statistics in your Home Assistant instance."})}),` 找到，点击
`,(0,s.jsx)(r.svg,{width:"24",height:"24",viewBox:"0 0 24 24",children:(0,s.jsx)(r.path,{d:"M22,13V22H2V19L22,13M21.68,7.06L16.86,4.46L17.7,7.24L7.58,10.24C6.63,8.95 4.82,8.67 3.53,9.62C2.24,10.57 1.96,12.38 2.91,13.67C3.85,14.97 5.67,15.24 6.96,14.29C7.67,13.78 8.1,12.97 8.14,12.09L18.26,9.09L19.1,11.87L21.68,7.06Z"})}),`
图标（位于你想要调整的统计信息旁边），按日期和时间搜索不正确的数据点并调整其值。`]}),`
`,(0,s.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2022-04/adjust-statistics.png",alt:"Screenshot showing adjusting the long-term statistic history value."}),`
`,(0,s.jsx)(r.p,{children:(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/developer_statistics/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/developer_statistics.svg",alt:"Open Settings > Developer tools > Statistics in your Home Assistant instance."})})}),`
`,(0,s.jsxs)(r.h2,{id:"优化性能",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#优化性能",children:"#"}),"优化性能"]}),`
`,(0,s.jsx)(r.p,{children:"本版本为 Home Assistant 的后端和前端 UI 都带来了显著的性能优化。"}),`
`,(0,s.jsxs)(r.h3,{id:"前端-ui-性能",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前端-ui-性能",children:"#"}),"前端 UI 性能 "]}),`
`,(0,s.jsx)(r.p,{children:"Home Assistant 前端与其 Core 后端之间的通信层得到了极大改进。它现在传输的数据量大大减少，并经过了深度优化，以便在首次加载 UI 时发送最少的数据量。"}),`
`,(0,s.jsx)(r.p,{children:"由于通过线路传输的数据更少，UI 将加载得更快，Web 浏览器或应用需要处理的数据也更少。"}),`
`,(0,s.jsx)(r.p,{children:"此外，传输更少的数据意味着 Home Assistant 在较慢的数据连接上运行得更好，并且如果这对你很重要，还会减少移动数据流量消耗。"}),`
`,(0,s.jsxs)(r.h3,{id:"数据库性能",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据库性能",children:"#"}),"数据库性能 "]}),`
`,(0,s.jsx)(r.p,{children:"本版本具有旨在延长 SD 卡寿命的写入减少、旨在更快地将数据传送到前端的性能改进，以及大多数安装中 10-35% 的数据库大小缩减。"}),`
`,(0,s.jsx)(r.p,{children:"当相同的状态属性集已存在于数据库中时，新记录的状态更改现在只存储对状态属性的引用，而不是保存整个状态属性集。"}),`
`,(0,s.jsx)(r.p,{children:"由于 2022.4 之前存储在数据库中的数据不会被更新，数据库大小的缩减将随着新数据的记录和旧数据的清除而逐渐发生。"}),`
`,(0,s.jsx)(r.p,{children:"除此之外，大多数实体历史图表不再需要从后端获取属性，因此，在 2022.4 上运行 24 小时后，它们的加载速度会快得多。这一变化对于能源传感器尤为明显。"}),`
`,(0,s.jsx)(r.p,{children:"有关底层数据库的完整变更集，请查看[数据科学门户]。"}),`
`,(0,s.jsxs)(r.h2,{id:"全新和更新的选择器",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#全新和更新的选择器",children:"#"}),"全新和更新的选择器！"]}),`
`,(0,s.jsx)(r.p,{children:"选择器是贯穿 Home Assistant 使用的 UI 输入组件。它为我们新的 UI 辅助元素、自动化编辑器提供支持，并为蓝图和脚本提供 UI。"}),`
`,(0,s.jsxs)(r.p,{children:["我们添加了一大批",(0,s.jsx)(r.a,{href:"/docs/blueprint/selectors/",children:"新选择器"}),"，可用于你的蓝图，并扩展了许多",(0,s.jsx)(r.a,{href:"/docs/blueprint/selectors/",children:"现有选择器"}),"的选项。"]}),`
`,(0,s.jsx)(r.p,{children:"例如，我们现在有一个位置选择器，可以让你从地图上选取坐标。还有 RGB 颜色和色温选择器、图标、主题、时间、日期、日期时间选择器；实体、设备和区域选择器现在可以配置为接受多个实体、设备或区域！"}),`
`,(0,s.jsxs)(r.p,{className:"img",children:[`
`,(0,s.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blueprints/selector-color-rgb.png",alt:"Screenshot of the new color selector"}),`
新增的选择器之一：RGB 颜色；它也可以在蓝图中使用！
`]}),`
`,(0,s.jsx)(r.p,{children:"我们期待在[蓝图交流区]上看到使用这些新选择器的全新和改进的蓝图！"}),`
`,(0,s.jsxs)(r.p,{children:["有关所有可用选择器及其选项的最新信息，",(0,s.jsx)(r.a,{href:"/docs/blueprint/selectors/",children:"请查看更新后的选择器文档"}),"。"]}),`
`,(0,s.jsxs)(r.h2,{id:"触发器上的变量",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器上的变量",children:"#"}),"触发器上的变量"]}),`
`,(0,s.jsx)(r.p,{children:"对于更高级的用例，本版本提供了：触发器上的变量。它正如其名：可以在触发器上设置变量，当该特定触发器触发时，这些变量就会变得可用。"}),`
`,(0,s.jsx)(r.p,{children:"这些变量有助于根据触发的触发器传递特定信息。下面的自动化示例展示了如何根据触发的运动传感器将消息传递给通知服务。"}),`
`,(0,s.jsx)(s.Fragment,{children:(0,s.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,s.jsxs)(r.code,{children:[(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"  trigger"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"platform"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" binary_sensor.motion_garage"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"      to"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"      variables"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"        trigger_message"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Motion detected in the garage! 🚘"'})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"platform"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" binary_sensor.motion_garden"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"      to"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"      variables"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"        trigger_message"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Motion detected in the garden! 🌷"'})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"  action"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"service"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.iphone"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"      data"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"        message"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{{ trigger_message }}"'})]})]})})}),`
`,(0,s.jsx)(r.p,{children:"哦！对了：这些变量也可以使用模板！"}),`
`,(0,s.jsxs)(r.h2,{id:"其他值得关注的变更",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他值得关注的变更",children:"#"}),"其他值得关注的变更"]}),`
`,(0,s.jsx)(r.p,{children:"这个版本还有更多精彩内容；以下是本次发布中其他一些值得关注的变更："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," 深入研究了媒体播放器的世界，确保更多媒体播放器现在可以与媒体浏览器和播放媒体动作配合使用！如果您使用：",(0,s.jsx)(r.a,{href:"/integrations/bluesound",children:"Bluesound"}),"、",(0,s.jsx)(r.a,{href:"/integrations/heos",children:"Denon HEOS"}),"、",(0,s.jsx)(r.a,{href:"/integrations/forked-daapd",children:"forked-daapd"}),"、",(0,s.jsx)(r.a,{href:"/integrations/linn",children:"Linn / OpenHome"}),"、",(0,s.jsx)(r.a,{href:"/integrations/squeezebox",children:"Logitech Squeezebox"}),"、",(0,s.jsx)(r.a,{href:"/integrations/mpd",children:"Music Player Daemon (MPD)"}),"、",(0,s.jsx)(r.a,{href:"/integrations/panasonic_viera",children:"Panasonic Viera"}),"、",(0,s.jsx)(r.a,{href:"/integrations/unifiprotect",children:"UniFi Protect"})," 或 ",(0,s.jsx)(r.a,{href:"/integrations/yamaha_musiccast",children:"Yamaha MusicCast"}),"，现在就可以使用媒体浏览器了！"]}),`
`,(0,s.jsxs)(r.li,{children:["想要更新二进制传感器的外观？现在可以做到了！在 UI 中编辑实体时，您可以选择它的显示方式。不再需要在 YAML 中自定义 ",(0,s.jsx)(r.code,{children:"device_class"}),"。感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/zsarnett",rel:"noopener noreferrer",target:"_blank",children:"@zsarnett"}),"！"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://pictogrammers.com/library/mdi/",rel:"noopener noreferrer",target:"_blank",children:"Material Design Icons"})," 已更新！看看现在可以使用的[这些漂亮的新图标]！感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/goyney",rel:"noopener noreferrer",target:"_blank",children:"@goyney"}),"！"]}),`
`,(0,s.jsxs)(r.li,{children:["我们的分析集成现在在分析数据中包含 Home Assistant 中 SSL 证书使用情况的数据（是或否）。当然，",(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/general/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/general.svg",alt:"Open only if you have enabled Analytics in your Home Assistant instance."})}),"。感谢启用它 💙！"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/timer",children:"Timers"})," 现在可以在重启后恢复/保留其状态。",(0,s.jsx)(r.a,{href:"https://github.com/raman325",rel:"noopener noreferrer",target:"_blank",children:"@raman325"})," 的出色工作！每个计时器现在都有一个启用恢复的配置选项。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@epenet"})," 本月为 ",(0,s.jsx)(r.a,{href:"/integrations/samsungtv",children:"Samsung TV"})," 集成做出了大量改进！同时感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," 的帮助。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/androidtv/",children:"Android TV"})," 集成的 Android 11 支持来了！感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/JeffLIrion",rel:"noopener noreferrer",target:"_blank",children:"@JeffLIrion"}),"！"]}),`
`,(0,s.jsxs)(r.li,{children:["期待已久的功能终于来了：原生 ",(0,s.jsx)(r.a,{href:"/integrations/hue",children:"Hue"})," 分组支持亮度和其它属性！感谢 Signify 实现了我们的请求。这意味着 Home Assistant 现在可以将分组作为一个整体进行控制，而不是逐个控制灯光。现在又快又流畅！感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/marcelveldt",rel:"noopener noreferrer",target:"_blank",children:"@marcelveldt"})," 为 Home Assistant 添加了对此的支持！"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://github.com/thecode",rel:"noopener noreferrer",target:"_blank",children:"@thecode"})," 添加了对第二代 ",(0,s.jsx)(r.a,{href:"/integrations/shelly",children:"Shelly"})," 窗帘设备；的支持，谢谢！"]}),`
`,(0,s.jsxs)(r.li,{children:["如果您的太阳能逆变器的容量低于面板的总容量，那么 ",(0,s.jsx)(r.a,{href:"https://github.com/klaasnicolaas",rel:"noopener noreferrer",target:"_blank",children:"@klaasnicolaas"})," 有好消息告诉您。",(0,s.jsx)(r.a,{href:"/integrations/forecast_solar",children:"Forecast.Solar"})," 集成现在支持这种情况，可以调整预测以考虑您的逆变器容量上限。"]}),`
`,(0,s.jsxs)(r.li,{children:["媒体播放器现在在 UI 中有了重复模式的控制！感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/NachtaktiverHalbaffe",rel:"noopener noreferrer",target:"_blank",children:"@NachtaktiverHalbaffe"}),"！"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/rfxtrx",children:"RFXCOM RFXtrx"})," 现在支持警笛和风铃！感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/elupus",rel:"noopener noreferrer",target:"_blank",children:"@elupus"}),"！"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/github",children:"GitHub"})," 集成现在使用事件订阅，而不是轮询 GitHub。出色的工作，",(0,s.jsx)(r.a,{href:"https://github.com/ludeeus",rel:"noopener noreferrer",target:"_blank",children:"@ludeeus"}),"！"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/tplink",children:"TP-Link Kasa Smart"})," 集成现在支持其灯带的效果。感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"}),"！"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"新集成",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#新集成",children:"#"}),"新集成"]}),`
`,(0,s.jsx)(r.p,{children:"欢迎本次发布中的以下新集成："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/airzone",children:"Airzone"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/Noltari",rel:"noopener noreferrer",target:"_blank",children:"@Noltari"})," 添加"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/backup",children:"Backup"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/ludeeus",rel:"noopener noreferrer",target:"_blank",children:"@ludeeus"})," 添加"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/kaleidescape",children:"Kaleidescape"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/SteveEasley",rel:"noopener noreferrer",target:"_blank",children:"@SteveEasley"})," 添加"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/peco",children:"PECO Outage Count"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/IceBotYT",rel:"noopener noreferrer",target:"_blank",children:"@IceBotYT"})," 添加"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/switch_as_x",children:"Switch as X"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," 添加"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/vulcan",children:"Uonet+ Vulcan"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/Antoni-Czaplicki",rel:"noopener noreferrer",target:"_blank",children:"@Antoni-Czaplicki"})," 添加"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/update",children:"Update"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/ludeeus",rel:"noopener noreferrer",target:"_blank",children:"@ludeeus"})," 和 ",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," 添加"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"现在可以通过-ui-设置的集成",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#现在可以通过-ui-设置的集成",children:"#"}),"现在可以通过 UI 设置的集成"]}),`
`,(0,s.jsx)(r.p,{children:"以下集成现在可以通过 Home Assistant UI 进行设置："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/deluge",children:"Deluge"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/tkdrob",rel:"noopener noreferrer",target:"_blank",children:"@tkdrob"})," 完成"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/derivative",children:"Derivative"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," 完成"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/discord",children:"Discord"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/tkdrob",rel:"noopener noreferrer",target:"_blank",children:"@tkdrob"})," 完成"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/fibaro",children:"Fibaro"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/rappenze",rel:"noopener noreferrer",target:"_blank",children:"@rappenze"})," 完成"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/filesize",children:"File Size"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/gjohansson-ST",rel:"noopener noreferrer",target:"_blank",children:"@gjohansson-ST"})," 完成"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/generic",children:"Generic Camera"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/davet2001",rel:"noopener noreferrer",target:"_blank",children:"@davet2001"})," 完成"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/google",children:"Google Calendars"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," 完成"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/group",children:"Groups"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," 完成"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/integration",children:"Integration - Riemann sum integral"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," 完成"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/min_max",children:"Min/Max"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," 完成"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/moon",children:"Moon"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," 完成"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/season",children:"Season"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," 完成"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/sun",children:"Sun"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," 完成"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/tankerkoenig",children:"Tankerkoenig"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/mib1185",rel:"noopener noreferrer",target:"_blank",children:"@mib1185"})," 完成"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/threshold",children:"Threshold"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," 完成"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/tod",children:"Times of day"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," 完成"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/trafikverket_train",children:"Trafikverket Train"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/gjohansson-ST",rel:"noopener noreferrer",target:"_blank",children:"@gjohansson-ST"})," 完成"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/uptime",children:"Uptime"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," 完成"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/utility_meter",children:"Utility Meter"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," 完成"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"release-202241---4-月-7-日",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#release-202241---4-月-7-日",children:"#"}),"Release 2022.4.1 - 4 月 7 日"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["在 zwave_js 节点元数据 WS API 中添加注释（",(0,s.jsx)(r.a,{href:"https://github.com/raman325",rel:"noopener noreferrer",target:"_blank",children:"@raman325"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/67210",rel:"noopener noreferrer",target:"_blank",children:"#67210"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/zwave_js/",children:"zwave_js docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["generic 在 YAML 导入期间遇到模板错误时继续执行（",(0,s.jsx)(r.a,{href:"https://github.com/davet2001",rel:"noopener noreferrer",target:"_blank",children:"@davet2001"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69440",rel:"noopener noreferrer",target:"_blank",children:"#69440"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/generic/",children:"generic docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 telegram 广播（",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69452",rel:"noopener noreferrer",target:"_blank",children:"#69452"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/telegram_bot/",children:"telegram_bot docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复面板丢弃 VN 请求时的 elkm1 连接（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69454",rel:"noopener noreferrer",target:"_blank",children:"#69454"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/elkm1/",children:"elkm1 docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["在 Fritz!Smarthome 的 SSDP 发现中忽略 IPv6 链路本地地址（",(0,s.jsx)(r.a,{href:"https://github.com/mib1185",rel:"noopener noreferrer",target:"_blank",children:"@mib1185"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69455",rel:"noopener noreferrer",target:"_blank",children:"#69455"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/fritzbox/",children:"fritzbox docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 unifiprotect 中的重载竞态问题（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69485",rel:"noopener noreferrer",target:"_blank",children:"#69485"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/unifiprotect/",children:"unifiprotect docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 pyhaversion 从 22.04.0 升级到 22.4.1（",(0,s.jsx)(r.a,{href:"https://github.com/ludeeus",rel:"noopener noreferrer",target:"_blank",children:"@ludeeus"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69486",rel:"noopener noreferrer",target:"_blank",children:"#69486"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/version/",children:"version docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 remote_rpi_gpio 缺失依赖（",(0,s.jsx)(r.a,{href:"https://github.com/thecode",rel:"noopener noreferrer",target:"_blank",children:"@thecode"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69488",rel:"noopener noreferrer",target:"_blank",children:"#69488"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/remote_rpi_gpio/",children:"remote_rpi_gpio docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 sun 集成的重载（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69495",rel:"noopener noreferrer",target:"_blank",children:"#69495"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/sun/",children:"sun docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["在 google calendar 中优雅地处理空摘要（",(0,s.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69520",rel:"noopener noreferrer",target:"_blank",children:"#69520"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/google/",children:"google docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复受监管安装中 OS 实体的添加（",(0,s.jsx)(r.a,{href:"https://github.com/ludeeus",rel:"noopener noreferrer",target:"_blank",children:"@ludeeus"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69539",rel:"noopener noreferrer",target:"_blank",children:"#69539"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/hassio/",children:"hassio docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 HomeKit UI 中没有类别的已注册实体无法被排除的问题（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69543",rel:"noopener noreferrer",target:"_blank",children:"#69543"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/homekit/",children:"homekit docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["在 db executor 中运行能源数据库调用（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69544",rel:"noopener noreferrer",target:"_blank",children:"#69544"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/energy/",children:"energy docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["generic 修复流缩略图（",(0,s.jsx)(r.a,{href:"https://github.com/davet2001",rel:"noopener noreferrer",target:"_blank",children:"@davet2001"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69378",rel:"noopener noreferrer",target:"_blank",children:"#69378"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/generic/",children:"generic docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["记录哪个设备存在时间偏差（",(0,s.jsx)(r.a,{href:"https://github.com/hunterjm",rel:"noopener noreferrer",target:"_blank",children:"@hunterjm"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69595",rel:"noopener noreferrer",target:"_blank",children:"#69595"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/onvif/",children:"onvif docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 utility_meter 重置服务（",(0,s.jsx)(r.a,{href:"https://github.com/dgomes",rel:"noopener noreferrer",target:"_blank",children:"@dgomes"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69612",rel:"noopener noreferrer",target:"_blank",children:"#69612"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/utility_meter/",children:"utility_meter docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 aioairzone 更新到 v0.3.1（",(0,s.jsx)(r.a,{href:"https://github.com/Noltari",rel:"noopener noreferrer",target:"_blank",children:"@Noltari"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68975",rel:"noopener noreferrer",target:"_blank",children:"#68975"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/airzone/",children:"airzone docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 aioairzone 更新到 v0.3.3（",(0,s.jsx)(r.a,{href:"https://github.com/Noltari",rel:"noopener noreferrer",target:"_blank",children:"@Noltari"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69615",rel:"noopener noreferrer",target:"_blank",children:"#69615"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/airzone/",children:"airzone docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将背景标记为 tplink 随机效果的可选项（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69622",rel:"noopener noreferrer",target:"_blank",children:"#69622"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/tplink/",children:"tplink docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 ZHA 分组创建（",(0,s.jsx)(r.a,{href:"https://github.com/puddly",rel:"noopener noreferrer",target:"_blank",children:"@puddly"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69629",rel:"noopener noreferrer",target:"_blank",children:"#69629"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/zha/",children:"zha docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 tado 在新覆盖功能之前设置时的默认覆盖（",(0,s.jsx)(r.a,{href:"https://github.com/north3221",rel:"noopener noreferrer",target:"_blank",children:"@north3221"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69584",rel:"noopener noreferrer",target:"_blank",children:"#69584"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/tado/",children:"tado docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将新的 ",(0,s.jsx)(r.code,{children:"zha_event"})," 命令参数移入 ",(0,s.jsx)(r.code,{children:"params"})," 键以确保向后兼容（",(0,s.jsx)(r.a,{href:"https://github.com/puddly",rel:"noopener noreferrer",target:"_blank",children:"@puddly"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69631",rel:"noopener noreferrer",target:"_blank",children:"#69631"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/zha/",children:"zha docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 ZHA quirks 升级到 0.0.71（",(0,s.jsx)(r.a,{href:"https://github.com/dmulcahey",rel:"noopener noreferrer",target:"_blank",children:"@dmulcahey"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69633",rel:"noopener noreferrer",target:"_blank",children:"#69633"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/zha/",children:"zha docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 ZHA 中 Samjin Multi 的加速度（",(0,s.jsx)(r.a,{href:"https://github.com/dmulcahey",rel:"noopener noreferrer",target:"_blank",children:"@dmulcahey"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69636",rel:"noopener noreferrer",target:"_blank",children:"#69636"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/zha/",children:"zha docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["[powerwall] 在数据不可用时跳过备用电量传感器（",(0,s.jsx)(r.a,{href:"https://github.com/mdz",rel:"noopener noreferrer",target:"_blank",children:"@mdz"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69637",rel:"noopener noreferrer",target:"_blank",children:"#69637"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/powerwall/",children:"powerwall docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 calendar OAuth 令牌日期处理的错误（",(0,s.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69641",rel:"noopener noreferrer",target:"_blank",children:"#69641"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/google/",children:"google docs"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"release-202242---4-月-11-日",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#release-202242---4-月-11-日",children:"#"}),"Release 2022.4.2 - 4 月 11 日"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["将 python-mpd2 更新到 3.0.5（",(0,s.jsx)(r.a,{href:"https://github.com/azrdev",rel:"noopener noreferrer",target:"_blank",children:"@azrdev"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69304",rel:"noopener noreferrer",target:"_blank",children:"#69304"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/mpd/",children:"mpd docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 Netgear 开关状态更新（",(0,s.jsx)(r.a,{href:"https://github.com/starkillerOG",rel:"noopener noreferrer",target:"_blank",children:"@starkillerOG"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69597",rel:"noopener noreferrer",target:"_blank",children:"#69597"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/netgear/",children:"netgear docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 SamsungTV 中的 upnp 订阅（",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@epenet"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69652",rel:"noopener noreferrer",target:"_blank",children:"#69652"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/samsungtv/",children:"samsungtv docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 soundtouch 服务调用（",(0,s.jsx)(r.a,{href:"https://github.com/KNXBroker",rel:"noopener noreferrer",target:"_blank",children:"@KNXBroker"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69655",rel:"noopener noreferrer",target:"_blank",children:"#69655"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/soundtouch/",children:"soundtouch docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["在 SamsungTV 中抑制 Upnp 解析错误（",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@epenet"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69664",rel:"noopener noreferrer",target:"_blank",children:"#69664"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/samsungtv/",children:"samsungtv docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["为 zwave_js 加湿器实体添加 None 保护（",(0,s.jsx)(r.a,{href:"https://github.com/EiNSTeiN-",rel:"noopener noreferrer",target:"_blank",children:"@EiNSTeiN-"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69667",rel:"noopener noreferrer",target:"_blank",children:"#69667"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/zwave_js/",children:"zwave_js docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 Shelly gen2 窗帘在未校准时不可用的问题（",(0,s.jsx)(r.a,{href:"https://github.com/thecode",rel:"noopener noreferrer",target:"_blank",children:"@thecode"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69671",rel:"noopener noreferrer",target:"_blank",children:"#69671"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/shelly/",children:"shelly docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["使用无效过期时间的 google calendar 令牌进行刷新（",(0,s.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69679",rel:"noopener noreferrer",target:"_blank",children:"#69679"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/google/",children:"google docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["在 generic camera 中支持 webp 静态图像格式（",(0,s.jsx)(r.a,{href:"https://github.com/davet2001",rel:"noopener noreferrer",target:"_blank",children:"@davet2001"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69718",rel:"noopener noreferrer",target:"_blank",children:"#69718"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/generic/",children:"generic docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 tplink 效果随机种子允许范围增加到 1-600（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69725",rel:"noopener noreferrer",target:"_blank",children:"#69725"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/tplink/",children:"tplink docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 aio_georss_gdacs 升级到 0.7（",(0,s.jsx)(r.a,{href:"https://github.com/exxamalte",rel:"noopener noreferrer",target:"_blank",children:"@exxamalte"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69743",rel:"noopener noreferrer",target:"_blank",children:"#69743"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/gdacs/",children:"gdacs docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 SleepIQ 硬度数字的步长和最小值（",(0,s.jsx)(r.a,{href:"https://github.com/mfugate1",rel:"noopener noreferrer",target:"_blank",children:"@mfugate1"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69757",rel:"noopener noreferrer",target:"_blank",children:"#69757"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/sleepiq/",children:"sleepiq docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 UniFi Protect 2.0.0-beta2 的 unifiprotect（",(0,s.jsx)(r.a,{href:"https://github.com/AngellusMortis",rel:"noopener noreferrer",target:"_blank",children:"@AngellusMortis"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69762",rel:"noopener noreferrer",target:"_blank",children:"#69762"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/unifiprotect/",children:"unifiprotect docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 pynina 升级到 0.1.8（",(0,s.jsx)(r.a,{href:"https://github.com/DeerMaximum",rel:"noopener noreferrer",target:"_blank",children:"@DeerMaximum"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69771",rel:"noopener noreferrer",target:"_blank",children:"#69771"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/nina/",children:"nina docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["在 google calendar 初始化中处理重新认证时的过期凭据（",(0,s.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69772",rel:"noopener noreferrer",target:"_blank",children:"#69772"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/google/",children:"google docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 rtsp-to-webrtc 升级到 0.5.1（",(0,s.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69776",rel:"noopener noreferrer",target:"_blank",children:"#69776"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/rtsp_to_webrtc/",children:"rtsp_to_webrtc docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 slixmpp 升级到 1.8.2（",(0,s.jsx)(r.a,{href:"https://github.com/michaeldavie",rel:"noopener noreferrer",target:"_blank",children:"@michaeldavie"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69794",rel:"noopener noreferrer",target:"_blank",children:"#69794"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/xmpp/",children:"xmpp docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复值为 None 时 (value, unit) 元组的转换（",(0,s.jsx)(r.a,{href:"https://github.com/rikroe",rel:"noopener noreferrer",target:"_blank",children:"@rikroe"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69802",rel:"noopener noreferrer",target:"_blank",children:"#69802"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/bmw_connected_drive/",children:"bmw_connected_drive docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["降低 tomorrow.io 的 API 限制（",(0,s.jsx)(r.a,{href:"https://github.com/raman325",rel:"noopener noreferrer",target:"_blank",children:"@raman325"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69818",rel:"noopener noreferrer",target:"_blank",children:"#69818"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/tomorrowio/",children:"tomorrowio docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["加速 Plex 多视频播放（",(0,s.jsx)(r.a,{href:"https://github.com/jjlawren",rel:"noopener noreferrer",target:"_blank",children:"@jjlawren"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69821",rel:"noopener noreferrer",target:"_blank",children:"#69821"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/plex/",children:"plex docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["在启动期间对更多 Plex 连接失败进行重试（",(0,s.jsx)(r.a,{href:"https://github.com/jjlawren",rel:"noopener noreferrer",target:"_blank",children:"@jjlawren"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69822",rel:"noopener noreferrer",target:"_blank",children:"#69822"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/plex/",children:"plex docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 av 降级到 8.1.0 以修复内存泄漏（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69833",rel:"noopener noreferrer",target:"_blank",children:"#69833"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/stream/",children:"stream docs"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/generic/",children:"generic docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["generic camera 在 YAML 导入时不测试配置（",(0,s.jsx)(r.a,{href:"https://github.com/davet2001",rel:"noopener noreferrer",target:"_blank",children:"@davet2001"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69714",rel:"noopener noreferrer",target:"_blank",children:"#69714"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/generic/",children:"generic docs"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"release-202243---4-月-12-日",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#release-202243---4-月-12-日",children:"#"}),"Release 2022.4.3 - 4 月 12 日"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["将 xknx 更新到 0.20.2（RC）（",(0,s.jsx)(r.a,{href:"https://github.com/marvin-w",rel:"noopener noreferrer",target:"_blank",children:"@marvin-w"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69859",rel:"noopener noreferrer",target:"_blank",children:"#69859"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/knx/",children:"knx docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 profiler 对象增长日志测试（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69211",rel:"noopener noreferrer",target:"_blank",children:"#69211"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/profiler/",children:"profiler docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["处理非 URL 的 Squeezebox 媒体 ID（",(0,s.jsx)(r.a,{href:"https://github.com/rajlaud",rel:"noopener noreferrer",target:"_blank",children:"@rajlaud"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69696",rel:"noopener noreferrer",target:"_blank",children:"#69696"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/squeezebox/",children:"squeezebox docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["为 ZHA 添加诊断支持（",(0,s.jsx)(r.a,{href:"https://github.com/dmulcahey",rel:"noopener noreferrer",target:"_blank",children:"@dmulcahey"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69756",rel:"noopener noreferrer",target:"_blank",children:"#69756"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/zha/",children:"zha docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 devolo-home-control-api 升级到 0.18.1（",(0,s.jsx)(r.a,{href:"https://github.com/Shutgun",rel:"noopener noreferrer",target:"_blank",children:"@Shutgun"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69840",rel:"noopener noreferrer",target:"_blank",children:"#69840"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/devolo_home_control/",children:"devolo_home_control docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 #69694（",(0,s.jsx)(r.a,{href:"https://github.com/iMicknl",rel:"noopener noreferrer",target:"_blank",children:"@iMicknl"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69850",rel:"noopener noreferrer",target:"_blank",children:"#69850"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/overkiz/",children:"overkiz docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 google calendar 时间戳超出范围的问题（",(0,s.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69863",rel:"noopener noreferrer",target:"_blank",children:"#69863"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/google/",children:"google docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["在 mediaplayer.turn_on 播放启动画面时使用快速播放（",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69866",rel:"noopener noreferrer",target:"_blank",children:"#69866"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/cast/",children:"cast docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["Motion blinds 修复设置绝对位置服务（",(0,s.jsx)(r.a,{href:"https://github.com/starkillerOG",rel:"noopener noreferrer",target:"_blank",children:"@starkillerOG"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69873",rel:"noopener noreferrer",target:"_blank",children:"#69873"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/motion_blinds/",children:"motion_blinds docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 zigpy 升级到 0.44.2，zha-quirks 升级到 0.0.72（",(0,s.jsx)(r.a,{href:"https://github.com/puddly",rel:"noopener noreferrer",target:"_blank",children:"@puddly"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69879",rel:"noopener noreferrer",target:"_blank",children:"#69879"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/zha/",children:"zha docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["处理附加组件问题（",(0,s.jsx)(r.a,{href:"https://github.com/ludeeus",rel:"noopener noreferrer",target:"_blank",children:"@ludeeus"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69897",rel:"noopener noreferrer",target:"_blank",children:"#69897"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/hassio/",children:"hassio docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 SamsungTV 配置流程中的唯一 ID（",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@epenet"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69899",rel:"noopener noreferrer",target:"_blank",children:"#69899"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/samsungtv/",children:"samsungtv docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 renault-api 升级到 0.1.11（",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@epenet"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69900",rel:"noopener noreferrer",target:"_blank",children:"#69900"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/renault/",children:"renault docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复空调 HVAC 设备条件（",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69908",rel:"noopener noreferrer",target:"_blank",children:"#69908"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/climate/",children:"climate docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 5 分钟统计数据的调整（",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69921",rel:"noopener noreferrer",target:"_blank",children:"#69921"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/recorder/",children:"recorder docs"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/sensor/",children:"sensor docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 ft³ 统计数据的调整（",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69913",rel:"noopener noreferrer",target:"_blank",children:"#69913"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/recorder/",children:"recorder docs"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/sensor/",children:"sensor docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 ZHA 依赖 zigpy-deconz 从 0.15.0 降级到 0.14.0（",(0,s.jsx)(r.a,{href:"https://github.com/puddly",rel:"noopener noreferrer",target:"_blank",children:"@puddly"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69927",rel:"noopener noreferrer",target:"_blank",children:"#69927"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/zha/",children:"zha docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 rgb 灯光和 HC3 的 fibaro 灯光状态（",(0,s.jsx)(r.a,{href:"https://github.com/rappenze",rel:"noopener noreferrer",target:"_blank",children:"@rappenze"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69884",rel:"noopener noreferrer",target:"_blank",children:"#69884"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/fibaro/",children:"fibaro docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["并非所有音乐都是 URL（",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69936",rel:"noopener noreferrer",target:"_blank",children:"#69936"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/mpd/",children:"mpd docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["防范非 http 方案（",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69938",rel:"noopener noreferrer",target:"_blank",children:"#69938"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/media_player/",children:"media_player docs"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"release-202244---4-月-14-日",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#release-202244---4-月-14-日",children:"#"}),"Release 2022.4.4 - 4 月 14 日"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["移除重复的程序（",(0,s.jsx)(r.a,{href:"https://github.com/golles",rel:"noopener noreferrer",target:"_blank",children:"@golles"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69734",rel:"noopener noreferrer",target:"_blank",children:"#69734"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/home_connect/",children:"home_connect docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复通过 Alexa 访问 Prosegur 的可用性问题（",(0,s.jsx)(r.a,{href:"https://github.com/dgomes",rel:"noopener noreferrer",target:"_blank",children:"@dgomes"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69941",rel:"noopener noreferrer",target:"_blank",children:"#69941"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/prosegur/",children:"prosegur docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 homekit controller 配对过程中的竞态问题（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69948",rel:"noopener noreferrer",target:"_blank",children:"#69948"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/homekit_controller/",children:"homekit_controller docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 HomeKit Controller 中 CO 传感器的设备类型（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69949",rel:"noopener noreferrer",target:"_blank",children:"#69949"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/homekit_controller/",children:"homekit_controller docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复基础 supervisor 实体中的 available 属性（",(0,s.jsx)(r.a,{href:"https://github.com/ludeeus",rel:"noopener noreferrer",target:"_blank",children:"@ludeeus"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69966",rel:"noopener noreferrer",target:"_blank",children:"#69966"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/hassio/",children:"hassio docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["使用 ha-av 替代 av 并升级到 v9.1.1-3（",(0,s.jsx)(r.a,{href:"https://github.com/uvjustin",rel:"noopener noreferrer",target:"_blank",children:"@uvjustin"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69974",rel:"noopener noreferrer",target:"_blank",children:"#69974"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/stream/",children:"stream docs"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/generic/",children:"generic docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 dlna_dmr 在 UPnP 发现信息仅包含单个服务时的 config_flow 错误（",(0,s.jsx)(r.a,{href:"https://github.com/chishm",rel:"noopener noreferrer",target:"_blank",children:"@chishm"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69977",rel:"noopener noreferrer",target:"_blank",children:"#69977"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/dlna_dmr/",children:"dlna_dmr docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 UPnP 信息仅包含单个服务时的 config_flow 错误（",(0,s.jsx)(r.a,{href:"https://github.com/chishm",rel:"noopener noreferrer",target:"_blank",children:"@chishm"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69979",rel:"noopener noreferrer",target:"_blank",children:"#69979"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/dlna_dms/",children:"dlna_dms docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["在 SamsungTV 中抑制 UpnpResponseError（",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@epenet"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69984",rel:"noopener noreferrer",target:"_blank",children:"#69984"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/samsungtv/",children:"samsungtv docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 Ambient PWS 缺失的室内电池传感器（",(0,s.jsx)(r.a,{href:"https://github.com/bachya",rel:"noopener noreferrer",target:"_blank",children:"@bachya"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69994",rel:"noopener noreferrer",target:"_blank",children:"#69994"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/ambient_station/",children:"ambient_station docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["ZHA 诊断修复（",(0,s.jsx)(r.a,{href:"https://github.com/dmulcahey",rel:"noopener noreferrer",target:"_blank",children:"@dmulcahey"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70000",rel:"noopener noreferrer",target:"_blank",children:"#70000"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/zha/",children:"zha docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["使用更新版本的 openhomedevice（",(0,s.jsx)(r.a,{href:"https://github.com/bazwilliams",rel:"noopener noreferrer",target:"_blank",children:"@bazwilliams"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70022",rel:"noopener noreferrer",target:"_blank",children:"#70022"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/openhome/",children:"openhome docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["处理加载备份时的 KeyError（",(0,s.jsx)(r.a,{href:"https://github.com/ludeeus",rel:"noopener noreferrer",target:"_blank",children:"@ludeeus"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70028",rel:"noopener noreferrer",target:"_blank",children:"#70028"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/backup/",children:"backup docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 tomorrow.io 的单位……又来了……（",(0,s.jsx)(r.a,{href:"https://github.com/raman325",rel:"noopener noreferrer",target:"_blank",children:"@raman325"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70029",rel:"noopener noreferrer",target:"_blank",children:"#70029"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/tomorrowio/",children:"tomorrowio docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["在媒体播放器重现状态时检查支持的功能（",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70055",rel:"noopener noreferrer",target:"_blank",children:"#70055"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/media_player/",children:"media_player docs"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"202245-版本---4-月-16-日",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#202245-版本---4-月-16-日",children:"#"}),"2022.4.5 版本 - 4 月 16 日"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["修复 Met 配置项失败时的重试问题（",(0,s.jsx)(r.a,{href:"https://github.com/chemelli74",rel:"noopener noreferrer",target:"_blank",children:"@chemelli74"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70012",rel:"noopener noreferrer",target:"_blank",children:"#70012"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/met/",children:"met docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["在媒体播放器重现状态时于启动时设置源和声音模式（",(0,s.jsx)(r.a,{href:"https://github.com/thecode",rel:"noopener noreferrer",target:"_blank",children:"@thecode"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70064",rel:"noopener noreferrer",target:"_blank",children:"#70064"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/media_player/",children:"media_player docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["限制 Supervisor 的刷新更新（",(0,s.jsx)(r.a,{href:"https://github.com/ludeeus",rel:"noopener noreferrer",target:"_blank",children:"@ludeeus"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70075",rel:"noopener noreferrer",target:"_blank",children:"#70075"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/hassio/",children:"hassio docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修正 tomorrowio 天气单位（",(0,s.jsx)(r.a,{href:"https://github.com/raman325",rel:"noopener noreferrer",target:"_blank",children:"@raman325"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70107",rel:"noopener noreferrer",target:"_blank",children:"#70107"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/tomorrowio/",children:"tomorrowio docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 xknx 更新到 0.20.3（",(0,s.jsx)(r.a,{href:"https://github.com/farmio",rel:"noopener noreferrer",target:"_blank",children:"@farmio"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70123",rel:"noopener noreferrer",target:"_blank",children:"#70123"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/knx/",children:"knx docs"}),"）（依赖项）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 pymazda 升级到 0.3.3（",(0,s.jsx)(r.a,{href:"https://github.com/bdr99",rel:"noopener noreferrer",target:"_blank",children:"@bdr99"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70136",rel:"noopener noreferrer",target:"_blank",children:"#70136"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/mazda/",children:"mazda docs"}),"）（依赖项）"]}),`
`,(0,s.jsxs)(r.li,{children:["确保 powerwall 在 API 返回过多请求时重试设置（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70143",rel:"noopener noreferrer",target:"_blank",children:"#70143"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/powerwall/",children:"powerwall docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 Trafikverket Train 中 StationInfo 不是字符串的问题（",(0,s.jsx)(r.a,{href:"https://github.com/gjohansson-ST",rel:"noopener noreferrer",target:"_blank",children:"@gjohansson-ST"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70153",rel:"noopener noreferrer",target:"_blank",children:"#70153"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/trafikverket_train/",children:"trafikverket_train docs"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"202246-版本---4-月-20-日",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#202246-版本---4-月-20-日",children:"#"}),"2022.4.6 版本 - 4 月 20 日"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["修复 Google 日历偏移计算中的错误（#70024）（",(0,s.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70166",rel:"noopener noreferrer",target:"_blank",children:"#70166"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/google/",children:"google docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["改进 roon 集成（",(0,s.jsx)(r.a,{href:"https://github.com/pavoni",rel:"noopener noreferrer",target:"_blank",children:"@pavoni"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/66000",rel:"noopener noreferrer",target:"_blank",children:"#66000"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/roon/",children:"roon docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 Overkiz 集成中遮阳篷的打开/关闭问题（",(0,s.jsx)(r.a,{href:"https://github.com/tetienne",rel:"noopener noreferrer",target:"_blank",children:"@tetienne"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68890",rel:"noopener noreferrer",target:"_blank",children:"#68890"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/overkiz/",children:"overkiz docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将非安全登录的处理移至 elkm1 库（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69483",rel:"noopener noreferrer",target:"_blank",children:"#69483"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/elkm1/",children:"elkm1 docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复文件大小的 last_updated（",(0,s.jsx)(r.a,{href:"https://github.com/chemelli74",rel:"noopener noreferrer",target:"_blank",children:"@chemelli74"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70114",rel:"noopener noreferrer",target:"_blank",children:"#70114"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/filesize/",children:"filesize docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 zigpy-zigate 回退到 0.7.4（",(0,s.jsx)(r.a,{href:"https://github.com/doudz",rel:"noopener noreferrer",target:"_blank",children:"@doudz"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70184",rel:"noopener noreferrer",target:"_blank",children:"#70184"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/zha/",children:"zha docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 powerview 过期状态的处理（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70195",rel:"noopener noreferrer",target:"_blank",children:"#70195"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/hunterdouglas_powerview/",children:"hunterdouglas_powerview docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["在通用摄像头中为仅流模式自动设置内容类型（",(0,s.jsx)(r.a,{href:"https://github.com/davet2001",rel:"noopener noreferrer",target:"_blank",children:"@davet2001"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70200",rel:"noopener noreferrer",target:"_blank",children:"#70200"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/generic/",children:"generic docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["在通用摄像头中隐藏生成标题中的凭据（",(0,s.jsx)(r.a,{href:"https://github.com/davet2001",rel:"noopener noreferrer",target:"_blank",children:"@davet2001"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70204",rel:"noopener noreferrer",target:"_blank",children:"#70204"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/generic/",children:"generic docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 aiodiscover 升级到 1.4.9（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70213",rel:"noopener noreferrer",target:"_blank",children:"#70213"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/dhcp/",children:"dhcp docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["Screenlogic 配置：过滤意外的主机名（",(0,s.jsx)(r.a,{href:"https://github.com/dieselrabbit",rel:"noopener noreferrer",target:"_blank",children:"@dieselrabbit"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70256",rel:"noopener noreferrer",target:"_blank",children:"#70256"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/screenlogic/",children:"screenlogic docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 lutron_caseta 中未分配区域的处理（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70258",rel:"noopener noreferrer",target:"_blank",children:"#70258"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/lutron_caseta/",children:"lutron_caseta docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 UniFi Protect 的 CameraZone 坐标更新（",(0,s.jsx)(r.a,{href:"https://github.com/AngellusMortis",rel:"noopener noreferrer",target:"_blank",children:"@AngellusMortis"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70260",rel:"noopener noreferrer",target:"_blank",children:"#70260"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/unifiprotect/",children:"unifiprotect docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["添加 Insteon USB 发现（",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70306",rel:"noopener noreferrer",target:"_blank",children:"#70306"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/insteon/",children:"insteon docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 aiohomekit 升级到 0.7.17（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70313",rel:"noopener noreferrer",target:"_blank",children:"#70313"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/homekit_controller/",children:"homekit_controller docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 #69952：Daikin 空调设置温度后温度跳变（",(0,s.jsx)(r.a,{href:"https://github.com/vanackej",rel:"noopener noreferrer",target:"_blank",children:"@vanackej"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70326",rel:"noopener noreferrer",target:"_blank",children:"#70326"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/daikin/",children:"daikin docs"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"202247-版本---4-月-24-日",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#202247-版本---4-月-24-日",children:"#"}),"2022.4.7 版本 - 4 月 24 日"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["修复 ALTER TABLE 语句中的语法错误（#70304）（",(0,s.jsx)(r.a,{href:"https://github.com/dmak",rel:"noopener noreferrer",target:"_blank",children:"@dmak"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70336",rel:"noopener noreferrer",target:"_blank",children:"#70336"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/recorder/",children:"recorder docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 xknx 更新到 0.20.4 版本（",(0,s.jsx)(r.a,{href:"https://github.com/marvin-w",rel:"noopener noreferrer",target:"_blank",children:"@marvin-w"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70342",rel:"noopener noreferrer",target:"_blank",children:"#70342"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/knx/",children:"knx docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 aiodiscover 升级到 1.4.10（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70348",rel:"noopener noreferrer",target:"_blank",children:"#70348"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/dhcp/",children:"dhcp docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 zwave-js-server-python 升级到 0.35.3（",(0,s.jsx)(r.a,{href:"https://github.com/raman325",rel:"noopener noreferrer",target:"_blank",children:"@raman325"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70357",rel:"noopener noreferrer",target:"_blank",children:"#70357"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/zwave_js/",children:"zwave_js docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 pyplaato 升级到 0.0.18（",(0,s.jsx)(r.a,{href:"https://github.com/JohNan",rel:"noopener noreferrer",target:"_blank",children:"@JohNan"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70391",rel:"noopener noreferrer",target:"_blank",children:"#70391"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/plaato/",children:"plaato docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 aiodiscover 升级到 1.4.11（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70413",rel:"noopener noreferrer",target:"_blank",children:"#70413"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/dhcp/",children:"dhcp docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["确保 rainmachine 创建的配置项标题为字符串（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70417",rel:"noopener noreferrer",target:"_blank",children:"#70417"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/rainmachine/",children:"rainmachine docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复历史记录不包含起始时间状态的问题（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70447",rel:"noopener noreferrer",target:"_blank",children:"#70447"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/recorder/",children:"recorder docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["Daikin 空调：四舍五入到最近的半度（#70446）（",(0,s.jsx)(r.a,{href:"https://github.com/vanackej",rel:"noopener noreferrer",target:"_blank",children:"@vanackej"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70452",rel:"noopener noreferrer",target:"_blank",children:"#70452"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/daikin/",children:"daikin docs"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"需要帮助加入社区",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#需要帮助加入社区",children:"#"}),"需要帮助？加入社区！"]}),`
`,(0,s.jsx)(r.p,{children:"Home Assistant 拥有一个出色的用户社区，大家都非常乐于互相帮助。所以，加入我们吧！"}),`
`,(0,s.jsxs)(r.p,{children:["我们非常活跃的 ",(0,s.jsx)(r.a,{href:"https://www.home-assistant.io/join-chat",rel:"noopener noreferrer",target:"_blank",children:"Discord 聊天服务器"})," 是一个绝佳的去处，别忘了加入我们精彩的",(0,s.jsx)(r.a,{href:"https://community.home-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"论坛"}),"。"]}),`
`,(0,s.jsxs)(r.p,{children:["发现了错误或问题？请在我们的",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/issues",rel:"noopener noreferrer",target:"_blank",children:"问题跟踪器"}),"中报告，以便得到修复！或者，查看",(0,s.jsx)(r.a,{href:"/home-assistant/help.html",children:"我们的帮助页面"}),"，了解更多可以前往的地方。"]}),`
`,(0,s.jsxs)(r.p,{children:["你更喜欢电子邮件？",(0,s.jsx)(r.a,{href:"https://www.home-assistant.io/newsletter",rel:"noopener noreferrer",target:"_blank",children:"订阅我们的 Open Home Newsletter"}),"，即可在收件箱中直接获取有关功能、社区动态以及 Open Home 其他新闻的最新消息。"]}),`
`,`
`,(0,s.jsxs)(r.h2,{id:"不向后兼容的变更",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不向后兼容的变更",children:"#"}),"不向后兼容的变更"]}),`
`,(0,s.jsx)(r.p,{children:"以下是本次版本中按主题或集成列出的破坏性变更。点击其中一项可阅读有关该特定项目破坏性变更的更多信息。"}),`
`,(0,s.jsxs)(r.p,{children:["如果你是一名自定义集成开发者，想了解你的集成可用的破坏性变更和新功能：请务必阅读我们的",(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2022/03/30/2022.4-new-dev-features",rel:"noopener noreferrer",target:"_blank",children:"开发者博客"}),"，其中总结了本次版本中的所有变更。"]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Service Calls"}),`
`,(0,s.jsx)(r.p,{children:"如果某个实体被显式引用为某个该实体不支持的服务的目标，我们现在会抛出错误，而不是静默忽略。"}),`
`,(0,s.jsx)(r.p,{children:"这有助于检测那些以前会静默失败的自动化或脚本。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68394",rel:"noopener noreferrer",target:"_blank",children:"#68394"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"开关 - 能源属性"}),`
`,(0,s.jsxs)(r.p,{children:["在 2021 年 8 月的版本中，我们弃用了开关上所有与能源相关的属性。这些属性是：",(0,s.jsx)(r.code,{children:"current_power_w"})," 和 ",(0,s.jsx)(r.code,{children:"today_energy_kwh"}),"。这些属性本应改为独立的功率和能量传感器。"]}),`
`,(0,s.jsx)(r.p,{children:"所有受影响的集成都已在 2021 年 7 月 22 日收到需要更改的通知。"}),`
`,(0,s.jsxs)(r.p,{children:["自本版本起，这些属性已从开关核心实体平台中移除，这意味着 ",(0,s.jsx)(r.code,{children:"current_power_w"})," 和 ",(0,s.jsx)(r.code,{children:"today_energy_kwh"})," 属性不再适用于以下集成："]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"ATEN Rack PDU"}),`
`,(0,s.jsx)(r.li,{children:"Belkin WeMo"}),`
`,(0,s.jsx)(r.li,{children:"D-Link Wi-Fi Smart Plugs"}),`
`,(0,s.jsx)(r.li,{children:"Edimax"}),`
`,(0,s.jsx)(r.li,{children:"ELV PCA"}),`
`,(0,s.jsx)(r.li,{children:"Emulated Kasa"}),`
`,(0,s.jsx)(r.li,{children:"Fibaro"}),`
`,(0,s.jsx)(r.li,{children:"Hive"}),`
`,(0,s.jsx)(r.li,{children:"HomematicIP Cloud"}),`
`,(0,s.jsx)(r.li,{children:"MQTT"}),`
`,(0,s.jsx)(r.li,{children:"myStrom"}),`
`,(0,s.jsx)(r.li,{children:"Netio"}),`
`,(0,s.jsx)(r.li,{children:"Ubiquiti mFi mPort"}),`
`,(0,s.jsx)(r.li,{children:"Vera"}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68821",rel:"noopener noreferrer",target:"_blank",children:"#68821"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Android TV"}),`
`,(0,s.jsx)(r.p,{children:"Android TV 集成中先前已弃用的 YAML 配置已被移除。"}),`
`,(0,s.jsx)(r.p,{children:"Android TV 现在通过 UI 进行配置，任何现有的 YAML 配置已在之前的版本中导入，现在可以安全地从你的 YAML 配置文件中移除。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/tkdrob",rel:"noopener noreferrer",target:"_blank",children:"@tkdrob"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68339",rel:"noopener noreferrer",target:"_blank",children:"#68339"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/androidtv.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Apple iCloud"}),`
`,(0,s.jsx)(r.p,{children:"Apple iCloud 集成中先前已弃用的 YAML 配置已被移除。"}),`
`,(0,s.jsx)(r.p,{children:"Apple iCloud 现在通过 UI 进行配置，任何现有的 YAML 配置已在之前的版本中导入，现在可以安全地从你的 YAML 配置文件中移除。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69006",rel:"noopener noreferrer",target:"_blank",children:"#69006"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/icloud.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Awair"}),`
`,(0,s.jsx)(r.p,{children:"Awair 集成中先前已弃用的 YAML 配置已被移除。"}),`
`,(0,s.jsx)(r.p,{children:"Awair 现在通过 UI 进行配置，任何现有的 YAML 配置已在之前的版本中导入，现在可以安全地从你的 YAML 配置文件中移除。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/tkdrob",rel:"noopener noreferrer",target:"_blank",children:"@tkdrob"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68572",rel:"noopener noreferrer",target:"_blank",children:"#68572"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/awair.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"BMW Connected Drive"}),`
`,(0,s.jsx)(r.p,{children:"BMW Connected Drive 集成中先前已弃用的 YAML 配置已被移除。"}),`
`,(0,s.jsx)(r.p,{children:"BMW Connected Drive 现在通过 UI 进行配置，任何现有的 YAML 配置已在之前的版本中导入，现在可以安全地从你的 YAML 配置文件中移除。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/rikroe",rel:"noopener noreferrer",target:"_blank",children:"@rikroe"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/66965",rel:"noopener noreferrer",target:"_blank",children:"#66965"}),"）（文档）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Brunt"}),`
`,(0,s.jsx)(r.p,{children:"Brunt 集成中先前已弃用的 YAML 配置已被移除。"}),`
`,(0,s.jsx)(r.p,{children:"Brunt 现在通过 UI 进行配置，任何现有的 YAML 配置已在之前的版本中导入，现在可以安全地从你的 YAML 配置文件中移除。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69024",rel:"noopener noreferrer",target:"_blank",children:"#69024"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/brunt.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Climacell / Tomorrow.io"}),`
`,(0,s.jsxs)(r.p,{children:["ClimaCell 作为一家公司已",(0,s.jsx)(r.a,{href:"https://www.tomorrow.io/blog/my-last-day-as-ceo-of-climacell/",rel:"noopener noreferrer",target:"_blank",children:"更名为 Tomorrow.io"}),"，因此我们将弃用 ",(0,s.jsx)(r.code,{children:"climacell"})," 集成，转而支持新的 ",(0,s.jsx)(r.code,{children:"tomorrowio"})," 集成。"]}),`
`,(0,s.jsxs)(r.p,{children:["对于任何使用 v4 API 密钥的 ",(0,s.jsx)(r.code,{children:"climacell"})," 用户，从旧集成到新集成的迁移将自动进行。如果你是使用 v3 API 密钥的 ",(0,s.jsx)(r.code,{children:"climacell"})," 用户，则需要注册一个 v4 API 密钥才能完成迁移，但一旦你提供了新密钥，你的配置（或多个配置）将自动迁移。"]}),`
`,(0,s.jsx)(r.p,{children:"目前，在提交新 API 密钥之前，v3 用户仍可以访问其现有的 ClimaCell 配置，以便你的自动化和仪表盘仍能正常工作。"}),`
`,(0,s.jsxs)(r.p,{children:["在未来的版本中，我们将从 ",(0,s.jsx)(r.code,{children:"climacell"})," 集成中移除大部分代码，以便迁移仍能进行，但原始集成将不再可用。"]}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/raman325",rel:"noopener noreferrer",target:"_blank",children:"@raman325"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68156",rel:"noopener noreferrer",target:"_blank",children:"#68156"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/tomorrowio.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"CPU Speed"}),`
`,(0,s.jsx)(r.p,{children:"CPU Speed 集成中先前已弃用的 YAML 配置已被移除。"}),`
`,(0,s.jsx)(r.p,{children:"CPU Speed 现在通过 UI 进行配置，任何现有的 YAML 配置已在之前的版本中导入，现在可以安全地从你的 YAML 配置文件中移除。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/67166",rel:"noopener noreferrer",target:"_blank",children:"#67166"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/cpuspeed.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Deluge"}),`
`,(0,s.jsx)(r.p,{children:"Deluge 集成已迁移为通过 UI 进行配置。通过 YAML 配置 Deluge 已被弃用，并将在未来的 Home Assistant 版本中移除。"}),`
`,(0,s.jsx)(r.p,{children:"你现有的 YAML 配置会在升级到此版本时自动导入；因此升级后可以安全地从你的 YAML 配置中移除。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/tkdrob",rel:"noopener noreferrer",target:"_blank",children:"@tkdrob"})," - [#58789]）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/deluge.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Discord"}),`
`,(0,s.jsx)(r.p,{children:"Discord 集成已迁移为通过 UI 进行配置。通过 YAML 配置 Discord 已被弃用，并将在未来的 Home Assistant 版本中移除。"}),`
`,(0,s.jsx)(r.p,{children:"你现有的 YAML 配置会在升级到此版本时自动导入；因此升级后可以安全地从你的 YAML 配置中移除。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/tkdrob",rel:"noopener noreferrer",target:"_blank",children:"@tkdrob"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/61069",rel:"noopener noreferrer",target:"_blank",children:"#61069"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/discord.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"DNS IP"}),`
`,(0,s.jsx)(r.p,{children:"DNS IP 集成中先前已弃用的 YAML 配置已被移除。"}),`
`,(0,s.jsx)(r.p,{children:"DNS IP 现在通过 UI 进行配置，任何现有的 YAML 配置已在之前的版本中导入，现在可以安全地从你的 YAML 配置文件中移除。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69007",rel:"noopener noreferrer",target:"_blank",children:"#69007"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/dnsip.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Dune HD"}),`
`,(0,s.jsx)(r.p,{children:"Dune HD 集成此前已迁移为通过 UI 进行配置。通过 YAML 配置 Dune HD 现已被弃用，并将在未来的 Home Assistant 版本中移除。"}),`
`,(0,s.jsx)(r.p,{children:"你现有的 YAML 配置已自动导入；因此可以安全地从你的 YAML 配置中移除。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/tkdrob",rel:"noopener noreferrer",target:"_blank",children:"@tkdrob"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68381",rel:"noopener noreferrer",target:"_blank",children:"#68381"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/dunehd.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Eight Sleep"}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.code,{children:"partner"})," 参数在 2021 年已被弃用，但你的配置中仍可接受它。",(0,s.jsx)(r.code,{children:"partner"})," 选项现已被移除；请在更新之前从你的 YAML 配置中移除 ",(0,s.jsx)(r.code,{children:"partner"})," 参数。"]}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/raman325",rel:"noopener noreferrer",target:"_blank",children:"@raman325"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68381",rel:"noopener noreferrer",target:"_blank",children:"#68381"}),"）（文档）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Enphase Envoy"}),`
`,(0,s.jsxs)(r.p,{children:["Enphase Envoy 逆变器的 ",(0,s.jsx)(r.code,{children:"last_reported"})," 属性现在是一个独立的时间戳传感器。"]}),`
`,(0,s.jsx)(r.p,{children:'每个"最后上报"传感器默认处于禁用状态，因为它会产生大量的状态变更和数据库行。每个"最后上报"传感器可以在 UI 中启用。'}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68360",rel:"noopener noreferrer",target:"_blank",children:"#68360"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/enphase_envoy.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"EZVIZ"}),`
`,(0,s.jsx)(r.p,{children:"EZVIZ 集成中先前已弃用的 YAML 配置已被移除。"}),`
`,(0,s.jsx)(r.p,{children:"EZVIZ 现在通过 UI 进行配置，任何现有的 YAML 配置已在之前的版本中导入，现在可以安全地从你的 YAML 配置文件中移除。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69031",rel:"noopener noreferrer",target:"_blank",children:"#69031"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/ezviz.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Fibaro"}),`
`,(0,s.jsx)(r.p,{children:"Fibaro 集成已迁移为通过 UI 进行配置。通过 YAML 配置 Fibaro 已被弃用，并将在未来的 Home Assistant 版本中移除。"}),`
`,(0,s.jsx)(r.p,{children:"你现有的 YAML 配置会在升级到此版本时自动导入；因此升级后可以安全地从你的 YAML 配置中移除。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/rappenze",rel:"noopener noreferrer",target:"_blank",children:"@rappenze"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/58789",rel:"noopener noreferrer",target:"_blank",children:"#65203"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/fibaro.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"File Size"}),`
`,(0,s.jsx)(r.p,{children:"File Size 集成已迁移为通过 UI 进行配置。通过 YAML 配置 File Size 已被弃用，并将在未来的 Home Assistant 版本中移除。"}),`
`,(0,s.jsx)(r.p,{children:"你现有的 YAML 配置会在升级到此版本时自动导入；因此升级后可以安全地从你的 YAML 配置中移除。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/gjohansson-ST",rel:"noopener noreferrer",target:"_blank",children:"@gjohansson-ST"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/67668",rel:"noopener noreferrer",target:"_blank",children:"#67668"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/filesize.html",children:"文档"}),"）"]}),`
`,(0,s.jsx)(r.hr,{}),`
`,(0,s.jsx)(r.p,{children:"File Size 传感器的附加属性已被提取为独立的传感器，这些传感器默认处于禁用状态。"}),`
`,(0,s.jsx)(r.p,{children:"如果你之前使用了这些属性中的任何一个，你的自动化、脚本等需要更新为使用新的传感器。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/gjohansson-ST",rel:"noopener noreferrer",target:"_blank",children:"@gjohansson-ST"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/67668",rel:"noopener noreferrer",target:"_blank",children:"#67668"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/filesize.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Fronius"}),`
`,(0,s.jsx)(r.p,{children:"Fronius 集成中先前已弃用的 YAML 配置已被移除。"}),`
`,(0,s.jsx)(r.p,{children:"Fronius 现在通过 UI 进行配置，任何现有的 YAML 配置已在之前的版本中导入，现在可以安全地从你的 YAML 配置文件中移除。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69032",rel:"noopener noreferrer",target:"_blank",children:"#69032"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/fronius.html",children:"文档"}),"）"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["从 Fronius 中移除已弃用的 YAML 配置（",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69032",rel:"noopener noreferrer",target:"_blank",children:"#69032"}),"）（[fronius docs]）（破坏性变更）（测试版修复）"]}),`
`]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Generic Camera"}),`
`,(0,s.jsx)(r.p,{children:"Generic Camera 集成已迁移为通过 UI 进行配置。通过 YAML 配置 Generic Camera 已被弃用，并将在未来的 Home Assistant 版本中移除。"}),`
`,(0,s.jsx)(r.p,{children:"你现有的 YAML 配置会在升级到此版本时自动导入；因此升级后可以安全地从你的 YAML 配置中移除。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/davet2001",rel:"noopener noreferrer",target:"_blank",children:"@davet2001"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/52360",rel:"noopener noreferrer",target:"_blank",children:"#52360"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/generic.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Huawei LTE"}),`
`,(0,s.jsx)(r.p,{children:"Huawei LTE 集成中先前已弃用的 YAML 配置已被移除。"}),`
`,(0,s.jsx)(r.p,{children:"Huawei LTE 现在通过 UI 进行配置，任何现有的 YAML 配置已在之前的版本中导入，现在可以安全地从你的 YAML 配置文件中移除。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/scop",rel:"noopener noreferrer",target:"_blank",children:"@scop"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68728",rel:"noopener noreferrer",target:"_blank",children:"#68728"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/huawei_lte.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Launch Library"}),`
`,(0,s.jsx)(r.p,{children:"Launch Library 集成中先前已弃用的 YAML 配置已被移除。"}),`
`,(0,s.jsx)(r.p,{children:"Launch Library 现在通过 UI 进行配置，任何现有的 YAML 配置已在之前的版本中导入，现在可以安全地从你的 YAML 配置文件中移除。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69008",rel:"noopener noreferrer",target:"_blank",children:"#69008"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/launch_library.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"LG webOS Smart TV"}),`
`,(0,s.jsx)(r.p,{children:"LG webOS Smart TV 集成中先前已弃用的 YAML 配置已被移除。"}),`
`,(0,s.jsx)(r.p,{children:"LG webOS Smart TV 现在通过 UI 进行配置，任何现有的 YAML 配置已在之前的版本中导入，现在可以安全地从你的 YAML 配置文件中移除。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/thecode",rel:"noopener noreferrer",target:"_blank",children:"@thecode"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69043",rel:"noopener noreferrer",target:"_blank",children:"#69043"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/webostv.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Mazda"}),`
`,(0,s.jsxs)(r.p,{children:["Mazda 服务 ",(0,s.jsx)(r.code,{children:"start_engine"}),"、",(0,s.jsx)(r.code,{children:"stop_engine"}),"、",(0,s.jsx)(r.code,{children:"turn_on_hazard_lights"})," 和 ",(0,s.jsx)(r.code,{children:"turn_off_hazard_lights"})," 已被弃用，并由按钮实体取代。请改用按钮实体。"]}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/bdr99",rel:"noopener noreferrer",target:"_blank",children:"@bdr99"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/67597",rel:"noopener noreferrer",target:"_blank",children:"#67597"}),"）（文档）"]}),`
`,(0,s.jsx)(r.hr,{}),`
`,(0,s.jsxs)(r.p,{children:["Mazda 服务 ",(0,s.jsx)(r.code,{children:"start_charging"})," 和 ",(0,s.jsx)(r.code,{children:"stop_charging"})," 已被弃用，并由一个充电开关实体取代。请改用开关实体。"]}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/bdr99",rel:"noopener noreferrer",target:"_blank",children:"@bdr99"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68025",rel:"noopener noreferrer",target:"_blank",children:"#68025"}),"）（文档）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Met.no"}),`
`,(0,s.jsx)(r.p,{children:"Met.no 集成中先前已弃用的 YAML 配置已被移除。"}),`
`,(0,s.jsx)(r.p,{children:"Met.no 现在通过 UI 进行配置，任何现有的 YAML 配置已在之前的版本中导入，现在可以安全地从你的 YAML 配置文件中移除。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69027",rel:"noopener noreferrer",target:"_blank",children:"#69027"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/met.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Modbus"}),`
`,(0,s.jsxs)(r.p,{children:["设置 ",(0,s.jsx)(r.code,{children:"reverse_order"})," 很久以来一直不被允许（或不起作用），现已被移除。"]}),`
`,(0,s.jsxs)(r.p,{children:["先前已弃用的 ",(0,s.jsx)(r.code,{children:"data_count"})," 已被移除。"]}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/janiversen",rel:"noopener noreferrer",target:"_blank",children:"@janiversen"})," - [#67236]）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/modbus.html",children:"文档"}),`）
`,(0,s.jsx)(r.a,{href:"https://github.com/janiversen",rel:"noopener noreferrer",target:"_blank",children:"@janiversen"}),": ",(0,s.jsx)(r.a,{href:"https://github.com/janiversen",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/janiversen"}),`
[#67236]: `,(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/67236",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/67236"})]}),`
`,(0,s.jsx)(r.hr,{}),`
`,(0,s.jsxs)(r.p,{children:["之前已弃用的数据类型 ",(0,s.jsx)(r.code,{children:"int"}),"、",(0,s.jsx)(r.code,{children:"uint"})," 和 ",(0,s.jsx)(r.code,{children:"float"})," 已被移除。"]}),`
`,(0,s.jsx)(r.p,{children:'对于使用非标准寄存器大小的设备，可以使用 "count" 来覆盖默认的寄存器数量。'}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/janiversen",rel:"noopener noreferrer",target:"_blank",children:"@janiversen"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/67268",rel:"noopener noreferrer",target:"_blank",children:"#67268"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/modbus.html",children:"文档"}),")"]}),`
`,(0,s.jsx)(r.hr,{}),`
`,(0,s.jsxs)(r.p,{children:["现在会根据配置的数据类型自动区分调用 ",(0,s.jsx)(r.code,{children:"write_register"}),`
和 `,(0,s.jsx)(r.code,{children:"write_registers"}),"（超过 16 位时使用 ",(0,s.jsx)(r.code,{children:"write_registers"}),"）。"]}),`
`,(0,s.jsxs)(r.p,{children:["不再支持 ",(0,s.jsx)(r.code,{children:"write_registers"}),"、",(0,s.jsx)(r.code,{children:"count=1"})," 的特殊情况。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/janiversen",rel:"noopener noreferrer",target:"_blank",children:"@janiversen"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/67268",rel:"noopener noreferrer",target:"_blank",children:"#67268"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/modbus.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"MySensors"}),`
`,(0,s.jsx)(r.p,{children:`MySensors 集成在一年前已迁移为通过 UI 进行配置。
通过 YAML 配置 MySensors 的方式已被弃用，并将在未来的 Home Assistant 版本中移除。`}),`
`,(0,s.jsx)(r.p,{children:"您现有的 YAML 配置早已被自动导入；因此可以安全地从您的 YAML 配置中移除。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/MartinHjelmare",rel:"noopener noreferrer",target:"_blank",children:"@MartinHjelmare"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68504",rel:"noopener noreferrer",target:"_blank",children:"#68504"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/mysensors.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Nanoleaf"}),`
`,(0,s.jsx)(r.p,{children:"Nanoleaf 集成之前已弃用的 YAML 配置已被移除。"}),`
`,(0,s.jsx)(r.p,{children:"Nanoleaf 现在通过 UI 进行配置，任何现有的 YAML 配置已在之前的版本中导入，现在可以安全地从您的 YAML 配置文件中移除。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69004",rel:"noopener noreferrer",target:"_blank",children:"#69004"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/nanoleaf.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Nest"}),`
`,(0,s.jsx)(r.p,{children:'旧版 Works with Nest API 的弃用被暂停，直到 SDM API OAuth 注册的问题得到解决（因此这是一项"取消破坏性"的变更）。'}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68715",rel:"noopener noreferrer",target:"_blank",children:"#68715"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/nest.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Pi-hole"}),`
`,(0,s.jsx)(r.p,{children:`用于显示 Core、Web 或 FTL 组件是否有可用更新的二进制传感器实体已被弃用，并将在
Home Assistant Core 2022.6 中移除。`}),`
`,(0,s.jsxs)(r.p,{children:["PI-Hole 集成现在提供 ",(0,s.jsx)(r.code,{children:"update"})," 实体来替代这些已弃用的实体。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/mib1185",rel:"noopener noreferrer",target:"_blank",children:"@mib1185"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68749",rel:"noopener noreferrer",target:"_blank",children:"#68749"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/pi_hole.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Plex Media Server"}),`
`,(0,s.jsx)(r.p,{children:"媒体浏览器中新增了对多个 Plex 媒体服务器的支持。"}),`
`,(0,s.jsx)(r.p,{children:"如果配置了多个 Plex 集成/服务器，使用媒体选择器添加 Plex 媒体项目的自动化和脚本可能需要更新。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/jjlawren",rel:"noopener noreferrer",target:"_blank",children:"@jjlawren"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68321",rel:"noopener noreferrer",target:"_blank",children:"#68321"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/plex.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Plugwise"}),`
`,(0,s.jsxs)(r.p,{children:["空调（climate）实体属性 ",(0,s.jsx)(r.code,{children:"selected_schema"})," 和 ",(0,s.jsx)(r.code,{children:"available_schemas"}),` 将在
未来的版本中移除。`]}),`
`,(0,s.jsxs)(r.p,{children:["本版本引入了 ",(0,s.jsx)(r.code,{children:"select"})," 平台，提供这些属性值以及切换日程的功能。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/CoMPaTech",rel:"noopener noreferrer",target:"_blank",children:"@CoMPaTech"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68303",rel:"noopener noreferrer",target:"_blank",children:"#68303"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/plugwise.html",children:"文档"}),")"]}),`
`,(0,s.jsx)(r.hr,{}),`
`,(0,s.jsxs)(r.p,{children:["连接到 OpenTherm 设备的本地室外温度传感器的命名已得到改进：",(0,s.jsx)(r.code,{children:"outdoor_air_temperature"}),"。"]}),`
`,(0,s.jsxs)(r.p,{children:["例如，",(0,s.jsx)(r.strong,{children:"原来的"})," ",(0,s.jsx)(r.code,{children:"sensor.opentherm_outdoor_temperature"}),` 现在显示为
`,(0,s.jsx)(r.code,{children:"sensor.opentherm_outdoor_air_temperature"}),"。"]}),`
`,(0,s.jsxs)(r.p,{children:["其他设备使用基于邮政编码的 ",(0,s.jsx)(r.code,{children:"outdoor_temperature"})," 的方式没有变化。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/CoMPaTech",rel:"noopener noreferrer",target:"_blank",children:"@CoMPaTech"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68303",rel:"noopener noreferrer",target:"_blank",children:"#68303"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/plugwise.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"PVOutput"}),`
`,(0,s.jsx)(r.p,{children:"PVOutput 集成之前已弃用的 YAML 配置已被移除。"}),`
`,(0,s.jsx)(r.p,{children:"PVOutput 现在通过 UI 进行配置，任何现有的 YAML 配置已在之前的版本中导入，现在可以安全地从您的 YAML 配置文件中移除。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/67162",rel:"noopener noreferrer",target:"_blank",children:"#67162"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/pvoutput.html",children:"文档"}),")"]}),`
`,(0,s.jsx)(r.hr,{}),`
`,(0,s.jsx)(r.p,{children:"PVOutput 传感器中所有之前已弃用的附加传感器属性现已被移除。所有这些属性现在都有各自专用的传感器。"}),`
`,(0,s.jsx)(r.p,{children:"这适用于以下 PVOutput 属性："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"energy_generation"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"power_generation"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"energy_consumption"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"power_consumption"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"efficiency"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"temperature"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"voltage"})}),`
`]}),`
`,(0,s.jsx)(r.p,{children:"如果您在自动化或脚本中依赖这些属性，则需要调整它们以改用新的独立传感器。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68481",rel:"noopener noreferrer",target:"_blank",children:"#68481"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/pvoutput.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Recorder"}),`
`,(0,s.jsx)(r.p,{children:"以下破坏性变更仅在您手动使用 Home Assistant Core 数据库或在自定义集成中使用它时才有影响；例如，在运行自定义查询或对数据库进行数据分析时。"}),`
`,(0,s.jsx)(r.hr,{}),`
`,(0,s.jsxs)(r.p,{children:["属性现在存储在 ",(0,s.jsx)(r.code,{children:"state_attributes"})," 表中，同一组属性只存储一次（多对一关系）。"]}),`
`,(0,s.jsx)(r.p,{children:"属性大约占数据库大小的 21%（如果排除统计数据则为 28%）。在几个被分析的生产实例中，属性中有 82-88% 是另一组属性的重复。预计此变更平均可将数据库大小减少约 13-16%。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68224",rel:"noopener noreferrer",target:"_blank",children:"#68224"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/recorder.html",children:"文档"}),")"]}),`
`,(0,s.jsx)(r.hr,{}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.code,{children:"domain"})," 列已从 ",(0,s.jsx)(r.code,{children:"states"})," 表中移除。该 domain 可以从 ",(0,s.jsx)(r.code,{children:"entity_id"})," 推导得出。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68404",rel:"noopener noreferrer",target:"_blank",children:"#68404"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/recorder.html",children:"文档"}),")"]}),`
`,(0,s.jsx)(r.hr,{}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.code,{children:"sun.sun"})," 实体的属性不再记录到数据库中。"]}),`
`,(0,s.jsxs)(r.p,{children:["由于历史数据可以从 ",(0,s.jsx)(r.code,{children:"astral"})," 库中推导而无需从数据库获取，因此决定从数据库中移除太阳属性，因为它经常在数据库中生成新的属性行。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68404",rel:"noopener noreferrer",target:"_blank",children:"#68404"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/recorder.html",children:"文档"}),")"]}),`
`,(0,s.jsx)(r.hr,{}),`
`,(0,s.jsx)(r.p,{children:"集成和平台现在可以向记录器（recorder）提供提示，以排除特定的实体状态属性不被记录。"}),`
`,(0,s.jsx)(r.p,{children:"这排除了那些几乎没有历史价值或为静态值的属性。这显著减少了存储的数据量。"}),`
`,(0,s.jsx)(r.p,{children:"以下属性不再被记录："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["所有实体：",(0,s.jsx)(r.code,{children:"attribution"})," 和 ",(0,s.jsx)(r.code,{children:"supported_features"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["摄像头：",(0,s.jsx)(r.code,{children:"token"})," 和 ",(0,s.jsx)(r.code,{children:"entity_picture"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["空调：",(0,s.jsx)(r.code,{children:"hvac_modes"}),"、",(0,s.jsx)(r.code,{children:"fan_modes"}),"、",(0,s.jsx)(r.code,{children:"swing_modes"}),"、",(0,s.jsx)(r.code,{children:"min_temp"}),"、",(0,s.jsx)(r.code,{children:"max_temp"}),"、",(0,s.jsx)(r.code,{children:"min_humidity"}),"、",(0,s.jsx)(r.code,{children:"max_humidity"}),"、",(0,s.jsx)(r.code,{children:"target_temp_step"})," 和 ",(0,s.jsx)(r.code,{children:"preset_modes"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["风扇：",(0,s.jsx)(r.code,{children:"preset_modes"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["灯：",(0,s.jsx)(r.code,{children:"color_modes"}),"、",(0,s.jsx)(r.code,{children:"min_mireds"}),"、",(0,s.jsx)(r.code,{children:"max_mireds"})," 和 ",(0,s.jsx)(r.code,{children:"effect_list"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["媒体播放器：",(0,s.jsx)(r.code,{children:"entity_picture_local"}),"、",(0,s.jsx)(r.code,{children:"source_list"}),"、",(0,s.jsx)(r.code,{children:"media_postition"})," 和 ",(0,s.jsx)(r.code,{children:"media_postition_updated_at"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["热水器：",(0,s.jsx)(r.code,{children:"operation_list"}),"、",(0,s.jsx)(r.code,{children:"min_temp"})," 和 ",(0,s.jsx)(r.code,{children:"max_temp"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["加湿器：",(0,s.jsx)(r.code,{children:"min_humidity"}),"、",(0,s.jsx)(r.code,{children:"max_humidity"})," 和 ",(0,s.jsx)(r.code,{children:"available_modes"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["数字（Number）：",(0,s.jsx)(r.code,{children:"min"}),"、",(0,s.jsx)(r.code,{children:"max"}),"、",(0,s.jsx)(r.code,{children:"step"})," 和 ",(0,s.jsx)(r.code,{children:"mode"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["选择（Select）：",(0,s.jsx)(r.code,{children:"options"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["警报器：",(0,s.jsx)(r.code,{children:"available_tones"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["吸尘器：",(0,s.jsx)(r.code,{children:"fan_speed_list"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["天气：",(0,s.jsx)(r.code,{children:"forecast"}),"。"]}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68404",rel:"noopener noreferrer",target:"_blank",children:"#68404"})," ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69155",rel:"noopener noreferrer",target:"_blank",children:"#69155"})," ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69156",rel:"noopener noreferrer",target:"_blank",children:"#69156"})," ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69158",rel:"noopener noreferrer",target:"_blank",children:"#69158"})," ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69159",rel:"noopener noreferrer",target:"_blank",children:"#69159"})," ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69165",rel:"noopener noreferrer",target:"_blank",children:"#69165"})," ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69192",rel:"noopener noreferrer",target:"_blank",children:"#69192"})," ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69193",rel:"noopener noreferrer",target:"_blank",children:"#69193"})," ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69194",rel:"noopener noreferrer",target:"_blank",children:"#69194"})," ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69195",rel:"noopener noreferrer",target:"_blank",children:"#69195"})," ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69196",rel:"noopener noreferrer",target:"_blank",children:"#69196"})," ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69199",rel:"noopener noreferrer",target:"_blank",children:"#69199"}),")"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69205",rel:"noopener noreferrer",target:"_blank",children:"#69205"})," ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69209",rel:"noopener noreferrer",target:"_blank",children:"#69209"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"RFXCOM RFXtrx"}),`
`,(0,s.jsx)(r.p,{children:"对设备的信号重复支持已被移除。RFXCOM 会根据协议在内部按需重复数据包。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/elupus",rel:"noopener noreferrer",target:"_blank",children:"@elupus"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/67675",rel:"noopener noreferrer",target:"_blank",children:"#67675"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/rfxtrx.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Sensibo"}),`
`,(0,s.jsx)(r.p,{children:"带有活动房间传感器（作为主要测量传感器）的 Sensibo Air 设备现在将从房间传感器获取温度和湿度。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/gjohansson-ST",rel:"noopener noreferrer",target:"_blank",children:"@gjohansson-ST"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/66949",rel:"noopener noreferrer",target:"_blank",children:"#66949"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/sensibo.html",children:"文档"}),")"]}),`
`,(0,s.jsx)(r.hr,{}),`
`,(0,s.jsx)(r.p,{children:"Sensibo 集成之前已弃用的 YAML 配置已被移除。"}),`
`,(0,s.jsx)(r.p,{children:"Sensibo 现在通过 UI 进行配置，任何现有的 YAML 配置已在之前的版本中导入，现在可以安全地从您的 YAML 配置文件中移除。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69028",rel:"noopener noreferrer",target:"_blank",children:"#69028"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/sensibo.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"SiteSage Emonitor"}),`
`,(0,s.jsxs)(r.p,{children:["Emonitor 的 ",(0,s.jsx)(r.code,{children:"avg_power"})," 和 ",(0,s.jsx)(r.code,{children:"max_power"})," 附加属性已被移除，现在拥有各自的传感器。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68479",rel:"noopener noreferrer",target:"_blank",children:"#68479"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/emonitor.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"SleepIQ"}),`
`,(0,s.jsx)(r.p,{children:"SleepIQ 集成中的睡眠号码软硬度传感器实体已被弃用，并将在未来的版本中移除。现已提供一个数字（number）实体，提供相同的信息，可以用来替代。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/mfugate1",rel:"noopener noreferrer",target:"_blank",children:"@mfugate1"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/65841",rel:"noopener noreferrer",target:"_blank",children:"#65841"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/sleepiq.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"SoChain"}),`
`,(0,s.jsx)(r.p,{children:"SoChain 集成已被禁用，其功能依赖于我们无法提供的旧版 Python 包。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68856",rel:"noopener noreferrer",target:"_blank",children:"#68856"}),") (文档)"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Solax"}),`
`,(0,s.jsx)(r.p,{children:"Solax 集成之前已弃用的 YAML 配置已被移除。"}),`
`,(0,s.jsx)(r.p,{children:"Solax 现在通过 UI 进行配置，任何现有的 YAML 配置已在之前的版本中导入，现在可以安全地从您的 YAML 配置文件中移除。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69003",rel:"noopener noreferrer",target:"_blank",children:"#69003"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/solax.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Sonos"}),`
`,(0,s.jsx)(r.p,{children:'Sonos 设备的"来源"下拉列表中不再包含收藏项。它们已被移至媒体浏览器，并且也可以在自动化/脚本编辑器中通过媒体选择器（即"播放媒体"）使用。'}),`
`,(0,s.jsx)(r.p,{children:'可选择的"来源"下拉列表现在仅限于静态输入，例如电视和线路输入（line-in）来源。'}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.code,{children:"media_player.select_source"})," 服务调用将继续接受收藏名称。这一兼容性功能可能会在未来的版本中移除，但目前没有移除的计划。"]}),`
`,(0,s.jsx)(r.p,{children:"进行此更改是为了尽量减少对数据库的写入。每次修改收藏项都会为每个 Sonos 设备重写数据库中完整的收藏列表。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/jjlawren",rel:"noopener noreferrer",target:"_blank",children:"@jjlawren"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/67931",rel:"noopener noreferrer",target:"_blank",children:"#67931"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/sonos.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Supervisor"}),`
`,(0,s.jsx)(r.p,{children:"Supervisor 集成中用于显示 Home Assistant OS 和附加组件是否有可用更新的二进制传感器实体已被弃用，并将在 Home Assistant 2022.6 中移除。"}),`
`,(0,s.jsxs)(r.p,{children:["Supervisor 集成现在提供 ",(0,s.jsx)(r.code,{children:"update"})," 实体来替代这些已弃用的实体。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/ludeeus",rel:"noopener noreferrer",target:"_blank",children:"@ludeeus"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68475",rel:"noopener noreferrer",target:"_blank",children:"#68475"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/hassio.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"SwitchBot"}),`
`,(0,s.jsx)(r.p,{children:"SwitchBot 集成之前已弃用的 YAML 配置已被移除。"}),`
`,(0,s.jsx)(r.p,{children:"SwitchBot 现在通过 UI 进行配置，任何现有的 YAML 配置已在之前的版本中导入，现在可以安全地从您的 YAML 配置文件中移除。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69002",rel:"noopener noreferrer",target:"_blank",children:"#69002"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/switchbot.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Synology DSM"}),`
`,(0,s.jsx)(r.p,{children:`用于显示 Synology DSM 固件是否有可用更新的二进制传感器实体已被弃用，并将在
Home Assistant Core 2022.6 中移除。`}),`
`,(0,s.jsxs)(r.p,{children:["Synology DSM 集成现在提供一个 ",(0,s.jsx)(r.code,{children:"update"})," 实体来替代这个已弃用的实体。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/mib1185",rel:"noopener noreferrer",target:"_blank",children:"@mib1185"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68664",rel:"noopener noreferrer",target:"_blank",children:"#68664"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/synology_dsm.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Tankerkoenig"}),`
`,(0,s.jsx)(r.p,{children:"Tankerkoenig 集成已迁移为通过 UI 进行配置。通过 YAML 配置 Tankerkoenig 的方式已被弃用，并将在未来的 Home Assistant 版本中移除。"}),`
`,(0,s.jsx)(r.p,{children:"您现有的 YAML 配置会在升级到此版本时自动导入；因此升级后可以安全地从您的 YAML 配置中移除。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/mib1185",rel:"noopener noreferrer",target:"_blank",children:"@mib1185"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68386",rel:"noopener noreferrer",target:"_blank",children:"#68386"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/tankerkoenig.html",children:"文档"}),")"]}),`
`,(0,s.jsx)(r.hr,{}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.code,{children:"is_open"})," 属性已从所有实体中移除，现在作为独立的传感器公开。"]}),`
`,(0,s.jsx)(r.p,{children:"如果您有依赖此属性的自动化或脚本，则需要针对此变更进行调整。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/mib1185",rel:"noopener noreferrer",target:"_blank",children:"@mib1185"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68925",rel:"noopener noreferrer",target:"_blank",children:"#68925"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/tankerkoenig.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Template"}),`
`,(0,s.jsxs)(r.p,{children:["带有开启或关闭延迟的模板二进制传感器，以及基于触发器的二进制传感器，现在在 Home Assistant Core 启动时会初始化为上一次的状态，而不是 ",(0,s.jsx)(r.code,{children:"unknown"}),"。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/67546",rel:"noopener noreferrer",target:"_blank",children:"#67546"})," ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/67546",rel:"noopener noreferrer",target:"_blank",children:"#67546"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/template.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Tesla Powerwall"}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.code,{children:"powerwall"})," 即时电表传感器上的 ",(0,s.jsx)(r.code,{children:"frequency"}),"、",(0,s.jsx)(r.code,{children:"current"})," 和 ",(0,s.jsx)(r.code,{children:"voltage"})," 属性现在成为独立的实体。"]}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.code,{children:"is_active"})," 属性已被移除，因为它已经可以从读数中推导得出。由于这些传感器会产生大量的状态变化，新传感器默认未启用。可以在 UI 中启用它们。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68345",rel:"noopener noreferrer",target:"_blank",children:"#68345"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/powerwall.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Trafikverket Train"}),`
`,(0,s.jsx)(r.p,{children:"Trafikverket Train 集成已迁移为通过 UI 进行配置。通过 YAML 配置 Trafikverket Train 的方式已被弃用，并将在未来的 Home Assistant 版本中移除。"}),`
`,(0,s.jsx)(r.p,{children:"您现有的 YAML 配置会在升级到此版本时自动导入；因此升级后可以安全地从您的 YAML 配置中移除。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/gjohansson-ST",rel:"noopener noreferrer",target:"_blank",children:"@gjohansson-ST"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/65182",rel:"noopener noreferrer",target:"_blank",children:"#65182"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/trafikverket_train.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Trafikverket Weather Station"}),`
`,(0,s.jsx)(r.p,{children:"Trafikverket Weather Station 集成之前已弃用的 YAML 配置已被移除。"}),`
`,(0,s.jsx)(r.p,{children:"Trafikverket Weather Station 现在通过 UI 进行配置，任何现有的 YAML 配置已在之前的版本中导入，现在可以安全地从您的 YAML 配置文件中移除。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/tkdrob",rel:"noopener noreferrer",target:"_blank",children:"@tkdrob"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68336",rel:"noopener noreferrer",target:"_blank",children:"#68336"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/trafikverket_weatherstation.html",children:"文档"}),")"]}),`
`,(0,s.jsx)(r.hr,{}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"测量时间的属性现在是一个规范的 ISO 格式字符串。"}),`
`,(0,s.jsx)(r.li,{children:"available 属性已被移除，当不可用时，实体会将其状态设置为不可用（unavailable）。"}),`
`]}),`
`,(0,s.jsx)(r.p,{children:"任何依赖这些属性的自动化或脚本都必须更新以反映这些变更。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/gjohansson-ST",rel:"noopener noreferrer",target:"_blank",children:"@gjohansson-ST"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/65233",rel:"noopener noreferrer",target:"_blank",children:"#65233"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/trafikverket_weatherstation.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"UniFi Protect"}),`
`,(0,s.jsx)(r.p,{children:"Unifi Protect 的最后触发（last tripped）属性现在是独立的时间戳传感器。为了尽量减少状态机和数据库中存储的数据量，这些传感器默认未启用。新传感器可以在 UI 中启用。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68347",rel:"noopener noreferrer",target:"_blank",children:"#68347"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/awair.html",children:"文档"}),")"]}),`
`,(0,s.jsx)(r.hr,{}),`
`,(0,s.jsx)(r.p,{children:"UniFi Protect 隐私模式开关现在被标记为配置实体。这意味着这些开关不再自动暴露或显示在自动生成的 Lovelace 仪表盘、Google Assistant、Alexa 或 HomeKit 上。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68954",rel:"noopener noreferrer",target:"_blank",children:"#68954"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/unifiprotect.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"UptimeRobot"}),`
`,(0,s.jsx)(r.p,{children:"此集成现在提供一个开关实体，可让您暂停/恢复对监视器的监控。"}),`
`,(0,s.jsx)(r.p,{children:'因此，您需要使用"主"（main）UptimeRobot API 密钥；如果您之前使用的是该密钥，则无需进行任何操作，但如果您使用的是只读 API 或特定于监视器的 API 密钥，集成会在首次启动时要求您重新授权。'}),`
`,(0,s.jsxs)(r.p,{children:[`要获取您的 API 密钥，请前往
UptimeRobot 网站上的 `,(0,s.jsx)(r.a,{href:"https://uptimerobot.com/dashboard#mySettings",rel:"noopener noreferrer",target:"_blank",children:"My Settings"}),"，在页面底部您会找到您的密钥。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/chemelli74",rel:"noopener noreferrer",target:"_blank",children:"@chemelli74"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68224",rel:"noopener noreferrer",target:"_blank",children:"#68224"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/uptimerobot.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Utility Meter"}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.code,{children:"utility_meter"})," 费率选择器实体现在是标准的 select 实体，entity_id 为 ",(0,s.jsx)(r.code,{children:"select.X"}),"，而不是 entity_id 为 ",(0,s.jsx)(r.code,{children:"utility_meter.X"})," 的自定义实体。"]}),`
`,(0,s.jsx)(r.p,{children:"此外："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["带参数 ",(0,s.jsx)(r.code,{children:"tariff"})," 的服务调用 ",(0,s.jsx)(r.code,{children:"utility_meter.select_tariff"})," 已被弃用，建议改用带参数 ",(0,s.jsx)(r.code,{children:"option"})," 的服务调用 ",(0,s.jsx)(r.code,{children:"select.select_option"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["服务调用 ",(0,s.jsx)(r.code,{children:"utility_meter.next_tariff"})," 已被弃用，且没有替代方案。"]}),`
`]}),`
`,(0,s.jsx)(r.p,{children:"在 Home Assistant Core 2022.7 版本之前保持向后兼容："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["已弃用的 ",(0,s.jsx)(r.code,{children:"utility_meter.X"})," 实体仍然可用。"]}),`
`,(0,s.jsxs)(r.li,{children:["服务调用 ",(0,s.jsx)(r.code,{children:"utility_meter.select_tariff"})," 仍然适用于 ",(0,s.jsx)(r.code,{children:"utility_meter.X"})," 实体，但调用时会记录警告。"]}),`
`,(0,s.jsxs)(r.li,{children:["服务调用 ",(0,s.jsx)(r.code,{children:"utility_meter.next_tariff"})," 仍然适用于 ",(0,s.jsx)(r.code,{children:"utility_meter.X"})," 实体，但调用时会记录警告。"]}),`
`]}),`
`,(0,s.jsx)(r.p,{children:"在 Home Assistant Core 2022.7 版本中："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["已弃用的 ",(0,s.jsx)(r.code,{children:"utility_meter.X"})," 实体将不再可用。"]}),`
`,(0,s.jsxs)(r.li,{children:["服务调用 ",(0,s.jsx)(r.code,{children:"utility_meter.select_tariff"})," 将被移除。"]}),`
`,(0,s.jsxs)(r.li,{children:["服务调用 ",(0,s.jsx)(r.code,{children:"utility_meter.next_tariff"})," 将被移除。"]}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/dgomes",rel:"noopener noreferrer",target:"_blank",children:"@dgomes"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/55690",rel:"noopener noreferrer",target:"_blank",children:"#55690"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/utility_meter.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Version"}),`
`,(0,s.jsx)(r.p,{children:"Version 集成之前已弃用的 YAML 配置已被移除。"}),`
`,(0,s.jsx)(r.p,{children:"Version 现在通过 UI 进行配置，任何现有的 YAML 配置已在之前的版本中导入，现在可以安全地从您的 YAML 配置文件中移除。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69010",rel:"noopener noreferrer",target:"_blank",children:"#69010"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/version.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Whois"}),`
`,(0,s.jsx)(r.p,{children:"Whois 集成之前已弃用的 YAML 配置已被移除。"}),`
`,(0,s.jsx)(r.p,{children:"Whois 现在通过 UI 进行配置，任何现有的 YAML 配置已在之前的版本中导入，现在可以安全地从您的 YAML 配置文件中移除。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/67163",rel:"noopener noreferrer",target:"_blank",children:"#67163"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/whois.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"WLED"}),`
`,(0,s.jsxs)(r.p,{children:["WLED 的固件更新 ",(0,s.jsx)(r.code,{children:"binary_sensor"})," 和 ",(0,s.jsx)(r.code,{children:"button"})," 实体已被弃用，并将在 Home Assistant 2022.6 中移除。"]}),`
`,(0,s.jsxs)(r.p,{children:["取而代之的是，WLED 集成现在提供一个全新的 ",(0,s.jsx)(r.code,{children:"update"})," 实体，替代这些实体提供的功能（并提供更多功能）。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68454",rel:"noopener noreferrer",target:"_blank",children:"#68454"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/wled.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Yale Smart Alarm"}),`
`,(0,s.jsx)(r.p,{children:"Yale Smart Alarm 集成之前已弃用的 YAML 配置已被移除。"}),`
`,(0,s.jsx)(r.p,{children:"Yale Smart Alarm 现在通过 UI 进行配置，任何现有的 YAML 配置已在之前的版本中导入，现在可以安全地从您的 YAML 配置文件中移除。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69025",rel:"noopener noreferrer",target:"_blank",children:"#69025"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/yale_smart_alarm.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Yamaha Music Cast"}),`
`,(0,s.jsx)(r.p,{children:"Yamaha Music Cast 集成之前已弃用的 YAML 配置已被移除。"}),`
`,(0,s.jsx)(r.p,{children:"Yamaha Music Cast 现在通过 UI 进行配置，任何现有的 YAML 配置已在之前的版本中导入，现在可以安全地从您的 YAML 配置文件中移除。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69033",rel:"noopener noreferrer",target:"_blank",children:"#69033"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/yamaha_musiccast.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Z-Wave JS"}),`
`,(0,s.jsxs)(r.p,{children:["当相应的驱动程序值缺失时，Z-Wave JS 警报器实体现在将返回 ",(0,s.jsx)(r.code,{children:"unknown"})," 作为状态。"]}),`
`,(0,s.jsxs)(r.p,{children:["以前在这些情况下状态默认为 ",(0,s.jsx)(r.code,{children:"off"}),"。您可能需要在依赖 Z-Wave JS 警报器实体状态的自动化和脚本中考虑这一点。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/MartinHjelmare",rel:"noopener noreferrer",target:"_blank",children:"@MartinHjelmare"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/67172",rel:"noopener noreferrer",target:"_blank",children:"#67172"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/zwave_js.html",children:"文档"}),")"]}),`
`,(0,s.jsx)(r.hr,{}),`
`,(0,s.jsx)(r.p,{children:'Inovelli LZW36 风扇控制器在特定百分比下的风扇速度选择发生了变化。将百分比设置为 1% 将不再启用"微风"（breeze）模式；该功能改为通过预设（preset）访问。'}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/mkowalchuk",rel:"noopener noreferrer",target:"_blank",children:"@mkowalchuk"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/60947",rel:"noopener noreferrer",target:"_blank",children:"#60947"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/zwave_js.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"告别以下贡献者",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#告别以下贡献者",children:"#"}),"告别以下贡献者"]}),`
`,(0,s.jsx)(r.p,{children:"以下 GPIO 集成此前已被弃用，现已被移除。"}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"BeagleBone Black GPIO"}),`
`,(0,s.jsx)(r.li,{children:"BH1750"}),`
`,(0,s.jsx)(r.li,{children:"Blinkt!"}),`
`,(0,s.jsx)(r.li,{children:"BMP280 Environmental Sensor"}),`
`,(0,s.jsx)(r.li,{children:"Bosch BME280 Environmental Sensor"}),`
`,(0,s.jsx)(r.li,{children:"Bosch BME680 Environmental Sensor"}),`
`,(0,s.jsx)(r.li,{children:"DHT Sensor"}),`
`,(0,s.jsx)(r.li,{children:"Enviro pHAT"}),`
`,(0,s.jsx)(r.li,{children:"HTU21D(F) Sensor"}),`
`,(0,s.jsx)(r.li,{children:"MCP23017 I/O Expander"}),`
`,(0,s.jsx)(r.li,{children:"MH-Z19 CO2 Sensor"}),`
`,(0,s.jsx)(r.li,{children:"Orange Pi GPIO"}),`
`,(0,s.jsx)(r.li,{children:"PCAL9535A I/O Expander"}),`
`,(0,s.jsx)(r.li,{children:"pi4ioe5v9xxxx IO Expander"}),`
`,(0,s.jsx)(r.li,{children:"PiFace Digital I/O (PFIO)"}),`
`,(0,s.jsx)(r.li,{children:"Piglow"}),`
`,(0,s.jsx)(r.li,{children:"pigpio Daemon PWM LED"}),`
`,(0,s.jsx)(r.li,{children:"Raspberry Pi RF"}),`
`,(0,s.jsx)(r.li,{children:"Raspihats"}),`
`,(0,s.jsx)(r.li,{children:"Sense HAT"}),`
`,(0,s.jsx)(r.li,{children:"Sensirion SHT31"}),`
`,(0,s.jsx)(r.li,{children:"Time of Flight"}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:["有关移除 GPIO 集成的更多信息，请参阅",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/architecture/blob/master/adr/0019-GPIO.md",rel:"noopener noreferrer",target:"_blank",children:"架构决策记录 0019"}),"。"]}),`
`,(0,s.jsx)(r.p,{children:"以下集成自本版本起也不再可用："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:"Apple Push Notification Service (APNS)"}),` 已被移除。这不会影响我们的移动应用！
(`,(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/67158",rel:"noopener noreferrer",target:"_blank",children:"#67158"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:"Media Player Classic Home Cinema (MPC-HC)"}),`，该集成使用网页抓取，这已不再被允许。
(`,(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/67189",rel:"noopener noreferrer",target:"_blank",children:"#67189"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:"OpenZWave"}),"，此前已被弃用，现已被移除。请改用 ",(0,s.jsx)(r.a,{href:"/integrations/zwave_js",children:"Z-Wave JS"}),`。
(`,(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68054",rel:"noopener noreferrer",target:"_blank",children:"#68054"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:"SmartHab"}),` 已被移除。其背后的公司已经关闭。
(`,(0,s.jsx)(r.a,{href:"https://github.com/outadoc",rel:"noopener noreferrer",target:"_blank",children:"@outadoc"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/67874",rel:"noopener noreferrer",target:"_blank",children:"#67874"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:"Z-Wave"}),"（旧的 ",(0,s.jsx)(r.code,{children:"zwave"})," 集成），此前已被弃用，现已被移除。请改用 ",(0,s.jsx)(r.a,{href:"/integrations/zwave_js",children:"Z-Wave JS"}),`。
(`,(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/67221",rel:"noopener noreferrer",target:"_blank",children:"#67221"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"所有变更",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#所有变更",children:"#"}),"所有变更"]}),`
`,(0,s.jsxs)(r.p,{children:["当然，本版本还包含更多内容。您可以在此处找到所有变更的列表：",(0,s.jsx)(r.a,{href:"/home-assistant/changelogs/core-2022.4.html",children:"Home Assistant Core 2022.4 完整更新日志"})]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...t.R(),...e.components};return r?(0,s.jsx)(r,{...e,children:(0,s.jsx)(i,{...e})}):i(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2022-04-06-release-20224.md"]={toc:[{id:"再见-lovelace你好仪表盘",text:"再见 Lovelace，你好仪表盘",depth:2},{id:"隐藏实体",text:"隐藏实体",depth:2},{id:"现已在-ui-中可用分组",text:"现已在 UI 中可用：分组！",depth:2},{id:"switch-as-x",text:"Switch as X",depth:2},{id:"更多辅助元素现可通过-ui-使用",text:"更多辅助元素现可通过 UI 使用",depth:2},{id:"介绍更新实体",text:"介绍更新实体",depth:2},{id:"home-assistant-core-和-container-安装方式的备份",text:"Home Assistant Core 和 Container 安装方式的备份",depth:2},{id:"测试你的自动化条件",text:"测试你的自动化条件",depth:2},{id:"地理位置区域现在有状态了",text:"地理位置区域现在有状态了！",depth:2},{id:"调整传感器的测量单位",text:"调整传感器的测量单位",depth:2},{id:"调整长期统计数据",text:"调整长期统计数据",depth:2},{id:"优化性能",text:"优化性能",depth:2},{id:"前端-ui-性能",text:"前端 UI 性能",depth:3},{id:"数据库性能",text:"数据库性能",depth:3},{id:"全新和更新的选择器",text:"全新和更新的选择器！",depth:2},{id:"触发器上的变量",text:"触发器上的变量",depth:2},{id:"其他值得关注的变更",text:"其他值得关注的变更",depth:2},{id:"新集成",text:"新集成",depth:2},{id:"现在可以通过-ui-设置的集成",text:"现在可以通过 UI 设置的集成",depth:2},{id:"release-202241---4-月-7-日",text:"Release 2022.4.1 - 4 月 7 日",depth:2},{id:"release-202242---4-月-11-日",text:"Release 2022.4.2 - 4 月 11 日",depth:2},{id:"release-202243---4-月-12-日",text:"Release 2022.4.3 - 4 月 12 日",depth:2},{id:"release-202244---4-月-14-日",text:"Release 2022.4.4 - 4 月 14 日",depth:2},{id:"202245-版本---4-月-16-日",text:"2022.4.5 版本 - 4 月 16 日",depth:2},{id:"202246-版本---4-月-20-日",text:"2022.4.6 版本 - 4 月 20 日",depth:2},{id:"202247-版本---4-月-24-日",text:"2022.4.7 版本 - 4 月 24 日",depth:2},{id:"需要帮助加入社区",text:"需要帮助？加入社区！",depth:2},{id:"不向后兼容的变更",text:"不向后兼容的变更",depth:2},{id:"告别以下贡献者",text:"告别以下贡献者",depth:2},{id:"所有变更",text:"所有变更",depth:2}],title:"2022.4: Groups! Groups! Groups!",headingTitle:"2022.4: Groups! Groups! Groups!",frontmatter:{title:"2022.4: Groups! Groups! Groups!",description:"欢迎新的辅助元素加入 UI，包括分组！为有身份危机的开关提供辅助元素，还有更新、备份、性能改进等更多内容！ 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"欢迎新的辅助元素加入 UI，包括分组！为有身份危机的开关提供辅助元素，还有更新、备份、性能改进等更多内容！ 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},n.d(r,{},{default:l})}}]);