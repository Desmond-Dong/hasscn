"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["akg"],{sA(e,r,s){s.N(r);var i=s.r("X1"),n=s.r("l");function t(e){let r={a:"a",blockquote:"blockquote",em:"em",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(r.h1,{id:"ikea-trådfri物联网的正确做法",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ikea-trådfri物联网的正确做法",children:"#"}),"IKEA Trådfri：物联网的正确做法"]}),`
`,(0,i.jsxs)(r.p,{children:["上个月，IKEA 发布了名为 ",(0,i.jsx)(r.a,{href:"http://www.ikea.com/us/en/catalog/categories/departments/lighting/36812/",rel:"noopener noreferrer",target:"_blank",children:"Trådfri"})," 的全新家居自动化产品线。它包括白色灯泡、调光遥控器、色温遥控器和运动传感器。经过近两周的研究，我们得出结论：这将是与 Home Assistant 配合使用的完美硬件。以下是我们分析的要点："]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"开箱即用。"})," 只需购买已经配对好的灯具和遥控器即可开始使用。只有当你想为灯光设置基于时间的规则，或想用手机作为遥控器时，才需要购买网关。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"仅本地运行的集线器。"})," 没有收集你生活数据的云端，即使 IKEA 停止支持，它也会继续工作。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"基于开放标准。"})," 设备之间使用 Zigbee，与网关通信则使用 CoAP/dTLS。这意味着你不会被单一供应商锁定。你可以将它与 Philips Hue 灯泡以及其他兼容供应商的产品配对。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"价格实惠。"})," 灯具单买 12 美元起，与遥控器捆绑购买 20 美元起（美国价格）。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"实用的设计。"})," 网关内置空间可以隐藏多余的线缆，遥控器附带可挂在墙上的磁性支架。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"能够订阅变更（本地推送）。"})," 自动化可以通过订阅网关的变更，即时响应设备状态的变化。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"在 Home Assistant 0.43 中完整集成（计划于 4 月 22 日发布）。"})," 我们的社区构建了一个独立的库 ",(0,i.jsx)(r.a,{href:"https://github.com/ggravlingen/pytradfri",rel:"noopener noreferrer",target:"_blank",children:"pytradfri"}),"，我们在 Home Assistant 中使用它。Home Assistant 会自动发现你网络中的网关，并引导用户完成设置。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"缺点：尚未与其他系统集成。"})," 有传言称 Homekit 支持将于 10 月推出，我预计 Google Home 和 Amazon Echo 最终也会添加支持。在此之前，可以使用 Home Assistant 将它们连接起来。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"半缺点：无法远程控制灯光。"})," 由于它仅支持本地运行，除非通过第三方集成，否则你将无法远程控制灯光。"]}),`
`]}),`
`,(0,i.jsx)(r.p,{children:'点击"阅读更多"可查看完整分析。'}),`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.em,{children:"（注：我们与 IKEA 没有任何关联，也不从销售中获得佣金。我们只是他们新产品线的忠实粉丝！）"})}),`
`,`
`,(0,i.jsxs)(r.h2,{id:"开箱即用",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开箱即用",children:"#"}),"开箱即用"]}),`
`,(0,i.jsx)(r.p,{children:"IKEA Trådfri 专注于基础：打造开箱即用的产品。他们销售各种调光套装，每套都包含一个灯具和一个已配对用于控制该灯具的遥控器。把灯泡装进灯座，把电池滑入遥控器，然后……它就能用了。无需购买网关、下载应用或用手机进行设置。甚至，你连互联网都不需要就能开始使用！"}),`
`,(0,i.jsx)(r.p,{children:"只有当你想用手机作为遥控器或设置家居自动化时，才需要购买网关。"}),`
`,(0,i.jsxs)(r.h2,{id:"仅在本地工作",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仅在本地工作",children:"#"}),"仅在本地工作"]}),`
`,(0,i.jsx)(r.p,{children:"网关仅在本地工作。它只在同步时间和检查固件更新时才会连接互联网。出于多种原因，这一点非常棒。"}),`
`,(0,i.jsxs)(r.p,{children:[(0,i.jsx)(r.strong,{children:"隐私与安全。"})," 除了你自己，没有人能访问你家的状态。而且在你家中，你与网关之间的通信是加密的。"]}),`
`,(0,i.jsxs)(r.p,{children:[(0,i.jsx)(r.strong,{children:"可靠性与速度。"})," 所有通信始终在本地进行。即使你的互联网中断，你仍然可以控制灯光，自动化也仍会运行。即使 IKEA 决定停止支持，它也会继续工作。"]}),`
`,(0,i.jsxs)(r.p,{children:["查看 ",(0,i.jsx)(r.a,{href:"http://mjg59.dreamwidth.org/47803.html",rel:"noopener noreferrer",target:"_blank",children:"Matthew Garrett 的这篇博客文章"}),"，了解对网关安全性的更深入分析。他的结论是："]}),`
`,(0,i.jsx)(r.blockquote,{children:`
  总体而言：就设计而言，这是我研究过的最安全的物联网风格设备之一。我没有详细检查 COAP 协议栈以确定它是否存在可利用的漏洞，但它的攻击面在保留功能的前提下已经尽可能小了。令我印象深刻。
