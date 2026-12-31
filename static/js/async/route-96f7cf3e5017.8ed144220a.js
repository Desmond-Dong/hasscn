"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([[386],{pAR(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l"),t=r.r("A");function h(s){let e={a:"a",b:"b",em:"em",h1:"h1",h2:"h2",h3:"h3",hr:"hr",img:"img",li:"li",p:"p",strong:"strong",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"安全披露-2自定义集成-hacsfont-awesome-等存在漏洞",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安全披露-2自定义集成-hacsfont-awesome-等存在漏洞",children:"#"}),"安全披露 2：自定义集成 HACS、Font Awesome 等存在漏洞"]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/blog/2021-01-security-disclosure2/social.png",alt:"请注意阅读"})}),`
`,(0,n.jsx)(t.P,{type:"note",title:"Note",children:(0,n.jsxs)(e.p,{children:[`
从 Home Assistant 2026.11 开始，HACS 已作为`,(0,n.jsx)(e.a,{href:"/home-assistant/integrations/marketplace/index.html",children:"市场"}),"内置于 Home Assistant 中。本文描述的是撰写时点的 HACS。"]})}),`
`,(0,n.jsxs)(e.p,{children:["这篇博客看起来与",(0,n.jsx)(e.a,{href:"/home-assistant/blog/2021-01-21-security-disclosure/index.html",children:"昨天的安全披露"}),"非常相似。但是，",(0,n.jsx)(e.strong,{children:"这是一次新的披露"}),"，涉及一个类似的问题。我们希望确保信息完整。"]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsxs)(e.em,{children:["这是关于在 ",(0,n.jsx)(e.b,{children:"第三方自定义集成"}),"中发现的安全漏洞的披露。自定义集成并非由 Home Assistant 创建和/或维护。用户安装它们需自担风险。我们希望告知您这些信息，因为所发现的漏洞会影响您的 Home Assistant 实例的安全。"]})}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.em,{children:"如果您不使用自定义集成，您的 Home Assistant 不受此漏洞影响。如果您使用自定义集成，并且使用了受影响的集成之一，您的实例可能存在漏洞。"})}),`
`,(0,n.jsx)(e.p,{children:"TL;DR："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"发现多个自定义集成允许攻击者在未登录的情况下窃取任意文件。之前实施的修复措施并不充分。"}),`
`,(0,n.jsxs)(e.li,{children:["请尽快升级 Home Assistant。Home Assistant Core ",(0,n.jsx)(e.strong,{children:"2021.1.5"})," 增加了缓解措施，以防止该问题发生。"]}),`
`,(0,n.jsx)(e.li,{children:"将自定义集成升级到已修复的版本，或从您的安装中移除它们。"}),`
`,(0,n.jsx)(e.li,{children:"如果您使用过任何已知存在漏洞的自定义集成，我们建议您更新您的凭据。"}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["2021 年 1 月 23 日星期六上午，Home Assistant 项目收到安全研究员 Nathan Brady 关于一个安全漏洞的报告。这让我们对",(0,n.jsx)(e.a,{href:"/home-assistant/blog/2021-01-21-security-disclosure/index.html",children:"之前安全漏洞"}),"修复的实现有了更多了解。我们了解到，并非所有实施了安全补丁的自定义集成都能充分抵御该问题。"]}),`
`,(0,n.jsx)(e.p,{children:"我们验证了在之前安全披露中发现存在漏洞的所有自定义集成的修复情况。结论是，一些自定义集成在未通过 Home Assistant 身份验证的情况下，仍然容易受到目录遍历攻击。这允许攻击者在无需登录的情况下访问任意文件。这种访问包括您可能已存储的、用于让 Home Assistant 访问其他服务的任何凭据。"}),`
`,(0,n.jsx)(e.p,{children:"我们已负责任地向这些自定义集成的作者披露了这些问题，并与他们合作修复了他们的集成。"}),`
`,(0,n.jsx)(e.p,{children:"以下集成已被发现存在问题："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"https://github.com/hacs/integration",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Community Store"}),"（HACS）——已在 ",(0,n.jsx)(e.strong,{children:"1.10.1"})," 中修复"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"https://github.com/thomasloven/hass-fontawesome",rel:"noopener noreferrer",target:"_blank",children:"Font Awesome"}),"——已在 ",(0,n.jsx)(e.strong,{children:"1.3.1"})," 中修复"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"https://github.com/akasma74/Hass-Custom-Alarm",rel:"noopener noreferrer",target:"_blank",children:"BWAlarm (ak74 edition)"}),"——已在 ",(0,n.jsx)(e.strong,{children:"1.12.9"})," 中修复"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"https://github.com/vigonotion/hass-simpleicons",rel:"noopener noreferrer",target:"_blank",children:"Simple Icons"}),"——已在 ",(0,n.jsx)(e.strong,{children:"1.11.0"})," 中修复"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["请务必同时阅读",(0,n.jsx)(e.a,{href:"/home-assistant/blog/2021-01-21-security-disclosure/index.html",children:"之前的安全披露"}),"。虽然这个特定的安全漏洞可能不会影响到您，但您可能会受到之前发现的漏洞的影响。"]}),`
`,(0,n.jsx)(e.p,{children:"除了与自定义集成作者合作之外，还采取了以下措施来帮助保护用户："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["Home Assistant 发布了 Home Assistant Core ",(0,n.jsx)(e.strong,{children:"2021.1.5"}),"，增加了额外保护，在到达存在漏洞的代码之前阻止目录遍历攻击。这可以防止所有已发现漏洞被利用。"]}),`
`,(0,n.jsx)(e.li,{children:"这份安全披露已被广泛分享，并从 Home Assistant 网站和论坛的横幅链接。"}),`
`,(0,n.jsx)(e.li,{children:"当发现使用自定义集成的可能不安全的安装时，Home Assistant Supervisor 会通知用户。"}),`
`,(0,n.jsx)(e.li,{children:"Android 和 iOS 应用已更新，当用户的 Home Assistant 实例可能不安全时会通知用户。"}),`
`,(0,n.jsx)(e.li,{children:"Nabu Casa 更新了其功能，以限制通过 Home Assistant Link（前身为 Home Assistant Cloud）的远程访问，并阻止运行不安全 Home Assistant Core 版本的实例。"}),`
`,(0,n.jsxs)(e.li,{children:["已在 ",(0,n.jsx)(e.a,{href:"https://alerts.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"alerts.home-assistant.io"})," 上发布了警报。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"好了，在我们第一次重大安全披露的第二天，我们又披露了第二次。这当然不是什么有趣的事，但我们很感激有人负责任地向我们报告。这次我们能够迅速行动，很快完成了所有更新。因此，我们决定立即披露所有信息。"}),`
`,(0,n.jsx)(e.p,{children:"我想强调的是，不允许对这些自定义集成的开发者进行个人骚扰/攻击/侮辱。这将违反我们的行为准则，我们将对此进行强制执行。"}),`
`,(0,n.jsx)(e.p,{children:"Paulus"}),`
`,(0,n.jsxs)(e.h2,{id:"faq",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#faq",children:"#"}),"FAQ"]}),`
`,(0,n.jsx)(e.hr,{}),`
`,(0,n.jsxs)(e.h3,{id:"此漏洞是否已被利用",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#此漏洞是否已被利用",children:"#"}),"此漏洞是否已被利用？"]}),`
`,(0,n.jsx)(e.p,{children:"我们不知道。"})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(h,{...s})}):h(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2021-01-23-security-disclosure2.md"]={toc:[{id:"faq",text:"FAQ",depth:2},{id:"此漏洞是否已被利用",text:"此漏洞是否已被利用？",depth:3}],title:"安全披露 2：自定义集成 HACS、Font Awesome 等存在漏洞",headingTitle:"安全披露 2：自定义集成 HACS、Font Awesome 等存在漏洞",frontmatter:{title:"安全披露 2：自定义集成 HACS、Font Awesome 等存在漏洞",description:"请尽快更新您的 Home Assistant 实例。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"请尽快更新您的 Home Assistant 实例。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},r.d(e,{},{default:l})}}]);