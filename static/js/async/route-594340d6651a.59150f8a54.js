"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["7n7"],{C3(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),t=r.r("A");function a(e){let s={a:"a",b:"b",em:"em",h1:"h1",h2:"h2",h3:"h3",hr:"hr",img:"img",li:"li",p:"p",strong:"strong",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"安全披露自定义集成-hacsdwains-dashboardfont-awesome-等存在安全漏洞",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安全披露自定义集成-hacsdwains-dashboardfont-awesome-等存在安全漏洞",children:"#"}),"安全披露：自定义集成 HACS、Dwains Dashboard、Font Awesome 等存在安全漏洞"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/blog/2021-01-security-disclosure/social.png",alt:"请注意阅读"})}),`
`,(0,n.jsx)(t.P,{type:"note",title:"Note",children:(0,n.jsxs)(s.p,{children:[`
自 Home Assistant 2026.11 起，HACS 已作为`,(0,n.jsx)(s.a,{href:"/home-assistant/integrations/marketplace/index.html",children:"市场"}),"内置于 Home Assistant 中。本文描述的是撰写时的 HACS。"]})}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsxs)(s.em,{children:["这是关于在 ",(0,n.jsx)(s.b,{children:"第三方自定义集成"}),"中发现的安全漏洞的披露。自定义集成并非由 Home Assistant 创建和/或维护。用户安装它们需自担风险。我们希望告知您这些情况，因为所发现的漏洞会影响您的 Home Assistant 实例的安全。"]})}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.em,{children:"如果您不使用自定义集成，您的 Home Assistant 不受影响。如果您使用自定义集成，并且使用了受影响的集成之一，您的实例可能存在风险。"})}),`
`,(0,n.jsx)(s.p,{children:"TL;DR："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"发现多个自定义集成允许攻击者在未登录的情况下窃取任意文件。"}),`
`,(0,n.jsx)(s.li,{children:"请尽快升级 Home Assistant。Home Assistant Core 2021.1.3 增加了额外的保护措施，可阻止攻击者触及自定义集成中的易受攻击代码。"}),`
`,(0,n.jsx)(s.li,{children:"将自定义集成升级到已修复的版本，或从您的安装中移除它们。"}),`
`,(0,n.jsx)(s.li,{children:"如果您使用过任何已知存在漏洞的自定义集成，我们建议您更新您的凭据。"}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["2021 年 1 月 14 日（星期四）上午，自定义集成 Home Assistant Community Store（HACS）项目收到",(0,n.jsx)(s.a,{href:"https://www.linkedin.com/in/oriel-goel/",rel:"noopener noreferrer",target:"_blank",children:"安全研究员 Oriel Goel"})," 关于一个安全漏洞的通知。该漏洞可通过未经身份验证的 webview 进行目录遍历攻击，使攻击者能够访问 Home Assistant 进程可访问的任何文件。这种访问包括您可能已存储的、用于让 Home Assistant 访问其他服务的任何凭据。"]}),`
`,(0,n.jsx)(s.p,{children:"我们开始研究其他哪些自定义集成可能受到影响，并发现了更多。我们已负责任地向这些自定义集成的作者披露了这些问题，并与他们合作修复了他们的集成。"}),`
`,(0,n.jsx)(s.p,{children:"以下集成已被发现存在问题："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"https://github.com/hacs/integration",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Community Store"}),"（HACS）—— 已在 1.10.0 中修复"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"https://github.com/dwainscheeren/dwains-lovelace-dashboard",rel:"noopener noreferrer",target:"_blank",children:"Dwains Lovelace Dashboard"})," —— 已在 2.0.1 中修复"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"https://github.com/thomasloven/hass-fontawesome",rel:"noopener noreferrer",target:"_blank",children:"Font Awesome"})," —— 已在 1.3.0 中修复"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"https://github.com/akasma74/Hass-Custom-Alarm",rel:"noopener noreferrer",target:"_blank",children:"BWAlarm (ak74 edition)"})," —— 已在 1.12.8 中修复"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"https://github.com/vigonotion/hass-simpleicons",rel:"noopener noreferrer",target:"_blank",children:"Simple Icons"})," —— 已在 1.10.0 中修复"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"https://github.com/custom-components/custom_updater/",rel:"noopener noreferrer",target:"_blank",children:"Custom Updater"}),"（已弃用）—— 已在最新提交中修复"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"我们未能联系到以下集成的作者。您应尽快移除此自定义集成："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"https://github.com/Armaell/home-assistant-custom-icons-loader",rel:"noopener noreferrer",target:"_blank",children:"Custom icons"})," —— 未修复"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"以下集成被发现存在上述安全漏洞的一种变体。它允许目录遍历攻击，但要求攻击者已通过身份验证。我们未能联系到其作者："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"https://github.com/yunsean/hass-album/",rel:"noopener noreferrer",target:"_blank",children:"Hass-album"})," —— 未修复"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"如果您使用过上述任何自定义集成，我们建议您更新您的凭据。"}),`
`,(0,n.jsx)(s.p,{children:"除了与自定义集成作者合作之外，还采取了以下措施来帮助保护用户："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Home Assistant 发布了 Home Assistant Core 2021.1.3，增加了额外的保护，在触及易受攻击代码之前阻止目录遍历攻击。这防止了所有已发现漏洞被滥用。"}),`
`,(0,n.jsxs)(s.li,{children:["Home Assistant 发布了一份",(0,n.jsx)(s.a,{href:"https://www.home-assistant.io/blog/2021/01/14/security-bulletin/",rel:"noopener noreferrer",target:"_blank",children:"安全公告"}),"，强烈敦促用户升级其 Home Assistant 实例。该公告已被广泛分享，并从 Home Assistant 网站和论坛的横幅链接。"]}),`
`,(0,n.jsx)(s.li,{children:"当发现使用自定义集成的可能不安全的安装时，Home Assistant Supervisor 会通知用户。"}),`
`,(0,n.jsx)(s.li,{children:"适用于 Android 和 iOS 的 Home Assistant Companion 应用已更新，当用户的 Home Assistant 实例可能不安全时会通知用户。"}),`
`,(0,n.jsx)(s.li,{children:"Nabu Casa 已将安全公告通过电子邮件发送给所有 Home Assistant Link（前身为 Home Assistant Cloud）订阅者和试用用户。"}),`
`,(0,n.jsxs)(s.li,{children:["Nabu Casa 启用了其通过 Home Assistant Link ",(0,n.jsx)(s.a,{href:"https://www.nabucasa.com/config/remote/#insecure-versions",rel:"noopener noreferrer",target:"_blank",children:"限制远程访问"}),"的功能，并阻止运行不安全版本 Home Assistant 的实例。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"看，发生这种事情确实很糟糕。我们列出的自定义集成都是开源的，由志愿者在业余时间维护。他们通常独自工作，因此漏洞更容易未被发现。但更多的眼睛也不能保证软件没有漏洞。这样的事情时不时会发生在任何软件上。"}),`
`,(0,n.jsx)(s.p,{children:"我想强调的是，不允许对这些自定义集成的开发者进行人身骚扰/攻击/侮辱。这将违反我们的行为准则，我们将予以执行。"}),`
`,(0,n.jsx)(s.p,{children:"作为 Home Assistant，我们本可以为应对这种情况做更多准备。我们目前正在探索添加新的可选功能，以便通知用户，并允许 Home Assistant 预先采取行动修补漏洞。"}),`
`,(0,n.jsx)(s.p,{children:"Paulus"}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"编辑：2021 年 1 月 23 日"}),"：在此",(0,n.jsx)(s.a,{href:"/home-assistant/blog/2021-01-23-security-disclosure2/index.html",children:"第二篇披露文章"}),"中披露了更多安全漏洞。"]}),`
`,(0,n.jsxs)(s.h2,{id:"faq",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#faq",children:"#"}),"FAQ"]}),`
`,(0,n.jsx)(s.hr,{}),`
`,(0,n.jsxs)(s.h3,{id:"为什么你们没有在第一份安全公告中公布这些自定义集成的名称",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为什么你们没有在第一份安全公告中公布这些自定义集成的名称",children:"#"}),"为什么你们没有在第一份安全公告中公布这些自定义集成的名称？"]}),`
`,(0,n.jsx)(s.p,{children:"当我们发现这些问题时，我们向受影响的自定义集成的作者进行了披露，并给他们时间修复问题并发布新版本。这是披露安全漏洞时良好且常见的做法。"}),`
`,(0,n.jsx)(s.p,{children:"由于其中一些自定义集成相当流行，我们还决定发布一份安全公告，敦促 Home Assistant 用户升级其实例。我们确保提供了足够的信息，让用户能够解决该漏洞。"}),`
`,(0,n.jsxs)(s.h3,{id:"该漏洞是否已被滥用",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#该漏洞是否已被滥用",children:"#"}),"该漏洞是否已被滥用？"]}),`
`,(0,n.jsx)(s.p,{children:"我们不知道。"})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2021-01-21-security-disclosure.md"]={toc:[{id:"faq",text:"FAQ",depth:2},{id:"为什么你们没有在第一份安全公告中公布这些自定义集成的名称",text:"为什么你们没有在第一份安全公告中公布这些自定义集成的名称？",depth:3},{id:"该漏洞是否已被滥用",text:"该漏洞是否已被滥用？",depth:3}],title:"安全披露：自定义集成 HACS、Dwains Dashboard、Font Awesome 等存在安全漏洞",headingTitle:"安全披露：自定义集成 HACS、Dwains Dashboard、Font Awesome 等存在安全漏洞",frontmatter:{title:"安全披露：自定义集成 HACS、Dwains Dashboard、Font Awesome 等存在安全漏洞",description:"请尽快更新你的 Home Assistant 实例。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"请尽快更新你的 Home Assistant 实例。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},r.d(s,{},{default:o})}}]);