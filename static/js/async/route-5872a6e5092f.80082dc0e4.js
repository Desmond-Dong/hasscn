"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["6x5"],{jzl(e,r,n){n.N(r);var s=n.r("X1"),t=n.r("l"),a=n.r("A");function l(e){let r={a:"a",blockquote:"blockquote",br:"br",code:"code",details:"details",em:"em",h2:"h2",h3:"h3",img:"img",li:"li","lite-youtube":"lite-youtube",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...t.R(),...e.components},n=r["lite-youtube"];return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r.p,{children:(0,s.jsx)(r.a,{href:"/home-assistant/integrations/#version/2024.3",children:(0,s.jsx)(r.img,{src:"/home-assistant/images/blog/2024-03/social.png",style:{border:"0",boxShadow:"none"}})})}),`
`,(0,s.jsx)(r.p,{children:"Home Assistant Core 2024.3！🎉"}),`
`,(0,s.jsx)(r.p,{children:"没错，你看到的标题是真的！我对此超级兴奋。这个功能已经被讨论了很久……我保证它是真的："}),`
`,(0,s.jsx)(r.p,{children:(0,s.jsx)(r.strong,{children:"仪表盘的拖拽功能终于来了！🎉"})}),`
`,(0,s.jsx)(r.p,{children:"首个实验性版本的区域仪表盘支持拖拽操作。这是巨大的一步，也是 Home Assistant 的一个更重要的里程碑！"}),`
`,(0,s.jsx)(r.p,{children:'不过别被这些"龙与地下城"晃花了眼，还有更多精彩内容！'}),`
`,(0,s.jsx)(r.p,{children:"Assist 的新意图（我终于可以让我的扫地机器人开始清扫了！）、从仪表盘使用脚本的输入/字段，以及针对单个设备的新能源图表。而这仅仅是冰山一角！"}),`
`,(0,s.jsx)(r.p,{children:"祝您使用愉快！"}),`
`,(0,s.jsx)(r.p,{children:"../Frenck"}),`
`,(0,s.jsxs)(r.p,{children:["PS：特别感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"@bramkragten"})," 和 ",(0,s.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," 组织并运行了这次 beta 测试，也感谢所有在我缺席期间帮助完成这些发布说明的人。🥰"]}),`
`,`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#a-new-experimental-sections-view",children:"全新的实验性区域视图"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#drag-and-drop-rearrangement-of-cards-and-sections",children:"卡片和区域的拖拽重排！"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#running-script-from-your-dashboard-with-user-input",children:"从仪表盘运行脚本并输入用户数据"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#new-energy-graph-for-individual-devices",children:"针对单个设备的新能源图表"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#new-sentences-for-assist",children:"Assist 的新语句"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#disabling-the-remote-activation-of-the-home-assistant-remote-ui",children:"禁用 Home Assistant 远程界面的远程激活功能"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#translating-states-in-your-templates",children:"在模板中翻译状态"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#home-assistant-boots-twice-as-fast",children:"Home Assistant 启动速度提升一倍"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#other-noteworthy-changes",children:"其他值得关注的变更"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#new-integrations",children:"新集成"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#integrations-now-available-to-set-up-from-the-ui",children:"现在可以通过用户界面设置的集成"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#release-202431---march-14",children:"2024.3.1 版本 - 3月14日"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#release-202432---march-22",children:"2024.3.2 版本 - 3月22日"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#release-202433---march-22",children:"2024.3.3 版本 - 3月22日"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#need-help-join-the-community",children:"需要帮助？加入社区！"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#backward-incompatible-changes",children:"向后不兼容的变更"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#all-changes",children:"所有变更"})}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:["别忘了",(0,s.jsx)(r.a,{href:"https://www.youtube.com/watch?v=Jxup-fKFpfs",rel:"noopener noreferrer",target:"_blank",children:"加入我们在 YouTube 上的发布派对直播"}),"，时间是 2024 年 3 月 6 日 20:00 GMT / 12:00 PST / 21:00 CET！"]}),`
`,(0,s.jsx)(r.p,{children:(0,s.jsx)(n,{videoid:"Jxup-fKFpfs",videotitle:"Home Assistant 2024.3 Release Party"})}),`
`,(0,s.jsxs)(r.h2,{id:"全新的实验性区域视图",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#全新的实验性区域视图",children:"#"}),"全新的实验性区域视图"]}),`
`,(0,s.jsxs)(r.p,{children:[`我们的仪表盘目前有三种视图布局类型：
`,(0,s.jsx)(r.a,{href:"/home-assistant/dashboards/panel/index.html",children:"面板"}),"、",(0,s.jsx)(r.a,{href:"/home-assistant/dashboards/sidebar/index.html",children:"侧边栏"}),`
和`,(0,s.jsx)(r.a,{href:"/home-assistant/dashboards/masonry/index.html",children:"瀑布流"}),"。过去一年里，我们一直在努力研究和构思如何让仪表盘更易于自定义和使用，我们发现目前的布局并不适合这些目的。卡片的拖拽重排无法在瀑布流布局中良好运作。"]}),`
`,(0,s.jsx)(r.p,{children:'我们想出了一些解决方案，首先想与大家分享的是一种名为"区域"的新视图布局类型。'}),`
`,(0,s.jsx)(r.p,{children:"Home Assistant 仪表盘功能强大且信息丰富。用户通常会放置数十张卡片，涵盖各种按钮、开关、图表、指示器等。"}),`
`,(0,s.jsxs)(r.p,{className:"img",children:[`
    `,(0,s.jsx)(r.img,{width:"66%",src:"/home-assistant/images/blog/2024-03-dashboard-chapter-1/sections-section-example.png",alt:"Example of a dashboard section"}),`
    仪表盘区域示例
`]}),`
`,(0,s.jsx)(r.p,{children:'通过将卡片分组到"区域"中，您可以减少在寻找某张卡片时需要浏览的项目数量，因为您可以先查找相关的分组标题，然后缩小范围，仅在该分组中扫描所需信息。'}),`
`,(0,s.jsx)(r.p,{children:"通过将区域中的卡片排列在固定列数的网格中，卡片在区域内的相对位置不会受到屏幕尺寸变化的影响，因此对卡片位置的空间记忆得以保留，带来更快、更轻松的体验。"}),`
`,(0,s.jsxs)(r.p,{className:"img",children:[`
    `,(0,s.jsx)(r.img,{src:"/home-assistant/images/blog/2024-03-dashboard-chapter-1/sections-example-dashboard.png",alt:"A fully populated dashboard in Sections view layout"}),`
    使用区域视图布局的完整仪表盘
