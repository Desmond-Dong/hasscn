"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["9p"],{aUy(e,s,r){r.N(s);var a=r.r("X1"),t=r.r("l");function n(e){let s={a:"a",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li","lite-youtube":"lite-youtube",p:"p",strong:"strong",ul:"ul",...t.R(),...e.components},r=s["lite-youtube"];return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)(s.h1,{id:"321-backup",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#321-backup",children:"#"}),"3…2…1… Backup"]}),`
`,(0,a.jsx)(s.img,{src:"/home-assistant/images/blog/2025-01-backups/art.jpg",alt:"3 2 1 backup"}),`
`,(0,a.jsx)(s.p,{children:'Home Assistant 是一款强大的工具，可以通过家庭自动化为您节省时间和金钱。家中许多相当重要的事物，从供暖到自动喂鱼器，都需要依赖它。然而，随着您的配置日益复杂，维护它——也就是我们所说的"数字家务"——可能成为一项耗时的工作。备份是这项维护工作的关键部分，却常常被忽视，尤其是新用户，往往直到灾难降临、为时已晚才意识到其重要性。'}),`
`,(0,a.jsxs)(s.p,{children:["为了让备份变得轻松省事，我们在",(0,a.jsx)(s.a,{href:"/home-assistant/blog/2025-01-03-release-20251/index.html",children:"最新版本的 Home Assistant"})," 中引入了全新的自动化和异地备份功能。这些改进将使保护您的配置比以往任何时候都更加容易。在新年伊始，我们鼓励您立下一个简单却至关重要的目标：定期备份数据。借助我们的新工具，只需五分钟即可完成设置，并带来长久的安心。"]}),`
`,(0,a.jsxs)(s.p,{children:["请在下方了解更多关于我们备份功能的信息，或者立即",(0,a.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/updates/",rel:"noopener noreferrer",target:"_blank",children:"更新"}),"并访问",(0,a.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/backup/",rel:"noopener noreferrer",target:"_blank",children:"备份"}),"页面开始使用。"]}),`
`,`
`,(0,a.jsxs)(s.h2,{id:"备份里有什么",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#备份里有什么",children:"#"}),"备份里有什么？"]}),`
`,(0,a.jsx)(s.p,{children:"备份对于可靠的智能家居至关重要。它们可以保护您的系统免受硬件故障、自然灾害和网络攻击的影响，让您能够快速恢复运行。一个可靠的备份策略应遵循 3-2-1 原则："}),`
`,(0,a.jsxs)(s.ul,{children:[`
`,(0,a.jsx)(s.li,{children:"数据保留 3 份副本"}),`
`,(0,a.jsx)(s.li,{children:"存储在 2 种不同的介质上"}),`
`,(0,a.jsx)(s.li,{children:"其中 1 份保存在异地"}),`
`]}),`
`,(0,a.jsx)(s.p,{children:"虽然这看起来有些过度，但请设想一下雷击的场景：您的 Home Assistant 系统和任何本地存储（如网络附加存储（NAS））都可能被摧毁。这就是为什么异地备份对于真正的韧性而言是不可或缺的，而一个全面的备份策略应包括："}),`
`,(0,a.jsxs)(s.ul,{children:[`
`,(0,a.jsx)(s.li,{children:"定期且频繁地备份关键数据"}),`
`,(0,a.jsx)(s.li,{children:"遵循 3-2-1 原则以实现冗余"}),`
`,(0,a.jsx)(s.li,{children:"加密备份以防止被盗和损坏"}),`
`,(0,a.jsx)(s.li,{children:"测试备份以确保其可用"}),`
`,(0,a.jsx)(s.li,{children:"明确备份的保留时长"}),`
`]}),`
`,(0,a.jsxs)(s.p,{children:["为了支持这些最佳实践，我们努力推出了自动备份功能，并与异地备份位置提供商（如 ",(0,a.jsx)(s.a,{href:"/home-assistant/cloud/index.html",children:"Home Assistant Link"}),"（前身为 Home Assistant Cloud））实现了无缝集成。这些更新是",(0,a.jsx)(s.a,{href:"/home-assistant/blog/2024-06-12-roadmap-2024h1/index.html#home-assistant-link-peace-of-mind",children:"我们 2024 年路线图"}),"的一部分，通过实施稳健的备份策略，让为用户提供安心保障比以往任何时候都更加容易，并让您的智能家居顺畅运行。"]}),`
`,(0,a.jsxs)(s.h2,{id:"备份从未如此简单",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#备份从未如此简单",children:"#"}),"备份从未如此简单"]}),`
`,(0,a.jsx)(s.img,{src:"/home-assistant/images/blog/2025-01-backups/backups.png",style:{border:"0",boxShadow:"none"},alt:"the backup page"}),`
`,(0,a.jsx)(s.p,{children:"Home Assistant 的备份功能非常出色，可以备份所有设置和附加组件，让恢复过程宛如魔法。它甚至可以在不同的 CPU 架构之间使用！直到最近，在 Home Assistant 中建立 3-2-1 备份策略还并非完全简单直接。这在 Home Assistant 2025.1 中得到了改变，我们通过三项重要的新功能提升了备份体验。"}),`
`,(0,a.jsxs)(s.ul,{children:[`
`,(0,a.jsxs)(s.li,{children:[(0,a.jsx)(s.strong,{children:"自动加密备份"})," - 您现在可以安排每晚或每周进行一次自动备份，确保您随时都有最新的备份可用。"]}),`
`,(0,a.jsxs)(s.li,{children:[(0,a.jsx)(s.strong,{children:"自动清理"})," - 不必再担心备份占满您的磁盘空间，因为您现在可以设置应存储的最大备份数量。"]}),`
`,(0,a.jsxs)(s.li,{children:[(0,a.jsx)(s.strong,{children:"备份位置"})," - 我们为集成添加了一个新系统，用于提供备份位置（也称为",(0,a.jsx)(s.a,{href:"https://developers.home-assistant.io/docs/core/platform/backup",rel:"noopener noreferrer",target:"_blank",children:"备份代理"}),"），让您可以将备份同步到本地或异地存储。首发支持",(0,a.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/storage/",rel:"noopener noreferrer",target:"_blank",children:"网络共享"}),"和 ",(0,a.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/cloud/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Link"}),"（订阅者无需额外付费），后续还将支持更多位置。"]}),`
`]}),`
`,(0,a.jsxs)(s.h3,{id:"使用备份向导开始",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用备份向导开始",children:"#"}),"使用备份向导开始"]}),`
`,(0,a.jsx)(s.img,{src:"/home-assistant/images/blog/2025-01-backups/wizard.png",style:{border:"0",boxShadow:"none"},alt:"the backup wizard"}),`
`,(0,a.jsx)(s.p,{children:"Home Assistant 2025.1 中的新自动备份功能附带了一个全新、易于使用的备份向导。只需点击几下，您就可以按定期计划备份您的 Home Assistant 系统，并轻松选择备份的存储位置。新用户将会看到向导提示，以确保他们设置好自动加密备份。选择推荐设置即可确保每晚进行一次备份、保留三份备份，并将其上传到所有可用位置。"}),`
`,(0,a.jsxs)(s.h3,{id:"备份位置",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#备份位置",children:"#"}),"备份位置"]}),`
`,(0,a.jsx)(s.img,{src:"/home-assistant/images/blog/2025-01-backups/locations.png",style:{border:"0",boxShadow:"none"},alt:"backup locations"}),`
`,(0,a.jsxs)(s.p,{children:["发布时只有少数几个备份位置可用，但我们已经让开发者能够轻松集成更多位置，因此预计后续会有很多选择。作为",(0,a.jsx)(s.a,{href:"/home-assistant/blog/2024-06-12-roadmap-2024h1/index.html#next-priority-encrypted-cloud-backup",children:"我们的路线图"}),"中重新聚焦智能家居韧性的一部分，云备份已添加到 ",(0,a.jsx)(s.a,{href:"/home-assistant/cloud/index.html",children:"Home Assistant Link"}),"，所有订阅者从第一天起即可使用，无需额外付费。它只存储最新的备份，且必须小于 5GB（如果备份过大无法上传，您会收到通知进行修复）。如果您丢失了其他备份，随时可以前往",(0,a.jsx)(s.a,{href:"https://account.nabucasa.com/",rel:"noopener noreferrer",target:"_blank",children:"您的 Link 账户页面"}),"下载最新备份。"]}),`
`,(0,a.jsx)(s.p,{children:"像这种增强版备份能力这样的 Home Assistant 新功能，只有依靠 Home Assistant Link 订阅者的资金支持才得以实现。在不增加额外费用的情况下为订阅添加备份功能，是我们对他们持续支持最起码的感谢。"}),`
`,(0,a.jsxs)(s.h3,{id:"默认安全",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#默认安全",children:"#"}),"默认安全"]}),`
`,(0,a.jsx)(s.img,{src:"/home-assistant/images/blog/2025-01-backups/encrypt.png",style:{border:"0",boxShadow:"none"},alt:"Encryption key page"}),`
`,(0,a.jsx)(s.p,{children:"备份包含所有 Home Assistant 数据，包括智能家居中每个已集成设备的所有密钥，以及您生活方式的历史记录。这些数据的安全至关重要。通过自动备份和我们倡导的 3-2-1 方式，我们鼓励用户将备份存储在异地。这就是为什么所有自动备份都经过完全加密。"}),`
`,(0,a.jsxs)(s.p,{children:["当用户配置自动备份时，系统会显示加密密钥，并提供下载应急工具包的选项。应急工具包包含所有重要信息，包括",(0,a.jsx)(s.a,{href:"/home-assistant/more-info/backup-emergency-kit.html",children:"如何使用它恢复备份的说明"}),"的链接。如果您不小心删除了应急工具包，可以在",(0,a.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/backup/",rel:"noopener noreferrer",target:"_blank",children:"备份配置页面"}),"重新下载。"]}),`
`,(0,a.jsxs)(s.h4,{id:"将-3-2-1-应用于您的备份",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将-3-2-1-应用于您的备份",children:"#"}),"将 3-2-1 应用于您的备份"]}),`
`,(0,a.jsx)(s.p,{children:(0,a.jsx)(r,{videoid:"nSSkMVBqChM",videotitle:"How to setup automatic backups"})}),`
`,(0,a.jsxs)(s.p,{children:["请观看上面的视频教程，或阅读我们的文档，了解更多关于设置",(0,a.jsx)(s.a,{href:"/home-assistant/integrations/backup/index.html",children:"自动和异地备份"}),"的信息。"]}),`
`,(0,a.jsxs)(s.h2,{id:"结语",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#结语",children:"#"}),"结语"]}),`
`,(0,a.jsx)(s.p,{children:"很多时候，刚刚开启智能家居之旅的人前进得稍快了一些，犯了一个导致一些停机时间的错误。这会影响家庭对系统的信心，因为本应让生活更轻松的东西反而被认为不可靠。请避免这个早期的陷阱，通过 3-2-1 备份构建一个有韧性的智能家居。"})]})}function i(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,a.jsx)(s,{...e,children:(0,a.jsx)(n,{...e})}):n(e)}i.__RSPRESS_PAGE_META={},i.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2025-01-03-3-2-1-backup.md"]={toc:[{id:"备份里有什么",text:"备份里有什么？",depth:2},{id:"备份从未如此简单",text:"备份从未如此简单",depth:2},{id:"使用备份向导开始",text:"使用备份向导开始",depth:3},{id:"备份位置",text:"备份位置",depth:3},{id:"默认安全",text:"默认安全",depth:3},{id:"将-3-2-1-应用于您的备份",text:"将 3-2-1 应用于您的备份",depth:4},{id:"结语",text:"结语",depth:2}],title:"3…2…1… Backup",headingTitle:"3…2…1… Backup",frontmatter:{title:"3…2…1… Backup",description:"停下手头的事情，花 5 分钟设置自动加密备份，让您的智能家居顺畅运行。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"停下手头的事情，花 5 分钟设置自动加密备份，让您的智能家居顺畅运行。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},r.d(s,{},{default:i})}}]);