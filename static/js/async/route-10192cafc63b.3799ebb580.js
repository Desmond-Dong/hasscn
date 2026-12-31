"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["hgx"],{ZED(e,r,n){n.N(r);var t=n.r("X1"),s=n.r("l");function o(e){let r={a:"a",blockquote:"blockquote",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",pre:"pre",span:"span",summary:"summary",ul:"ul",...s.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(r.h1,{id:"202211-a-heck-of-a-release",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#202211-a-heck-of-a-release",children:"#"}),"2022.11: A heck of a release!"]}),`
`,(0,t.jsx)(r.p,{children:(0,t.jsx)(r.a,{href:"/home-assistant/integrations/#version/2022.11",children:(0,t.jsx)(r.img,{src:"/home-assistant/images/blog/2022-11/social.png",style:{border:"0",boxShadow:"none"}})})}),`
`,(0,t.jsx)(r.p,{children:"Home Assistant Core 2022.11！🎉"}),`
`,(0,t.jsxs)(r.p,{children:[`这个十一月已经很有圣诞节的气氛了🎄，这真是一次
重磅发布！"奇葩月"（`,(0,t.jsx)(r.a,{href:"/home-assistant/blog/2022-09-30-the-month-of-what-the-heck.html",children:'Month of "What the Heck?!"'}),`）中的不少建议
已经落地！准备好拆礼物了吗？🎁`]}),`
`,(0,t.jsxs)(r.p,{children:[`说到 WTH 月，它已经结束了。嗯，至少算是结束了。现在已不再接受
新的话题/建议，但`,(0,t.jsx)(r.a,{href:"https://community.home-assistant.io/c/what-the-heck/56",rel:"noopener noreferrer",target:"_blank",children:"已有的话题"}),`
仍然开放讨论，并且可以继续投票。我很期待在接下来的版本中看到
更多这些 WTH 被解决。`]}),`
`,(0,t.jsx)(r.p,{children:`这次发布包含太多好东西了，我都很难挑出一个最爱。用水量统计？
我真不确定，所以我就长话短说了。在下面的评论中告诉我你的最爱吧！`}),`
`,(0,t.jsx)(r.p,{children:"祝您使用愉快！"}),`
`,(0,t.jsx)(r.p,{children:"../Frenck"}),`
`,(0,t.jsxs)(r.p,{children:[`PS：本月没有发布派对直播，
欢迎在 2022 年 11 月 13 日星期日（太平洋时间上午 11:00 / 中欧时间 20:00）
`,(0,t.jsx)(r.a,{href:"https://www.youtube.com/watch?v=D936T1Ze8-4",rel:"noopener noreferrer",target:"_blank",children:"加入我们"}),`参加
`,(0,t.jsx)(r.a,{href:"https://www.youtube.com/watch?v=D936T1Ze8-4",rel:"noopener noreferrer",target:"_blank",children:"State of the Open Home"}),"。"]}),`
`,`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#tile-card",children:"Tile 卡片"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#statistic-card",children:"Statistic 卡片"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#smarter-reloading-of-automation--scripts",children:"更智能的自动化与脚本重载"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#getting-insights-into-water-usage",children:"深入了解用水量"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#color-temperatures-in-kelvin",children:"以开尔文为单位的色温"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#long-term-statistics-in-the-entity-dialogs",children:"实体对话框中的长期统计"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#the-first-day-of-the-week",children:"每周的第一天"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#new-templating-features",children:"新的模板功能"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#other-noteworthy-changes",children:"其他值得注意的变化"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#new-integrations",children:"新集成"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#integrations-now-available-to-set-up-from-the-ui",children:"现在可以通过 UI 设置的集成"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#release-2022111---november-3",children:"2022.11.1 版本 - 11 月 3 日"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#release-2022112---november-8",children:"2022.11.2 版本 - 11 月 8 日"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#release-2022113---november-16",children:"2022.11.3 版本 - 11 月 16 日"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#release-2022114---november-20",children:"2022.11.4 版本 - 11 月 20 日"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#release-2022115---november-30",children:"2022.11.5 版本 - 11 月 30 日"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#need-help-join-the-community",children:"需要帮助？加入社区！"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#backward-incompatible-changes",children:"不向后兼容的变更"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#all-changes",children:"所有变更"})}),`
`]}),`
`,(0,t.jsxs)(r.h2,{id:"tile-卡片",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#tile-卡片",children:"#"}),"Tile 卡片"]}),`
`,(0,t.jsx)(r.p,{children:'本次发布引入了一个新的仪表盘卡片："Tile"！'}),`
`,(0,t.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2022-11/tile-card.png",alt:"Screenshot showing a couple of tile cards"}),`
`,(0,t.jsx)(r.p,{children:`Tile 卡片是一个可爱的小卡片，可以快速概览一个实体。
点击图标可以切换实体状态，卡片的其余部分会打开"更多信息"对话框。`}),`
`,(0,t.jsxs)(r.p,{children:[(0,t.jsx)(r.a,{href:"/home-assistant/dashboards/tile.html",children:"在文档中阅读有关 Tile 卡片的更多信息"}),"。"]}),`
`,(0,t.jsx)(r.p,{children:`Tile 卡片的第一个迭代是本次发布中添加的首批卡片之一，
它为 Home Assistant 带来了一种全新的卡片风格。`}),`
`,(0,t.jsxs)(r.p,{children:[`好奇还会有什么新东西吗？加入我们的 State of the Open Home 直播。
`,(0,t.jsx)(r.a,{href:"https://www.youtube.com/watch?v=D936T1Ze8-4",rel:"noopener noreferrer",target:"_blank",children:"前往 YouTube 并点击铃铛 🔔"}),`，
这样我们开播时你就会收到通知！`]}),`
`,(0,t.jsxs)(r.h2,{id:"statistic-卡片",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#statistic-卡片",children:"#"}),"Statistic 卡片"]}),`
`,(0,t.jsxs)(r.p,{children:["更多卡片！我们已经有",(0,t.jsx)(r.a,{href:"/home-assistant/dashboards/statistics-graph.html",children:"Statistics Graph 卡片"}),`，
它可以用来显示实体长期统计的图表。
本次发布带来了"Statistic"卡片！`]}),`
`,(0,t.jsx)(r.p,{children:`顾名思义，"Statistic"卡片可以基于实体存储的长期统计数据显示
该实体的单个值。`}),`
`,(0,t.jsx)(r.p,{children:`例如，想在仪表盘上显示客厅本周的平均温度？你家今天的平均用电量？
你的太阳能电池板今天的峰值发电量？`}),`
`,(0,t.jsx)(r.p,{children:"是的，以上所有这些，这张卡片都能做到！"}),`
`,(0,t.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2022-11/statistic-card.png",alt:"Screenshot showing the UI editor of the statistic card and all of its options"}),`
`,(0,t.jsxs)(r.p,{children:[(0,t.jsx)(r.a,{href:"/home-assistant/dashboards/statistic.html",children:"在文档中阅读有关 Statistic 卡片的更多信息"}),"。"]}),`
`,(0,t.jsxs)(r.h2,{id:"更智能的自动化与脚本重载",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更智能的自动化与脚本重载",children:"#"}),"更智能的自动化与脚本重载"]}),`
`,(0,t.jsxs)(r.blockquote,{children:[`
`,(0,t.jsx)(r.p,{children:(0,t.jsx)(r.a,{href:"https://community.home-assistant.io/t/wth-do-all-automatons-get-reloaded-when-you-change-any-of-them/467270",rel:"noopener noreferrer",target:"_blank",children:"WTH：为什么修改任何一个自动化时，所有自动化都会被重载？"})}),`
`]}),`
`,(0,t.jsx)(r.p,{children:"好问题！而且那个 WTH 话题也获得了 180 多票！"}),`
`,(0,t.jsx)(r.p,{children:`当你在用户界面的编辑器中修改单个自动化或脚本时（或者重载基于 YAML
的自动化/脚本），它们全都会被重载。这意味着如果它们正在运行、
正在等待某些东西（延迟、事件，或者等待某个实体在一段时间内保持
某种状态），它们都会被重置。`}),`
`,(0,t.jsx)(r.p,{children:`本次发布改变了这一行为，解决了那个 WTH！只有实际被修改的自动化
才会被重载。所有其他的自动化将继续运行，不受影响。`}),`
`,(0,t.jsx)(r.p,{children:`这在 UI 中编辑自动化时有效，甚至在重载你可能使用的任何拆分 YAML
配置中的基于 YAML 的自动化时也有效。`}),`
`,(0,t.jsx)(r.p,{children:"哦，还有一个额外的好处：我们对脚本也应用了完全相同的机制！"}),`
`,(0,t.jsxs)(r.h2,{id:"深入了解用水量",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#深入了解用水量",children:"#"}),"深入了解用水量"]}),`
`,(0,t.jsxs)(r.p,{children:[`自从 Home Assistant 添加了能源管理功能以来，追踪用水量🚰的
需求一直不少。在本次 WTH 月中`,(0,t.jsx)(r.a,{href:"https://community.home-assistant.io/t/wth-do-we-have-energy-dashboard-and-no-water-dashboard/467168",rel:"noopener noreferrer",target:"_blank",children:"再次被提出"}),`，
获得了超过 370 票，显然大家都非常想要这个功能。`]}),`
`,(0,t.jsx)(r.p,{children:"本次发布增加了在能源仪表盘中监控用水量的功能！"}),`
`,(0,t.jsxs)(r.p,{children:[`虽然水严格来说不是"能源"，但它仍然是一种值得追踪的
`,(0,t.jsx)(r.a,{href:"https://en.wikipedia.org/wiki/Water_resources",rel:"noopener noreferrer",target:"_blank",children:"宝贵资源"}),`。在使用热水时，它通常与能源消耗（如燃气）
紧密相关，而获得的洞察可以帮助你通过减少用水量来降低生态足迹 🌎。`]}),`
`,(0,t.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2022-11/water-usage.png",alt:"The energy dashboard now includes your water usage"}),`
`,(0,t.jsxs)(r.p,{children:["一些集成，如 ",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/flo.html",children:"Flo"}),"、",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/flume.html",children:"Flume"}),` 和
`,(0,t.jsx)(r.a,{href:"/home-assistant/integrations/homewizard.html",children:"HomeWizard Energy"}),`，已经过调整以支持
用水量追踪。此外，你可以使用模板、MQTT 或 ESPHome 创建自己的
（需要 `,(0,t.jsx)(r.a,{href:"https://www.esphome.io/changelog/2022.10.0.html#release-2022-10-1-october-26",rel:"noopener noreferrer",target:"_blank",children:"ESPHome 2022.10.1 版本"}),"或更新版本）。"]}),`
`,(0,t.jsxs)(r.p,{children:[(0,t.jsx)(r.a,{href:"/home-assistant/docs/energy/water.html",children:"查看文档"}),`了解可用于追踪用水量的硬件选项，
或者如何构建自己的用水量传感器。`]}),`
`,(0,t.jsxs)(r.h2,{id:"以开尔文为单位的色温",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#以开尔文为单位的色温",children:"#"}),"以开尔文为单位的色温"]}),`
`,(0,t.jsxs)(r.p,{children:["另一个获得了近 150 票的 ",(0,t.jsx)(r.a,{href:"https://community.home-assistant.io/t/wth-is-light-temperature-not-in-kelvin/467449",rel:"noopener noreferrer",target:"_blank",children:"WTH 话题"}),`！
为什么 Home Assistant 不使用开尔文来表示色温？`]}),`
`,(0,t.jsx)(r.p,{children:`嗯，讲一点历史：Home Assistant 的故事很久很久以前是从飞利浦 Hue
开始的。而 Hue 使用的是 mired（微倒度）而不是开尔文来表示色温。`}),`
`,(0,t.jsx)(r.p,{children:`但如今，开尔文的使用要普遍得多。它甚至印在你购买的灯泡包装上。
所以，从今天起，Home Assistant 也使用开尔文了！`}),`
`,(0,t.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2022-11/kelvin.png",alt:"Screenshot showing the UI now uses the Kelvin unit to set the color temperature"}),`
`,(0,t.jsx)(r.p,{children:`开尔文现在是主要的色温单位。这意味着用户界面中显示的所有灯具
以及所有与色温相关的内容，现在都以开尔文为单位。`}),`
`,(0,t.jsx)(r.p,{children:`我们仍然支持老式的 mired。Mired 仍然可用，并会在需要时自动转换，
所以这不是一个破坏性变更 🎉`}),`
`,(0,t.jsxs)(r.p,{children:[`此外，如果设备或服务支持，集成现在可以选择直接使用开尔文。
`,(0,t.jsx)(r.a,{href:"/integrations/homekit",children:"HomeKit"}),"、",(0,t.jsx)(r.a,{href:"/integrations/shelly",children:"Shelly"}),`、
`,(0,t.jsx)(r.a,{href:"/integrations/fritzbox",children:"AVM FRITZ!SmartHome"})," 和 ",(0,t.jsx)(r.a,{href:"/integrations/lifx",children:"LIFX"})," 现在都原生使用开尔文。"]}),`
`,(0,t.jsxs)(r.h2,{id:"实体对话框中的长期统计",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体对话框中的长期统计",children:"#"}),"实体对话框中的长期统计"]}),`
`,(0,t.jsx)(r.p,{children:`实体的"更多信息"对话框现在使用长期统计来显示图表。
这使得这些对话框快了很多，尤其是在移动设备上。`}),`
`,(0,t.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2022-11/long-term-stats-more-info-dialog.png",alt:"Screenshot showing you can now set the day of the week from your user profile page"}),`
`,(0,t.jsxs)(r.h2,{id:"每周的第一天",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#每周的第一天",children:"#"}),"每周的第一天"]}),`
`,(0,t.jsxs)(r.p,{children:[`对我们许多人来说，一周的开始可能不同。根据你所在的位置、你的区域设置，
或者个人偏好，你的一周可能从星期六、星期日或星期一开始。正如
`,(0,t.jsx)(r.a,{href:"https://community.home-assistant.io/t/wth-week-starts-on-sunday/468998",rel:"noopener noreferrer",target:"_blank",children:"这个 WTH 话题"}),"中所指出的。"]}),`
`,(0,t.jsx)(r.p,{children:`Home Assistant 会尝试根据浏览器提供的信息自动检测一周的正确开始日。
但是，如果无法检测到，或者你有个人偏好，现在可以在你的用户资料中进行设置。`}),`
`,(0,t.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2022-11/first-day-of-the-week.png",alt:"Screenshot showing you can now set the day of the week from your user profile page"}),`
`,(0,t.jsxs)(r.p,{children:["你现在可以在 ",(0,t.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/profile/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(r.img,{src:"https://my.home-assistant.io/badges/profile.svg",alt:"Open in your user profile in your Home Assistant instance."})})," 设置一周的开始日。"]}),`
`,(0,t.jsx)(r.p,{children:`设置后，所有日期输入框、日期范围选择器、日程、日历，甚至自动化中的
时间条件，在显示周时都会考虑这一设置。`}),`
`,(0,t.jsxs)(r.h2,{id:"新的模板功能",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#新的模板功能",children:"#"}),"新的模板功能"]}),`
`,(0,t.jsx)(r.p,{children:"本次发布还为模板添加了一些很棒的新高级功能！"}),`
`,(0,t.jsxs)(r.p,{children:["源自",(0,t.jsx)(r.a,{href:"https://community.home-assistant.io/t/wth-state-based-jinja-functions-are-not-filters-or-tests/468187",rel:"noopener noreferrer",target:"_blank",children:"这个 WTH 话题"}),`：
你现在可以将 `,(0,t.jsx)(r.code,{children:"state_attr()"})," 和 ",(0,t.jsx)(r.code,{children:"states()"}),` 函数用作过滤器，
而 `,(0,t.jsx)(r.code,{children:"is_state()"})," 和 ",(0,t.jsx)(r.code,{children:"is_state_attr()"})," 函数现在可以用作测试。"]}),`
`,(0,t.jsxs)(r.p,{children:[(0,t.jsx)(r.code,{children:"average()"})," 函数现在接受一个默认值，这在无法计算平均值时会很有用。"]}),`
`,(0,t.jsxs)(r.p,{children:["最后，添加了 ",(0,t.jsx)(r.code,{children:"config_entry_id()"}),` 模板方法，它允许你使用集成提供的
某个实体来查找该集成配置条目的原生 ID。`]}),`
`,(0,t.jsxs)(r.p,{children:[`有关这些新功能以及 Home Assistant 模板功能的更多信息，
请`,(0,t.jsx)(r.a,{href:"/home-assistant/docs/templating.html",children:"查看文档"}),"。"]}),`
`,(0,t.jsxs)(r.h2,{id:"其他值得注意的变化",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他值得注意的变化",children:"#"}),"其他值得注意的变化"]}),`
`,(0,t.jsx)(r.p,{children:`本次发布还有更多精彩内容；以下是本次发布中其他一些
值得注意的变化：`}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsx)(r.li,{children:`默认仪表盘主题已进行调整，更接近新的 Material Design 3 指南。
卡片周围的边框现在采用描边（而不是阴影），圆角也稍微更圆了一些。`}),`
`,(0,t.jsxs)(r.li,{children:[`自动化和设备仪表盘现在每行都有图标，让它们看起来更加漂亮。
感谢 `,(0,t.jsx)(r.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"@bramkragten"})," 和 ",(0,t.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"}),"。"]}),`
`,(0,t.jsxs)(r.li,{children:[`提供燃气的实体的计量单位现在可以在 UI 中更改和转换。
感谢 `,(0,t.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[`Home Assistant 现在可以通过 UPnP/SSDP 被发现，这意味着你的实例
将显示在 Windows 网络中。感谢 `,(0,t.jsx)(r.a,{href:"https://github.com/StevenLooman",rel:"noopener noreferrer",target:"_blank",children:"@StevenLooman"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:["现在支持 ",(0,t.jsx)(r.a,{href:"/integrations/shelly",children:"Shelly"}),` Gen2 睡眠设备（电池供电）了！
感谢 `,(0,t.jsx)(r.a,{href:"https://github.com/thecode",rel:"noopener noreferrer",target:"_blank",children:"@thecode"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[`你现在可以在能源仪表盘中使用提供吉焦耳（GJ）的传感器。
感谢 `,(0,t.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"/integrations/update.mqtt",children:"MQTT"})," 集成现在支持[更新实体]！感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/bieniu",rel:"noopener noreferrer",target:"_blank",children:"@bieniu"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"/integrations/jellyfin",children:"Jellyfin"})," 集成添加了媒体播放器支持。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/Ongy",rel:"noopener noreferrer",target:"_blank",children:"@Ongy"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:['统计卡片现在支持"周"作为可能的周期。感谢 ',(0,t.jsx)(r.a,{href:"https://github.com/mib1185",rel:"noopener noreferrer",target:"_blank",children:"@mib1185"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"/docs/scripts/conditions/#sun-condition",children:"Sun condition"})," 现在可以同时设置 before 和 after。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/janick",rel:"noopener noreferrer",target:"_blank",children:"@janick"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[`"forked-daapd"项目已更名为"Owntone"。该集成现在也更名为
`,(0,t.jsx)(r.a,{href:"/integrations/forked_daapd",children:"Owntone"}),"！感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/uvjustin",rel:"noopener noreferrer",target:"_blank",children:"@uvjustin"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"/integrations/fully_kiosk",children:"Fully Kiosk Browser"}),` 现在提供服务，可以远程更改壁挂平板上的 URL。
感谢 `,(0,t.jsx)(r.a,{href:"https://github.com/cgarwood",rel:"noopener noreferrer",target:"_blank",children:"@cgarwood"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"/integrations/xiaomi_miio",children:"Xiaomi Miio"}),` 集成现在支持小米空气净化器 4 Lite 和 Roborock S7 MaxV。
感谢 `,(0,t.jsx)(r.a,{href:"https://github.com/alexdrl",rel:"noopener noreferrer",target:"_blank",children:"@alexdrl"})," 和 ",(0,t.jsx)(r.a,{href:"https://github.com/starkillerOG",rel:"noopener noreferrer",target:"_blank",children:"@starkillerOG"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"/integrations/unifi",children:"UniFi"}),` 集成现在为客户端和设备 PoE 提供每个端口的独立 PoE 控制
（交换机默认禁用）。感谢 `,(0,t.jsx)(r.a,{href:"https://github.com/Kane610",rel:"noopener noreferrer",target:"_blank",children:"@Kane610"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"/integrations/homekit_controller",children:"HomeKit Controller"}),` 集成现在支持加密的蓝牙通知，降低了状态变更
延迟以及与设备建立的活跃 BLE 连接数量。`]}),`
`,(0,t.jsxs)(r.li,{children:["设置新的",(0,t.jsx)(r.a,{href:"/integrations/generic",children:"Generic Camera"}),`时，系统会显示摄像头的预览，
让你知道它是否正常工作。不错！感谢 `,(0,t.jsx)(r.a,{href:"https://github.com/davet2001",rel:"noopener noreferrer",target:"_blank",children:"@davet2001"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:["以下（支持 YAML 的）集成添加了对 ",(0,t.jsx)(r.code,{children:"unique_id"}),` 的支持：
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"/integrations/bayesian",children:"Bayesian"}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/HarvsG",rel:"noopener noreferrer",target:"_blank",children:"@HarvsG"})," 添加"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"/integrations/min_max",children:"Min/Max"}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/gjohansson-ST",rel:"noopener noreferrer",target:"_blank",children:"@gjohansson-ST"})," 添加"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"/integrations/scrape",children:"Scrape"}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/epenet",rel:"noopener noreferrer",target:"_blank",children:"@epenet"})," 添加"]}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(r.h2,{id:"新集成",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#新集成",children:"#"}),"新集成"]}),`
`,(0,t.jsx)(r.p,{children:"我们欢迎本次发布中的以下新集成："}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"/integrations/airthings_ble",children:"Airthings BLE"}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/vincegio",rel:"noopener noreferrer",target:"_blank",children:"@vincegio"})," 添加"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"/integrations/oralb",children:"Oral-B"}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," 添加"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"/integrations/snooz",children:"SNOOZ"}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/AustinBrunkhorst",rel:"noopener noreferrer",target:"_blank",children:"@AustinBrunkhorst"})," 添加"]}),`
`]}),`
`,(0,t.jsxs)(r.h2,{id:"现在可以通过-ui-设置的集成",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#现在可以通过-ui-设置的集成",children:"#"}),"现在可以通过 UI 设置的集成"]}),`
`,(0,t.jsx)(r.p,{children:"以下集成现在可以通过 Home Assistant UI 使用："}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"/integrations/apcupsd",children:"APC UPS Daemon"}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/yuxincs",rel:"noopener noreferrer",target:"_blank",children:"@yuxincs"})," 完成"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"/integrations/zamg",children:"Zentralanstalt für Meteorologie und Geodynamik (ZAMG)"}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/killer0071234",rel:"noopener noreferrer",target:"_blank",children:"@killer0071234"})," 完成"]}),`
`]}),`
`,(0,t.jsxs)(r.h2,{id:"release-2022111---november-3",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#release-2022111---november-3",children:"#"}),"Release 2022.11.1 - November 3"]}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:["Update energyflip-client dependency to 0.2.2 (",(0,t.jsx)(r.a,{href:"https://github.com/dennisschroer",rel:"noopener noreferrer",target:"_blank",children:"@dennisschroer"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81426",rel:"noopener noreferrer",target:"_blank",children:"#81426"}),") (",(0,t.jsx)(r.a,{href:"/integrations/huisbaasje/",children:"huisbaasje docs"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Update pysnooz to 0.8.3 (",(0,t.jsx)(r.a,{href:"https://github.com/AustinBrunkhorst",rel:"noopener noreferrer",target:"_blank",children:"@AustinBrunkhorst"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81428",rel:"noopener noreferrer",target:"_blank",children:"#81428"}),") (",(0,t.jsx)(r.a,{href:"/integrations/snooz/",children:"snooz docs"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Fix eight sleep client creation (",(0,t.jsx)(r.a,{href:"https://github.com/raman325",rel:"noopener noreferrer",target:"_blank",children:"@raman325"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81440",rel:"noopener noreferrer",target:"_blank",children:"#81440"}),") (",(0,t.jsx)(r.a,{href:"/integrations/eight_sleep/",children:"eight_sleep docs"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Skip flume devices with location missing (",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81441",rel:"noopener noreferrer",target:"_blank",children:"#81441"}),") (",(0,t.jsx)(r.a,{href:"/integrations/flume/",children:"flume docs"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Fix SSDP failure to start on missing URLs (",(0,t.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81453",rel:"noopener noreferrer",target:"_blank",children:"#81453"}),") (",(0,t.jsx)(r.a,{href:"/integrations/ssdp/",children:"ssdp docs"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Bump aiohomekit to 2.2.14 (",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81454",rel:"noopener noreferrer",target:"_blank",children:"#81454"}),") (",(0,t.jsx)(r.a,{href:"/integrations/homekit_controller/",children:"homekit_controller docs"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Update cryptography to 38.0.3 (",(0,t.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81455",rel:"noopener noreferrer",target:"_blank",children:"#81455"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Fix HomeKit thermostat to take priority over fans (",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81473",rel:"noopener noreferrer",target:"_blank",children:"#81473"}),") (",(0,t.jsx)(r.a,{href:"/integrations/homekit/",children:"homekit docs"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Bump AIOAladdinConnect to 0.1.47 (",(0,t.jsx)(r.a,{href:"https://github.com/mkmer",rel:"noopener noreferrer",target:"_blank",children:"@mkmer"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81479",rel:"noopener noreferrer",target:"_blank",children:"#81479"}),") (",(0,t.jsx)(r.a,{href:"/integrations/aladdin_connect/",children:"aladdin_connect docs"}),")"]}),`
`]}),`
`,(0,t.jsxs)(r.h2,{id:"release-2022112---november-8",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#release-2022112---november-8",children:"#"}),"Release 2022.11.2 - November 8"]}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:["Fix scrape scan interval (",(0,t.jsx)(r.a,{href:"https://github.com/epenet",rel:"noopener noreferrer",target:"_blank",children:"@epenet"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81763",rel:"noopener noreferrer",target:"_blank",children:"#81763"}),") (",(0,t.jsx)(r.a,{href:"/integrations/scrape/",children:"scrape docs"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Fix ignored upnp discoveries not being matched when device changes its unique identifier (",(0,t.jsx)(r.a,{href:"https://github.com/StevenLooman",rel:"noopener noreferrer",target:"_blank",children:"@StevenLooman"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81240",rel:"noopener noreferrer",target:"_blank",children:"#81240"}),") (",(0,t.jsx)(r.a,{href:"/integrations/upnp/",children:"upnp docs"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Align esphome ble client notify behavior to match BlueZ (",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81463",rel:"noopener noreferrer",target:"_blank",children:"#81463"}),") (",(0,t.jsx)(r.a,{href:"/integrations/esphome/",children:"esphome docs"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Bump nexia to 2.0.6 (",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81474",rel:"noopener noreferrer",target:"_blank",children:"#81474"}),") (",(0,t.jsx)(r.a,{href:"/integrations/nexia/",children:"nexia docs"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Bump oralb-ble to 0.10.1 (",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81491",rel:"noopener noreferrer",target:"_blank",children:"#81491"}),") (",(0,t.jsx)(r.a,{href:"/integrations/oralb/",children:"oralb docs"}),") (dependency)"]}),`
`,(0,t.jsxs)(r.li,{children:["Fix lifx.set_state so it works with kelvin and color_temp_kelvin and color names (",(0,t.jsx)(r.a,{href:"https://github.com/Djelibeybi",rel:"noopener noreferrer",target:"_blank",children:"@Djelibeybi"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81515",rel:"noopener noreferrer",target:"_blank",children:"#81515"}),") (",(0,t.jsx)(r.a,{href:"/integrations/lifx/",children:"lifx docs"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Add additional coverage for adding multiple elkm1 instances (",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81528",rel:"noopener noreferrer",target:"_blank",children:"#81528"}),") (",(0,t.jsx)(r.a,{href:"/integrations/elkm1/",children:"elkm1 docs"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Bump oralb-ble to 0.10.2 (",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81537",rel:"noopener noreferrer",target:"_blank",children:"#81537"}),") (",(0,t.jsx)(r.a,{href:"/integrations/oralb/",children:"oralb docs"}),") (dependency)"]}),`
`,(0,t.jsxs)(r.li,{children:["Bump pyairvisual to 2022.11.1 (",(0,t.jsx)(r.a,{href:"https://github.com/bachya",rel:"noopener noreferrer",target:"_blank",children:"@bachya"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81556",rel:"noopener noreferrer",target:"_blank",children:"#81556"}),") (",(0,t.jsx)(r.a,{href:"/integrations/airvisual/",children:"airvisual docs"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Bump gcal_sync to 4.0.0 (",(0,t.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81562",rel:"noopener noreferrer",target:"_blank",children:"#81562"}),") (",(0,t.jsx)(r.a,{href:"/integrations/google/",children:"google docs"}),") (dependency)"]}),`
`,(0,t.jsxs)(r.li,{children:["Fix Shelly Plus HT missing battery entity (",(0,t.jsx)(r.a,{href:"https://github.com/thecode",rel:"noopener noreferrer",target:"_blank",children:"@thecode"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81564",rel:"noopener noreferrer",target:"_blank",children:"#81564"}),") (",(0,t.jsx)(r.a,{href:"/integrations/shelly/",children:"shelly docs"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Fix watermeter issue for old P1 Monitor versions (",(0,t.jsx)(r.a,{href:"https://github.com/klaasnicolaas",rel:"noopener noreferrer",target:"_blank",children:"@klaasnicolaas"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81570",rel:"noopener noreferrer",target:"_blank",children:"#81570"}),") (",(0,t.jsx)(r.a,{href:"/integrations/p1_monitor/",children:"p1_monitor docs"}),") (dependency)"]}),`
`,(0,t.jsxs)(r.li,{children:["Bump pylitterbot to 2022.11.0 (",(0,t.jsx)(r.a,{href:"https://github.com/natekspencer",rel:"noopener noreferrer",target:"_blank",children:"@natekspencer"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81572",rel:"noopener noreferrer",target:"_blank",children:"#81572"}),") (",(0,t.jsx)(r.a,{href:"/integrations/litterrobot/",children:"litterrobot docs"}),") (dependency)"]}),`
`,(0,t.jsxs)(r.li,{children:["Fix HomeKit reset accessory procedure (",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81573",rel:"noopener noreferrer",target:"_blank",children:"#81573"}),") (",(0,t.jsx)(r.a,{href:"/integrations/homekit/",children:"homekit docs"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Ensure HomeKit temperature controls appear before fan controls on thermostat accessories (",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81586",rel:"noopener noreferrer",target:"_blank",children:"#81586"}),") (",(0,t.jsx)(r.a,{href:"/integrations/homekit/",children:"homekit docs"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Bump ZHA quirks and associated changes (",(0,t.jsx)(r.a,{href:"https://github.com/dmulcahey",rel:"noopener noreferrer",target:"_blank",children:"@dmulcahey"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81587",rel:"noopener noreferrer",target:"_blank",children:"#81587"}),") (",(0,t.jsx)(r.a,{href:"/integrations/zha/",children:"zha docs"}),") (dependency)"]}),`
`,(0,t.jsxs)(r.li,{children:["Always use Celsius in Shelly integration, part 2 (",(0,t.jsx)(r.a,{href:"https://github.com/bieniu",rel:"noopener noreferrer",target:"_blank",children:"@bieniu"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81602",rel:"noopener noreferrer",target:"_blank",children:"#81602"}),") (",(0,t.jsx)(r.a,{href:"/integrations/shelly/",children:"shelly docs"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Bump PyXiaomiGateway to 0.14.3 (",(0,t.jsx)(r.a,{href:"https://github.com/syssi",rel:"noopener noreferrer",target:"_blank",children:"@syssi"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81603",rel:"noopener noreferrer",target:"_blank",children:"#81603"}),") (dependency)"]}),`
`,(0,t.jsxs)(r.li,{children:["Fix invalid min and max color temp in bad ZHA light devices (",(0,t.jsx)(r.a,{href:"https://github.com/dmulcahey",rel:"noopener noreferrer",target:"_blank",children:"@dmulcahey"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81604",rel:"noopener noreferrer",target:"_blank",children:"#81604"}),") (",(0,t.jsx)(r.a,{href:"/integrations/zha/",children:"zha docs"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Fix repeating SSDP errors by checking address scope_ids and proper hostname (",(0,t.jsx)(r.a,{href:"https://github.com/StevenLooman",rel:"noopener noreferrer",target:"_blank",children:"@StevenLooman"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81611",rel:"noopener noreferrer",target:"_blank",children:"#81611"}),") (",(0,t.jsx)(r.a,{href:"/integrations/upnp/",children:"upnp docs"}),") (",(0,t.jsx)(r.a,{href:"/integrations/yeelight/",children:"yeelight docs"}),") (",(0,t.jsx)(r.a,{href:"/integrations/dlna_dmr/",children:"dlna_dmr docs"}),") (",(0,t.jsx)(r.a,{href:"/integrations/samsungtv/",children:"samsungtv docs"}),") (",(0,t.jsx)(r.a,{href:"/integrations/ssdp/",children:"ssdp docs"}),") (",(0,t.jsx)(r.a,{href:"/integrations/dlna_dms/",children:"dlna_dms docs"}),") (dependency)"]}),`
`,(0,t.jsxs)(r.li,{children:["Bump plugwise to v0.25.7 (",(0,t.jsx)(r.a,{href:"https://github.com/bouwew",rel:"noopener noreferrer",target:"_blank",children:"@bouwew"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81612",rel:"noopener noreferrer",target:"_blank",children:"#81612"}),") (",(0,t.jsx)(r.a,{href:"/integrations/plugwise/",children:"plugwise docs"}),") (dependency)"]}),`
`,(0,t.jsxs)(r.li,{children:["Fix homekit bridge iid allocations (",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81613",rel:"noopener noreferrer",target:"_blank",children:"#81613"}),") (",(0,t.jsx)(r.a,{href:"/integrations/homekit/",children:"homekit docs"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Bump venstarcolortouch to 0.19 to fix API rev 3 devices (",(0,t.jsx)(r.a,{href:"https://github.com/garbled1",rel:"noopener noreferrer",target:"_blank",children:"@garbled1"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81614",rel:"noopener noreferrer",target:"_blank",children:"#81614"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Ignore unspecified addresses from zeroconf (",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81620",rel:"noopener noreferrer",target:"_blank",children:"#81620"}),") (",(0,t.jsx)(r.a,{href:"/integrations/zeroconf/",children:"zeroconf docs"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Bump aiohomekit to 2.2.16 (",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81621",rel:"noopener noreferrer",target:"_blank",children:"#81621"}),") (",(0,t.jsx)(r.a,{href:"/integrations/homekit_controller/",children:"homekit_controller docs"}),") (dependency)"]}),`
`,(0,t.jsxs)(r.li,{children:["Bump oralb-ble to 0.13.0 (",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81622",rel:"noopener noreferrer",target:"_blank",children:"#81622"}),") (",(0,t.jsx)(r.a,{href:"/integrations/oralb/",children:"oralb docs"}),") (dependency)"]}),`
`,(0,t.jsxs)(r.li,{children:["Fix creating multiple ElkM1 systems with TLS 1.2 (",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81627",rel:"noopener noreferrer",target:"_blank",children:"#81627"}),") (",(0,t.jsx)(r.a,{href:"/integrations/elkm1/",children:"elkm1 docs"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Fix situation where deCONZ sensor platform setup would fail (",(0,t.jsx)(r.a,{href:"https://github.com/Kane610",rel:"noopener noreferrer",target:"_blank",children:"@Kane610"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81629",rel:"noopener noreferrer",target:"_blank",children:"#81629"}),") (",(0,t.jsx)(r.a,{href:"/integrations/deconz/",children:"deconz docs"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Add missing h2 dep to iaqualink (",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81630",rel:"noopener noreferrer",target:"_blank",children:"#81630"}),") (",(0,t.jsx)(r.a,{href:"/integrations/iaqualink/",children:"iaqualink docs"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Bump pyatmo to 7.4.0 (",(0,t.jsx)(r.a,{href:"https://github.com/cgtobi",rel:"noopener noreferrer",target:"_blank",children:"@cgtobi"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81636",rel:"noopener noreferrer",target:"_blank",children:"#81636"}),") (",(0,t.jsx)(r.a,{href:"/integrations/netatmo/",children:"netatmo docs"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Fix Bravia TV options flow when device is off (",(0,t.jsx)(r.a,{href:"https://github.com/Drafteed",rel:"noopener noreferrer",target:"_blank",children:"@Drafteed"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81644",rel:"noopener noreferrer",target:"_blank",children:"#81644"}),") (",(0,t.jsx)(r.a,{href:"/integrations/braviatv/",children:"braviatv docs"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Bump aiohomekit to 2.2.17 (",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81657",rel:"noopener noreferrer",target:"_blank",children:"#81657"}),") (",(0,t.jsx)(r.a,{href:"/integrations/homekit_controller/",children:"homekit_controller docs"}),") (dependency)"]}),`
`,(0,t.jsxs)(r.li,{children:["Fix missing RainMachine restrictions switches (",(0,t.jsx)(r.a,{href:"https://github.com/bachya",rel:"noopener noreferrer",target:"_blank",children:"@bachya"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81673",rel:"noopener noreferrer",target:"_blank",children:"#81673"}),") (",(0,t.jsx)(r.a,{href:"/integrations/rainmachine/",children:"rainmachine docs"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Bump bluetooth-adapters to 0.7.0 (",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81576",rel:"noopener noreferrer",target:"_blank",children:"#81576"}),") (",(0,t.jsx)(r.a,{href:"/integrations/bluetooth/",children:"bluetooth docs"}),") (dependency)"]}),`
`,(0,t.jsxs)(r.li,{children:["Bump bleak-retry-connector to 2.8.3 (",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81675",rel:"noopener noreferrer",target:"_blank",children:"#81675"}),") (",(0,t.jsx)(r.a,{href:"/integrations/bluetooth/",children:"bluetooth docs"}),") (dependency)"]}),`
`,(0,t.jsxs)(r.li,{children:["Bump aioesphomeapi to 11.4.3 (",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81676",rel:"noopener noreferrer",target:"_blank",children:"#81676"}),") (",(0,t.jsx)(r.a,{href:"/integrations/esphome/",children:"esphome docs"}),") (dependency)"]}),`
`,(0,t.jsxs)(r.li,{children:["Bump bleak to 0.19.2 (",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81688",rel:"noopener noreferrer",target:"_blank",children:"#81688"}),") (",(0,t.jsx)(r.a,{href:"/integrations/bluetooth/",children:"bluetooth docs"}),") (dependency)"]}),`
`,(0,t.jsxs)(r.li,{children:["Restore negative values for shelly power factors (",(0,t.jsx)(r.a,{href:"https://github.com/chemelli74",rel:"noopener noreferrer",target:"_blank",children:"@chemelli74"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81689",rel:"noopener noreferrer",target:"_blank",children:"#81689"}),") (",(0,t.jsx)(r.a,{href:"/integrations/shelly/",children:"shelly docs"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Bump aiohomekit to 2.2.18 (",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81693",rel:"noopener noreferrer",target:"_blank",children:"#81693"}),") (",(0,t.jsx)(r.a,{href:"/integrations/homekit_controller/",children:"homekit_controller docs"}),") (dependency)"]}),`
`,(0,t.jsxs)(r.li,{children:["Bump aiopyarr to 22.11.0 (",(0,t.jsx)(r.a,{href:"https://github.com/tkdrob",rel:"noopener noreferrer",target:"_blank",children:"@tkdrob"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81694",rel:"noopener noreferrer",target:"_blank",children:"#81694"}),") (",(0,t.jsx)(r.a,{href:"/integrations/sonarr/",children:"sonarr docs"}),") (",(0,t.jsx)(r.a,{href:"/integrations/radarr/",children:"radarr docs"}),") (",(0,t.jsx)(r.a,{href:"/integrations/lidarr/",children:"lidarr docs"}),") (dependency)"]}),`
`,(0,t.jsxs)(r.li,{children:["Fix flapping logbook tests (",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81695",rel:"noopener noreferrer",target:"_blank",children:"#81695"}),") (",(0,t.jsx)(r.a,{href:"/integrations/logbook/",children:"logbook docs"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Adjust REST schema validation (",(0,t.jsx)(r.a,{href:"https://github.com/epenet",rel:"noopener noreferrer",target:"_blank",children:"@epenet"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81723",rel:"noopener noreferrer",target:"_blank",children:"#81723"}),") (",(0,t.jsx)(r.a,{href:"/integrations/rest/",children:"rest docs"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Fix check for duplicate config entry reauth when context is passed or augmented (",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81753",rel:"noopener noreferrer",target:"_blank",children:"#81753"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Use more efficient async_progress_by_handler call in async_start_reauth (",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81757",rel:"noopener noreferrer",target:"_blank",children:"#81757"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Partially revert google local sync for search cases (",(0,t.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81761",rel:"noopener noreferrer",target:"_blank",children:"#81761"}),") (",(0,t.jsx)(r.a,{href:"/integrations/google/",children:"google docs"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Fix rest import (",(0,t.jsx)(r.a,{href:"https://github.com/epenet",rel:"noopener noreferrer",target:"_blank",children:"@epenet"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81784",rel:"noopener noreferrer",target:"_blank",children:"#81784"}),") (",(0,t.jsx)(r.a,{href:"/integrations/rest/",children:"rest docs"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Update frontend to 20221108.0 (",(0,t.jsx)(r.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"@bramkragten"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81787",rel:"noopener noreferrer",target:"_blank",children:"#81787"}),") (",(0,t.jsx)(r.a,{href:"/integrations/frontend/",children:"frontend docs"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Retry tibber setup (",(0,t.jsx)(r.a,{href:"https://github.com/ztamas83",rel:"noopener noreferrer",target:"_blank",children:"@ztamas83"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81785",rel:"noopener noreferrer",target:"_blank",children:"#81785"}),") (",(0,t.jsx)(r.a,{href:"/integrations/tibber/",children:"tibber docs"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Fix off by one in HomeKit iid allocator (",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81793",rel:"noopener noreferrer",target:"_blank",children:"#81793"}),") (",(0,t.jsx)(r.a,{href:"/integrations/homekit/",children:"homekit docs"}),")"]}),`
`]}),`
`,(0,t.jsxs)(r.h2,{id:"release-2022113---november-16",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#release-2022113---november-16",children:"#"}),"Release 2022.11.3 - November 16"]}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:["修复 UniFi 中 2022.11.2 版本里阻止客户端切换的问题（",(0,t.jsx)(r.a,{href:"https://github.com/Kane610",rel:"noopener noreferrer",target:"_blank",children:"@Kane610"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81884",rel:"noopener noreferrer",target:"_blank",children:"#81884"}),"）（[unifi 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 Z-Wave JS 窗帘停止支持（",(0,t.jsx)(r.a,{href:"https://github.com/Yukon",rel:"noopener noreferrer",target:"_blank",children:"@Yukon"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/78723",rel:"noopener noreferrer",target:"_blank",children:"#78723"}),"）（[zwave_js 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 HomeKit 触发器配件的不稳定性（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/80703",rel:"noopener noreferrer",target:"_blank",children:"#80703"}),"）（[homekit 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 fibaro 集成中的加速度传感器（",(0,t.jsx)(r.a,{href:"https://github.com/rappenze",rel:"noopener noreferrer",target:"_blank",children:"@rappenze"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81237",rel:"noopener noreferrer",target:"_blank",children:"#81237"}),"）（[fibaro 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 Fully Kiosk 启动应用服务字段（",(0,t.jsx)(r.a,{href:"https://github.com/chpego",rel:"noopener noreferrer",target:"_blank",children:"@chpego"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81738",rel:"noopener noreferrer",target:"_blank",children:"#81738"}),"）（[fully_kiosk 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 ibeacon 源属性未更新问题（",(0,t.jsx)(r.a,{href:"https://github.com/multigcs",rel:"noopener noreferrer",target:"_blank",children:"@multigcs"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81740",rel:"noopener noreferrer",target:"_blank",children:"#81740"}),"）（[ibeacon 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 huawei-lte-api 升级到 1.6.7，修复用户名称为空的问题（",(0,t.jsx)(r.a,{href:"https://github.com/scop",rel:"noopener noreferrer",target:"_blank",children:"@scop"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81751",rel:"noopener noreferrer",target:"_blank",children:"#81751"}),"）（[huawei_lte 文档]）（依赖）"]}),`
`,(0,t.jsxs)(r.li,{children:["更改 life360 超时与重试设置（",(0,t.jsx)(r.a,{href:"https://github.com/pnbruckner",rel:"noopener noreferrer",target:"_blank",children:"@pnbruckner"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81799",rel:"noopener noreferrer",target:"_blank",children:"#81799"}),"）（[life360 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 switchbot 在不可用后无法重新变为可用的问题（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81822",rel:"noopener noreferrer",target:"_blank",children:"#81822"}),"）（[switchbot 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复数据存在空洞时 statistic_during_period 的问题（",(0,t.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81847",rel:"noopener noreferrer",target:"_blank",children:"#81847"}),"）（[recorder 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 rest 架构定义（",(0,t.jsx)(r.a,{href:"https://github.com/epenet",rel:"noopener noreferrer",target:"_blank",children:"@epenet"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81857",rel:"noopener noreferrer",target:"_blank",children:"#81857"}),"）（[rest 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 aiohomekit 升级到 2.2.19（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81867",rel:"noopener noreferrer",target:"_blank",children:"#81867"}),"）（[homekit_controller 文档]）（依赖）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 homekit_controller 气候实体在切换模式时未变为活动状态的问题（",(0,t.jsx)(r.a,{href:"https://github.com/Jc2k",rel:"noopener noreferrer",target:"_blank",children:"@Jc2k"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81868",rel:"noopener noreferrer",target:"_blank",children:"#81868"}),"）（[homekit_controller 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 oralb-ble 升级到 0.14.1（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81869",rel:"noopener noreferrer",target:"_blank",children:"#81869"}),"）（[oralb 文档]）（依赖）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 gcal_sync 升级到 4.0.1，修复 Google Calendar 配置流程（",(0,t.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81873",rel:"noopener noreferrer",target:"_blank",children:"#81873"}),"）（[google 文档]）（依赖）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 ZHA 配置 API（",(0,t.jsx)(r.a,{href:"https://github.com/dmulcahey",rel:"noopener noreferrer",target:"_blank",children:"@dmulcahey"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81874",rel:"noopener noreferrer",target:"_blank",children:"#81874"}),"）（[zha 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["为 free/busy 读取器将 Google 日历回退到旧 API（",(0,t.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81894",rel:"noopener noreferrer",target:"_blank",children:"#81894"}),"）（[google 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复缺少固件补丁文件的蓝牙适配器无法被发现的问题（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81926",rel:"noopener noreferrer",target:"_blank",children:"#81926"}),"）（[bluetooth 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 aioridwell 升级到 2022.11.0（",(0,t.jsx)(r.a,{href:"https://github.com/bachya",rel:"noopener noreferrer",target:"_blank",children:"@bachya"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81929",rel:"noopener noreferrer",target:"_blank",children:"#81929"}),"）（[ridwell 文档]）（依赖）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 esphome bleak 客户端过晚发现断开连接的问题（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81932",rel:"noopener noreferrer",target:"_blank",children:"#81932"}),"）（[esphome 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 bleak-retry-connector 升级到 2.8.4（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81937",rel:"noopener noreferrer",target:"_blank",children:"#81937"}),"）（[bluetooth 文档]）（依赖）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 PySwitchbot 升级到 0.20.3（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81938",rel:"noopener noreferrer",target:"_blank",children:"#81938"}),"）（[switchbot 文档]）（依赖）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 ONVIF 订阅错误（",(0,t.jsx)(r.a,{href:"https://github.com/dgomes",rel:"noopener noreferrer",target:"_blank",children:"@dgomes"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81965",rel:"noopener noreferrer",target:"_blank",children:"#81965"}),"）（[onvif 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 ZHA quirks 库升级到 0.0.86（",(0,t.jsx)(r.a,{href:"https://github.com/dmulcahey",rel:"noopener noreferrer",target:"_blank",children:"@dmulcahey"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81966",rel:"noopener noreferrer",target:"_blank",children:"#81966"}),"）（[zha 文档]）（依赖）"]}),`
`,(0,t.jsxs)(r.li,{children:["增加 Flume 的设备使用量更新间隔（",(0,t.jsx)(r.a,{href:"https://github.com/jeeftor",rel:"noopener noreferrer",target:"_blank",children:"@jeeftor"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81968",rel:"noopener noreferrer",target:"_blank",children:"#81968"}),"）（[flume 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 oralb-ble 升级到 0.14.2（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81969",rel:"noopener noreferrer",target:"_blank",children:"#81969"}),"）（[oralb 文档]）（依赖）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 gcal_sync 升级到 4.0.2（",(0,t.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82017",rel:"noopener noreferrer",target:"_blank",children:"#82017"}),"）（[google 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 airthings-ble 升级到 0.5.3（",(0,t.jsx)(r.a,{href:"https://github.com/vincegio",rel:"noopener noreferrer",target:"_blank",children:"@vincegio"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82033",rel:"noopener noreferrer",target:"_blank",children:"#82033"}),"）（[airthings_ble 文档]）（依赖）"]}),`
`,(0,t.jsxs)(r.li,{children:["确保为品牌设置 config_flow 键（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82038",rel:"noopener noreferrer",target:"_blank",children:"#82038"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 pySwitchbot 升级到 0.20.4（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82055",rel:"noopener noreferrer",target:"_blank",children:"#82055"}),"）（[switchbot 文档]）（依赖）"]}),`
`,(0,t.jsxs)(r.li,{children:["恢复 lifx.set_state 的 color_temp 处理（",(0,t.jsx)(r.a,{href:"https://github.com/Djelibeybi",rel:"noopener noreferrer",target:"_blank",children:"@Djelibeybi"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82067",rel:"noopener noreferrer",target:"_blank",children:"#82067"}),"）（[lifx 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 growattServer 升级到 1.2.4（",(0,t.jsx)(r.a,{href:"https://github.com/muppet3000",rel:"noopener noreferrer",target:"_blank",children:"@muppet3000"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82071",rel:"noopener noreferrer",target:"_blank",children:"#82071"}),"）（[growatt_server 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 PySwitchbot 升级到 0.20.5（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82099",rel:"noopener noreferrer",target:"_blank",children:"#82099"}),"）（[switchbot 文档]）（依赖）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 sqlalchemy 更新到 1.4.44（",(0,t.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82129",rel:"noopener noreferrer",target:"_blank",children:"#82129"}),"）（[recorder 文档]）（[sql 文档]）（依赖）"]}),`
`,(0,t.jsxs)(r.li,{children:["在 MQTT update 更新时始终更新属性（",(0,t.jsx)(r.a,{href:"https://github.com/jbouwh",rel:"noopener noreferrer",target:"_blank",children:"@jbouwh"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82139",rel:"noopener noreferrer",target:"_blank",children:"#82139"}),"）（[mqtt 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["在 Onvif 中补充缺失的字符串（",(0,t.jsx)(r.a,{href:"https://github.com/tkdrob",rel:"noopener noreferrer",target:"_blank",children:"@tkdrob"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82141",rel:"noopener noreferrer",target:"_blank",children:"#82141"}),"）（[onvif 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 Google Sheets 公式输入（",(0,t.jsx)(r.a,{href:"https://github.com/tkdrob",rel:"noopener noreferrer",target:"_blank",children:"@tkdrob"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82157",rel:"noopener noreferrer",target:"_blank",children:"#82157"}),"）（[google_sheets 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 Growatt 电网输入能源仪表盘数值不正确的问题（",(0,t.jsx)(r.a,{href:"https://github.com/muppet3000",rel:"noopener noreferrer",target:"_blank",children:"@muppet3000"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82163",rel:"noopener noreferrer",target:"_blank",children:"#82163"}),"）（[growatt_server 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 homekit 测试中的静态版本（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82201",rel:"noopener noreferrer",target:"_blank",children:"#82201"}),"）（[homekit 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 nexia 紧急加热中缺失的 await（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82207",rel:"noopener noreferrer",target:"_blank",children:"#82207"}),"）（[nexia 文档]）"]}),`
`]}),`
`,(0,t.jsxs)(r.h2,{id:"2022114-版本---11-月-20-日",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#2022114-版本---11-月-20-日",children:"#"}),"2022.11.4 版本 - 11 月 20 日"]}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:["修复 0 值的移动平均（",(0,t.jsx)(r.a,{href:"https://github.com/daanbeverdam",rel:"noopener noreferrer",target:"_blank",children:"@daanbeverdam"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/80476",rel:"noopener noreferrer",target:"_blank",children:"#80476"}),"）（[filter 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["解决 Modbus 重新加载问题（",(0,t.jsx)(r.a,{href:"https://github.com/janiversen",rel:"noopener noreferrer",target:"_blank",children:"@janiversen"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82253",rel:"noopener noreferrer",target:"_blank",children:"#82253"}),"）（[modbus 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["为 nibe_heatpump 添加千瓦单位映射（",(0,t.jsx)(r.a,{href:"https://github.com/elupus",rel:"noopener noreferrer",target:"_blank",children:"@elupus"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82284",rel:"noopener noreferrer",target:"_blank",children:"#82284"}),"）（[nibe_heatpump 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 ",(0,t.jsx)(r.code,{children:"regenmaschine"})," 升级到 2022.11.0（",(0,t.jsx)(r.a,{href:"https://github.com/bachya",rel:"noopener noreferrer",target:"_blank",children:"@bachya"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82337",rel:"noopener noreferrer",target:"_blank",children:"#82337"}),"）（[rainmachine 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 pysma 升级到 0.7.3 版本（",(0,t.jsx)(r.a,{href:"https://github.com/rklomp",rel:"noopener noreferrer",target:"_blank",children:"@rklomp"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82343",rel:"noopener noreferrer",target:"_blank",children:"#82343"}),"）（[sma 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 flux_led 升级到 0.28.34（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82347",rel:"noopener noreferrer",target:"_blank",children:"#82347"}),"）（[flux_led 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 Netatmo 中无效的 configuration_url（",(0,t.jsx)(r.a,{href:"https://github.com/mib1185",rel:"noopener noreferrer",target:"_blank",children:"@mib1185"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82372",rel:"noopener noreferrer",target:"_blank",children:"#82372"}),"）（[netatmo 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 PyViCare 升级到 2.19.0（",(0,t.jsx)(r.a,{href:"https://github.com/TheJulianJES",rel:"noopener noreferrer",target:"_blank",children:"@TheJulianJES"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82381",rel:"noopener noreferrer",target:"_blank",children:"#82381"}),"）（[vicare 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 bleak-retry-connector 升级到 2.8.5（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82387",rel:"noopener noreferrer",target:"_blank",children:"#82387"}),"）（[bluetooth 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 xknx 更新到 1.2.1（",(0,t.jsx)(r.a,{href:"https://github.com/marvin-w",rel:"noopener noreferrer",target:"_blank",children:"@marvin-w"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82404",rel:"noopener noreferrer",target:"_blank",children:"#82404"}),"）（[knx 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["尝试修复 Flo 偶发的超时问题（",(0,t.jsx)(r.a,{href:"https://github.com/dmulcahey",rel:"noopener noreferrer",target:"_blank",children:"@dmulcahey"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82408",rel:"noopener noreferrer",target:"_blank",children:"#82408"}),"）（[flo 文档]）"]}),`
`,(0,t.jsxs)(r.li,{children:["防止 powerwall 在在线时切换地址（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82410",rel:"noopener noreferrer",target:"_blank",children:"#82410"}),"）（[powerwall 文档]）"]}),`
`]}),`
`,(0,t.jsxs)(r.h2,{id:"2022115-版本---11-月-30-日",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#2022115-版本---11-月-30-日",children:"#"}),"2022.11.5 版本 - 11 月 30 日"]}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:["将 pyotgw 升级到 2.1.3（",(0,t.jsx)(r.a,{href:"https://github.com/mvn23",rel:"noopener noreferrer",target:"_blank",children:"@mvn23"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82430",rel:"noopener noreferrer",target:"_blank",children:"#82430"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["升级 ZHA 依赖（",(0,t.jsx)(r.a,{href:"https://github.com/puddly",rel:"noopener noreferrer",target:"_blank",children:"@puddly"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82509",rel:"noopener noreferrer",target:"_blank",children:"#82509"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["确保 esphome 客户端任务会等待取消完成（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82547",rel:"noopener noreferrer",target:"_blank",children:"#82547"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 gcal_sync 升级到 4.0.3（",(0,t.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82606",rel:"noopener noreferrer",target:"_blank",children:"#82606"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 iBeacon 在随机 MAC 地址不频繁变更时意外变为不可用的问题（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82668",rel:"noopener noreferrer",target:"_blank",children:"#82668"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 HomeKit Controller 触发器在集成于启动后设置时未附加的问题（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82717",rel:"noopener noreferrer",target:"_blank",children:"#82717"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 pysensibo 升级到 1.0.21（",(0,t.jsx)(r.a,{href:"https://github.com/gjohansson-ST",rel:"noopener noreferrer",target:"_blank",children:"@gjohansson-ST"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82023",rel:"noopener noreferrer",target:"_blank",children:"#82023"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 pysensibo 升级到 1.0.22（",(0,t.jsx)(r.a,{href:"https://github.com/gjohansson-ST",rel:"noopener noreferrer",target:"_blank",children:"@gjohansson-ST"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82738",rel:"noopener noreferrer",target:"_blank",children:"#82738"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 pyTibber 更新到 0.26.1（",(0,t.jsx)(r.a,{href:"https://github.com/Danielhiversen",rel:"noopener noreferrer",target:"_blank",children:"@Danielhiversen"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82787",rel:"noopener noreferrer",target:"_blank",children:"#82787"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["添加缺失的 SimpliSafe 键盘电池传感器（",(0,t.jsx)(r.a,{href:"https://github.com/bachya",rel:"noopener noreferrer",target:"_blank",children:"@bachya"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82797",rel:"noopener noreferrer",target:"_blank",children:"#82797"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["添加缺失的 SimpliSafe 警报状态（",(0,t.jsx)(r.a,{href:"https://github.com/bachya",rel:"noopener noreferrer",target:"_blank",children:"@bachya"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82813",rel:"noopener noreferrer",target:"_blank",children:"#82813"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 ",(0,t.jsx)(r.code,{children:"simplisafe-python"})," 升级到 2022.11.2（",(0,t.jsx)(r.a,{href:"https://github.com/bachya",rel:"noopener noreferrer",target:"_blank",children:"@bachya"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/82943",rel:"noopener noreferrer",target:"_blank",children:"#82943"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.h2,{id:"需要帮助加入社区",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#需要帮助加入社区",children:"#"}),"需要帮助？加入社区！"]}),`
`,(0,t.jsx)(r.p,{children:"Home Assistant 拥有一个出色的用户社区，大家都非常乐意互相帮助。所以，加入我们吧！"}),`
`,(0,t.jsxs)(r.p,{children:["我们非常活跃的 ",(0,t.jsx)(r.a,{href:"https://www.home-assistant.io/join-chat",rel:"noopener noreferrer",target:"_blank",children:"Discord 聊天服务器"})," 是一个绝佳去处，别忘了加入我们精彩的",(0,t.jsx)(r.a,{href:"https://community.home-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"论坛"}),"。"]}),`
`,(0,t.jsxs)(r.p,{children:["发现了错误或问题？请在我们的",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/issues",rel:"noopener noreferrer",target:"_blank",children:"问题跟踪器"}),"中报告，以便修复！或者，查看",(0,t.jsx)(r.a,{href:"/home-assistant/help.html",children:"我们的帮助页面"}),"，了解你可以前往的更多地方。"]}),`
`,(0,t.jsxs)(r.p,{children:["你更喜欢使用电子邮件？",(0,t.jsx)(r.a,{href:"https://www.home-assistant.io/newsletter",rel:"noopener noreferrer",target:"_blank",children:"订阅我们的 Building the Open Home 新闻简报"}),"，将有关功能、社区动态以及其他关于构建开放之家新闻的最新资讯直接发送到你的收件箱。"]}),`
`,(0,t.jsxs)(r.h2,{id:"向后不兼容的变更",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#向后不兼容的变更",children:"#"}),"向后不兼容的变更"]}),`
`,(0,t.jsx)(r.p,{children:"以下是本次版本中按主题或集成列出的破坏性变更。点击其中一项，即可阅读有关该特定项目的破坏性变更详情。"}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"单位：每分钟转数 (rpm)"}),`
`,(0,t.jsxs)(r.p,{children:["多个集成会提供以每分钟转数为单位的传感器。在整个 Home Assistant 中，一直使用两种单位来表示该单位：",(0,t.jsx)(r.code,{children:"RPM"})," 和 ",(0,t.jsx)(r.code,{children:"rpm"}),"。"]}),`
`,(0,t.jsxs)(r.p,{children:["本次版本将把所有集成统一使用小写的 ",(0,t.jsx)(r.code,{children:"rpm"})," 变体。以下集成已作相应调整："]}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"/home-assistant/integrations/baf.html",children:"Big Ass Fans"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"/home-assistant/integrations/danfoss_air.html",children:"Danfoss Air"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"/home-assistant/integrations/glances.html",children:"Glances"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"/home-assistant/integrations/system_bridge.html",children:"System Bridge"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"/home-assistant/integrations/isy994.html",children:"Universal Devices ISY994"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"/home-assistant/integrations/vallox.html",children:"Vallox"})}),`
`]}),`
`,(0,t.jsx)(r.p,{children:"Home Assistant 会自动处理此单位变化。但是，如果你在外部记录历史数据（例如使用 InfluxDB），可能需要针对此变更进行调整。"}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/epenet",rel:"noopener noreferrer",target:"_blank",children:"@epenet"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/79986",rel:"noopener noreferrer",target:"_blank",children:"#79986"})," ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/79987",rel:"noopener noreferrer",target:"_blank",children:"#79987"})," ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/79988",rel:"noopener noreferrer",target:"_blank",children:"#79988"})," ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/79989",rel:"noopener noreferrer",target:"_blank",children:"#79989"})," ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/79990",rel:"noopener noreferrer",target:"_blank",children:"#79990"})," ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/79992",rel:"noopener noreferrer",target:"_blank",children:"#79992"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"Android IP Webcam"}),`
`,(0,t.jsx)(r.p,{children:"Android IP Webcam 集成此前已弃用的 YAML 配置已被移除。"}),`
`,(0,t.jsx)(r.p,{children:"Android IP Webcam 现在通过 UI 进行配置，任何现有的 YAML 配置都已在之前的版本中导入，现在可以安全地从你的 YAML 配置文件中移除。"}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/engrbm87",rel:"noopener noreferrer",target:"_blank",children:"@engrbm87"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/80875",rel:"noopener noreferrer",target:"_blank",children:"#80875"}),"）（",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/android_ip_webcam.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"Anthem A/V Receivers"}),`
`,(0,t.jsx)(r.p,{children:"Anthem A/V Receivers 集成此前已弃用的 YAML 配置已被移除。"}),`
`,(0,t.jsx)(r.p,{children:"Anthem A/V Receivers 现在通过 UI 进行配置，任何现有的 YAML 配置都已在之前的版本中导入，现在可以安全地从你的 YAML 配置文件中移除。"}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/gjohansson-ST",rel:"noopener noreferrer",target:"_blank",children:"@gjohansson-ST"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/79931",rel:"noopener noreferrer",target:"_blank",children:"#79931"}),"）（",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/anthemav.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"APC UPS Daemon"}),`
`,(0,t.jsxs)(r.p,{children:[(0,t.jsx)(r.code,{children:"UPS Last Self Test"})," 传感器已重命名为 ",(0,t.jsx)(r.code,{children:"UPS Self Test Result"}),"，并且新增的 ",(0,t.jsx)(r.code,{children:"UPS Last Self Test"})," 传感器会报告时间，而不是结果。"]}),`
`,(0,t.jsxs)(r.p,{children:["你可能需要在引用 ",(0,t.jsx)(r.code,{children:"sensor.ups_last_self_test"})," 实体的自动化和脚本中，将 ",(0,t.jsx)(r.code,{children:"sensor.ups_last_self_test"})," 替换为 ",(0,t.jsx)(r.code,{children:"sensor.ups_self_test_result"}),"。"]}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/definitio",rel:"noopener noreferrer",target:"_blank",children:"@definitio"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/80773",rel:"noopener noreferrer",target:"_blank",children:"#80773"}),"）（",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/apcupsd.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"Brother Printer"}),`
`,(0,t.jsxs)(r.p,{children:["传感器 ",(0,t.jsx)(r.code,{children:"drum remaining life"}),"、",(0,t.jsx)(r.code,{children:"black drum remaining life"}),"、",(0,t.jsx)(r.code,{children:"cyan drum remaining life"}),"、",(0,t.jsx)(r.code,{children:"magenta drum remaining life"})," 和 ",(0,t.jsx)(r.code,{children:"yellow drum remaining life"})," 的 ",(0,t.jsx)(r.code,{children:"counter"})," 和 ",(0,t.jsx)(r.code,{children:"remaining pages"})," 属性已迁移为各自专用的传感器实体。"]}),`
`,(0,t.jsx)(r.p,{children:"如果你在自动化或脚本中使用这些属性，则需要针对此变更进行调整。"}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/bieniu",rel:"noopener noreferrer",target:"_blank",children:"@bieniu"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/79932",rel:"noopener noreferrer",target:"_blank",children:"#79932"}),"）（",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/brother.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"ClickSend TTS"}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.code,{children:"ClickSend TTS"})," 通知服务中的 ",(0,t.jsx)(r.code,{children:"caller"})," 选项已被移除，因为它会导致调用实际上无法发出。"]}),`
`,(0,t.jsxs)(r.li,{children:["默认名称已从空名称更改为 ",(0,t.jsx)(r.code,{children:"clicksend_tts"}),"；否则该服务会显示为 ",(0,t.jsx)(r.code,{children:"notify.notify"}),"。现在，默认情况下它将显示为 ",(0,t.jsx)(r.code,{children:"notify.clicksend_tts"}),"。这可能会影响你的自动化或脚本。"]}),`
`,(0,t.jsx)(r.li,{children:"收件人的电话号码现在必须符合 E.164 格式。"}),`
`]}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/CharlieBailly",rel:"noopener noreferrer",target:"_blank",children:"@CharlieBailly"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/76669",rel:"noopener noreferrer",target:"_blank",children:"#76669"}),"）（",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/clicksend_tts.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"Coinbase"}),`
`,(0,t.jsx)(r.p,{children:"Coinbase 集成此前已弃用的 YAML 配置已被移除。"}),`
`,(0,t.jsx)(r.p,{children:"Coinbase 现在通过 UI 进行配置，任何现有的 YAML 配置都已在之前的版本中导入，现在可以安全地从你的 YAML 配置文件中移除。"}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/epenet",rel:"noopener noreferrer",target:"_blank",children:"@epenet"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/80084",rel:"noopener noreferrer",target:"_blank",children:"#80084"}),"）（",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/coinbase.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"Dark Sky"}),`
`,(0,t.jsx)(r.p,{children:"当 Darksky 配置为以美制单位报告时，降水强度的测量单位已从英寸更正为英寸/小时。"}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/epenet",rel:"noopener noreferrer",target:"_blank",children:"@epenet"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/80611",rel:"noopener noreferrer",target:"_blank",children:"#80611"}),"）（文档）"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"ecobee"}),`
`,(0,t.jsxs)(r.p,{children:["不再支持通过 YAML 配置中的平台部分来设置 ecobee 集成的 ",(0,t.jsx)(r.code,{children:"notify"})," 平台。可以安全地从你的 YAML 配置文件中移除 ",(0,t.jsx)(r.code,{children:"notify:"})," 下的 ",(0,t.jsx)(r.code,{children:"ecobee"})," 平台部分。"]}),`
`,(0,t.jsxs)(r.p,{children:["现在可以在通知服务调用中使用 ",(0,t.jsx)(r.code,{children:"target"})," 参数来指定恒温器索引。"]}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/kevdliu",rel:"noopener noreferrer",target:"_blank",children:"@kevdliu"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/78558",rel:"noopener noreferrer",target:"_blank",children:"#78558"}),"）（",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/ecobee.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"HERE Travel Time"}),`
`,(0,t.jsx)(r.p,{children:"路线传感器已被移除，因为它可能包含超出 Home Assistant 状态引擎所能容纳的数据量。请确保更新任何使用该传感器的自动化或脚本。"}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/eifinger",rel:"noopener noreferrer",target:"_blank",children:"@eifinger"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/79211",rel:"noopener noreferrer",target:"_blank",children:"#79211"}),"）（",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/here_travel_time.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"HomeKit"}),`
`,(0,t.jsx)(r.p,{children:"为符合 HomeKit 规范，HomeKit 实例 ID 的分配现在在重启之间保持稳定。这可以防止配件在重启之间丢失对服务的跟踪，并提高使用 Siri（尤其是 Apple Watch）时的稳定性。"}),`
`,(0,t.jsxs)(r.p,{children:["此变更可能会显著改善 ",(0,t.jsx)(r.code,{children:"media_player"})," 实体（全部）、",(0,t.jsx)(r.code,{children:"camera"})," 实体（全部）、",(0,t.jsx)(r.code,{children:"fan"})," 实体（预设）、",(0,t.jsx)(r.code,{children:"remote"})," 实体（活动类）、",(0,t.jsx)(r.code,{children:"switch"})," 实体（电源插排）触发器（全部）在重启之间的稳定性和重新同步时间，这在家庭中有许多配件时尤为明显。"]}),`
`,(0,t.jsx)(r.p,{children:"由于此前的分配并不稳定，升级后可能需要对配件的房间分配、收藏项进行一次性调整，或重新配对手表。"}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/79913",rel:"noopener noreferrer",target:"_blank",children:"#79913"}),"）（",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/homekit.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"HomeKit Controller"}),`
`,(0,t.jsx)(r.p,{children:"由于旧版本未正确设置服务标识符值，可能需要取消配对并重新配对某些 BLE 设备，或手动删除重复实体。"}),`
`,(0,t.jsxs)(r.p,{children:["如果设备与旧版本配对时服务标识符加载不正确，操作可能会引发 ",(0,t.jsx)(r.code,{children:"StopIteration"})," 或 ",(0,t.jsx)(r.code,{children:"RuntimeError"})," 错误。你可以通过删除该设备的集成并进行一次性重新配对来修正这些问题。"]}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/80798",rel:"noopener noreferrer",target:"_blank",children:"#80798"}),"）（",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/homekit_controller.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"Hunter Douglas PowerView"}),`
`,(0,t.jsx)(r.p,{children:"此变更不再为有线窗帘创建电池传感器。现有的传感器实体需要手动删除。"}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/kingy444",rel:"noopener noreferrer",target:"_blank",children:"@kingy444"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/81013",rel:"noopener noreferrer",target:"_blank",children:"#81013"}),"）（",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/hunterdouglas_powerview.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"IntelliFire"}),`
`,(0,t.jsxs)(r.p,{children:["设备本身的底层单位和 API 使用 ",(0,t.jsx)(r.code,{children:"0-4"})," 作为火焰高度设置。经过论坛上的讨论，社区认为 ",(0,t.jsx)(r.code,{children:"1-5"})," 是更符合逻辑的火焰高度设置，因此已相应实现。"]}),`
`,(0,t.jsx)(r.p,{children:"如果你通过自动化或脚本设置火焰高度，则需要针对此变更进行调整。"}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/jeeftor",rel:"noopener noreferrer",target:"_blank",children:"@jeeftor"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/79901",rel:"noopener noreferrer",target:"_blank",children:"#79901"}),"）（",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/intellifire.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"Logger"}),`
`,(0,t.jsxs)(r.p,{children:["如果使用 ",(0,t.jsx)(r.code,{children:"logger"})," 时未为 ",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/logger/index.html#default",children:(0,t.jsx)(r.code,{children:"default"})})," 提供值，它不再将 Home Assistant 的默认日志级别更改为 ",(0,t.jsx)(r.code,{children:"debug"}),"。现在，只有在明确指定 ",(0,t.jsx)(r.code,{children:"default"})," 时，它才会将 Home Assistant 的默认日志级别从 ",(0,t.jsx)(r.code,{children:"warning"})," 更改为其他级别。"]}),`
`,(0,t.jsxs)(r.p,{children:["如果你未指定 ",(0,t.jsx)(r.code,{children:"default"}),"，并希望 Home Assistant 具有 ",(0,t.jsx)(r.code,{children:"debug"})," 的默认日志级别，则需要将此内容添加到你的 YAML 配置中："]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,t.jsxs)(r.code,{children:[(0,t.jsxs)(r.span,{className:"line",children:[(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"logger"}),(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,t.jsxs)(r.span,{className:"line",children:[(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" debug"})]})]})})}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/mdegat01",rel:"noopener noreferrer",target:"_blank",children:"@mdegat01"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/80033",rel:"noopener noreferrer",target:"_blank",children:"#80033"}),"）（",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/logger.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"Open Exchange Rates"}),`
`,(0,t.jsx)(r.p,{children:"Open Exchange Rates 集成此前已弃用的 YAML 配置已被移除。"}),`
`,(0,t.jsx)(r.p,{children:"Open Exchange Rates 现在通过 UI 进行配置，任何现有的 YAML 配置都已在之前的版本中导入，现在可以安全地从你的 YAML 配置文件中移除。"}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/gjohansson-ST",rel:"noopener noreferrer",target:"_blank",children:"@gjohansson-ST"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/79856",rel:"noopener noreferrer",target:"_blank",children:"#79856"}),"）（",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/openexchangerates.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"Scrape"}),`
`,(0,t.jsxs)(r.p,{children:["此前，如果用于更新的 HTTP 请求失败，scrape 会返回最后一个正确的值。现在已调整为将传感器标记为 ",(0,t.jsx)(r.code,{children:"unavailable"}),"。"]}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/epenet",rel:"noopener noreferrer",target:"_blank",children:"@epenet"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/80593",rel:"noopener noreferrer",target:"_blank",children:"#80593"}),"）（",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/scrape.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"Templates (fan)"}),`
`,(0,t.jsxs)(r.p,{children:["当已配置 ",(0,t.jsx)(r.code,{children:"value_template"})," 时，如果调用 ",(0,t.jsx)(r.code,{children:"set_percentage"})," 或 ",(0,t.jsx)(r.code,{children:"set_preset_mode"}),"，模板风扇不再将其状态更改为 ",(0,t.jsx)(r.code,{children:"on"}),"。"]}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/Petro31",rel:"noopener noreferrer",target:"_blank",children:"@Petro31"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/75656",rel:"noopener noreferrer",target:"_blank",children:"#75656"}),"）（",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/template.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.p,{children:["如果你是自定义集成开发者，想了解适用于你的集成的破坏性变更和新功能：请务必关注我们的",(0,t.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/",rel:"noopener noreferrer",target:"_blank",children:"开发者博客"}),"。以下是本次版本中最值得注意的内容："]}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2022/10/25/new-precipitation-intensity-units",rel:"noopener noreferrer",target:"_blank",children:"添加新的降水强度单位"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2022/10/14/deprecate-unit-system",rel:"noopener noreferrer",target:"_blank",children:"弃用 IMPERIAL_SYSTEM 单位系统以及相关常量和属性"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2022/10/21/code-owner-commands",rel:"noopener noreferrer",target:"_blank",children:"面向代码所有者的 GitHub 命令"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2022/10/26/new-unit-enumerators/",rel:"noopener noreferrer",target:"_blank",children:"引入新的单位枚举器"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2022/10/24/hubs-devices-services-virtual-integrations",rel:"noopener noreferrer",target:"_blank",children:"引入虚拟集成并区分中枢、设备和服务"})}),`
`]}),`
`,(0,t.jsxs)(r.h2,{id:"所有变更",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#所有变更",children:"#"}),"所有变更"]}),`
`,(0,t.jsxs)(r.p,{children:["当然，本次发布还包含更多内容。你可以在这里找到所有变更的完整列表：",(0,t.jsx)(r.a,{href:"/home-assistant/changelogs/core-2022.11.html",children:"Home Assistant Core 2022.11 完整更新日志"})]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...s.R(),...e.components};return r?(0,t.jsx)(r,{...e,children:(0,t.jsx)(o,{...e})}):o(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2022-11-02-release-202211.md"]={toc:[{id:"tile-卡片",text:"Tile 卡片",depth:2},{id:"statistic-卡片",text:"Statistic 卡片",depth:2},{id:"更智能的自动化与脚本重载",text:"更智能的自动化与脚本重载",depth:2},{id:"深入了解用水量",text:"深入了解用水量",depth:2},{id:"以开尔文为单位的色温",text:"以开尔文为单位的色温",depth:2},{id:"实体对话框中的长期统计",text:"实体对话框中的长期统计",depth:2},{id:"每周的第一天",text:"每周的第一天",depth:2},{id:"新的模板功能",text:"新的模板功能",depth:2},{id:"其他值得注意的变化",text:"其他值得注意的变化",depth:2},{id:"新集成",text:"新集成",depth:2},{id:"现在可以通过-ui-设置的集成",text:"现在可以通过 UI 设置的集成",depth:2},{id:"release-2022111---november-3",text:"Release 2022.11.1 - November 3",depth:2},{id:"release-2022112---november-8",text:"Release 2022.11.2 - November 8",depth:2},{id:"release-2022113---november-16",text:"Release 2022.11.3 - November 16",depth:2},{id:"2022114-版本---11-月-20-日",text:"2022.11.4 版本 - 11 月 20 日",depth:2},{id:"2022115-版本---11-月-30-日",text:"2022.11.5 版本 - 11 月 30 日",depth:2},{id:"需要帮助加入社区",text:"需要帮助？加入社区！",depth:2},{id:"向后不兼容的变更",text:"向后不兼容的变更",depth:2},{id:"所有变更",text:"所有变更",depth:2}],title:"2022.11: A heck of a release!",headingTitle:"2022.11: A heck of a release!",frontmatter:{title:"2022.11: A heck of a release!",description:"为您的仪表盘新增两张全新卡片，从能源仪表盘了解您的用水情况，重新加载自动化和脚本变得更加智能，色温现在使用开尔文，可更改一周的起始日，还有一些很酷的新模板功能。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"为您的仪表盘新增两张全新卡片，从能源仪表盘了解您的用水情况，重新加载自动化和脚本变得更加智能，色温现在使用开尔文，可更改一周的起始日，还有一些很酷的新模板功能。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},n.d(r,{},{default:h})}}]);