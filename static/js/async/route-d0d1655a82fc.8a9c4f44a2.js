"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["0z"],{hN(s,e,t){t.N(e);var n=t.r("X1"),i=t.r("l");function a(s){let e={a:"a",code:"code",em:"em",h2:"h2",h3:"h3",h4:"h4",li:"li",p:"p",pre:"pre",span:"span",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(e.p,{children:"今天我们宣布 Home Assistant 传奇的下一步：Home Assistant Link（前身为 Home Assistant Cloud）。Home Assistant Link 的目标是弥合您本地 Home Assistant 实例与云端服务之间的鸿沟，同时提供最大程度的安全性和隐私保护。"}),`
`,(0,n.jsxs)(e.p,{children:["第一个通过 Home Assistant Link 支持的服务是 Amazon Alexa Smart Home 技能。此集成（integration）将允许您通过 Amazon Alexa 控制 Home Assistant 中的所有设备。您可以说 ",(0,n.jsx)(e.em,{children:'"Alexa，打开厨房的灯"'}),"，然后您本地的 Home Assistant 就会打开灯。因为是 Alexa 与 Home Assistant 通信，所以灯是什么类型并不重要！任何连接到 Home Assistant 的设备都可以工作。IKEA 的灯、一个有 10 年历史的 X10 开关，或者您自己制作的东西。只要 Home Assistant 能控制它，您就可以通过 Alexa 控制它。"]}),`
`,(0,n.jsx)(e.p,{children:"我们在设计 Home Assistant Link 时充分考虑了安全性。当您激活新的 Link 组件（component）时，您的实例将创建一个到 Home Assistant Link 的安全连接。无需任何进一步的配置，也无需将您的实例暴露到互联网上。"}),`
`,(0,n.jsx)(e.p,{children:"像 Alexa 这样的集成会将消息发送到我们的云端，我们会将其转发到您的本地实例进行处理。我们只是将响应转发回 Alexa。这意味着我们不必在云端存储您家的状态，我们只是个信使！"}),`
`,(0,n.jsx)(e.p,{children:"我们今天公开发布 Home Assistant Link 的测试版。在测试期间，Home Assistant Link 将免费使用。我们目前计划将测试版运行至 2018 年 3 月 1 日 0:00 UTC。测试结束后，Home Assistant Link 将成为我们 Community Support 套餐的一部分，价格为每月 5 美元。"}),`
`,(0,n.jsx)(e.p,{children:"通过订阅 Community Support 套餐，您将表达对 Home Assistant 组织、其项目及其社区的支持。这将有助于资助开发、支付我们的运营成本，并让您有权使用 Home Assistant Link。"}),`
`,(0,n.jsx)(e.p,{children:"所以，如果您曾经想过捐款以支持 Home Assistant 和 Hass.io 的开发：那就注册 Home Assistant Link 吧！"}),`
`,(0,n.jsxs)(e.h3,{id:"为什么不接受捐款",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为什么不接受捐款",children:"#"}),"为什么不接受捐款？"]}),`
`,(0,n.jsx)(e.p,{children:"接受捐款的话，您必须说服人们持续捐款，而且很难根据可用资金的数额进行规划。最大的担忧是当资金不足时该怎么办。我们可能不得不关闭服务器，或者再次依赖开发者的钱包。我们可以像 Wikipedia 那样投放求捐广告，但那比投放普通广告更令人厌烦。"}),`
`,(0,n.jsxs)(e.h2,{id:"开始使用",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开始使用",children:"#"}),"开始使用"]}),`
`,(0,n.jsxs)(e.p,{children:["将 Home Assistant 升级到 0.60，并启用 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/cloud/index.html",children:(0,n.jsx)(e.code,{children:"cloud"})})," 和 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/config/index.html",children:(0,n.jsx)(e.code,{children:"config"})})," 组件："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"cloud"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"config"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]})]})})}),`
`,(0,n.jsx)(e.p,{children:"现在重启 Home Assistant 并导航到配置面板。它会提供一个新的 cloud 部分。在这里您可以创建账户并登录。登录后，您的实例将连接到云端。"}),`
`,(0,n.jsx)(e.p,{children:"下一步是配置 Alexa。这可以通过启用 Home Assistant 的 Alexa 技能并关联您的 Home Assistant Link 账户来完成。"}),`
`,(0,n.jsx)(e.p,{children:'完成后，让 Alexa 发现设备（"Alexa，发现设备"），然后您就可以控制它们了："Alexa，打开 <设备名称>"。'}),`
`,(0,n.jsxs)(e.p,{children:["请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/cloud/index.html",children:"Link 组件配置"}),"，了解如何筛选哪些设备会暴露给 Alexa。"]}),`
`,(0,n.jsxs)(e.h2,{id:"常见问题",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常见问题",children:"#"}),"常见问题"]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.em,{children:"最后更新：2018 年 2 月 22 日"})}),`
`,(0,n.jsxs)(e.h4,{id:"我记得-home-assistant-团队不喜欢云端",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我记得-home-assistant-团队不喜欢云端",children:"#"}),"我记得 Home Assistant 团队不喜欢云端？"]}),`
`,(0,n.jsxs)(e.p,{children:["您说得对，",(0,n.jsx)(e.a,{href:"/home-assistant/blog/2016-01-19-perfect-home-automation/index.html#your-system-should-run-at-home-not-in-the-cloud",children:"我们确实不喜欢"}),"！Home Assistant Link 并不是运行本地 Home Assistant 实例的替代方案。所有控制和自动化（automation）仍然在本地运行。"]}),`
`,(0,n.jsx)(e.p,{children:"相反，Home Assistant Link 是您本地实例的扩展。它允许与那些迫使我们通过公开可用的云端端点进行通信的公司（如 Amazon Alexa 和 Google Assistant）进行通信。"}),`
`,(0,n.jsx)(e.p,{children:"Home Assistant Link 仅用于将消息路由到您本地的 Home Assistant 实例。所有消息都在本地处理。"}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.em,{children:"（有些人建议我们改名为 Home Assistant Bridge 以避免这种混淆）"})}),`
`,(0,n.jsxs)(e.h4,{id:"home-assistant-和-hassio-会保持开源吗",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-和-hassio-会保持开源吗",children:"#"}),"Home Assistant 和 Hass.io 会保持开源吗？"]}),`
`,(0,n.jsx)(e.p,{children:"是的。是的。是的！Home Assistant 是数百名开发者共同努力创造神奇作品的成果。唯一需要订阅的是可选的云端功能。"}),`
`,(0,n.jsxs)(e.h4,{id:"alexa-技能的源代码在哪里",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#alexa-技能的源代码在哪里",children:"#"}),"Alexa 技能的源代码在哪里？"]}),`
`,(0,n.jsx)(e.p,{children:"所有消息都在本地处理，因此 Alexa 技能代码是 Home Assistant 代码的一部分。Home Assistant Link 只是将消息路由到您本地的 Home Assistant 实例。这意味着您可以审计源代码，以检查云端能做的所有事情："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"https://github.com/home-assistant/home-assistant/blob/dev/homeassistant/integrations/cloud/iot.py",rel:"noopener noreferrer",target:"_blank",children:"处理传入云端消息的模块"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"https://github.com/home-assistant/home-assistant/blob/dev/homeassistant/integrations/alexa/smart_home.py",rel:"noopener noreferrer",target:"_blank",children:"Alexa Smart Home v3 技能"})}),`
`]}),`
`,(0,n.jsxs)(e.h4,{id:"云端还会有哪些其他功能",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#云端还会有哪些其他功能",children:"#"}),"云端还会有哪些其他功能？"]}),`
`,(0,n.jsx)(e.p,{children:"我们有很多想法！我们不会做出任何承诺，但以下是我们正在研究的一些内容："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"Google Home / Google Assistant Smart Home 技能"}),`
`,(0,n.jsx)(e.li,{children:"允许轻松地将其他云服务关联到 Home Assistant。不再需要在本地折腾 OAuth 流程。例如，关联您的 Fitbit 账户，Fitbit 组件就会出现在 Home Assistant 中。"}),`
`,(0,n.jsx)(e.li,{children:"Hass.io 数据的加密备份"}),`
`,(0,n.jsx)(e.li,{children:"由 AWS Polly 提供支持的文本转语音"}),`
`,(0,n.jsx)(e.li,{children:"供人们向其本地实例发送消息的通用 HTTP 云端点。这将允许人们在 Home Assistant Link 之上构建应用程序。"}),`
`,(0,n.jsx)(e.li,{children:"IFTTT 集成"}),`
`,(0,n.jsx)(e.li,{children:"Alexa 购物清单集成"}),`
`]}),`
`,(0,n.jsxs)(e.h4,{id:"发布时支持哪些国家",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#发布时支持哪些国家",children:"#"}),"发布时支持哪些国家？"]}),`
`,(0,n.jsx)(e.p,{children:"截至 2018 年 2 月，我们已在所有支持 Alexa 的国家/地区上线，日本除外（正在认证中）。"}),`
`,(0,n.jsxs)(e.h4,{id:"与云端的连接是如何建立的",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#与云端的连接是如何建立的",children:"#"}),"与云端的连接是如何建立的？"]}),`
`,(0,n.jsxs)(e.p,{children:["该连接是通过 HTTPS 上的 WebSocket 连接建立的。",(0,n.jsx)(e.a,{href:"https://github.com/home-assistant/home-assistant/blob/dev/homeassistant/integrations/cloud/iot.py",rel:"noopener noreferrer",target:"_blank",children:"源代码见此处"}),"。"]}),`
`,(0,n.jsxs)(e.h4,{id:"我觉得相对于我得到的东西价格太高了",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我觉得相对于我得到的东西价格太高了",children:"#"}),"我觉得相对于我得到的东西，价格太高了。"]}),`
`,(0,n.jsx)(e.p,{children:"Home Assistant Link 功能是成为 Home Assistant 项目支持者的一项福利。作为支持者，您将帮助资助开发、支付我们的运营成本，并让您有权使用 Home Assistant Link。您支付的费用并不仅仅用于维护云服务器。"}),`
`,(0,n.jsxs)(e.p,{children:["作为支持者的福利也会随着时间推移而增加，如",(0,n.jsx)(e.a,{href:"#what-other-features-will-come-to-the-cloud",children:"此回答"}),"所述。"]}),`
`,(0,n.jsxs)(e.h4,{id:"home-assistant-组织将如何使用这些资金",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-组织将如何使用这些资金",children:"#"}),"Home Assistant 组织将如何使用这些资金？"]}),`
`,(0,n.jsxs)(e.p,{children:["计划是聘请开发者全职从事 Home Assistant 的工作。在过去 4 年中，我们已经发展了很多，工作量正在逼近我们核心开发者能力的极限。开源倦怠非常常见（",(0,n.jsx)(e.a,{href:"https://nolanlawson.com/2017/03/05/what-it-feels-like-to-be-an-open-source-maintainer/",rel:"noopener noreferrer",target:"_blank",children:"1"}),"、",(0,n.jsx)(e.a,{href:"https://kennethreitz.org/essays/2017/01/05/the-reality-of-developer-burnout",rel:"noopener noreferrer",target:"_blank",children:"2"}),"），我们希望通过将大部分组织和发布事务性工作转移到有薪职位上来避免这种情况。"]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsxs)(e.em,{children:["有关这些主题的更多背景信息，请查看 ",(0,n.jsx)(e.a,{href:"https://hasspodcast.io/ha015/",rel:"noopener noreferrer",target:"_blank",children:"HASS Podcast 15"}),"。"]})})]})}function r(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(a,{...s})}):a(s)}r.__RSPRESS_PAGE_META={},r.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2017-12-17-introducing-home-assistant-cloud.md"]={toc:[{id:"为什么不接受捐款",text:"为什么不接受捐款？",depth:3},{id:"开始使用",text:"开始使用",depth:2},{id:"常见问题",text:"常见问题",depth:2},{id:"我记得-home-assistant-团队不喜欢云端",text:"我记得 Home Assistant 团队不喜欢云端？",depth:4},{id:"home-assistant-和-hassio-会保持开源吗",text:"Home Assistant 和 Hass.io 会保持开源吗？",depth:4},{id:"alexa-技能的源代码在哪里",text:"Alexa 技能的源代码在哪里？",depth:4},{id:"云端还会有哪些其他功能",text:"云端还会有哪些其他功能？",depth:4},{id:"发布时支持哪些国家",text:"发布时支持哪些国家？",depth:4},{id:"与云端的连接是如何建立的",text:"与云端的连接是如何建立的？",depth:4},{id:"我觉得相对于我得到的东西价格太高了",text:"我觉得相对于我得到的东西，价格太高了。",depth:4},{id:"home-assistant-组织将如何使用这些资金",text:"Home Assistant 组织将如何使用这些资金？",depth:4}],title:"Home Assistant Link 正式发布",headingTitle:"",frontmatter:{title:"Home Assistant Link 正式发布",description:"使用 Alexa 控制连接到 Home Assistant 的任何设备。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"使用 Alexa 控制连接到 Home Assistant 的任何设备。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},t.d(e,{},{default:r})}}]);