`}),`
`,(0,i.jsxs)(r.h2,{id:"基于开放标准",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#基于开放标准",children:"#"}),"基于开放标准"]}),`
`,(0,i.jsx)(r.p,{children:"IKEA Trådfri 设备使用开放标准 Zigbee 进行通信。网关既支持 Zigbee，也连接到你的网络，提供基于开放标准 CoAP 的 API。API 通信通过开放标准 DTLS 进行安全保护。"}),`
`,(0,i.jsx)(r.p,{children:"由于它基于 Zigbee，你不必一辈子只买 IKEA 的设备。例如，Philips Hue 灯泡可以与 IKEA 网关顺利配对。"}),`
`,(0,i.jsxs)(r.p,{children:["请注意，有报告称反过来——将 IKEA 灯泡配对到 Philips Hue 网桥——目前还不可行。根据 ",(0,i.jsx)(r.a,{href:"https://developers.meethue.com/content/philips-hue-and-ikea-tr%C3%A5dfri#comment-2686",rel:"noopener noreferrer",target:"_blank",children:"Philips Hue 支持的一篇帖子"}),"，IKEA 正在解决这个问题："]}),`
`,(0,i.jsx)(r.blockquote,{children:`
  我们已经分析了新推出的 IKEA 智能照明产品与 Philips Hue 网桥之间不互操作的问题。发现的问题之一是，IKEA 灯泡报告的 ProfileID 对应的是 Zigbee Home Automation（ZHA）配置文件，而不是 Zigbee Light Link（ZLL）配置文件。由于 IKEA 灯泡的行为并未完全符合 ZLL 标准，因此被 Hue 网桥拒绝。IKEA 已知悉此事，并告知我们他们打算让 IKEA 智能照明灯泡与 Philips Hue 网桥协同工作。
