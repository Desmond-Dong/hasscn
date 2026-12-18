"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["d1b"],{ga(e,r,n){n.N(r);var s=n.r("X1"),t=n.r("l"),i=n.r("A");function o(e){let r={a:"a",b:"b",br:"br",code:"code",details:"details",h1:"h1",h2:"h2",hr:"hr",img:"img",li:"li","lite-youtube":"lite-youtube",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...t.R(),...e.components},n=r["lite-youtube"];return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(r.h1,{id:"20226获得全新洞察",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#20226获得全新洞察",children:"#"}),"2022.6：获得全新洞察！"]}),`
`,(0,s.jsx)(r.p,{children:(0,s.jsx)(r.a,{href:"/home-assistant/integrations/#version/2022.6",children:(0,s.jsx)(r.img,{src:"/home-assistant/images/blog/2022-06/social.png",style:{border:"0",boxShadow:"none"}})})}),`
`,(0,s.jsx)(r.p,{children:"👋 大家好，Home Assistant Core 2022.6！"}),`
`,(0,s.jsx)(r.p,{children:"六月版本带来了洞察功能！洞察您的能源使用情况，以及洞察您家中所有设备正在做什么！"}),`
`,(0,s.jsxs)(r.p,{children:["但这还不是六月带来的全部。除了本版本和",(0,s.jsx)(r.a,{href:"https://www.youtube.com/watch?v=LVDex3IV44M",rel:"noopener noreferrer",target:"_blank",children:"发布派对"}),"之外，我们本月还为您准备了另外两场活动！"]}),`
`,(0,s.jsxs)(r.p,{children:["6 月 15 日，我们将举办 ",(0,s.jsx)(r.a,{href:"/home-assistant/blog/2022-05-29-matter-in-home-assistant-workshop-announcement/index.html",children:"Home Assistant 中的 Matter 工作坊"}),"！"]}),`
`,(0,s.jsxs)(r.p,{children:["工作坊将向您展示我们一直在做的事情，并让您可以通过将自己的第一个 Matter 设备添加到您的实例中来实际测试它！我很期待这个活动；我自己已经订购了",(0,s.jsx)(r.a,{href:"/home-assistant/blog/2022-05-29-matter-in-home-assistant-workshop-announcement/index.html",children:"工作坊详情中列出的零件"})," 🤗。"]}),`
`,(0,s.jsxs)(r.p,{children:["第二天，6 月 16 日，是第二场活动：",(0,s.jsx)(r.a,{href:"https://www.youtube.com/watch?v=SEH-DxOsywg",rel:"noopener noreferrer",target:"_blank",children:"让我们大声起来！"})]}),`
`,(0,s.jsxs)(r.p,{children:["这场活动完全是关于在重视开放之家（Open Home）的开放解决方案中实现家庭音频和音乐的新方式。参加这场活动，了解来自 Home Assistant、",(0,s.jsx)(r.a,{href:"https://esphome.io",rel:"noopener noreferrer",target:"_blank",children:"ESPHome"}),"、",(0,s.jsx)(r.a,{href:"https://raspiaudio.com",rel:"noopener noreferrer",target:"_blank",children:"Raspiaudio"})," 以及……一些新东西的最新消息和音频演示！"]}),`
`,(0,s.jsx)(r.p,{children:"另外：你好，Jacqueline Raaflaub！👋 Jacqueline 已加入 Nabu Casa；她将协助支持工作，并帮助管理我们的社区。我们很高兴有你的加入，欢迎！"}),`
`,(0,s.jsx)(r.p,{children:"总之，这个 Home Assistant Core 版本是一个不错的版本，包含一些新功能和大量底层清理。加上即将举行的活动，这将是一个激动人心的月份！"}),`
`,(0,s.jsx)(r.p,{children:"祝您享受这个版本（以及即将举行的活动）！"}),`
`,(0,s.jsx)(r.p,{children:"../Frenck"}),`
`,`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#comparing-data-in-the-energy-dashboard",children:"在能源仪表盘中比较数据"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#logbooks-have-never-been-better",children:"日志簿从未如此出色！"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#streamlining-the-oauth2-experience",children:"简化 OAuth2 体验"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#calendar-triggers-with-offsets",children:"带偏移量的日历触发器"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#improved-scene-editor",children:"改进的场景编辑器"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#database-performance",children:"数据库性能"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#other-noteworthy-changes",children:"其他值得注意的变更"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#new-integrations",children:"新集成"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#integrations-now-available-to-set-up-from-the-ui",children:"现在可以通过 UI 设置的集成"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#release-202261---june-2",children:"Release 2022.6.1 - 6 月 2 日"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#release-202262---june-4",children:"Release 2022.6.2 - 6 月 4 日"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#release-202263---june-6",children:"Release 2022.6.3 - 6 月 6 日"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#release-202264---june-7",children:"Release 2022.6.4 - 6 月 7 日"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#release-202265---june-10",children:"Release 2022.6.5 - 6 月 10 日"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#release-202266---june-14",children:"Release 2022.6.6 - 6 月 14 日"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#release-202267---june-22",children:"Release 2022.6.7 - 6 月 22 日"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#need-help-join-the-community",children:"需要帮助？加入社区！"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#backward-incompatible-changes",children:"不向后兼容的变更"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#farewell-to-the-following",children:"告别以下内容"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#all-changes",children:"所有变更"})}),`
`]}),`
`,(0,s.jsx)(r.p,{children:"错过了我们在 YouTube 上的发布派对直播？别担心！您可以在这里观看录像！"}),`
`,(0,s.jsx)(r.p,{children:(0,s.jsx)(n,{videoid:"LVDex3IV44M",videotitle:"Home Assistant 2022.6 Release Party"})}),`
`,(0,s.jsxs)(r.h2,{id:"在能源仪表盘中比较数据",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在能源仪表盘中比较数据",children:"#"}),"在能源仪表盘中比较数据"]}),`
`,(0,s.jsx)(r.p,{children:"您使用的能源比……昨天？上周？上个月？去年？是更少还是更多？我们都想知道自己是否走在正确的轨道上，对吧？"}),`
`,(0,s.jsx)(r.p,{children:"本版本引入了直接从能源仪表盘中将能源数据与上一周期进行比较的功能！"}),`
`,(0,s.jsxs)(r.p,{children:["点击 ",(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/energy/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/energy.svg",alt:"Open energy dashboard in your Home Assistant instance."})}),' 右上角的"比较数据"按钮，即可立即将您当前查看的周期与之前的相同周期进行比较。它会以较浅的柱状颜色将上一周期添加到图表中。']}),`
`,(0,s.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2022-06/energy-compare-usage.png",alt:"Screenshot showing energy usage being compared from last week with the week before that"}),`
`,(0,s.jsx)(r.p,{children:"在上面的截图中，我本周的能源使用情况与前一周进行了比较；因为选择了一周作为查看周期。"}),`
`,(0,s.jsx)(r.p,{children:"同样的功能也适用于其他图表；例如，下面的截图显示了今天的太阳能发电量与昨天的比较。"}),`
`,(0,s.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2022-06/energy-compare-solar.png",alt:"Screenshot showing solar energy production data compared with the day before"}),`
`,(0,s.jsx)(r.p,{children:(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/energy/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/energy.svg",alt:"Open Energy dashboard in your Home Assistant instance."})})}),`
`,(0,s.jsxs)(r.h2,{id:"日志簿从未如此出色",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#日志簿从未如此出色",children:"#"}),"日志簿从未如此出色！"]}),`
`,(0,s.jsx)(r.p,{children:"本版本对日志簿进行了重大改进。日志簿的后端得到了大量优化。数据处理经过了打磨和优化，使日志簿加载速度极快，带来尽可能流畅的体验。"}),`
`,(0,s.jsx)(r.p,{children:"我们还将日志簿添加到了更多地方。它现在显示在设备和区域页面上。这样，您可以立即看到特定设备的最近活动，或者对于区域，看到该区域中所有设备的最近活动。"}),`
`,(0,s.jsx)(r.p,{children:"最重要的是：日志簿现在是实时的！您可以在屏幕上实时看到事件，而日志簿会在事件发生时立即更新！"}),`
`,(0,s.jsxs)(r.p,{className:"img",children:[`
`,(0,s.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2022-06/live-device-logbook.gif",alt:"Screen recording showing a live logbook feed on the device page"}),`
此设备页面上的日志簿，当检测到移动时，日志簿会实时更新。
`]}),`
`,(0,s.jsxs)(r.p,{children:["还有新功能：日志簿现在也可以显示设备事件了！这对于没有实体的日志非常有用，例如按钮按下的设备事件。",(0,s.jsx)(r.a,{href:"/integrations/deconz",children:"deCONZ"}),"、",(0,s.jsx)(r.a,{href:"/integrations/elkm1",children:"Elk-M1 Control"}),"、",(0,s.jsx)(r.a,{href:"/integrations/hue",children:"Philips Hue"}),"、",(0,s.jsx)(r.a,{href:"/integrations/lutron_caseta",children:"Lutron Caséta"}),"、",(0,s.jsx)(r.a,{href:"/integrations/shelly",children:"Shelly"})," 和[移动应用]都添加了对这一新功能的支持。"]}),`
`,(0,s.jsxs)(r.p,{children:["感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," 在日志簿上的辛勤工作！"]}),`
`,(0,s.jsxs)(r.h2,{id:"简化-oauth2-体验",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#简化-oauth2-体验",children:"#"}),"简化 OAuth2 体验"]}),`
`,(0,s.jsx)(r.p,{children:"Home Assistant 有相当多的集成使用 OAuth2 标准来向第三方服务验证您的 Home Assistant 实例。一些例子包括 Home Connect、Spotify、Netatmo、Xbox、Withings 和 Google 日历。"}),`
`,(0,s.jsx)(r.p,{children:'OAuth2 可能相当复杂，因为服务通常会在 OAuth2 规范之上实现额外的要求。所以，如果"OAuth 重定向 URI"让您感到不寒而栗，您肯定知道我们在说什么样的麻烦。此外，对于大多数服务，您需要注册开发者账户、创建应用程序、获取客户端 ID 和密钥，并配置 YAML 🥴'}),`
`,(0,s.jsx)(r.p,{children:"本版本旨在让这一切变得更简单，并大幅简化这一体验。"}),`
`,(0,s.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2022-06/application-credentials.png",alt:"Screenshot showing adding OAuth2 application credentials can now be done via the UI"}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," 一直忙于添加直接从 UI 管理 OAuth2 应用程序凭据的支持！（见上面的截图。）这消除了编辑 YAML（并重启 Home Assistant）的需要。此外，在设置集成时，UI 现在会引导您完成所有这些步骤。太棒了！"]}),`
`,(0,s.jsx)(r.p,{children:"此外，我们扩展了 My Home Assistant，使其能够支持 OAuth2 身份验证重定向！它快速、简单、注重隐私，而且您无需进行任何设置。它开箱即用！再也不用为重定向 URI 烦恼了。🤘"}),`
`,(0,s.jsx)(r.p,{children:"我们已更新了所有使用 OAuth2 的集成的文档，以反映所有这些变更。"}),`
`,(0,s.jsxs)(r.h2,{id:"带偏移量的日历触发器",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#带偏移量的日历触发器",children:"#"}),"带偏移量的日历触发器"]}),`
`,(0,s.jsxs)(r.p,{children:["上个版本中，",(0,s.jsx)(r.a,{href:"/home-assistant/blog/2022-05-04-release-20225/index.html",children:"我们引入了日历触发器"}),"；本版本中，日历触发器扩展了偏移量支持！"]}),`
`,(0,s.jsx)(r.p,{children:"偏移量在自动化中非常有用，因为它允许您在实际日历事件发生之前发出提醒。例如，在垃圾收集日的前一天晚上触发通知、提前一周的生日提醒，或会议前 15 分钟的提醒。"}),`
`,(0,s.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2022-06/calendar-offset.png",alt:"Screenshot showing the calendar trigger using an offset"}),`
`,(0,s.jsx)(i.P,{type:"tip",title:"Tip",children:(0,s.jsxs)(r.p,{children:[`
`,(0,s.jsx)(r.b,{children:"使用日历触发器来安排您家中的任何事情！"}),(0,s.jsx)(r.br,{}),`
`,(0,s.jsx)(r.br,{}),`
创建一个日历并向其中添加事件作为日程安排，例如为您的恒温器或灯光，然后使用自动化根据您在该日历中定义的计划来触发和调整这些设备！`,(0,s.jsx)(r.br,{}),`
`,(0,s.jsx)(r.br,{}),`
这样，您就可以轻松使用日历创建具有重复模式和日程例外情况的复杂时间表。`]})}),`
`,(0,s.jsxs)(r.h2,{id:"改进的场景编辑器",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#改进的场景编辑器",children:"#"}),"改进的场景编辑器"]}),`
`,(0,s.jsx)(r.p,{children:"场景非常适合将多个设备的状态恢复到之前的状态，例如，通过自动化、脚本或仪表盘上的按钮快速设置房间的灯光氛围。"}),`
`,(0,s.jsx)(r.p,{children:"创建场景时，它会基于整个设备的状态（包括其所有实体）来创建场景。但是，如果您只想将特定实体添加到场景中，而不是整个设备呢？"}),`
`,(0,s.jsx)(r.p,{children:"现在，您可以做到了！"}),`
`,(0,s.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2022-06/scene-editor-individual-entities.png",alt:"Screenshot showing the scene editor adding a single entity to the scene"}),`
`,(0,s.jsx)(r.p,{children:"这是一个虽小但受欢迎的改进，使得可以将单个实体包含到场景中，而无需添加整个设备。当然，如果您愿意，仍然可以添加整个设备。"}),`
`,(0,s.jsxs)(r.h2,{id:"数据库性能",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据库性能",children:"#"}),"数据库性能"]}),`
`,(0,s.jsxs)(r.p,{children:["本版本建立在 ",(0,s.jsx)(r.a,{href:"/home-assistant/blog/2022-04-06-release-20224/index.html#database-performance",children:"2022.4 的数据库改进"}),"之上。磁盘写入已减少以延长 SD 卡的使用寿命，并且添加了新的 API，可以更快地将事件/历史数据传送到前端。"]}),`
`,(0,s.jsx)(r.p,{children:"数据库存储格式得到了进一步优化，在之前版本所获得的基础上，大多数安装的体积额外减少了 25-40%。这是通过更高效地存储事件来实现的。"}),`
`,(0,s.jsx)(r.p,{children:"在升级到此版本之前存储在数据库中的数据不会被压缩。体积减少将随着新数据的记录和旧数据的清除而逐渐发生。"}),`
`,(0,s.jsx)(r.p,{children:"如果您使用的是 SQLite（默认）或 MySQL，您将受益于更快的日期解析器，它可以加快多小时的历史记录和日志簿的查询速度。"}),`
`,(0,s.jsx)(r.p,{children:"我们建议不要错过此版本，以确保未来的数据库变更和迁移会更快。"}),`
`,(0,s.jsxs)(r.h2,{id:"其他值得注意的变更",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他值得注意的变更",children:"#"}),"其他值得注意的变更"]}),`
`,(0,s.jsx)(r.p,{children:"本版本还有更多精彩内容；以下是本版本中其他一些值得注意的变更："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/system_health/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/system_health.svg",alt:"Open System Health in your Home Assistant instance."})})," 菜单现在显示数据库信息，包括版本和估计的数据库大小。OS Agent 的版本号现在也会列出。感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," 和 ",(0,s.jsx)(r.a,{href:"https://github.com/ludeeus",rel:"noopener noreferrer",target:"_blank",children:"@ludeeus"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:['每个摄像头画面上显示的"预加载摄像头"设置已被移动！它现在是实体设置的一部分，防止了意外切换。感谢 ',(0,s.jsx)(r.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"@bramkragten"}),"！"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://github.com/goyney",rel:"noopener noreferrer",target:"_blank",children:"@goyney"})," 将 ",(0,s.jsx)(r.a,{href:"https://pictogrammers.github.io/@mdi/font/6.7.96/",rel:"noopener noreferrer",target:"_blank",children:"Material Design Icons"})," 升级到 v6.7.96 版本，为我们提供了 100 个全新的、非常实用的图标！谢谢！"]}),`
`,(0,s.jsxs)(r.li,{children:["[模板]实体中的 ",(0,s.jsx)(r.code,{children:"this"})," 变量现在也可用于其动作中！感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["大力感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/yosilevy",rel:"noopener noreferrer",target:"_blank",children:"@yosilevy"}),"，她一直在改进 UI 中对 RTL 语言（从右到左）的支持！谢谢！"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," 为 ",(0,s.jsx)(r.a,{href:"/integrations/gstreamer",children:"GStreamer"})," 和 [VLC 媒体播放器]集成添加了媒体浏览器支持。"]}),`
`,(0,s.jsxs)(r.li,{children:["由 ",(0,s.jsx)(r.a,{href:"https://github.com/eifinger",rel:"noopener noreferrer",target:"_blank",children:"@eifinger"})," 添加的 ",(0,s.jsx)(r.a,{href:"/home-assistant/docs/templating/index.html#time",children:(0,s.jsx)(r.code,{children:"as_timedelta"})})," 模板过滤器/函数，允许您将许多时间字符串（包括 ISO8601）转换为 timedelta 对象。太棒了！"]}),`
`,(0,s.jsx)(r.li,{children:'你们很多人都在要求这个；"YAML"标签页现在是开发者工具中显示的第一个标签页。'}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://github.com/Noltari",rel:"noopener noreferrer",target:"_blank",children:"@Noltari"})," 一直在扩展 ",(0,s.jsx)(r.a,{href:"/integrations/qnap_qsw",children:"QNAP QSW"})," 集成，添加了对诊断、重启按钮和用于异常检测的二进制传感器的支持。"]}),`
`,(0,s.jsxs)(r.li,{children:["有 ",(0,s.jsx)(r.a,{href:"/integrations/ring",children:"Ring"})," 门铃吗？想愚弄家里其他人，让他们以为有人在门口？现在可以了！感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/grablair",rel:"noopener noreferrer",target:"_blank",children:"@grablair"}),"，您现在可以触发叮咚声！当然，这对通知很有用 ;)"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/tasmota",children:"Tasmota"})," 窗帘现在支持倾斜，感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"}),"！"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://github.com/rappenze",rel:"noopener noreferrer",target:"_blank",children:"@rappenze"})," 为 ",(0,s.jsx)(r.a,{href:"/integrations/fibaro",children:"Fibaro"})," 添加了车库门支持，不错！"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/qrcode/",children:"QR Code"})," 集成现在适用于所有安装类型，感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/cliffordwhansen",rel:"noopener noreferrer",target:"_blank",children:"@cliffordwhansen"}),"！"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/venstar",children:"Venstar"})," 现在在恒温器支持时提供 CO2 和 IAQ 传感器，太棒了 ",(0,s.jsx)(r.a,{href:"https://github.com/hall",rel:"noopener noreferrer",target:"_blank",children:"@hall"}),"！"]}),`
`,(0,s.jsxs)(r.li,{children:["使用 ",(0,s.jsx)(r.a,{href:"/integrations/netgear",children:"NETGEAR"}),"？",(0,s.jsx)(r.a,{href:"https://github.com/starkillerOG",rel:"noopener noreferrer",target:"_blank",children:"@starkillerOG"})," 添加了测速传感器！"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"新集成",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#新集成",children:"#"}),"新集成"]}),`
`,(0,s.jsx)(r.p,{children:"我们欢迎本版本中以下新集成的加入："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/application_credentials",children:"Application Credentials"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," 添加"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/baf",children:"Big Ass Fans"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," 添加"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/geocaching",children:"Geocaching"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/Sholofly",rel:"noopener noreferrer",target:"_blank",children:"@Sholofly"})," 和 ",(0,s.jsx)(r.a,{href:"https://github.com/reinder83",rel:"noopener noreferrer",target:"_blank",children:"@reinder83"})," 添加"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/ialarm_xr",children:"iAlarmXR"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/bigmoby",rel:"noopener noreferrer",target:"_blank",children:"@bigmoby"})," 添加"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/laundrify",children:"laundrify"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/xLarry",rel:"noopener noreferrer",target:"_blank",children:"@xLarry"})," 添加"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/ws66i/",children:"Soundavo WS66i 6-Zone Amplifier"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/ssaenger",rel:"noopener noreferrer",target:"_blank",children:"@ssaenger"})," 添加"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/yolink",children:"YoLink"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/matrixd2",rel:"noopener noreferrer",target:"_blank",children:"@matrixd2"})," 添加"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"现在可以通过-ui-设置的集成",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#现在可以通过-ui-设置的集成",children:"#"}),"现在可以通过 UI 设置的集成"]}),`
`,(0,s.jsx)(r.p,{children:"以下集成现在可以通过 Home Assistant UI 使用："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/aladdin_connect",children:"Aladdin Connect"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/mkmer",rel:"noopener noreferrer",target:"_blank",children:"@mkmer"})," 完成"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/here_travel_time",children:"HERE Travel Time"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/eifinger",rel:"noopener noreferrer",target:"_blank",children:"@eifinger"})," 完成"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/slack",children:"Slack"}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/tkdrob",rel:"noopener noreferrer",target:"_blank",children:"@tkdrob"})," 完成"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"release-202261---6-月-2-日",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#release-202261---6-月-2-日",children:"#"}),"Release 2022.6.1 - 6 月 2 日"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["清理并使用新的 MQTT_BASE_SCHEMA 常量（",(0,s.jsx)(r.a,{href:"https://github.com/jbouwh",rel:"noopener noreferrer",target:"_blank",children:"@jbouwh"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72283",rel:"noopener noreferrer",target:"_blank",children:"#72283"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/mqtt/",children:"mqtt docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 MQTT 配置架构和客户端移动到单独的模块（",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/71995",rel:"noopener noreferrer",target:"_blank",children:"#71995"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/mqtt/",children:"mqtt docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["更新 MQTT 测试以使用配置条目设置（",(0,s.jsx)(r.a,{href:"https://github.com/jbouwh",rel:"noopener noreferrer",target:"_blank",children:"@jbouwh"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72373",rel:"noopener noreferrer",target:"_blank",children:"#72373"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/mqtt/",children:"mqtt docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["移除 Sonos 的 announce 变通方法（",(0,s.jsx)(r.a,{href:"https://github.com/jjlawren",rel:"noopener noreferrer",target:"_blank",children:"@jjlawren"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72854",rel:"noopener noreferrer",target:"_blank",children:"#72854"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/sonos/",children:"sonos docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将前端更新到 20220601.0（",(0,s.jsx)(r.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"@bramkragten"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72855",rel:"noopener noreferrer",target:"_blank",children:"#72855"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/frontend/",children:"frontend docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["确保当 recorder 的启动 future 被取消时正确关闭（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72866",rel:"noopener noreferrer",target:"_blank",children:"#72866"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/recorder/",children:"recorder docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复日志簿在带有空字段的 recorder 过滤器下无法设置的问题（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72869",rel:"noopener noreferrer",target:"_blank",children:"#72869"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/recorder/",children:"recorder docs"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/logbook/",children:"logbook docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["仅当时间在未来时才将 history_stats 状态显示为未知（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72880",rel:"noopener noreferrer",target:"_blank",children:"#72880"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/history_stats/",children:"history_stats docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复未使用 InnoDB 时 MySQL 数据的迁移（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72893",rel:"noopener noreferrer",target:"_blank",children:"#72893"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/recorder/",children:"recorder docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复大型 MySQL 数据库上日志簿实体和设备查询的性能（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72898",rel:"noopener noreferrer",target:"_blank",children:"#72898"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/logbook/",children:"logbook docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 MQTT yaml 配置的重载（",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72901",rel:"noopener noreferrer",target:"_blank",children:"#72901"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/mqtt/",children:"mqtt docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 yolink-api 升级到 0.0.6（",(0,s.jsx)(r.a,{href:"https://github.com/matrixd2",rel:"noopener noreferrer",target:"_blank",children:"@matrixd2"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72903",rel:"noopener noreferrer",target:"_blank",children:"#72903"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/yolink/",children:"yolink docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 HA 关闭时向 S6 的日志记录和退出代码报告（",(0,s.jsx)(r.a,{href:"https://github.com/nojocodex",rel:"noopener noreferrer",target:"_blank",children:"@nojocodex"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72921",rel:"noopener noreferrer",target:"_blank",children:"#72921"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 caldav 中的错误并避免不必要的数据类复制（",(0,s.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72922",rel:"noopener noreferrer",target:"_blank",children:"#72922"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/caldav/",children:"caldav docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 Hive 身份验证（",(0,s.jsx)(r.a,{href:"https://github.com/KJonline",rel:"noopener noreferrer",target:"_blank",children:"@KJonline"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72929",rel:"noopener noreferrer",target:"_blank",children:"#72929"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/hive/",children:"hive docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["仅在 HA 启动时同步，因为我们在启动时已经同步（",(0,s.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72940",rel:"noopener noreferrer",target:"_blank",children:"#72940"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/cloud/",children:"cloud docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复基于 SQL 的过滤与基于 entityfilter 的过滤之间的不一致（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72936",rel:"noopener noreferrer",target:"_blank",children:"#72936"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/recorder/",children:"recorder docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["仅为支持它们的 BAF 设备创建自动舒适实体（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72948",rel:"noopener noreferrer",target:"_blank",children:"#72948"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/baf/",children:"baf docs"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"release-202262---6-月-4-日",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#release-202262---6-月-4-日",children:"#"}),"Release 2022.6.2 - 6 月 4 日"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["修复 statistics_during_period 被错误缓存的问题（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72947",rel:"noopener noreferrer",target:"_blank",children:"#72947"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/history/",children:"history docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["允许 ",(0,s.jsx)(r.code,{children:"log"})," 模板函数在出现数学定义域错误时返回指定的 ",(0,s.jsx)(r.code,{children:"default"}),"（",(0,s.jsx)(r.a,{href:"https://github.com/XaF",rel:"noopener noreferrer",target:"_blank",children:"@XaF"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72960",rel:"noopener noreferrer",target:"_blank",children:"#72960"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 pynetgear 升级到 0.10.4（",(0,s.jsx)(r.a,{href:"https://github.com/starkillerOG",rel:"noopener noreferrer",target:"_blank",children:"@starkillerOG"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72965",rel:"noopener noreferrer",target:"_blank",children:"#72965"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/netgear/",children:"netgear docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 bimmer_connected 升级到 0.9.4（",(0,s.jsx)(r.a,{href:"https://github.com/rikroe",rel:"noopener noreferrer",target:"_blank",children:"@rikroe"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72973",rel:"noopener noreferrer",target:"_blank",children:"#72973"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/bmw_connected_drive/",children:"bmw_connected_drive docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["fjaraskupan：后端不再过滤任何内容（",(0,s.jsx)(r.a,{href:"https://github.com/elupus",rel:"noopener noreferrer",target:"_blank",children:"@elupus"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72988",rel:"noopener noreferrer",target:"_blank",children:"#72988"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/fjaraskupan/",children:"fjaraskupan docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["在 Z-Wave 温控器上检查 ISY994 空调的未知湿度值（",(0,s.jsx)(r.a,{href:"https://github.com/shbatm",rel:"noopener noreferrer",target:"_blank",children:"@shbatm"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72990",rel:"noopener noreferrer",target:"_blank",children:"#72990"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/isy994/",children:"isy994 docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 Google 日历中过期令牌未刷新的错误（",(0,s.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72994",rel:"noopener noreferrer",target:"_blank",children:"#72994"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/google/",children:"google docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["在时长不可用时提供 Sonos 媒体播放位置（",(0,s.jsx)(r.a,{href:"https://github.com/jjlawren",rel:"noopener noreferrer",target:"_blank",children:"@jjlawren"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73001",rel:"noopener noreferrer",target:"_blank",children:"#73001"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/sonos/",children:"sonos docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 pypck 升级到 0.7.15（",(0,s.jsx)(r.a,{href:"https://github.com/alengwenus",rel:"noopener noreferrer",target:"_blank",children:"@alengwenus"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73009",rel:"noopener noreferrer",target:"_blank",children:"#73009"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/lcn/",children:"lcn docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 MySQL 和 PostgreSQL 的日志簿中缺失历史上下文数据的问题（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73011",rel:"noopener noreferrer",target:"_blank",children:"#73011"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/recorder/",children:"recorder docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复历史统计未在 UTC 下比较所有时间的问题（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73040",rel:"noopener noreferrer",target:"_blank",children:"#73040"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/history_stats/",children:"history_stats docs"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"202263-版本---6-月-6-日",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#202263-版本---6-月-6-日",children:"#"}),"2022.6.3 版本 - 6 月 6 日"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["对 velux 网关的多次请求进行节流（",(0,s.jsx)(r.a,{href:"https://github.com/marcelveldt",rel:"noopener noreferrer",target:"_blank",children:"@marcelveldt"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72974",rel:"noopener noreferrer",target:"_blank",children:"#72974"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/velux/",children:"velux docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 wallbox 升级到 0.4.9（",(0,s.jsx)(r.a,{href:"https://github.com/hesselonline",rel:"noopener noreferrer",target:"_blank",children:"@hesselonline"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72978",rel:"noopener noreferrer",target:"_blank",children:"#72978"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/wallbox/",children:"wallbox docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 fibaro 窗帘检测（",(0,s.jsx)(r.a,{href:"https://github.com/rappenze",rel:"noopener noreferrer",target:"_blank",children:"@rappenze"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72986",rel:"noopener noreferrer",target:"_blank",children:"#72986"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/fibaro/",children:"fibaro docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["减少生成的 lambda_stmts 中的分支（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73042",rel:"noopener noreferrer",target:"_blank",children:"#73042"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/recorder/",children:"recorder docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["当所有请求的 entity_ids 都被过滤掉时，返回空的日志簿响应（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73046",rel:"noopener noreferrer",target:"_blank",children:"#73046"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/logbook/",children:"logbook docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 aiolookup 升级到 0.1.1（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73048",rel:"noopener noreferrer",target:"_blank",children:"#73048"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/lookin/",children:"lookin docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 simplisafe-python 升级到 2022.06.0（",(0,s.jsx)(r.a,{href:"https://github.com/bachya",rel:"noopener noreferrer",target:"_blank",children:"@bachya"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73054",rel:"noopener noreferrer",target:"_blank",children:"#73054"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/simplisafe/",children:"simplisafe docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 RainMachine 协调器数据不存在时未处理的异常（",(0,s.jsx)(r.a,{href:"https://github.com/bachya",rel:"noopener noreferrer",target:"_blank",children:"@bachya"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73055",rel:"noopener noreferrer",target:"_blank",children:"#73055"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/rainmachine/",children:"rainmachine docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 regenmaschine 升级到 2022.06.0（",(0,s.jsx)(r.a,{href:"https://github.com/bachya",rel:"noopener noreferrer",target:"_blank",children:"@bachya"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73056",rel:"noopener noreferrer",target:"_blank",children:"#73056"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/rainmachine/",children:"rainmachine docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复实时日志簿与 google_assistant 的不兼容问题（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73063",rel:"noopener noreferrer",target:"_blank",children:"#73063"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/logbook/",children:"logbook docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 elk 属性无法进行 JSON 序列化的问题（",(0,s.jsx)(r.a,{href:"https://github.com/gwww",rel:"noopener noreferrer",target:"_blank",children:"@gwww"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73096",rel:"noopener noreferrer",target:"_blank",children:"#73096"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/elkm1/",children:"elkm1 docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 counter 域标记为连续域，以便将其从日志簿中排除（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73101",rel:"noopener noreferrer",target:"_blank",children:"#73101"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/logbook/",children:"logbook docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["Tomorrowio UTC 修复（",(0,s.jsx)(r.a,{href:"https://github.com/lymanepp",rel:"noopener noreferrer",target:"_blank",children:"@lymanepp"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73102",rel:"noopener noreferrer",target:"_blank",children:"#73102"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/tomorrowio/",children:"tomorrowio docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["从 Kodi 中移除 available 属性（",(0,s.jsx)(r.a,{href:"https://github.com/Bikonja",rel:"noopener noreferrer",target:"_blank",children:"@Bikonja"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73103",rel:"noopener noreferrer",target:"_blank",children:"#73103"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/kodi/",children:"kodi docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 iAlarm XR 指向 PyPI 分支（",(0,s.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73143",rel:"noopener noreferrer",target:"_blank",children:"#73143"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/ialarm_xr/",children:"ialarm_xr docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复未传入实体时 state_changes_during_period 历史查询的问题（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73139",rel:"noopener noreferrer",target:"_blank",children:"#73139"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/recorder/",children:"recorder docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["从日志簿中移除未使用的代码（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72950",rel:"noopener noreferrer",target:"_blank",children:"#72950"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/logbook/",children:"logbook docs"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"202264-版本---6-月-7-日",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#202264-版本---6-月-7-日",children:"#"}),"2022.6.4 版本 - 6 月 7 日"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["修复同时取消关联多个 Sonos 设备时的错误（",(0,s.jsx)(r.a,{href:"https://github.com/jjlawren",rel:"noopener noreferrer",target:"_blank",children:"@jjlawren"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73133",rel:"noopener noreferrer",target:"_blank",children:"#73133"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/sonos/",children:"sonos docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 async-upnp-client 升级到 0.31.1（",(0,s.jsx)(r.a,{href:"https://github.com/StevenLooman",rel:"noopener noreferrer",target:"_blank",children:"@StevenLooman"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73135",rel:"noopener noreferrer",target:"_blank",children:"#73135"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/upnp/",children:"upnp docs"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/yeelight/",children:"yeelight docs"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/dlna_dmr/",children:"dlna_dmr docs"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/samsungtv/",children:"samsungtv docs"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/ssdp/",children:"ssdp docs"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/dlna_dms/",children:"dlna_dms docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["在 Fritz!Smarthome 中为 FritzDevice 的电压属性使用默认值 None（",(0,s.jsx)(r.a,{href:"https://github.com/mib1185",rel:"noopener noreferrer",target:"_blank",children:"@mib1185"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73141",rel:"noopener noreferrer",target:"_blank",children:"#73141"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/fritzbox/",children:"fritzbox docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复启动时 ESPHome 媒体播放器的 KeyError（",(0,s.jsx)(r.a,{href:"https://github.com/jesserockz",rel:"noopener noreferrer",target:"_blank",children:"@jesserockz"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73149",rel:"noopener noreferrer",target:"_blank",children:"#73149"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/esphome/",children:"esphome docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 RainMachine 区域运行时间传感器的错误（",(0,s.jsx)(r.a,{href:"https://github.com/bachya",rel:"noopener noreferrer",target:"_blank",children:"@bachya"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73179",rel:"noopener noreferrer",target:"_blank",children:"#73179"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/rainmachine/",children:"rainmachine docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复在 Fritz!Tools 中为 WiFi 开关创建唯一 ID 的问题（",(0,s.jsx)(r.a,{href:"https://github.com/mib1185",rel:"noopener noreferrer",target:"_blank",children:"@mib1185"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73183",rel:"noopener noreferrer",target:"_blank",children:"#73183"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/fritz/",children:"fritz docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 pywemo 升级到 0.9.1（",(0,s.jsx)(r.a,{href:"https://github.com/esev",rel:"noopener noreferrer",target:"_blank",children:"@esev"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73186",rel:"noopener noreferrer",target:"_blank",children:"#73186"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/wemo/",children:"wemo docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["从历史、日志簿和统计中移除 sqlalchemy lambda_stmt 的使用（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73191",rel:"noopener noreferrer",target:"_blank",children:"#73191"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/recorder/",children:"recorder docs"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/logbook/",children:"logbook docs"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"202265-版本---6-月-10-日",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#202265-版本---6-月-10-日",children:"#"}),"2022.6.5 版本 - 6 月 10 日"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["确保在一个已启用的配置条目下跟踪 netgear 设备（",(0,s.jsx)(r.a,{href:"https://github.com/starkillerOG",rel:"noopener noreferrer",target:"_blank",children:"@starkillerOG"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72969",rel:"noopener noreferrer",target:"_blank",children:"#72969"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/netgear/",children:"netgear docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 yolink-api 升级到 0.0.8（",(0,s.jsx)(r.a,{href:"https://github.com/matrixd2",rel:"noopener noreferrer",target:"_blank",children:"@matrixd2"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73173",rel:"noopener noreferrer",target:"_blank",children:"#73173"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/yolink/",children:"yolink docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复使用 ",(0,s.jsx)(r.code,{children:"updated"})," 日期的 Feedreader Atom 订阅源（",(0,s.jsx)(r.a,{href:"https://github.com/d0nni3q84",rel:"noopener noreferrer",target:"_blank",children:"@d0nni3q84"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73208",rel:"noopener noreferrer",target:"_blank",children:"#73208"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/feedreader/",children:"feedreader docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["Hive 用户认证修复（",(0,s.jsx)(r.a,{href:"https://github.com/KJonline",rel:"noopener noreferrer",target:"_blank",children:"@KJonline"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73247",rel:"noopener noreferrer",target:"_blank",children:"#73247"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/hive/",children:"hive docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 Synology DSM 设置过程中连接错误的处理（",(0,s.jsx)(r.a,{href:"https://github.com/mib1185",rel:"noopener noreferrer",target:"_blank",children:"@mib1185"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73248",rel:"noopener noreferrer",target:"_blank",children:"#73248"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/synology_dsm/",children:"synology_dsm docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 regenmaschine 升级到 2022.06.1（",(0,s.jsx)(r.a,{href:"https://github.com/bachya",rel:"noopener noreferrer",target:"_blank",children:"@bachya"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73250",rel:"noopener noreferrer",target:"_blank",children:"#73250"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/rainmachine/",children:"rainmachine docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["改进 Netgear 日志记录（",(0,s.jsx)(r.a,{href:"https://github.com/starkillerOG",rel:"noopener noreferrer",target:"_blank",children:"@starkillerOG"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73274",rel:"noopener noreferrer",target:"_blank",children:"#73274"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/netgear/",children:"netgear docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 Starling 集成的轮询频率（",(0,s.jsx)(r.a,{href:"https://github.com/Dullage",rel:"noopener noreferrer",target:"_blank",children:"@Dullage"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73282",rel:"noopener noreferrer",target:"_blank",children:"#73282"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/starlingbank/",children:"starlingbank docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复未配置主题时重新加载主题导致崩溃的问题（",(0,s.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73287",rel:"noopener noreferrer",target:"_blank",children:"#73287"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/frontend/",children:"frontend docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 pyunifiprotect 版本升级到 3.9.0（",(0,s.jsx)(r.a,{href:"https://github.com/AngellusMortis",rel:"noopener noreferrer",target:"_blank",children:"@AngellusMortis"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73168",rel:"noopener noreferrer",target:"_blank",children:"#73168"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/unifiprotect/",children:"unifiprotect docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 pyunifiprotect 版本升级到 3.9.1（",(0,s.jsx)(r.a,{href:"https://github.com/AngellusMortis",rel:"noopener noreferrer",target:"_blank",children:"@AngellusMortis"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73252",rel:"noopener noreferrer",target:"_blank",children:"#73252"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/unifiprotect/",children:"unifiprotect docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 pyunifiprotect 版本升级到 3.9.2，以修复与 protect 2.1.1 的兼容性（",(0,s.jsx)(r.a,{href:"https://github.com/AngellusMortis",rel:"noopener noreferrer",target:"_blank",children:"@AngellusMortis"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73299",rel:"noopener noreferrer",target:"_blank",children:"#73299"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/unifiprotect/",children:"unifiprotect docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 MQTT 窗帘的初始倾斜值（",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73308",rel:"noopener noreferrer",target:"_blank",children:"#73308"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/mqtt/",children:"mqtt docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 wallbox 传感器的舍入问题（",(0,s.jsx)(r.a,{href:"https://github.com/hesselonline",rel:"noopener noreferrer",target:"_blank",children:"@hesselonline"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73310",rel:"noopener noreferrer",target:"_blank",children:"#73310"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/wallbox/",children:"wallbox docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["改进 MQTT 重新加载性能（",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73313",rel:"noopener noreferrer",target:"_blank",children:"#73313"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/mqtt/",children:"mqtt docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["防止 MySQL 大小计算返回 None（",(0,s.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73331",rel:"noopener noreferrer",target:"_blank",children:"#73331"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/recorder/",children:"recorder docs"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"202266-版本---6-月-14-日",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#202266-版本---6-月-14-日",children:"#"}),"2022.6.6 版本 - 6 月 14 日"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["在实时日志簿中过滤掉状态未变化的强制更新（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73335",rel:"noopener noreferrer",target:"_blank",children:"#73335"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/logbook/",children:"logbook docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 zwave_js 添加节点架构（",(0,s.jsx)(r.a,{href:"https://github.com/raman325",rel:"noopener noreferrer",target:"_blank",children:"@raman325"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73343",rel:"noopener noreferrer",target:"_blank",children:"#73343"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/zwave_js/",children:"zwave_js docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["Hive 将 pyhiveapi 升级到 0.5.10 以修复凭据问题（",(0,s.jsx)(r.a,{href:"https://github.com/KJonline",rel:"noopener noreferrer",target:"_blank",children:"@KJonline"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73365",rel:"noopener noreferrer",target:"_blank",children:"#73365"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/hive/",children:"hive docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 yeelight 更新 IP 地址时的重新加载竞态问题（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73390",rel:"noopener noreferrer",target:"_blank",children:"#73390"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/yeelight/",children:"yeelight docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["仅在控制台离线时从发现中更新 unifiprotect 的 IP 地址（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73411",rel:"noopener noreferrer",target:"_blank",children:"#73411"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/unifiprotect/",children:"unifiprotect docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 v3 固件下 smart by bond 的检测（",(0,s.jsx)(r.a,{href:"https://github.com/marciogranzotto",rel:"noopener noreferrer",target:"_blank",children:"@marciogranzotto"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73414",rel:"noopener noreferrer",target:"_blank",children:"#73414"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/bond/",children:"bond docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 aiohue 升级到 4.4.2（",(0,s.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73420",rel:"noopener noreferrer",target:"_blank",children:"#73420"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/hue/",children:"hue docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 nest 的风扇支持，移除不受支持的 FAN_ONLY（",(0,s.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73422",rel:"noopener noreferrer",target:"_blank",children:"#73422"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/nest/",children:"nest docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["防止 withings 在 hass.data 未设置时访问它（",(0,s.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73454",rel:"noopener noreferrer",target:"_blank",children:"#73454"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/withings/",children:"withings docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 Overkiz 中 number 平台的 max_value 访问（",(0,s.jsx)(r.a,{href:"https://github.com/tetienne",rel:"noopener noreferrer",target:"_blank",children:"@tetienne"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73479",rel:"noopener noreferrer",target:"_blank",children:"#73479"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/overkiz/",children:"overkiz docs"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"202267-版本---6-月-22-日",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#202267-版本---6-月-22-日",children:"#"}),"2022.6.7 版本 - 6 月 22 日"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["确保 metoffice 每日数据每天只返回一次（",(0,s.jsx)(r.a,{href:"https://github.com/gordallott",rel:"noopener noreferrer",target:"_blank",children:"@gordallott"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72440",rel:"noopener noreferrer",target:"_blank",children:"#72440"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/metoffice/",children:"metoffice docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 Twitch 集成中的缩略图问题（",(0,s.jsx)(r.a,{href:"https://github.com/bergdahl",rel:"noopener noreferrer",target:"_blank",children:"@bergdahl"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72564",rel:"noopener noreferrer",target:"_blank",children:"#72564"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/twitch/",children:"twitch docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 aiobafi6 升级到 0.6.0 以修复日志性能（",(0,s.jsx)(r.a,{href:"https://github.com/jfroy",rel:"noopener noreferrer",target:"_blank",children:"@jfroy"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73517",rel:"noopener noreferrer",target:"_blank",children:"#73517"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/baf/",children:"baf docs"}),"）（依赖项）"]}),`
`,(0,s.jsxs)(r.li,{children:["在 Brother 集成中使用 IP 地址而非主机名（",(0,s.jsx)(r.a,{href:"https://github.com/bieniu",rel:"noopener noreferrer",target:"_blank",children:"@bieniu"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73556",rel:"noopener noreferrer",target:"_blank",children:"#73556"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/brother/",children:"brother docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 growattServer 升级到 1.2.2（",(0,s.jsx)(r.a,{href:"https://github.com/muppet3000",rel:"noopener noreferrer",target:"_blank",children:"@muppet3000"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73561",rel:"noopener noreferrer",target:"_blank",children:"#73561"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/growatt_server/",children:"growatt_server docs"}),"）（依赖项）"]}),`
`,(0,s.jsxs)(r.li,{children:["在 oncue 中处理离线发电机（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73568",rel:"noopener noreferrer",target:"_blank",children:"#73568"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/oncue/",children:"oncue docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["不再尝试重新加载 MQTT 设备跟踪器（",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73577",rel:"noopener noreferrer",target:"_blank",children:"#73577"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/mqtt/",children:"mqtt docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 onvif 传感器中非法日期的处理（",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73600",rel:"noopener noreferrer",target:"_blank",children:"#73600"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/onvif/",children:"onvif docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 Fritz!DECT 智能插座的电压和电流值（",(0,s.jsx)(r.a,{href:"https://github.com/mib1185",rel:"noopener noreferrer",target:"_blank",children:"@mib1185"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73608",rel:"noopener noreferrer",target:"_blank",children:"#73608"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/fritzbox/",children:"fritzbox docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 MQTT 配置架构以确保正确验证（",(0,s.jsx)(r.a,{href:"https://github.com/jbouwh",rel:"noopener noreferrer",target:"_blank",children:"@jbouwh"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73619",rel:"noopener noreferrer",target:"_blank",children:"#73619"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/mqtt/",children:"mqtt docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复使用 nexia 调用永久关闭的问题（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73623",rel:"noopener noreferrer",target:"_blank",children:"#73623"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/nexia/",children:"nexia docs"}),"）（依赖项）"]}),`
`,(0,s.jsxs)(r.li,{children:["不再为 ssdp/upnp 设备验证 SSL 证书（",(0,s.jsx)(r.a,{href:"https://github.com/StevenLooman",rel:"noopener noreferrer",target:"_blank",children:"@StevenLooman"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73647",rel:"noopener noreferrer",target:"_blank",children:"#73647"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/upnp/",children:"upnp docs"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/ssdp/",children:"ssdp docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["在 sense 配置条目设置期间遇到 SenseAPIException 时进行重试（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73651",rel:"noopener noreferrer",target:"_blank",children:"#73651"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/sense/",children:"sense docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 AmbiClimate 服务定义（",(0,s.jsx)(r.a,{href:"https://github.com/maxgashkov",rel:"noopener noreferrer",target:"_blank",children:"@maxgashkov"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73668",rel:"noopener noreferrer",target:"_blank",children:"#73668"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/ambiclimate/",children:"ambiclimate docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["更新 aiomusiccast（",(0,s.jsx)(r.a,{href:"https://github.com/micha91",rel:"noopener noreferrer",target:"_blank",children:"@micha91"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73694",rel:"noopener noreferrer",target:"_blank",children:"#73694"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/yamaha_musiccast/",children:"yamaha_musiccast docs"}),"）（依赖项）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 UniFi 的 CSRF 令牌（",(0,s.jsx)(r.a,{href:"https://github.com/Kane610",rel:"noopener noreferrer",target:"_blank",children:"@Kane610"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73716",rel:"noopener noreferrer",target:"_blank",children:"#73716"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/unifi/",children:"unifi docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["Insteon 错误修复（",(0,s.jsx)(r.a,{href:"https://github.com/teharris1",rel:"noopener noreferrer",target:"_blank",children:"@teharris1"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73791",rel:"noopener noreferrer",target:"_blank",children:"#73791"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/insteon/",children:"insteon docs"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 Plugwise 迁移错误（",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/73812",rel:"noopener noreferrer",target:"_blank",children:"#73812"}),"）（",(0,s.jsx)(r.a,{href:"/integrations/plugwise/",children:"plugwise docs"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"需要帮助加入我们的社区",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#需要帮助加入我们的社区",children:"#"}),"需要帮助？加入我们的社区！"]}),`
`,(0,s.jsx)(r.p,{children:"Home Assistant 拥有一个出色的用户社区，大家都非常乐于互相帮助。所以，快来加入我们吧！"}),`
`,(0,s.jsxs)(r.p,{children:["我们非常活跃的 ",(0,s.jsx)(r.a,{href:"https://www.home-assistant.io/join-chat",rel:"noopener noreferrer",target:"_blank",children:"Discord 聊天服务器"})," 是一个绝佳的去处，别忘了加入我们精彩的",(0,s.jsx)(r.a,{href:"https://community.home-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"论坛"}),"。"]}),`
`,(0,s.jsxs)(r.p,{children:["发现了错误或问题？请在我们的",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/issues",rel:"noopener noreferrer",target:"_blank",children:"问题跟踪器"}),"中报告，以便得到修复！或者，查看",(0,s.jsx)(r.a,{href:"/home-assistant/help.html",children:"我们的帮助页面"}),"，了解更多可以寻求帮助的地方。"]}),`
`,(0,s.jsxs)(r.p,{children:["您更喜欢电子邮件？",(0,s.jsx)(r.a,{href:"https://www.home-assistant.io/newsletter",rel:"noopener noreferrer",target:"_blank",children:"订阅我们的 Building the Open Home Newsletter"}),"，即可将最新功能资讯、社区动态以及其他关于构建开放家庭（Open Home）的消息直接送达您的收件箱。"]}),`
`,(0,s.jsxs)(r.h2,{id:"向后不兼容的变更",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#向后不兼容的变更",children:"#"}),"向后不兼容的变更"]}),`
`,(0,s.jsx)(r.p,{children:"以下是本次版本中按主题或集成列出的向后不兼容变更。点击其中任意一项，即可阅读有关该特定条目破坏性变更的更多信息。"}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"MQTT"}),`
`,(0,s.jsxs)(r.p,{children:["直接在相应平台键（例如 ",(0,s.jsx)(r.code,{children:"fan"}),"、",(0,s.jsx)(r.code,{children:"light"}),"、",(0,s.jsx)(r.code,{children:"sensor"})," 等）下手动配置 MQTT 实体的方式已被弃用，并且该支持将在 Home Assistant Core 2022.9 中被移除。"]}),`
`,(0,s.jsxs)(r.p,{children:["手动配置的 MQTT 实体现在应定义在 ",(0,s.jsx)(r.code,{children:"configuration.yaml"})," 中的 ",(0,s.jsx)(r.code,{children:"mqtt"})," 配置键下，而不是平台键下。"]}),`
`,(0,s.jsx)(r.p,{children:"例如，以下方式现在已被弃用："}),`
`,(0,s.jsx)(s.Fragment,{children:(0,s.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,s.jsxs)(r.code,{children:[(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"sensor"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"platform"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "mqtt"'})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"    name"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "My sensor"'})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"    state_topic"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "some-state-topic"'})]})]})})}),`
`,(0,s.jsx)(r.p,{children:"配置需要更新为以下格式："}),`
`,(0,s.jsx)(s.Fragment,{children:(0,s.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,s.jsxs)(r.code,{children:[(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"mqtt"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"  sensor"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "My sensor"'})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"      state_topic"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "some-state-topic"'})]})]})})}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/jbouwh",rel:"noopener noreferrer",target:"_blank",children:"@jbouwh"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/71676",rel:"noopener noreferrer",target:"_blank",children:"#71676"})," ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72183",rel:"noopener noreferrer",target:"_blank",children:"#72183"})," ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72281",rel:"noopener noreferrer",target:"_blank",children:"#72281"})," ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72249",rel:"noopener noreferrer",target:"_blank",children:"#72249"})," ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72271",rel:"noopener noreferrer",target:"_blank",children:"#72271"})," ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72167",rel:"noopener noreferrer",target:"_blank",children:"#72167"})," ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72165",rel:"noopener noreferrer",target:"_blank",children:"#72165"})," ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72251",rel:"noopener noreferrer",target:"_blank",children:"#72251"})," ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72279",rel:"noopener noreferrer",target:"_blank",children:"#72279"})," ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72268",rel:"noopener noreferrer",target:"_blank",children:"#72268"})," ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72272",rel:"noopener noreferrer",target:"_blank",children:"#72272"})," ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72273",rel:"noopener noreferrer",target:"_blank",children:"#72273"})," ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72274",rel:"noopener noreferrer",target:"_blank",children:"#72274"})," ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72278",rel:"noopener noreferrer",target:"_blank",children:"#72278"})," ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72270",rel:"noopener noreferrer",target:"_blank",children:"#72270"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/mqtt.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"模板过滤器/函数默认值"}),`
`,(0,s.jsx)(r.p,{children:"如果输入无效且未指定默认值，以下模板过滤器和函数现在将报错，而不是返回输入："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"acos"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"as_timestamp"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"asin"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"atan"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"atan2"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"cos"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"float"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"int"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"log"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"multiply"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"round"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"sin"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"sqrt"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"strptime"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"tan"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"timestamp_custom"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"timestamp_local"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"timestamp_utc"})}),`
`]}),`
`,(0,s.jsx)(r.p,{children:"示例："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.code,{children:'{{ "abc" | float }}'}),"：将无法渲染"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.code,{children:'{{ "abc" | float(default=5) }}'}),"：将渲染为 5，不会记录任何警告"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.code,{children:'{{ float("abc") }}'}),"：将无法渲染"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.code,{children:'{{ float("abc", default=5) }}'}),"：将渲染为 5，不会记录任何警告"]}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/71687",rel:"noopener noreferrer",target:"_blank",children:"#71687"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/docs/templating/index.html#numeric-functions-and-filters",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"OAuth2 (re-)authentications"}),`
`,(0,s.jsx)(r.p,{children:"Home Assistant 现在将使用 My Home Assistant 来重定向 OAuth2 回调。"}),`
`,(0,s.jsx)(r.p,{children:"如果您将来需要使用现有的 OAuth2 应用重新进行身份验证，可能需要调整外部应用的配置。请查阅具体集成的文档，了解如何进行配置。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72449",rel:"noopener noreferrer",target:"_blank",children:"#72449"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/my.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Home Assistant Container"}),`
`,(0,s.jsx)(r.p,{children:"如果您在 Docker 中运行 Home Assistant Container（例如使用 Portainer、Docker（Compose）、QNAP 等），请确保您没有指定 init 进程。"}),`
`,(0,s.jsxs)(r.p,{children:["这可能是 Docker 管理工具或 Docker Compose 中的 ",(0,s.jsx)(r.code,{children:"init"})," 配置选项，也可能是原始 Docker 命令行上的 ",(0,s.jsx)(r.code,{children:"--init"})," 命令行标志。这些选项",(0,s.jsx)(r.strong,{children:"不应"}),"被设置，因为 Home Assistant 自带 S6 init 系统。"]}),`
`,(0,s.jsxs)(r.p,{children:["顺便提醒，请确保您也没有设置 ",(0,s.jsx)(r.code,{children:"cmd"})," 或 ",(0,s.jsx)(r.code,{children:"entrypoint"}),"。设置这些选项虽然不会造成破坏性影响，但您不应设置它们。"]}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72425",rel:"noopener noreferrer",target:"_blank",children:"#72425"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/installation.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"1-Wire"}),`
`,(0,s.jsx)(r.p,{children:"此前已弃用的通过 SysBus 使用 1-Wire 的方式已被移除；该集成正在调整以符合架构决策记录 0019；更多信息可在此处找到："}),`
`,(0,s.jsx)(r.p,{children:(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/architecture/blob/master/adr/0019-GPIO.md",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/architecture/blob/master/adr/0019-GPIO.md"})}),`
`,(0,s.jsx)(r.p,{children:"ℹ️ 通过 OWServer 使用 1-Wire 仍然受支持！"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/epenet",rel:"noopener noreferrer",target:"_blank",children:"@epenet"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/71232",rel:"noopener noreferrer",target:"_blank",children:"#71232"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/onewire.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Aladdin Connect"}),`
`,(0,s.jsx)(r.p,{children:"Aladdin Connect 集成已迁移为通过用户界面进行配置。通过 YAML 配置 Aladdin Connect 的方式已被弃用，并将在未来的 Home Assistant 版本中被移除。"}),`
`,(0,s.jsx)(r.p,{children:"您现有的 YAML 配置将在升级到此版本时自动导入；因此，升级后可以安全地从 YAML 配置中将其移除。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/mkmer",rel:"noopener noreferrer",target:"_blank",children:"@mkmer"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/68304",rel:"noopener noreferrer",target:"_blank",children:"#68304"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/aladdin_connect.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"BMW Connected Drive"}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.code,{children:"binary_sensor.<your_vehicle>_lights_parking"})," 已被移除。API 不再提供该功能。"]}),`
`,(0,s.jsx)(r.p,{children:"以下传感器已被重命名。具有历史数据的现有传感器和自动化应会自动迁移："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.code,{children:"sensor.<your_vehicle>_charging_level_hv"})," 更名为 ",(0,s.jsx)(r.code,{children:"sensor.<your_vehicle>_remaining_battery_percent"})]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.code,{children:"sensor.<your_vehicle>_fuel_percent"})," 更名为 ",(0,s.jsx)(r.code,{children:"sensor.<your_vehicle>_remaining_fuel_percent"})]}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/rikroe",rel:"noopener noreferrer",target:"_blank",children:"@rikroe"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/71827",rel:"noopener noreferrer",target:"_blank",children:"#71827"}),"）（文档）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Deluge"}),`
`,(0,s.jsx)(r.p,{children:"此前已弃用的 Deluge 集成的 YAML 配置已被移除。"}),`
`,(0,s.jsx)(r.p,{children:"Deluge 现在通过用户界面进行配置，任何现有的 YAML 配置已在之前的版本中导入，现在可以安全地从您的 YAML 配置文件中将其移除。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/tkdrob",rel:"noopener noreferrer",target:"_blank",children:"@tkdrob"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/71487",rel:"noopener noreferrer",target:"_blank",children:"#71487"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/deluge.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Discord"}),`
`,(0,s.jsx)(r.p,{children:"此前已弃用的 Discord 集成的 YAML 配置已被移除。"}),`
`,(0,s.jsx)(r.p,{children:"Discord 现在通过用户界面进行配置，任何现有的 YAML 配置已在之前的版本中导入，现在可以安全地从您的 YAML 配置文件中将其移除。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/71696",rel:"noopener noreferrer",target:"_blank",children:"#71696"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/discord.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"DuneHD"}),`
`,(0,s.jsx)(r.p,{children:"此前已弃用的 DuneHD 集成的 YAML 配置已被移除。"}),`
`,(0,s.jsx)(r.p,{children:"DuneHD 现在通过用户界面进行配置，任何现有的 YAML 配置已在之前的版本中导入，现在可以安全地从您的 YAML 配置文件中将其移除。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/71694",rel:"noopener noreferrer",target:"_blank",children:"#71694"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/dunehd.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"File Size"}),`
`,(0,s.jsx)(r.p,{children:"此前已弃用的 File Size 集成的 YAML 配置已被移除。"}),`
`,(0,s.jsx)(r.p,{children:"File Size 现在通过用户界面进行配置，任何现有的 YAML 配置已在之前的版本中导入，现在可以安全地从您的 YAML 配置文件中将其移除。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/71692",rel:"noopener noreferrer",target:"_blank",children:"#71692"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/filesize.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Google Calendars"}),`
`,(0,s.jsx)(r.p,{children:"Google 日历集成的 OAuth 应用凭据配置已迁移为通过用户界面进行配置。通过 YAML 配置 Google 日历 OAuth 应用凭据的方式已被弃用，并将在未来的 Home Assistant 版本中被移除。"}),`
`,(0,s.jsx)(r.p,{children:"您在 YAML 配置中的现有 OAuth 应用凭据将在升级到此版本时自动导入；因此，升级后可以安全地从 YAML 配置中将其移除。"}),`
`,(0,s.jsx)(r.p,{children:"所有实体跟踪状态已迁移为使用用户界面和系统选项中的标准 Home Assistant 实体启用/禁用功能。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72288",rel:"noopener noreferrer",target:"_blank",children:"#72288"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/google.html",children:"文档"}),"）"]}),`
`,(0,s.jsx)(r.hr,{}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.code,{children:"found_calendar"})," 服务已从 Google 日历中移除。该服务是集成内部用于创建从 API 中发现的日历的实现细节，现在不再作为服务公开。"]}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72260",rel:"noopener noreferrer",target:"_blank",children:"#72260"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/google.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"HERE Travel Time"}),`
`,(0,s.jsx)(r.p,{children:"HERE Travel Time 集成已迁移为通过用户界面进行配置。通过 YAML 配置 HERE Travel Time 的方式已被弃用，并将在未来的 Home Assistant 版本中被移除。"}),`
`,(0,s.jsx)(r.p,{children:"您现有的 YAML 配置将在升级到此版本时自动导入；因此，升级后可以安全地从 YAML 配置中将其移除。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/eifinger",rel:"noopener noreferrer",target:"_blank",children:"@eifinger"})," - [#69212]）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/here_travel_time.html",children:"文档"}),`）
`,(0,s.jsx)(r.a,{href:"https://github.com/eifinger",rel:"noopener noreferrer",target:"_blank",children:"@eifinger"}),": ",(0,s.jsx)(r.a,{href:"https://github.com/eifinger",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/eifinger"}),`
[#69212]: `,(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69212",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/69212"})]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Home Connect"}),`
`,(0,s.jsx)(r.p,{children:"Home Connect 集成的 OAuth 应用程序凭据配置已迁移到通过 UI 进行配置。通过 YAML 配置 Home Connect OAuth 应用程序凭据已被弃用，并将在未来的 Home Assistant 版本中移除。"}),`
`,(0,s.jsx)(r.p,{children:"你现有的 YAML 配置中的 OAuth 应用程序凭据会在升级到此版本时自动导入；因此升级后可以从 YAML 配置中安全移除。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/71988",rel:"noopener noreferrer",target:"_blank",children:"#71988"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/home_connect.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Honeywell Lyric"}),`
`,(0,s.jsx)(r.p,{children:"Honeywell Lyric 集成的 OAuth 应用程序凭据配置已迁移到通过 UI 进行配置。通过 YAML 配置 Honeywell Lyric OAuth 应用程序凭据已被弃用，并将在未来的 Home Assistant 版本中移除。"}),`
`,(0,s.jsx)(r.p,{children:"你现有的 YAML 配置中的 OAuth 应用程序凭据会在升级到此版本时自动导入；因此升级后可以从 YAML 配置中安全移除。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72335",rel:"noopener noreferrer",target:"_blank",children:"#72335"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/lyric.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"International Space Station (ISS)"}),`
`,(0,s.jsx)(r.p,{children:"之前已弃用的 International Space Station (ISS) 集成的 YAML 配置已被移除。"}),`
`,(0,s.jsx)(r.p,{children:"International Space Station (ISS) 现在通过 UI 配置，任何现有 YAML 配置已在之前的版本中导入，现在可以从 YAML 配置文件中安全移除。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/71693",rel:"noopener noreferrer",target:"_blank",children:"#71693"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/iss.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Jandy iAqualink"}),`
`,(0,s.jsx)(r.p,{children:"之前已弃用的 Jandy iAqualink 集成的 YAML 配置已被移除。"}),`
`,(0,s.jsx)(r.p,{children:"Jandy iAqualink 现在通过 UI 配置，任何现有 YAML 配置已在之前的版本中导入，现在可以从 YAML 配置文件中安全移除。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/epenet",rel:"noopener noreferrer",target:"_blank",children:"@epenet"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72404",rel:"noopener noreferrer",target:"_blank",children:"#72404"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/iaqualink.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"KNX"}),`
`,(0,s.jsxs)(r.p,{children:["KNX 窗帘的新配置键 ",(0,s.jsx)(r.code,{children:"invert_updown"})," 可以设置，以独立于位置百分比反转窗帘的上下行有效载荷（二进制）。"]}),`
`,(0,s.jsxs)(r.p,{children:["此前，当配置了 ",(0,s.jsx)(r.code,{children:"invert_position: true"})," 时，上下行(",(0,s.jsx)(r.code,{children:"move_long_address"}),")有效载荷会被反转。现在这仅反转 ",(0,s.jsx)(r.code,{children:"position_address"})," 和 ",(0,s.jsx)(r.code,{children:"position_state_address"})," 有效载荷（%）。"]}),`
`,(0,s.jsxs)(r.p,{children:["如果你曾为窗帘使用 ",(0,s.jsx)(r.code,{children:"invert_position: true"}),"，则需要将新键添加到你的 YAML 配置中，才能获得与之前相同的行为。"]}),`
`,(0,s.jsx)(s.Fragment,{children:(0,s.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,s.jsxs)(r.code,{children:[(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"knx"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"  cover"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Example cover"'})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"      move_long_address"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "3/0/0"'})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"      move_short_address"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "3/0/1"'})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"      position_address"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "3/0/3"'})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"      position_state_address"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "3/0/2"'})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"      invert_updown"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-comment)"},children:"  # <- add this line to keep inversion of up/down payload"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"      invert_position"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]})]})})}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/farmio",rel:"noopener noreferrer",target:"_blank",children:"@farmio"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72012",rel:"noopener noreferrer",target:"_blank",children:"#72012"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/knx.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Litter-Robot"}),`
`,(0,s.jsx)(r.p,{children:"当机器人最近未发送更新时，Litter-Robot 吸尘器实体现在会进入不可用状态。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/natekspencer",rel:"noopener noreferrer",target:"_blank",children:"@natekspencer"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70810",rel:"noopener noreferrer",target:"_blank",children:"#70810"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/litterrobot.html",children:"文档"}),")"]}),`
`,(0,s.jsx)(r.hr,{}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.code,{children:"clean_cycle_wait_time_minutes"}),"、",(0,s.jsx)(r.code,{children:"status_code"})," 和 ",(0,s.jsx)(r.code,{children:"last_seen"})," 属性已从吸尘器实体中移除，因为它们现在作为单独实体提供。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/natekspencer",rel:"noopener noreferrer",target:"_blank",children:"@natekspencer"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/71760",rel:"noopener noreferrer",target:"_blank",children:"#71760"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/litterrobot.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Logbook"}),`
`,(0,s.jsxs)(r.p,{children:["如果停止和启动事件在完全相同的一分钟内触发，以前我们会在日志簿中将其显示为 ",(0,s.jsx)(r.code,{children:"restarted"}),"。当事件跨越分钟边界时（即，我们在 11:30:59 触发 stop，在 11:31:04 触发 start），它会分别显示为 ",(0,s.jsx)(r.code,{children:"stopped"}),"，然后显示为 ",(0,s.jsx)(r.code,{children:"start"}),"。"]}),`
`,(0,s.jsxs)(r.p,{children:["此更改通过始终将它们显示为 ",(0,s.jsx)(r.code,{children:"stopped"})," 和 ",(0,s.jsx)(r.code,{children:"started"})," 来消除这种不一致，这使我们能够简化生成日志簿行的方式。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/71600",rel:"noopener noreferrer",target:"_blank",children:"#71600"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/logbook.html",children:"文档"}),")"]}),`
`,(0,s.jsx)(r.hr,{}),`
`,(0,s.jsx)(r.p,{children:"日志簿中的实体名称现在始终显示当前名称，而不是重命名后的旧名称。如果实体不再存在，我们现在改为显示原始 entity_id，这与当状态缺失或移除时我们已在前端显示的警告图标一致。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/71895",rel:"noopener noreferrer",target:"_blank",children:"#71895"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/logbook.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Neato Botvac"}),`
`,(0,s.jsx)(r.p,{children:"Neato Botvac 集成的 OAuth 应用程序凭据配置已迁移到通过 UI 进行配置。通过 YAML 配置 Neato Botvac OAuth 应用程序凭据已被弃用，并将在未来的 Home Assistant 版本中移除。"}),`
`,(0,s.jsx)(r.p,{children:"你现有的 YAML 配置中的 OAuth 应用程序凭据会在升级到此版本时自动导入；因此升级后可以从 YAML 配置中安全移除。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72175",rel:"noopener noreferrer",target:"_blank",children:"#72175"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/neato.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Netatmo"}),`
`,(0,s.jsx)(r.p,{children:"Netatmo 集成的 OAuth 应用程序凭据配置已迁移到通过 UI 进行配置。通过 YAML 配置 Netatmo OAuth 应用程序凭据已被弃用，并将在未来的 Home Assistant 版本中移除。"}),`
`,(0,s.jsx)(r.p,{children:"你现有的 YAML 配置中的 OAuth 应用程序凭据会在升级到此版本时自动导入；因此升级后可以从 YAML 配置中安全移除。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/71884",rel:"noopener noreferrer",target:"_blank",children:"#71884"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/netatmo.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Nexia"}),`
`,(0,s.jsx)(r.p,{children:"已从气候实体中移除区域状态属性。区域状态已作为单独传感器提供，并且它会在状态机中产生重复数据。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72176",rel:"noopener noreferrer",target:"_blank",children:"#72176"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/nexia.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Nexia/American Standard/Trane"}),`
`,(0,s.jsxs)(r.p,{children:["从 Nexia 中移除非标准的 ",(0,s.jsx)(r.code,{children:"humidify_supported"})," 和 ",(0,s.jsx)(r.code,{children:"dehumidify_supported"})," 属性。"]}),`
`,(0,s.jsxs)(r.p,{children:["这些属性已经可以从 ",(0,s.jsx)(r.code,{children:"dehumidify_setpoint"})," 或 ",(0,s.jsx)(r.code,{children:"humidify_setpoint"})," 属性推断出来。"]}),`
`,(0,s.jsx)(r.p,{children:"由于每次任何值发生变化时它们都会占用数据库空间，因此现在已将它们移除。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/71248",rel:"noopener noreferrer",target:"_blank",children:"#71248"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/nexia.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"nVent RAYCHEM SENZ"}),`
`,(0,s.jsx)(r.p,{children:"nVent RAYCHEM SENZ 集成的 OAuth 应用程序凭据配置已迁移到通过 UI 进行配置。通过 YAML 配置 nVent RAYCHEM SENZ OAuth 应用程序凭据已被弃用，并将在未来的 Home Assistant 版本中移除。"}),`
`,(0,s.jsx)(r.p,{children:"你现有的 YAML 配置中的 OAuth 应用程序凭据会在升级到此版本时自动导入；因此升级后可以从 YAML 配置中安全移除。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72338",rel:"noopener noreferrer",target:"_blank",children:"#72338"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/senz.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Recorder"}),`
`,(0,s.jsxs)(r.p,{children:["将事件数据去重到新的 ",(0,s.jsx)(r.code,{children:"event_data"})," 表中"]}),`
`,(0,s.jsxs)(r.p,{children:["数据不再存储在 ",(0,s.jsx)(r.code,{children:"event.event_data"})," 列中，而是去重到 ",(0,s.jsx)(r.code,{children:"event_data.shared_data"})," 列中，并通过 ",(0,s.jsx)(r.code,{children:"event.data_id==event_data.data_id"})," 连接。"]}),`
`,(0,s.jsx)(r.p,{children:"这与我们在 2022.4 中对状态属性所做的相同，因为平均可以将事件表的大小减少约 8-14%。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/71135",rel:"noopener noreferrer",target:"_blank",children:"#71135"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/recorder.html",children:"文档"}),")"]}),`
`,(0,s.jsx)(r.hr,{}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["获取 ",(0,s.jsx)(r.code,{children:"state_changed"})," 事件所需的所有数据现在都可以在 ",(0,s.jsx)(r.code,{children:"states"})," 表中获得（如果需要，还可使用 ",(0,s.jsx)(r.code,{children:"state_attributes"}),"）。"]}),`
`,(0,s.jsx)(r.li,{children:"将整体数据库大小减少约 27%"}),`
`,(0,s.jsxs)(r.li,{children:["重构日志簿，使其无需 ",(0,s.jsx)(r.code,{children:"state_changed"})," ",(0,s.jsx)(r.code,{children:"events"})," 行（从 ",(0,s.jsx)(r.code,{children:"states"})," 获取）即可工作。"]}),`
`,(0,s.jsxs)(r.li,{children:["重构清除功能，使其无需链接 ",(0,s.jsx)(r.code,{children:"state_changed"})," 事件即可工作。"]}),`
`,(0,s.jsx)(r.li,{children:"Origin 现在存储为整数。"}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/71165",rel:"noopener noreferrer",target:"_blank",children:"#71165"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/recorder.html",children:"文档"}),")"]}),`
`,(0,s.jsx)(r.hr,{}),`
`,(0,s.jsxs)(r.p,{children:["以下属性不再为 ",(0,s.jsx)(r.code,{children:"group"})," 实体记录："]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"entity_id"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"order"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.code,{children:"auto"})}),`
`]}),`
`,(0,s.jsx)(r.p,{children:"这些属性不提供历史价值，因为它们已包含在 YAML 配置中，只会填充数据库。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/71256",rel:"noopener noreferrer",target:"_blank",children:"#71256"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/recorder.html",children:"文档"}),")"]}),`
`,(0,s.jsx)(r.hr,{}),`
`,(0,s.jsx)(r.p,{children:"如果数据库方言不受支持，或者数据库方言受支持但版本过旧，记录器现在会拒绝设置。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70888",rel:"noopener noreferrer",target:"_blank",children:"#70888"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/recorder.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Scrape"}),`
`,(0,s.jsxs)(r.p,{children:["Scrape 集成的性能已通过使用 ",(0,s.jsx)(r.code,{children:"lxml"})," 解析器得到改进。"]}),`
`,(0,s.jsx)(r.p,{children:"测试（结果因内容和嵌套结构而异）："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"对于大型文档（5000k 个标签），它至少快一个数量级。"}),`
`,(0,s.jsx)(r.li,{children:"对于小型文档，约快 3 倍。"}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.strong,{children:"不"}),"使用 Home Assistant Operating System 或 Home Assistant Container 的用户需要确保已安装 ",(0,s.jsx)(r.code,{children:"libxml2"})," 和 ",(0,s.jsx)(r.code,{children:"libxslt"}),"。"]}),`
`,(0,s.jsxs)(r.p,{children:[`例如，在基于 Debian 的 Home Assistant Core 安装中，运行：
`,(0,s.jsx)(r.code,{children:"sudo apt install libxml2"})]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/71087",rel:"noopener noreferrer",target:"_blank",children:"#71087"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/scrape.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Slack"}),`
`,(0,s.jsx)(r.p,{children:"Slack 集成已迁移到通过 UI 进行配置。通过 YAML 配置 Slack 已被弃用，并将在未来的 Home Assistant 版本中移除。"}),`
`,(0,s.jsx)(r.p,{children:"你现有的 YAML 配置会在升级到此版本时自动导入；因此升级后可以从 YAML 配置中安全移除。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/tkdrob",rel:"noopener noreferrer",target:"_blank",children:"@tkdrob"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/69880",rel:"noopener noreferrer",target:"_blank",children:"#69880"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/slack.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Somfy"}),`
`,(0,s.jsx)(r.p,{children:"Somfy 已用本地 API（我们 Home Assistant 用户绝对喜欢）替换了其 Somfy Open API（基于云）。Somfy 现在决定在 2022 年 6 月 21 日之后关闭其云 API。"}),`
`,(0,s.jsxs)(r.p,{children:["请迁移到使用 ",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/overkiz.html",children:"Overkiz 集成"})," 作为替代。"]}),`
`,(0,s.jsx)(r.p,{children:"不幸的是，由于身份验证机制的差异，无法迁移到 Overkiz。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/iMicknl",rel:"noopener noreferrer",target:"_blank",children:"@iMicknl"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/71653",rel:"noopener noreferrer",target:"_blank",children:"#71653"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/somfy.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Sonos"}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.code,{children:"sonos.join"})," 和 ",(0,s.jsx)(r.code,{children:"sonos.unjoin"})," 服务将在 2022.8 中移除，改用标准的 ",(0,s.jsx)(r.code,{children:"media_player.join"})," 和 ",(0,s.jsx)(r.code,{children:"media_player.unjoin"})," 服务。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/jjlawren",rel:"noopener noreferrer",target:"_blank",children:"@jjlawren"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/71226",rel:"noopener noreferrer",target:"_blank",children:"#71226"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/sonos.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Spotify"}),`
`,(0,s.jsx)(r.p,{children:"Spotify 集成的 OAuth 应用程序凭据配置已迁移到通过 UI 进行配置。通过 YAML 配置 Spotify OAuth 应用程序凭据已被弃用，并将在未来的 Home Assistant 版本中移除。"}),`
`,(0,s.jsx)(r.p,{children:"你现有的 YAML 配置中的 OAuth 应用程序凭据会在升级到此版本时自动导入；因此升级后可以从 YAML 配置中安全移除。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/71871",rel:"noopener noreferrer",target:"_blank",children:"#71871"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/spotify.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Squeezebox (Logitech Media Server)"}),`
`,(0,s.jsxs)(r.p,{children:["Squeezebox 播放器同步框架已更新为使用标准的 ",(0,s.jsx)(r.code,{children:"media_player.join"})," 和 ",(0,s.jsx)(r.code,{children:"media_player.unjoin"})," 服务。同步播放器列表现在存储在 ",(0,s.jsx)(r.code,{children:"group_members"})," 状态属性中。"]}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.code,{children:"squeezebox.sync"})," 和 ",(0,s.jsx)(r.code,{children:"squeezebox.unsync"})," 服务现已弃用，并将在两个版本后移除以改用上面列出的标准服务。"]}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.code,{children:"sync_group"})," 状态属性已弃用，改用 ",(0,s.jsx)(r.code,{children:"group_members"}),"，也将在两个版本后移除。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/rajlaud",rel:"noopener noreferrer",target:"_blank",children:"@rajlaud"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/70962",rel:"noopener noreferrer",target:"_blank",children:"#70962"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/squeezebox.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"模板"}),`
`,(0,s.jsxs)(r.p,{children:["对 ",(0,s.jsx)(r.code,{children:"white_value"})," 的支持在模板 ",(0,s.jsx)(r.code,{children:"light"})," 中已弃用，并将在 Home Assistant Core 2022.9 中移除。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/71044",rel:"noopener noreferrer",target:"_blank",children:"#71044"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/template.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Trafikverket Train"}),`
`,(0,s.jsx)(r.p,{children:"之前已弃用的 Trafikverket Train 集成的 YAML 配置已被移除。"}),`
`,(0,s.jsx)(r.p,{children:"Trafikverket Train 现在通过 UI 配置，任何现有 YAML 配置已在之前的版本中导入，现在可以从 YAML 配置文件中安全移除。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/gjohansson-ST",rel:"noopener noreferrer",target:"_blank",children:"@gjohansson-ST"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/71410",rel:"noopener noreferrer",target:"_blank",children:"#71410"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/trafikverket_train.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Universal Devices ISY994"}),`
`,(0,s.jsx)(r.p,{children:"每个 Insteon 设备的辅助传感器现在成为其自己的传感器实体，而不是父实体上的属性。这使它们更容易找到，并允许在数据库中对属性去重。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/71254",rel:"noopener noreferrer",target:"_blank",children:"#71254"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/isy994.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Vera"}),`
`,(0,s.jsx)(r.p,{children:"Vera 集成此前已迁移到通过 UI 进行配置。通过 YAML 配置 Vera 已被弃用，并将在未来的 Home Assistant 版本中移除。"}),`
`,(0,s.jsx)(r.p,{children:"你现有的 YAML 配置已自动导入；因此升级后可以从 YAML 配置中安全移除。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/epenet",rel:"noopener noreferrer",target:"_blank",children:"@epenet"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72418",rel:"noopener noreferrer",target:"_blank",children:"#72418"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/vera.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Version"}),`
`,(0,s.jsx)(r.p,{children:'板卡 "Intel NUC"、"RaspberryPi"（Raspberry Pi 1 设备）和 "RaspberryPi Zero-W" 不再在 Home Assistant OS 中受支持。'}),`
`,(0,s.jsx)(r.p,{children:"它们也不再在版本集成中可用。请移除这些板卡的版本集成。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/agners",rel:"noopener noreferrer",target:"_blank",children:"@agners"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72085",rel:"noopener noreferrer",target:"_blank",children:"#72085"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/version.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Viessmann ViCare"}),`
`,(0,s.jsx)(r.p,{children:"之前已弃用的 Viessmann ViCare 集成的 YAML 配置已被移除。"}),`
`,(0,s.jsx)(r.p,{children:"Viessmann ViCare 现在通过 UI 配置，任何现有 YAML 配置已在之前的版本中导入，现在可以从 YAML 配置文件中安全移除。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/epenet",rel:"noopener noreferrer",target:"_blank",children:"@epenet"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72408",rel:"noopener noreferrer",target:"_blank",children:"#72408"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/vicare.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Withings"}),`
`,(0,s.jsx)(r.p,{children:"Withings 集成的 OAuth 应用程序凭据配置已迁移到通过 UI 进行配置。通过 YAML 配置 Withings OAuth 应用程序凭据已被弃用，并将在未来的 Home Assistant 版本中移除。"}),`
`,(0,s.jsx)(r.p,{children:"你现有的 YAML 配置中的 OAuth 应用程序凭据会在升级到此版本时自动导入；因此升级后可以从 YAML 配置中安全移除。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/71990",rel:"noopener noreferrer",target:"_blank",children:"#71990"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/withings.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"WLED"}),`
`,(0,s.jsxs)(r.p,{children:["之前已弃用的 WLED 更新按钮实体已被移除。请改用新提供的 ",(0,s.jsx)(r.code,{children:"update"})," 实体。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/71775",rel:"noopener noreferrer",target:"_blank",children:"#71775"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/wled.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Xbox"}),`
`,(0,s.jsx)(r.p,{children:"Xbox 集成的 OAuth 应用程序凭据配置已迁移到通过 UI 进行配置。通过 YAML 配置 Xbox OAuth 应用程序凭据已被弃用，并将在未来的 Home Assistant 版本中移除。"}),`
`,(0,s.jsx)(r.p,{children:"你现有的 YAML 配置中的 OAuth 应用程序凭据会在升级到此版本时自动导入；因此升级后可以从 YAML 配置中安全移除。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/71908",rel:"noopener noreferrer",target:"_blank",children:"#71908"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/xbox.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Z-Wave JS"}),`
`,(0,s.jsx)(r.p,{children:"在此版本中，你需要更新你的 zwave-js-server 实例。"}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["如果你使用 zwave_js 附加组件，则至少需要版本 ",(0,s.jsx)(r.code,{children:"0.1.60"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["如果你使用 Z-Wave JS 2 MQTT 附加组件，则至少需要版本 ",(0,s.jsx)(r.code,{children:"0.41.0"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["如果你使用 zwavejs2mqtt Docker 容器，则至少需要版本 ",(0,s.jsx)(r.code,{children:"6.10.0"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["如果你运行自己的 Docker 容器或使用其他安装方式，则需要将你的 zwave-js-server 实例更新到至少 ",(0,s.jsx)(r.code,{children:"1.17.0"}),"。"]}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/raman325",rel:"noopener noreferrer",target:"_blank",children:"@raman325"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/72395",rel:"noopener noreferrer",target:"_blank",children:"#72395"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/zwave_js.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:["如果你是自定义集成开发者，并想了解你的集成可用的破坏性更改和新功能：请务必关注我们的 ",(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/",rel:"noopener noreferrer",target:"_blank",children:"开发者博客"}),"。以下是此版本中最值得注意的内容："]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:(0,s.jsxs)(r.a,{href:"https://developers.home-assistant.io/blog/2022/05/24/entity_matches_only_removed_logbook_card",rel:"noopener noreferrer",target:"_blank",children:["移除日志簿 API 中的 ",(0,s.jsx)(r.code,{children:"entity_matches_only"})," 标志"]})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2022/05/31/media-player-updates/",rel:"noopener noreferrer",target:"_blank",children:"媒体播放器更新：入队更改，新增播报"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2022/05/12/s6-overlay-base-images",rel:"noopener noreferrer",target:"_blank",children:"我们 Docker 基础镜像上的 S6-Overlay 3.x 更新"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2022/05/03/serviceinfo-model-improvements",rel:"noopener noreferrer",target:"_blank",children:"ServiceInfo 模型改进和弃用"})}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"告别以下内容",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#告别以下内容",children:"#"}),"告别以下内容"]}),`
`,(0,s.jsx)(r.p,{children:"以下集成自本版本起也不再可用："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:"Raspberry Pi GPIO"}),` 此前已被弃用，现已移除。
更多信息请参阅`,(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/architecture/blob/master/adr/0019-GPIO.md",rel:"noopener noreferrer",target:"_blank",children:"架构决策记录 0019"}),"。"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"所有变更",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#所有变更",children:"#"}),"所有变更"]}),`
`,(0,s.jsxs)(r.p,{children:["当然，本版本还包含更多内容。您可以在此处查看所有变更的列表：",(0,s.jsx)(r.a,{href:"/home-assistant/changelogs/core-2022.6.html",children:"Home Assistant Core 2022.6 完整更新日志"})]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...t.R(),...e.components};return r?(0,s.jsx)(r,{...e,children:(0,s.jsx)(o,{...e})}):o(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2022-06-01-release-20226.md"]={toc:[{id:"在能源仪表盘中比较数据",text:"在能源仪表盘中比较数据",depth:2},{id:"日志簿从未如此出色",text:"日志簿从未如此出色！",depth:2},{id:"简化-oauth2-体验",text:"简化 OAuth2 体验",depth:2},{id:"带偏移量的日历触发器",text:"带偏移量的日历触发器",depth:2},{id:"改进的场景编辑器",text:"改进的场景编辑器",depth:2},{id:"数据库性能",text:"数据库性能",depth:2},{id:"其他值得注意的变更",text:"其他值得注意的变更",depth:2},{id:"新集成",text:"新集成",depth:2},{id:"现在可以通过-ui-设置的集成",text:"现在可以通过 UI 设置的集成",depth:2},{id:"release-202261---6-月-2-日",text:"Release 2022.6.1 - 6 月 2 日",depth:2},{id:"release-202262---6-月-4-日",text:"Release 2022.6.2 - 6 月 4 日",depth:2},{id:"202263-版本---6-月-6-日",text:"2022.6.3 版本 - 6 月 6 日",depth:2},{id:"202264-版本---6-月-7-日",text:"2022.6.4 版本 - 6 月 7 日",depth:2},{id:"202265-版本---6-月-10-日",text:"2022.6.5 版本 - 6 月 10 日",depth:2},{id:"202266-版本---6-月-14-日",text:"2022.6.6 版本 - 6 月 14 日",depth:2},{id:"202267-版本---6-月-22-日",text:"2022.6.7 版本 - 6 月 22 日",depth:2},{id:"需要帮助加入我们的社区",text:"需要帮助？加入我们的社区！",depth:2},{id:"向后不兼容的变更",text:"向后不兼容的变更",depth:2},{id:"告别以下内容",text:"告别以下内容",depth:2},{id:"所有变更",text:"所有变更",depth:2}],title:"2022.6：获得全新洞察！",headingTitle:"2022.6：获得全新洞察！",frontmatter:{title:"2022.6：获得全新洞察！",description:"对比您的能源数据、更完善的日志簿、支持偏移量的日历触发器、简化 OAuth2 体验，以及更多性能更新！ 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"对比您的能源数据、更完善的日志簿、支持偏移量的日历触发器、简化 OAuth2 体验，以及更多性能更新！ 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},n.d(r,{},{default:l})}}]);