`]}),`
`,(0,s.jsxs)(r.p,{children:[`在新的区域视图类型中，所有卡片都对齐在整齐的网格中，以确保屏幕尺寸变化时卡片位置的一致性和可预测性。我们目前有三张卡片经过改造以适应网格：
`,(0,s.jsx)(r.a,{href:"/home-assistant/dashboards/tile/index.html",children:"磁贴"}),"、",(0,s.jsx)(r.a,{href:"/home-assistant/dashboards/sensor/index.html",children:"传感器"}),`
和`,(0,s.jsx)(r.a,{href:"/home-assistant/dashboards/button/index.html",children:"按钮"}),'卡片。这些卡片会占用网格中合适大小的空间，而其他卡片目前默认会占用区域的整个宽度。此外，我们还调整了"添加卡片"对话框，在使用区域视图类型时默认推荐磁贴卡片。']}),`
`,(0,s.jsx)(a.P,{type:"warning",title:"Warning",children:(0,s.jsx)(r.p,{children:`
新的区域视图是实验性的！请不要在它之上构建您的日常仪表盘！我们提前发布是为了收集您的反馈。`})}),`
`,(0,s.jsxs)(r.p,{children:["要开始使用新的区域视图类型，请在您的仪表盘上创建一个新视图，并选择",(0,s.jsx)(r.strong,{children:"区域（实验性）"}),`作为视图类型。
我们目前还没有迁移您现有仪表盘的选项。`]}),`
`,(0,s.jsxs)(r.p,{children:["更多信息，请查看我们关于新系列",(0,s.jsx)(r.a,{href:"/home-assistant/blog/2024-03-04-dashboard-chapter-1/index.html",children:"《经 Home Assistant 认可的仪表盘：第一章》"}),"的博客文章。"]}),`
`,(0,s.jsxs)(r.p,{children:["出色的成果！感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/piitaya",rel:"noopener noreferrer",target:"_blank",children:"Paul"}),`、
`,(0,s.jsx)(r.a,{href:"https://github.com/matthiasdebaat",rel:"noopener noreferrer",target:"_blank",children:"Matthias"}),`
和 `,(0,s.jsx)(r.a,{href:"https://github.com/madelena",rel:"noopener noreferrer",target:"_blank",children:"Madelena"}),"！"]}),`
`,(0,s.jsxs)(r.h2,{id:"卡片和区域的拖拽重排",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#卡片和区域的拖拽重排",children:"#"}),"卡片和区域的拖拽重排！"]}),`
`,(0,s.jsx)(r.p,{children:"哇！终于等到了！！众星归位，我们实验性的仪表盘拖拽功能终于来了！🥲"}),`
`,(0,s.jsx)(r.p,{children:"借助新的区域视图类型，我们终于可以实现一种直观的拖拽手势来排列卡片和区域的方式，并且在创建易于导航和记忆的仪表盘时，卡片如何重排是可预测的。当卡片改变顺序时，您再也不用祈祷并猜测它们会落在哪里了！"}),`
`,(0,s.jsxs)(r.h3,{id:"如何拖拽",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如何拖拽",children:"#"}),"如何拖拽 "]}),`
`,(0,s.jsx)(r.p,{children:"当您的仪表盘处于编辑模式时："}),`
`,(0,s.jsxs)(r.p,{className:"img",children:[`
    `,(0,s.jsx)(r.img,{src:"/home-assistant/images/blog/2024-03-dashboard-chapter-1/drag-and-drop-sections.gif",alt:"Rearranging sections with drag-and-drop"}),`
    使用拖拽重排区域
`]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[`要重排区域，请长按
`,(0,s.jsx)(r.img,{height:"28px",src:"/home-assistant/images/blog/2024-03-dashboard-chapter-1/mdi-edit.png",alt:"Edit icon"}),`
`,(0,s.jsx)(r.strong,{children:"移动"}),"手柄，然后将光标或手指移动到您想要的位置。其他区域会为所选区域的放置位置让路。"]}),`
`]}),`
`,(0,s.jsxs)(r.p,{className:"img",children:[`
    `,(0,s.jsx)(r.img,{src:"/home-assistant/images/blog/2024-03-dashboard-chapter-1/drag-and-drop-cards.gif",alt:"Rearranging cards with drag-and-drop"}),`
    使用拖拽重排区域
