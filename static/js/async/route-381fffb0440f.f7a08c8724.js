"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["hex"],{SQ(e,s,n){n.N(s);var r=n.r("X1"),a=n.r("l");function d(e){let s={a:"a",div:"div",h1:"h1",h2:"h2",h3:"h3",hr:"hr",iframe:"iframe",img:"img",li:"li",p:"p",ul:"ul",...a.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"almond-与-ada注重隐私的语音助手",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#almond-与-ada注重隐私的语音助手",children:"#"}),"Almond 与 Ada：注重隐私的语音助手"]}),`
`,(0,r.jsx)(s.p,{children:"TL;DR："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["与 ",(0,r.jsx)(s.a,{href:"https://almond.stanford.edu/",rel:"noopener noreferrer",target:"_blank",children:"Almond"})," 达成合作，现已在 Home Assistant 0.102 中可用。"]}),`
`,(0,r.jsxs)(s.li,{children:["推出 ",(0,r.jsx)(s.a,{href:"https://github.com/home-assistant/ada",rel:"noopener noreferrer",target:"_blank",children:"Ada"}),"，一个由 Home Assistant 集成驱动的语音助手。可作为 Hass.io 附加组件使用。"]}),`
`,(0,r.jsx)(s.li,{children:"为 Home Assistant Link（前身为 Home Assistant Cloud）订阅者推出的全新测试版语音转文字和文字转语音服务。"}),`
`]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsx)(s.p,{children:"语音助手是与你的家互动的好方式，可以快速提问、设置计时器或控制你的设备。助手对你的情况、你的家以及家中其他成员了解得越多，它就越能更好地帮助你。"}),`
`,(0,r.jsx)(s.p,{children:"如今现有的虚拟助手工作得很好，但它们有一个大问题：它们将你的数据存储在云端，不提供 API 让其他公司在其之上构建产品，而且由那些核心业务是通过为用户建立画像来投放广告和产品推荐的公司运营。"}),`
`,(0,r.jsx)(s.p,{children:"我们家庭的骨干系统需要是一个将数据保存在本地、并拥有允许其他公司在其之上构建的 API 的系统。当许多不同背景的人进行许多不同的实验，直到我们找到真正可行的东西时，创新才会发生。这不能交给单一一家公司。"}),`
`,(0,r.jsxs)(s.p,{children:["最近我们联系了",(0,r.jsx)(s.a,{href:"https://oval.cs.stanford.edu/",rel:"noopener noreferrer",target:"_blank",children:"斯坦福大学的开放虚拟助手实验室"}),"。在过去四年里，他们一直在开发一个名为 Almond 的虚拟助手。它与 Home Assistant 是完美的搭配。"]}),`
`,`
`,(0,r.jsxs)(s.h2,{id:"almond",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#almond",children:"#"}),"Almond"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"https://almond.stanford.edu/",rel:"noopener noreferrer",target:"_blank",children:"Almond"})," 是一个开放、保护隐私且开源的虚拟助手。借助 Almond，你可以在家中运行一个虚拟助手，它可以为你播报新闻或控制你的家。它由 ",(0,r.jsx)(s.a,{href:"https://almond.stanford.edu/doc/genie-intro.md",rel:"noopener noreferrer",target:"_blank",children:"LUInet"})," 提供支持，这是斯坦福大学开发的最先进的神经网络。而现在，它可以与 Home Assistant 协同工作了。"]}),`
`,(0,r.jsx)(s.p,{children:"Almond 团队更新了 Almond，使其能够识别 Home Assistant 中的各种设备类型，并允许 Almond 对它们进行控制。作为回应，我们升级了 Home Assistant 中的对话集成以支持 Almond，让用户可以通过前端与 Almond 对话。"}),`
`,(0,r.jsxs)(s.p,{className:"img",children:[(0,r.jsx)(s.img,{src:"/home-assistant/images/blog/2019-11-voice-assistant/almond.png",alt:"Screenshot showing Almond integration in Home Assistant."}),"展示 Home Assistant 中 Almond 集成的截图。"]}),`
`,(0,r.jsx)(s.p,{children:"Almond 现已在 Home Assistant 0.102 中面向用户推出。它需要一个 Almond Server，你可以自行安装、使用新的 Almond Hass.io 附加组件，或者使用 Almond Web——由斯坦福大学托管的云端版本。默认情况下，Almond Server 将依赖云端版本的 LUInet，但也可以在本地运行。"}),`
`,(0,r.jsx)(s.p,{children:'Almond 的设置方式确保了即使 LUInet 在云端运行，你的隐私仍能部分得到保护。这之所以可行，是因为 LUInet 只负责将文本转换成程序，而程序的细节则由 Almond Server 在本地填充。例如，LUInet 会将"打开灯"转换成 Almond Server 能理解的代码。只有 Almond Server 会知道用户拥有哪些灯、如何控制它们，以及这段文本是在什么上下文中接收到的。'}),`
`,(0,r.jsxs)(s.h3,{id:"almond-与-googlealexa-相比如何",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#almond-与-googlealexa-相比如何",children:"#"}),"Almond 与 Google/Alexa 相比如何"]}),`
`,(0,r.jsx)(s.p,{children:"你可能想知道 Almond 是否和 Alexa 或 Google 一样好。它目前还没有那么好。不过，这并不重要。"}),`
`,(0,r.jsx)(s.p,{children:"如果你想要一个了解你一切的家庭助手，它必须是一个重视隐私的助手，必须是一个开放的助手。这一点没有商量的余地。"}),`
`,(0,r.jsx)(s.p,{children:"Almond 还有改进的空间。但它是开源的，我们将与 Home Assistant 社区一起，与 Almond 团队合作让它变得更好。你现在就可以开始出力："}),`
`,(0,r.jsxs)(s.p,{children:["Almond 正在收集你想用来控制家中设备的句子。我们已经有一组基础句子，但越多越好。你可以",(0,r.jsx)(s.a,{href:"https://docs.google.com/forms/d/e/1FAIpQLSeStJfjvueNAiueRVmP47XALRaJlx7tttzJjRfVjX4J546-uA/viewform",rel:"noopener noreferrer",target:"_blank",children:"使用这个表单"}),"提交这些句子。"]}),`
`,(0,r.jsxs)(s.p,{children:["你还可以",(0,r.jsx)(s.a,{href:"https://almond.stanford.edu/developers/train",rel:"noopener noreferrer",target:"_blank",children:"在训练控制台"}),"中教它如何理解句子，直接帮助训练 LUInet。"]}),`
`,(0,r.jsxs)(s.h2,{id:"ada",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ada",children:"#"}),"Ada"]}),`
`,(0,r.jsx)(s.p,{children:"Almond 并不是全部。Almond 只能处理文本输入，并生成文本输出。它不处理用于接收输入的语音转文字，也不处理用于朗读答案的文字转语音。这些技术不在 Almond 的范围内，但并没有超出 Home Assistant 的范围！Home Assistant 已经拥有一个支持多种后端的文字转语音集成。在 Home Assistant 0.102 中，我们将推出一个新的语音转文字集成来与之互补。"}),`
`,(0,r.jsxs)(s.p,{children:["现在我们几乎拥有了在 Home Assistant 中内建语音助手所需的所有部件，因此我们决定通过推出一个名为 ",(0,r.jsx)(s.a,{href:"https://github.com/home-assistant/ada",rel:"noopener noreferrer",target:"_blank",children:"Ada"})," 的新项目来完成它。Ada 集成了唤醒词检测功能，并将把所有数据路由到各个集成，以提供完整的语音助手体验。"]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"/home-assistant/images/blog/2019-11-voice-assistant/overview.svg",children:(0,r.jsx)(s.img,{src:"/home-assistant/images/blog/2019-11-voice-assistant/overview.svg",alt:"Architectural overview of how all pieces fit together.",style:{border:"0",boxShadow:"none"}})})}),`
`,(0,r.jsx)(s.p,{children:"Ada 仍处于非常初期的阶段。我们会继续改进它。如果你在这个领域有专长并想提供帮助，请与我们联系。"}),`
`,(0,r.jsxs)(s.p,{children:["Ada 也可以作为 ",(0,r.jsx)(s.a,{href:"http://hass.io",rel:"noopener noreferrer",target:"_blank",children:"Hass.io"})," 附加组件使用。这意味着你可以将麦克风和扬声器插入你的 Raspberry Pi，把 Hass.io 变成一个完整的、注重隐私的语音助手。"]}),`
`,(0,r.jsx)(s.p,{children:"为了让向你的系统添加语音转文字和文字转语音集成更加容易，Nabu Casa 正在推出一项新的测试版服务，由 Azure Cognitive Services 提供支持，为 Home Assistant Link 订阅者提供语音转文字和文字转语音服务。"}),`
`,(0,r.jsxs)(s.div,{className:"videoWrapper",children:[`
`,(0,r.jsx)(s.iframe,{width:"560",height:"315",src:"https://www.youtube.com/embed/8VFZiHcjp78",frameBorder:"0",allowFullScreen:!0}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"如果部分运行在云端虚拟助手还能保护隐私吗",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如果部分运行在云端虚拟助手还能保护隐私吗",children:"#"}),"如果部分运行在云端，虚拟助手还能保护隐私吗？"]}),`
`,(0,r.jsx)(s.p,{children:"在 Home Assistant，我们重视隐私和本地控制。我们希望提供的家庭自动化即使在没有互联网的情况下也能继续工作。快速且可靠的家庭自动化。"}),`
`,(0,r.jsx)(s.p,{children:"但我们也希望隐私是人人可及的。用户应该无需在家中运行一台大型服务器就能获得私密的解决方案。隐私不应该是有钱人专属的东西。"}),`
`,(0,r.jsx)(s.p,{children:"按照目前的方式，有些东西仍将在云端运行，但家庭数据和控制在本地保留。当更快的技术变得更加普及，或者出现有助于此的新项目时，我们会把更多东西带到本地。"}),`
`,(0,r.jsx)(s.p,{children:"我们不想等到所有部件都能 100% 在本地运行时才去集成这些功能。我们需要帮助构建我们希望看到的未来。"}),`
`,(0,r.jsxs)(s.h2,{id:"下一步是什么",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#下一步是什么",children:"#"}),"下一步是什么？"]}),`
`,(0,r.jsx)(s.p,{children:"借助 Almond 和 Ada，我们已经为创建语音助手准备好了基础构件。现在是时候使用它、改进它，并通过分享你将用它来做的事情给我们带来惊喜了。"}),`
`,(0,r.jsxs)(s.p,{children:["我们在论坛上新增了一个板块，用于讨论",(0,r.jsx)(s.a,{href:"https://community.home-assistant.io/c/configuration/voice-assistant",rel:"noopener noreferrer",target:"_blank",children:"语音设置"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"彩蛋",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#彩蛋",children:"#"}),"彩蛋"]}),`
`,(0,r.jsxs)(s.p,{children:["我快速拼凑了一个原型，让你可以通过 Telegram Bot 与 Almond 对话！它以",(0,r.jsx)(s.a,{href:"https://gist.github.com/balloob/d59cae89d19a14bcec99ce1bde05bd44",rel:"noopener noreferrer",target:"_blank",children:"自定义组件"}),"的形式提供。"]}),`
`,(0,r.jsxs)(s.p,{className:"img",children:[(0,r.jsx)(s.img,{src:"/home-assistant/images/blog/2019-11-voice-assistant/telegram.png",style:{maxWidth:"300px"},alt:"Screenshot of talking to Almond via Telegram."}),"通过 Telegram 与 Almond 对话的截图。"]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...a.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(d,{...e})}):d(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2019-11-20-privacy-focused-voice-assistant.md"]={toc:[{id:"almond",text:"Almond",depth:2},{id:"almond-与-googlealexa-相比如何",text:"Almond 与 Google/Alexa 相比如何",depth:3},{id:"ada",text:"Ada",depth:2},{id:"如果部分运行在云端虚拟助手还能保护隐私吗",text:"如果部分运行在云端，虚拟助手还能保护隐私吗？",depth:2},{id:"下一步是什么",text:"下一步是什么？",depth:2},{id:"彩蛋",text:"彩蛋",depth:2}],title:"Almond 与 Ada：注重隐私的语音助手",headingTitle:"Almond 与 Ada：注重隐私的语音助手",frontmatter:{title:"Almond 与 Ada：注重隐私的语音助手",description:"向 Almond 说声 Hi！它是一款注重隐私的虚拟助手，而 Ada 则是由 Home Assistant 驱动的语音助手。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"向 Almond 说声 Hi！它是一款注重隐私的虚拟助手，而 Ada 则是由 Home Assistant 驱动的语音助手。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},n.d(s,{},{default:t})}}]);