"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["9gi"],{VNA(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function t(e){let s={a:"a",blockquote:"blockquote",code:"code",div:"div",em:"em",h1:"h1",h2:"h2",iframe:"iframe",img:"img",li:"li",p:"p",strong:"strong",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"yaml-的未来",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-的未来",children:"#"}),"YAML 的未来"]}),`
`,(0,i.jsx)(s.p,{children:'最近，社区中出现了关于"集成将通过前端提供"以及"部分集成移除 YAML 支持"这一公告的评论和提问。'}),`
`,(0,i.jsx)(s.p,{children:"这引发了一些需要回应的疑问和观点。归根结底，主要是这一个问题："}),`
`,(0,i.jsxs)(s.blockquote,{children:[`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.em,{children:'"YAML 要被取消了吗？"'})}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["这个问题的答案是：",(0,i.jsxs)(s.em,{children:['"',(0,i.jsx)(s.strong,{children:"不！"}),'，但是……"']})]}),`
`,(0,i.jsx)(s.p,{children:'意识到你可能不喜欢这个含糊的回答，也许你正在寻找一个干脆简单的"不"。然而，事情要更复杂一些。'}),`
`,(0,i.jsx)(s.p,{children:"这篇博文旨在让这个问题更加清晰，让每个人都知道为什么现在的情况是这样，以及未来配置 Home Assistant 的方向。"}),`
`,(0,i.jsxs)(s.h2,{id:"通过-ui-启用配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通过-ui-启用配置",children:"#"}),"通过 UI 启用配置"]}),`
`,(0,i.jsx)(s.p,{children:"在谈论 YAML 之前，先解释一下引入所有这些 UI 功能背后的原因。"}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant 项目在过去几年里以惊人的速度增长。作为少数几个提供本地家庭自动化平台、并将隐私放在首位的解决方案之一，它吸引了地球上各种各样的人。"}),`
`,(0,i.jsx)(s.p,{children:"起初，Home Assistant 是一个小项目；面向开发者和精通技术的人。随着隐私关注度的增长，以及家庭中 IoT 设备普及程度的提高，这个项目获得了关注；吸引了大量并不总是精通技术的新社区成员。"}),`
`,(0,i.jsx)(s.p,{children:"这很棒，但这也意味着我们需要做出调整，让每个人都能方便地使用。我们希望每个人都能享受我们一直在享受的东西。无论你的经验水平如何。"}),`
`,(0,i.jsx)(s.p,{children:"考虑到这一点，通过用户界面启用并赋能用户管理他们的 Home Assistant 实例是必要的。这不仅是为了技术能力较弱的人，因为它还带来了便利，许多技术能力强的用户也喜欢并偏好这种方式。"}),`
`,(0,i.jsxs)(s.p,{children:["目标：",(0,i.jsx)(s.em,{children:(0,i.jsx)(s.strong,{children:"让事情变得更简单。"})})]}),`
`,(0,i.jsx)(s.p,{children:"让事情变得更简单是目前的主要焦点。"}),`
`,(0,i.jsxs)(s.h2,{id:"不向后兼容的变更",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不向后兼容的变更",children:"#"}),"不向后兼容的变更"]}),`
`,(0,i.jsx)(s.p,{children:"我们都不喜欢它们，那些新版本发布时的不向后兼容变更。我们都会浏览发布说明，希望自己不受该版本中任何变更的影响。"}),`
`,(0,i.jsx)(s.p,{children:"使用 UI 配置有一个很大的好处：Home Assistant 会为你管理那部分配置，并处理升级和迁移。这几乎消除了遇到破坏性变更的可能性，而我们同样讨厌这种变更。"}),`
`,(0,i.jsxs)(s.h2,{id:"可分享性与安全性",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可分享性与安全性",children:"#"}),"可分享性与安全性"]}),`
`,(0,i.jsxs)(s.p,{children:["这是 ",(0,i.jsx)(s.a,{href:"https://youtu.be/tc17q1Zn0Xs?t=1809",rel:"noopener noreferrer",target:"_blank",children:"2019 年 State of the Union 期间展示的"})," 一张幻灯片的截图："]}),`
`,(0,i.jsxs)(s.p,{className:"img",children:[`
`,(0,i.jsx)(s.img,{src:"/home-assistant/images/blog/2020-04-14-the-future-of-yaml/sharing.png",alt:"Presentation slide showed during the State of the Union 2019"}),`
  2019 年 State of the Union 期间展示的演示幻灯片。
`]}),`
`,(0,i.jsxs)(s.p,{children:["我们都喜欢分享自己的经验，因此也会分享配置的一部分。GitHub 上",(0,i.jsx)(s.a,{href:"https://github.com/topics/home-assistant-config",rel:"noopener noreferrer",target:"_blank",children:"满是"}),"分享人们家庭配置的仓库。"]}),`
`,(0,i.jsx)(s.p,{children:"这很棒！分享想法，为我们所有人提供灵感！"}),`
`,(0,i.jsx)(s.p,{children:"但这有一个很大的缺点，那就是隐私和安全。有很多东西我们不想分享。例如，我们的密码、敏感的（个人）信息或（历史）数据。"}),`
`,(0,i.jsx)(s.p,{children:"再稍微技术一点：使用 OAuth2 作为身份验证方式与例如 Somfy 这样的服务集成的集成，根本不需要存储用户名/密码。"}),`
`,(0,i.jsxs)(s.h2,{id:"yaml-与-ui-并存",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-与-ui-并存",children:"#"}),"YAML 与 UI 并存"]}),`
`,(0,i.jsxs)(s.p,{children:['Home Assistant 正在朝着更好地分离 YAML 配置与 UI 配置的方向发展。这已经部分体现在地理位置区域、Lovelace 以及最近引入的"辅助元素"（在 YAML 中也称为 ',(0,i.jsx)(s.code,{children:"input_*"})," 集成）等功能中。"]}),`
`,(0,i.jsx)(s.p,{children:"地理位置区域可以通过 UI 和 YAML 进行配置（甚至可以同时使用！）。在考虑已配置的地理位置区域时，Home Assistant 会加载这两种配置来源，并且两者都可以在不重启 Home Assistant 的情况下即时更改。"}),`
`,(0,i.jsx)(s.p,{children:"未来，Home Assistant 将越来越多地朝着这个概念发展。这让每个人都可以使用自己偏好的方式。"}),`
`,(0,i.jsx)(s.p,{children:"在这些情况下，YAML 支持通过添加重新加载等功能得到了扩展和改进，并移除了会干扰你 YAML 文件的部分。"}),`
`,(0,i.jsxs)(s.h2,{id:"我们仍然是一个开源项目",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我们仍然是一个开源项目",children:"#"}),"我们仍然是一个开源项目"]}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant 是一个开源项目，依赖于贡献者添加那些出色的集成、维护它们并扩展其功能，使其更加强大。"}),`
`,(0,i.jsx)(s.p,{children:"这些贡献者在他们的空闲时间做这些事，我们所有人都对此永远心怀感激。正是他们的工作让 Home Assistant 能够做到今天所能做到的一切。正是它自动化了你的家。"}),`
`,(0,i.jsx)(s.p,{children:"那么，那些移除 YAML 支持的集成怎么办呢？"}),`
`,(0,i.jsx)(s.p,{children:"一些贡献者决定移除 YAML 支持，以减轻他们的维护和支持负担。投入（以同时维护两种能力）的精力可能太多且复杂。我们必须理解并接受这一点。如果我们不这样做，贡献者可能干脆停止贡献。"}),`
`,(0,i.jsx)(s.p,{children:"不幸的是，这样的改动会造成不向后兼容的变更，并且常常导致一些非常打击积极性的评论，针对贡献者和整个项目。这对每个人都有害，因为贡献者会失去动力，甚至更糟的是，不想实现新功能或做出破坏性变更。"}),`
`,(0,i.jsx)(s.p,{children:"这会阻碍我们的项目目标，减缓创新，并带来失去贡献者和维护者的风险。最终，会给每个人带来更大的损失。"}),`
`,(0,i.jsxs)(s.h2,{id:"yaml-的未来-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-的未来-1",children:"#"}),"YAML 的未来"]}),`
`,(0,i.jsx)(s.p,{children:"那么，在上述所有背景之下：YAML 的未来是什么？"}),`
`,(0,i.jsxs)(s.p,{children:["截至今天，",(0,i.jsx)(s.a,{href:"https://github.com/home-assistant/architecture/blob/master/adr/0010-integration-configuration.md",rel:"noopener noreferrer",target:"_blank",children:"ADR-0010"}),"（架构决策记录）已获批准，其中规定："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"任何与设备和/或服务通信的新集成，必须使用通过 UI 的配置。仅在极少数情况下才允许通过 YAML 进行配置，具体情况将逐案确定。"}),`
`,(0,i.jsx)(s.li,{children:"与设备和/或服务通信的现有集成，允许并鼓励实现通过 UI 的配置，并移除 YAML 支持。"}),`
`,(0,i.jsx)(s.li,{children:"我们将不再接受对与设备和/或服务通信的现有集成的 YAML 配置的任何更改。"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"那么最终，YAML 中还保留哪些内容呢？"}),`
`,(0,i.jsx)(s.p,{children:"所有其他不与设备和/或服务通信的集成，都通过 YAML 或存储集合（Storage Collections，它们同时支持 YAML 和 UI 能力，例如 Lovelace 和地理位置区域所使用的）进行配置。这些其他集成的示例："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"集成传输方式的集成。这些集成允许用户定义自己的协议，例如 MQTT、串口、GPIO。"}),`
`,(0,i.jsx)(s.li,{children:"处理 Home Assistant 数据并将其提供给其他集成的集成，例如 template、stats、derivative、utility meter。"}),`
`,(0,i.jsx)(s.li,{children:"提供自动化的集成，例如 automation、device_sun_light_trigger、alert。"}),`
`,(0,i.jsx)(s.li,{children:"帮助控制设备和服务的集成，例如 script、scene。"}),`
`,(0,i.jsx)(s.li,{children:"将 Home Assistant 数据暴露给其他服务的集成，例如 Google Assistant、HomeKit。"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"这个 ADR 旨在为每个人消除困惑和疑问，建立在既定目标之上（如 State of the Union 期间所展示的），并为我们的贡献者设定了工作准则。这个 ADR 为我们所有人带来了清晰的方向。"}),`
`,(0,i.jsxs)(s.h2,{id:"破除迷思",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#破除迷思",children:"#"}),"破除迷思"]}),`
`,(0,i.jsx)(s.p,{children:"在社区中提出的担忧和评论中，有些评论被多次发现。请注意，这些并非确切的引述，因为我们不想针对任何个人。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.em,{children:'"备份变得更难了！"'})}),`
`,(0,i.jsxs)(s.p,{children:["使用 Home Assistant 的快照功能，这不是问题。但是，如果你在仅运行 Core 的系统上手动备份，你需要确保也备份 ",(0,i.jsx)(s.code,{children:".storage"})," 文件夹（希望你已经在这样做了）。否则，没有任何区别。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.em,{children:'"如果集成不支持 YAML，测试我的配置就更难了。"'})}),`
`,(0,i.jsx)(s.p,{children:"YAML 配置测试通常用于查看特定的 YAML 配置对（更新版本的）Home Assistant 是否仍然有效。对于通过 UI 设置的集成，这不是问题，因为 Home Assistant 会确保数据结构在版本之间兼容，并为你进行迁移。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.em,{children:'"我喜欢使用一个私有 git 仓库来存储我所有的数据，包括我的敏感数据，因为它不是公开的。没有 YAML 这就不可能了。"'})}),`
`,(0,i.jsxs)(s.p,{children:["这实际上并不正确，",(0,i.jsx)(s.code,{children:".storage"})," 文件夹以 JSON 格式包含所有 Home Assistant 管理的配置文件，在这些情况下，可以将其存储在 git 仓库中并进行版本管理。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"yaml-要被取消了吗",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-要被取消了吗",children:"#"}),"YAML 要被取消了吗？"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"不"}),"！"]}),`
`,(0,i.jsx)(s.p,{children:"对于我们喜欢公开分享的东西，它不会被取消。对于我们目前无法提供 UI 的高级功能，它也将继续可用。目标不是逐步淘汰 YAML，目标是打造世界上最好、人人易用的家庭自动化平台。让所有经验水平的用户都能享受我们共同热爱的这个美妙爱好，并让每个人都能专注于最重要的事情：自动化我们的家。"}),`
`,(0,i.jsx)(s.p,{children:"最后附上 2019 年 State of the Union 的 YouTube 录制视频，从讨论这一话题的部分开始。"}),`
`,(0,i.jsxs)(s.div,{className:"videoWrapper",children:[`
  `,(0,i.jsx)(s.iframe,{width:"560",height:"315",src:"https://www.youtube-nocookie.com/embed/tc17q1Zn0Xs?start=1809&end=2030",frameBorder:"0",allowFullScreen:!0}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"home-assistant-播客特别节目",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-播客特别节目",children:"#"}),"Home Assistant 播客特别节目"]}),`
`,(0,i.jsxs)(s.p,{children:["Home Assistant 播客发布了一期特别节目。在这一期中，",(0,i.jsx)(s.a,{href:"https://twitter.com/philhawthorne",rel:"noopener noreferrer",target:"_blank",children:"Phil"})," 和 ",(0,i.jsx)(s.a,{href:"https://twitter.com/rohank9",rel:"noopener noreferrer",target:"_blank",children:"Rohan"})," 与 ",(0,i.jsx)(s.a,{href:"https://twitter.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"Paulus"})," 讨论了这篇博文中宣布的变更。"]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://hasspodcast.io/x001/",rel:"noopener noreferrer",target:"_blank",children:"点击这里收听播客"})})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2020-04-14-the-future-of-yaml.md"]={toc:[{id:"通过-ui-启用配置",text:"通过 UI 启用配置",depth:2},{id:"不向后兼容的变更",text:"不向后兼容的变更",depth:2},{id:"可分享性与安全性",text:"可分享性与安全性",depth:2},{id:"yaml-与-ui-并存",text:"YAML 与 UI 并存",depth:2},{id:"我们仍然是一个开源项目",text:"我们仍然是一个开源项目",depth:2},{id:"yaml-的未来-1",text:"YAML 的未来",depth:2},{id:"破除迷思",text:"破除迷思",depth:2},{id:"yaml-要被取消了吗",text:"YAML 要被取消了吗？",depth:2},{id:"home-assistant-播客特别节目",text:"Home Assistant 播客特别节目",depth:2}],title:"YAML 的未来",headingTitle:"YAML 的未来",frontmatter:{title:"YAML 的未来",description:'一篇回答"YAML 会消失吗？"这一问题的博客文章。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。',search:!1},description:'一篇回答"YAML 会消失吗？"这一问题的博客文章。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。'},r.d(s,{},{default:h})}}]);