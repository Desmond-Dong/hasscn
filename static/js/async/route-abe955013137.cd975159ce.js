"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["fa"],{iK(e,r,s){s.N(r);var n=s.r("X1"),i=s.r("l");function a(e){let r={a:"a",code:"code",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:(0,n.jsxs)(r.em,{children:["这篇博客文章将详细介绍最近对 Home Assistant 前端所做的性能优化。如果你对这个应用还不熟悉，可以看看",(0,n.jsx)(r.a,{href:"/demo",children:"在线演示"}),"和",(0,n.jsx)(r.a,{href:"https://github.com/home-assistant/home-assistant-polymer",rel:"noopener noreferrer",target:"_blank",children:"源代码"}),"。"]})}),`
`,(0,n.jsx)(r.p,{children:"TL; DR：不要魔改框架，分离职责，减少交付内容，使用 service worker，使用（未来的）Web 标准。"}),`
`,(0,n.jsxs)(r.p,{children:["今年在 Google I/O 上，我听了 Polymer 团队的 Monica 关于 Web 组件和性能的演讲。在她的演讲中，",(0,n.jsx)(r.a,{href:"https://www.youtube.com/watch?v=zfQoleQEa4w&feature=youtu.be&t=1380",rel:"noopener noreferrer",target:"_blank",children:"她提到了 Polymer 团队用来提升速度的一条信条"}),"：",(0,n.jsx)(r.strong,{children:"少做事，保持懒惰"}),"。"]}),`
`,(0,n.jsx)(r.p,{children:"少做事，保持懒惰。听起来显而易见，但我花了一段时间才真正领悟。我认为我写的大部分代码都相当快，但我很少停下来认真审视它在实际中是如何以及何时运行的。我们什么时候需要结果？能不能推迟？"}),`
`,(0,n.jsx)(r.p,{children:"于是，我开始了一段旅程，批判性地审视 Home Assistant 应用的工作方式，以及如何让它更快。下面是我为了让它变快所做的各种事情的清单。"}),`
`,(0,n.jsx)(r.p,{children:"我希望这份清单能对其他人有所帮助，无论是作为优化自己应用的指南，还是作为构建新应用时避免踩坑的参考。"}),`
`,(0,n.jsxs)(r.p,{children:["首先要做的是测量。Home Assistant 前端是一个移动端 Web 应用，所以我们不应该在拥有 8 核处理器和数 GB 内存的机器上测量，而应该在移动端 Web 应用预期运行的设备上测量：手机。下面是使用 Home Assistant 0.18.2（优化前）和 Google Chrome 53 录制的两条时间线。",(0,n.jsx)(r.strong,{children:"在我的 Mac 上，应用启动需要 1400 毫秒，而在我的 Nexus 5x 上需要约 6500 毫秒（慢了约 4.5 倍！）。"})]}),`
`,(0,n.jsxs)(r.p,{className:"img",children:[`
  `,(0,n.jsx)(r.img,{src:"/home-assistant/images/blog/2016-08-optimizing-web-app/performance-timeline-0.18.2.png",alt:"Timeline of loading the front end in Home Assistant 0.18.2"}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:["虽然应用在我的手机上加载需要 6500 毫秒，但之后的运行表现良好。尽管如此，这个初始加载时间是不可接受的。你期望在手机上打开一个应用后能够快速使用它。在我应用了下面描述的所有更改之后，我成功地将启动时间缩短到 Mac 上的 900 毫秒（-35%）和 Nexus 5x 上的 2400 毫秒（-63%)。",(0,n.jsx)(r.a,{href:"/demo",children:"点击这里查看演示。"})]}),`
`,(0,n.jsxs)(r.p,{className:"img",children:[`
  `,(0,n.jsx)(r.img,{src:"/home-assistant/images/blog/2016-08-optimizing-web-app/performance-diagram.png",alt:"diagram showing old and new loading times next to one another"}),`
  `,(0,n.jsx)(r.img,{src:"/home-assistant/images/blog/2016-08-optimizing-web-app/performance-timeline-0.26.png",alt:"Timeline of loading the front end in Home Assistant 0.26"}),`
