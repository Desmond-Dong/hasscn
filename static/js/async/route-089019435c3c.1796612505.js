"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["m5o"],{VNr(e,r,n){n.N(r);var s=n.r("X1"),t=n.r("l"),i=n.r("A");function o(e){let r={a:"a",br:"br",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",hr:"hr",img:"img",li:"li","lite-youtube":"lite-youtube",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...t.R(),...e.components},n=r["lite-youtube"];return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(r.h1,{id:"20255两百万用户越来越好",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#20255两百万用户越来越好",children:"#"}),"2025.5：两百万用户，越来越好"]}),`
`,(0,s.jsx)(r.p,{children:(0,s.jsx)(n,{videoid:"kfu_3Fm0wDw",videotitle:"Home Assistant 2025.5 Release Party"})}),`
`,(0,s.jsx)(r.p,{children:"Home Assistant 2025.5！🎉"}),`
`,(0,s.jsx)(r.p,{children:"又到了五月版发布的时候，我们有很多内容要聊！但在此之前，我想先快速提一下上个月你可能错过的几件事……"}),`
`,(0,s.jsxs)(r.p,{children:["我们最近举办了 State of the Open Home 活动——这是一场",(0,s.jsx)(r.a,{href:"https://www.youtube.com/watch?v=o4Vctz1_KYE",rel:"noopener noreferrer",target:"_blank",children:"直播节目"}),"，我们在其中讨论了 ",(0,s.jsx)(r.a,{href:"https://www.openhomefoundation.org/",rel:"noopener noreferrer",target:"_blank",children:"Open Home Foundation"})," 及其项目（包括 Home Assistant）的现状和未来愿景。在这次活动中，我们不仅公布了未来一年的路线图，还庆祝了一个了不起的里程碑："]}),`
`,(0,s.jsxs)(r.p,{children:["Home Assistant 全球",(0,s.jsx)(r.strong,{children:"活跃安装量达到 2,000,000"}),"！🎉"]}),`
`,(0,s.jsx)(r.p,{children:(0,s.jsx)(r.a,{href:"/home-assistant/blog/2025-04-16-state-of-the-open-home-recap/index.html",children:"在这篇总结性博文中阅读更多关于 State of the Open Home 的内容"})}),`
`,(0,s.jsxs)(r.p,{children:["一个由 200 万家庭组成的社区值得庆祝！我们将在 ",(0,s.jsx)(r.strong,{children:"2025 年 5 月 24 日"}),"的 ",(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"https://lu.ma/haday2025",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Community Day"})})," 上以线下相聚的方式来庆祝；",(0,s.jsx)(r.strong,{children:"全球各地"}),"正在组织",(0,s.jsx)(r.strong,{children:"超过五十场！"}),"聚会。想了解更多？想参加聚会？甚至想自己办一场？"]}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.a,{href:"/home-assistant/blog/2025-04-24-community-day/index.html",children:"查看 Home Assistant Community Day 2025 博文"}),"了解更多信息！"]}),`
`,(0,s.jsx)(r.p,{children:"好了，说回五月版，说实话，我太喜欢这个版本了！它充满了各种质量与体验上的改进，我相信你一定会喜欢。🥰"}),`
`,(0,s.jsxs)(r.p,{children:["对优秀备份系统的追求在本版本中仍在继续，带来了一长串改进，其中最引人注目的是可以为每个备份位置设置保留策略！",(0,s.jsx)(r.a,{href:"https://nabucasa.com",rel:"noopener noreferrer",target:"_blank",children:"Nabu Casa"})," 还带来了大量新的文本转语音语音变体 🗣️ ",(0,s.jsx)(r.a,{href:"https://www.nabucasa.com/config/tts/",rel:"noopener noreferrer",target:"_blank",children:"包含在你的 Home Assistant Link 订阅中"}),"（前身为 Home Assistant Cloud），让你的播报听起来可以悲伤或快乐！"]}),`
`,(0,s.jsx)(r.p,{children:"但是……还有更多！Z-Wave 获得了 Long Range 支持 📶，你现在可以直接在自动化 UI 中复制粘贴 YAML 自动化片段，新增了一个用于监控 Home Assistant 设备发现过程的工具，还有——我个人最喜欢的——在 UI 中任意位置选择实体时的改进体验。🤩"}),`
`,(0,s.jsx)(r.p,{children:"祝您使用愉快！"}),`
`,(0,s.jsx)(r.p,{children:"../Frenck"}),`
`,`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"#another-iteration-of-the-backup-system",children:"备份系统的又一次迭代"}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#per-location-backup-retention-policy-settings",children:"按位置设置备份保留策略"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#backup-before-upgrading-the-home-assistant-operating-system",children:"升级 Home Assistant Operating System 前进行备份"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#set-the-default-backup-preference-for-upgrades",children:"为升级设置默认备份偏好"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#waiting-for-the-backup-to-finish-on-restarts",children:"重启时等待备份完成"})}),`
`]}),`
`]}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#lots-of-new-text-to-speech-voice-variants-for-home-assistant-link-subscribers",children:"为 Home Assistant Link 订阅者提供大量新的文本转语音语音变体"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#picking-entities",children:"选择实体"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#z-wave-long-range-support-and-improved-smart-start",children:"Z-Wave Long Range 支持和改进的 Smart Start"})}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"#integrations",children:"集成"}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#new-integrations",children:"新集成"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#noteworthy-improvements-to-existing-integrations",children:"现有集成的显著改进"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#integration-quality-scale-achievements",children:"集成质量分级成就"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#now-available-to-set-up-from-the-ui",children:"现在可以从 UI 设置"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#farewell-to-the-following",children:"告别以下集成"})}),`
`]}),`
`]}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#other-noteworthy-changes",children:"其他值得注意的变化"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#badges-on-the-dashboard-can-now-be-wrapped-or-scrolled",children:"仪表盘上的徽章现在可以换行或滚动显示"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#improved-ui-experience-when-using-templates-in-automations--scripts",children:"在自动化和脚本中使用模板时改进的 UI 体验"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#pasting-automations-and-scripts-yaml-directly-into-the-ui",children:"直接将自动化和脚本 YAML 粘贴到 UI 中"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#discover-what-home-assistant-is-discovering",children:"了解 Home Assistant 正在发现什么"})}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"#patch-releases",children:"补丁版本"}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#202551---may-9",children:"2025.5.1 - 5 月 9 日"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#202552---may-16",children:"2025.5.2 - 5 月 16 日"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#202553---may-23",children:"2025.5.3 - 5 月 23 日"})}),`
`]}),`
`]}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#need-help-join-the-community",children:"需要帮助？加入社区！"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#backward-incompatible-changes",children:"不向后兼容的变更"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#all-changes",children:"所有变更"})}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"备份系统的又一次迭代",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#备份系统的又一次迭代",children:"#"}),"备份系统的又一次迭代"]}),`
`,(0,s.jsxs)(r.p,{children:["在",(0,s.jsx)(r.a,{href:"/home-assistant/blog/2025-01-03-release-20251/index.html#overhaul-of-the-backup-system",children:"一月版"}),"中，我们对备份系统进行了首次大修。在",(0,s.jsx)(r.a,{href:"/home-assistant/blog/2025-02-05-release-20252/index.html#iterating-on-backups",children:"二月版"}),"中，我们根据你的反馈进行了一次迭代。而在本版本中，我们投入了更多时间来进一步迭代和改进备份功能。"]}),`
`,(0,s.jsx)(r.p,{children:"让我们深入了解吧！"}),`
`,(0,s.jsxs)(r.h3,{id:"按位置设置备份保留策略",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按位置设置备份保留策略",children:"#"}),"按位置设置备份保留策略"]}),`
`,(0,s.jsx)(r.p,{children:"本版本增加了一个呼声很高的功能：可以为每个备份位置设置备份保留策略。如果你在 Home Assistant 中配置了多个备份位置，这尤其有用。"}),`
`,(0,s.jsx)(r.img,{className:"no-shadow",alt:"Screenshot showing the backup retention policy settings for the Microsoft OneDrive integration.",src:"/home-assistant/images/blog/2025-05/backups-retention-per-location.png"}),`
`,(0,s.jsx)(r.p,{children:"可能你的某个备份位置比另一个有更多存储空间，或者你想在一个位置保留比另一个更多的备份。例如，也许你的 Google Drive 只有存储最近 3 个备份的空间，但你想在本地 NAS 服务器上保留 25 个备份。"}),`
`,(0,s.jsxs)(r.h3,{id:"升级-home-assistant-operating-system-前进行备份",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#升级-home-assistant-operating-system-前进行备份",children:"#"}),"升级 Home Assistant Operating System 前进行备份"]}),`
`,(0,s.jsx)(r.p,{children:"更新 Home Assistant Operating System 就像点击一个按钮一样简单。虽然升级过程有失败时的回退机制，但在开始升级之前，在多个位置保留最近的备份始终是个好主意。"}),`
`,(0,s.jsx)(r.p,{children:"为了帮助你做到这一点，Home Assistant Operating System 的更新对话框现在包含了在开始升级过程之前创建备份的选项。选择此项将按照与自动备份相同的设置创建备份（如果你尚未配置自动备份，则只会备份你的设置、历史记录和附加组件），并在开始升级之前将其上传到所有已启用的备份位置。"}),`
`,(0,s.jsx)(r.img,{className:"no-shadow",alt:"Screenshot showing the Home Assistant Operating System update dialog, which has a new toggle that asks you if you want to backup before upgrading.",src:"/home-assistant/images/blog/2025-05/backup-before-upgrade-home-assistant-operating-system.png"}),`
`,(0,s.jsx)(r.p,{children:"这样，即使在操作系统升级的安全保障之外出现了问题，你也可以确保在升级前拥有系统的备份。"}),`
`,(0,s.jsxs)(r.h3,{id:"为升级设置默认备份偏好",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为升级设置默认备份偏好",children:"#"}),"为升级设置默认备份偏好"]}),`
`,(0,s.jsx)(r.p,{children:"上述升级前备份的选项很棒，但对于升级前创建备份开关的反馈却褒贬不一。有些人希望每次升级前都备份，而另一些人则依赖定时备份，不希望在升级 Home Assistant 的任何部分时都被备份过程打扰。"}),`
`,(0,s.jsx)(r.p,{children:"为了兼顾两类用户，我们在备份设置页面中添加了一个新设置，用于设置升级前备份开关的默认行为。"}),`
`,(0,s.jsx)(r.img,{className:"no-shadow",alt:"Screenshot showing the backup before upgrade toggle preference in the backup settings.",src:"/home-assistant/images/blog/2025-05/backups-select-preference-backup-before-update.png"}),`
`,(0,s.jsx)(r.p,{children:'当你将该选项设置为"升级前备份"时，开关将默认启用，否则默认禁用。还有一个附加选项可以为附加组件设置此行为，你可以根据自己的喜好进行调整。'}),`
`,(0,s.jsxs)(r.h3,{id:"重启时等待备份完成",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重启时等待备份完成",children:"#"}),"重启时等待备份完成"]}),`
`,(0,s.jsx)(r.p,{children:"另一个小而重要的改进是：如果你在备份进行中发起 Home Assistant 重启，系统将等待备份完成后再重启。"}),`
`,(0,s.jsx)(r.img,{className:"no-shadow",alt:"Screenshot showing Home Assistant waiting for backup to finish before restarting.",src:"/home-assistant/images/blog/2025-05/backups-prevents-restart-when-in-progress.png"}),`
`,(0,s.jsx)(r.p,{children:"这避免了备份进行中却因重启 Home Assistant 而中断进程的意外情况。"}),`
`,(0,s.jsxs)(r.h2,{id:"为-home-assistant-link-订阅者提供大量新的文本转语音语音变体",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为-home-assistant-link-订阅者提供大量新的文本转语音语音变体",children:"#"}),"为 Home Assistant Link 订阅者提供大量新的文本转语音语音变体"]}),`
`,(0,s.jsxs)(r.p,{children:["如果你订阅了 ",(0,s.jsx)(r.a,{href:"https://www.nabucasa.com",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Link"}),"，你不仅可以获得",(0,s.jsx)(r.a,{href:"https://www.nabucasa.com/config/backups/",rel:"noopener noreferrer",target:"_blank",children:"包含在内的备份存储"}),"，还可以使用目前最快速、最精准的",(0,s.jsx)(r.a,{href:"https://www.nabucasa.com/config/tts/",rel:"noopener noreferrer",target:"_blank",children:"文本转语音"}),"服务。如果你还没有尝试过，现在正是注册 30 天试用版的绝佳时机！"]}),`
`,(0,s.jsx)(r.p,{children:'本版本扩展了本已数量惊人的文本转语音语音，现在还包含了语音变体和风格。这意味着你现在可以在不同的语音风格和语调之间进行选择，例如"友好"、"愤怒"、"悲伤"、"耳语"等，让你可以根据情境的心情和语境自定义播报。'}),`
`,(0,s.jsx)(r.img,{className:"no-shadow",alt:"Screenshot showing a glimpse of the new voice variants for available for Home Assistant Link subscribers.",src:"/home-assistant/images/blog/2025-05/new-voice-variants-for-home-assistant-cloud.png"}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.br,{}),(0,s.jsx)(r.br,{})]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"新语音选项概览"}),`
`,(0,s.jsx)(r.p,{children:"我们大幅扩展了语音选择，一些语言的可用选项大幅增加："}),`














































































































`,(0,s.jsxs)(r.table,{children:[(0,s.jsx)(r.thead,{children:(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.th,{children:"语言"}),(0,s.jsx)(r.th,{children:"原有选项"}),(0,s.jsx)(r.th,{children:"新增选项"})]})}),(0,s.jsxs)(r.tbody,{children:[(0,s.jsxs)(r.tr,{children:[(0,s.jsxs)(r.td,{children:["阿萨姆语（印度）",(0,s.jsx)(r.strong,{children:"新增"})]}),(0,s.jsx)(r.td,{children:"0"}),(0,s.jsx)(r.td,{children:"2"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"德语（德国）"}),(0,s.jsx)(r.td,{children:"15"}),(0,s.jsx)(r.td,{children:"17"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"英语（英国）"}),(0,s.jsx)(r.td,{children:"14"}),(0,s.jsx)(r.td,{children:"20"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"英语（印度）"}),(0,s.jsx)(r.td,{children:"2"}),(0,s.jsx)(r.td,{children:"13"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"英语（美国）"}),(0,s.jsx)(r.td,{children:"25"}),(0,s.jsx)(r.td,{children:"132"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"西班牙语（西班牙）"}),(0,s.jsx)(r.td,{children:"15"}),(0,s.jsx)(r.td,{children:"18"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"西班牙语（墨西哥）"}),(0,s.jsx)(r.td,{children:"15"}),(0,s.jsx)(r.td,{children:"23"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"法语（加拿大）"}),(0,s.jsx)(r.td,{children:"3"}),(0,s.jsx)(r.td,{children:"4"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"法语（法国）"}),(0,s.jsx)(r.td,{children:"14"}),(0,s.jsx)(r.td,{children:"22"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"印地语（印度）"}),(0,s.jsx)(r.td,{children:"2"}),(0,s.jsx)(r.td,{children:"12"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"意大利语（意大利）"}),(0,s.jsx)(r.td,{children:"15"}),(0,s.jsx)(r.td,{children:"24"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsxs)(r.td,{children:["因纽特语（加拿大原住民音节文字，加拿大）",(0,s.jsx)(r.strong,{children:"新增"})]}),(0,s.jsx)(r.td,{children:"0"}),(0,s.jsx)(r.td,{children:"2"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsxs)(r.td,{children:["因纽特语（拉丁字母，加拿大）",(0,s.jsx)(r.strong,{children:"新增"})]}),(0,s.jsx)(r.td,{children:"0"}),(0,s.jsx)(r.td,{children:"2"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"日语（日本）"}),(0,s.jsx)(r.td,{children:"7"}),(0,s.jsx)(r.td,{children:"10"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"韩语（韩国）"}),(0,s.jsx)(r.td,{children:"8"}),(0,s.jsx)(r.td,{children:"10"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsxs)(r.td,{children:["奥里亚语（印度）",(0,s.jsx)(r.strong,{children:"新增"})]}),(0,s.jsx)(r.td,{children:"0"}),(0,s.jsx)(r.td,{children:"2"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsxs)(r.td,{children:["旁遮普语（印度）",(0,s.jsx)(r.strong,{children:"新增"})]}),(0,s.jsx)(r.td,{children:"0"}),(0,s.jsx)(r.td,{children:"2"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"葡萄牙语（巴西）"}),(0,s.jsx)(r.td,{children:"15"}),(0,s.jsx)(r.td,{children:"17"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsxs)(r.td,{children:["塞尔维亚语（拉丁字母，塞尔维亚）",(0,s.jsx)(r.strong,{children:"新增"})]}),(0,s.jsx)(r.td,{children:"0"}),(0,s.jsx)(r.td,{children:"2"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"中文（中国）"}),(0,s.jsx)(r.td,{children:"21"}),(0,s.jsx)(r.td,{children:"142"})]})]})]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"选择实体",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择实体",children:"#"}),"选择实体"]}),`
`,(0,s.jsx)(r.p,{children:"我们正在努力改进 UI 中所显示内容的上下文信息。这是为了确保无论你在 Home Assistant 界面的哪个位置，都能始终清楚自己正在查看的是哪个设备或实体。"}),`
`,(0,s.jsx)(r.p,{children:"在上一个版本中，我们已经对此做了一个小而值得注意的改动。我们在实体信息对话框中添加了设备和区域信息，让你始终能确切知道自己正在查看哪个实体。"}),`
`,(0,s.jsx)(r.p,{children:"在本版本中，我们改进了 UI 中实体选择器所提供的上下文信息。这是你在卡片、自动化或脚本中选择实体时看到的下拉菜单。这个选择器现在也会显示设备名称和区域名称了！"}),`
`,(0,s.jsx)(r.img,{className:"no-shadow",alt:"Screenshot showing the new entity pickers, providing more context and improves search capabilities.",src:"/home-assistant/images/blog/2025-05/improved-entity-picker.png"}),`
`,(0,s.jsx)(r.p,{children:"这一改进逐步消除了你手动重命名实体或设备以包含位置信息的需要——让你获得更好的开箱即用体验，减少设置工作。"}),`
`,(0,s.jsx)(r.p,{children:"不仅选择器的外观得到了改进，搜索功能也进行了彻底重构！🔎 得益于更智能的搜索算法以及匹配过程中加入的更多上下文信息，现在找到你想要的实体会容易得多。"}),`
`,(0,s.jsxs)(i.P,{type:"tip",title:"Tip",children:[(0,s.jsxs)(r.p,{children:[`
`,(0,s.jsx)(r.strong,{children:"你可能注意到选择器中不再显示实体 ID 了！"})]}),(0,s.jsxs)(r.p,{children:["我们认为现在已经到了你可以完全依赖 UI 的阶段，实体 ID 已不再必要。不过，如果你",(0,s.jsx)(r.strong,{children:"确实希望"}),"在这个下拉菜单中看到实体 ID，",(0,s.jsx)(r.strong,{children:"你可以在个人资料设置中启用它"}),"。"]}),(0,s.jsx)(r.img,{className:"no-shadow",alt:"Screenshot showing the improved entity picker with the show entity ID in entity picker option enabled in my user profile.",src:"/home-assistant/images/blog/2025-05/improved-entity-picker-with-entity-ids.png"}),(0,s.jsxs)(r.p,{children:["操作方法：点击 Home Assistant UI 左下角的个人头像，然后在 ",(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/profile/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/profile.svg",alt:"Open User settings in your Home Assistant instance."})})," 下启用 ",(0,s.jsx)(r.strong,{children:"Display entity IDs in picker"})," 选项。"]}),(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/profile/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/profile.svg",alt:"Open your profile in your Home Assistant instance."})})]}),`
`,(0,s.jsxs)(r.h2,{id:"z-wave-long-range-支持和改进的-smart-start",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#z-wave-long-range-支持和改进的-smart-start",children:"#"}),"Z-Wave Long Range 支持和改进的 Smart Start"]}),`
`,(0,s.jsxs)(r.p,{children:["本版本中，我们为 Z-Wave 集成和体验提供了相当多的增强。我们的商业合作伙伴 ",(0,s.jsx)(r.a,{href:"https://nabucasa.com",rel:"noopener noreferrer",target:"_blank",children:"Nabu Casa"})," 正在开发一个不算秘密的 Z-Wave 天线，我们希望通过提供最佳的用户体验来确保 Home Assistant 为此做好准备。"]}),`
`,(0,s.jsx)(r.p,{children:"本版本中，我们改进了设置新 Z-Wave 设备的整个体验，包括改进了通过扫描 Smart Start 二维码来设置新 Z-Wave 设备的支持。"}),`
`,(0,s.jsxs)(r.p,{children:["Z-Wave Smart Start 二维码扫描现在可以在我们的",(0,s.jsx)(r.a,{href:"https://companion.home-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"移动伴侣应用"}),"中原生运行，消除了浏览器的限制。添加的设备会立即在 Home Assistant 中可见，即使设备尚未通电。一旦设备通电或重启，它将自动添加到你的 Z-Wave 网络中。"]}),`
`,(0,s.jsx)(r.p,{children:"本版本最令人兴奋的部分是增加了 Z-Wave Long Range 支持。这是一项新的 Z-Wave 技术，允许设备在比传统 Z-Wave 设备更远的距离上通信。如果你有某个需要放置在很远位置的特定设备，例如车道尽头大门或邮箱上的门磁传感器，这将特别有用。"}),`
`,(0,s.jsxs)(r.p,{className:"img",children:[`
`,(0,s.jsx)(r.img,{alt:"Screenshot showing adding a Z-Wave device with Long Range support.",src:"/home-assistant/images/blog/2025-05/zwave-long-range.png"}),`
你可以选择将 Z-Wave 设备添加到现有的网状网络中，还是使用 Long Range 直接连接。
`]}),`
`,(0,s.jsx)(r.p,{children:"扫描支持 Long Range 的设备的二维码后，你可以选择将其添加到现有网状网络中，或使用 Long Range 直接连接。两者各有利弊，大多数设备建议使用网状网络，但如果你的设备需要放置在很远的位置，Long Range 可能是更好的选择。"}),`
`,(0,s.jsxs)(r.h2,{id:"集成",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成",children:"#"}),"集成"]}),`
`,(0,s.jsx)(r.p,{children:"感谢我们的社区紧跟新集成 集成 的步伐以及对现有集成的改进！你们都太棒了 🥰"}),`
`,(0,s.jsxs)(r.h3,{id:"新集成",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#新集成",children:"#"}),"新集成"]}),`
`,(0,s.jsx)(r.p,{children:"我们欢迎本版本中的以下新集成："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/aws_s3",children:"AWS S3"})}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/tomasbedrich",rel:"noopener noreferrer",target:"_blank",children:"@tomasbedrich"}),` 添加
使用 `,(0,s.jsx)(r.a,{href:"https://aws.amazon.com/s3/",rel:"noopener noreferrer",target:"_blank",children:"Amazon S3 storage"})," 存储桶作为 Home Assistant 备份的备份位置。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/imeon_inverter",children:"Imeon Inverter"})}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/Imeon-Energy",rel:"noopener noreferrer",target:"_blank",children:"@Imeon-Energy"}),` 添加
集成你的 `,(0,s.jsx)(r.a,{href:"https://imeon-energy.com/",rel:"noopener noreferrer",target:"_blank",children:"Imeon"})," 逆变器，让你可以在[能源仪表盘]中监控家用电池和太阳能使用情况。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/miele",children:"Miele"})}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/astrandb",rel:"noopener noreferrer",target:"_blank",children:"@astrandb"}),` 添加
监控和控制你的 `,(0,s.jsx)(r.a,{href:"https://www.miele.com/",rel:"noopener noreferrer",target:"_blank",children:"Miele home appliances"}),"，包括洗衣机、烘干机、洗碗机等！"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/ntfy",children:"ntfy"})}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/tr4nt0r",rel:"noopener noreferrer",target:"_blank",children:"@tr4nt0r"}),` 添加
与 `,(0,s.jsx)(r.a,{href:"https://ntfy.sh/",rel:"noopener noreferrer",target:"_blank",children:"ntfy.sh"})," 集成，这是一个基于 HTTP 的简单发布-订阅通知服务，允许你向手机或桌面发送通知。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/rehlko",children:"Rehlko"})}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/PeteRager",rel:"noopener noreferrer",target:"_blank",children:"@PeteRager"}),` 添加
监控你的 Rehlko（前身为 Kohler Energy Management）支持的 `,(0,s.jsx)(r.a,{href:"https://www.kohlerhomeenergy.rehlko.com/kohler-energy-management-app",rel:"noopener noreferrer",target:"_blank",children:"Kohler generator"})," 的状态。"]}),`
`]}),`
`,(0,s.jsx)(r.p,{children:"本版本还有新的虚拟集成。虚拟集成是由其他（现有）集成处理的存根，用于帮助提高可发现性。以下是新增的："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/balay",children:"Balay"})}),"，由 ",(0,s.jsx)(r.a,{href:"/integrations/home_connect",children:"Home Connect"})," 提供，由 ",(0,s.jsx)(r.a,{href:"https://github.com/Diegorro98",rel:"noopener noreferrer",target:"_blank",children:"@Diegorro98"})," 添加"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/constructa",children:"Constructa"})}),"，由 ",(0,s.jsx)(r.a,{href:"/integrations/home_connect",children:"Home Connect"})," 提供，由 ",(0,s.jsx)(r.a,{href:"https://github.com/Diegorro98",rel:"noopener noreferrer",target:"_blank",children:"@Diegorro98"})," 添加"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/gaggenau",children:"Gaggenau"})}),"，由 ",(0,s.jsx)(r.a,{href:"/integrations/home_connect",children:"Home Connect"})," 提供，由 ",(0,s.jsx)(r.a,{href:"https://github.com/Diegorro98",rel:"noopener noreferrer",target:"_blank",children:"@Diegorro98"})," 添加"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/google_gemini",children:"Google Gemini"})}),"，由 ",(0,s.jsx)(r.a,{href:"/integrations/google_generative_ai_conversation",children:"Google Generative AI"})," 提供，由 ",(0,s.jsx)(r.a,{href:"https://github.com/tronikos",rel:"noopener noreferrer",target:"_blank",children:"@tronikos"})," 添加"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/maytag",children:"Maytag"})}),"，由 ",(0,s.jsx)(r.a,{href:"/integrations/whirlpool",children:"Whirlpool"})," 提供，由 ",(0,s.jsx)(r.a,{href:"https://github.com/abmantis",rel:"noopener noreferrer",target:"_blank",children:"@abmantis"})," 添加"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/national_grid_us",children:"National Grid US"})}),"，由 ",(0,s.jsx)(r.a,{href:"/integrations/opower",children:"Opower"})," 提供，由 ",(0,s.jsx)(r.a,{href:"https://github.com/tronikos",rel:"noopener noreferrer",target:"_blank",children:"@tronikos"})," 添加"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/neff",children:"Neff"})}),"，由 ",(0,s.jsx)(r.a,{href:"/integrations/home_connect",children:"Home Connect"})," 提供，由 ",(0,s.jsx)(r.a,{href:"https://github.com/Diegorro98",rel:"noopener noreferrer",target:"_blank",children:"@Diegorro98"})," 添加"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/pitsos",children:"Pitsos"})}),"，由 ",(0,s.jsx)(r.a,{href:"/integrations/home_connect",children:"Home Connect"})," 提供，由 ",(0,s.jsx)(r.a,{href:"https://github.com/Diegorro98",rel:"noopener noreferrer",target:"_blank",children:"@Diegorro98"})," 添加"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/profilo",children:"Profilo"})}),"，由 ",(0,s.jsx)(r.a,{href:"/integrations/home_connect",children:"Home Connect"})," 提供，由 ",(0,s.jsx)(r.a,{href:"https://github.com/Diegorro98",rel:"noopener noreferrer",target:"_blank",children:"@Diegorro98"})," 添加"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/siemens",children:"Siemens"})}),"，由 ",(0,s.jsx)(r.a,{href:"/integrations/home_connect",children:"Home Connect"})," 提供，由 ",(0,s.jsx)(r.a,{href:"https://github.com/Diegorro98",rel:"noopener noreferrer",target:"_blank",children:"@Diegorro98"})," 添加"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/thermador",children:"Thermador"})}),"，由 ",(0,s.jsx)(r.a,{href:"/integrations/home_connect",children:"Home Connect"})," 提供，由 ",(0,s.jsx)(r.a,{href:"https://github.com/Diegorro98",rel:"noopener noreferrer",target:"_blank",children:"@Diegorro98"})," 添加"]}),`
`]}),`
`,(0,s.jsxs)(r.h3,{id:"现有集成的显著改进",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#现有集成的显著改进",children:"#"}),"现有集成的显著改进"]}),`
`,(0,s.jsx)(r.p,{children:"不仅仅是新增了 集成，现有的集成也在不断改进。以下是一些值得关注的现有集成变化："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/openai_conversation",children:"OpenAI Conversation"}),` 集成现在支持在
`,(0,s.jsxs)(r.a,{href:"/home-assistant/integrations/openai_conversation/index.html#service-openai_conversationgenerate_content",children:[(0,s.jsx)(r.code,{children:"openai_conversion.generate_content"})," 动作"]}),`中使用 PDF，
这意味着它现在可以为你总结 PDF 报告等。
干得漂亮，`,(0,s.jsx)(r.a,{href:"https://github.com/Shulyaka",rel:"noopener noreferrer",target:"_blank",children:"@Shulyaka"}),"！"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"}),` 新增了一个用于获取待办列表项的 LLM 工具，
让你可以通过语音或聊天助手与待办列表的内容进行交互。太棒了！`]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/homekit",children:"HomeKit Bridge"}),` 集成现在支持空气净化器了！
感谢 `,(0,s.jsx)(r.a,{href:"https://github.com/MaartenStaa",rel:"noopener noreferrer",target:"_blank",children:"@MaartenStaa"}),"！"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," 扩展了 ",(0,s.jsx)(r.a,{href:"/integrations/youtube",children:"YouTube"}),` 集成，让你可以监控自己的
YouTube 频道 📺。不错！`]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/heos",children:"HEOS"})," 集成从 ",(0,s.jsx)(r.a,{href:"https://github.com/andrewsayre",rel:"noopener noreferrer",target:"_blank",children:"@andrewsayre"}),` 那里获得了多项改进，
包括向播放队列添加项目以及移除队列中项目的功能。`]}),`
`,(0,s.jsxs)(r.li,{children:["感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/Danielhiversen",rel:"noopener noreferrer",target:"_blank",children:"@Danielhiversen"}),"，",(0,s.jsx)(r.a,{href:"/integrations/mill",children:"Mill"}),` 集成现在包含统计数据，
可以跟踪你的供暖能耗随时间的变化。很棒！`]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/xiaomi_ble",children:"Xiaomi BLE"}),` 集成现在支持 Body Composition Scale S400，
感谢 `,(0,s.jsx)(r.a,{href:"https://github.com/zry98",rel:"noopener noreferrer",target:"_blank",children:"@zry98"}),"！"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/switchbot",children:"SwitchBot"})," 现在支持 ",(0,s.jsx)(r.a,{href:"https://www.switch-bot.com/products/switchbot-roller-shade",rel:"noopener noreferrer",target:"_blank",children:"Roller Shade"})," 和 ",(0,s.jsx)(r.a,{href:"https://www.switch-bot.com/products/switchbot-hub-mini-matter-enabled",rel:"noopener noreferrer",target:"_blank",children:"HubMini Matter"}),` 设备。
干得好，`,(0,s.jsx)(r.a,{href:"https://github.com/zerzhang",rel:"noopener noreferrer",target:"_blank",children:"@zerzhang"}),"！"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://github.com/lezmaka",rel:"noopener noreferrer",target:"_blank",children:"@lezmaka"})," 改进了 ",(0,s.jsx)(r.a,{href:"/integrations/synology_dsm",children:"Synology DSM"}),` 集成，现在支持
外接 USB 硬盘，让你可以监控外部存储。不错！`]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/lamarzocco",children:"La Marzocco"}),` 集成增加了额外的传感器和统计实体，
让你更好地了解咖啡机的运行状况。
很棒的补充，`,(0,s.jsx)(r.a,{href:"https://github.com/zweckj",rel:"noopener noreferrer",target:"_blank",children:"@zweckj"}),"！"]}),`
`]}),`
`,(0,s.jsxs)(r.h3,{id:"集成质量评级成就",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成质量评级成就",children:"#"}),"集成质量评级成就"]}),`
`,(0,s.jsx)(r.p,{children:`在 Home Assistant 中，让我们无比自豪的一件事就是我们的
[集成质量评级]（integration quality scale）。这一评级体系帮助我们的贡献者确保
集成具有高质量、可维护，并提供最佳的用户体验。`}),`
`,(0,s.jsx)(r.p,{children:`在本次发布中，我们庆祝多个 集成 提升了
它们的质量评级：`}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.strong,{children:"4 个集成达到白金级"})," 🏆"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/ohme",children:"Ohme"}),"，感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/dan-r",rel:"noopener noreferrer",target:"_blank",children:"@dan-r"})]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/vodafone_station",children:"Vodafone Station"}),"，感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/chemelli74",rel:"noopener noreferrer",target:"_blank",children:"@chemelli74"})]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/esphome",children:"ESPHome"}),"，感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/enphase_envoy",children:"Enphase Envoy"}),"，感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/catsmanac",rel:"noopener noreferrer",target:"_blank",children:"@catsmanac"})]}),`
`]}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.strong,{children:"2 个集成达到银级"})," 🥈"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/imgw_pib",children:"IMGW-PIB"}),"，感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/bieniu",rel:"noopener noreferrer",target:"_blank",children:"@bieniu"})]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/smlight",children:"SMLIGHT"}),"，感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/tl-sl",rel:"noopener noreferrer",target:"_blank",children:"@tl-sl"})]}),`
`]}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.strong,{children:"2 个集成达到铜级"})," 🥉"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/whirlpool",children:"Whirlpool"}),"，感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/abmantis",rel:"noopener noreferrer",target:"_blank",children:"@abmantis"})]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/uptimerobot",children:"UptimeRobot"}),"，感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/chemelli74",rel:"noopener noreferrer",target:"_blank",children:"@chemelli74"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,s.jsx)(r.p,{children:`对于这些集成及其维护者来说，这是一项巨大的成就。达到这些质量水平
需要付出大量的努力和奉献，
因为它涉及大量的测试、文档编写、错误处理，甚至常常需要
对集成的部分内容进行彻底重写。`}),`
`,(0,s.jsx)(r.p,{children:"向所有参与的贡献者致以衷心的感谢！👏"}),`
`,(0,s.jsxs)(r.h3,{id:"现在可以通过用户界面进行设置",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#现在可以通过用户界面进行设置",children:"#"}),"现在可以通过用户界面进行设置"]}),`
`,(0,s.jsx)(r.p,{children:`虽然大多数 集成 可以直接在 Home Assistant
用户界面中设置，但有些此前只能通过 YAML 配置。我们会继续将更多集成迁移到用户界面，
让每个人都能更方便地设置和使用。`}),`
`,(0,s.jsx)(r.p,{children:"以下集成现在可以通过 Home Assistant 用户界面进行设置："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/stiebel_eltron",children:"STIEBEL ELTRON"})}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/ThyMYthOS",rel:"noopener noreferrer",target:"_blank",children:"@ThyMYthOS"})," 完成"]}),`
`]}),`
`,(0,s.jsxs)(r.h3,{id:"告别以下集成",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#告别以下集成",children:"#"}),"告别以下集成"]}),`
`,(0,s.jsx)(r.p,{children:"以下 集成 也从本版本起不再可用："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:"Oncue by Kohler"})," 已被移除，因为 Kohler 的应用程序已停止服务。"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"其他值得注意的变化",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他值得注意的变化",children:"#"}),"其他值得注意的变化"]}),`
`,(0,s.jsx)(r.p,{children:`本次发布还有许多其他改进；以下是本次发布中其他一些
值得注意的变化：`}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[`你知道 Home Assistant 其实为各种操作都提供了键盘快捷键吗？不知道？好吧……如果你有兴趣了解，升级后，在用户界面的任意位置按下
`,(0,s.jsx)(r.code,{children:"?"}),` 即可查看所有可用键盘快捷键的列表。
很棒的补充，`,(0,s.jsx)(r.a,{href:"https://github.com/jpbede",rel:"noopener noreferrer",target:"_blank",children:"@jpbede"}),"！"]}),`
`,(0,s.jsxs)(r.li,{children:["新增了对 ",(0,s.jsx)(r.a,{href:"/integrations/matter",children:"Matter"}),` 1.4 热水器设备类型的支持。
感谢 `,(0,s.jsx)(r.a,{href:"https://github.com/lboue",rel:"noopener noreferrer",target:"_blank",children:"@lboue"}),"！"]}),`
`,(0,s.jsxs)(r.li,{children:["在 Home Assistant 中设置新设备时，现在可以在设置过程中直接为其命名。不错！感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"@bramkragten"}),"！"]}),`
`,(0,s.jsxs)(r.li,{children:["媒体播放器现在有了使用 ",(0,s.jsx)(r.code,{children:"media_player.search_media"}),`
动作进行搜索的功能。感谢 `,(0,s.jsx)(r.a,{href:"https://github.com/zweckj",rel:"noopener noreferrer",target:"_blank",children:"@zweckj"}),"！"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://github.com/piitaya",rel:"noopener noreferrer",target:"_blank",children:"@piitaya"})," 新增了一个 ",(0,s.jsx)(r.code,{children:"device_name"})," 模板函数，用于获取 Home Assistant 中设备的名称。酷！"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.code,{children:"floor_id"})," 和 ",(0,s.jsx)(r.code,{children:"area_id"})," 模板方法由 ",(0,s.jsx)(r.a,{href:"https://github.com/formatBCE",rel:"noopener noreferrer",target:"_blank",children:"@formatBCE"}),`
进行了增强，现在也会查找楼层或区域别名。太棒了！`]}),`
`,(0,s.jsxs)(r.li,{children:["我们现在为开关和灯支持基于触发器的[模板实体]。了不起的工作，",(0,s.jsx)(r.a,{href:"https://github.com/Petro31",rel:"noopener noreferrer",target:"_blank",children:"@Petro31"}),"！"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://github.com/Petro31",rel:"noopener noreferrer",target:"_blank",children:"@Petro31"})," 还为窗帘的[模板实体]添加了现代 YAML 语法支持。不错！"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"}),` 添加了对检测未在主机网络模式下运行的 Home Assistant Container 安装类型的支持。这对
Home Assistant 正常运行非常重要。如果检测到这种情况，会提出一个修复问题。`]}),`
`,(0,s.jsx)(r.li,{children:"修复了一个长期存在的 iOS 与用户界面中下拉菜单项的问题！当下拉菜单打开且键盘显示时，点击它将不再选择错误的项。"}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"仪表盘上的徽章现在可以换行或滚动",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仪表盘上的徽章现在可以换行或滚动",children:"#"}),"仪表盘上的徽章现在可以换行或滚动"]}),`
`,(0,s.jsx)(r.p,{children:"本次发布带来了一个很酷的仪表盘小新功能，我们不想让它被匆匆略过。仪表盘视图顶部徽章的行为现在可以配置为换行或滚动。"}),`
`,(0,s.jsx)(r.p,{children:"换行是最初的、也是目前的默认行为，但如果你有很多徽章并且主要使用移动设备，滚动可能是更适合你的选择。"}),`
`,(0,s.jsx)(r.img,{className:"no-shadow",alt:"Screenshot showing the behavior options for the badges shown in the header of a dashboard view: Either scroll or wrap.",src:"/home-assistant/images/blog/2025-05/dashboards-header-badges-behavior.png"}),`
`,(0,s.jsxs)(r.h2,{id:"改进了在自动化和脚本中使用模板时的用户界面体验",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#改进了在自动化和脚本中使用模板时的用户界面体验",children:"#"}),"改进了在自动化和脚本中使用模板时的用户界面体验"]}),`
`,(0,s.jsx)(r.p,{children:"如果你是高级用户，在自动化和脚本中使用模板，你可能很熟悉这样一个事实：对于任何包含模板的动作块，用户界面都会回退到使用 YAML。"}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.a,{href:"https://github.com/karwosts",rel:"noopener noreferrer",target:"_blank",children:"@karwosts"})," 来救场了！他致力于改进这种体验的解决方案。"]}),`
`,(0,s.jsx)(r.p,{children:"现在，不再对整个块回退到纯 YAML，而是仅对包含动作模板的字段回退到代码编辑器。这意味着用户界面的其余部分——所有其他动作字段——保持不变，你仍然可以使用用户界面编辑其余部分。"}),`
`,(0,s.jsx)(r.p,{children:"正如下方截图所示，亮度是使用模板设置的，这没有问题，因为动作的其余部分仍然可以在用户界面中编辑。"}),`
`,(0,s.jsx)(r.img,{className:"no-shadow",alt:"Screenshot showing the automation improvements made, when using templates keeping the rest of the UI available in those cases.",src:"/home-assistant/images/blog/2025-05/template-automation-improvement.png"}),`
`,(0,s.jsx)(r.p,{children:"这对高级用户来说是一个巨大的改进，因为它让你可以对自动化或脚本的大部分使用用户界面，同时在需要时仍能使用模板。它还使自动化或脚本更易于理解，因为你可以在用户界面中看到模板的上下文。"}),`
`,(0,s.jsxs)(r.p,{children:["很棒的改进，",(0,s.jsx)(r.a,{href:"https://github.com/karwosts",rel:"noopener noreferrer",target:"_blank",children:"@karwosts"}),"！🙌"]}),`
`,(0,s.jsxs)(r.h2,{id:"直接将自动化和脚本的-yaml-粘贴到用户界面中",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#直接将自动化和脚本的-yaml-粘贴到用户界面中",children:"#"}),"直接将自动化和脚本的 YAML 粘贴到用户界面中"]}),`
`,(0,s.jsxs)(r.p,{children:["在我们的文档或",(0,s.jsx)(r.a,{href:"https://community.home-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),`中发现了一个很棒的自动化或脚本示例，但它是
以 YAML 格式分享的？没问题！你现在可以将 YAML 直接粘贴到用户界面中。`]}),`
`,(0,s.jsx)(r.p,{children:"在编辑自动化时，你现在只需将 YAML 直接粘贴到用户界面编辑器中，它就会被转换为用户界面格式。无论粘贴的示例是一个完整的自动化，还是仅仅一个触发器、条件或动作，都可以。"}),`
`,(0,s.jsx)(r.p,{children:(0,s.jsx)(n,{videoid:"RRl-G3Igo4E",videotitle:"Copy & paste YAML directly into the UI!"})}),`
`,(0,s.jsxs)(r.p,{children:["这是一个了不起的易用性改进，由 ",(0,s.jsx)(r.a,{href:"https://github.com/jpbede",rel:"noopener noreferrer",target:"_blank",children:"@jpbede"})," 贡献！谢谢！🙌"]}),`
`,(0,s.jsxs)(r.h2,{id:"了解-home-assistant-正在发现什么",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#了解-home-assistant-正在发现什么",children:"#"}),"了解 Home Assistant 正在发现什么"]}),`
`,(0,s.jsx)(r.p,{children:"Home Assistant 不断使用各种发现协议扫描你的网络，寻找新设备和集成。这极大地改善了你的体验，因为它让你可以轻松地将新设备添加到你的 Home Assistant 安装中。"}),`
`,(0,s.jsxs)(r.p,{children:["然而，有时你可能想知道 Home Assistant 看到了什么，或者疑惑为什么某个设备没有被发现。为了帮助解决这一问题，",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," 为 DHCP、mDNS/ZeroConf 和 UPnP/SSDP 添加了浏览工具，让你可以看到 Home Assistant 看到了什么。这相当技术性，但它是了解网络中正在发生什么的好方法。"]}),`
`,(0,s.jsx)(r.img,{className:"no-shadow",alt:"Screenshot of the new ZeroConf/mDNS browser, showing the internal the discovery process of Home Assistant.",src:"/home-assistant/images/blog/2025-05/discovery-browsers.png"}),`
`,(0,s.jsxs)(r.p,{children:["你可以在 ",(0,s.jsx)(r.strong,{children:"设置"})," > ",(0,s.jsx)(r.strong,{children:"系统"})," > ",(0,s.jsx)(r.strong,{children:"网络"})," 中找到这些新工具。在该页面的底部，你可以浏览 Home Assistant 在你的网络上针对每种发现协议所看到的所有内容。"]}),`
`,(0,s.jsxs)(r.h2,{id:"补丁版本",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#补丁版本",children:"#"}),"补丁版本"]}),`
`,(0,s.jsx)(r.p,{children:`我们还将在 5 月为 Home Assistant 2025.5 发布补丁版本。
这些补丁版本仅包含错误修复。我们的目标是每周五发布一个补丁版本。`}),`
`,(0,s.jsxs)(r.h3,{id:"202551---5-月-9-日",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#202551---5-月-9-日",children:"#"}),"2025.5.1 - 5 月 9 日"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["Fix Z-Wave restore nvm command to wait for driver ready (",(0,s.jsx)(r.a,{href:"https://github.com/MartinHjelmare",rel:"noopener noreferrer",target:"_blank",children:"@MartinHjelmare"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144413",rel:"noopener noreferrer",target:"_blank",children:"#144413"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["fix homekit air purifier temperature sensor to convert unit (",(0,s.jsx)(r.a,{href:"https://github.com/tamwahba",rel:"noopener noreferrer",target:"_blank",children:"@tamwahba"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144435",rel:"noopener noreferrer",target:"_blank",children:"#144435"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Add LAP-V102S-AUSR to VeSync (",(0,s.jsx)(r.a,{href:"https://github.com/DukeChocula",rel:"noopener noreferrer",target:"_blank",children:"@DukeChocula"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144437",rel:"noopener noreferrer",target:"_blank",children:"#144437"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Bump pylamarzocco to 2.0.1 (",(0,s.jsx)(r.a,{href:"https://github.com/zweckj",rel:"noopener noreferrer",target:"_blank",children:"@zweckj"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144454",rel:"noopener noreferrer",target:"_blank",children:"#144454"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Fix Z-Wave reset accumulated values button entity category (",(0,s.jsx)(r.a,{href:"https://github.com/MartinHjelmare",rel:"noopener noreferrer",target:"_blank",children:"@MartinHjelmare"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144459",rel:"noopener noreferrer",target:"_blank",children:"#144459"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Fix point import error (",(0,s.jsx)(r.a,{href:"https://github.com/fredrike",rel:"noopener noreferrer",target:"_blank",children:"@fredrike"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144462",rel:"noopener noreferrer",target:"_blank",children:"#144462"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Ignore Fronius Gen24 firmware 1.35.4-1 SSL verification issue (",(0,s.jsx)(r.a,{href:"https://github.com/farmio",rel:"noopener noreferrer",target:"_blank",children:"@farmio"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144463",rel:"noopener noreferrer",target:"_blank",children:"#144463"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Don't encrypt or decrypt unknown files in backup archives (",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144495",rel:"noopener noreferrer",target:"_blank",children:"#144495"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Bump forecast-solar to 4.2.0 (",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144502",rel:"noopener noreferrer",target:"_blank",children:"#144502"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Fix removing of smarthome templates on startup of AVM Fritz!SmartHome integration (",(0,s.jsx)(r.a,{href:"https://github.com/mib1185",rel:"noopener noreferrer",target:"_blank",children:"@mib1185"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144506",rel:"noopener noreferrer",target:"_blank",children:"#144506"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Bump aiodns to 3.4.0 (",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144511",rel:"noopener noreferrer",target:"_blank",children:"#144511"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Fix statistics coordinator subscription for lamarzocco (",(0,s.jsx)(r.a,{href:"https://github.com/zweckj",rel:"noopener noreferrer",target:"_blank",children:"@zweckj"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144541",rel:"noopener noreferrer",target:"_blank",children:"#144541"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Update frontend to 20250509.0 (",(0,s.jsx)(r.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"@bramkragten"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144549",rel:"noopener noreferrer",target:"_blank",children:"#144549"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Reolink clean device registry mac (",(0,s.jsx)(r.a,{href:"https://github.com/starkillerOG",rel:"noopener noreferrer",target:"_blank",children:"@starkillerOG"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144554",rel:"noopener noreferrer",target:"_blank",children:"#144554"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Prevent errors during cleaning of connections/identifiers in device registry (",(0,s.jsx)(r.a,{href:"https://github.com/starkillerOG",rel:"noopener noreferrer",target:"_blank",children:"@starkillerOG"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144558",rel:"noopener noreferrer",target:"_blank",children:"#144558"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.h3,{id:"202552---5-月-16-日",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#202552---5-月-16-日",children:"#"}),"2025.5.2 - 5 月 16 日"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["Allow dns hostnames to be retained for SMLIGHT user flow. (",(0,s.jsx)(r.a,{href:"https://github.com/tl-sl",rel:"noopener noreferrer",target:"_blank",children:"@tl-sl"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/142514",rel:"noopener noreferrer",target:"_blank",children:"#142514"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Removed unused file_id param from open_ai_conversation request (",(0,s.jsx)(r.a,{href:"https://github.com/cadavre",rel:"noopener noreferrer",target:"_blank",children:"@cadavre"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/143878",rel:"noopener noreferrer",target:"_blank",children:"#143878"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Doorbell Event is fired just once in homematicip_cloud (",(0,s.jsx)(r.a,{href:"https://github.com/hahn-th",rel:"noopener noreferrer",target:"_blank",children:"@hahn-th"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144357",rel:"noopener noreferrer",target:"_blank",children:"#144357"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Don't scale Roborock mop Path (",(0,s.jsx)(r.a,{href:"https://github.com/Lash-L",rel:"noopener noreferrer",target:"_blank",children:"@Lash-L"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144421",rel:"noopener noreferrer",target:"_blank",children:"#144421"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Reolink fix privacy mode availability for NVR IPC cams (",(0,s.jsx)(r.a,{href:"https://github.com/starkillerOG",rel:"noopener noreferrer",target:"_blank",children:"@starkillerOG"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144569",rel:"noopener noreferrer",target:"_blank",children:"#144569"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Bump aiodiscover to 2.7.0 (",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144571",rel:"noopener noreferrer",target:"_blank",children:"#144571"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Bump reolink_aio to 0.13.3 (",(0,s.jsx)(r.a,{href:"https://github.com/starkillerOG",rel:"noopener noreferrer",target:"_blank",children:"@starkillerOG"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144583",rel:"noopener noreferrer",target:"_blank",children:"#144583"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Mark inkbird coordinator as not needing connectable (",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144584",rel:"noopener noreferrer",target:"_blank",children:"#144584"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["fix enphase_envoy diagnostics home endpoint name (",(0,s.jsx)(r.a,{href:"https://github.com/catsmanac",rel:"noopener noreferrer",target:"_blank",children:"@catsmanac"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144634",rel:"noopener noreferrer",target:"_blank",children:"#144634"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Bump pylamarzocco to 2.0.2 (",(0,s.jsx)(r.a,{href:"https://github.com/zweckj",rel:"noopener noreferrer",target:"_blank",children:"@zweckj"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144635",rel:"noopener noreferrer",target:"_blank",children:"#144635"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["bump pyenphase to 1.26.1 (",(0,s.jsx)(r.a,{href:"https://github.com/catsmanac",rel:"noopener noreferrer",target:"_blank",children:"@catsmanac"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144641",rel:"noopener noreferrer",target:"_blank",children:"#144641"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Bump ical to 9.2.1 (",(0,s.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144642",rel:"noopener noreferrer",target:"_blank",children:"#144642"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Bump python-linkplay to v0.2.5 (",(0,s.jsx)(r.a,{href:"https://github.com/silamon",rel:"noopener noreferrer",target:"_blank",children:"@silamon"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144666",rel:"noopener noreferrer",target:"_blank",children:"#144666"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Close Octoprint aiohttp session on unload (",(0,s.jsx)(r.a,{href:"https://github.com/RubenNL",rel:"noopener noreferrer",target:"_blank",children:"@RubenNL"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144670",rel:"noopener noreferrer",target:"_blank",children:"#144670"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Bump holidays to 0.72 (",(0,s.jsx)(r.a,{href:"https://github.com/gjohansson-ST",rel:"noopener noreferrer",target:"_blank",children:"@gjohansson-ST"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144671",rel:"noopener noreferrer",target:"_blank",children:"#144671"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Fix strings typo for Comelit (",(0,s.jsx)(r.a,{href:"https://github.com/chemelli74",rel:"noopener noreferrer",target:"_blank",children:"@chemelli74"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144672",rel:"noopener noreferrer",target:"_blank",children:"#144672"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Avoid closing shared session for Comelit (",(0,s.jsx)(r.a,{href:"https://github.com/chemelli74",rel:"noopener noreferrer",target:"_blank",children:"@chemelli74"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144682",rel:"noopener noreferrer",target:"_blank",children:"#144682"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Fix wrong state in Husqvarna Automower (",(0,s.jsx)(r.a,{href:"https://github.com/Thomas55555",rel:"noopener noreferrer",target:"_blank",children:"@Thomas55555"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144684",rel:"noopener noreferrer",target:"_blank",children:"#144684"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Bump voluptuous-openapi to 0.1.0 (",(0,s.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144703",rel:"noopener noreferrer",target:"_blank",children:"#144703"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Bump ical to 9.2.2 (",(0,s.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144713",rel:"noopener noreferrer",target:"_blank",children:"#144713"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Bump gcal-sync to 7.0.1 (",(0,s.jsx)(r.a,{href:"https://github.com/oyvindwe",rel:"noopener noreferrer",target:"_blank",children:"@oyvindwe"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144718",rel:"noopener noreferrer",target:"_blank",children:"#144718"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Bump aiocomelit to 0.12.1 (",(0,s.jsx)(r.a,{href:"https://github.com/chemelli74",rel:"noopener noreferrer",target:"_blank",children:"@chemelli74"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144720",rel:"noopener noreferrer",target:"_blank",children:"#144720"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Fix Netgear handeling of missing MAC in device registry (",(0,s.jsx)(r.a,{href:"https://github.com/starkillerOG",rel:"noopener noreferrer",target:"_blank",children:"@starkillerOG"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144722",rel:"noopener noreferrer",target:"_blank",children:"#144722"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Repair Z-Wave unknown controller (",(0,s.jsx)(r.a,{href:"https://github.com/MartinHjelmare",rel:"noopener noreferrer",target:"_blank",children:"@MartinHjelmare"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144738",rel:"noopener noreferrer",target:"_blank",children:"#144738"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Fill in Plaato URL via placeholders (",(0,s.jsx)(r.a,{href:"https://github.com/joostlek",rel:"noopener noreferrer",target:"_blank",children:"@joostlek"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144754",rel:"noopener noreferrer",target:"_blank",children:"#144754"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Cleanup wrongly combined Reolink devices (",(0,s.jsx)(r.a,{href:"https://github.com/starkillerOG",rel:"noopener noreferrer",target:"_blank",children:"@starkillerOG"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144771",rel:"noopener noreferrer",target:"_blank",children:"#144771"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Do not show an empty component name on MQTT device subentries not as ",(0,s.jsx)(r.code,{children:"None"})," if it is not set (",(0,s.jsx)(r.a,{href:"https://github.com/jbouwh",rel:"noopener noreferrer",target:"_blank",children:"@jbouwh"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144792",rel:"noopener noreferrer",target:"_blank",children:"#144792"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Fix blocking call in azure storage (",(0,s.jsx)(r.a,{href:"https://github.com/zweckj",rel:"noopener noreferrer",target:"_blank",children:"@zweckj"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144803",rel:"noopener noreferrer",target:"_blank",children:"#144803"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Fix Z-Wave unique id after controller reset (",(0,s.jsx)(r.a,{href:"https://github.com/MartinHjelmare",rel:"noopener noreferrer",target:"_blank",children:"@MartinHjelmare"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144813",rel:"noopener noreferrer",target:"_blank",children:"#144813"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Fix blocking call in azure_storage config flow (",(0,s.jsx)(r.a,{href:"https://github.com/zweckj",rel:"noopener noreferrer",target:"_blank",children:"@zweckj"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144818",rel:"noopener noreferrer",target:"_blank",children:"#144818"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Bump pylamarzocco to 2.0.3 (",(0,s.jsx)(r.a,{href:"https://github.com/zweckj",rel:"noopener noreferrer",target:"_blank",children:"@zweckj"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144825",rel:"noopener noreferrer",target:"_blank",children:"#144825"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Bump python-snoo to 0.6.6 (",(0,s.jsx)(r.a,{href:"https://github.com/Lash-L",rel:"noopener noreferrer",target:"_blank",children:"@Lash-L"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144849",rel:"noopener noreferrer",target:"_blank",children:"#144849"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Bump ical to 9.2.4 (",(0,s.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144852",rel:"noopener noreferrer",target:"_blank",children:"#144852"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Fix wall connector states in Teslemetry (",(0,s.jsx)(r.a,{href:"https://github.com/Bre77",rel:"noopener noreferrer",target:"_blank",children:"@Bre77"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144855",rel:"noopener noreferrer",target:"_blank",children:"#144855"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Fix Reolink setup when ONVIF push is unsupported (",(0,s.jsx)(r.a,{href:"https://github.com/starkillerOG",rel:"noopener noreferrer",target:"_blank",children:"@starkillerOG"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144869",rel:"noopener noreferrer",target:"_blank",children:"#144869"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Fix some Home Connect translation strings (",(0,s.jsx)(r.a,{href:"https://github.com/rjblake",rel:"noopener noreferrer",target:"_blank",children:"@rjblake"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144905",rel:"noopener noreferrer",target:"_blank",children:"#144905"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Update Tibber lib 0.31.2 (",(0,s.jsx)(r.a,{href:"https://github.com/Danielhiversen",rel:"noopener noreferrer",target:"_blank",children:"@Danielhiversen"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144908",rel:"noopener noreferrer",target:"_blank",children:"#144908"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Update mill library 0.12.5 (",(0,s.jsx)(r.a,{href:"https://github.com/Danielhiversen",rel:"noopener noreferrer",target:"_blank",children:"@Danielhiversen"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144911",rel:"noopener noreferrer",target:"_blank",children:"#144911"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Fix unknown Pure AQI in Sensibo (",(0,s.jsx)(r.a,{href:"https://github.com/gjohansson-ST",rel:"noopener noreferrer",target:"_blank",children:"@gjohansson-ST"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144924",rel:"noopener noreferrer",target:"_blank",children:"#144924"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Ignore Fronius Gen24 firmware 1.35.4-1 SSL verification issue for new setups (",(0,s.jsx)(r.a,{href:"https://github.com/farmio",rel:"noopener noreferrer",target:"_blank",children:"@farmio"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144940",rel:"noopener noreferrer",target:"_blank",children:"#144940"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Fix Home Assistant Yellow config entry data (",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144948",rel:"noopener noreferrer",target:"_blank",children:"#144948"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Bump deebot-client to 13.2.0 (",(0,s.jsx)(r.a,{href:"https://github.com/edenhaus",rel:"noopener noreferrer",target:"_blank",children:"@edenhaus"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144957",rel:"noopener noreferrer",target:"_blank",children:"#144957"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Fix ESPHome entities unavailable if deep sleep enabled after entry setup (",(0,s.jsx)(r.a,{href:"https://github.com/oddstr13",rel:"noopener noreferrer",target:"_blank",children:"@oddstr13"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144970",rel:"noopener noreferrer",target:"_blank",children:"#144970"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Strip ",(0,s.jsx)(r.code,{children:"_CLIENT"})," suffix from ZHA event ",(0,s.jsx)(r.code,{children:"unique_id"})," (",(0,s.jsx)(r.a,{href:"https://github.com/puddly",rel:"noopener noreferrer",target:"_blank",children:"@puddly"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145006",rel:"noopener noreferrer",target:"_blank",children:"#145006"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Bump pySmartThings to 3.2.2 (",(0,s.jsx)(r.a,{href:"https://github.com/joostlek",rel:"noopener noreferrer",target:"_blank",children:"@joostlek"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145033",rel:"noopener noreferrer",target:"_blank",children:"#145033"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Set SmartThings oven setpoint to unknown if its 1 Fahrenheit (",(0,s.jsx)(r.a,{href:"https://github.com/joostlek",rel:"noopener noreferrer",target:"_blank",children:"@joostlek"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145038",rel:"noopener noreferrer",target:"_blank",children:"#145038"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Fix climate idle state for Comelit (",(0,s.jsx)(r.a,{href:"https://github.com/chemelli74",rel:"noopener noreferrer",target:"_blank",children:"@chemelli74"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145059",rel:"noopener noreferrer",target:"_blank",children:"#145059"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Map SmartThings auto mode correctly (",(0,s.jsx)(r.a,{href:"https://github.com/joostlek",rel:"noopener noreferrer",target:"_blank",children:"@joostlek"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145061",rel:"noopener noreferrer",target:"_blank",children:"#145061"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Update frontend to 20250516.0 (",(0,s.jsx)(r.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"@bramkragten"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145062",rel:"noopener noreferrer",target:"_blank",children:"#145062"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Only set suggested area for new SmartThings devices (",(0,s.jsx)(r.a,{href:"https://github.com/joostlek",rel:"noopener noreferrer",target:"_blank",children:"@joostlek"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145063",rel:"noopener noreferrer",target:"_blank",children:"#145063"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Fix fan AC mode in SmartThings AC (",(0,s.jsx)(r.a,{href:"https://github.com/joostlek",rel:"noopener noreferrer",target:"_blank",children:"@joostlek"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145064",rel:"noopener noreferrer",target:"_blank",children:"#145064"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Don't create entities for Smartthings smarttags (",(0,s.jsx)(r.a,{href:"https://github.com/joostlek",rel:"noopener noreferrer",target:"_blank",children:"@joostlek"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145066",rel:"noopener noreferrer",target:"_blank",children:"#145066"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Fix Ecovacs mower area sensors (",(0,s.jsx)(r.a,{href:"https://github.com/edenhaus",rel:"noopener noreferrer",target:"_blank",children:"@edenhaus"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145071",rel:"noopener noreferrer",target:"_blank",children:"#145071"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.h3,{id:"202553---5-月-23-日",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#202553---5-月-23-日",children:"#"}),"2025.5.3 - 5 月 23 日"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["Netatmo：计划更新时不再失败（",(0,s.jsx)(r.a,{href:"https://github.com/wuede",rel:"noopener noreferrer",target:"_blank",children:"@wuede"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/142933",rel:"noopener noreferrer",target:"_blank",children:"#142933"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 QNAP 加载失败的问题（",(0,s.jsx)(r.a,{href:"https://github.com/disforw",rel:"noopener noreferrer",target:"_blank",children:"@disforw"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144675",rel:"noopener noreferrer",target:"_blank",children:"#144675"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["允许在只读访问权限下发送图片（matrix 通知）（",(0,s.jsx)(r.a,{href:"https://github.com/TheOneValen",rel:"noopener noreferrer",target:"_blank",children:"@TheOneValen"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144819",rel:"noopener noreferrer",target:"_blank",children:"#144819"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["WMSPro 在服务调用后推迟更新（",(0,s.jsx)(r.a,{href:"https://github.com/mback2k",rel:"noopener noreferrer",target:"_blank",children:"@mback2k"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144836",rel:"noopener noreferrer",target:"_blank",children:"#144836"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 ESPHome 稳定版 BLE 版本升级至 2025.5.0（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144857",rel:"noopener noreferrer",target:"_blank",children:"#144857"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:['修复 Squeezebox 媒体播放器的专辑和艺术家返回 "None" 而非 None 的问题。（',(0,s.jsx)(r.a,{href:"https://github.com/peteS-UK",rel:"noopener noreferrer",target:"_blank",children:"@peteS-UK"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144971",rel:"noopener noreferrer",target:"_blank",children:"#144971"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 aiontfy 升级至 0.5.2（",(0,s.jsx)(r.a,{href:"https://github.com/tr4nt0r",rel:"noopener noreferrer",target:"_blank",children:"@tr4nt0r"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145044",rel:"noopener noreferrer",target:"_blank",children:"#145044"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["正确修复 Ecovacs 割草机区域传感器（",(0,s.jsx)(r.a,{href:"https://github.com/edenhaus",rel:"noopener noreferrer",target:"_blank",children:"@edenhaus"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145078",rel:"noopener noreferrer",target:"_blank",children:"#145078"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["在 SmartThings 中将恒温器的 auto 映射为 heat_cool（",(0,s.jsx)(r.a,{href:"https://github.com/joostlek",rel:"noopener noreferrer",target:"_blank",children:"@joostlek"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145098",rel:"noopener noreferrer",target:"_blank",children:"#145098"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["为锁组件添加缺失的设备条件翻译（",(0,s.jsx)(r.a,{href:"https://github.com/jpbede",rel:"noopener noreferrer",target:"_blank",children:"@jpbede"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145104",rel:"noopener noreferrer",target:"_blank",children:"#145104"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复结束时间早于当前的滑动窗口 history_stats（",(0,s.jsx)(r.a,{href:"https://github.com/karwosts",rel:"noopener noreferrer",target:"_blank",children:"@karwosts"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145117",rel:"noopener noreferrer",target:"_blank",children:"#145117"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 sense-energy 升级至 0.13.8（",(0,s.jsx)(r.a,{href:"https://github.com/kbickar",rel:"noopener noreferrer",target:"_blank",children:"@kbickar"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145156",rel:"noopener noreferrer",target:"_blank",children:"#145156"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["改进 Z-Wave 配置流程测试（",(0,s.jsx)(r.a,{href:"https://github.com/MartinHjelmare",rel:"noopener noreferrer",target:"_blank",children:"@MartinHjelmare"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144871",rel:"noopener noreferrer",target:"_blank",children:"#144871"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复控制器迁移期间的 Z-Wave 唯一 ID 更新（",(0,s.jsx)(r.a,{href:"https://github.com/MartinHjelmare",rel:"noopener noreferrer",target:"_blank",children:"@MartinHjelmare"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145185",rel:"noopener noreferrer",target:"_blank",children:"#145185"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 velbusaio 升级至 2025.5.0（",(0,s.jsx)(r.a,{href:"https://github.com/cereal2nd",rel:"noopener noreferrer",target:"_blank",children:"@cereal2nd"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145198",rel:"noopener noreferrer",target:"_blank",children:"#145198"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 aiocomelit 升级至 0.12.3（",(0,s.jsx)(r.a,{href:"https://github.com/chemelli74",rel:"noopener noreferrer",target:"_blank",children:"@chemelli74"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145209",rel:"noopener noreferrer",target:"_blank",children:"#145209"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 NVM 恢复后的 Z-Wave 配置条目唯一 ID（",(0,s.jsx)(r.a,{href:"https://github.com/MartinHjelmare",rel:"noopener noreferrer",target:"_blank",children:"@MartinHjelmare"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145221",rel:"noopener noreferrer",target:"_blank",children:"#145221"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 holidays 升级至 0.73（",(0,s.jsx)(r.a,{href:"https://github.com/gjohansson-ST",rel:"noopener noreferrer",target:"_blank",children:"@gjohansson-ST"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145238",rel:"noopener noreferrer",target:"_blank",children:"#145238"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 pyaprilaire 升级至 0.9.0（",(0,s.jsx)(r.a,{href:"https://github.com/chamberlain2007",rel:"noopener noreferrer",target:"_blank",children:"@chamberlain2007"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145260",rel:"noopener noreferrer",target:"_blank",children:"#145260"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["为 onedrive 添加 cloud 作为 after_dependency（",(0,s.jsx)(r.a,{href:"https://github.com/zweckj",rel:"noopener noreferrer",target:"_blank",children:"@zweckj"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145301",rel:"noopener noreferrer",target:"_blank",children:"#145301"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["在 azure_storage 中处理更多异常（",(0,s.jsx)(r.a,{href:"https://github.com/zweckj",rel:"noopener noreferrer",target:"_blank",children:"@zweckj"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145320",rel:"noopener noreferrer",target:"_blank",children:"#145320"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 Synology DSM 位置显示的备份数量限制（",(0,s.jsx)(r.a,{href:"https://github.com/mib1185",rel:"noopener noreferrer",target:"_blank",children:"@mib1185"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145342",rel:"noopener noreferrer",target:"_blank",children:"#145342"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["为 Squeezebox 中的播放器添加初始协调器刷新（",(0,s.jsx)(r.a,{href:"https://github.com/peteS-UK",rel:"noopener noreferrer",target:"_blank",children:"@peteS-UK"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145347",rel:"noopener noreferrer",target:"_blank",children:"#145347"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复：将 Ecovacs 割草机 total_stats_area 单位恢复为平方米（",(0,s.jsx)(r.a,{href:"https://github.com/Augar",rel:"noopener noreferrer",target:"_blank",children:"@Augar"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145380",rel:"noopener noreferrer",target:"_blank",children:"#145380"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 pysqueezebox 升级至 v0.12.1（",(0,s.jsx)(r.a,{href:"https://github.com/rajlaud",rel:"noopener noreferrer",target:"_blank",children:"@rajlaud"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145384",rel:"noopener noreferrer",target:"_blank",children:"#145384"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["OTBR：移除指向已过时的多协议文档的链接（",(0,s.jsx)(r.a,{href:"https://github.com/c0ffeeca7",rel:"noopener noreferrer",target:"_blank",children:"@c0ffeeca7"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145394",rel:"noopener noreferrer",target:"_blank",children:"#145394"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 pylamarzocco 升级至 2.0.4（",(0,s.jsx)(r.a,{href:"https://github.com/zweckj",rel:"noopener noreferrer",target:"_blank",children:"@zweckj"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145402",rel:"noopener noreferrer",target:"_blank",children:"#145402"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 py-synologydsm-api 升级至 2.7.2（",(0,s.jsx)(r.a,{href:"https://github.com/mib1185",rel:"noopener noreferrer",target:"_blank",children:"@mib1185"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145403",rel:"noopener noreferrer",target:"_blank",children:"#145403"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["在 lamarzocco 中将 GS3 MP 的反冲洗二进制传感器标记为不支持（",(0,s.jsx)(r.a,{href:"https://github.com/zweckj",rel:"noopener noreferrer",target:"_blank",children:"@zweckj"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145406",rel:"noopener noreferrer",target:"_blank",children:"#145406"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 yt-dlp 升级至 2025.05.22（",(0,s.jsx)(r.a,{href:"https://github.com/joostlek",rel:"noopener noreferrer",target:"_blank",children:"@joostlek"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145441",rel:"noopener noreferrer",target:"_blank",children:"#145441"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["Reolink 修复设备迁移（",(0,s.jsx)(r.a,{href:"https://github.com/starkillerOG",rel:"noopener noreferrer",target:"_blank",children:"@starkillerOG"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145443",rel:"noopener noreferrer",target:"_blank",children:"#145443"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 pysmartthings 升级至 3.2.3（",(0,s.jsx)(r.a,{href:"https://github.com/joostlek",rel:"noopener noreferrer",target:"_blank",children:"@joostlek"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145444",rel:"noopener noreferrer",target:"_blank",children:"#145444"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 opower 升级至 0.12.1（",(0,s.jsx)(r.a,{href:"https://github.com/tronikos",rel:"noopener noreferrer",target:"_blank",children:"@tronikos"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145464",rel:"noopener noreferrer",target:"_blank",children:"#145464"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["让 Gemma 模型在 Google AI 中可用（",(0,s.jsx)(r.a,{href:"https://github.com/tronikos",rel:"noopener noreferrer",target:"_blank",children:"@tronikos"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145479",rel:"noopener noreferrer",target:"_blank",children:"#145479"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 Google AI 中与 Google 搜索工具相关的字符串（",(0,s.jsx)(r.a,{href:"https://github.com/tronikos",rel:"noopener noreferrer",target:"_blank",children:"@tronikos"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145480",rel:"noopener noreferrer",target:"_blank",children:"#145480"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 pyfibaro 升级至 0.8.3（",(0,s.jsx)(r.a,{href:"https://github.com/rappenze",rel:"noopener noreferrer",target:"_blank",children:"@rappenze"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145488",rel:"noopener noreferrer",target:"_blank",children:"#145488"}),"）"]}),`
`,(0,s.jsxs)(r.li,{children:["将 deebot-client 升级至 13.2.1（",(0,s.jsx)(r.a,{href:"https://github.com/edenhaus",rel:"noopener noreferrer",target:"_blank",children:"@edenhaus"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/145492",rel:"noopener noreferrer",target:"_blank",children:"#145492"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"需要帮助加入社区",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#需要帮助加入社区",children:"#"}),"需要帮助？加入社区！"]}),`
`,(0,s.jsx)(r.p,{children:"Home Assistant 拥有一个出色的用户社区，大家都非常乐于互相帮助。所以，快来加入我们吧！"}),`
`,(0,s.jsxs)(r.p,{children:["我们非常活跃的 ",(0,s.jsx)(r.a,{href:"https://www.home-assistant.io/join-chat",rel:"noopener noreferrer",target:"_blank",children:"Discord 聊天服务器"})," 是一个绝佳的去处，别忘了加入我们精彩的",(0,s.jsx)(r.a,{href:"https://community.home-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"论坛"}),"。"]}),`
`,(0,s.jsxs)(r.p,{children:["发现了 bug 或问题？请在我们的",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/issues",rel:"noopener noreferrer",target:"_blank",children:"问题跟踪器"}),"中报告，以便得到修复！或者，查看",(0,s.jsx)(r.a,{href:"/home-assistant/help.html",children:"我们的帮助页面"}),"，了解还可以前往哪些地方寻求指导。"]}),`
`,(0,s.jsxs)(r.p,{children:["你更喜欢电子邮件？",(0,s.jsx)(r.a,{href:"https://www.home-assistant.io/newsletter",rel:"noopener noreferrer",target:"_blank",children:"注册我们的 Building the Open Home Newsletter"}),"，即可将最新功能资讯、社区动态以及其他关于构建开放家庭（Open Home）的消息直接送达你的收件箱。"]}),`
`,(0,s.jsxs)(r.h2,{id:"向后不兼容的变更",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#向后不兼容的变更",children:"#"}),"向后不兼容的变更"]}),`
`,(0,s.jsx)(r.p,{children:"我们尽力避免对现有功能进行可能意外影响你的 Home Assistant 安装的更改。遗憾的是，有时这不可避免。"}),`
`,(0,s.jsx)(r.p,{children:"我们始终确保对这些变更进行记录，以便让过渡尽可能轻松。本版本包含以下向后不兼容的变更："}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Theming & Typography"}),`
`,(0,s.jsxs)(r.p,{children:["在本版本中，我们对主题系统进行了基础性更新，其中包含",(0,s.jsx)(r.strong,{children:"向后不兼容的变更"}),"："]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.strong,{children:"移除 Polymer 组件"}),"：基于 Polymer 的旧版组件已被完全移除。因此，所有相关的 ",(0,s.jsx)(r.code,{children:"paper-*"})," CSS 变量也已被移除。"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["部分变量已",(0,s.jsx)(r.strong,{children:"迁移至新的主题令牌"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["其余变量已过时，已被",(0,s.jsx)(r.strong,{children:"完全移除"}),"。"]}),`
`]}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.strong,{children:"新的排版变量"}),"：我们引入了一组新的",(0,s.jsx)(r.strong,{children:"排版 CSS 变量"}),"，为实现更一致、更现代的用户界面奠定基础。"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["这些变量是持续重构的一部分，",(0,s.jsx)(r.strong,{children:"尚未在所有地方使用"}),"。后续版本中会有更多采用。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:["如果你在维护自定义卡片或主题，",(0,s.jsx)(r.strong,{children:"请相应地更新以下变量的所有使用之处"}),"。"]}),`
`,(0,s.jsx)(r.hr,{}),`
`,(0,s.jsx)(r.p,{children:(0,s.jsx)(r.strong,{children:"✅ 新令牌"})}),`
`,(0,s.jsx)(s.Fragment,{children:(0,s.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"css",children:(0,s.jsxs)(r.code,{children:[(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--ha-font-family-body"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--ha-font-family-heading"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--ha-font-family-code"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--ha-font-family-longform"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--ha-font-size-scale"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--ha-font-size-2xs"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--ha-font-size-xs"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--ha-font-size-s"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--ha-font-size-m"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--ha-font-size-l"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--ha-font-size-xl"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--ha-font-size-2xl"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--ha-font-size-3xl"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--ha-font-size-4xl"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--ha-font-weight-light"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--ha-font-weight-normal"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--ha-font-weight-medium"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--ha-font-weight-bold"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--ha-font-weight-body"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--ha-font-weight-heading"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--ha-font-weight-action"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--ha-line-height-condensed"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--ha-line-height-normal"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--ha-line-height-expanded"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--ha-font-smoothing"})})]})})}),`
`,(0,s.jsx)(r.p,{children:(0,s.jsx)(r.strong,{children:"❌ 已移除的令牌"})}),`
`,(0,s.jsx)(s.Fragment,{children:(0,s.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"css",children:(0,s.jsxs)(r.code,{children:[(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-common-nowrap_-_text-overflow"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-display1_-_letter-spacing"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-headline_-_letter-spacing"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-common-base_-_font-family"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-common-base_-_-webkit-font-smoothing"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-common-code_-_font-family"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-common-code_-_-webkit-font-smoothing"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-common-nowrap_-_white-space"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-common-nowrap_-_overflow"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-title_-_overflow"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-title_-_text-overflow"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-title_-_text-overflow"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-title_-_white-space"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-item-body-two-line-min-height"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-time-input-justify-content"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-item-body-three-line-min-height"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-item-icon-width"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-card-header-color"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-dialog-color"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-headline_-_white-space"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-headline_-_overflow"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-headline_-_text-overflow"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-subhead_-_white-space"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-subhead_-_overflow"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-subhead_-_text-overflow"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-item-icon-active-color"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-listbox-background-color"})})]})})}),`
`,(0,s.jsx)(r.p,{children:(0,s.jsx)(r.strong,{children:"🔄 已迁移的令牌"})}),`
`,(0,s.jsx)(s.Fragment,{children:(0,s.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"css",children:(0,s.jsxs)(r.code,{children:[(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--code-font-family → --ha-font-family-code"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-title_-_-webkit-font-smoothing → --ha-font-smoothing"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-headline_-_-webkit-font-smoothing → --ha-font-smoothing"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-display1_-_-webkit-font-smoothing → --ha-font-smoothing"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-subhead_-_-webkit-font-smoothing → --ha-font-smoothing"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-body1_-_-webkit-font-smoothing → --ha-font-smoothing"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-display1_-_font-family → --ha-font-family-body"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-display1_-_font-size → --ha-font-size-4xl"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-display1_-_font-weight → --ha-font-weight-normal"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-display1_-_line-height → --ha-line-height-condensed"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-headline_-_font-family → --ha-font-family-body"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-headline_-_font-size → --ha-font-size-2xl"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-headline_-_font-weight → --ha-font-weight-normal"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-headline_-_line-height → --ha-line-height-condensed"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-title_-_font-family → --ha-font-family-body"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-title_-_font-size → --ha-font-size-xl"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-title_-_font-weight → --ha-font-weight-medium"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-title_-_line-height → --ha-line-height-normal"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-subhead_-_font-family → --ha-font-family-body"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-subhead_-_font-size → --ha-font-size-l"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-subhead_-_font-weight → --ha-font-weight-normal"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-subhead_-_line-height → --ha-line-height-normal"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-body1_-_font-family → --ha-font-family-body"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-body1_-_font-size → --ha-font-size-m"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-body1_-_font-weight → --ha-font-weight-normal"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-font-body1_-_line-height → --ha-line-height-normal"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"--paper-item-icon-color → --state-icon-color"})})]})})}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"17TRACK"}),`
`,(0,s.jsx)(r.p,{children:"17TRACK 实体先前已弃用的状态属性已被移除。"}),`
`,(0,s.jsx)(r.p,{children:"如果你的自动化或脚本依赖于这些属性，则需要更新它们，改用专用传感器。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/joostlek",rel:"noopener noreferrer",target:"_blank",children:"@joostlek"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/142622",rel:"noopener noreferrer",target:"_blank",children:"#142622"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/seventeentrack.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"AVM FRITZ!SmartHome"}),`
`,(0,s.jsx)(r.p,{children:"AVM Fritz!Smarthome 有设备和单元的概念。一个设备可以拥有多个具有不同功能的单元。现在，我们将一个设备的所有单元合并为一个条目，以代表该物理设备。"}),`
`,(0,s.jsx)(r.p,{children:"由于这可能会移除现有设备并创建新设备，你应检查你的自动化和脚本，看是否需要针对新的设备注册表条目进行调整。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/mib1185",rel:"noopener noreferrer",target:"_blank",children:"@mib1185"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/142845",rel:"noopener noreferrer",target:"_blank",children:"#142845"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/fritzbox.html",children:"文档"}),"）"]}),`
`,(0,s.jsx)(r.hr,{}),`
`,(0,s.jsx)(r.p,{children:"空调（climate）实体的所有额外状态属性都已迁移为各自的实体。由此，这些属性已被弃用，并将在 Home Assistant 2025.11 中移除。"}),`
`,(0,s.jsx)(r.p,{children:"如果你的自动化或脚本依赖于这些属性，则需要更新它们，改用专用传感器。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/mib1185",rel:"noopener noreferrer",target:"_blank",children:"@mib1185"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/143394",rel:"noopener noreferrer",target:"_blank",children:"#143394"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/fritzbox.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Generic Thermostat"}),`
`,(0,s.jsx)(r.p,{children:"通用恒温器（Generic Thermostat）所针对的开关现在仅在当前温度超出目标温度范围（target_temp ± 容差）时才会开启。"}),`
`,(0,s.jsx)(r.p,{children:"此前，当温度等于目标范围的边界值时，它也会开启。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/esand",rel:"noopener noreferrer",target:"_blank",children:"@esand"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/138209",rel:"noopener noreferrer",target:"_blank",children:"#138209"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/generic_thermostat.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"HomeKit Bridge"}),`
`,(0,s.jsx)(r.p,{children:"在 Home Assistant 中配置的名称现在对以下 HomeKit 子配件具有优先权："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"风扇预设（开关）"}),`
`,(0,s.jsx)(r.li,{children:"媒体播放器来源（开关）"}),`
`,(0,s.jsx)(r.li,{children:"电源插排（输入选择等）（插座）"}),`
`,(0,s.jsx)(r.li,{children:"触发器（无状态可编程开关）"}),`
`]}),`
`,(0,s.jsx)(r.p,{children:"这修复了这些子配件在 HomeKit 中缺少名称的问题。缺点是，Home Assistant 提供的名称（如适用）必须在 Home Assistant 中进行更改。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/142531",rel:"noopener noreferrer",target:"_blank",children:"#142531"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/homekit.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Google Maps Travel Time"}),`
`,(0,s.jsxs)(r.p,{children:["Google 已弃用 Distance Matrix API。新的 Routes API 不再提供状态属性 ",(0,s.jsx)(r.code,{children:"Destination addresses"})," 和 ",(0,s.jsx)(r.code,{children:"Origin addresses"}),"。"]}),`
`,(0,s.jsx)(r.p,{children:"免费请求次数减半，导致该传感器现在每 10 分钟刷新一次，而不是每 5 分钟。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/eifinger",rel:"noopener noreferrer",target:"_blank",children:"@eifinger"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/140691",rel:"noopener noreferrer",target:"_blank",children:"#140691"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/google_travel_time.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"La Marzocco"}),`
`,(0,s.jsx)(r.p,{children:"La Marzocco 上个月发布了网关固件 v5，该固件不再支持本地通信。我们现在完全支持此固件；对旧版固件的支持已被放弃。"}),`
`,(0,s.jsx)(r.p,{children:"以下实体和控制项缺失，原因或是应用不再支持它们，或是新版库尚未包含它们："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"蒸汽与咖啡锅炉温度"}),`
`,(0,s.jsx)(r.li,{children:"出液计时器传感器"}),`
`,(0,s.jsx)(r.li,{children:"电子秤支持"}),`
`,(0,s.jsx)(r.li,{children:"蒸汽温度数字"}),`
`,(0,s.jsx)(r.li,{children:"预冲煮与预浸泡数字"}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/zweckj",rel:"noopener noreferrer",target:"_blank",children:"@zweckj"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/142098",rel:"noopener noreferrer",target:"_blank",children:"#142098"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/lamarzocco.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Network UPS Tools (NUT)"}),`
`,(0,s.jsx)(r.p,{children:"状态传感器已更改，现在提供来自 UPS 显示屏的状态。"}),`
`,(0,s.jsx)(r.p,{children:"此前，多个状态会使用空格拼接，导致难以阅读和处理。自本版本起，多个状态改用逗号分隔。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/bonanitech",rel:"noopener noreferrer",target:"_blank",children:"@bonanitech"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/141335",rel:"noopener noreferrer",target:"_blank",children:"#141335"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/nut.html",children:"文档"}),"）"]}),`
`,(0,s.jsx)(r.hr,{}),`
`,(0,s.jsxs)(r.p,{children:["NUT 的扫描间隔选项已被移除。扫描默认为每 60 秒一次。如有需要，可以使用与集成无关的",(0,s.jsx)(r.a,{href:"/home-assistant/common-tasks/general/index.html#defining-a-custom-polling-interval",children:"通用方法"}),"来设置自定义轮询间隔。"]}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/tdfountain",rel:"noopener noreferrer",target:"_blank",children:"@tdfountain"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/141845",rel:"noopener noreferrer",target:"_blank",children:"#141845"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/nut.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Opower"}),`
`,(0,s.jsx)(r.p,{children:"如果你向电网回馈电能，则需要重新配置你的能源仪表盘。"}),`
`,(0,s.jsx)(r.p,{children:"为了改善能源仪表盘的体验，负的能源消耗/成本值已被拆分为两个专用的回馈/补偿统计项。"}),`
`,(0,s.jsxs)(r.p,{children:["在",(0,s.jsx)(r.strong,{children:"回馈电网"}),"下添加 ",(0,s.jsx)(r.code,{children:"Opower {utility name} elec {account number} return"})," 以查看回馈电能统计。使用 ",(0,s.jsx)(r.code,{children:"Opower {utility name} elec {account number} compensation"})," 跟踪回馈补偿。"]}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/parkerbxyz",rel:"noopener noreferrer",target:"_blank",children:"@parkerbxyz"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/135258",rel:"noopener noreferrer",target:"_blank",children:"#135258"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/opower.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Overkiz"}),`
`,(0,s.jsx)(r.p,{children:'此前，对于 Atlantic 电热毛巾架设备，Home Assistant 中的"auto" HVAC 模式被映射为 Overkiz 中的"prog"模式。'}),`
`,(0,s.jsx)(r.p,{children:'现在，Home Assistant 中的"auto"模式将直接对应 Overkiz 中的"auto"模式，而"prog"模式可以通过预设进行选择。'}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/iMicknl",rel:"noopener noreferrer",target:"_blank",children:"@iMicknl"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/143243",rel:"noopener noreferrer",target:"_blank",children:"#143243"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/overkiz.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Persistent notifications"}),`
`,(0,s.jsx)(r.p,{children:"发现设备时不再创建持久通知。"}),`
`,(0,s.jsxs)(r.p,{children:["以持久通知 ",(0,s.jsx)(r.code,{children:"config_entry_discovery"})," 为触发器的自动化应更新为改为以事件 ",(0,s.jsx)(r.code,{children:"config_entry_discovered"})," 为触发器。"]}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/141546",rel:"noopener noreferrer",target:"_blank",children:"#141546"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Total Connect"}),`
`,(0,s.jsx)(r.p,{children:"Total Connect 防盗报警控制面板先前已弃用的状态属性已被移除。"}),`
`,(0,s.jsx)(r.p,{children:"如果你的自动化或脚本依赖于这些属性，则需要更新它们，改用专用传感器。"}),`
`,(0,s.jsxs)(r.p,{children:["（",(0,s.jsx)(r.a,{href:"https://github.com/joostlek",rel:"noopener noreferrer",target:"_blank",children:"@joostlek"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/142625",rel:"noopener noreferrer",target:"_blank",children:"#142625"}),"）（",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/totalconnect.html",children:"文档"}),"）"]}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:["如果你是自定义集成开发者，想了解适用于你的集成的变更和新功能：请务必关注我们的",(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/",rel:"noopener noreferrer",target:"_blank",children:"开发者博客"}),"。以下是本版本中最值得关注的变更："]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2025/04/17/search-media-play/",rel:"noopener noreferrer",target:"_blank",children:"在媒体播放器中搜索"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2025/04/24/device-tracker-accuracy",rel:"noopener noreferrer",target:"_blank",children:"设备跟踪器 TrackerEntity 位置精度属性类型变更"})}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"所有变更",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#所有变更",children:"#"}),"所有变更"]}),`
`,(0,s.jsxs)(r.p,{children:["当然，本版本还包含更多内容。你可以在此处找到所有变更的列表：",(0,s.jsx)(r.a,{href:"/home-assistant/changelogs/core-2025.5.html",children:"Home Assistant Core 2025.5 完整更新日志"})]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...t.R(),...e.components};return r?(0,s.jsx)(r,{...e,children:(0,s.jsx)(o,{...e})}):o(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2025-05-07-release-20255.md"]={toc:[{id:"备份系统的又一次迭代",text:"备份系统的又一次迭代",depth:2},{id:"按位置设置备份保留策略",text:"按位置设置备份保留策略",depth:3},{id:"升级-home-assistant-operating-system-前进行备份",text:"升级 Home Assistant Operating System 前进行备份",depth:3},{id:"为升级设置默认备份偏好",text:"为升级设置默认备份偏好",depth:3},{id:"重启时等待备份完成",text:"重启时等待备份完成",depth:3},{id:"为-home-assistant-link-订阅者提供大量新的文本转语音语音变体",text:"为 Home Assistant Link 订阅者提供大量新的文本转语音语音变体",depth:2},{id:"选择实体",text:"选择实体",depth:2},{id:"z-wave-long-range-支持和改进的-smart-start",text:"Z-Wave Long Range 支持和改进的 Smart Start",depth:2},{id:"集成",text:"集成",depth:2},{id:"新集成",text:"新集成",depth:3},{id:"现有集成的显著改进",text:"现有集成的显著改进",depth:3},{id:"集成质量评级成就",text:"集成质量评级成就",depth:3},{id:"现在可以通过用户界面进行设置",text:"现在可以通过用户界面进行设置",depth:3},{id:"告别以下集成",text:"告别以下集成",depth:3},{id:"其他值得注意的变化",text:"其他值得注意的变化",depth:2},{id:"仪表盘上的徽章现在可以换行或滚动",text:"仪表盘上的徽章现在可以换行或滚动",depth:2},{id:"改进了在自动化和脚本中使用模板时的用户界面体验",text:"改进了在自动化和脚本中使用模板时的用户界面体验",depth:2},{id:"直接将自动化和脚本的-yaml-粘贴到用户界面中",text:"直接将自动化和脚本的 YAML 粘贴到用户界面中",depth:2},{id:"了解-home-assistant-正在发现什么",text:"了解 Home Assistant 正在发现什么",depth:2},{id:"补丁版本",text:"补丁版本",depth:2},{id:"202551---5-月-9-日",text:"2025.5.1 - 5 月 9 日",depth:3},{id:"202552---5-月-16-日",text:"2025.5.2 - 5 月 16 日",depth:3},{id:"202553---5-月-23-日",text:"2025.5.3 - 5 月 23 日",depth:3},{id:"需要帮助加入社区",text:"需要帮助？加入社区！",depth:2},{id:"向后不兼容的变更",text:"向后不兼容的变更",depth:2},{id:"所有变更",text:"所有变更",depth:2}],title:"2025.5：两百万用户，越来越好",headingTitle:"2025.5：两百万用户，越来越好",frontmatter:{title:"2025.5：两百万用户，越来越好",description:"以体验优化庆祝200万用户！享受更智能的备份（支持按位置设置保留策略）、Z-Wave Long Range 支持、改进的实体选择体验、Home Assistant Link 新增的大量语音，以及直接将 YAML 粘贴到自动化中的便捷功能。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"以体验优化庆祝200万用户！享受更智能的备份（支持按位置设置保留策略）、Z-Wave Long Range 支持、改进的实体选择体验、Home Assistant Link 新增的大量语音，以及直接将 YAML 粘贴到自动化中的便捷功能。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},n.d(r,{},{default:l})}}]);