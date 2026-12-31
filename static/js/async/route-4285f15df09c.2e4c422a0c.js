"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["5i"],{uX(e,s,i){i.N(s);var d=i.r("X1"),r=i.r("l");function h(e){let s={a:"a",h1:"h1",h2:"h2",h3:"h3","iconify-icon":"iconify-icon",li:"li",p:"p",table:"table",tbody:"tbody",td:"td",th:"th",tr:"tr",ul:"ul",...r.R(),...e.components},i=s["iconify-icon"];return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)(s.h1,{id:"物联网的分类",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#物联网的分类",children:"#"}),"物联网的分类"]}),`
`,(0,d.jsx)(s.p,{children:"家庭自动化的核心是了解正在发生的事情。我们越快得知状态变化，就能越好地为用户服务。如果你希望到家时灯自动打开，而系统只在你已经打开门并手动（！！）打开灯之后才得知你到家了，那可就没什么用了。"}),`
`,(0,d.jsx)(s.p,{children:'每个智能设备都由"普通"设备和使其"智能"的部分组成：即连接性。设备的连接部分可以由控制、状态或两者共同构成。'}),`
`,(0,d.jsx)(s.p,{children:"状态描述设备当前正在做什么。例如，一盏灯可以处于打开状态，颜色为红色，亮度为中等。"}),`
`,(0,d.jsx)(s.p,{children:"控制是指通过 API 发送命令来控制智能设备。这些命令的范围可以从配置设备的工作方式，到模拟用户与设备的交互方式。媒体播放器可以允许跳到下一曲目，传感器可以允许配置其灵敏度或轮询间隔。"}),`
`,(0,d.jsx)(s.p,{children:"Home Assistant 的 API 被设计得尽可能方便。然而，网络的强度取决于其最薄弱的环节。在我们的例子中，这些薄弱环节就是集成（integration）。以控制一盏不报告状态的灯为例。在发送命令后，Home Assistant 能报告的唯一状态就是假定状态：如果命令生效，我们预期灯的状态是什么。"}),`
`,(0,d.jsx)(s.p,{children:"我们希望用户获得最好的家庭自动化体验，而这首先要确保他们拥有与 Home Assistant 配合良好的设备。这就是为什么我们将开始对集成应用以下分类："}),`
`,(0,d.jsxs)(s.a,{name:"classifiers",children:[`

  
  
  
  `,(0,d.jsxs)(s.table,{children:[`
  `,(0,d.jsxs)(s.tbody,{children:[(0,d.jsxs)(s.tr,{children:[`
    `,(0,d.jsx)(s.th,{colSpan:"2",children:"分类"}),`
    `,(0,d.jsx)(s.th,{children:"描述"}),`
  `]}),`
  `,(0,d.jsxs)(s.tr,{children:[`
    `,(0,d.jsx)(s.td,{children:(0,d.jsx)(i,{icon:"mdi:circle-half-full"})}),`
    `,(0,d.jsx)(s.td,{style:{whiteSpace:"nowrap"},children:"假定状态"}),`
    `,(0,d.jsx)(s.td,{children:`
      我们无法获取设备的状态。我们最多只能根据上一条命令来假定其状态。
    `}),`
  `]}),(0,d.jsxs)(s.tr,{children:[`
    `,(0,d.jsx)(s.td,{children:(0,d.jsx)(i,{icon:"mdi:cloud-upload"})}),`
    `,(0,d.jsx)(s.td,{children:"云端轮询"}),`
    `,(0,d.jsx)(s.td,{children:`
      该设备的集成通过云端进行，需要有效的互联网连接。轮询状态意味着更新可能会稍后才会被注意到。
    `}),`
  `]}),(0,d.jsxs)(s.tr,{children:[`
    `,(0,d.jsx)(s.td,{children:(0,d.jsx)(i,{icon:"mdi:cloud-download"})}),`
    `,(0,d.jsx)(s.td,{children:"云端推送"}),`
    `,(0,d.jsx)(s.td,{children:`
      该设备的集成通过云端进行，需要有效的互联网连接。一旦有新状态可用，Home Assistant 就会收到通知。
    `}),`
  `]}),(0,d.jsxs)(s.tr,{children:[`
    `,(0,d.jsx)(s.td,{children:(0,d.jsx)(i,{icon:"mdi:download-network-outline"})}),`
    `,(0,d.jsx)(s.td,{children:"本地轮询"}),`
    `,(0,d.jsx)(s.td,{children:`
      提供与设备的直接通信。轮询状态意味着更新可能会稍后才会被注意到。
    `}),`
  `]}),(0,d.jsxs)(s.tr,{children:[`
    `,(0,d.jsx)(s.td,{children:(0,d.jsx)(i,{icon:"mdi:upload-network-outline"})}),`
    `,(0,d.jsx)(s.td,{children:"本地推送"}),`
    `,(0,d.jsx)(s.td,{children:`
      提供与设备的直接通信。一旦有新状态可用，Home Assistant 就会收到通知。
    `}),`
  `]})]})]}),`
`,(0,d.jsx)(s.p,{children:"关于我们如何得出这些分类的背景介绍，可以在正文之后阅读。"}),`
`,`
`]}),(0,d.jsxs)(s.h2,{id:"状态",children:[(0,d.jsx)(s.a,{name:"classifiers"}),(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#状态",children:"#"}),"状态"]}),`
`,(0,d.jsx)(s.p,{children:"状态如何传递可以分为 5 类。它们并不互斥——设备状态可以同时通过云端和本地连接获得。"}),`
`,(0,d.jsxs)(s.h3,{id:"无可用状态",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无可用状态",children:"#"}),"无可用状态"]}),`
`,(0,d.jsx)(s.p,{children:"这些设备不具备使其状态可用的能力。它们只允许被控制。例如，带有红外遥控器的设备，如电视和空调。你可以按下遥控器上的打开按钮，但只能假定你的命令已被接收并成功执行。设备可能没有通电，或者有什么东西挡住了红外接收器。"}),`
`,(0,d.jsx)(s.p,{children:"家庭自动化将不得不基于命令被正确接收的假设来处理这类设备：使用乐观更新。这意味着在发送命令后，它会更新设备的状态，就像命令已被成功接收一样。"}),`
`,(0,d.jsx)(s.p,{children:"优点："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsx)(s.li,{children:"无"}),`
`]}),`
`,(0,d.jsx)(s.p,{children:"缺点："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsx)(s.li,{children:"如果命令未被正确接收，或者设备在家庭自动化系统之外以任何其他方式被控制，家庭自动化将假定错误的状态。"}),`
`]}),`
`,(0,d.jsxs)(s.h3,{id:"轮询云端",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#轮询云端",children:"#"}),"轮询云端"]}),`
`,(0,d.jsx)(s.p,{children:"这些设备只会将其状态报告给它们自己的云端后端。云端后端允许读取状态，但不会在新状态到达时发出通知。这要求家庭自动化频繁检查状态是否已更新。"}),`
`,(0,d.jsx)(s.p,{children:"优点："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsx)(s.li,{children:"无论在家还是外出，都能控制设备。"}),`
`,(0,d.jsx)(s.li,{children:"云端拥有更多计算能力，可以挖掘设备数据，为用户提出优化建议。"}),`
`]}),`
`,(0,d.jsx)(s.p,{children:"缺点："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsx)(s.li,{children:"如果互联网中断或公司停止支持，它就无法工作。"}),`
`,(0,d.jsx)(s.li,{children:"你不再能控制谁有权访问你的数据。"}),`
`]}),`
`,(0,d.jsxs)(s.h3,{id:"云端推送新状态",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#云端推送新状态",children:"#"}),"云端推送新状态"]}),`
`,(0,d.jsx)(s.p,{children:"上一节的所有内容都适用于这一类。除此之外，云端现在会在新状态到达时通知家庭自动化。这意味着云端一知道，家庭自动化就知道了。"}),`
`,(0,d.jsx)(s.p,{children:"优点："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsx)(s.li,{children:"新状态一旦在云端可用即被知晓。"}),`
`]}),`
`,(0,d.jsxs)(s.h3,{id:"轮询本地设备",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#轮询本地设备",children:"#"}),"轮询本地设备"]}),`
`,(0,d.jsx)(s.p,{children:"这些设备会提供可在本地访问的 API。家庭自动化将不得不频繁检查状态是否已更新。"}),`
`,(0,d.jsx)(s.p,{children:"优点："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsx)(s.li,{children:"不依赖互联网。"}),`
`]}),`
`,(0,d.jsx)(s.p,{children:"缺点："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsx)(s.li,{children:"要能被轮询，设备需要始终在线，这要求设备连接到电源。"}),`
`]}),`
`,(0,d.jsxs)(s.h3,{id:"本地设备推送新状态",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#本地设备推送新状态",children:"#"}),"本地设备推送新状态"]}),`
`,(0,d.jsx)(s.p,{children:"最好的中的最好。这些设备在进入新状态时会发出通知。这些设备通常使用家庭自动化协议将其消息传递给集线器（hub），由集线器完成管理和通知订阅者的繁重工作。"}),`
`,(0,d.jsx)(s.p,{children:"优点："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsx)(s.li,{children:"新状态近乎即时送达。"}),`
`,(0,d.jsx)(s.li,{children:"通过在状态更新之间进入深度睡眠，可以获得较长的电池续航。"}),`
`]}),`
`,(0,d.jsx)(s.p,{children:"缺点："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsx)(s.li,{children:"如果它不同时支持轮询，家庭自动化在启动后将无法得知状态，直到状态发生变化。"}),`
`,(0,d.jsx)(s.li,{children:"如果使用深度睡眠和 Wi-Fi，唤醒时会有延迟，因为连接 WiFi 并获取 IP 需要时间。"}),`
`]}),`
`,(0,d.jsxs)(s.h2,{id:"控制",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制",children:"#"}),"控制"]}),`
`,(0,d.jsx)(s.p,{children:"与状态一样，控制设备也可以通过云端和/或本地连接进行。但控制中更重要的部分是知道你的命令是否成功，以及设备的新状态。"}),`
`,(0,d.jsxs)(s.h3,{id:"无可用控制",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无可用控制",children:"#"}),"无可用控制"]}),`
`,(0,d.jsx)(s.p,{children:"这些设备无法被控制。它们只提供状态。"}),`
`,(0,d.jsxs)(s.h3,{id:"发送命令后轮询状态",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#发送命令后轮询状态",children:"#"}),"发送命令后轮询状态"]}),`
`,(0,d.jsx)(s.p,{children:"这些设备需要在发送命令后轮询状态，以确认命令是否成功。"}),`
`,(0,d.jsx)(s.p,{children:"优点："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsx)(s.li,{children:"命令发出后很快就能知道状态。"}),`
`]}),`
`,(0,d.jsx)(s.p,{children:"缺点："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsx)(s.li,{children:"状态更新可能需要时间。我们多久轮询一次，等待多久才认为命令失败？此外，状态也可能因其他因素而改变。很难确定更新后的状态是否由我们的命令导致。"}),`
`]}),`
`,(0,d.jsxs)(s.h3,{id:"设备推送状态更新",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备推送状态更新",children:"#"}),"设备推送状态更新"]}),`
`,(0,d.jsx)(s.p,{children:"这些设备不会因命令而返回新状态，而是立即推送一个新状态。这种方法的缺点是，我们必须假定在命令发出后一定时间内收到的状态更新与该命令相关。"}),`
`,(0,d.jsxs)(s.h3,{id:"命令返回新状态",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#命令返回新状态",children:"#"}),"命令返回新状态"]}),`
`,(0,d.jsx)(s.p,{children:"最好的中的最好。这些设备会在执行命令后以新状态作为对命令的应答。"}),`
`,(0,d.jsxs)(s.h2,{id:"home-assistant-的分类",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-的分类",children:"#"}),"Home Assistant 的分类"]}),`
`,(0,d.jsx)(s.p,{children:"Home Assistant 试图通过其 API 提供尽可能好的体验。与 Home Assistant 交互有多种方式，但所有方式都是本地的。"}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsx)(s.li,{children:"状态轮询可通过 REST API 获得"}),`
`,(0,d.jsx)(s.li,{children:"有一个流式 API，一旦新状态到达就会推送给订阅者。这就是前端能够始终保持同步的方式。"}),`
`,(0,d.jsx)(s.li,{children:"在 Home Assistant 上调用服务时，会返回服务执行期间发生变化的所有状态。遗憾的是，这并不总是包括那些推送新状态的设备的新状态，因为它们可能在服务完成后才到达。"}),`
`]})]})}function n(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,d.jsx)(s,{...e,children:(0,d.jsx)(h,{...e})}):h(e)}n.__RSPRESS_PAGE_META={},n.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2016-02-11-classifying-the-internet-of-things.md"]={toc:[{id:"状态",text:"状态",depth:2},{id:"无可用状态",text:"无可用状态",depth:3},{id:"轮询云端",text:"轮询云端",depth:3},{id:"云端推送新状态",text:"云端推送新状态",depth:3},{id:"轮询本地设备",text:"轮询本地设备",depth:3},{id:"本地设备推送新状态",text:"本地设备推送新状态",depth:3},{id:"控制",text:"控制",depth:2},{id:"无可用控制",text:"无可用控制",depth:3},{id:"发送命令后轮询状态",text:"发送命令后轮询状态",depth:3},{id:"设备推送状态更新",text:"设备推送状态更新",depth:3},{id:"命令返回新状态",text:"命令返回新状态",depth:3},{id:"home-assistant-的分类",text:"Home Assistant 的分类",depth:2}],title:"物联网的分类",headingTitle:"物联网的分类",frontmatter:{title:"物联网的分类",description:"家庭自动化的核心是了解正在发生的事情。我们越快得知状态变化，就能越好地为用户服务。如果你希望到家时灯自动打开，而系统只在你已经打开门并手动（！！）打开灯之后才得知你到家了，那可就没什么用了。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"家庭自动化的核心是了解正在发生的事情。我们越快得知状态变化，就能越好地为用户服务。如果你希望到家时灯自动打开，而系统只在你已经打开门并手动（！！）打开灯之后才得知你到家了，那可就没什么用了。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},i.d(s,{},{default:n})}}]);