`]}),`
`,`
`,(0,n.jsxs)(r.h2,{id:"技术栈",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#技术栈",children:"#"}),"技术栈"]}),`
`,(0,n.jsxs)(r.p,{children:["Home Assistant 前端由两部分组成。一个是 ",(0,n.jsx)(r.a,{href:"https://github.com/home-assistant/home-assistant-js",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant JS"}),"，它负责 JavaScript 与服务器之间的所有数据和交互。它是一个使用 ",(0,n.jsx)(r.a,{href:"https://optimizely.github.io/nuclear-js/",rel:"noopener noreferrer",target:"_blank",children:"NuclearJS"})," 和 ",(0,n.jsx)(r.a,{href:"https://immutable-js.github.io/immutable-js/",rel:"noopener noreferrer",target:"_blank",children:"ImmutableJS"})," 的 Flux 架构。UI 则由 ",(0,n.jsx)(r.a,{href:"https://github.com/home-assistant/home-assistant-polymer",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Polymer"})," 使用 ",(0,n.jsx)(r.a,{href:"https://www.polymer-project.org/",rel:"noopener noreferrer",target:"_blank",children:"Polymer"})," 和 Web 组件实现。"]}),`
`,(0,n.jsxs)(r.h1,{id:"不要魔改框架",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不要魔改框架",children:"#"}),"不要魔改框架"]}),`
`,(0,n.jsxs)(r.p,{children:["我曾自作聪明。我把所有 Web 组件中的 JavaScript 部分拆分出来，用 Webpack 单独打包，这样我就可以通过 BabelJS 使用 ES2015（",(0,n.jsx)(r.a,{href:"https://github.com/home-assistant/home-assistant-polymer/wiki/Using-Polymer-with-ES2015,-Babel-and-NPM",rel:"noopener noreferrer",target:"_blank",children:"架构"}),"）。这不是 Polymer 组件的编写方式，这意味着我无法使用社区提供的任何工具，也无法轻松地拆分打包文件（稍后会详细说明）。"]}),`
`,(0,n.jsx)(r.p,{children:"于是我把所有 Web 组件从漂亮华丽的 ES6 回退到了 ES5。你猜怎么着？其实也没那么糟。是的，无法使用简洁的对象写法和箭头函数会让代码更冗长。但最终在浏览器中运行的还是同样的代码。"}),`
`,(0,n.jsx)(r.p,{children:"让每个 Web 组件包含自己的 script 标签的另一个好处是，浏览器会逐个处理它们，从而让浏览器能够在中间渲染我们的加载动画。"}),`
`,(0,n.jsx)(r.p,{children:"正如你在时间线中看到的，我们成功摆脱了大部分阻塞式的组件加载。"}),`
`,(0,n.jsxs)(r.p,{className:"img",children:[`
  `,(0,n.jsx)(r.img,{src:"/home-assistant/images/blog/2016-08-optimizing-web-app/timeline-no-more-es2015.png",alt:"Timeline of loading the front end before and after the optimization"}),`
`]}),`
`,(0,n.jsxs)(r.h1,{id:"分离职责",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#分离职责",children:"#"}),"分离职责"]}),`
`,(0,n.jsx)(r.p,{children:"每当你学习一项新技术时，你都会觉得自己获得了一种新的超能力。哇，只用 2 行代码就能做到这一切？！打包工具也给了我同样的感觉。"}),`
`,(0,n.jsx)(r.p,{children:"我最初非常执着于只交付一个包含应用所需一切的单文件。入口点是我的主组件，它会引入所有 Flux 和 UI 依赖。然后，就在一切即将渲染之前，它会检查是否存在身份验证并开始获取数据。"}),`
`,(0,n.jsx)(r.p,{children:"这是一个非常糟糕的模式。这意味着在 UI 准备好渲染之前，你不会开始任何数据获取。相反，你应该让数据尽可能早地被获取，并且在请求发往服务器的同时，让页面加载所有 UI 组件。"}),`
`,(0,n.jsx)(r.p,{children:"为了实现这一点，我把应用核心从主打包文件中提取了出来。在当前优化后的版本中，它 gzip 压缩后为 31.1kb。它在任何其他脚本之前加载，以便能够尽早开始获取数据。"}),`
`,(0,n.jsxs)(r.p,{className:"img",children:[`
  `,(0,n.jsx)(r.img,{src:"/home-assistant/images/blog/2016-08-optimizing-web-app/timeline-corejs.png",alt:"Timeline of loading the front end before and after the optimization"}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"当数据在 UI 加载完成之前返回时，我们可以在开始渲染 UI 之前处理它，因为所有 Web 组件都是被单独处理的。这意味着我们的组件首次渲染时不必显示加载画面——我们可以直接用它们所需的数据来渲染组件。"}),`