`}),`
`,(0,i.jsxs)(r.h2,{id:"价格实惠",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#价格实惠",children:"#"}),"价格实惠"]}),`
`,(0,i.jsx)(r.p,{children:"仅支持调光的 IKEA 白色灯泡 12 美元起。如果你想要一个能控制色温以实现不同白色色调（放松、清爽、专注等）的白色灯泡，则需要花费 18 美元。这些价格略低于竞争对手。目前在 Amazon 上，最便宜的仅调光白色灯泡价格为 15 美元。"}),`
`,(0,i.jsx)(r.p,{children:"然而，真正让这套系统与众不同的是各种便宜的遥控器和运动传感器。花费 20 到 27 美元，你就能得到一个灯具和一个遥控器。而 Amazon 上独立的 Zigbee 遥控器目前 21 美元起！"}),`
`,(0,i.jsxs)(r.p,{children:["遥控器是",(0,i.jsx)(r.a,{href:"/blog/2016/01/19/perfect-home-automation/#you-should-not-have-to-adapt-to-technology",children:"家居自动化中非常重要的一个方面"}),"。灯泡必须始终通电才能工作，因此你需要 Zigbee 开关和遥控器来控制灯光。它们如此便宜，将极大地促进普及。"]}),`
`,(0,i.jsxs)(r.p,{className:"img",children:[`
`,(0,i.jsx)(r.img,{src:"/home-assistant/images/blog/2017-04-tradfri/prices.png"}),`
各种调光套装的价格。
`]}),`
`,(0,i.jsxs)(r.h2,{id:"实用的设计",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实用的设计",children:"#"}),"实用的设计"]}),`
`,(0,i.jsx)(r.p,{children:"灯具和网关都采用简约设计，能轻松融入你的家中。他们还悄悄加入了一些出色且实用的设计。你可以滑下网关的外盖并将其打开。里面是一个容纳电子元件的小盒子，但主要空间是空的，这样你就可以把网关多余的网络线和 USB 线卷起来藏在里面！"}),`
`,(0,i.jsxs)(r.p,{className:"img",children:[`
`,(0,i.jsx)(r.img,{src:"/home-assistant/images/blog/2017-04-tradfri/gateway.jpg"}),`
不需要的线缆可以藏在网关里。
`]}),`
`,(0,i.jsx)(r.p,{children:"另一个不错的功能是，遥控器附带一个可安装在墙上的磁性支架。"}),`
`,(0,i.jsxs)(r.h2,{id:"能够订阅变更本地推送",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能够订阅变更本地推送",children:"#"}),"能够订阅变更（本地推送）"]}),`
`,(0,i.jsx)(r.p,{children:"这是一个让我非常兴奋的功能。通过能够订阅 Zigbee 网络中的变更，Home Assistant 可以即时收到变更通知，并在必要时触发自动化。"}),`
`,(0,i.jsx)(r.p,{children:"这意味着你可以打开一盏灯的电源，并立即在 Home Assistant 中看到它亮起。"}),`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.a,{href:"/blog/2016/02/12/classifying-the-internet-of-things/",children:"（了解更多关于物联网设备广播变更的不同方式）"})}),`
`,(0,i.jsxs)(r.h2,{id:"在-home-assistant-043-中完整集成计划于-4-月-22-日发布",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-home-assistant-043-中完整集成计划于-4-月-22-日发布",children:"#"}),"在 Home Assistant 0.43 中完整集成（计划于 4 月 22 日发布）"]}),`
`,(0,i.jsx)(r.p,{children:"Home Assistant 会自动发现你网络中的网关，并引导用户完成设置。"}),`
`,(0,i.jsxs)(r.p,{children:["IKEA Trådfri 发布后，我们的社区在 ",(0,i.jsx)(r.a,{href:"https://github.com/ggravlingen",rel:"noopener noreferrer",target:"_blank",children:"Patrik"})," 的带领下迅速组织起来，并开始",(0,i.jsx)(r.a,{href:"https://community.home-assistant.io/t/ikea-tradfri-gateway-zigbee/14788",rel:"noopener noreferrer",target:"_blank",children:"在我们的论坛中"}),"分析各个方面。我很高兴地宣布，最终成果是一个用于控制网关的独立 Python 库 ",(0,i.jsx)(r.a,{href:"https://github.com/ggravlingen/pytradfri",rel:"noopener noreferrer",target:"_blank",children:"pytradfri"}),"。这意味着从我们的下一个版本 Home Assistant 0.43 开始，我们将自动发现你的网关并集成你所有的灯具。"]}),`
`,(0,i.jsx)(r.p,{children:"我们集成的初始版本还不会从网关流式传输事件。我们仍在研究 API 的这一部分。"}),`
`,(0,i.jsxs)(r.p,{className:"img",children:[`
`,(0,i.jsx)(r.img,{src:"/home-assistant/images/blog/2017-04-tradfri/discovery.png"}),`
自动发现后，Home Assistant 会要求用户完成与网关的配对。
`]}),`
`,(0,i.jsxs)(r.h2,{id:"缺点目前集成不多",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#缺点目前集成不多",children:"#"}),"缺点：目前集成不多"]}),`
`,(0,i.jsxs)(r.p,{children:["目前最大的缺点是，由于这套系统非常新，可用的集成还不多。有",(0,i.jsx)(r.a,{href:"https://github.com/bwssytems/ha-bridge/issues/570#issuecomment-293505087",rel:"noopener noreferrer",target:"_blank",children:"传言"}),"称 Homekit 计划在 10 月推出。鉴于 API 的构建方式，我预计 Google Home 和 Amazon Echo（Alexa）最终也会宣布集成。"]}),`
`,(0,i.jsxs)(r.p,{children:["由于 Home Assistant 已经与它集成，你可以使用 Home Assistant 来桥接这些系统。对于 Homekit，可以使用 ",(0,i.jsx)(r.a,{href:"https://github.com/nfarina/homebridge",rel:"noopener noreferrer",target:"_blank",children:"Homebridge"})," 配合 ",(0,i.jsx)(r.a,{href:"https://github.com/home-assistant/homebridge-homeassistant",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant 插件"}),"。要与 Google Home 和 Amazon Echo 集成，可以使用",(0,i.jsx)(r.a,{href:"/integrations/emulated_hue/",children:"模拟 Hue 组件"}),"。对于 Google Home，你还可以使用 ",(0,i.jsx)(r.a,{href:"/integrations/dialogflow",children:"API.ai 集成"}),"，而 Amazon Echo 也可以与 ",(0,i.jsx)(r.a,{href:"https://github.com/auchter/haaska",rel:"noopener noreferrer",target:"_blank",children:"Haaska"})," 配合使用。"]}),`
`,(0,i.jsxs)(r.h2,{id:"半缺点无法远程控制灯光",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#半缺点无法远程控制灯光",children:"#"}),"半缺点：无法远程控制灯光"]}),`
`,(0,i.jsx)(r.p,{children:"由于该系统仅支持本地运行，你将无法远程控制灯光。与之前的缺点一样，你可以使用 Home Assistant 让你的系统可以远程访问。"}),`
`,(0,i.jsxs)(r.p,{children:["之所以将其归类为半缺点，是因为除了炫耀之外，实际使用场景非常少见。不过它确实是",(0,i.jsx)(r.a,{href:"https://i2.wp.com/blog.smartthings.com/wp-content/uploads/2014/06/summer-vacay-683x405-blog.png?fit=683%2C405&ssl=1",rel:"noopener noreferrer",target:"_blank",children:"很好的营销素材"}),"。"]}),`
`,(0,i.jsxs)(r.h2,{id:"结论",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#结论",children:"#"}),"结论"]}),`
`,(0,i.jsx)(r.p,{children:"凭借 Trådfri，IKEA 成功推出了一套价格实惠且安全的家居自动化系统，在功能或设计上都没有妥协。虽然还存在一些缺点，但我预计这些问题将来会得到解决。"}),`
`,(0,i.jsx)(r.p,{children:"就目前而言，这将是与 Home Assistant 配合使用的完美硬件：本地化、价格实惠、安全。而且锦上添花的是，本地推送能让我们立即了解变更。"})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...n.R(),...e.components};return r?(0,i.jsx)(r,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2017-04-17-ikea-tradfri-internet-of-things-done-right.md"]={toc:[{id:"开箱即用",text:"开箱即用",depth:2},{id:"仅在本地工作",text:"仅在本地工作",depth:2},{id:"基于开放标准",text:"基于开放标准",depth:2},{id:"价格实惠",text:"价格实惠",depth:2},{id:"实用的设计",text:"实用的设计",depth:2},{id:"能够订阅变更本地推送",text:"能够订阅变更（本地推送）",depth:2},{id:"在-home-assistant-043-中完整集成计划于-4-月-22-日发布",text:"在 Home Assistant 0.43 中完整集成（计划于 4 月 22 日发布）",depth:2},{id:"缺点目前集成不多",text:"缺点：目前集成不多",depth:2},{id:"半缺点无法远程控制灯光",text:"半缺点：无法远程控制灯光",depth:2},{id:"结论",text:"结论",depth:2}],title:"IKEA Trådfri：物联网的正确做法",headingTitle:"IKEA Trådfri：物联网的正确做法",frontmatter:{title:"IKEA Trådfri：物联网的正确做法",description:"我们分析了最近发布的 IKEA Trådfri 硬件。它是与 Home Assistant 配合使用的完美硬件。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"我们分析了最近发布的 IKEA Trådfri 硬件。它是与 Home Assistant 配合使用的完美硬件。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},s.d(r,{},{default:a})}}]);