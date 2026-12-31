"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["kq"],{Op(e,r,n){n.N(r);var s=n.r("X1"),t=n.r("l");function i(e){let r={a:"a",br:"br",code:"code",del:"del",details:"details",em:"em",h1:"h1",h2:"h2",hr:"hr",img:"img",li:"li","lite-youtube":"lite-youtube",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...t.R(),...e.components},n=r["lite-youtube"];return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(r.h1,{id:"20233-dialogs",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#20233-dialogs",children:"#"}),"2023.3: Dialogs!"]}),`
`,(0,s.jsx)(r.p,{children:(0,s.jsx)(r.a,{href:"/home-assistant/integrations/#version/2023.3",children:(0,s.jsx)(r.img,{src:"/home-assistant/images/blog/2023-03/social.png",style:{border:"0",boxShadow:"none"}})})}),`
`,(0,s.jsx)(r.p,{children:"Home Assistant Core 2023.3！🎉"}),`
`,(0,s.jsx)(r.p,{children:"二月是个短暂的月份，发布周期也因此缩短，但是……这并没有阻止大家为这个版本塞入众多出色的改进！"}),`
`,(0,s.jsx)(r.p,{children:'正如本次发布的标题最贴切地概括的那样，这个版本的大多数功能都体现在对话框中。新的对话框、重新设计样式的对话框、出现在对话框中的新功能，以及你可以与 Assist 进行的各种新对话。这些发布说明中到处都是"对话框"！'}),`
`,(0,s.jsx)(r.p,{children:"除了对话框之外，本次发布还带来了三个新的集成、对 Thread 和 Matter 的更新，以及一系列相当令人印象深刻的其他值得关注的改动。"}),`
`,(0,s.jsx)(r.p,{children:"我在这个版本中最喜欢的，无疑是全新的重启对话框。它带来了合理的选择、更少的导航步骤，而且看起来非常利落！我是发自内心地喜欢并享受这个成果。🤩"}),`
`,(0,s.jsx)(r.p,{children:"享受这个版本吧！"}),`
`,(0,s.jsx)(r.p,{children:"../Frenck"}),`
`,`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#restarting-home-assistant",children:"重启 Home Assistant"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#asking-assist-for-the-current-state-of-things",children:"向 Assist 询问事物的当前状态"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#cleaner-entity-information-dialogs",children:"更简洁的实体信息对话框"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#new-dialogs-for-lights-switches-and-siren-entities",children:"灯、开关和警报器实体的新对话框"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#sensor-display-precision",children:"传感器显示精度"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#new-create-automation-dialog",children:"新的创建自动化对话框"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#thread--matter",children:"Thread & Matter"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#python-311-support",children:"Python 3.11 支持"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#other-noteworthy-changes",children:"其他值得关注的改动"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#new-integrations",children:"新集成"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#release-202331---march-2",children:"2023.3.1 版本 - 3月2日"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#release-202332---march-8",children:"2023.3.2 版本 - 3月8日"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#release-202333---march-9",children:"2023.3.3 版本 - 3月9日"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#release-202334---march-13",children:"2023.3.4 版本 - 3月13日"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#release-202335---march-16",children:"2023.3.5 版本 - 3月16日"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#release-202336---march-22",children:"2023.3.6 版本 - 3月22日"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#need-help-join-the-community",children:"需要帮助？加入社区！"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#backward-incompatible-changes",children:"向后不兼容的改动"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#all-changes",children:"所有改动"})}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:["别忘了在 2023 年 3 月 1 日 12:00 PST / 21:00 CET ",(0,s.jsx)(r.a,{href:"https://www.youtube.com/watch?v=3UaLAhG9Brc",rel:"noopener noreferrer",target:"_blank",children:"参加我们在 YouTube 上的发布派对直播"}),"！"]}),`
`,(0,s.jsx)(r.p,{children:(0,s.jsx)(n,{videoid:"3UaLAhG9Brc",videotitle:"Home Assistant 2023.2 Release Party"})}),`
`,(0,s.jsxs)(r.h2,{id:"重启-home-assistant",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重启-home-assistant",children:"#"}),"重启 Home Assistant"]}),`
`,(0,s.jsx)(r.p,{children:'自从我们开始重新设计菜单结构（一年多以前）以来，如何"重启" Home Assistant 一直是社区中讨论的话题。Home Assistant 可以重启、重新加载、重新引导和关闭电源；很快大家就搞不清楚该在什么时候使用哪一个了。'}),`
`,(0,s.jsxs)(r.p,{children:["我们想出了一个解决方案，其灵感来自经典的 Windows XP 电脑关机界面。",(0,s.jsx)(r.a,{href:"https://github.com/matthiasdebaat",rel:"noopener noreferrer",target:"_blank",children:"@matthiasdebaat"})," 制作了 UX 设计，并由 ",(0,s.jsx)(r.a,{href:"https://github.com/piitaya",rel:"noopener noreferrer",target:"_blank",children:"@piitaya"})," 加以实现，希望这能让这一切变得更好、更清晰。"]}),`
`,(0,s.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2023-03/restart-home-assistant.png",alt:"Screenshot showing the new restart dialog of Home Assistant that provides a guidance on what action to take."}),`
`,(0,s.jsx)(r.p,{children:'很棒，对吧？🤩 全新的是所显示的第一项："快速重新加载"。快速重新加载会调用你系统中所有支持即时重新加载 YAML 配置的活跃集成 🚀。'}),`
`,(0,s.jsxs)(r.p,{children:["这意味着在开发者工具的 YAML 标签页下单独列为可重新加载的所有集成都会被同时重新加载！此外，",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," 还将快速重新加载制作为 ",(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/developer_call_service/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/developer_call_service.svg",alt:"Open service in your Home Assistant instance."})}),"，这样你就可以在自动化中使用它了。"]}),`
`,(0,s.jsx)(r.p,{children:"最后，还有一个更容易找到它的地方；设置屏幕右上角的三点溢出菜单中也添加了重启选项。"}),`
`,(0,s.jsxs)(r.h2,{id:"向-assist-询问事物的当前状态",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#向-assist-询问事物的当前状态",children:"#"}),"向 Assist 询问事物的当前状态"]}),`
`,(0,s.jsx)(r.p,{children:"本次发布更新了 Assist，使其能够询问家中各种事物的状态。例如："}),`
`,(0,s.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2023-03/ask-assist-for-states.png",alt:"Screenshot showing the assist conversation dialog demonstrating new intents to get the state of things in your home."}),`
`,(0,s.jsx)(r.p,{children:"新增了针对三种类型问题的意图："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[`询问单个实体的状态：
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.em,{children:'"室外温度是多少？"'})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.em,{children:'"前门锁上了吗？"'})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.em,{children:'"办公室的耗电量是多少？"'})}),`
`]}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[`"任意"或"所有"类的问题：
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.em,{children:'"卧室里有灯开着吗？"'})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.em,{children:'"厨房的窗户都关上了吗？"'})}),`
`]}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[`"多少"或"哪些"类的问题：
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.em,{children:'"办公室里有多少盏灯开着？"'})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.em,{children:'"哪些门是开着的？"'})}),`
`]}),`
`]}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:["感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/synesthesiam",rel:"noopener noreferrer",target:"_blank",children:"@synesthesiam"})," 实现了这一功能，也感谢各位语言负责人和贡献者帮助为所有这些[意图]提供翻译！❤️"]}),`
`,(0,s.jsxs)(r.p,{children:["想帮忙为你的语言添加对这些意图的支持吗？请行动起来！详情请阅读",(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/docs/voice/intent-recognition/contributing",rel:"noopener noreferrer",target:"_blank",children:"在我们的文档中贡献句子"}),"。"]}),`
`,(0,s.jsxs)(r.h2,{id:"更简洁的实体信息对话框",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更简洁的实体信息对话框",children:"#"}),"更简洁的实体信息对话框"]}),`
`,(0,s.jsx)(r.p,{children:"实体信息对话框（也称为更多信息对话框）在本次发布中获得了一些不错的改进。"}),`
`,(0,s.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2023-03/new-entity-dialog.png",alt:"Screenshot showing the new entity information dialogs, highlighting the top bar changes."}),`
`,(0,s.jsx)(r.p,{children:'"信息"、"历史"、"设置"和"相关"标签页已被移除，这让对话框的外观更加简洁。右上角添加了设置和历史的图标来替代这些标签页。新的三点溢出菜单可以调出相关实体信息，并提供指向提供此实体的设备的设备仪表盘的直接链接。'}),`
`,(0,s.jsxs)(r.p,{children:["干得漂亮，",(0,s.jsx)(r.a,{href:"https://github.com/matthiasdebaat",rel:"noopener noreferrer",target:"_blank",children:"@matthiasdebaat"})," 和 ",(0,s.jsx)(r.a,{href:"https://github.com/piitaya",rel:"noopener noreferrer",target:"_blank",children:"@piitaya"}),"！"]}),`
`,(0,s.jsxs)(r.h2,{id:"灯开关和警报器实体的新对话框",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯开关和警报器实体的新对话框",children:"#"}),"灯、开关和警报器实体的新对话框"]}),`
`,(0,s.jsxs)(r.p,{children:["关于本次发布的更多信息对话框，还有更多可说的。",(0,s.jsx)(r.a,{href:"https://github.com/matthiasdebaat",rel:"noopener noreferrer",target:"_blank",children:"@matthiasdebaat"})," 和 ",(0,s.jsx)(r.a,{href:"https://github.com/piitaya",rel:"noopener noreferrer",target:"_blank",children:"@piitaya"})," 一直在完善",(0,s.jsx)(r.a,{href:"https://www.youtube.com/live/D936T1Ze8-4?feature=share&t=5193",rel:"noopener noreferrer",target:"_blank",children:"在 2022 年 State of the Open Home 期间"}),"分享的设计。本次发布带来了对灯、开关和警报器实体对话框的首批全面改版。"]}),`
`,(0,s.jsx)(r.img,{className:"no-shadow",style:{paddingRight:"24px"},src:"/home-assistant/images/blog/2023-03/new-light-switch-more-info-dialog.png",alt:"Screenshots showing the new entity more-info dialogs for a light, a switch and a switch with an assumed state."}),`
`,(0,s.jsx)(r.p,{children:"新的对话框美观而简洁。新的滑块和按钮在桌面端和移动端上的表现都极为出色。对于亮度滑块，你可以将其一直拖到底而不会关闭灯，从而可以将灯调暗到最低点。"}),`
`,(0,s.jsx)(r.p,{children:"对于灯，用于开/关、颜色（色温）和效果的额外控件会显示在滑块正下方。在右上角，你会看到我们在上一段中讨论的更简洁外观所附带的新控件。"}),`
`,(0,s.jsxs)(r.h2,{id:"传感器显示精度",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器显示精度",children:"#"}),"传感器显示精度"]}),`
`,(0,s.jsx)(r.p,{children:"有一个传感器的数值小数位太多？想让它在显示时四舍五入到一位小数，甚至不带小数？"}),`
`,(0,s.jsxs)(r.p,{children:["只需",(0,s.jsx)(r.del,{children:"创建一个模板传感器"}),"直接在 UI 中修改即可！"]}),`
`,(0,s.jsx)(r.p,{children:(0,s.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2023-03/entity-precision.png",alt:`Screenshot showing you can now set the numerical
precision of a sensor entity value shown in the UI from the entity settings dialog.`})}),`
`,(0,s.jsxs)(r.p,{children:["感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," 构建了这一功能！"]}),`
`,(0,s.jsx)(r.p,{children:"这一功能还扩展到了集成：集成现在可以提供更精确的值，同时建议默认以较低的精度显示。这样，如果你不喜欢默认设置，就可以自行更改。"}),`
`,(0,s.jsxs)(r.p,{children:["在编写模板时，你也可以利用已配置的精度，因为 ",(0,s.jsx)(r.code,{children:"states()"})," 函数已进行了扩展，可在这方面提供帮助。更多信息请参阅",(0,s.jsx)(r.a,{href:"/home-assistant/docs/templating/index.html#formatting-sensor-states",children:"模板文档中关于格式化传感器状态的内容"}),"。"]}),`
`,(0,s.jsxs)(r.h2,{id:"全新的创建自动化对话框",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#全新的创建自动化对话框",children:"#"}),"全新的创建自动化对话框"]}),`
`,(0,s.jsxs)(r.p,{children:["让我们在这个版本中继续对话框的主题！",(0,s.jsx)(r.a,{href:"https://github.com/piitaya",rel:"noopener noreferrer",target:"_blank",children:"@piitaya"})," 也为创建新自动化时出现的对话框进行了焕新！"]}),`
`,(0,s.jsx)(r.p,{children:"你现在可以快速找到并选择一个用于自动化的蓝图，或者从头开始创建一个。整体外观和体验更加现代，也更契合我们目前的设计风格。"}),`
`,(0,s.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2023-03/new-automation-dialog.png",alt:"Screenshot showing the improved createnew automation dialogs, which allows easily starting a new automation from a blueprint or from scratch."}),`
`,(0,s.jsxs)(r.p,{children:["你可能已经注意到，该对话框现在会显示作者信息。如果你创建蓝图，现在可以为你的蓝图添加",(0,s.jsx)(r.a,{href:"/docs/blueprint/schema/#author",children:"作者信息"}),"，它将显示在此对话框中。"]}),`
`,(0,s.jsxs)(r.h2,{id:"thread-与-matter",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#thread-与-matter",children:"#"}),"Thread 与 Matter"]}),`
`,(0,s.jsx)(r.p,{children:"幕后有许多工作正在进行：为 Home Assistant 添加、扩展和改进 Thread 与 Matter 支持。"}),`
`,(0,s.jsxs)(r.p,{children:["几周前，我们发布了",(0,s.jsx)(r.a,{href:"/home-assistant/blog/2023-02-08-state-of-matter-and-thread/index.html",children:"一篇详细介绍我们当前进展的博客文章"}),"。那篇博文中提到的一些功能将于今天正式推出。"]}),`
`,(0,s.jsxs)(r.p,{children:["最直观的变化是，",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/thread.html",children:"Thread 集成"}),'现在会显示在你的设备与服务仪表盘中。Thread 卡片上的"配置"按钮将打开全新的 Thread 面板。']}),`
`,(0,s.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2023-03/thread-panel.png",alt:"Screenshot of the all new Thread panel, giving insight into your Thread network(s)."}),`
`,(0,s.jsx)(r.p,{children:"Thread 面板让你可以查看自己的 Thread 网络，并提供添加 OpenThread 边界路由器的控件。更重要的是，右上角的三点菜单中新增了下载诊断信息的选项。随着 Thread 开发的持续推进，这将有助于发现、分类和修复问题。"}),`
`,(0,s.jsx)(r.p,{children:"至于 Matter，它现在支持连接 Matter 网桥了！也就是说，你现在可以通过 Matter 连接例如你的 Hue 网桥！"}),`
`,(0,s.jsxs)(r.p,{className:"img",children:[`
`,(0,s.jsx)(r.img,{src:"/home-assistant/images/blog/2023-03/matter-bridges.png",alt:"Screenshot showing the Home Assistant Matter integration card, with lots of devices and entities; brought in by Hue bridges."}),`
两个通过 Matter 连接的 Philips Hue 网桥，而且速度飞快！
`]}),`
`,(0,s.jsxs)(r.p,{children:["不过，如果你想连接你的 Hue 网桥，我们当然推荐使用专用的 ",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/hue.html",children:"Hue 集成"}),"，它能提供更加稳定、功能更丰富的解决方案。尽管如此，支持网桥连接仍是一个巨大的里程碑！"]}),`
`,(0,s.jsxs)(r.p,{children:["添加 Matter 设备的流程现在也更加合理了。只需在设备与服务页面添加新设备即可，就像你向 Home Assistant 添加任何其他设备或集成一样。哦！别忘了 ",(0,s.jsx)(r.a,{href:"https://github.com/ArturoGuerra",rel:"noopener noreferrer",target:"_blank",children:"@ArturoGuerra"}),"，他为 Matter 添加了对彩色灯的支持！谢谢！"]}),`
`,(0,s.jsxs)(r.h2,{id:"python-311-支持",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#python-311-支持",children:"#"}),"Python 3.11 支持"]}),`
`,(0,s.jsx)(r.p,{children:"Python 3.11 支持来了！🐍"}),`
`,(0,s.jsx)(r.p,{children:"这一变化只对直接用 Python 手动运行 Home Assistant 的用户（即 Home Assistant Core 安装方式）有意义。如果是这种情况，你现在可以开始使用 Python 3.11 运行 Home Assistant，与之前的 Python 版本相比，性能应该会有显著提升。"}),`
`,(0,s.jsx)(r.p,{children:"我们也在努力为 Home Assistant OS、Supervised 和 Container 安装方式升级到 Python 3.11，以便提供同样的性能提升。我们会随时向大家通报进展。"}),`
`,(0,s.jsxs)(r.h2,{id:"其他值得关注的变更",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他值得关注的变更",children:"#"}),"其他值得关注的变更"]}),`
`,(0,s.jsx)(r.p,{children:"本版本还有更多干货；以下是本版本其他一些值得关注的变更："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["你现在可以更改提供功率读数的传感器的测量单位了。所以，如果你希望 kW 传感器以 W 显示，现在可以实现了。感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"}),"！"]}),`
`,(0,s.jsxs)(r.li,{children:["所有",(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/docs/translations",rel:"noopener noreferrer",target:"_blank",children:"社区贡献的翻译"}),"现在都会随每个版本自动更新！这也包括补丁版本。感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["更快了！",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," 一直在改进性能，这个版本也不例外！统计数据现在应该几乎是即时显示的，这在能源仪表盘上尤为明显。还有大量与 MQTT 相关的性能改进！"]}),`
`,(0,s.jsxs)(r.li,{children:["统计图表卡片现在可以隐藏图例了，干净利落，感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/piitaya",rel:"noopener noreferrer",target:"_blank",children:"@piitaya"}),"！"]}),`
`,(0,s.jsxs)(r.li,{children:["你现在可以在",(0,s.jsx)(r.a,{href:"/docs/scripts/conditions/#state-condition",children:"状态条件"}),"的 ",(0,s.jsx)(r.code,{children:"for"})," 参数中使用模板了。感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"}),"！"]}),`
`,(0,s.jsxs)(r.li,{children:["我们的（仅限自愿加入的）",(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/analytics/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/analytics.svg",alt:"Open Analytics in your Home Assistant instance."})})," 现在将包含你为记录器（recorder）所使用的数据库引擎及其版本。这有助于我们做出与数据库相关的决策和改进。感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/ludeeus",rel:"noopener noreferrer",target:"_blank",children:"@ludeeus"}),"！"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://github.com/marcelveldt",rel:"noopener noreferrer",target:"_blank",children:"@marcelveldt"})," 为 ",(0,s.jsx)(r.a,{href:"/integrations/hue",children:"Philips Hue"})," 集成添加了对智能场景（自然光）的支持。不错！"]}),`
`,(0,s.jsxs)(r.li,{children:["如果你的 ",(0,s.jsx)(r.a,{href:"/integrations/onvif",children:"ONVIF"})," 摄像头支持，它现在将提供用于自动对焦、雨刮和红外灯的开关实体。感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/partofthething",rel:"noopener noreferrer",target:"_blank",children:"@partofthething"}),"！"]}),`
`,(0,s.jsxs)(r.li,{children:["输入选择辅助元素的第一个、最后一个、上一个和下一个服务现在也可用于选择实体了，感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["看来 ",(0,s.jsx)(r.a,{href:"https://github.com/jesserockz",rel:"noopener noreferrer",target:"_blank",children:"@jesserockz"})," 从 ",(0,s.jsx)(r.a,{href:"https://esphome.io",rel:"noopener noreferrer",target:"_blank",children:"ESPHome"})," 中抽出了一点空闲时间，为 ",(0,s.jsx)(r.a,{href:"/integrations/switchbot",children:"SwitchBot"})," 集成实现了对 SwitchBot Blind Tilt 的支持。谢谢你！"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/openai_conversation",children:"OpenAI Conversation"})," 集成现在提供了一些选项，可按你的喜好进行自定义，感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/bendews",rel:"noopener noreferrer",target:"_blank",children:"@bendews"}),"！"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://github.com/marcolivierarsenault",rel:"noopener noreferrer",target:"_blank",children:"@marcolivierarsenault"})," 添加了对 ",(0,s.jsx)(r.a,{href:"/integrations/ecobee",children:"ecobee"})," 通风器的支持，太棒了！"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/reolink",children:"Reolink"})," 集成现在提供用于更新摄像头固件、控制变焦和控制自动对焦的实体。感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/starkillerOG",rel:"noopener noreferrer",target:"_blank",children:"@starkillerOG"}),"！"]}),`
`,(0,s.jsxs)(r.li,{children:["现已添加 ",(0,s.jsx)(r.a,{href:"/integrations/knx",children:"KNX"})," Data Secure 支持，而且导入你的密钥文件（Keyfile）来启用它现在非常简单。只需在 Home Assistant 中进行配置时从浏览器上传即可。太棒了，",(0,s.jsx)(r.a,{href:"https://github.com/farmio",rel:"noopener noreferrer",target:"_blank",children:"@farmio"}),"！"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://github.com/thecode",rel:"noopener noreferrer",target:"_blank",children:"@thecode"})," 添加了对 ",(0,s.jsx)(r.a,{href:"/integrations/shelly",children:"Shelly"})," Pro 3EM 能源传感器的支持，不错！"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/screenlogic",children:"ScreenLogic"})," 现在支持对几乎所有实体进行本地推送更新。感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/dieselrabbit",rel:"noopener noreferrer",target:"_blank",children:"@dieselrabbit"}),"！"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"新增集成",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#新增集成",children:"#"}),"新增集成"]}),`
`,(0,s.jsx)(r.p,{children:"我们欢迎此版本中新增的以下集成："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/dormakaba_dkey",children:"Dormakaba dKey"})}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"}),(0,s.jsx)(r.br,{}),` 添加
连接并控制您的 Dormakaba dKey 低功耗蓝牙锁。`]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/easyenergy",children:"easyEnergy"})}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/klaasnicolaas",rel:"noopener noreferrer",target:"_blank",children:"@klaasnicolaas"}),(0,s.jsx)(r.br,{}),` 添加
从荷兰公用事业公司 easyEnergy 获取动态（每小时）能源和天然气价格。`]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/tplink_omada",children:"TP-Link Omada SDN Controller"})}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/MarkGodwin",rel:"noopener noreferrer",target:"_blank",children:"@MarkGodwin"}),(0,s.jsx)(r.br,{}),` 添加
控制您的 TP-Link Omada SDN 设备，例如网络交换机、接入点和互联网网关。`]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"202331-版本---3月2日",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#202331-版本---3月2日",children:"#"}),"2023.3.1 版本 - 3月2日"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["将 pyTibber 更新至 0.27.0 (",(0,s.jsx)(r.a,{href:"https://github.com/toini",rel:"noopener noreferrer",target:"_blank",children:"@toini"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/86940",rel:"noopener noreferrer",target:"_blank",children:"#86940"}),") (",(0,s.jsx)(r.a,{href:"/integrations/tibber/",children:"tibber docs"}),")（破坏性变更）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 requests 升级至 2.28.2 (",(0,s.jsx)(r.a,{href:"https://github.com/mitch-dc",rel:"noopener noreferrer",target:"_blank",children:"@mitch-dc"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/88956",rel:"noopener noreferrer",target:"_blank",children:"#88956"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 py-dormakaba-dkey 升级至 1.0.4 (",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/88992",rel:"noopener noreferrer",target:"_blank",children:"#88992"}),") (",(0,s.jsx)(r.a,{href:"/integrations/dormakaba_dkey/",children:"dormakaba_dkey docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 KNX 密钥文件上传问题 (",(0,s.jsx)(r.a,{href:"https://github.com/farmio",rel:"noopener noreferrer",target:"_blank",children:"@farmio"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89029",rel:"noopener noreferrer",target:"_blank",children:"#89029"}),") (",(0,s.jsx)(r.a,{href:"/integrations/knx/",children:"knx docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 orjson 更新至 3.8.7 (",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89037",rel:"noopener noreferrer",target:"_blank",children:"#89037"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将前端更新至 20230302.0 (",(0,s.jsx)(r.a,{href:"https://github.com/piitaya",rel:"noopener noreferrer",target:"_blank",children:"@piitaya"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89042",rel:"noopener noreferrer",target:"_blank",children:"#89042"}),") (",(0,s.jsx)(r.a,{href:"/integrations/frontend/",children:"frontend docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复对非数字自定义传感器设备类的检查 (",(0,s.jsx)(r.a,{href:"https://github.com/jbouwh",rel:"noopener noreferrer",target:"_blank",children:"@jbouwh"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89052",rel:"noopener noreferrer",target:"_blank",children:"#89052"}),") (",(0,s.jsx)(r.a,{href:"/integrations/sensor/",children:"sensor docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 nuheat 升级至 1.0.1 (",(0,s.jsx)(r.a,{href:"https://github.com/mitch-dc",rel:"noopener noreferrer",target:"_blank",children:"@mitch-dc"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/88958",rel:"noopener noreferrer",target:"_blank",children:"#88958"}),") (",(0,s.jsx)(r.a,{href:"/integrations/nuheat/",children:"nuheat docs"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"202332-版本---3月8日",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#202332-版本---3月8日",children:"#"}),"2023.3.2 版本 - 3月8日"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["检查 geniushub 中 zone 的 type 键是否存在 (",(0,s.jsx)(r.a,{href:"https://github.com/warksit",rel:"noopener noreferrer",target:"_blank",children:"@warksit"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/86798",rel:"noopener noreferrer",target:"_blank",children:"#86798"}),") (",(0,s.jsx)(r.a,{href:"/integrations/geniushub/",children:"geniushub docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["缓存通过 API 提供的瞬态模板编译结果 (",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89065",rel:"noopener noreferrer",target:"_blank",children:"#89065"}),") (",(0,s.jsx)(r.a,{href:"/integrations/websocket_api/",children:"websocket_api docs"}),") (",(0,s.jsx)(r.a,{href:"/integrations/api/",children:"api docs"}),") (",(0,s.jsx)(r.a,{href:"/integrations/mobile_app/",children:"mobile_app docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["处理迁移过程中的 InnoDB 死锁 (",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89073",rel:"noopener noreferrer",target:"_blank",children:"#89073"}),") (",(0,s.jsx)(r.a,{href:"/integrations/recorder/",children:"recorder docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 pyfibaro 版本升级至 0.6.9 (",(0,s.jsx)(r.a,{href:"https://github.com/rappenze",rel:"noopener noreferrer",target:"_blank",children:"@rappenze"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89120",rel:"noopener noreferrer",target:"_blank",children:"#89120"}),") (",(0,s.jsx)(r.a,{href:"/integrations/fibaro/",children:"fibaro docs"}),")（依赖）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 TP-Link Omada 中主机 IP 和协议方案的输入问题 (",(0,s.jsx)(r.a,{href:"https://github.com/MarkGodwin",rel:"noopener noreferrer",target:"_blank",children:"@MarkGodwin"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89130",rel:"noopener noreferrer",target:"_blank",children:"#89130"}),") (",(0,s.jsx)(r.a,{href:"/integrations/tplink_omada/",children:"tplink_omada docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 Tuya 的 Python 3.11 兼容性问题 (",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89189",rel:"noopener noreferrer",target:"_blank",children:"#89189"}),") (",(0,s.jsx)(r.a,{href:"/integrations/tuya/",children:"tuya docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 aioesphomeapi 升级至 13.4.2 (",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89210",rel:"noopener noreferrer",target:"_blank",children:"#89210"}),") (",(0,s.jsx)(r.a,{href:"/integrations/esphome/",children:"esphome docs"}),")（依赖）"]}),`
`,(0,s.jsxs)(r.li,{children:["将前端更新至 20230306.0 (",(0,s.jsx)(r.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"@bramkragten"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89227",rel:"noopener noreferrer",target:"_blank",children:"#89227"}),") (",(0,s.jsx)(r.a,{href:"/integrations/frontend/",children:"frontend docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复条件检查 (",(0,s.jsx)(r.a,{href:"https://github.com/cdce8p",rel:"noopener noreferrer",target:"_blank",children:"@cdce8p"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89231",rel:"noopener noreferrer",target:"_blank",children:"#89231"}),") (",(0,s.jsx)(r.a,{href:"/integrations/konnected/",children:"konnected docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 sqlalchemy 升级至 2.0.5post1 (",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89253",rel:"noopener noreferrer",target:"_blank",children:"#89253"}),") (",(0,s.jsx)(r.a,{href:"/integrations/recorder/",children:"recorder docs"}),") (",(0,s.jsx)(r.a,{href:"/integrations/sql/",children:"sql docs"}),")（依赖）"]}),`
`,(0,s.jsxs)(r.li,{children:["使 SQL 子查询线程安全 (",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89254",rel:"noopener noreferrer",target:"_blank",children:"#89254"}),") (",(0,s.jsx)(r.a,{href:"/integrations/recorder/",children:"recorder docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 python-snapcast 升级至 2.3.2 (",(0,s.jsx)(r.a,{href:"https://github.com/luar123",rel:"noopener noreferrer",target:"_blank",children:"@luar123"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89259",rel:"noopener noreferrer",target:"_blank",children:"#89259"}),") (",(0,s.jsx)(r.a,{href:"/integrations/snapcast/",children:"snapcast docs"}),")（依赖）"]}),`
`,(0,s.jsxs)(r.li,{children:["如果 SFR box 不是 adsl，则忽略 DSL 实体 (",(0,s.jsx)(r.a,{href:"https://github.com/epenet",rel:"noopener noreferrer",target:"_blank",children:"@epenet"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89291",rel:"noopener noreferrer",target:"_blank",children:"#89291"}),") (",(0,s.jsx)(r.a,{href:"/integrations/sfr_box/",children:"sfr_box docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["清理带尾随空格的 ZHA 无线电路径 (",(0,s.jsx)(r.a,{href:"https://github.com/puddly",rel:"noopener noreferrer",target:"_blank",children:"@puddly"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89299",rel:"noopener noreferrer",target:"_blank",children:"#89299"}),") (",(0,s.jsx)(r.a,{href:"/integrations/zha/",children:"zha docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 Insteon 中按地址添加设备以及事件缺失的未决问题 (",(0,s.jsx)(r.a,{href:"https://github.com/teharris1",rel:"noopener noreferrer",target:"_blank",children:"@teharris1"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89305",rel:"noopener noreferrer",target:"_blank",children:"#89305"}),") (",(0,s.jsx)(r.a,{href:"/integrations/insteon/",children:"insteon docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复线程诊断加载阻塞事件循环的问题 (",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89307",rel:"noopener noreferrer",target:"_blank",children:"#89307"}),") (",(0,s.jsx)(r.a,{href:"/integrations/thread/",children:"thread docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["移除 air-Q 集成中无效的设备类 (",(0,s.jsx)(r.a,{href:"https://github.com/Sibgatulin",rel:"noopener noreferrer",target:"_blank",children:"@Sibgatulin"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89329",rel:"noopener noreferrer",target:"_blank",children:"#89329"}),") (",(0,s.jsx)(r.a,{href:"/integrations/airq/",children:"airq docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["在服务异常时重新创建 iaqualink 的 httpx 客户端 (",(0,s.jsx)(r.a,{href:"https://github.com/flz",rel:"noopener noreferrer",target:"_blank",children:"@flz"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89341",rel:"noopener noreferrer",target:"_blank",children:"#89341"}),") (",(0,s.jsx)(r.a,{href:"/integrations/iaqualink/",children:"iaqualink docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复蓝牙历史和设备过期在执行器中运行的问题 (",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89342",rel:"noopener noreferrer",target:"_blank",children:"#89342"}),") (",(0,s.jsx)(r.a,{href:"/integrations/bluetooth/",children:"bluetooth docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复设置 Reolink 对焦的问题 (",(0,s.jsx)(r.a,{href:"https://github.com/starkillerOG",rel:"noopener noreferrer",target:"_blank",children:"@starkillerOG"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89374",rel:"noopener noreferrer",target:"_blank",children:"#89374"}),") (",(0,s.jsx)(r.a,{href:"/integrations/reolink/",children:"reolink docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["改进 Supervisor API 处理 (",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89379",rel:"noopener noreferrer",target:"_blank",children:"#89379"}),") (",(0,s.jsx)(r.a,{href:"/integrations/hassio/",children:"hassio docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 litterrobot 中无效的状态类 (",(0,s.jsx)(r.a,{href:"https://github.com/epenet",rel:"noopener noreferrer",target:"_blank",children:"@epenet"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89380",rel:"noopener noreferrer",target:"_blank",children:"#89380"}),") (",(0,s.jsx)(r.a,{href:"/integrations/litterrobot/",children:"litterrobot docs"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"202333-版本---3月9日",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#202333-版本---3月9日",children:"#"}),"2023.3.3 版本 - 3月9日"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["修复 MQTT RGB 灯亮度缩放问题 (",(0,s.jsx)(r.a,{href:"https://github.com/jbouwh",rel:"noopener noreferrer",target:"_blank",children:"@jbouwh"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89264",rel:"noopener noreferrer",target:"_blank",children:"#89264"}),") (",(0,s.jsx)(r.a,{href:"/integrations/mqtt/",children:"mqtt docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 roombapy 升级到 1.6.6 (",(0,s.jsx)(r.a,{href:"https://github.com/Dilski",rel:"noopener noreferrer",target:"_blank",children:"@Dilski"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89366",rel:"noopener noreferrer",target:"_blank",children:"#89366"}),") (",(0,s.jsx)(r.a,{href:"/integrations/roomba/",children:"roomba docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 pymazda 升级到 0.3.8 (",(0,s.jsx)(r.a,{href:"https://github.com/bdr99",rel:"noopener noreferrer",target:"_blank",children:"@bdr99"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89387",rel:"noopener noreferrer",target:"_blank",children:"#89387"}),") (",(0,s.jsx)(r.a,{href:"/integrations/mazda/",children:"mazda docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["允许将枚举用作 MQTT 传感器的 device_class (",(0,s.jsx)(r.a,{href:"https://github.com/jbouwh",rel:"noopener noreferrer",target:"_blank",children:"@jbouwh"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89391",rel:"noopener noreferrer",target:"_blank",children:"#89391"}),") (",(0,s.jsx)(r.a,{href:"/integrations/mqtt/",children:"mqtt docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["为附加组件的更新日志和文档添加路径 (",(0,s.jsx)(r.a,{href:"https://github.com/ludeeus",rel:"noopener noreferrer",target:"_blank",children:"@ludeeus"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89411",rel:"noopener noreferrer",target:"_blank",children:"#89411"}),") (",(0,s.jsx)(r.a,{href:"/integrations/hassio/",children:"hassio docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将前端更新到 20230309.0 (",(0,s.jsx)(r.a,{href:"https://github.com/piitaya",rel:"noopener noreferrer",target:"_blank",children:"@piitaya"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89446",rel:"noopener noreferrer",target:"_blank",children:"#89446"}),") (",(0,s.jsx)(r.a,{href:"/integrations/frontend/",children:"frontend docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 Dormakaba dKey 死锁二进制传感器 (",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89447",rel:"noopener noreferrer",target:"_blank",children:"#89447"}),") (",(0,s.jsx)(r.a,{href:"/integrations/dormakaba_dkey/",children:"dormakaba_dkey docs"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"202334-版本---3月13日",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#202334-版本---3月13日",children:"#"}),"2023.3.4 版本 - 3月13日"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["为 Jellyfin 将 Home Assistant 实例名称重新编码为 ASCII (",(0,s.jsx)(r.a,{href:"https://github.com/j-stienstra",rel:"noopener noreferrer",target:"_blank",children:"@j-stienstra"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/87368",rel:"noopener noreferrer",target:"_blank",children:"#87368"}),") (",(0,s.jsx)(r.a,{href:"/integrations/jellyfin/",children:"jellyfin docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 gtfs 在 2023.3 中的问题 (sqlachemy 更新) (",(0,s.jsx)(r.a,{href:"https://github.com/vingerha",rel:"noopener noreferrer",target:"_blank",children:"@vingerha"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89175",rel:"noopener noreferrer",target:"_blank",children:"#89175"}),") (",(0,s.jsx)(r.a,{href:"/integrations/gtfs/",children:"gtfs docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["在出现任何 ScreenLogic 异常时重新连接 (",(0,s.jsx)(r.a,{href:"https://github.com/dieselrabbit",rel:"noopener noreferrer",target:"_blank",children:"@dieselrabbit"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89269",rel:"noopener noreferrer",target:"_blank",children:"#89269"}),") (",(0,s.jsx)(r.a,{href:"/integrations/screenlogic/",children:"screenlogic docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复数据库中存在无效日期时间时数据迁移永不完成的问题 (",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89474",rel:"noopener noreferrer",target:"_blank",children:"#89474"}),") (",(0,s.jsx)(r.a,{href:"/integrations/recorder/",children:"recorder docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 fibaro 遮阳中的错误 (",(0,s.jsx)(r.a,{href:"https://github.com/rappenze",rel:"noopener noreferrer",target:"_blank",children:"@rappenze"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89502",rel:"noopener noreferrer",target:"_blank",children:"#89502"}),") (",(0,s.jsx)(r.a,{href:"/integrations/fibaro/",children:"fibaro docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 pydeconz 升级到 v110 (",(0,s.jsx)(r.a,{href:"https://github.com/Kane610",rel:"noopener noreferrer",target:"_blank",children:"@Kane610"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89527",rel:"noopener noreferrer",target:"_blank",children:"#89527"}),") (",(0,s.jsx)(r.a,{href:"/integrations/deconz/",children:"deconz docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 get_significant_states_with_session 查询引用旧版列的问题 (",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89558",rel:"noopener noreferrer",target:"_blank",children:"#89558"}),") (",(0,s.jsx)(r.a,{href:"/integrations/recorder/",children:"recorder docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 aiopvpc 升级到 4.1.0 (",(0,s.jsx)(r.a,{href:"https://github.com/azogue",rel:"noopener noreferrer",target:"_blank",children:"@azogue"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89593",rel:"noopener noreferrer",target:"_blank",children:"#89593"}),") (",(0,s.jsx)(r.a,{href:"/integrations/pvpc_hourly_pricing/",children:"pvpc_hourly_pricing docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 aiohttp 最大连接数增加到 4096 (",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89611",rel:"noopener noreferrer",target:"_blank",children:"#89611"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["重命名并非 repairs 平台的 repairs.py 模块 (",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89618",rel:"noopener noreferrer",target:"_blank",children:"#89618"}),") (",(0,s.jsx)(r.a,{href:"/integrations/hassio/",children:"hassio docs"}),") (",(0,s.jsx)(r.a,{href:"/integrations/bayesian/",children:"bayesian docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["改进了 ",(0,s.jsx)(r.code,{children:"Use room sensor for cooling"}),' 的"ON"状态检查 (',(0,s.jsx)(r.a,{href:"https://github.com/tomrennen",rel:"noopener noreferrer",target:"_blank",children:"@tomrennen"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89634",rel:"noopener noreferrer",target:"_blank",children:"#89634"}),") (",(0,s.jsx)(r.a,{href:"/integrations/nibe_heatpump/",children:"nibe_heatpump docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 SQLAlchemy 升级到 2.0.6 (",(0,s.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89650",rel:"noopener noreferrer",target:"_blank",children:"#89650"}),") (",(0,s.jsx)(r.a,{href:"/integrations/recorder/",children:"recorder docs"}),") (",(0,s.jsx)(r.a,{href:"/integrations/sql/",children:"sql docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["升级 ZHA 依赖项 (",(0,s.jsx)(r.a,{href:"https://github.com/puddly",rel:"noopener noreferrer",target:"_blank",children:"@puddly"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89667",rel:"noopener noreferrer",target:"_blank",children:"#89667"}),") (",(0,s.jsx)(r.a,{href:"/integrations/zha/",children:"zha docs"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"202335-版本---3月16日",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#202335-版本---3月16日",children:"#"}),"2023.3.5 版本 - 3月16日"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["ArestData 没有 available (",(0,s.jsx)(r.a,{href:"https://github.com/zhangsheng377",rel:"noopener noreferrer",target:"_blank",children:"@zhangsheng377"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/88631",rel:"noopener noreferrer",target:"_blank",children:"#88631"}),") (",(0,s.jsx)(r.a,{href:"/integrations/arest/",children:"arest docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 aioesphomeapi 升级到 13.5.0 (",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89262",rel:"noopener noreferrer",target:"_blank",children:"#89262"}),") (",(0,s.jsx)(r.a,{href:"/integrations/esphome/",children:"esphome docs"}),") (依赖项)"]}),`
`,(0,s.jsxs)(r.li,{children:["在 nibe 制冷的关闭情况下处理整数或映射 (",(0,s.jsx)(r.a,{href:"https://github.com/elupus",rel:"noopener noreferrer",target:"_blank",children:"@elupus"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89680",rel:"noopener noreferrer",target:"_blank",children:"#89680"}),") (",(0,s.jsx)(r.a,{href:"/integrations/nibe_heatpump/",children:"nibe_heatpump docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["确保 modbus hub_collect 保持有效 (",(0,s.jsx)(r.a,{href:"https://github.com/janiversen",rel:"noopener noreferrer",target:"_blank",children:"@janiversen"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89684",rel:"noopener noreferrer",target:"_blank",children:"#89684"}),") (",(0,s.jsx)(r.a,{href:"/integrations/modbus/",children:"modbus docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["更新到 nibe 2.1.4 (",(0,s.jsx)(r.a,{href:"https://github.com/elupus",rel:"noopener noreferrer",target:"_blank",children:"@elupus"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89686",rel:"noopener noreferrer",target:"_blank",children:"#89686"}),") (",(0,s.jsx)(r.a,{href:"/integrations/nibe_heatpump/",children:"nibe_heatpump docs"}),") (依赖项)"]}),`
`,(0,s.jsxs)(r.li,{children:["将 bond-async 升级到 0.1.23 (",(0,s.jsx)(r.a,{href:"https://github.com/marciogranzotto",rel:"noopener noreferrer",target:"_blank",children:"@marciogranzotto"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89697",rel:"noopener noreferrer",target:"_blank",children:"#89697"}),") (",(0,s.jsx)(r.a,{href:"/integrations/bond/",children:"bond docs"}),") (依赖项)"]}),`
`,(0,s.jsxs)(r.li,{children:["修正 modbus 串口方法参数 (",(0,s.jsx)(r.a,{href:"https://github.com/janiversen",rel:"noopener noreferrer",target:"_blank",children:"@janiversen"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89738",rel:"noopener noreferrer",target:"_blank",children:"#89738"}),") (",(0,s.jsx)(r.a,{href:"/integrations/modbus/",children:"modbus docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 imap 服务器推送阻塞 HA 启动的问题 (",(0,s.jsx)(r.a,{href:"https://github.com/jbouwh",rel:"noopener noreferrer",target:"_blank",children:"@jbouwh"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89750",rel:"noopener noreferrer",target:"_blank",children:"#89750"}),") (",(0,s.jsx)(r.a,{href:"/integrations/imap/",children:"imap docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 aioesphomeapi 升级到 13.5.1 (",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89777",rel:"noopener noreferrer",target:"_blank",children:"#89777"}),") (",(0,s.jsx)(r.a,{href:"/integrations/esphome/",children:"esphome docs"}),") (依赖项)"]}),`
`,(0,s.jsxs)(r.li,{children:["将前端更新到 20230309.1 (",(0,s.jsx)(r.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"@bramkragten"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89802",rel:"noopener noreferrer",target:"_blank",children:"#89802"}),") (",(0,s.jsx)(r.a,{href:"/integrations/frontend/",children:"frontend docs"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"202336-版本---3月22日",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#202336-版本---3月22日",children:"#"}),"2023.3.6 版本 - 3月22日"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["修复 imap_email_content 未知状态及重放过期状态的问题（",(0,s.jsx)(r.a,{href:"https://github.com/jbouwh",rel:"noopener noreferrer",target:"_blank",children:"@jbouwh"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89563",rel:"noopener noreferrer",target:"_blank",children:"#89563"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/imap_email_content/",children:"imap_email_content docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 aioharmony 升级到 0.2.10（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89831",rel:"noopener noreferrer",target:"_blank",children:"#89831"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/harmony/",children:"harmony docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修正 S 系列 nibe 缺失的 wordswap（",(0,s.jsx)(r.a,{href:"https://github.com/elupus",rel:"noopener noreferrer",target:"_blank",children:"@elupus"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89866",rel:"noopener noreferrer",target:"_blank",children:"#89866"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/nibe_heatpump/",children:"nibe_heatpump docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 MQTT 条目卸载阻塞的问题（",(0,s.jsx)(r.a,{href:"https://github.com/jbouwh",rel:"noopener noreferrer",target:"_blank",children:"@jbouwh"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89922",rel:"noopener noreferrer",target:"_blank",children:"#89922"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/mqtt/",children:"mqtt docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["在 freebox 中移除 async_block_till_done（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89928",rel:"noopener noreferrer",target:"_blank",children:"#89928"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/freebox/",children:"freebox docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 aiomusiccast 升级到 0.14.8（",(0,s.jsx)(r.a,{href:"https://github.com/micha91",rel:"noopener noreferrer",target:"_blank",children:"@micha91"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89978",rel:"noopener noreferrer",target:"_blank",children:"#89978"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/yamaha_musiccast/",children:"yamaha_musiccast docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["处理 esphome 蓝牙中 wait_for_ble_connections_free 的取消（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/90014",rel:"noopener noreferrer",target:"_blank",children:"#90014"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/esphome/",children:"esphome docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 yalexs_ble 升级到 2.1.0（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89772",rel:"noopener noreferrer",target:"_blank",children:"#89772"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/august/",children:"august docs"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/yalexs_ble/",children:"yalexs_ble docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 yalexs-ble 升级到 2.1.1（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/90015",rel:"noopener noreferrer",target:"_blank",children:"#90015"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/yalexs_ble/",children:"yalexs_ble docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 easyEnergy 升级到 v0.2.1（",(0,s.jsx)(r.a,{href:"https://github.com/klaasnicolaas",rel:"noopener noreferrer",target:"_blank",children:"@klaasnicolaas"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/89630",rel:"noopener noreferrer",target:"_blank",children:"#89630"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/easyenergy/",children:"easyenergy docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 easyEnergy 升级到 v0.2.2（",(0,s.jsx)(r.a,{href:"https://github.com/klaasnicolaas",rel:"noopener noreferrer",target:"_blank",children:"@klaasnicolaas"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/90080",rel:"noopener noreferrer",target:"_blank",children:"#90080"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/easyenergy/",children:"easyenergy docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["升级到 oralb-ble 0.17.6（",(0,s.jsx)(r.a,{href:"https://github.com/Lash-L",rel:"noopener noreferrer",target:"_blank",children:"@Lash-L"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/90081",rel:"noopener noreferrer",target:"_blank",children:"#90081"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/oralb/",children:"oralb docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 PySwitchbot 升级到 0.37.4（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/90146",rel:"noopener noreferrer",target:"_blank",children:"#90146"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/switchbot/",children:"switchbot docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["始终对签名 URL 强制执行 URL 参数排序（",(0,s.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/90148",rel:"noopener noreferrer",target:"_blank",children:"#90148"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/http/",children:"http docs"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"需要帮助加入社区",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#需要帮助加入社区",children:"#"}),"需要帮助？加入社区！"]}),`
`,(0,s.jsx)(r.p,{children:`Home Assistant 拥有一个很棒的用户社区，大家都非常乐于
互相帮助。所以，加入我们吧！`}),`
`,(0,s.jsxs)(r.p,{children:["我们非常活跃的 ",(0,s.jsx)(r.a,{href:"https://www.home-assistant.io/join-chat",rel:"noopener noreferrer",target:"_blank",children:"Discord 聊天服务器"}),` 是个绝佳的去处，
别忘了加入我们精彩的 `,(0,s.jsx)(r.a,{href:"https://community.home-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"论坛"}),"。"]}),`
`,(0,s.jsxs)(r.p,{children:["发现了 bug 或问题？请在我们的 ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/issues",rel:"noopener noreferrer",target:"_blank",children:"问题追踪器"}),` 中报告，
以便得到修复！或者，查看 `,(0,s.jsx)(r.a,{href:"/home-assistant/help.html",children:"我们的帮助页面"}),` 获取指引，
了解还有哪些地方可以寻求帮助。`]}),`
`,(0,s.jsxs)(r.p,{children:["更喜欢电子邮件？",(0,s.jsx)(r.a,{href:"https://www.home-assistant.io/newsletter",rel:"noopener noreferrer",target:"_blank",children:"订阅我们的 Building the Open Home 新闻通讯"}),`，
即可获取有关功能、社区动态以及构建开放之家（Open Home）的其他
最新消息；直接送达您的收件箱。`]}),`
`,(0,s.jsxs)(r.h2,{id:"不向后兼容的变更",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不向后兼容的变更",children:"#"}),"不向后兼容的变更"]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Assist / Conversation"}),`
`,(0,s.jsx)(r.p,{children:`以前，所有实体和区域都会暴露给 Assist 的默认代理。现在，
这仅限于以下域的实体：`}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"climate"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"cover"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"fan"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"humidifier"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"light"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"lock"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"scene"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"script"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"sensor"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"switch"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"vacuum"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"water_heater"})}),`
`]}),`
`,(0,s.jsx)(r.p,{children:`只有包含已暴露实体的区域本身才会被暴露。将来，
这将可以通过前端进行自定义。`}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/synesthesiam",rel:"noopener noreferrer",target:"_blank",children:"@synesthesiam"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/88274",rel:"noopener noreferrer",target:"_blank",children:"#88274"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/conversation.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"大气压设备触发器"}),`
`,(0,s.jsx)(r.p,{children:`大气压力传感器设备触发器的一个 bug 已被修正。
使用此类设备触发器的自动化将需要调整/重新配置。`}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/epenet",rel:"noopener noreferrer",target:"_blank",children:"@epenet"})," - [#88320]）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/sensor.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"ecobee"}),`
`,(0,s.jsx)(r.p,{children:`当设备处于"仅辅助加热"模式时，辅助加热开关现在将显示为
已启用，而不再仅在设备运行时才显示为已启用。`}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/Lash-L",rel:"noopener noreferrer",target:"_blank",children:"@Lash-L"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/86100",rel:"noopener noreferrer",target:"_blank",children:"#86100"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/ecobee.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Fibaro"}),`
`,(0,s.jsx)(r.p,{children:`Fibaro 集成中先前已弃用的 YAML 配置
已被移除。`}),`
`,(0,s.jsx)(r.p,{children:`Fibaro 现在通过 UI 进行配置，任何现有的 YAML 配置已在
之前的版本中导入，现在可以安全地从
您的 YAML 配置文件中将其移除。`}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/rappenze",rel:"noopener noreferrer",target:"_blank",children:"@rappenze"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/87939",rel:"noopener noreferrer",target:"_blank",children:"#87939"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/fibaro.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"GoodWe Inverter"}),`
`,(0,s.jsx)(r.p,{children:'逆变器的"运行模式"选择值已更改为 snake_case 并进行了本地化。'}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:['"一般模式" -> ',(0,s.jsx)(r.code,{children:"general"})]}),`
`,(0,s.jsxs)(r.li,{children:['"离网模式" -> ',(0,s.jsx)(r.code,{children:"off_grid"})]}),`
`,(0,s.jsxs)(r.li,{children:['"备用模式" -> ',(0,s.jsx)(r.code,{children:"backup"})]}),`
`,(0,s.jsxs)(r.li,{children:['"经济模式" -> ',(0,s.jsx)(r.code,{children:"eco"})]}),`
`,(0,s.jsxs)(r.li,{children:['"削峰" -> ',(0,s.jsx)(r.code,{children:"peak_shaving"})]}),`
`,(0,s.jsxs)(r.li,{children:['"经济充电模式" -> ',(0,s.jsx)(r.code,{children:"eco_charge"})]}),`
`,(0,s.jsxs)(r.li,{children:['"经济放电模式" -> ',(0,s.jsx)(r.code,{children:"eco_discharge"})]}),`
`]}),`
`,(0,s.jsx)(r.p,{children:`如果您在自动化或脚本中使用了这些选择值，则需要
调整它们以匹配此变更。`}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/mletenay",rel:"noopener noreferrer",target:"_blank",children:"@mletenay"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/86901",rel:"noopener noreferrer",target:"_blank",children:"#86901"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/goodwe.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"HomeKit"}),`
`,(0,s.jsx)(r.p,{children:`HomeKit 集成中的 VOC 映射已改进为使用世界卫生组织（WHO）发布的
欧洲 IAQ 指南。`}),`



































`,(0,s.jsxs)(r.table,{children:[(0,s.jsx)(r.thead,{children:(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.th,{children:"HomeKit"}),(0,s.jsx)(r.th,{children:"之前的 VOC µg/m3"}),(0,s.jsx)(r.th,{children:"新的 VOC µg/m3"})]})}),(0,s.jsxs)(r.tbody,{children:[(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"优秀"}),(0,s.jsx)(r.td,{children:"<= 24"}),(0,s.jsx)(r.td,{children:"<= 250"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"良好"}),(0,s.jsx)(r.td,{children:"<= 48"}),(0,s.jsx)(r.td,{children:"<= 500"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"一般"}),(0,s.jsx)(r.td,{children:"<= 64"}),(0,s.jsx)(r.td,{children:"<= 1000"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"较差"}),(0,s.jsx)(r.td,{children:"<= 96"}),(0,s.jsx)(r.td,{children:"<= 3000"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"差"}),(0,s.jsx)(r.td,{children:"> 96"}),(0,s.jsx)(r.td,{children:"> 3000"})]})]})]}),`
`,(0,s.jsxs)(r.p,{children:["参考：",(0,s.jsx)(r.a,{href:"https://github.com/paulvha/svm30/blob/master/extras/Sensirion_Gas_Sensors_SGP3x_TVOC_Concept.pdf",rel:"noopener noreferrer",target:"_blank",children:"Sensirion_Gas_Sensors_SGP3x_TVOC_Concept.pdf"})]}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/emanuelst",rel:"noopener noreferrer",target:"_blank",children:"@emanuelst"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/87663",rel:"noopener noreferrer",target:"_blank",children:"#87663"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/homekit.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Matter"}),`
`,(0,s.jsxs)(r.p,{children:[`在此版本中，您需要更新您的 Matter Server 实例。
您必须使用 `,(0,s.jsx)(r.code,{children:"python-matter-server"})," 3.0.0 或更高版本（schema 2）。"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["如果您使用 ",(0,s.jsx)(r.code,{children:"Matter Server"})," 附加组件，则至少需要 ",(0,s.jsx)(r.code,{children:"4.0.0"})," 版本。"]}),`
`,(0,s.jsxs)(r.li,{children:[`如果您运行自己的 Docker 容器或其他安装方式，
则需要将您的 `,(0,s.jsx)(r.code,{children:"python-matter-server"})," 实例更新到至少 ",(0,s.jsx)(r.code,{children:"3.0.0"}),"。"]}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/marcelveldt",rel:"noopener noreferrer",target:"_blank",children:"@marcelveldt"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/88607",rel:"noopener noreferrer",target:"_blank",children:"#88607"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/matter.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"MQTT"}),`
`,(0,s.jsx)(r.p,{children:`对于期望数值*的传感器，其接收值的
行为已发生变化。`}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.code,{children:"'None'"})," 值或渲染为 ",(0,s.jsx)(r.code,{children:"'None'"}),` 的值
会将此类传感器设置为 `,(0,s.jsx)(r.code,{children:"unknown"})," 状态。"]}),`
`,(0,s.jsxs)(r.li,{children:["此类传感器上的空值(",(0,s.jsx)(r.code,{children:"''"}),`)将被忽略，不会影响
传感器的状态。`]}),`
`]}),`
`,(0,s.jsx)(r.p,{children:`如果发布了更新，但传感器没有可用的有效更新值，则需要修正集成，
使其发送正确的值。`}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:`其他不期望数值的传感器仍将接受
空字符串作为值。`}),`
`]}),`
`,(0,s.jsx)(r.p,{children:"* 如果满足以下至少一个条件，传感器就会期望数值："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["设置了 ",(0,s.jsx)(r.code,{children:"device_class"}),"，但它不是 ",(0,s.jsx)(r.code,{children:"date"}),"、",(0,s.jsx)(r.code,{children:"timestamp"}),"、",(0,s.jsx)(r.code,{children:"enum"})," 或任何自定义设备类别。"]}),`
`,(0,s.jsxs)(r.li,{children:["设置了 ",(0,s.jsx)(r.code,{children:"state_class"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["设置了 ",(0,s.jsx)(r.code,{children:"unit_of_measurement"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["设置了 ",(0,s.jsx)(r.code,{children:"suggested_display_precision"}),"。"]}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/jbouwh",rel:"noopener noreferrer",target:"_blank",children:"@jbouwh"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/87004",rel:"noopener noreferrer",target:"_blank",children:"#87004"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/mqtt.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Plugwise"}),`
`,(0,s.jsxs)(r.p,{children:["P1 燃气消耗间隔传感器的测量单位已从 ",(0,s.jsx)(r.code,{children:"m³"})," 更改为 ",(0,s.jsx)(r.code,{children:"m³/h"}),"。请前往开发者选项 --\x3e 统计，查看在现有安装中处理此更改的选项。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/bouwew",rel:"noopener noreferrer",target:"_blank",children:"@bouwew"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/87449",rel:"noopener noreferrer",target:"_blank",children:"#87449"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/plugwise.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Profiler"}),`
`,(0,s.jsxs)(r.p,{children:["使用 Python 3.11 时，",(0,s.jsx)(r.code,{children:"profiler.memory"})," 服务不可用，原因是该服务所需的一个依赖项与之不兼容。当所使用的 ",(0,s.jsx)(r.code,{children:"guppy3"})," 软件包提供 Python 3.11 兼容性后，该服务将会恢复。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/88136",rel:"noopener noreferrer",target:"_blank",children:"#88136"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/profiler.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Template: Covers"}),`
`,(0,s.jsxs)(r.p,{children:["使用 ",(0,s.jsx)(r.code,{children:"optimistic: false"})," 但既未配置 ",(0,s.jsx)(r.code,{children:"value_template"})," 也未配置 ",(0,s.jsx)(r.code,{children:"position_template"})," 的模板窗帘，之前仍会以乐观方式更新状态。该集成现在会遵循值为 false 的 optimistic 设置。如果您想保留之前的行为，必须将 ",(0,s.jsx)(r.code,{children:"optimistic"})," 的值设置为 ",(0,s.jsx)(r.code,{children:"true"}),"，或者移除 optimistic 声明。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/ylemoigne",rel:"noopener noreferrer",target:"_blank",children:"@ylemoigne"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/87925",rel:"noopener noreferrer",target:"_blank",children:"#87925"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/template.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Trafikverket Weather"}),`
`,(0,s.jsxs)(r.p,{children:["测量单位之前被错误地设置为 ",(0,s.jsx)(r.code,{children:"mm"}),"，而 API 返回的是 ",(0,s.jsx)(r.code,{children:"mm/h"}),"。现在，测量单位和设备类别均已更正。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/gjohansson-ST",rel:"noopener noreferrer",target:"_blank",children:"@gjohansson-ST"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/87308",rel:"noopener noreferrer",target:"_blank",children:"#87308"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/trafikverket_weatherstation.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Todoist"}),`
`,(0,s.jsx)(r.p,{children:"自定义项目用于筛选的标签现在区分大小写。"}),`
`,(0,s.jsxs)(r.p,{children:["之前，集成会自动将标签转换为小写，但在 Todoist 中，像 ",(0,s.jsx)(r.code,{children:"Test"})," 和 ",(0,s.jsx)(r.code,{children:"test"})," 这样的标签被视为不同的标签。因此，在您的配置中，标签现在将区分大小写。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/boralyl",rel:"noopener noreferrer",target:"_blank",children:"@boralyl"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/87904",rel:"noopener noreferrer",target:"_blank",children:"#87904"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/todoist.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"UniFi Protect"}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.code,{children:"event_id"})," 和 ",(0,s.jsx)(r.code,{children:"event_score"})," 状态属性现在已排除在数据库记录之外。它们仍可用于自动化和脚本中。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/88387",rel:"noopener noreferrer",target:"_blank",children:"#88387"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/unifiprotect.html",children:"文档"}),")"]}),`
`,(0,s.jsx)(r.hr,{}),`
`,(0,s.jsx)(r.p,{children:'之前已弃用的"检测到的物体"传感器已被移除。'}),`
`,(0,s.jsx)(r.p,{children:'移除该传感器的原因是：如果同时检测到多个物体（这在包裹检测中非常常见），Home Assistant 将无法针对第二个检测到的物体进行自动化。该传感器已从单一的"检测到的物体"传感器拆分为针对每种检测类型的多个二进制传感器。'}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/85656",rel:"noopener noreferrer",target:"_blank",children:"#85656"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/unifiprotect.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Wiffi"}),`
`,(0,s.jsxs)(r.p,{children:["Wiffi 的照度单位 ",(0,s.jsx)(r.code,{children:"lux"})," 已调整为 Home Assistant 使用的标准单位 ",(0,s.jsx)(r.code,{children:"lx"}),"。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/mampfes",rel:"noopener noreferrer",target:"_blank",children:"@mampfes"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/88320",rel:"noopener noreferrer",target:"_blank",children:"#87377"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/wiffi.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Z-Wave"}),`
`,(0,s.jsxs)(r.p,{children:["在此版本中，您需要更新您的 zwave-js-server 实例。您必须使用 ",(0,s.jsx)(r.code,{children:"zwave-js-server"})," 1.26.0 或更高版本（schema 26）。"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["如果您使用 ",(0,s.jsx)(r.code,{children:"Z-Wave JS"})," 附加组件，则至少需要 ",(0,s.jsx)(r.code,{children:"0.1.76"})," 版本。"]}),`
`,(0,s.jsxs)(r.li,{children:["如果您使用 ",(0,s.jsx)(r.code,{children:"Z-Wave JS UI"})," 附加组件，则至少需要 ",(0,s.jsx)(r.code,{children:"1.6.3"})," 版本。"]}),`
`,(0,s.jsxs)(r.li,{children:["如果您使用 ",(0,s.jsx)(r.code,{children:"Z-Wave JS UI"})," Docker 容器，则至少需要 ",(0,s.jsx)(r.code,{children:"8.8.6"})," 版本。"]}),`
`,(0,s.jsxs)(r.li,{children:["如果您运行自己的 Docker 容器或采用其他安装方式，则需要将您的 ",(0,s.jsx)(r.code,{children:"zwave-js-server"})," 实例更新到至少 ",(0,s.jsx)(r.code,{children:"1.26.0"}),"。"]}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/raman325",rel:"noopener noreferrer",target:"_blank",children:"@raman325"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/88520",rel:"noopener noreferrer",target:"_blank",children:"#88520"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/zwave_js.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:["如果您是一名自定义集成开发者，并且想了解适用于您的集成的重大更改和新功能：请务必关注我们的",(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/",rel:"noopener noreferrer",target:"_blank",children:"开发者博客"}),"。以下是此版本中最值得关注的内容："]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2023/02/20/snapshot-testing/",rel:"noopener noreferrer",target:"_blank",children:"新增对快照测试的支持"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2023/02/28/custom-tile-features",rel:"noopener noreferrer",target:"_blank",children:"自定义磁贴功能"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2023/02/21/deprecated-callback-removed/",rel:"noopener noreferrer",target:"_blank",children:"移除了 MQTT 订阅中已弃用的回调签名"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2023/02/03/responses",rel:"noopener noreferrer",target:"_blank",children:"意图响应与空白字符"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2023/02/07/introducing-PR-drafting-in-reviews",rel:"noopener noreferrer",target:"_blank",children:"在审查流程中引入 PR 草稿"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2023/02/09/hassgetstate",rel:"noopener noreferrer",target:"_blank",children:"HassGetState 意图"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2023/02/08/sensor_presentation_rounding",rel:"noopener noreferrer",target:"_blank",children:"显示传感器状态时使用的小数位数现在可配置"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2023/02/06/translations-files-removed-from-core",rel:"noopener noreferrer",target:"_blank",children:"从 Core 仓库中移除翻译文件"})}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"所有更改",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#所有更改",children:"#"}),"所有更改"]}),`
`,(0,s.jsxs)(r.p,{children:["当然，此版本中还有更多内容。您可以在此处找到所有更改的列表：",(0,s.jsx)(r.a,{href:"/home-assistant/changelogs/core-2023.3.html",children:"Home Assistant Core 2023.3 完整更新日志"})]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...t.R(),...e.components};return r?(0,s.jsx)(r,{...e,children:(0,s.jsx)(i,{...e})}):i(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2023-03-01-release-20233.md"]={toc:[{id:"重启-home-assistant",text:"重启 Home Assistant",depth:2},{id:"向-assist-询问事物的当前状态",text:"向 Assist 询问事物的当前状态",depth:2},{id:"更简洁的实体信息对话框",text:"更简洁的实体信息对话框",depth:2},{id:"灯开关和警报器实体的新对话框",text:"灯、开关和警报器实体的新对话框",depth:2},{id:"传感器显示精度",text:"传感器显示精度",depth:2},{id:"全新的创建自动化对话框",text:"全新的创建自动化对话框",depth:2},{id:"thread-与-matter",text:"Thread 与 Matter",depth:2},{id:"python-311-支持",text:"Python 3.11 支持",depth:2},{id:"其他值得关注的变更",text:"其他值得关注的变更",depth:2},{id:"新增集成",text:"新增集成",depth:2},{id:"202331-版本---3月2日",text:"2023.3.1 版本 - 3月2日",depth:2},{id:"202332-版本---3月8日",text:"2023.3.2 版本 - 3月8日",depth:2},{id:"202333-版本---3月9日",text:"2023.3.3 版本 - 3月9日",depth:2},{id:"202334-版本---3月13日",text:"2023.3.4 版本 - 3月13日",depth:2},{id:"202335-版本---3月16日",text:"2023.3.5 版本 - 3月16日",depth:2},{id:"202336-版本---3月22日",text:"2023.3.6 版本 - 3月22日",depth:2},{id:"需要帮助加入社区",text:"需要帮助？加入社区！",depth:2},{id:"不向后兼容的变更",text:"不向后兼容的变更",depth:2},{id:"所有更改",text:"所有更改",depth:2}],title:"2023.3: Dialogs!",headingTitle:"2023.3: Dialogs!",frontmatter:{title:"2023.3: Dialogs!",description:"全新的重启对话框，向 Assist 询问家中状态，灯光和开关的惊艳新对话框，Thread 和 Matter 更新，控制传感器精度，以及 Python 3.11 支持。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"全新的重启对话框，向 Assist 询问家中状态，灯光和开关的惊艳新对话框，Thread 和 Matter 更新，控制传感器精度，以及 Python 3.11 支持。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},n.d(r,{},{default:h})}}]);