`,(0,n.jsxs)(r.h1,{id:"减少交付内容",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#减少交付内容",children:"#"}),"减少交付内容"]}),`
`,(0,n.jsx)(r.p,{children:"这背后的理论很简单：如果我们能交付更少的代码，浏览器需要处理的代码就更少，启动也就更快。"}),`
`,(0,n.jsxs)(r.h2,{id:"只包含将要显示的页面所需的组件",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#只包含将要显示的页面所需的组件",children:"#"}),"只包含将要显示的页面所需的组件"]}),`
`,(0,n.jsx)(r.p,{children:"Home Assistant 移动端 Web 应用有 10 个不同的面板（页面）。除此之外，它还有每种设备类型用于显示更多信息的对话框。这是大量的组件和界面，而其中只有很小一部分在启动时是需要的。这意味着我们正在交付大量不必要的数据，浏览器必须在初始渲染之前处理它们！"}),`
`,(0,n.jsx)(r.p,{children:"我把应用的每个面板拆分成一个独立的打包文件，按需加载。仅嵌入式地图一项就节省了 250 千字节（gzip 压缩前）！不过，这一更改需要对我们的构建流程做一些重大调整。"}),`
`,(0,n.jsx)(r.p,{children:"在 JavaScript 中拆分应用很复杂，因为每个模块都显式地导入它们的依赖。拆分成多个文件后，这些依赖关系在浏览器中必须继续正常工作。Web 组件没有这个问题，因为这是平台的一部分，浏览器本身就是注册表！一个未注册的 Web 组件会被渲染为一个空的 span 元素，直到该元素被注册。加载顺序并不重要。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"javascript",children:(0,n.jsxs)(r.code,{children:[(0,n.jsx)(r.span,{className:"line",children:(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-comment)"},children:"// Example of the flexibility of web components."})}),`
`,(0,n.jsxs)(r.span,{className:"line",children:[(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"var"}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:" spinner "}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-constant)"},children:" document"}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-function)"},children:".createElement"}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'paper-spinner'"}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,n.jsxs)(r.span,{className:"line",children:[(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-constant)"},children:"spinner"}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:".active "}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,n.jsxs)(r.span,{className:"line",children:[(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-constant)"},children:"document"}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-function)"},children:"."}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-constant)"},children:"body"}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-function)"},children:".appendChild"}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"(spinner);"})]})]})})}),`
`,(0,n.jsx)(r.p,{children:"因为浏览器会跟踪你的 Web 组件，为应用的各个部分创建独立的打包文件就很容易了："}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:["找出主打包文件中包含的所有依赖（使用 ",(0,n.jsx)(r.a,{href:"https://github.com/Polymer/hydrolysis",rel:"noopener noreferrer",target:"_blank",children:"hydrolysis"}),"）"]}),`
`,(0,n.jsx)(r.li,{children:"为每个面板（页面）创建单独的打包文件，但过滤掉主打包文件中已包含的依赖。"}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"用于打包和压缩主打包文件及面板打包文件的构建脚本不到 100 行。"}),`
`,(0,n.jsxs)(r.h2,{id:"将-javascript-打包工具换成-rollup",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将-javascript-打包工具换成-rollup",children:"#"}),"将 JavaScript 打包工具换成 Rollup"]}),`
`,(0,n.jsxs)(r.p,{children:["Core.js 仍然是纯 JavaScript，需要打包。在追求更小打包文件的旅程中，我从 ",(0,n.jsx)(r.a,{href:"https://webpack.github.io/",rel:"noopener noreferrer",target:"_blank",children:"Webpack"})," 到 Webpack 2 再到 ",(0,n.jsx)(r.a,{href:"http://rollupjs.org/",rel:"noopener noreferrer",target:"_blank",children:"Rollup"}),"。每一步打包文件都变得更小。Rollup 是这里的大赢家，因为它不会把你的所有模块都包裹在函数调用中，而是以最小的改动将所有文件拼接在一起使其正常工作。这不仅减小了文件体积，还提升了加载速度。这是因为 JavaScript 引擎不再需要为解析每个导入而调用一个函数，它做的工作更少了。这对计算机来说可能无关紧要，但在手机上，一切都至关重要。"]}),`
`,(0,n.jsxs)(r.h2,{id:"严格审视依赖",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#严格审视依赖",children:"#"}),"严格审视依赖"]}),`
`,(0,n.jsx)(r.p,{children:"如果目标是减少交付内容，那就该好好审视一下依赖了。我们经常决定退而求其次，引入又一个 NPM 包，它让我们的生活轻松一点，但代价是体积——这些体积通常被你可能永远用不到的功能占据。"}),`
`,(0,n.jsxs)(r.h3,{id:"移除-lodash",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除-lodash",children:"#"}),"移除 Lodash"]}),`
`,(0,n.jsxs)(r.p,{children:["我意识到我只用了 lodash 的几个方法。Lodash（以及之前的 underscore）曾经是我开始任何项目时最先添加的依赖之一。但在 Home Assistant 的情况下，我再也找不到保留它的理由了。即使有死代码消除（tree shaking），包含它也不值得。是的，它们支持很多边缘情况，但这些与我的使用场景无关。而且独立的 lodash 包",(0,n.jsx)(r.a,{href:"https://github.com/lodash/lodash/blob/3.1.7-npm-packages/lodash.range/index.js",rel:"noopener noreferrer",target:"_blank",children:"仍然非常庞大"}),"。唯一一个我无法用几行自己的代码替代的是 debounce。不过我找到了",(0,n.jsx)(r.a,{href:"https://github.com/component/debounce",rel:"noopener noreferrer",target:"_blank",children:"一个 40 行的替代实现"}),"。"]}),`
`,(0,n.jsxs)(r.h3,{id:"用-fecha-替换-momentjs",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用-fecha-替换-momentjs",children:"#"}),"用 Fecha 替换 moment.js"]}),`
`,(0,n.jsxs)(r.p,{children:["Moment.js 是那种功能强大的库之一。它能处理你抛给它的任何日期问题。但这显然以体积为代价。",(0,n.jsx)(r.a,{href:"https://github.com/taylorhakes/fecha",rel:"noopener noreferrer",target:"_blank",children:"Fecha"})," 是一个日期格式化库，体积约为 moment.js 的 8%（gzip 压缩前仅 4.7kb）。它唯一不包含的功能是日期操作，而这正是我们没有用到的功能。"]}),`
`,(0,n.jsxs)(r.h1,{id:"使用-service-worker-实现应用的即时加载",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-service-worker-实现应用的即时加载",children:"#"}),"使用 Service worker 实现应用的即时加载"]}),`
`,(0,n.jsx)(r.p,{children:"使用 service worker，我们可以将所有应用组件和核心 JavaScript 存储在浏览器中。这意味着在首次访问之后，浏览器只需要访问网络从服务器获取最新数据。"}),`
`,(0,n.jsxs)(r.p,{children:["使用 ",(0,n.jsx)(r.a,{href:"https://github.com/GoogleChrome/sw-precache",rel:"noopener noreferrer",target:"_blank",children:"sw-precache"}),"（一个 service worker 生成工具）创建 service worker 很容易。"]}),`
`,(0,n.jsx)(r.p,{children:"当浏览器不支持 service worker 时，Home Assistant 会提供带有指纹标识并积极缓存的资源。只有当内容发生变化时，客户端才会重新下载该资源。"}),`
`,(0,n.jsxs)(r.p,{children:["在 sw-precache 中使用指纹标识需要费一些周折。",(0,n.jsx)(r.a,{href:"https://github.com/home-assistant/home-assistant-polymer/blob/master/script/sw-precache.js",rel:"noopener noreferrer",target:"_blank",children:"最终的构建脚本可以在这里找到。"})]}),`
`,(0,n.jsxs)(r.h1,{id:"让它感觉很快",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#让它感觉很快",children:"#"}),"让它感觉很快"]}),`
`,(0,n.jsx)(r.p,{children:"这一条更多是心理层面的：没有人喜欢盯着白屏，因为白屏是模糊不清的：我们是在加载什么吗？是网络连接很差，还是甚至出现了脚本错误？这就是为什么在屏幕上渲染出一些东西来表明其余部分正在加载非常重要，而且要尽可能快。"}),`
`,(0,n.jsx)(r.p,{children:"Home Assistant 的着陆页只包含刚好足够的 CSS 和 HTML 来渲染加载画面（不含动画）。"}),`
`,(0,n.jsx)(r.p,{children:"既然应用已经足够快了，我可能会把从简版加载画面换成绘制一个空工具栏。这会让 UI 看起来几乎已经就绪。"}),`
`,(0,n.jsxs)(r.h1,{id:"使用基于-web-标准构建的框架",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用基于-web-标准构建的框架",children:"#"}),"使用基于 Web 标准构建的框架"]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.em,{children:"我把这一条放在清单的最后，主要是因为我对此没有影响力。Polymer 恰好在我优化应用期间发布了一次更新，为加载时间带来了巨大的提升。"})}),`
`,(0,n.jsx)(r.p,{children:"通过使用 Polymer，我们能够今天就使用明天的 Web 标准。这由 polyfill 提供支持。polyfill 会用 JavaScript 来模拟本应由 Web 标准处理的行为。随着浏览器的进步，更多的工作可以从 polyfill 转移回浏览器。这很棒，因为浏览器能够更好地优化这些工作，从而更快。"}),`
`,(0,n.jsxs)(r.p,{children:["Polymer 1.6 于 6 月底发布，使应用能够在 Chrome 和 Firefox 中利用原生 ",(0,n.jsx)(r.a,{href:"https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_variables",rel:"noopener noreferrer",target:"_blank",children:"CSS 变量"}),"。它还引入了延迟注册。这两者都大大加快了我们的加载时间。"]}),`
`,(0,n.jsxs)(r.h1,{id:"未来的优化",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#未来的优化",children:"#"}),"未来的优化"]}),`
`,(0,n.jsx)(r.p,{children:"已经应用了很多优化，但这段旅程永远不会结束。仍然有很多机会可以让事情变得更快。以下是我清单上一些待探索的想法："}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"使用 shadow DOM 代替 shady DOM polyfill。"}),`
`,(0,n.jsxs)(r.li,{children:["使用 ",(0,n.jsx)(r.a,{href:"https://developers.google.com/closure/compiler/",rel:"noopener noreferrer",target:"_blank",children:"closure compiler"})," 优化 JavaScript。"]}),`
`,(0,n.jsx)(r.li,{children:"减少加载的图标数量。"}),`
`,(0,n.jsx)(r.li,{children:"如果不使用 service worker，则将初始 API 响应嵌入到所提供的页面中。"}),`
`,(0,n.jsx)(r.li,{children:"通过移出所有对初始绘制不可见的内容来减小初始打包文件的体积。例如显示实体（entity）更多信息的对话框。"}),`
`,(0,n.jsxs)(r.li,{children:["使用 ",(0,n.jsx)(r.code,{children:'<link rel="preload" …>'})," 预取其他页面。"]}),`
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...i.R(),...e.components};return r?(0,n.jsx)(r,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2016-08-07-optimizing-the-home-assistant-mobile-web-app.md"]={toc:[{id:"技术栈",text:"技术栈",depth:2},{id:"只包含将要显示的页面所需的组件",text:"只包含将要显示的页面所需的组件",depth:2},{id:"将-javascript-打包工具换成-rollup",text:"将 JavaScript 打包工具换成 Rollup",depth:2},{id:"严格审视依赖",text:"严格审视依赖",depth:2},{id:"移除-lodash",text:"移除 Lodash",depth:3},{id:"用-fecha-替换-momentjs",text:"用 Fecha 替换 moment.js",depth:3}],title:"优化 Home Assistant 移动端 Web 应用",headingTitle:"不要魔改框架",frontmatter:{title:"优化 Home Assistant 移动端 Web 应用",description:"为改进我们的移动端 Web 应用所做的一系列优化的完整清单。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"为改进我们的移动端 Web 应用所做的一系列优化的完整清单。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},s.d(r,{},{default:l})}}]);