`]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"要重排卡片，请长按卡片上的任意位置，然后将光标或手指移动到您想要的位置。"}),`
`]}),`
`,(0,s.jsx)(r.p,{children:"说明这么简短，您是不是很喜欢？简单万岁！🦄"}),`
`,(0,s.jsxs)(r.p,{children:["再次感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/piitaya",rel:"noopener noreferrer",target:"_blank",children:"Paul"}),`、
`,(0,s.jsx)(r.a,{href:"https://github.com/matthiasdebaat",rel:"noopener noreferrer",target:"_blank",children:"Matthias"}),`
和 `,(0,s.jsx)(r.a,{href:"https://github.com/madelena",rel:"noopener noreferrer",target:"_blank",children:"Madelena"}),"！"]}),`
`,(0,s.jsxs)(r.h2,{id:"从仪表盘运行脚本并输入用户数据",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从仪表盘运行脚本并输入用户数据",children:"#"}),"从仪表盘运行脚本并输入用户数据"]}),`
`,(0,s.jsx)(r.p,{children:"脚本 允许您以可复用的方式捕获一系列动作和选择。脚本之所以格外强大，是因为它们可以拥有输入字段，允许您在脚本运行时传入数据。"}),`
`,(0,s.jsx)(r.p,{children:"脚本字段可以在脚本编辑器中定义，并在自动化中调用脚本时显示。在此版本中，在仪表盘上点击脚本时，脚本字段将在更多信息对话框中可用。"}),`
`,(0,s.jsx)(r.p,{children:"这使您可以提供输入字段并运行脚本，开启了全新的可能性维度。"}),`
`,(0,s.jsx)(r.p,{children:(0,s.jsx)(n,{videoid:"Ulkl1L8F1L4",videotitle:"Calling scripts from the dashboard"})}),`
`,(0,s.jsx)(r.p,{children:"为了配合这项新功能，我们创建了两个蓝图，帮助您开始在仪表盘上使用脚本："}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.strong,{children:"播报消息"}),"：此蓝图允许您为仪表盘创建一个播报脚本，预先配置到特定的媒体播放器和文本转语音引擎。激活时，它会询问用户要播放的消息。"]}),`
`,(0,s.jsx)(r.p,{children:(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/blueprint_import/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/blueprint_import.svg",alt:"Open Import blueprint in your Home Assistant instance."})})}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.strong,{children:"添加到待办列表"}),"：此蓝图允许您创建一个脚本，将项目添加到预先配置好的特定待办列表中。激活时，它会询问用户要添加的项目。"]}),`
`,(0,s.jsx)(r.p,{children:(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/blueprint_import/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/blueprint_import.svg",alt:"Open Import blueprint in your Home Assistant instance."})})}),`
`,(0,s.jsxs)(r.h2,{id:"针对单个设备的新能源图表",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#针对单个设备的新能源图表",children:"#"}),"针对单个设备的新能源图表"]}),`
`,(0,s.jsx)(r.p,{children:"深入研究您的能源数据是寻找减少家庭能源消耗和环境足迹方法的一种非常有趣的方式。🌱"}),`
`,(0,s.jsxs)(r.p,{children:["缺失的一环是查看单个设备随时间变化的能源消耗。感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/karwosts",rel:"noopener noreferrer",target:"_blank",children:"@karwosts"}),"，能源仪表盘上有一个全新的图表可以提供这种洞察！"]}),`
`,(0,s.jsx)(r.p,{children:"使用这个新图表，您现在可以轻松发现哪些设备在哪些时间段消耗了您的能源。"}),`
`,(0,s.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2024-03/individual-devices-usage.png",alt:"Screenshot showing the new energy stacked bar graph of individual devices over time."}),`
`,(0,s.jsx)(r.p,{children:"例如，在上图中，很容易看出洗碗机是早上的用电高峰的元凶，而烤箱则是晚上的用电高峰的元凶。"}),`
`,(0,s.jsxs)(r.h2,{id:"assist-的新语句",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#assist-的新语句",children:"#"}),"Assist 的新语句"]}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.a,{href:"/home-assistant/voice_control/index.html",children:"Assist"}),"，我们的私人语音助手，这个月学会了一些新技巧。"]}),`
`,(0,s.jsx)(r.p,{children:"新增了对阀门的支持。您现在可以让 Assist 调整阀门的位置，或者完全打开或关闭阀门。"}),`
`,(0,s.jsx)(r.p,{children:"此外，窗帘的支持也扩展为支持控制设备的位置。目前，大多数语言仅支持单一用例作为起点。通过指定设备名称来设置单个设备的位置："}),`
`,(0,s.jsxs)(r.blockquote,{children:[`
`,(0,s.jsx)(r.p,{children:"将窗帘位置设置为 80%"}),`
`]}),`
`,(0,s.jsx)(r.p,{children:"我们正在努力扩展用例覆盖范围，以设置多个设备或整个区域的位置，类似于打开和关闭语句所支持的功能。"}),`
`,(0,s.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2024-03/new-assist-commands.png",alt:"Screenshot showing a few of the new Assist commands."}),`
`,(0,s.jsx)(r.p,{children:"下一个新技巧可以算作一个 bug 修复：直到今天，还无法通过语音启动或停止吸尘器；现在可以了！Assist 知道如何启动吸尘器并让它返回基站。以下是一些示例语句，假设您的吸尘器名为 Dusty："}),`
`,(0,s.jsxs)(r.blockquote,{children:[`
`,(0,s.jsx)(r.p,{children:"启动 Dusty"}),`
`]}),`
`,(0,s.jsxs)(r.blockquote,{children:[`
`,(0,s.jsx)(r.p,{children:"让 Dusty 返回基站"}),`
`]}),`
`,(0,s.jsx)(r.p,{children:"最大的一批变更针对媒体播放器。Assist 现在可以暂停播放、恢复播放、跳到下一个媒体，以及设置媒体播放器的音量！"}),`
`,(0,s.jsx)(r.p,{children:"请注意，目前这些语句仅限于通过名称指定单个设备，例如："}),`
`,(0,s.jsxs)(r.blockquote,{children:[`
`,(0,s.jsx)(r.p,{children:"跳到电视上的下一首歌"}),`
`]}),`
`,(0,s.jsx)(r.p,{children:"我们正在积极扩展这些新意图的逻辑，以便您可以指定区域，并且只影响所需的媒体播放器。"}),`
`,(0,s.jsxs)(r.h2,{id:"禁用-home-assistant-远程界面的远程激活功能",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#禁用-home-assistant-远程界面的远程激活功能",children:"#"}),"禁用 Home Assistant 远程界面的远程激活功能"]}),`
`,(0,s.jsxs)(r.p,{children:["如果您使用 ",(0,s.jsx)(r.a,{href:"https://nabucasa.com",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Link"}),"（前身为 Home Assistant Cloud），可以使用远程界面功能远程访问您的 Home Assistant 实例。"]}),`
`,(0,s.jsxs)(r.p,{children:["假设此功能因某种原因被禁用，而您目前不在家。在这种情况下，您可以通过登录您的 ",(0,s.jsx)(r.a,{href:"https://account.nabucasa.com/",rel:"noopener noreferrer",target:"_blank",children:"Nabu Casa 账户"}),"并请求您的 Home Assistant 实例将其开启，从而远程启用远程界面功能。"]}),`
`,(0,s.jsx)(r.p,{children:"来自社区的反馈表明，此功能并不总是受欢迎的，因此此版本新增了一个选项来禁用远程界面功能的远程激活。一旦禁用，远程界面功能只能在本地从您的 Home Assistant 实例中启用。"}),`
`,(0,s.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2024-03/home-assistant-cloud-disable-remove-activation.png",alt:"Screenshot showing the new advanced option that allows disabling remote activation of the Home Assistant remote UI."}),`
`,(0,s.jsxs)(r.h2,{id:"在模板中翻译状态",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在模板中翻译状态",children:"#"}),"在模板中翻译状态"]}),`
`,(0,s.jsxs)(r.p,{children:["您是否在使用 模板 在自动化中发送通知？如果是，",(0,s.jsx)(r.a,{href:"https://github.com/PiotrMachowski",rel:"noopener noreferrer",target:"_blank",children:"@PiotrMachowski"})," 可能刚刚添加了您需要的新功能！"]}),`
`,(0,s.jsxs)(r.p,{children:["一个新的模板方法 ",(0,s.jsx)(r.code,{children:"state_translated"}),"，可以直接从您的模板中翻译实体状态！请看这个模板示例："]}),`
`,(0,s.jsx)(s.Fragment,{children:(0,s.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,s.jsxs)(r.code,{children:[(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-comment)"},children:"# Untranslated"})}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"{{ "}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:'states("binary_sensor.movement_backyard")'}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:" }}  "}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-comment)"},children:"# Shows: on"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"{{ "}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:'states("sun.sun")'}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:" }}  "}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-comment)"},children:"# Shows: below_horizon"})]})]})})}),`
`,(0,s.jsxs)(r.p,{children:["上面的示例显示了两个实体的原始状态。但是，使用新的 ",(0,s.jsx)(r.code,{children:"state_translated"})," 方法，您可以获得人类可读形式的状态："]}),`
`,(0,s.jsx)(s.Fragment,{children:(0,s.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,s.jsxs)(r.code,{children:[(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-comment)"},children:"# Translated"})}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"{{ "}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:'state_translated("binary_sensor.movement_backyard")'}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:" }}  "}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-comment)"},children:"# Shows: Detected"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"{{ "}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:'state_translated("sun.sun")'}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:" }}  "}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-comment)"},children:"# Shows: Below horizon"})]})]})})}),`
`,(0,s.jsx)(r.p,{children:"更棒的是，它使用您的 Home Assistant 实例的默认语言。因此，如果您以其他语言使用 Home Assistant，翻译后的状态将以该语言显示。"}),`
`,(0,s.jsxs)(r.h2,{id:"home-assistant-启动速度提升一倍",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-启动速度提升一倍",children:"#"}),"Home Assistant 启动速度提升一倍"]}),`
`,(0,s.jsxs)(r.p,{children:["如果您还不知道的话，每个版本中 ",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," 都会改进 Home Assistant 某些方面的性能。他长期以来一直致力于此，并不断推动改进。"]}),`
`,(0,s.jsxs)(r.p,{children:["事实上，这已经变得如此常态化，以至于我们并不总是在发布说明中强调他为这一目标付出的巨大努力。",(0,s.jsx)(r.em,{children:"抱歉！🙏"})]}),`
`,(0,s.jsxs)(r.p,{children:["然而，在这个版本中，他的努力如此显著，以至于我们想要特别指出：",(0,s.jsx)(r.strong,{children:"Home Assistant 现在的平均启动速度提升了一倍！"}),"🚀"]}),`
`,(0,s.jsxs)(r.p,{children:["这是一个巨大的改进，",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"}),"！！感谢您为让 Home Assistant 越来越快而持续努力！❤️"]}),`
`,(0,s.jsxs)(r.h2,{id:"其他值得关注的变更",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他值得关注的变更",children:"#"}),"其他值得关注的变更"]}),`
`,(0,s.jsx)(r.p,{children:"此版本还有更多改进；以下是此版本中其他一些值得关注的变更："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["[气候实体]现在有一个切换服务(",(0,s.jsx)(r.code,{children:"climate.toggle"}),`)。
感谢 `,(0,s.jsx)(r.a,{href:"https://github.com/arturpragacz",rel:"noopener noreferrer",target:"_blank",children:"@arturpragacz"}),"！"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/matter",children:"Matter"})," 灯光现在支持过渡效果，太棒了！感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/marcelveldt",rel:"noopener noreferrer",target:"_blank",children:"@marcelveldt"}),"！"]}),`
`,(0,s.jsxs)(r.li,{children:["我们听说您喜欢下载 CSV！所以，我们现在也添加了将能源仪表盘数据下载为 CSV 文件的功能！感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/karwosts",rel:"noopener noreferrer",target:"_blank",children:"@karwosts"}),"！"]}),`
`,(0,s.jsxs)(r.li,{children:["在收到关于上一版本中引入的 Zigbee 设备固件自动更新的反馈和报告后，此版本为 ",(0,s.jsx)(r.a,{href:"/integrations/zha",children:"ZHA"})," 带来了更严格、更稳健的更新系统。感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/dmulcahey",rel:"noopener noreferrer",target:"_blank",children:"@dmulcahey"})," 和 ",(0,s.jsx)(r.a,{href:"https:///github.com/puddly",rel:"noopener noreferrer",target:"_blank",children:"@puddly"}),"！"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/tessie",children:"Tessie"}),` 集成现在提供充电和续航传感器。
感谢 `,(0,s.jsx)(r.a,{href:"https://github.com/Bre77",rel:"noopener noreferrer",target:"_blank",children:"@Bre77"}),"！"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/myuplink",children:"myUplink"}),` 设备现在可以直接从 Home Assistant 更新。
太棒了，`,(0,s.jsx)(r.a,{href:"https://github.com/astrandb",rel:"noopener noreferrer",target:"_blank",children:"@astrandb"}),"！"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/dunehd",children:"DuneHD"}),` 媒体播放器现在支持浏览媒体文件并播放它们。
感谢 `,(0,s.jsx)(r.a,{href:"https://github.com/iliessens",rel:"noopener noreferrer",target:"_blank",children:"@iliessens"}),"！"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/bring",children:"Bring!"}),' 现在带来了一个新的"最近"列表。不错，',(0,s.jsx)(r.a,{href:"https://github.com/miaucl",rel:"noopener noreferrer",target:"_blank",children:"@miaucl"}),"！"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://github.com/lellky",rel:"noopener noreferrer",target:"_blank",children:"@lellky"})," 为 ",(0,s.jsx)(r.a,{href:"/integrations/flexit_bacnet",children:"Flexit Nordic (BACnet)"})," 集成添加了风扇的设定点数字实体，谢谢！"]}),`
`,(0,s.jsxs)(r.li,{children:[`调整长期统计数据的对话框现在具有自动离群值检测功能！
这是一个非常智能且有用的补充。感谢 `,(0,s.jsx)(r.a,{href:"https://github.com/karwosts",rel:"noopener noreferrer",target:"_blank",children:"@karwosts"}),"！"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"新集成",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#新集成",children:"#"}),"新集成"]}),`
`,(0,s.jsx)(r.p,{children:"我们欢迎此版本中的以下新集成："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/aprilaire",children:"Aprilaire"})}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/chamberlain2007",rel:"noopener noreferrer",target:"_blank",children:"@chamberlain2007"})," 添加",(0,s.jsx)(r.br,{}),`
监控和控制您的 Aprilaire 恒温器。`]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/husqvarna_automower",children:"Husqvarna Automower"})}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/Thomas55555",rel:"noopener noreferrer",target:"_blank",children:"@Thomas55555"})," 添加",(0,s.jsx)(r.br,{}),`
Husqvarna Automower 集成允许您直接从 Home Assistant 集成和控制您的割草机。`]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/microbees",children:"microBees"})}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/marcolettieri",rel:"noopener noreferrer",target:"_blank",children:"@marcolettieri"})," 添加",(0,s.jsx)(r.br,{}),`
控制您的 microBees 设备，例如插座和墙壁开关。`]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/weatherflow_cloud",children:"WeatherFlow Cloud"})}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/jeeftor",rel:"noopener noreferrer",target:"_blank",children:"@jeeftor"})," 添加",(0,s.jsx)(r.br,{}),`
WeatherFlow Cloud 是现有[本地 WeatherFlow]集成的替代方案，可从您的 Tempest 气象站获取数据。`]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/webmin",children:"Webmin"})}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/autinerd",rel:"noopener noreferrer",target:"_blank",children:"@autinerd"})," 添加",(0,s.jsx)(r.br,{}),`
监控您的 Webmin 管理的服务器的 CPU 和内存使用情况。`]}),`
`]}),`
`,(0,s.jsx)(r.p,{children:"此版本还包含新的虚拟集成。虚拟集成是由其他（现有）集成处理的存根，用于帮助提高可发现性。以下虚拟集成已被添加："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/acomax",children:"Acomax"})}),"，由 ",(0,s.jsx)(r.a,{href:"/integrations/motion_blinds",children:"Motionblinds"})," 提供"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/duquesne_light",children:"Duquesne Light"})}),"，由 ",(0,s.jsx)(r.a,{href:"/integrations/opower",children:"Opower"})," 提供"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/krispol",children:"Krispol"})}),"，由 ",(0,s.jsx)(r.a,{href:"/integrations/motion_blinds",children:"Motionblinds"})," 提供"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/madeco",children:"Madeco"})}),"，由 ",(0,s.jsx)(r.a,{href:"/integrations/motion_blinds",children:"Motionblinds"})," 提供"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/samsam",children:"SamSam"})}),"，由 ",(0,s.jsx)(r.a,{href:"/integrations/energyzero",children:"EnergyZero"})," 提供"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/zondergas",children:"ZonderGas"})}),"，由 ",(0,s.jsx)(r.a,{href:"/integrations/energyzero",children:"EnergyZero"})," 提供"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"现在可以通过用户界面设置的集成",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#现在可以通过用户界面设置的集成",children:"#"}),"现在可以通过用户界面设置的集成"]}),`
`,(0,s.jsx)(r.p,{children:"以下集成现可通过 Home Assistant 界面使用："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/velux",children:"Velux"})}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/DeerMaximum",rel:"noopener noreferrer",target:"_blank",children:"@DeerMaximum"})," 完成"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"release-202431---3月14日",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#release-202431---3月14日",children:"#"}),"Release 2024.3.1 - 3月14日"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["修复可选的 Jellyfin RunTimeTicks（",(0,s.jsx)(r.a,{href:"https://github.com/j-stienstra",rel:"noopener noreferrer",target:"_blank",children:"@j-stienstra"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/108254",rel:"noopener noreferrer",target:"_blank",children:"#108254"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["添加自动风扇模式图标（",(0,s.jsx)(r.a,{href:"https://github.com/mattmccormack",rel:"noopener noreferrer",target:"_blank",children:"@mattmccormack"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/110185",rel:"noopener noreferrer",target:"_blank",children:"#110185"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["忽略不支持用量信息的 AussieBroadband 服务（",(0,s.jsx)(r.a,{href:"https://github.com/FieldofClay",rel:"noopener noreferrer",target:"_blank",children:"@FieldofClay"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/110253",rel:"noopener noreferrer",target:"_blank",children:"#110253"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["为摄像头媒体源使用友好名称（",(0,s.jsx)(r.a,{href:"https://github.com/OnFreund",rel:"noopener noreferrer",target:"_blank",children:"@OnFreund"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/110882",rel:"noopener noreferrer",target:"_blank",children:"#110882"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["通过始终使用 SSDP 发现来获取唯一设备名称，改进 upnp/igd 设备的发现（",(0,s.jsx)(r.a,{href:"https://github.com/StevenLooman",rel:"noopener noreferrer",target:"_blank",children:"@StevenLooman"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/111487",rel:"noopener noreferrer",target:"_blank",children:"#111487"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 numato 集成的 numato-gpio 依赖更新至 v0.12.0（",(0,s.jsx)(r.a,{href:"https://github.com/clssn",rel:"noopener noreferrer",target:"_blank",children:"@clssn"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/112272",rel:"noopener noreferrer",target:"_blank",children:"#112272"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["禁止从发现信息中更新 ZHA 协调器路径（",(0,s.jsx)(r.a,{href:"https:///github.com/puddly",rel:"noopener noreferrer",target:"_blank",children:"@puddly"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/112415",rel:"noopener noreferrer",target:"_blank",children:"#112415"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 intents 升级至 2024.3.6（",(0,s.jsx)(r.a,{href:"https://github.com/synesthesiam",rel:"noopener noreferrer",target:"_blank",children:"@synesthesiam"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/112515",rel:"noopener noreferrer",target:"_blank",children:"#112515"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["Weatherflow_cloud 后端库升级（",(0,s.jsx)(r.a,{href:"https://github.com/jeeftor",rel:"noopener noreferrer",target:"_blank",children:"@jeeftor"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/112262",rel:"noopener noreferrer",target:"_blank",children:"#112262"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 weatherflow4py 升级至 0.1.14（",(0,s.jsx)(r.a,{href:"https://github.com/jeeftor",rel:"noopener noreferrer",target:"_blank",children:"@jeeftor"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/112554",rel:"noopener noreferrer",target:"_blank",children:"#112554"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["恢复 juicenet 集成（",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/112578",rel:"noopener noreferrer",target:"_blank",children:"#112578"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 bring-api 中不支持区域设置的错误过滤（",(0,s.jsx)(r.a,{href:"https://github.com/tr4nt0r",rel:"noopener noreferrer",target:"_blank",children:"@tr4nt0r"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/112589",rel:"noopener noreferrer",target:"_blank",children:"#112589"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["在 tedee 集成中包含 pytedee_async 日志记录器（",(0,s.jsx)(r.a,{href:"https://github.com/zweckj",rel:"noopener noreferrer",target:"_blank",children:"@zweckj"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/112590",rel:"noopener noreferrer",target:"_blank",children:"#112590"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["当 modbus 配置为空时发出警告（",(0,s.jsx)(r.a,{href:"https://github.com/janiversen",rel:"noopener noreferrer",target:"_blank",children:"@janiversen"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/112618",rel:"noopener noreferrer",target:"_blank",children:"#112618"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["modbus scan_interval: 0 是正确的配置（",(0,s.jsx)(r.a,{href:"https://github.com/janiversen",rel:"noopener noreferrer",target:"_blank",children:"@janiversen"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/112619",rel:"noopener noreferrer",target:"_blank",children:"#112619"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将前端更新至 20240307.0（",(0,s.jsx)(r.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"@bramkragten"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/112620",rel:"noopener noreferrer",target:"_blank",children:"#112620"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 hass-nabucasa 设为核心依赖（",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/112623",rel:"noopener noreferrer",target:"_blank",children:"#112623"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 aioautomower 升级至 2024.3.0（",(0,s.jsx)(r.a,{href:"https://github.com/Thomas55555",rel:"noopener noreferrer",target:"_blank",children:"@Thomas55555"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/112627",rel:"noopener noreferrer",target:"_blank",children:"#112627"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 pymodbus 升级至 v3.6.5（",(0,s.jsx)(r.a,{href:"https://github.com/janiversen",rel:"noopener noreferrer",target:"_blank",children:"@janiversen"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/112629",rel:"noopener noreferrer",target:"_blank",children:"#112629"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 axis 升级至 v52（",(0,s.jsx)(r.a,{href:"https://github.com/Kane610",rel:"noopener noreferrer",target:"_blank",children:"@Kane610"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/112632",rel:"noopener noreferrer",target:"_blank",children:"#112632"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["更新 Loqed 辅助元素以提供更多日志（",(0,s.jsx)(r.a,{href:"https://github.com/mikewoudenberg",rel:"noopener noreferrer",target:"_blank",children:"@mikewoudenberg"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/112646",rel:"noopener noreferrer",target:"_blank",children:"#112646"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 weatherflow4py 升级至 0.1.17（",(0,s.jsx)(r.a,{href:"https://github.com/jeeftor",rel:"noopener noreferrer",target:"_blank",children:"@jeeftor"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/112661",rel:"noopener noreferrer",target:"_blank",children:"#112661"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 ",(0,s.jsx)(r.code,{children:"aionotion"})," 升级至 2024.03.0（",(0,s.jsx)(r.a,{href:"https://github.com/bachya",rel:"noopener noreferrer",target:"_blank",children:"@bachya"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/112675",rel:"noopener noreferrer",target:"_blank",children:"#112675"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["确保 Notion 在启动时保存新的刷新令牌（",(0,s.jsx)(r.a,{href:"https://github.com/bachya",rel:"noopener noreferrer",target:"_blank",children:"@bachya"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/112676",rel:"noopener noreferrer",target:"_blank",children:"#112676"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 tado 空调服务（",(0,s.jsx)(r.a,{href:"https://github.com/alinbalutoiu",rel:"noopener noreferrer",target:"_blank",children:"@alinbalutoiu"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/112686",rel:"noopener noreferrer",target:"_blank",children:"#112686"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 ",(0,s.jsx)(r.code,{children:"pysnmp-lextudio"})," 降级至版本 ",(0,s.jsx)(r.code,{children:"5.0.34"}),"（",(0,s.jsx)(r.a,{href:"https://github.com/bieniu",rel:"noopener noreferrer",target:"_blank",children:"@bieniu"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/112696",rel:"noopener noreferrer",target:"_blank",children:"#112696"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["允许不同 modbus 实体使用重复名称（",(0,s.jsx)(r.a,{href:"https://github.com/janiversen",rel:"noopener noreferrer",target:"_blank",children:"@janiversen"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/112701",rel:"noopener noreferrer",target:"_blank",children:"#112701"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["防止重命名实体时数据库损坏（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/112718",rel:"noopener noreferrer",target:"_blank",children:"#112718"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复本地日历对空重复事件 ID 的处理（",(0,s.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/112745",rel:"noopener noreferrer",target:"_blank",children:"#112745"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 pyenphase 升级至 1.19.2（",(0,s.jsx)(r.a,{href:"https://github.com/catsmanac",rel:"noopener noreferrer",target:"_blank",children:"@catsmanac"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/112747",rel:"noopener noreferrer",target:"_blank",children:"#112747"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 bthome-ble 升级至 3.7.0（",(0,s.jsx)(r.a,{href:"https://github.com/thecode",rel:"noopener noreferrer",target:"_blank",children:"@thecode"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/112783",rel:"noopener noreferrer",target:"_blank",children:"#112783"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 ",(0,s.jsx)(r.code,{children:"pysnmp-lextudio"})," 升级至版本 ",(0,s.jsx)(r.code,{children:"6.0.9"}),"（",(0,s.jsx)(r.a,{href:"https://github.com/lextm",rel:"noopener noreferrer",target:"_blank",children:"@lextm"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/112795",rel:"noopener noreferrer",target:"_blank",children:"#112795"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 openwrt-luci-rpc 版本升级至 1.1.17（",(0,s.jsx)(r.a,{href:"https://github.com/mrchi",rel:"noopener noreferrer",target:"_blank",children:"@mrchi"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/112796",rel:"noopener noreferrer",target:"_blank",children:"#112796"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 google_asssistant 传感器状态报告（",(0,s.jsx)(r.a,{href:"https://github.com/jbouwh",rel:"noopener noreferrer",target:"_blank",children:"@jbouwh"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/112838",rel:"noopener noreferrer",target:"_blank",children:"#112838"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复使用基本认证时静态图像 URL 缺失情况下的 MJPEG 回退（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/112861",rel:"noopener noreferrer",target:"_blank",children:"#112861"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 boschshcpy 升级至 0.2.82（",(0,s.jsx)(r.a,{href:"https://github.com/FlyingFeng2021",rel:"noopener noreferrer",target:"_blank",children:"@FlyingFeng2021"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/112890",rel:"noopener noreferrer",target:"_blank",children:"#112890"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["在 Hydrawise 中添加缺失的翻译占位符（",(0,s.jsx)(r.a,{href:"https://github.com/dknowles2",rel:"noopener noreferrer",target:"_blank",children:"@dknowles2"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113007",rel:"noopener noreferrer",target:"_blank",children:"#113007"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 bthome-ble 升级至 3.8.0（",(0,s.jsx)(r.a,{href:"https://github.com/Ernst79",rel:"noopener noreferrer",target:"_blank",children:"@Ernst79"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113008",rel:"noopener noreferrer",target:"_blank",children:"#113008"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 axis 升级至 v53（",(0,s.jsx)(r.a,{href:"https://github.com/Kane610",rel:"noopener noreferrer",target:"_blank",children:"@Kane610"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113019",rel:"noopener noreferrer",target:"_blank",children:"#113019"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 GIOS 指数传感器的可用性（",(0,s.jsx)(r.a,{href:"https://github.com/bieniu",rel:"noopener noreferrer",target:"_blank",children:"@bieniu"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113021",rel:"noopener noreferrer",target:"_blank",children:"#113021"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 ical 升级至 7.0.1，并且本地待办事项的 dtstart 始终使用 Home Assistant 时区（",(0,s.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113034",rel:"noopener noreferrer",target:"_blank",children:"#113034"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 rainforest_raven 中的一些句柄泄漏（",(0,s.jsx)(r.a,{href:"https://github.com/cottsay",rel:"noopener noreferrer",target:"_blank",children:"@cottsay"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113035",rel:"noopener noreferrer",target:"_blank",children:"#113035"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复具有 heatingCooling 模式的 viessmann 设备的 hvac_mode（",(0,s.jsx)(r.a,{href:"https://github.com/folke",rel:"noopener noreferrer",target:"_blank",children:"@folke"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113054",rel:"noopener noreferrer",target:"_blank",children:"#113054"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["components/gardena_bluetooth：提高可用性可靠性（",(0,s.jsx)(r.a,{href:"https://github.com/alistair23",rel:"noopener noreferrer",target:"_blank",children:"@alistair23"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113056",rel:"noopener noreferrer",target:"_blank",children:"#113056"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复控制 Hue 开关实体的问题（",(0,s.jsx)(r.a,{href:"https://github.com/marcelveldt",rel:"noopener noreferrer",target:"_blank",children:"@marcelveldt"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113064",rel:"noopener noreferrer",target:"_blank",children:"#113064"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 rova 升级至 0.4.1（",(0,s.jsx)(r.a,{href:"https://github.com/LukasdeBoer",rel:"noopener noreferrer",target:"_blank",children:"@LukasdeBoer"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113066",rel:"noopener noreferrer",target:"_blank",children:"#113066"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 Hue 灯组上的 colormode 属性（",(0,s.jsx)(r.a,{href:"https://github.com/marcelveldt",rel:"noopener noreferrer",target:"_blank",children:"@marcelveldt"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113071",rel:"noopener noreferrer",target:"_blank",children:"#113071"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 axis 升级至 v54（",(0,s.jsx)(r.a,{href:"https://github.com/Kane610",rel:"noopener noreferrer",target:"_blank",children:"@Kane610"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113091",rel:"noopener noreferrer",target:"_blank",children:"#113091"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 aiodhcpwatcher 升级至 0.8.1（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113096",rel:"noopener noreferrer",target:"_blank",children:"#113096"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 pytedee_async 升级至 0.2.16（",(0,s.jsx)(r.a,{href:"https://github.com/zweckj",rel:"noopener noreferrer",target:"_blank",children:"@zweckj"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113135",rel:"noopener noreferrer",target:"_blank",children:"#113135"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 Bad Request 错误的消息添加到 HassioAPIError（",(0,s.jsx)(r.a,{href:"https://github.com/agners",rel:"noopener noreferrer",target:"_blank",children:"@agners"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113144",rel:"noopener noreferrer",target:"_blank",children:"#113144"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 intents 升级至 2023.3.12（",(0,s.jsx)(r.a,{href:"https://github.com/synesthesiam",rel:"noopener noreferrer",target:"_blank",children:"@synesthesiam"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113160",rel:"noopener noreferrer",target:"_blank",children:"#113160"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 airthings_ble 升级至 0.7.1（",(0,s.jsx)(r.a,{href:"https://github.com/LaStrada",rel:"noopener noreferrer",target:"_blank",children:"@LaStrada"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113172",rel:"noopener noreferrer",target:"_blank",children:"#113172"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 rokuecp 升级至 0.19.2（",(0,s.jsx)(r.a,{href:"https://github.com/ctalkington",rel:"noopener noreferrer",target:"_blank",children:"@ctalkington"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113198",rel:"noopener noreferrer",target:"_blank",children:"#113198"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 ",(0,s.jsx)(r.code,{children:"brother"})," 库升级至版本 ",(0,s.jsx)(r.code,{children:"4.0.2"}),"（",(0,s.jsx)(r.a,{href:"https://github.com/bieniu",rel:"noopener noreferrer",target:"_blank",children:"@bieniu"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113235",rel:"noopener noreferrer",target:"_blank",children:"#113235"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["为 2024.3.1 补丁版本修复 ZHA 中的导入错误（",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113250",rel:"noopener noreferrer",target:"_blank",children:"#113250"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 Twitch 认证令牌刷新（",(0,s.jsx)(r.a,{href:"https://github.com/jonnybergdahl",rel:"noopener noreferrer",target:"_blank",children:"@jonnybergdahl"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/112833",rel:"noopener noreferrer",target:"_blank",children:"#112833"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复失败的 google 诊断测试（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113095",rel:"noopener noreferrer",target:"_blank",children:"#113095"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["为 IPP 添加诊断功能（",(0,s.jsx)(r.a,{href:"https://github.com/ctalkington",rel:"noopener noreferrer",target:"_blank",children:"@ctalkington"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113205",rel:"noopener noreferrer",target:"_blank",children:"#113205"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["应用建议失败时使 Supervisor 修复失败（",(0,s.jsx)(r.a,{href:"https://github.com/mdegat01",rel:"noopener noreferrer",target:"_blank",children:"@mdegat01"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113372",rel:"noopener noreferrer",target:"_blank",children:"#113372"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["Supervisor 在失败时对问题进行更新重试（",(0,s.jsx)(r.a,{href:"https://github.com/mdegat01",rel:"noopener noreferrer",target:"_blank",children:"@mdegat01"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113373",rel:"noopener noreferrer",target:"_blank",children:"#113373"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["为 Husqvarna Automower 添加日志记录器（",(0,s.jsx)(r.a,{href:"https://github.com/Thomas55555",rel:"noopener noreferrer",target:"_blank",children:"@Thomas55555"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113381",rel:"noopener noreferrer",target:"_blank",children:"#113381"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 pyipp 升级至 0.15.0（",(0,s.jsx)(r.a,{href:"https://github.com/ctalkington",rel:"noopener noreferrer",target:"_blank",children:"@ctalkington"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113204",rel:"noopener noreferrer",target:"_blank",children:"#113204"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"202432-发布---3-月-22-日",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#202432-发布---3-月-22-日",children:"#"}),"2024.3.2 发布 - 3 月 22 日"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["精简 Notion 配置条目更新（刷新令牌和用户 ID）（",(0,s.jsx)(r.a,{href:"https://github.com/bachya",rel:"noopener noreferrer",target:"_blank",children:"@bachya"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/112832",rel:"noopener noreferrer",target:"_blank",children:"#112832"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 aioautomower 升级至 2024.3.2（",(0,s.jsx)(r.a,{href:"https://github.com/Thomas55555",rel:"noopener noreferrer",target:"_blank",children:"@Thomas55555"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113162",rel:"noopener noreferrer",target:"_blank",children:"#113162"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 aioautomower 升级至 2024.3.3（",(0,s.jsx)(r.a,{href:"https://github.com/Thomas55555",rel:"noopener noreferrer",target:"_blank",children:"@Thomas55555"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113430",rel:"noopener noreferrer",target:"_blank",children:"#113430"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["为 UniFi Protect 检查 EA 发布通道（",(0,s.jsx)(r.a,{href:"https://github.com/AngellusMortis",rel:"noopener noreferrer",target:"_blank",children:"@AngellusMortis"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113432",rel:"noopener noreferrer",target:"_blank",children:"#113432"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 ",(0,s.jsx)(r.code,{children:"pysnmp-lextudio"})," 升级至版本 ",(0,s.jsx)(r.code,{children:"6.0.11"}),"（",(0,s.jsx)(r.a,{href:"https://github.com/lextm",rel:"noopener noreferrer",target:"_blank",children:"@lextm"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113463",rel:"noopener noreferrer",target:"_blank",children:"#113463"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["Tado 修复热水器（",(0,s.jsx)(r.a,{href:"https://github.com/erwindouna",rel:"noopener noreferrer",target:"_blank",children:"@erwindouna"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113464",rel:"noopener noreferrer",target:"_blank",children:"#113464"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 aiodhcpwatcher 升级至 0.8.2（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113466",rel:"noopener noreferrer",target:"_blank",children:"#113466"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 axis 升级至 v55（",(0,s.jsx)(r.a,{href:"https://github.com/Kane610",rel:"noopener noreferrer",target:"_blank",children:"@Kane610"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113479",rel:"noopener noreferrer",target:"_blank",children:"#113479"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 croniter 升级至 2.0.2（",(0,s.jsx)(r.a,{href:"https://github.com/dgomes",rel:"noopener noreferrer",target:"_blank",children:"@dgomes"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113494",rel:"noopener noreferrer",target:"_blank",children:"#113494"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["还原在 Risco 初始化中设置通信延迟的操作（",(0,s.jsx)(r.a,{href:"https://github.com/OnFreund",rel:"noopener noreferrer",target:"_blank",children:"@OnFreund"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113497",rel:"noopener noreferrer",target:"_blank",children:"#113497"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 pyrisco 升级至 0.5.10（",(0,s.jsx)(r.a,{href:"https://github.com/OnFreund",rel:"noopener noreferrer",target:"_blank",children:"@OnFreund"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113505",rel:"noopener noreferrer",target:"_blank",children:"#113505"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复从模板实体运行脚本时缺失上下文的问题（",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113523",rel:"noopener noreferrer",target:"_blank",children:"#113523"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 ical 升级至 7.0.3，以修复本地待办事项持久化无效 DTSTART 值的问题（",(0,s.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113526",rel:"noopener noreferrer",target:"_blank",children:"#113526"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 Airthings BLE 照度传感器名称（",(0,s.jsx)(r.a,{href:"https://github.com/joostlek",rel:"noopener noreferrer",target:"_blank",children:"@joostlek"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113560",rel:"noopener noreferrer",target:"_blank",children:"#113560"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["忽略 cfgChanged 为 None 的 Shelly block 更新（",(0,s.jsx)(r.a,{href:"https://github.com/thecode",rel:"noopener noreferrer",target:"_blank",children:"@thecode"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113587",rel:"noopener noreferrer",target:"_blank",children:"#113587"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["在 ",(0,s.jsx)(r.code,{children:"Brother"})," 配置流程中捕获 ",(0,s.jsx)(r.code,{children:"TimeoutError"}),"（",(0,s.jsx)(r.a,{href:"https://github.com/bieniu",rel:"noopener noreferrer",target:"_blank",children:"@bieniu"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113593",rel:"noopener noreferrer",target:"_blank",children:"#113593"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 axis 升级至 v56（",(0,s.jsx)(r.a,{href:"https://github.com/Kane610",rel:"noopener noreferrer",target:"_blank",children:"@Kane610"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113608",rel:"noopener noreferrer",target:"_blank",children:"#113608"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 pyunifiprotect 升级至 5.0.1（",(0,s.jsx)(r.a,{href:"https://github.com/AngellusMortis",rel:"noopener noreferrer",target:"_blank",children:"@AngellusMortis"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113630",rel:"noopener noreferrer",target:"_blank",children:"#113630"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 pyunifiprotect 升级至 5.0.2（",(0,s.jsx)(r.a,{href:"https://github.com/AngellusMortis",rel:"noopener noreferrer",target:"_blank",children:"@AngellusMortis"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113651",rel:"noopener noreferrer",target:"_blank",children:"#113651"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["为 Shelly 电池传感器添加移除条件（",(0,s.jsx)(r.a,{href:"https://github.com/bieniu",rel:"noopener noreferrer",target:"_blank",children:"@bieniu"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113703",rel:"noopener noreferrer",target:"_blank",children:"#113703"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 aioraven 升级至 0.5.2（",(0,s.jsx)(r.a,{href:"https://github.com/cottsay",rel:"noopener noreferrer",target:"_blank",children:"@cottsay"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113714",rel:"noopener noreferrer",target:"_blank",children:"#113714"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 onewire 中的未知值（",(0,s.jsx)(r.a,{href:"https://github.com/epenet",rel:"noopener noreferrer",target:"_blank",children:"@epenet"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113731",rel:"noopener noreferrer",target:"_blank",children:"#113731"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 pymodbus 升级至 v3.6.6（",(0,s.jsx)(r.a,{href:"https://github.com/janiversen",rel:"noopener noreferrer",target:"_blank",children:"@janiversen"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113796",rel:"noopener noreferrer",target:"_blank",children:"#113796"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["在 cast 媒体播放器服务处理程序中捕获 API 错误（",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113839",rel:"noopener noreferrer",target:"_blank",children:"#113839"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 pychromecast 升级至 14.0.1（",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113841",rel:"noopener noreferrer",target:"_blank",children:"#113841"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 cast 中的启动竞态问题（",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113843",rel:"noopener noreferrer",target:"_blank",children:"#113843"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["对 traccar 服务器地理围栏的区域进行脱敏处理（",(0,s.jsx)(r.a,{href:"https://github.com/ludeeus",rel:"noopener noreferrer",target:"_blank",children:"@ludeeus"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113861",rel:"noopener noreferrer",target:"_blank",children:"#113861"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 pytedee_async 升级至 0.2.17（",(0,s.jsx)(r.a,{href:"https://github.com/zweckj",rel:"noopener noreferrer",target:"_blank",children:"@zweckj"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113933",rel:"noopener noreferrer",target:"_blank",children:"#113933"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 axis 升级至 v57（",(0,s.jsx)(r.a,{href:"https://github.com/Kane610",rel:"noopener noreferrer",target:"_blank",children:"@Kane610"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113952",rel:"noopener noreferrer",target:"_blank",children:"#113952"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"202433-发布---3-月-22-日",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#202433-发布---3-月-22-日",children:"#"}),"2024.3.3 发布 - 3 月 22 日"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["将 cosign 更新至 2.2.3（",(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/113996",rel:"noopener noreferrer",target:"_blank",children:"#113996"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 axis 升级至 v58（",(0,s.jsx)(r.a,{href:"https://github.com/Kane610",rel:"noopener noreferrer",target:"_blank",children:"@Kane610"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/114008",rel:"noopener noreferrer",target:"_blank",children:"#114008"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"需要帮助加入社区",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#需要帮助加入社区",children:"#"}),"需要帮助？加入社区！"]}),`
`,(0,s.jsx)(r.p,{children:"Home Assistant 拥有一个出色的用户社区，大家都非常乐于互相帮助。所以，加入我们吧！"}),`
`,(0,s.jsxs)(r.p,{children:["我们非常活跃的 ",(0,s.jsx)(r.a,{href:"https://www.home-assistant.io/join-chat",rel:"noopener noreferrer",target:"_blank",children:"Discord 聊天服务器"})," 是一个绝佳的去处，别忘了加入我们精彩的",(0,s.jsx)(r.a,{href:"https://community.home-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"论坛"}),"。"]}),`
`,(0,s.jsxs)(r.p,{children:["发现了错误或问题？请在我们的",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/issues",rel:"noopener noreferrer",target:"_blank",children:"问题跟踪器"}),"中报告，以便得到修复！或者，查看",(0,s.jsx)(r.a,{href:"/home-assistant/help.html",children:"我们的帮助页面"}),"，了解可以前往的更多地方。"]}),`
`,(0,s.jsxs)(r.p,{children:["你更喜欢电子邮件？",(0,s.jsx)(r.a,{href:"https://www.home-assistant.io/newsletter",rel:"noopener noreferrer",target:"_blank",children:"注册我们的 Building the Open Home Newsletter"}),"，将有关功能、社区动态以及构建开放家庭的其他新闻直接发送到你的收件箱。"]}),`
`,(0,s.jsxs)(r.h2,{id:"向后不兼容的变更",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#向后不兼容的变更",children:"#"}),"向后不兼容的变更"]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"AEMET"}),`
`,(0,s.jsxs)(r.p,{children:["当前日期的每日数据在中午之后不可用，现在可以了。依赖 ",(0,s.jsx)(r.code,{children:"day[0]"})," 检查次日预报的自动化和脚本将不得不调整为使用 ",(0,s.jsx)(r.code,{children:"day[1]"}),"。"]}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/Noltari",rel:"noopener noreferrer",target:"_blank",children:"@Noltari"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/107795",rel:"noopener noreferrer",target:"_blank",children:"#107795"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/aemet.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"JuiceNet"}),`
`,(0,s.jsx)(r.p,{children:"JuiceNet 集成已被移除。"}),`
`,(0,s.jsxs)(r.p,{children:["Enel X 已从 JuiceNet 迁移到 JuicePass，使 JuiceNet 集成失去了作用。有关 juicenet 集成的背景信息和替代方案，请参阅相关的",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/issues/86588",rel:"noopener noreferrer",target:"_blank",children:"问题"}),"。"]}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/111477",rel:"noopener noreferrer",target:"_blank",children:"#111477"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Met.no"}),`
`,(0,s.jsx)(r.p,{children:"met.no 集成之前为每个配置的位置创建两个实体：一个提供每日天气预报，另一个提供每小时天气预报。"}),`
`,(0,s.jsx)(r.p,{children:"met.no 集成现在只创建一个实体，同时提供每日和每小时天气预报。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/97023",rel:"noopener noreferrer",target:"_blank",children:"#97023"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/met.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"MQTT"}),`
`,(0,s.jsx)(r.p,{children:"辅助加热（Aux heat）在 Home Assistant Core 2023.9 中已被弃用，现已从 MQTT 空调中移除。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/jbouwh",rel:"noopener noreferrer",target:"_blank",children:"@jbouwh"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/109513",rel:"noopener noreferrer",target:"_blank",children:"#109513"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/mqtt.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Z-Wave"}),`
`,(0,s.jsxs)(r.p,{children:["对于 Z-Wave ",(0,s.jsx)(r.code,{children:"climate"})," 实体，",(0,s.jsx)(r.code,{children:"climate.turn_on"})," 服务的行为已发生变化。之前，该服务会根据相应条件是否满足，按以下顺序执行："]}),`
`,(0,s.jsxs)(r.ol,{children:[`
`,(0,s.jsxs)(r.li,{children:["如果实体支持 ",(0,s.jsx)(r.code,{children:"off"})," 模式且恰好还有一个额外模式，",(0,s.jsx)(r.code,{children:"climate.turn_on"})," 会将模式设置为该额外模式。"]}),`
`,(0,s.jsxs)(r.li,{children:["如果不满足条件 1，且以下至少一种模式可用，服务会将模式设置为按指定顺序找到的第一个模式：",(0,s.jsx)(r.code,{children:"heat_cool"}),"、",(0,s.jsx)(r.code,{children:"heat"}),"、",(0,s.jsx)(r.code,{children:"cool"}),"。"]}),`
`,(0,s.jsx)(r.li,{children:"如果条件 1 和 2 均不满足，服务将静默地不执行任何操作。"}),`
`]}),`
`,(0,s.jsx)(r.p,{children:"现在，该服务按以下顺序执行："}),`
`,(0,s.jsxs)(r.ol,{children:[`
`,(0,s.jsxs)(r.li,{children:["如果实体支持 ",(0,s.jsx)(r.code,{children:"resume"})," 恒温器模式，将使用它来恢复实体关闭之前你最后使用的模式。"]}),`
`,(0,s.jsxs)(r.li,{children:['如果不满足条件 1，且实体是在 Home Assistant 中被关闭的，并且 Home Assistant 没有重启，Home Assistant 会记住最后一个"开启"模式并将其设置为该模式。如果 Home Assistant 启动时实体已处于 ',(0,s.jsx)(r.code,{children:"off"})," 模式，Home Assistant 将无法把实体设置为之前的模式，因为集成不知道之前的模式是什么。"]}),`
`,(0,s.jsxs)(r.li,{children:["如果条件 1 和 2 均不满足，且以下至少一种模式可用，服务会将模式设置为按指定顺序找到的第一个模式：",(0,s.jsx)(r.code,{children:"heat_cool"}),"、",(0,s.jsx)(r.code,{children:"heat"}),"、",(0,s.jsx)(r.code,{children:"cool"}),"（与上面的条件 2 相比无变化）。"]}),`
`,(0,s.jsxs)(r.li,{children:["如果条件 1、2 和 3 均不满足，模式将被设置为找到的第一个受支持的模式（如 ",(0,s.jsx)(r.code,{children:"dry"})," 或 ",(0,s.jsx)(r.code,{children:"fan_only"}),"）。"]}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/raman325",rel:"noopener noreferrer",target:"_blank",children:"@raman325"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/109187",rel:"noopener noreferrer",target:"_blank",children:"#109187"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/zwave_js.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:["如果你是一名自定义集成开发者，想了解适用于你的集成的破坏性变更和新功能：请务必关注我们的",(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/",rel:"noopener noreferrer",target:"_blank",children:"开发者博客"}),"。以下是本次发布中最值得注意的内容："]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2024/02/12/async_update_entry/",rel:"noopener noreferrer",target:"_blank",children:"更改配置条目"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2024/02/27/deprecate-bind-hass-and-hass-components",rel:"noopener noreferrer",target:"_blank",children:"弃用 @bind_hass 和 hass.components 的使用"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2024/02/28/device-name-translations",rel:"noopener noreferrer",target:"_blank",children:"引入设备名称翻译"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2024/02/12/light-color-mode-mandatory/",rel:"noopener noreferrer",target:"_blank",children:"灯现在必须设置颜色模式"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2024/02/25/Climate-toggle-service",rel:"noopener noreferrer",target:"_blank",children:"新的 Climate 实体切换方法"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2024/02/26/single-instance-only-manifest-option",rel:"noopener noreferrer",target:"_blank",children:"新的单实例 manifest 选项"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2024/03/05/platform_entity_translations_deprecation",rel:"noopener noreferrer",target:"_blank",children:"对单独文件中平台翻译的支持将被移除"})}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"所有变更",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#所有变更",children:"#"}),"所有变更"]}),`
`,(0,s.jsxs)(r.p,{children:["当然，本次发布还有更多内容。你可以在这里找到所有更改的列表：",(0,s.jsx)(r.a,{href:"/home-assistant/changelogs/core-2024.3.html",children:"Home Assistant Core 2024.3 完整更新日志"})]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...t.R(),...e.components};return r?(0,s.jsx)(r,{...e,children:(0,s.jsx)(l,{...e})}):l(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2024-03-06-release-20243.md"]={toc:[{id:"全新的实验性区域视图",text:"全新的实验性区域视图",depth:2},{id:"卡片和区域的拖拽重排",text:"卡片和区域的拖拽重排！",depth:2},{id:"如何拖拽",text:"如何拖拽",depth:3},{id:"从仪表盘运行脚本并输入用户数据",text:"从仪表盘运行脚本并输入用户数据",depth:2},{id:"针对单个设备的新能源图表",text:"针对单个设备的新能源图表",depth:2},{id:"assist-的新语句",text:"Assist 的新语句",depth:2},{id:"禁用-home-assistant-远程界面的远程激活功能",text:"禁用 Home Assistant 远程界面的远程激活功能",depth:2},{id:"在模板中翻译状态",text:"在模板中翻译状态",depth:2},{id:"home-assistant-启动速度提升一倍",text:"Home Assistant 启动速度提升一倍",depth:2},{id:"其他值得关注的变更",text:"其他值得关注的变更",depth:2},{id:"新集成",text:"新集成",depth:2},{id:"现在可以通过用户界面设置的集成",text:"现在可以通过用户界面设置的集成",depth:2},{id:"release-202431---3月14日",text:"Release 2024.3.1 - 3月14日",depth:2},{id:"202432-发布---3-月-22-日",text:"2024.3.2 发布 - 3 月 22 日",depth:2},{id:"202433-发布---3-月-22-日",text:"2024.3.3 发布 - 3 月 22 日",depth:2},{id:"需要帮助加入社区",text:"需要帮助？加入社区！",depth:2},{id:"向后不兼容的变更",text:"向后不兼容的变更",depth:2},{id:"所有变更",text:"所有变更",depth:2}],title:"2024.3: Drag 'n Drop it like it's hot! 🎉",headingTitle:"",frontmatter:{title:"2024.3: Drag 'n Drop it like it's hot! 🎉",description:"使用全新的分区视图在仪表盘中拖放，启动速度提升一倍！从仪表盘运行支持用户输入的脚本、为单个设备提供全新的能源图表、Assist 新增语句、在模板中翻译状态，以及更多！ 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"使用全新的分区视图在仪表盘中拖放，启动速度提升一倍！从仪表盘运行支持用户输入的脚本、为单个设备提供全新的能源图表、Assist 新增语句、在模板中翻译状态，以及更多！ 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},n.d(r,{},{default:o})}}]);