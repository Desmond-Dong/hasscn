"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["of"],{fc(e,r,n){n.N(r);var t=n.r("X1"),s=n.r("l");function h(e){let r={a:"a",blockquote:"blockquote",br:"br",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li","lite-youtube":"lite-youtube",p:"p",strong:"strong",summary:"summary",ul:"ul",...s.R(),...e.components},n=r["lite-youtube"];return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(r.h1,{id:"20252-iterating-on-backups",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#20252-iterating-on-backups",children:"#"}),"2025.2: Iterating on backups"]}),`
`,(0,t.jsx)(r.p,{children:(0,t.jsx)(n,{videoid:"rflpsHsEE5s",videotitle:"Home Assistant 2025.2 Release Party"})}),`
`,(0,t.jsx)(r.p,{children:"Home Assistant 2025.2！❤️"}),`
`,(0,t.jsxs)(r.p,{children:["在上一个版本中，我们",(0,t.jsx)(r.a,{href:"/home-assistant/blog/2025-01-03-release-20251/index.html#overhaul-of-the-backup-system",children:"彻底重构了备份系统"}),`，
反响非常热烈！我们收到了大量的建议和功能请求，因此这个版本——再一次——聚焦于备份。根据社区的反馈，我们添加了大量改进，包括首批可以将备份存储到 `,(0,t.jsx)(r.strong,{children:"Google Drive"}),`
和 `,(0,t.jsx)(r.strong,{children:"Microsoft OneDrive"})," 的集成！"]}),`
`,(0,t.jsxs)(r.p,{children:["这个版本还为",(0,t.jsx)(r.strong,{children:"语音"}),"带来了激动人心的新功能！Home Assistant 现在可以拨打你的",(0,t.jsx)(r.strong,{children:"模拟电话"}),"，当晚餐准备好时，你可以将这条消息",(0,t.jsx)(r.strong,{children:"广播"}),"给家中的所有语音助手！等等……还有更多！"]}),`
`,(0,t.jsxs)(r.p,{children:["在 ",(0,t.jsx)(r.strong,{children:"2025 年 2 月 12 日"}),`，我们将在 YouTube 上进行一场关于语音的直播：
`,(0,t.jsx)(r.a,{href:"https://www.youtube.com/live/k6VvzDSI8RU",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(r.strong,{children:"Voice - Chapter 9"})}),`！🎙
记得订阅并点击铃铛，以免错过。🛎`]}),`
`,(0,t.jsxs)(r.p,{children:["在深入了解发布说明之前，我还想向我们的朋友 ",(0,t.jsx)(r.a,{href:"https://esphome.io/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(r.strong,{children:"ESPHome"})})," 致敬，它为 Home Assistant 生态系统（包括 Home Assistant Voice PE）的众多部分提供支持！在 ",(0,t.jsx)(r.strong,{children:"2 月 19 日"}),`，他们将举办
`,(0,t.jsx)(r.a,{href:"https://www.youtube.com/live/HtG3fjAO96c",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(r.strong,{children:"ESPHome 2025.2 线上发布派对"})}),"！🎉"]}),`
`,(0,t.jsx)(r.p,{children:"祝您使用愉快！"}),`
`,(0,t.jsx)(r.p,{children:"../Frenck"}),`
`,(0,t.jsx)(r.p,{children:(0,t.jsx)(r.em,{children:"附：情人节快到了，你设置好浪漫的场景了吗？🌹"})}),`
`,`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"#iterating-on-backups",children:"持续改进备份功能"}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"#unencrypted-backups",children:"未加密的备份"}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#ability-to-turn-off-encryption-for-specific-locations",children:"可以为特定位置关闭加密"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#downloading-backups-unencrypted",children:"下载未加密的备份"})}),`
`]}),`
`]}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#customize-the-time-of-your-backups",children:"自定义备份时间"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#taking-backups-on-an-advanced-schedule",children:"按高级计划进行备份"})}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"#re-introduction-of-the-backup-toggle-on-update",children:"重新引入更新时的备份开关"}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#backup-on-updating-home-assistant",children:"更新 Home Assistant 时进行备份"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#backup-on-updating-add-ons",children:"更新附加组件时进行备份"})}),`
`]}),`
`]}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#improved-filenames-for-backups",children:"改进的备份文件名"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#new-locations",children:"新位置"})}),`
`]}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"#voice",children:"语音"}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#home-assistant-will-be-able-to-call-your-analog-phone-to-tell-you-a-message",children:"Home Assistant 将能够拨打你的模拟电话来告知消息"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#new-broadcast-intent",children:"新的广播意图"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#setting-temperature-on-thermostat",children:"为恒温器设置温度"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#llms-meet-calendars",children:"LLM 与日历的结合"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#shared-history-between-the-default-conversation-agent-and-its-llm-based-fallback",children:"默认对话代理与其基于 LLM 的后备代理之间共享历史记录"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#model-context-protocol",children:"Model Context Protocol"})}),`
`]}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"#integrations",children:"集成"}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#new-integrations",children:"新集成"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#noteworthy-improvements-to-existing-integrations",children:"现有集成的显著改进"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#now-available-to-set-up-from-the-ui",children:"现在可以通过 UI 设置"})}),`
`]}),`
`]}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#other-noteworthy-changes",children:"其他显著变化"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#bluetooth-config-panel",children:"蓝牙配置面板"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#preparing-our-graphs-for-the-future",children:"为未来准备我们的图表"})}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"#patch-releases",children:"补丁版本"}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#202521---february-7",children:"2025.2.1 - 2 月 7 日"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#202522---february-10",children:"2025.2.2 - 2 月 10 日"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#202523---february-12",children:"2025.2.3 - 2 月 12 日"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#202524---february-14",children:"2025.2.4 - 2 月 14 日"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#202525---february-21",children:"2025.2.5 - 2 月 21 日"})}),`
`]}),`
`]}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#need-help-join-the-community",children:"需要帮助？加入社区！"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#backward-incompatible-changes",children:"不向后兼容的变更"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#all-changes",children:"所有变更"})}),`
`]}),`
`,(0,t.jsxs)(r.h2,{id:"持续改进备份功能",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#持续改进备份功能",children:"#"}),"持续改进备份功能"]}),`
`,(0,t.jsxs)(r.p,{children:["在上一个版本中，我们",(0,t.jsx)(r.a,{href:"/home-assistant/blog/2025-01-03-release-20251/index.html#overhaul-of-the-backup-system",children:"全面革新了整个备份体验"}),`
并添加了许多新功能，使其更易于使用。那个版本为后续的迭代奠定了基础，并开放了集成提供备份存储位置的能力。`]}),`
`,(0,t.jsxs)(r.p,{children:["我们收到了",(0,t.jsx)(r.strong,{children:"大量"}),`关于新备份系统的反馈，这太棒了！❤️
所有这些反馈帮助我们优先处理了最受请求的功能，以及对备份系统的其他改进。`]}),`
`,(0,t.jsx)(r.p,{children:"这个版本包含了许多最受请求的改进和能力。"}),`
`,(0,t.jsxs)(r.h3,{id:"未加密的备份",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#未加密的备份",children:"#"}),"未加密的备份"]}),`
`,(0,t.jsx)(r.p,{children:"新的备份系统带来了许多安全改进，包括备份加密。然而，事实证明，许多用户使用这些备份来提取和恢复单个文件或配置，在这种使用场景下，加密反而增加了难度。在这个版本中，我们对备份系统进行了两项更改来解决这个问题。"}),`
`,(0,t.jsxs)(r.h4,{id:"可以为特定位置关闭加密",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可以为特定位置关闭加密",children:"#"}),"可以为特定位置关闭加密"]}),`
`,(0,t.jsx)(r.p,{children:"虽然我们的默认建议仍然是加密备份，但从这个版本开始，你可以按位置关闭加密。这允许你以未加密的格式将备份存储在本地 NAS 上，例如。"}),`
`,(0,t.jsx)(r.img,{className:"no-shadow",alt:"Screenshot showing the option to turn off encryption for a specific backup location.",src:"/home-assistant/images/blog/2025-02/backups-turn-off-encryption.png"}),`
`,(0,t.jsx)(r.img,{className:"no-shadow",alt:"Screenshot showing the backup locations, one location indicates that encryption has been turned off.",src:"/home-assistant/images/blog/2025-02/backups-encryption-turned-off.png"}),`
`,(0,t.jsxs)(r.p,{children:["有一个例外，即 ",(0,t.jsx)(r.a,{href:"/home-assistant/cloud.html",children:"Home Assistant Link"}),"（前身为 Home Assistant Cloud）。存储在 Home Assistant Link 中的备份将始终加密，且无法关闭加密。在 Nabu Casa，我们非常重视您的隐私和安全，我们绝不希望能够访问您的数据。"]}),`
`,(0,t.jsxs)(r.h4,{id:"下载未加密的备份",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#下载未加密的备份",children:"#"}),"下载未加密的备份"]}),`
`,(0,t.jsx)(r.p,{children:"从 Home Assistant 界面下载备份时，你现在将始终以未加密的格式下载备份，可以使用你喜欢的归档工具进行提取。"}),`
`,(0,t.jsx)(r.p,{children:`这适用于所有备份，无论其存储位置的加密设置如何。例如，如果你通过 Home Assistant 界面从 Home Assistant Link 下载一个加密的备份，
它会在你下载时即时解密备份。`}),`
`,(0,t.jsxs)(r.h3,{id:"自定义备份时间",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自定义备份时间",children:"#"}),"自定义备份时间"]}),`
`,(0,t.jsx)(r.p,{children:"备份系统的初始版本将备份安排在凌晨 4:45 运行，但这个时间并不适合所有人。例如，有些人在夜间关闭网络存储，这意味着备份会失败。"}),`
`,(0,t.jsx)(r.p,{children:"在这个版本中，我们添加了根据你的喜好自定义备份时间的功能。此外，如果你选择进行每周备份，现在可以选择希望备份运行的星期几。"}),`
`,(0,t.jsx)(r.img,{className:"no-shadow",alt:"Screenshot showing the backup configuration options, you can now set your own time and select which days to backup.",src:"/home-assistant/images/blog/2025-02/backups-customize-backups-change.png"}),`
`,(0,t.jsxs)(r.h3,{id:"按高级计划进行备份",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按高级计划进行备份",children:"#"}),"按高级计划进行备份"]}),`
`,(0,t.jsxs)(r.p,{children:["觉得上面的备份时间更改不够灵活？那么你很幸运！在这个版本中，我们添加了一个动作(",(0,t.jsx)(r.code,{children:"backup.create_automatic"}),")，你可以在自动化中使用它，以你偏好的设置触发备份。"]}),`
`,(0,t.jsx)(r.img,{className:"no-shadow",alt:"Screenshot showing an automation in the automation editor that is using the new action to create an automated backup.",src:"/home-assistant/images/blog/2025-02/backups-action.png"}),`
`,(0,t.jsx)(r.p,{children:"这允许你按照任何你喜欢的计划创建自动备份，甚至可以在其周围添加条件和动作。例如，你可以创建一个由日历触发的自动化，唤醒你的网络存储，等待其上线，然后开始备份。"}),`
`,(0,t.jsxs)(r.h3,{id:"重新引入更新时的备份开关",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新引入更新时的备份开关",children:"#"}),"重新引入更新时的备份开关"]}),`
`,(0,t.jsx)(r.p,{children:"如果你运行 Home Assistant OS，你会收到 Home Assistant 以及所有附加组件的更新。更新对话框过去有一个在更新前创建备份的开关，但在上一个版本中被移除了。"}),`
`,(0,t.jsx)(r.p,{children:"做出这一更改是因为在运行定期自动备份时，此功能被认为是多余的。然而，我们收到了很多反馈，许多人依赖这些备份来确保拥有最新数据，例如，当他们需要回滚到附加组件的先前版本时。我们在本版本中重新引入了这个更新时备份开关，但以更智能的方式。🤓"}),`
`,(0,t.jsxs)(r.h4,{id:"更新-home-assistant-时进行备份",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新-home-assistant-时进行备份",children:"#"}),"更新 Home Assistant 时进行备份"]}),`
`,(0,t.jsx)(r.p,{children:"更新 Home Assistant 时，该开关现在默认关闭，并显示你上次进行备份的时间。这让你可以决定是否在更新前进行新的备份。"}),`
`,(0,t.jsx)(r.img,{className:"no-shadow",alt:"Screenshot showing an Home Assistant Core update dialog, giving the option to make a backup before update.",src:"/home-assistant/images/blog/2025-02/backups-before-update-core.png"}),`
`,(0,t.jsx)(r.p,{children:"如果你打开该开关，在更新开始之前，将创建一个完整的自动备份并同步到你配置的位置。"}),`
`,(0,t.jsx)(r.p,{children:"进行完整同步是为了确保在更新导致问题且你需要恢复系统时，你拥有最新的备份。在极少数情况下，如果 Home Assistant 更新严重失败且你无法访问备份页面，如果你配置了第二个备份位置，你将能够从那里下载备份。"}),`
`,(0,t.jsxs)(r.h4,{id:"更新附加组件时进行备份",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新附加组件时进行备份",children:"#"}),"更新附加组件时进行备份"]}),`
`,(0,t.jsx)(r.p,{children:"更新附加组件时情况略有不同。这里也有该开关，并且默认禁用。但是，当你启用它时，只会创建附加组件及其数据的备份。这样你可以保留附加组件的先前版本，以便在需要时随时回滚。"}),`
`,(0,t.jsx)(r.img,{className:"no-shadow",alt:"Screenshot showing an Home Assistant add-on update dialog, giving the option to make a backup before update.",src:"/home-assistant/images/blog/2025-02/backups-addons-before-update.png"}),`
`,(0,t.jsx)(r.p,{children:"为了防止你的系统被旧的附加组件备份填满，我们只为每个附加组件保留一个备份，每当创建新备份时，会自动删除之前的备份。当然，你手动创建的附加组件备份不会被改动，也不会被自动删除。"}),`
`,(0,t.jsxs)(r.h3,{id:"改进的备份文件名",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#改进的备份文件名",children:"#"}),"改进的备份文件名"]}),`
`,(0,t.jsx)(r.p,{children:"我们经常收到的一条反馈是，备份生成的文件名有些晦涩难懂，不便于人类理解。"}),`
`,(0,t.jsx)(r.p,{children:"这条反馈是合理的，因为文件名是一个哈希值，最初设计时并未考虑人类可读性。这种方法并非在上一个版本中才引入，但新的备份系统和位置使其更加明显。"}),`
`,(0,t.jsx)(r.p,{children:"因此，在这个版本中，我们改进了存储在备份位置上的备份文件名。文件名现在包含备份创建的日期和时间，使你更容易理解和识别你要找的备份，即使在 Home Assistant 之外也是如此。"}),`
`,(0,t.jsxs)(r.h3,{id:"新位置",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#新位置",children:"#"}),"新位置"]}),`
`,(0,t.jsxs)(r.p,{children:["这个版本还引入了新的备份存储位置。新增了 ",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/google_drive/index.html",children:"Google Drive"}),` 和
`,(0,t.jsx)(r.a,{href:"/home-assistant/integrations/onedrive/index.html",children:"Microsoft OneDrive"}),` 的集成，并为
`,(0,t.jsx)(r.a,{href:"/home-assistant/integrations/synology_dsm.html",children:"Synology DSM"})," 集成添加了备份支持。"]}),`
`,(0,t.jsx)(r.img,{className:"no-shadow",alt:"Screenshot showing the backup configuration panel, with all possible backup integrations set up!",src:"/home-assistant/images/blog/2025-02/backups-new-locations.png"}),`
`,(0,t.jsxs)(r.h2,{id:"语音",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#语音",children:"#"}),"语音"]}),`
`,(0,t.jsxs)(r.p,{children:["Assist，我们的",(0,t.jsx)(r.a,{href:"/home-assistant/voice_control/index.html",children:"私有语音助手"}),`，在这个版本中获得了一些新功能。如果你还没有设置 Assist，请查看我们的
`,(0,t.jsx)(r.a,{href:"https://www.home-assistant.io/voice-pe/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Voice: Preview Edition"})," 以开始使用。"]}),`
`,(0,t.jsxs)(r.h3,{id:"home-assistant-将能够拨打你的模拟电话来告知消息",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-将能够拨打你的模拟电话来告知消息",children:"#"}),"Home Assistant 将能够拨打你的模拟电话来告知消息"]}),`
`,(0,t.jsxs)(r.p,{children:[`还记得我们关于将模拟电话变成
`,(0,t.jsx)(r.a,{href:"/home-assistant/voice_control/worlds-most-private-voice-assistant/index.html",children:"世界上最私密的语音助手"}),`的教程吗？
多亏了 `,(0,t.jsx)(r.a,{href:"https://github.com/jaminh",rel:"noopener noreferrer",target:"_blank",children:"Jamin"}),"，我们现在可以从 Home Assistant 拨打你的模拟电话了！"]}),`
`,(0,t.jsxs)(r.p,{children:["你可以使用 ",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/assist_satellite.html#action-assist_satelliteannounce",children:(0,t.jsx)(r.code,{children:"assist_satellite.announce"})}),`
让 Home Assistant 拨打你的电话，并在有人接听时播放一条消息。`]}),`
`,(0,t.jsxs)(r.p,{children:["如果你使用 LLM 作为语音助手的大脑，你可以通过新的 ",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/assist_satellite.html#action-assist_satellitestart_conversation",children:(0,t.jsx)(r.code,{children:"assist_satellite.start_conversation"})}),`
动作更进一步。它不是播放通知，而是启动 Home Assistant 与用户之间的对话，由 Home Assistant 说出第一条消息。车库门开了 30 分钟没关？没问题，让 Home Assistant 打电话询问是否要关上它。`]}),`
`,(0,t.jsx)(r.p,{children:(0,t.jsx)(r.em,{children:"（与默认对话代理启动对话会稍微复杂一些，未能在本版本中实现。）"})}),`
`,(0,t.jsxs)(r.h3,{id:"新的广播意图",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#新的广播意图",children:"#"}),"新的广播意图"]}),`
`,(0,t.jsxs)(r.p,{children:["你现在可以向家中的所有其他语音助手广播消息。试着说 ",(0,t.jsx)(r.em,{children:'"广播：该吃晚饭了"'}),`。
与所有新意图一样，支持情况可能
`,(0,t.jsx)(r.a,{href:"https://ohf-voice.github.io/intents/",rel:"noopener noreferrer",target:"_blank",children:"因你的语言而异"}),`，
但我们的语言负责人正在努力确保它很快就会支持你的语言！`]}),`
`,(0,t.jsxs)(r.h3,{id:"为恒温器设置温度",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为恒温器设置温度",children:"#"}),"为恒温器设置温度"]}),`
`,(0,t.jsx)(r.p,{children:"在几个版本之前，我们引入了一个从气候设备获取当前温度的意图。从本版本开始，你还可以通过语音设置恒温器的目标温度。"}),`
`,(0,t.jsxs)(r.p,{children:["通过说 ",(0,t.jsx)(r.em,{children:'"把温度设置为 19 度"'}),"，这将智能地定位你所在的区域（如果你每个区域都有恒温器，例如暖气片上的恒温阀）或你所在的楼层（如果你只有中央设备）。如果你愿意，也可以按名称指定特定设备。"]}),`
`,(0,t.jsxs)(r.h3,{id:"llm-与日历的结合",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#llm-与日历的结合",children:"#"}),"LLM 与日历的结合"]}),`
`,(0,t.jsxs)(r.p,{children:[`在没有复杂的自定义工具的情况下，基于 LLM 的对话代理之前无法从你的日历中获取事件。这个版本改变了这一点。开箱即用，基于 LLM 的代理现在可以从你的任何日历中检索今天和本周的事件。别忘了
`,(0,t.jsx)(r.a,{href:"/home-assistant/voice_control/voice_remote_expose_devices/index.html",children:"公开你的日历实体"}),`
以启用此功能。`]}),`
`,(0,t.jsxs)(r.h3,{id:"默认对话代理与其基于-llm-的后备代理之间共享历史记录",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#默认对话代理与其基于-llm-的后备代理之间共享历史记录",children:"#"}),"默认对话代理与其基于 LLM 的后备代理之间共享历史记录"]}),`
`,(0,t.jsxs)(r.p,{children:["在 ",(0,t.jsx)(r.a,{href:"/home-assistant/blog/2024-12-04-release-202412/index.html",children:"2024.12"}),` 中，我们引入了一个很棒的功能，
允许你在大多数查询中使用我们快速且本地的默认对话代理，同时在更复杂的查询中仍能回退到功能更强大的基于 LLM 的代理。`]}),`
`,(0,t.jsx)(r.p,{children:"这带来了一些有趣的行为。从用户的角度来看，就像你在与同一个助手交谈，而实际上，两个代理之间没有共享任何内容。这导致了一些不太理想的场景，例如："}),`
`,(0,t.jsx)(r.img,{className:"no-shadow",alt:"Screenshot of missing history in the conversation",src:"/home-assistant/images/blog/2025-02/conversation-history-before.png"}),`
`,(0,t.jsx)(r.p,{children:"第一条命令由我们的默认代理在本地处理，但后续请求由基于 LLM 的代理处理。由于没有共享记忆，它无法理解你想关闭哪个设备。"}),`
`,(0,t.jsx)(r.p,{children:"从这个版本开始，两个代理现在共享相同的命令历史，有助于解决这个问题。"}),`
`,(0,t.jsx)(r.img,{className:"no-shadow",alt:"Screenshot of the new improved behavior",src:"/home-assistant/images/blog/2025-02/conversation-history-after.png"}),`
`,(0,t.jsxs)(r.h3,{id:"model-context-protocol",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#model-context-protocol",children:"#"}),"Model Context Protocol"]}),`
`,(0,t.jsxs)(r.p,{children:["感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"Allen"}),"，这个版本为 Home Assistant 添加了 ",(0,t.jsx)(r.a,{href:"https://modelcontextprotocol.io/introduction",rel:"noopener noreferrer",target:"_blank",children:"Model Context Protocol"}),`。Home Assistant 既可以作为
`,(0,t.jsx)(r.a,{href:"/home-assistant/integrations/mcp_server/index.html",children:"MCP 服务器"}),`，也可以作为
`,(0,t.jsx)(r.a,{href:"/home-assistant/integrations/mcp/index.html",children:"MCP 客户端"}),"。引用 MCP 网站的话："]}),`
`,(0,t.jsxs)(r.blockquote,{children:[`
`,(0,t.jsx)(r.p,{children:"MCP 是一个开放协议，用于标准化应用程序向 LLM 提供上下文的方式。可以把 MCP 想象成 AI 应用的 USB-C 接口。正如 USB-C 提供了一种将你的设备连接到各种外设和配件的标准化方式，MCP 提供了一种将 AI 模型连接到不同数据源和工具的标准化方式。"}),`
`]}),`
`,(0,t.jsxs)(r.p,{children:["如果你想亲自尝试，",(0,t.jsx)(r.a,{href:"https://gist.github.com/allenporter/b0e9946feb2ab60901c4f467ac1ba6f9",rel:"noopener noreferrer",target:"_blank",children:"请查看这个客户端演示"}),"。"]}),`
`,(0,t.jsxs)(r.h2,{id:"集成",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成",children:"#"}),"集成"]}),`
`,(0,t.jsx)(r.p,{children:`感谢我们的社区紧跟新的 集成
以及对现有集成的改进！你们都太棒了 🥰`}),`
`,(0,t.jsxs)(r.h3,{id:"新集成",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#新集成",children:"#"}),"新集成"]}),`
`,(0,t.jsx)(r.p,{children:"我们欢迎本版本中的以下新集成："}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/google_drive",children:"Google Drive"})}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/tronikos",rel:"noopener noreferrer",target:"_blank",children:"@tronikos"}),(0,t.jsx)(r.br,{}),` 添加
将你的 Google Drive 添加为存储 Home Assistant 备份的位置。`]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/homee",children:"Homee"})}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/Taraman17",rel:"noopener noreferrer",target:"_blank",children:"@Taraman17"}),(0,t.jsx)(r.br,{}),` 添加
将你的 `,(0,t.jsx)(r.a,{href:"https://hom.ee/",rel:"noopener noreferrer",target:"_blank",children:"Homee 智能家居系统"})," 集成到 Home Assistant 中。"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/igloohome",children:"igloohome"})}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/keithle888",rel:"noopener noreferrer",target:"_blank",children:"@keithle888"}),(0,t.jsx)(r.br,{}),` 添加
监控你的 `,(0,t.jsx)(r.a,{href:"https://www.igloohome.co/#products",rel:"noopener noreferrer",target:"_blank",children:"igloo 智能门禁设备"})," 的电池电量。"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/letpot",children:"LetPot"})}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/jpelgrom",rel:"noopener noreferrer",target:"_blank",children:"@jpelgrom"}),(0,t.jsx)(r.br,{}),` 添加
监控和控制你的 `,(0,t.jsx)(r.a,{href:"https://letpot.com/",rel:"noopener noreferrer",target:"_blank",children:"LetPot 室内花园"}),"。"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/onedrive",children:"OneDrive"})}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/zweckj",rel:"noopener noreferrer",target:"_blank",children:"@zweckj"}),(0,t.jsx)(r.br,{}),` 添加
允许你将 Home Assistant 备份存储到你的 Microsoft OneDrive 中。`]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/overseerr",children:"Overseerr"})}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/joostlek",rel:"noopener noreferrer",target:"_blank",children:"@joostlek"}),(0,t.jsx)(r.br,{}),` 添加
直接从 Home Assistant 与你的 `,(0,t.jsx)(r.a,{href:"https://overseerr.dev/",rel:"noopener noreferrer",target:"_blank",children:"Overseerr 媒体请求"})," 交互。"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/mcp_server",children:"Model Context Protocol Server"})}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"}),(0,t.jsx)(r.br,{}),` 添加
支持使用 Home Assistant 为 MCP LLM 客户端应用提供上下文。例如，你可以将你的 Google Tasks 待办列表作为工具公开给 `,(0,t.jsx)(r.a,{href:"https://claude.ai/download",rel:"noopener noreferrer",target:"_blank",children:"Claude Desktop"}),"。"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/mcp",children:"Model Context Protocol"})}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"}),(0,t.jsx)(r.br,{}),` 添加
支持在 Home Assistant 中使用 `,(0,t.jsx)(r.a,{href:"https://modelcontextprotocol.io/",rel:"noopener noreferrer",target:"_blank",children:"MCP 服务器"}),"，为对话代理提供额外的工具。"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/qbus/",children:"Qbus"})}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/thomasddn",rel:"noopener noreferrer",target:"_blank",children:"@thomasddn"}),(0,t.jsx)(r.br,{}),` 添加
允许你将 `,(0,t.jsx)(r.a,{href:"https://www.qbus.be/",rel:"noopener noreferrer",target:"_blank",children:"Qbus Control"})," 集成到 Home Assistant 中。"]}),`
`]}),`
`,(0,t.jsx)(r.p,{children:"本版本还有一个新的虚拟集成。虚拟集成是由其他（现有）集成处理的存根，用于提高可发现性。添加了以下虚拟集成："}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/decorquip/",children:"Decorquip Dream"})}),"，由 ",(0,t.jsx)(r.a,{href:"/integrations/motion_blinds",children:"Motionblinds"})," 提供，由 ",(0,t.jsx)(r.a,{href:"https://github.com/starkillerOG",rel:"noopener noreferrer",target:"_blank",children:"@starkillerOG"})," 添加"]}),`
`]}),`
`,(0,t.jsxs)(r.h3,{id:"现有集成的显著改进",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#现有集成的显著改进",children:"#"}),"现有集成的显著改进"]}),`
`,(0,t.jsx)(r.p,{children:"新增的不仅仅是 集成，现有的集成也在不断改进。以下是一些值得关注的现有集成变化："}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:["向 ",(0,t.jsx)(r.a,{href:"https://github.com/NoRi2909",rel:"noopener noreferrer",target:"_blank",children:"@NoRi2909"})," 致以热烈掌声！他一直在审查并改进 Home Assistant 中所有界面显示的文本。感谢你的辛勤付出！"]}),`
`,(0,t.jsxs)(r.li,{children:["还有 ",(0,t.jsx)(r.a,{href:"https://github.com/lboue",rel:"noopener noreferrer",target:"_blank",children:"@lboue"}),"！这位英雄不断为 ",(0,t.jsx)(r.a,{href:"/integrations/matter",children:"Matter"})," 集成扩展设备支持，添加了越来越多的设备。Home Assistant 即将完整支持 Matter 1.4 设备！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"https://github.com/chemelli74",rel:"noopener noreferrer",target:"_blank",children:"@chemelli74"})," 为 ",(0,t.jsx)(r.a,{href:"/integrations/shelly",children:"Shelly"})," 集成添加了对 ",(0,t.jsx)(r.a,{href:"https://www.shelly.com/products/shelly-blu-trv-single-pack",rel:"noopener noreferrer",target:"_blank",children:"Shelly BLU TRV"})," 的支持。太棒了！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"/integrations/homewizard",children:"HomeWizard Energy"})," 集成现在支持 ",(0,t.jsx)(r.a,{href:"https://www.homewizard.com/nl/plug-in-battery/",rel:"noopener noreferrer",target:"_blank",children:"HomeWizard Plug-In Battery"}),"。干得漂亮，",(0,t.jsx)(r.a,{href:"https://github.com/DCSBL",rel:"noopener noreferrer",target:"_blank",children:"@DCSBL"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:["感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/iprak",rel:"noopener noreferrer",target:"_blank",children:"@iprak"}),"，",(0,t.jsx)(r.a,{href:"/integrations/vesync",children:"Vesync"})," 集成现在支持加湿器了！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"https://github.com/rytilahti",rel:"noopener noreferrer",target:"_blank",children:"@rytilahti"})," 为 ",(0,t.jsx)(r.a,{href:"/integrations/tplink",children:"TP-Link Smart Home"})," 集成添加了吸尘器支持。真棒！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"/integrations/reolink",children:"Reolink"})," 集成持续演进，",(0,t.jsx)(r.a,{href:"https://github.com/starkillerOG",rel:"noopener noreferrer",target:"_blank",children:"@starkillerOG"})," 添加了将婴儿哭声检测作为传感器的支持。不错！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"/integrations/bang_olufsen",children:"Bang & Olufsen"})," 集成现在提供实体，让你可以对所有 Bang & Olufsen 设备上的物理按键按下做出反应。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/mj23000",rel:"noopener noreferrer",target:"_blank",children:"@mj23000"}),"！"]}),`
`]}),`
`,(0,t.jsxs)(r.h3,{id:"现在可以通过用户界面进行设置",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#现在可以通过用户界面进行设置",children:"#"}),"现在可以通过用户界面进行设置"]}),`
`,(0,t.jsx)(r.p,{children:"虽然大多数 集成 可以直接在 Home Assistant 用户界面中设置，但有些之前只能通过 YAML 配置。我们会持续将更多集成迁移到用户界面，让每个人都能更方便地设置和使用。"}),`
`,(0,t.jsx)(r.p,{children:"以下集成现在可以通过 Home Assistant 用户界面使用："}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/nmbs",children:"NMBS"})}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/silamon",rel:"noopener noreferrer",target:"_blank",children:"@silamon"})," 完成"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/filter",children:"Filter"})}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/gjohansson-ST",rel:"noopener noreferrer",target:"_blank",children:"@gjohansson-ST"})," 完成"]}),`
`]}),`
`,(0,t.jsxs)(r.h2,{id:"其他值得关注的变更",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他值得关注的变更",children:"#"}),"其他值得关注的变更"]}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:["使用 ",(0,t.jsx)(r.a,{href:"/integrations/generic_thermostat",children:"Generic thermostat"})," 时，设置的温度如果与某个预设匹配，将自动激活该预设。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/domingues",rel:"noopener noreferrer",target:"_blank",children:"@domingues"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:["自动化中的 ",(0,t.jsx)(r.a,{href:"/docs/automation/trigger/#time-trigger",children:"Time triggers"})," 在使用日期时间输入辅助元素时现在可以设置偏移量。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/Petro31",rel:"noopener noreferrer",target:"_blank",children:"@Petro31"}),"！"]}),`
`]}),`
`,(0,t.jsxs)(r.h2,{id:"蓝牙配置面板",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#蓝牙配置面板",children:"#"}),"蓝牙配置面板"]}),`
`,(0,t.jsxs)(r.p,{children:[(0,t.jsx)(r.a,{href:"/integrations/bluetooth",children:"Bluetooth integration"})," 现在有了自己的配置面板！💙"]}),`
`,(0,t.jsxs)(r.p,{children:["该面板可以通过 ",(0,t.jsx)(r.strong,{children:"设置"})," > ",(0,t.jsx)(r.strong,{children:"设备与服务"})," 访问。找到并选择 ",(0,t.jsx)(r.strong,{children:"Bluetooth"})," 集成，然后选择 ",(0,t.jsx)(r.strong,{children:"配置"}),"。"]}),`
`,(0,t.jsx)(r.p,{children:"这个新面板让你可以访问蓝牙集成选项，并查看连接槽位分配情况。更重要的是，它还有一个广播监视器！"}),`
`,(0,t.jsxs)(r.p,{children:["选择 ",(0,t.jsx)(r.strong,{children:"广播监视器"})," 将打开一个新面板，你可以在其中查看蓝牙设备的相关信息，包括原始广播数据以及它们如何连接到你的 Home Assistant 实例。这包括它是通过哪个 ",(0,t.jsx)(r.a,{href:"/connectivity/bluetooth/#remote-adapters-bluetooth-proxies",children:"Bluetooth proxy"})," 连接的！"]}),`
`,(0,t.jsx)(r.img,{className:"no-shadow",alt:"Screenshot of the new advertisement panel",src:"/home-assistant/images/blog/2025-02/bluetooth-panel.png"}),`
`,(0,t.jsxs)(r.h2,{id:"为图表的未来做准备",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为图表的未来做准备",children:"#"}),"为图表的未来做准备"]}),`
`,(0,t.jsx)(r.p,{children:"本次发布对 Home Assistant 中显示的所有图表进行了重大改造。我们完全替换了前端渲染这些图表的软件库。"}),`
`,(0,t.jsx)(r.p,{children:"你肯定能察觉到一些变化，但一切看起来仍然非常相似。后者是我们目前的目标，因为我们希望现有的体验保持熟悉。"}),`
`,(0,t.jsx)(r.p,{children:"不过，这一变更是为未来做的准备。我们对图表有许多计划和想法，而这一变更是让这些计划得以实现的必要一步。"}),`
`,(0,t.jsxs)(r.h2,{id:"补丁版本",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#补丁版本",children:"#"}),"补丁版本"]}),`
`,(0,t.jsx)(r.p,{children:"我们还将在二月为 Home Assistant 2025.2 发布补丁版本。这些补丁版本仅包含错误修复。我们的目标是每周五发布一个补丁版本。"}),`
`,(0,t.jsxs)(r.h3,{id:"202521---2月7日",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#202521---2月7日",children:"#"}),"2025.2.1 - 2月7日"]}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:["修复 hassio 测试使用错误 fixture 的问题（",(0,t.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137516",rel:"noopener noreferrer",target:"_blank",children:"#137516"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["更改 Electric Kiwi 身份验证（",(0,t.jsx)(r.a,{href:"https://github.com/mikey0000",rel:"noopener noreferrer",target:"_blank",children:"@mikey0000"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/135231",rel:"noopener noreferrer",target:"_blank",children:"#135231"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 govee-ble 更新至 0.42.1（",(0,t.jsx)(r.a,{href:"https://github.com/cdce8p",rel:"noopener noreferrer",target:"_blank",children:"@cdce8p"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137371",rel:"noopener noreferrer",target:"_blank",children:"#137371"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 holidays 升级至 0.66（",(0,t.jsx)(r.a,{href:"https://github.com/gjohansson-ST",rel:"noopener noreferrer",target:"_blank",children:"@gjohansson-ST"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137449",rel:"noopener noreferrer",target:"_blank",children:"#137449"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 aiohttp-asyncmdnsresolver 升级至 0.1.0（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137492",rel:"noopener noreferrer",target:"_blank",children:"#137492"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 aiohttp 升级至 3.11.12（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137494",rel:"noopener noreferrer",target:"_blank",children:"#137494"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 govee-ble 升级至 0.43.0 以修复与新 H5179 固件的兼容性（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137508",rel:"noopener noreferrer",target:"_blank",children:"#137508"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 habiticalib 升级至 v0.3.5（",(0,t.jsx)(r.a,{href:"https://github.com/tr4nt0r",rel:"noopener noreferrer",target:"_blank",children:"@tr4nt0r"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137510",rel:"noopener noreferrer",target:"_blank",children:"#137510"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 Mill 不显示任何传感器的问题（",(0,t.jsx)(r.a,{href:"https://github.com/Danielhiversen",rel:"noopener noreferrer",target:"_blank",children:"@Danielhiversen"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137521",rel:"noopener noreferrer",target:"_blank",children:"#137521"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["在 async_set_domains_to_be_loaded 中不覆盖设置状态（",(0,t.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137547",rel:"noopener noreferrer",target:"_blank",children:"#137547"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["为 onedrive 使用单独的元数据文件（",(0,t.jsx)(r.a,{href:"https://github.com/zweckj",rel:"noopener noreferrer",target:"_blank",children:"@zweckj"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137549",rel:"noopener noreferrer",target:"_blank",children:"#137549"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复向 Telegram 话题发送投票的问题（",(0,t.jsx)(r.a,{href:"https://github.com/jwhb",rel:"noopener noreferrer",target:"_blank",children:"@jwhb"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137553",rel:"noopener noreferrer",target:"_blank",children:"#137553"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["跳过为 electrickiwi-api 构建 wheel（",(0,t.jsx)(r.a,{href:"https://github.com/cdce8p",rel:"noopener noreferrer",target:"_blank",children:"@cdce8p"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137556",rel:"noopener noreferrer",target:"_blank",children:"#137556"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将排除的域添加到广播 intent（",(0,t.jsx)(r.a,{href:"https://github.com/synesthesiam",rel:"noopener noreferrer",target:"_blank",children:"@synesthesiam"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137566",rel:"noopener noreferrer",target:"_blank",children:"#137566"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:['回退"为 Lutron Caseta 添加 ',(0,t.jsx)(r.code,{children:"PaddleSwitchPico"}),'（Pico Paddle Remote）设备触发器"（',(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137571",rel:"noopener noreferrer",target:"_blank",children:"#137571"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 Overseerr webhook 配置 JSON（",(0,t.jsx)(r.a,{href:"https://github.com/denniseffing",rel:"noopener noreferrer",target:"_blank",children:"@denniseffing"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137572",rel:"noopener noreferrer",target:"_blank",children:"#137572"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["在 CM5 + ZHA 的端口扫描中不依赖 pyserial（",(0,t.jsx)(r.a,{href:"https://github.com/puddly",rel:"noopener noreferrer",target:"_blank",children:"@puddly"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137585",rel:"noopener noreferrer",target:"_blank",children:"#137585"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 eheimdigital 升级至 1.0.6（",(0,t.jsx)(r.a,{href:"https://github.com/autinerd",rel:"noopener noreferrer",target:"_blank",children:"@autinerd"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137587",rel:"noopener noreferrer",target:"_blank",children:"#137587"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 pyfireservicerota 升级至 0.0.46（",(0,t.jsx)(r.a,{href:"https://github.com/cyberjunky",rel:"noopener noreferrer",target:"_blank",children:"@cyberjunky"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137589",rel:"noopener noreferrer",target:"_blank",children:"#137589"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 reolink-aio 升级至 0.11.10（",(0,t.jsx)(r.a,{href:"https://github.com/starkillerOG",rel:"noopener noreferrer",target:"_blank",children:"@starkillerOG"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137591",rel:"noopener noreferrer",target:"_blank",children:"#137591"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["允许在 MQTT 发布动作中省略 payload 属性，以便默认发送空 payload（",(0,t.jsx)(r.a,{href:"https://github.com/jbouwh",rel:"noopener noreferrer",target:"_blank",children:"@jbouwh"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137595",rel:"noopener noreferrer",target:"_blank",children:"#137595"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["处理之前迁移的 HEOS 设备标识符（",(0,t.jsx)(r.a,{href:"https://github.com/andrewsayre",rel:"noopener noreferrer",target:"_blank",children:"@andrewsayre"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137596",rel:"noopener noreferrer",target:"_blank",children:"#137596"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 ",(0,t.jsx)(r.code,{children:"aioshelly"})," 升级至版本 ",(0,t.jsx)(r.code,{children:"12.4.1"}),"（",(0,t.jsx)(r.a,{href:"https://github.com/bieniu",rel:"noopener noreferrer",target:"_blank",children:"@bieniu"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137598",rel:"noopener noreferrer",target:"_blank",children:"#137598"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 electrickiwi-api 升级至 0.9.13（",(0,t.jsx)(r.a,{href:"https://github.com/mikey0000",rel:"noopener noreferrer",target:"_blank",children:"@mikey0000"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137601",rel:"noopener noreferrer",target:"_blank",children:"#137601"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 ZHA 升级至 0.0.48（",(0,t.jsx)(r.a,{href:"https://github.com/TheJulianJES",rel:"noopener noreferrer",target:"_blank",children:"@TheJulianJES"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137610",rel:"noopener noreferrer",target:"_blank",children:"#137610"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 Electrickiwi-api 升级至 0.9.14（",(0,t.jsx)(r.a,{href:"https://github.com/mikey0000",rel:"noopener noreferrer",target:"_blank",children:"@mikey0000"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137614",rel:"noopener noreferrer",target:"_blank",children:"#137614"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 google-nest-sdm 更新至 7.1.3（",(0,t.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137625",rel:"noopener noreferrer",target:"_blank",children:"#137625"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["不再将 Shelly BLU TRV 的当前温度用作外部温度数字实体的状态（",(0,t.jsx)(r.a,{href:"https://github.com/bieniu",rel:"noopener noreferrer",target:"_blank",children:"@bieniu"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137658",rel:"noopener noreferrer",target:"_blank",children:"#137658"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 LG webOS TV 在设备已关闭时的关机问题（",(0,t.jsx)(r.a,{href:"https://github.com/thecode",rel:"noopener noreferrer",target:"_blank",children:"@thecode"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137675",rel:"noopener noreferrer",target:"_blank",children:"#137675"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.h3,{id:"202522---2月10日",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#202522---2月10日",children:"#"}),"2025.2.2 - 2月10日"]}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:["LaCrosse View 新端点（",(0,t.jsx)(r.a,{href:"https://github.com/IceBotYT",rel:"noopener noreferrer",target:"_blank",children:"@IceBotYT"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137284",rel:"noopener noreferrer",target:"_blank",children:"#137284"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 coinbase 账户金额转换为浮点数以便正确相加（",(0,t.jsx)(r.a,{href:"https://github.com/natekspencer",rel:"noopener noreferrer",target:"_blank",children:"@natekspencer"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137588",rel:"noopener noreferrer",target:"_blank",children:"#137588"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 ohmepy 升级至 1.2.9（",(0,t.jsx)(r.a,{href:"https://github.com/dan-r",rel:"noopener noreferrer",target:"_blank",children:"@dan-r"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137695",rel:"noopener noreferrer",target:"_blank",children:"#137695"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 onedrive_personal_sdk 升级至 0.0.9（",(0,t.jsx)(r.a,{href:"https://github.com/zweckj",rel:"noopener noreferrer",target:"_blank",children:"@zweckj"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137729",rel:"noopener noreferrer",target:"_blank",children:"#137729"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 habitica 的 ConfigEntrySelect 限制为集成域（",(0,t.jsx)(r.a,{href:"https://github.com/cdce8p",rel:"noopener noreferrer",target:"_blank",children:"@cdce8p"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137767",rel:"noopener noreferrer",target:"_blank",children:"#137767"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 nordpool 的 ConfigEntrySelect 限制为集成域（",(0,t.jsx)(r.a,{href:"https://github.com/cdce8p",rel:"noopener noreferrer",target:"_blank",children:"@cdce8p"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137768",rel:"noopener noreferrer",target:"_blank",children:"#137768"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 transmission 的 ConfigEntrySelect 限制为集成域（",(0,t.jsx)(r.a,{href:"https://github.com/cdce8p",rel:"noopener noreferrer",target:"_blank",children:"@cdce8p"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137769",rel:"noopener noreferrer",target:"_blank",children:"#137769"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 tplink 子设备更新耗时长达 60 秒的问题（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137782",rel:"noopener noreferrer",target:"_blank",children:"#137782"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["在 Google Drive 设置期间调用备份监听器（",(0,t.jsx)(r.a,{href:"https://github.com/tronikos",rel:"noopener noreferrer",target:"_blank",children:"@tronikos"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137789",rel:"noopener noreferrer",target:"_blank",children:"#137789"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["当 my 被禁用时，使用在设置 > 系统 > 网络中设置的外部 URL 作为 Google Drive 说明的重定向 URL（",(0,t.jsx)(r.a,{href:"https://github.com/tronikos",rel:"noopener noreferrer",target:"_blank",children:"@tronikos"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137791",rel:"noopener noreferrer",target:"_blank",children:"#137791"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 manufacturer_id 匹配 0 的问题（",(0,t.jsx)(r.a,{href:"https://github.com/patman15",rel:"noopener noreferrer",target:"_blank",children:"@patman15"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137802",rel:"noopener noreferrer",target:"_blank",children:"#137802"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 Onkyo 中的 DAB 收音机（",(0,t.jsx)(r.a,{href:"https://github.com/arturpragacz",rel:"noopener noreferrer",target:"_blank",children:"@arturpragacz"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137852",rel:"noopener noreferrer",target:"_blank",children:"#137852"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 LG webOS TV 在设备关闭时设置失败的问题（",(0,t.jsx)(r.a,{href:"https://github.com/thecode",rel:"noopener noreferrer",target:"_blank",children:"@thecode"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137870",rel:"noopener noreferrer",target:"_blank",children:"#137870"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 heos 迁移（",(0,t.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137887",rel:"noopener noreferrer",target:"_blank",children:"#137887"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 pydrawise 升级至 2025.2.0（",(0,t.jsx)(r.a,{href:"https://github.com/dknowles2",rel:"noopener noreferrer",target:"_blank",children:"@dknowles2"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137961",rel:"noopener noreferrer",target:"_blank",children:"#137961"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 aioshelly 升级至版本 12.4.2（",(0,t.jsx)(r.a,{href:"https://github.com/bieniu",rel:"noopener noreferrer",target:"_blank",children:"@bieniu"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137986",rel:"noopener noreferrer",target:"_blank",children:"#137986"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["防止 Telegram 消息发送失败且未生成 ID 时崩溃（",(0,t.jsx)(r.a,{href:"https://github.com/CloCkWeRX",rel:"noopener noreferrer",target:"_blank",children:"@CloCkWeRX"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137989",rel:"noopener noreferrer",target:"_blank",children:"#137989"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 habiticalib 升级至 v0.3.7（",(0,t.jsx)(r.a,{href:"https://github.com/tr4nt0r",rel:"noopener noreferrer",target:"_blank",children:"@tr4nt0r"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137993",rel:"noopener noreferrer",target:"_blank",children:"#137993"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["在集成启动时、调用 pub/sub 订阅者之前刷新 nest 身份验证令牌（",(0,t.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138003",rel:"noopener noreferrer",target:"_blank",children:"#138003"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["在 Google Drive 中使用可恢复上传（",(0,t.jsx)(r.a,{href:"https://github.com/tronikos",rel:"noopener noreferrer",target:"_blank",children:"@tronikos"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138010",rel:"noopener noreferrer",target:"_blank",children:"#138010"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 py-synologydsm-api 升级至 2.6.2（",(0,t.jsx)(r.a,{href:"https://github.com/mib1185",rel:"noopener noreferrer",target:"_blank",children:"@mib1185"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138060",rel:"noopener noreferrer",target:"_blank",children:"#138060"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["在获取和删除备份时处理通用代理异常（",(0,t.jsx)(r.a,{href:"https://github.com/abmantis",rel:"noopener noreferrer",target:"_blank",children:"@abmantis"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138145",rel:"noopener noreferrer",target:"_blank",children:"#138145"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 onedrive-personal-sdk 升级至 0.0.10（",(0,t.jsx)(r.a,{href:"https://github.com/zweckj",rel:"noopener noreferrer",target:"_blank",children:"@zweckj"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138186",rel:"noopener noreferrer",target:"_blank",children:"#138186"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["执行保留策略时，每个备份代理保留一个备份（",(0,t.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138189",rel:"noopener noreferrer",target:"_blank",children:"#138189"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["改进 inexogy 更新失败时的日志记录（",(0,t.jsx)(r.a,{href:"https://github.com/jpbede",rel:"noopener noreferrer",target:"_blank",children:"@jpbede"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138210",rel:"noopener noreferrer",target:"_blank",children:"#138210"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 pyheos 升级至 v1.0.2（",(0,t.jsx)(r.a,{href:"https://github.com/andrewsayre",rel:"noopener noreferrer",target:"_blank",children:"@andrewsayre"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138224",rel:"noopener noreferrer",target:"_blank",children:"#138224"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将前端更新至 20250210.0（",(0,t.jsx)(r.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"@bramkragten"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138227",rel:"noopener noreferrer",target:"_blank",children:"#138227"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 lacrosse-view 升级至 1.1.1（",(0,t.jsx)(r.a,{href:"https://github.com/IceBotYT",rel:"noopener noreferrer",target:"_blank",children:"@IceBotYT"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137282",rel:"noopener noreferrer",target:"_blank",children:"#137282"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.h3,{id:"202523---2月12日",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#202523---2月12日",children:"#"}),"2025.2.3 - 2月12日"]}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:["将 hass-nabucasa 从 0.88.1 升级至 0.89.0（",(0,t.jsx)(r.a,{href:"https://github.com/ludeeus",rel:"noopener noreferrer",target:"_blank",children:"@ludeeus"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137321",rel:"noopener noreferrer",target:"_blank",children:"#137321"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将云备份上传/下载处理程序移至库中（",(0,t.jsx)(r.a,{href:"https://github.com/ludeeus",rel:"noopener noreferrer",target:"_blank",children:"@ludeeus"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137416",rel:"noopener noreferrer",target:"_blank",children:"#137416"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["在上传云备份时处理不可重试的错误（",(0,t.jsx)(r.a,{href:"https://github.com/ludeeus",rel:"noopener noreferrer",target:"_blank",children:"@ludeeus"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137517",rel:"noopener noreferrer",target:"_blank",children:"#137517"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["为 econet 添加缺失的恒温器状态 EMERGENCY_HEAT（",(0,t.jsx)(r.a,{href:"https://github.com/jdanders",rel:"noopener noreferrer",target:"_blank",children:"@jdanders"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137623",rel:"noopener noreferrer",target:"_blank",children:"#137623"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 econet 中损坏的问题创建功能（",(0,t.jsx)(r.a,{href:"https://github.com/jdanders",rel:"noopener noreferrer",target:"_blank",children:"@jdanders"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/137773",rel:"noopener noreferrer",target:"_blank",children:"#137773"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 APsystems 的版本提取（",(0,t.jsx)(r.a,{href:"https://github.com/alfwro13",rel:"noopener noreferrer",target:"_blank",children:"@alfwro13"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138023",rel:"noopener noreferrer",target:"_blank",children:"#138023"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["在构建订阅者凭据之前刷新 nest 访问令牌（",(0,t.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138259",rel:"noopener noreferrer",target:"_blank",children:"#138259"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 BackupManager.async_delete_backup（",(0,t.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138286",rel:"noopener noreferrer",target:"_blank",children:"#138286"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复下一次身份验证令牌的错误处理（",(0,t.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138299",rel:"noopener noreferrer",target:"_blank",children:"#138299"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 pyenphase 升级至 1.25.1（",(0,t.jsx)(r.a,{href:"https://github.com/catsmanac",rel:"noopener noreferrer",target:"_blank",children:"@catsmanac"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138327",rel:"noopener noreferrer",target:"_blank",children:"#138327"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 sentry-sdk 升级至 1.45.1（",(0,t.jsx)(r.a,{href:"https://github.com/edenhaus",rel:"noopener noreferrer",target:"_blank",children:"@edenhaus"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138349",rel:"noopener noreferrer",target:"_blank",children:"#138349"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 zeroconf 升级至 0.144.1（",(0,t.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138353",rel:"noopener noreferrer",target:"_blank",children:"#138353"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 cryptography 升级至 44.0.1（",(0,t.jsx)(r.a,{href:"https://github.com/edenhaus",rel:"noopener noreferrer",target:"_blank",children:"@edenhaus"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138371",rel:"noopener noreferrer",target:"_blank",children:"#138371"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 tplink iot 排插传感器刷新（",(0,t.jsx)(r.a,{href:"https://github.com/sdb9696",rel:"noopener noreferrer",target:"_blank",children:"@sdb9696"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138375",rel:"noopener noreferrer",target:"_blank",children:"#138375"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 deebot-client 升级至 12.1.0（",(0,t.jsx)(r.a,{href:"https://github.com/edenhaus",rel:"noopener noreferrer",target:"_blank",children:"@edenhaus"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138382",rel:"noopener noreferrer",target:"_blank",children:"#138382"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 hass-nabucasa 从 0.89.0 升级至 0.90.0（",(0,t.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138387",rel:"noopener noreferrer",target:"_blank",children:"#138387"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["更新云备份代理以使用库中的 calculate_b64md5（",(0,t.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138391",rel:"noopener noreferrer",target:"_blank",children:"#138391"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.h3,{id:"202524---2月14日",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#202524---2月14日",children:"#"}),"2025.2.4 - 2月14日"]}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:["将 python-kasa 升级至 0.10.2（",(0,t.jsx)(r.a,{href:"https://github.com/sdb9696",rel:"noopener noreferrer",target:"_blank",children:"@sdb9696"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138381",rel:"noopener noreferrer",target:"_blank",children:"#138381"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 hass-nabucasa 从 0.90.0 升级至 0.91.0（",(0,t.jsx)(r.a,{href:"https://github.com/ludeeus",rel:"noopener noreferrer",target:"_blank",children:"@ludeeus"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138441",rel:"noopener noreferrer",target:"_blank",children:"#138441"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 aiowebostv 升级至 0.6.2（",(0,t.jsx)(r.a,{href:"https://github.com/thecode",rel:"noopener noreferrer",target:"_blank",children:"@thecode"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138488",rel:"noopener noreferrer",target:"_blank",children:"#138488"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 ZHA 升级至 0.0.49 以修复 Tuya TRV 问题（",(0,t.jsx)(r.a,{href:"https://github.com/TheJulianJES",rel:"noopener noreferrer",target:"_blank",children:"@TheJulianJES"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138492",rel:"noopener noreferrer",target:"_blank",children:"#138492"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 pyseventeentrack 升级至 1.0.2（",(0,t.jsx)(r.a,{href:"https://github.com/shaiu",rel:"noopener noreferrer",target:"_blank",children:"@shaiu"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138506",rel:"noopener noreferrer",target:"_blank",children:"#138506"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 hass-nabucasa 从 0.91.0 升级至 0.92.0（",(0,t.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138510",rel:"noopener noreferrer",target:"_blank",children:"#138510"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 py-synologydsm-api 升级至 2.6.3（",(0,t.jsx)(r.a,{href:"https://github.com/mib1185",rel:"noopener noreferrer",target:"_blank",children:"@mib1185"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138516",rel:"noopener noreferrer",target:"_blank",children:"#138516"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将前端更新至 20250214.0（",(0,t.jsx)(r.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"@bramkragten"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138521",rel:"noopener noreferrer",target:"_blank",children:"#138521"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.h3,{id:"202525---2月21日",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#202525---2月21日",children:"#"}),"2025.2.5 - 2月21日"]}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:["调整 Tuya 水浸探测器以支持将 1 作为报警状态（",(0,t.jsx)(r.a,{href:"https://github.com/petacz",rel:"noopener noreferrer",target:"_blank",children:"@petacz"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/135933",rel:"noopener noreferrer",target:"_blank",children:"#135933"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 set_preset_mode_with_end_datetime 中的错误（frost_guard 拼写错误）（",(0,t.jsx)(r.a,{href:"https://github.com/pectum83",rel:"noopener noreferrer",target:"_blank",children:"@pectum83"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138402",rel:"noopener noreferrer",target:"_blank",children:"#138402"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 pyhive-integration 升级至 1.0.2（",(0,t.jsx)(r.a,{href:"https://github.com/KJonline",rel:"noopener noreferrer",target:"_blank",children:"@KJonline"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138569",rel:"noopener noreferrer",target:"_blank",children:"#138569"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 tesla-fleet-api 升级至 v0.9.10（",(0,t.jsx)(r.a,{href:"https://github.com/Bre77",rel:"noopener noreferrer",target:"_blank",children:"@Bre77"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138575",rel:"noopener noreferrer",target:"_blank",children:"#138575"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 pysmarty2 升级至 0.10.2（",(0,t.jsx)(r.a,{href:"https://github.com/lucab-91",rel:"noopener noreferrer",target:"_blank",children:"@lucab-91"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138625",rel:"noopener noreferrer",target:"_blank",children:"#138625"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:['将"returned"状态重命名为"alert"（',(0,t.jsx)(r.a,{href:"https://github.com/shaiu",rel:"noopener noreferrer",target:"_blank",children:"@shaiu"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138676",rel:"noopener noreferrer",target:"_blank",children:"#138676"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["为 vesync 升级 pyvesync（",(0,t.jsx)(r.a,{href:"https://github.com/cdnninja",rel:"noopener noreferrer",target:"_blank",children:"@cdnninja"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138681",rel:"noopener noreferrer",target:"_blank",children:"#138681"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:['Opower：修复不可用的"开始日期"和"结束日期"传感器（',(0,t.jsx)(r.a,{href:"https://github.com/SaswatPadhi",rel:"noopener noreferrer",target:"_blank",children:"@SaswatPadhi"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138694",rel:"noopener noreferrer",target:"_blank",children:"#138694"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["在删除或下载云备份时更正备份文件名（",(0,t.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138704",rel:"noopener noreferrer",target:"_blank",children:"#138704"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["从存储加载时更正无效的自动备份设置（",(0,t.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138716",rel:"noopener noreferrer",target:"_blank",children:"#138716"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 airgradient 升级至 0.9.2（",(0,t.jsx)(r.a,{href:"https://github.com/joostlek",rel:"noopener noreferrer",target:"_blank",children:"@joostlek"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138725",rel:"noopener noreferrer",target:"_blank",children:"#138725"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["在测试之间清理被模拟集成的翻译（",(0,t.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138732",rel:"noopener noreferrer",target:"_blank",children:"#138732"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 pyrympro 从 0.0.8 升级至 0.0.9（",(0,t.jsx)(r.a,{href:"https://github.com/nivstein",rel:"noopener noreferrer",target:"_blank",children:"@nivstein"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138753",rel:"noopener noreferrer",target:"_blank",children:"#138753"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["不允许将备份保留设置为 0 天或 0 份（",(0,t.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138771",rel:"noopener noreferrer",target:"_blank",children:"#138771"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 Sonos Arc Ultra 的电视输入源选项（",(0,t.jsx)(r.a,{href:"https://github.com/PeteRager",rel:"noopener noreferrer",target:"_blank",children:"@PeteRager"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138778",rel:"noopener noreferrer",target:"_blank",children:"#138778"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["为公开实体列表命令添加助手过滤器（",(0,t.jsx)(r.a,{href:"https://github.com/synesthesiam",rel:"noopener noreferrer",target:"_blank",children:"@synesthesiam"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138817",rel:"noopener noreferrer",target:"_blank",children:"#138817"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复加密 Reolink 文件的播放（",(0,t.jsx)(r.a,{href:"https://github.com/starkillerOG",rel:"noopener noreferrer",target:"_blank",children:"@starkillerOG"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138852",rel:"noopener noreferrer",target:"_blank",children:"#138852"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["在读取由 Supervisor 创建的备份时更正备份日期（",(0,t.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138860",rel:"noopener noreferrer",target:"_blank",children:"#138860"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 pyfritzhome 升级至 0.6.15（",(0,t.jsx)(r.a,{href:"https://github.com/mib1185",rel:"noopener noreferrer",target:"_blank",children:"@mib1185"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138879",rel:"noopener noreferrer",target:"_blank",children:"#138879"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["验证 hassio 备份设置（",(0,t.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138880",rel:"noopener noreferrer",target:"_blank",children:"#138880"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["在 GetSystemDateAndTime 调用时也捕获 zeep 故障。（",(0,t.jsx)(r.a,{href:"https://github.com/DmitryKuzmenko",rel:"noopener noreferrer",target:"_blank",children:"@DmitryKuzmenko"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138916",rel:"noopener noreferrer",target:"_blank",children:"#138916"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 Reolink 回调 ID 冲突（",(0,t.jsx)(r.a,{href:"https://github.com/starkillerOG",rel:"noopener noreferrer",target:"_blank",children:"@starkillerOG"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138918",rel:"noopener noreferrer",target:"_blank",children:"#138918"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 AVM Fritz!SmartHome 中最小/最大温度预设的处理（",(0,t.jsx)(r.a,{href:"https://github.com/mib1185",rel:"noopener noreferrer",target:"_blank",children:"@mib1185"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138954",rel:"noopener noreferrer",target:"_blank",children:"#138954"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 pyprosegur 升级至 0.0.13（",(0,t.jsx)(r.a,{href:"https://github.com/dgomes",rel:"noopener noreferrer",target:"_blank",children:"@dgomes"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138960",rel:"noopener noreferrer",target:"_blank",children:"#138960"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 reolink-aio 升级至 0.12.0（",(0,t.jsx)(r.a,{href:"https://github.com/starkillerOG",rel:"noopener noreferrer",target:"_blank",children:"@starkillerOG"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138985",rel:"noopener noreferrer",target:"_blank",children:"#138985"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 deebot-client 升级至 12.2.0（",(0,t.jsx)(r.a,{href:"https://github.com/edenhaus",rel:"noopener noreferrer",target:"_blank",children:"@edenhaus"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138986",rel:"noopener noreferrer",target:"_blank",children:"#138986"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["省略未知的 Hue 效果（",(0,t.jsx)(r.a,{href:"https://github.com/joostlek",rel:"noopener noreferrer",target:"_blank",children:"@joostlek"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138992",rel:"noopener noreferrer",target:"_blank",children:"#138992"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将前端更新至 20250221.0（",(0,t.jsx)(r.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"@bramkragten"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/139006",rel:"noopener noreferrer",target:"_blank",children:"#139006"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.h2,{id:"需要帮助加入社区吧",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#需要帮助加入社区吧",children:"#"}),"需要帮助？加入社区吧！"]}),`
`,(0,t.jsx)(r.p,{children:"Home Assistant 拥有一个非常棒的用户社区，大家都非常乐于互相帮助。所以，快来加入我们吧！"}),`
`,(0,t.jsxs)(r.p,{children:["我们非常活跃的 ",(0,t.jsx)(r.a,{href:"https://www.home-assistant.io/join-chat",rel:"noopener noreferrer",target:"_blank",children:"Discord 聊天服务器"})," 是一个绝佳的去处，别忘了还要加入我们精彩的",(0,t.jsx)(r.a,{href:"https://community.home-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"论坛"}),"。"]}),`
`,(0,t.jsxs)(r.p,{children:["发现了 bug 或问题？请在我们的 ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/issues",rel:"noopener noreferrer",target:"_blank",children:"issue 跟踪器"}),"中报告，以便得到修复！或者，查看",(0,t.jsx)(r.a,{href:"/home-assistant/help.html",children:"我们的帮助页面"}),"，了解更多可以寻求帮助的地方。"]}),`
`,(0,t.jsxs)(r.p,{children:["你更喜欢用电子邮件？",(0,t.jsx)(r.a,{href:"https://www.home-assistant.io/newsletter",rel:"noopener noreferrer",target:"_blank",children:"订阅我们的 Building the Open Home Newsletter"}),"，即可将最新功能资讯、社区动态以及其他关于构建开放家庭（Open Home）的新闻直接送达你的收件箱。"]}),`
`,(0,t.jsxs)(r.h2,{id:"向后不兼容的变更",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#向后不兼容的变更",children:"#"}),"向后不兼容的变更"]}),`
`,(0,t.jsx)(r.p,{children:"我们尽力避免对现有功能进行可能会意外影响你的 Home Assistant 安装的更改。遗憾的是，有时这不可避免。"}),`
`,(0,t.jsx)(r.p,{children:"我们始终确保将这些变更记录在案，以便让你尽可能轻松地完成过渡。本版本包含以下向后不兼容的变更："}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"Ecovacs"}),`
`,(0,t.jsx)(r.p,{children:"吸尘器实体上用于表示主刷、边刷和滤网寿命的属性已被弃用，现已被移除。这些属性已被专用的传感器实体所取代。"}),`
`,(0,t.jsxs)(r.p,{children:["(",(0,t.jsx)(r.a,{href:"https://github.com/gjohansson-ST",rel:"noopener noreferrer",target:"_blank",children:"@gjohansson-ST"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/134492",rel:"noopener noreferrer",target:"_blank",children:"#134492"}),") (",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/ecovacs.html",children:"文档"}),")"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"Home Connect"}),`
`,(0,t.jsx)(r.p,{children:"由于 API 不再报告功率设置，某些设备可能会失去其功率实体。"}),`
`,(0,t.jsxs)(r.p,{children:["(",(0,t.jsx)(r.a,{href:"https://github.com/Diegorro98",rel:"noopener noreferrer",target:"_blank",children:"@Diegorro98"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/135930",rel:"noopener noreferrer",target:"_blank",children:"#135930"}),") (",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/home_connect.html",children:"文档"}),")"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"IMGW-PIB"}),`
`,(0,t.jsx)(r.p,{children:"部分水文数据已无法通过 IMGW-PIB API 提供给 Home Assistant 用户，因此以下实体已被移除："}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.code,{children:"flood alarm"})," 二进制传感器"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.code,{children:"flood alarm level"})," 传感器"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.code,{children:"flood warning"})," 二进制传感器"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.code,{children:"flood warning level"})," 传感器"]}),`
`]}),`
`,(0,t.jsxs)(r.p,{children:["(",(0,t.jsx)(r.a,{href:"https://github.com/bieniu",rel:"noopener noreferrer",target:"_blank",children:"@bieniu"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/134668",rel:"noopener noreferrer",target:"_blank",children:"#134668"}),") (",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/imgw_pib.html",children:"文档"}),")"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"KNX"}),`
`,(0,t.jsx)(r.p,{children:'集成设置中的"State Updater"选项现在可以按预期工作了。此前，该选项未被正确应用。'}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:["禁用时：KNX 只会在连接建立时读取一次 ",(0,t.jsx)(r.code,{children:"state_address"}),"。"]}),`
`,(0,t.jsxs)(r.li,{children:["启用时：如果 ",(0,t.jsx)(r.code,{children:"state_address"})," 超过一小时未收到值，KNX 也会对其进行读取。"]}),`
`]}),`
`,(0,t.jsx)(r.p,{children:"请检查你的集成设置，确保该选项已按照你的偏好进行配置。"}),`
`,(0,t.jsxs)(r.p,{children:["(",(0,t.jsx)(r.a,{href:"https://github.com/farmio",rel:"noopener noreferrer",target:"_blank",children:"@farmio"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/135611",rel:"noopener noreferrer",target:"_blank",children:"#135611"}),") (",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/knx.html",children:"文档"}),")"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"Litter-Robot"}),`
`,(0,t.jsx)(r.p,{children:"从 Litter-Robot 吸尘器实体中移除 extra_state_attributes。这些属性此前已被迁移到传感器中。"}),`
`,(0,t.jsxs)(r.p,{children:["(",(0,t.jsx)(r.a,{href:"https://github.com/natekspencer",rel:"noopener noreferrer",target:"_blank",children:"@natekspencer"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/136196",rel:"noopener noreferrer",target:"_blank",children:"#136196"}),") (",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/litterrobot.html",children:"文档"}),")"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"MQTT"}),`
`,(0,t.jsxs)(r.p,{children:["要更改 MQTT broker 设置，你需要启动一次重新配置。当选择 ",(0,t.jsx)(r.code,{children:"CONFIGURE"}),' 时，MQTT 会显示一个"MQTT 设置"页面，其中包含订阅和发布工具。',(0,t.jsx)(r.code,{children:"Re-configure MQTT"})," 按钮将被一个 ",(0,t.jsx)(r.code,{children:"MQTT options"})," 页面所取代。"]}),`
`,(0,t.jsx)(r.p,{children:"重新配置选项将仅在 MQTT 集成条目的上下文菜单中可用。"}),`
`,(0,t.jsxs)(r.p,{children:["(",(0,t.jsx)(r.a,{href:"https://github.com/jbouwh",rel:"noopener noreferrer",target:"_blank",children:"@jbouwh"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/133342",rel:"noopener noreferrer",target:"_blank",children:"#133342"}),") (",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/mqtt.html",children:"文档"}),")"]}),`
`,(0,t.jsxs)(r.p,{children:["MQTT 发布动作不再支持 ",(0,t.jsx)(r.code,{children:"topic_template"})," 和 ",(0,t.jsx)(r.code,{children:"payload_template"})," 属性。取而代之，只应使用 ",(0,t.jsx)(r.code,{children:"topic"})," 和 ",(0,t.jsx)(r.code,{children:"payload"}),"。在自动化和脚本中，用户默认可以使用模板。当检测到使用了已弃用的动作选项时，用户会通过修复流程收到更新其自动化和脚本的指引。"]}),`
`,(0,t.jsxs)(r.p,{children:["(",(0,t.jsx)(r.a,{href:"https://github.com/jbouwh",rel:"noopener noreferrer",target:"_blank",children:"@jbouwh"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/134056",rel:"noopener noreferrer",target:"_blank",children:"#134056"}),") (",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/mqtt.html",children:"文档"}),")"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"Pentair ScreenLogic"}),`
`,(0,t.jsx)(r.p,{children:"从 ScreenLogic 枚举派生的原始状态现在为小写，而不是首字母大写（Title Case）。此变更影响："}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:[`pH/ORP 投药状态传感器实体：
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.code,{children:"Dosing"})," -> ",(0,t.jsx)(r.code,{children:"dosing"})]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.code,{children:"Mixing"})," -> ",(0,t.jsx)(r.code,{children:"mixing"})]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.code,{children:"Monitoring"})," -> ",(0,t.jsx)(r.code,{children:"monitoring"})]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:["ScreenLogic 气候实体的 ",(0,t.jsx)(r.code,{children:"preset_mode"}),` 状态属性，其中原始状态还将下划线替换为空格，并移除了所有标点符号。
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.code,{children:"Solar"})," -> ",(0,t.jsx)(r.code,{children:"solar"})]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.code,{children:"Solar Preferred"})," -> ",(0,t.jsx)(r.code,{children:"solar_preferred"})]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.code,{children:"Heater"})," -> ",(0,t.jsx)(r.code,{children:"heater"})]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.code,{children:"Don't Change"})," -> ",(0,t.jsx)(r.code,{children:"dont_change"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsx)(r.p,{children:"这些变更是为了支持为基于文本的实体状态添加翻译键。你应将所有对上述状态/preset_modes 的引用更新为新的小写版本。"}),`
`,(0,t.jsxs)(r.p,{children:["(",(0,t.jsx)(r.a,{href:"https://github.com/dieselrabbit",rel:"noopener noreferrer",target:"_blank",children:"@dieselrabbit"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/133866",rel:"noopener noreferrer",target:"_blank",children:"#133866"}),") (",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/screenlogic.html",children:"文档"}),")"]}),`
`]}),`
`,(0,t.jsxs)(r.p,{children:["如果你是一名自定义集成开发者，想了解适用于你的集成的变更和新功能：请务必关注我们的",(0,t.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/",rel:"noopener noreferrer",target:"_blank",children:"开发者博客"}),"。以下是本版本中最值得关注的变更："]}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2025/01/31/energy-distance-units/",rel:"noopener noreferrer",target:"_blank",children:"Energy by distance units"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2025/01/15/service-info",rel:"noopener noreferrer",target:"_blank",children:"Relocate dhcp/ssdp/usb/zeroconf ServiceInfo models"})}),`
`]}),`
`,(0,t.jsxs)(r.h2,{id:"所有变更",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#所有变更",children:"#"}),"所有变更"]}),`
`,(0,t.jsxs)(r.p,{children:["当然，本版本还包含更多内容。你可以在这里找到所有变更的列表：",(0,t.jsx)(r.a,{href:"/home-assistant/changelogs/core-2025.2.html",children:"Home Assistant Core 2025.2 完整更新日志"})]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...s.R(),...e.components};return r?(0,t.jsx)(r,{...e,children:(0,t.jsx)(h,{...e})}):h(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2025-02-05-release-20252.md"]={toc:[{id:"持续改进备份功能",text:"持续改进备份功能",depth:2},{id:"未加密的备份",text:"未加密的备份",depth:3},{id:"可以为特定位置关闭加密",text:"可以为特定位置关闭加密",depth:4},{id:"下载未加密的备份",text:"下载未加密的备份",depth:4},{id:"自定义备份时间",text:"自定义备份时间",depth:3},{id:"按高级计划进行备份",text:"按高级计划进行备份",depth:3},{id:"重新引入更新时的备份开关",text:"重新引入更新时的备份开关",depth:3},{id:"更新-home-assistant-时进行备份",text:"更新 Home Assistant 时进行备份",depth:4},{id:"更新附加组件时进行备份",text:"更新附加组件时进行备份",depth:4},{id:"改进的备份文件名",text:"改进的备份文件名",depth:3},{id:"新位置",text:"新位置",depth:3},{id:"语音",text:"语音",depth:2},{id:"home-assistant-将能够拨打你的模拟电话来告知消息",text:"Home Assistant 将能够拨打你的模拟电话来告知消息",depth:3},{id:"新的广播意图",text:"新的广播意图",depth:3},{id:"为恒温器设置温度",text:"为恒温器设置温度",depth:3},{id:"llm-与日历的结合",text:"LLM 与日历的结合",depth:3},{id:"默认对话代理与其基于-llm-的后备代理之间共享历史记录",text:"默认对话代理与其基于 LLM 的后备代理之间共享历史记录",depth:3},{id:"model-context-protocol",text:"Model Context Protocol",depth:3},{id:"集成",text:"集成",depth:2},{id:"新集成",text:"新集成",depth:3},{id:"现有集成的显著改进",text:"现有集成的显著改进",depth:3},{id:"现在可以通过用户界面进行设置",text:"现在可以通过用户界面进行设置",depth:3},{id:"其他值得关注的变更",text:"其他值得关注的变更",depth:2},{id:"蓝牙配置面板",text:"蓝牙配置面板",depth:2},{id:"为图表的未来做准备",text:"为图表的未来做准备",depth:2},{id:"补丁版本",text:"补丁版本",depth:2},{id:"202521---2月7日",text:"2025.2.1 - 2月7日",depth:3},{id:"202522---2月10日",text:"2025.2.2 - 2月10日",depth:3},{id:"202523---2月12日",text:"2025.2.3 - 2月12日",depth:3},{id:"202524---2月14日",text:"2025.2.4 - 2月14日",depth:3},{id:"202525---2月21日",text:"2025.2.5 - 2月21日",depth:3},{id:"需要帮助加入社区吧",text:"需要帮助？加入社区吧！",depth:2},{id:"向后不兼容的变更",text:"向后不兼容的变更",depth:2},{id:"所有变更",text:"所有变更",depth:2}],title:"2025.2: Iterating on backups",headingTitle:"2025.2: Iterating on backups",frontmatter:{title:"2025.2: Iterating on backups",description:"大量备份功能，包括可将 Google Drive 和 Microsoft OneDrive 用作备份位置！语音现在可以广播消息并控制您的恒温器。还有更多精彩内容！ 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"大量备份功能，包括可将 Google Drive 和 Microsoft OneDrive 用作备份位置！语音现在可以广播消息并控制您的恒温器。还有更多精彩内容！ 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},n.d(r,{},{default:o})}}]);