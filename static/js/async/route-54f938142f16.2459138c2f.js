"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["59t"],{DQ(s,e,i){i.N(e);var r=i.r("X1"),t=i.r("l"),n=i.r("A");function a(s){let e={a:"a",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",i:"i",img:"img",li:"li",p:"p",strong:"strong",ul:"ul",...t.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"music-assistant-20你的音乐你的播放器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#music-assistant-20你的音乐你的播放器",children:"#"}),"Music Assistant 2.0：你的音乐，你的播放器"]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.img,{src:"/home-assistant/images/blog/2024-05-music-assistant/art.jpg",className:"no-shadow"})}),`
`,(0,r.jsx)(n.P,{type:"note",title:"Note",children:(0,r.jsxs)(e.p,{children:[`
从 Home Assistant 2026.11 开始，HACS 已作为`,(0,r.jsx)(e.a,{href:"/home-assistant/integrations/marketplace/index.html",children:"市场"}),"内置于 Home Assistant 中。本文描述的是撰写时的 HACS。"]})}),`
`,(0,r.jsxs)(e.p,{children:["今天，整整五年前，我，Marcel，开始开发 ",(0,r.jsx)(e.a,{href:"https://music-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"Music Assistant"}),"。它最初只是一个用于同步播放列表、以便在流媒体服务商之间切换的快速脚本，后来却成长为一个独立的庞然大物。"]}),`
`,(0,r.jsx)(e.p,{children:'Music Assistant 是我想称之为"音乐库管理器"的东西——它让你完全掌控在自己的播放器上播放属于你的音乐。正如 Home Assistant 将你所有的设备和服务集中起来协同工作一样，Music Assistant 对你的音乐来源和智能音频播放设备也做着同样的事情。'}),`
`,(0,r.jsxs)(e.p,{children:[`如果你想直接体验 Music Assistant 而不阅读它是什么（是的，我们知道有你这样的人！）：
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor_addon.svg",alt:"Open Add-on in your Home Assistant instance."})})]}),`
`,`
`,(0,r.jsxs)(e.h2,{id:"rainbow-connection",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#rainbow-connection",children:"#"}),"Rainbow Connection"]}),`
`,(0,r.jsx)(e.h3,{style:{marginTop:"-1em",opacity:".67"},children:"什么是 Music Assistant？"}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"你的音乐，你的播放器。"})," 点击即播。本应如此简单。"]}),`
`,(0,r.jsxs)(e.p,{className:"img",children:[(0,r.jsx)(e.img,{src:"/home-assistant/images/blog/2024-05-music-assistant/how-it-works.jpg"}),"从音源到 Music Assistant 再到音箱"]}),`
`,(0,r.jsxs)(e.h4,{id:"随时随地连接并播放",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#随时随地连接并播放",children:"#"}),"随时随地连接并播放"]}),`
`,(0,r.jsxs)(e.p,{children:["Music Assistant 允许你快速连接一些 ",(0,r.jsx)(e.a,{href:"https://music-assistant.io/music-providers/",rel:"noopener noreferrer",target:"_blank",children:"最受欢迎的流媒体服务商"}),"（如 Spotify 和 Tidal）以及你的本地媒体文件。导入你喜欢的曲目、艺人、专辑和播放列表，并全部显示正确的封面图。"]}),`
`,(0,r.jsxs)(e.p,{children:["它支持最普遍的 ",(0,r.jsx)(e.a,{href:"https://music-assistant.io/player-support/",rel:"noopener noreferrer",target:"_blank",children:"流媒体协议和设备"}),"，如 Airplay、Cast 和 DLNA，让你几乎可以在任何设备上播放媒体——如果一台旧音箱不支持新的服务，Music Assistant 可以让它重获新生。"]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"#freedom-of-choice",children:"阅读更多..."})}),`
`,(0,r.jsxs)(e.h4,{id:"具备高级功能的统一音乐库",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#具备高级功能的统一音乐库",children:"#"}),"具备高级功能的统一音乐库"]}),`
`,(0,r.jsx)(e.p,{children:"你的本地和云端音乐库将被无缝合并。如果同一首曲目存在于多个位置，它只会显示一次，同时帮你找到音质最高的版本。你甚至可以使用同一服务商的多个账号，让家中的每个人都能把自己的播放列表放在同一个地方。"}),`
`,(0,r.jsx)(e.p,{children:"它可以将支持的播放器分组以实现同步播放。它还支持交叉淡入淡出和音量归一化等高级播放功能——无论设备本身是否支持。"}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"#come-together",children:"阅读更多..."})}),`
`,(0,r.jsxs)(e.h4,{id:"为-home-assistant-而生",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为-home-assistant-而生",children:"#"}),"为 Home Assistant 而生"]}),`
`,(0,r.jsx)(e.p,{children:"将其与 Home Assistant 集成相连接——自动化和语音控制让整个体验更上一层楼。"}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"#we-are-family",children:"阅读更多..."})}),`
`,(0,r.jsxs)(e.h2,{id:"start-me-up",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#start-me-up",children:"#"}),"Start me up"]}),`
`,(0,r.jsx)(e.h3,{style:{marginTop:"-1em",opacity:".67"},children:"如何安装 Music Assistant"}),`
`,(0,r.jsx)(e.p,{children:"经过与出色的社区多年的开发和测试，我们终于可以说它已经可以日常使用了。"}),`
`,(0,r.jsx)(e.p,{className:"img",children:(0,r.jsx)(e.img,{src:"/home-assistant/images/blog/2024-05-music-assistant/start-me-up.png"})}),`
`,(0,r.jsxs)(e.p,{children:["尽管 Music Assistant 是一个 HA 附加组件，但它可以通过 ",(0,r.jsx)(e.a,{href:"https://hacs.xyz/",rel:"noopener noreferrer",target:"_blank",children:"HACS"})," 从头到尾完成安装。你只需安装该集成，它会自动为你安装并管理附加组件。该集成让你可以通过自动化和语音控制来控制你的设备。"]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor_addon.svg",alt:"Open Add-on in your Home Assistant instance."})})}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsxs)(e.em,{children:["Music Assistant 以 ",(0,r.jsx)(e.a,{href:"https://www.home-assistant.io/addons",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant 附加组件"})," 的形式分发——这是我们用第三方应用轻松扩展 Home Assistant 安装的方式。若要以 Docker 容器方式安装，请遵循 ",(0,r.jsx)(e.a,{href:"https://music-assistant.io/installation/#tertiary-installation-method-docker-image",rel:"noopener noreferrer",target:"_blank",children:"MA 安装说明"}),"。"]})}),`
`,(0,r.jsxs)(e.h2,{id:"fight-the-power",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#fight-the-power",children:"#"}),"Fight the power"]}),`
`,(0,r.jsx)(e.h3,{style:{marginTop:"-1em",opacity:".67"},children:"为什么选择 Music Assistant？"}),`
`,(0,r.jsx)(e.p,{children:"我开发 Music Assistant 的初衷，是对市面上主流选择的不满；"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"你买入了某个一体化生态系统（如 Sonos），然后由该生态系统决定现在和将来支持哪些音乐来源。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"你选择了某个流媒体服务商，然后不知怎么地，这个服务商决定你在哪里/如何播放他们的音乐。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"你想在流媒体服务商之间切换，同时保留你精心整理的播放列表，无论你想用哪个服务商来播放。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"你还有辛苦翻录成高质量文件并存储在本地的 CD 音乐收藏，你想播放它们，甚至可能与流媒体服务商的内容混合播放。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"又或者你属于不想订阅任何服务的用户，拥有精心整理的本地媒体收藏，想在这些闪亮的新播放设备上播放。"}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"当我们为音乐或设备付费时，不应该被任意的限制所束缚。我们正慢慢走向一个围墙花园更多、供应商锁定更严重的世界，是时候夺回控制权了。"}),`
`,(0,r.jsxs)(e.p,{className:"img",children:[(0,r.jsx)(e.img,{src:"/home-assistant/images/blog/2024-05-music-assistant/fight-the-power.jpg"}),(0,r.jsx)(e.i,{children:"在 Google Home 上播放 Tidal"})]}),`
`,(0,r.jsx)(e.p,{children:"我花了很长时间和不少自己的钱去研究填补这些空白的现有方案。它们要么昂贵，要么封闭，要么缺乏家庭认可度——或者兼而有之。"}),`
`,(0,r.jsxs)(e.h2,{id:"freedom-of-choice",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#freedom-of-choice",children:"#"}),"Freedom of choice"]}),`
`,(0,r.jsx)(e.h3,{style:{marginTop:"-1em",opacity:".67"},children:"连接任意音源，随处播放"}),`
`,(0,r.jsx)(e.p,{children:"Music Assistant 连接你喜爱的流媒体服务商和本地音乐文件，让你几乎可以在过去 20 年里的任何联网播放设备上播放它们。它基本上就是一个把音乐协议 A 转换为音箱/播放器协议 B 的翻译器。"}),`
`,(0,r.jsx)(e.p,{className:"img",children:(0,r.jsx)(e.img,{src:"/home-assistant/images/blog/2024-05-music-assistant/freedom-of-choice.png"})}),`
`,(0,r.jsx)(e.p,{children:"例如，我在客厅有一套传统功放加音箱的组合，可以播放高质量的音乐，我可以坐下来聆听每一个细节。我在非常嘈杂的厨房里有 Sonos 音箱，还有一些只支持 Airplay 的 DIY 音箱。我可以把音乐播放到所有这些音箱上，而不被任何单一生态系统束缚。"}),`
`,(0,r.jsx)(e.p,{children:"有人可能会说，避免所有这些烦恼的最好方法就是买入像 Sonos 这样的生态系统，让它完全替你打理这一切。虽然我是 Sonos 的忠实粉丝（并且我会因为易用性向朋友和家人推荐它们），但我并不喜欢随之而来的供应商锁定。如果 Sonos 或某个流媒体服务决定分道扬镳，我不必被挡在我的音乐之外。此外，他们并不生产每个价位的产品，这意味着你无法享受市面上新的更高保真或更实惠的硬件。"}),`
`,(0,r.jsxs)(e.h2,{id:"come-together",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#come-together",children:"#"}),"Come together"]}),`
`,(0,r.jsx)(e.h3,{style:{marginTop:"-1em",opacity:".67"},children:"将所有音乐统一到一个库中"}),`
`,(0,r.jsx)(e.p,{children:"在同一个界面中，我既可以把孩子的音乐串流到他们的音箱，也可以把我最喜爱的高解析度音乐串流到我的高保真设备上。这是一个一体化界面。再也不需要五个不同的应用来让家里多个地方开始播放，也不需要为了访问别人的播放列表而切换登录者。"}),`
`,(0,r.jsx)(e.p,{className:"img",children:(0,r.jsx)(e.img,{src:"/home-assistant/images/blog/2024-05-music-assistant/come-together.png"})}),`
`,(0,r.jsx)(e.p,{children:"当你在 Music Assistant 中搜索时，它会搜索你所有的音乐库。每个流媒体服务，或你添加的本地文件，都可以选择用于播放。"}),`
`,(0,r.jsxs)(e.h2,{id:"we-are-family",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#we-are-family",children:"#"}),"We are family"]}),`
`,(0,r.jsx)(e.h3,{style:{marginTop:"-1em",opacity:".67"},children:"为 Home Assistant 而生"}),`
`,(0,r.jsxs)(e.p,{children:["Music Assistant 一直与 Home Assistant 紧密相连（下文会详述）。我现在甚至为 ",(0,r.jsx)(e.a,{href:"https://www.nabucasa.com/",rel:"noopener noreferrer",target:"_blank",children:"Nabu Casa"})," 工作，部分原因就是我在 Music Assistant 上的工作（不过现在我是负责 Matter 的人）。"]}),`
`,(0,r.jsx)(e.p,{className:"img",children:(0,r.jsx)(e.img,{src:"/home-assistant/images/blog/2024-05-music-assistant/we-are-family.png"})}),`
`,(0,r.jsx)(e.p,{children:"由于这种紧密的联系，Home Assistant 与 Music Assistant 无缝衔接，解锁了多项高级功能。MA 的播放器会暴露给 HA，并可以通过你的仪表盘、自动化和脚本进行控制。这让 HA 用户能够控制他们的音乐播放器，并使用 MA 强大的音乐搜索功能。播放器可以提供 TTS（文字转语音）播报，并可以由连接到 Home Assistant 的语音助手控制。"}),`
`,(0,r.jsxs)(e.h2,{id:"liner-notes",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#liner-notes",children:"#"}),"Liner notes"]}),`
`,(0,r.jsxs)(e.p,{children:["于是，",(0,r.jsx)(e.a,{href:"https://github.com/music-assistant/server/commit/75adea9721fa1f1b7225515087c81edd979fcc8f",rel:"noopener noreferrer",target:"_blank",children:"整整五年前"}),"，我开始开发 Music Assistant，最初只是为了我个人的使用。它始于一次学习练习——多亏了它，我学会了 asyncio Python 编程以及 Vue 前端框架。我把项目放在 GitHub 上只是为了托管代码，并没有真正打算让别人使用。"]}),`
`,(0,r.jsxs)(e.p,{children:['在某个时刻，我清楚地意识到确实存在真实的需求，于是我发布了一些关于如何安装它的信息，这获得了一点关注。2022 年 6 月，我们发布了 Music Assistant 的 1.0 版本，虽然它还很粗糙，但已经适合许多用户使用。我们甚至组织了一场由 Home Assistant 主持的直播"',(0,r.jsx)(e.a,{href:"https://www.youtube.com/watch?v=SEH-DxOsywg",rel:"noopener noreferrer",target:"_blank",children:"Let's get Loud"}),'"，以宣传 ',(0,r.jsx)(e.a,{href:"https://esphome.io/components/media_player/i2s_audio.html",rel:"noopener noreferrer",target:"_blank",children:"ESPHome 的音频支持"}),"，以及将这三个开源项目结合在一起时你能构建的超酷的东西。"]}),`
`,(0,r.jsx)(e.p,{children:"1.0 版本并不像我们希望的那样完美。它存在一些结构性问题，特别是在 Home Assistant 中作为自定义组件运行时。HA 的创建目的是为你提供自动化家居的最佳体验；它从未针对实时音频串流进行优化。除此之外，在某个时刻，两个项目的依赖冲突严重到 Music Assistant 在 2023 年 3 月的 HA 版本中完全无法工作。"}),`
`,(0,r.jsx)(e.p,{children:"在最初的 1.0 版本发布六个月后，这个项目看起来快要死掉了，所以我决定重新开始，回到起点。MA 的引擎需要成为自己独立的组件，负责为你提供最佳的流媒体音乐体验（其中音质和延迟非常重要），而 HA 端则应负责自动化你的房屋和音乐。"}),`
`,(0,r.jsx)(e.p,{children:"于是，Music Assistant Server 诞生了。它是一个独立的应用程序，你可以在 docker（或 Home Assistant 附加组件）中运行，全部通过 HACS 集成连接到 HA。该项目被拆分为多个自包含的部分。"}),`
`,(0,r.jsxs)(e.p,{children:["Music Assistant Server 拥有自己的网页界面，一个用 Vue 编写的现代界面。得益于 HA 的附加组件系统，这个网页界面可以从 HA 安全访问。该网页界面是一个渐进式 Web 应用（PWA），因此你也可以直接访问它并",(0,r.jsx)(e.a,{href:"https://support.google.com/chrome/answer/9658361?hl=en-GB&co=GENIE.Platform=Desktop",rel:"noopener noreferrer",target:"_blank",children:"将其安装到你的设备上"}),"。我们还有一个（实验性的）",(0,r.jsx)(e.a,{href:"https://music-assistant.io/companion-app/",rel:"noopener noreferrer",target:"_blank",children:"桌面应用"}),"。"]}),`
`,(0,r.jsx)(e.p,{children:"在过去的一年里，我们与数量惊人的 beta 测试者一起不断迭代。所以，虽然从技术上讲这是 2.0 版本，但对我个人而言，这才是第一个真正的版本，因为它终于让人感觉良好，并且拥有了正确的基础。同样令人欣喜的是，我们为项目吸引了贡献者，他们帮助创建和维护音乐集成，同时提供支持或翻译。更令人兴奋的是，一些非常重大的功能流媒体服务即将到来。我衷心感谢所有帮助这个版本落地的人。"})]})}function h(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...t.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(a,{...s})}):a(s)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2024-05-09-music-assistant-2.md"]={toc:[{id:"rainbow-connection",text:"Rainbow Connection",depth:2},{id:"随时随地连接并播放",text:"随时随地连接并播放",depth:4},{id:"具备高级功能的统一音乐库",text:"具备高级功能的统一音乐库",depth:4},{id:"为-home-assistant-而生",text:"为 Home Assistant 而生",depth:4},{id:"start-me-up",text:"Start me up",depth:2},{id:"fight-the-power",text:"Fight the power",depth:2},{id:"freedom-of-choice",text:"Freedom of choice",depth:2},{id:"come-together",text:"Come together",depth:2},{id:"we-are-family",text:"We are family",depth:2},{id:"liner-notes",text:"Liner notes",depth:2}],title:"Music Assistant 2.0：你的音乐，你的播放器",headingTitle:"Music Assistant 2.0：你的音乐，你的播放器",frontmatter:{title:"Music Assistant 2.0：你的音乐，你的播放器",description:"将多个音乐库连接到几乎任何智能音箱。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"将多个音乐库连接到几乎任何智能音箱。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},i.d(e,{},{default:h})}}]);