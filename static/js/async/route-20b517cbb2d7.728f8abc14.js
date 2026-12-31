"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ea"],{cg(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l");function a(s){let e={a:"a",br:"br",code:"code",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"hassio-ingress-功能介绍",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#hassio-ingress-功能介绍",children:"#"}),"Hass.io Ingress 功能介绍"]}),`
`,(0,n.jsx)(e.p,{children:"今天，我们非常自豪地推出 Hass.io 的一项新功能：Ingress。Ingress 允许 Hass.io 附加组件将其用户界面与 Home Assistant 无缝集成。Home Assistant 将负责身份验证和安全连接，因此用户可以直接开始使用附加组件，无需进行任何配置。它开箱即用。即使使用 Nabu Casa 的 Home Assistant Link（前身为 Home Assistant Cloud）远程 UI 也是如此！"}),`
`,(0,n.jsxs)(e.p,{className:"img",children:[`
`,(0,n.jsx)(e.img,{src:"/home-assistant/images/blog/2019-04-hassio-ingress/ingress-demo.gif",alt:"Ingress demo on Hass.io"}),`
在 Ingress 上使用附加组件的演示。
`]}),`
`,(0,n.jsxs)(e.h2,{id:"已支持-ingress-的附加组件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已支持-ingress-的附加组件",children:"#"}),"已支持 Ingress 的附加组件"]}),`
`,(0,n.jsx)(e.p,{children:"一些附加组件已经升级以支持新的 Ingress 功能。以下是一些支持 Ingress 并且现在就可以在附加组件商店中获取的附加组件："}),`
`,(0,n.jsx)(e.p,{children:"核心附加组件："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"https://www.home-assistant.io/addons/configurator/",rel:"noopener noreferrer",target:"_blank",children:"Configurator"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"https://github.com/home-assistant/hassio-addons/tree/master/deconz#readme",rel:"noopener noreferrer",target:"_blank",children:"deCONZ"})}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"社区附加组件："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"https://github.com/hassio-addons/addon-node-red#readme",rel:"noopener noreferrer",target:"_blank",children:"Node-RED"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"https://github.com/hassio-addons/addon-vscode#readme",rel:"noopener noreferrer",target:"_blank",children:"Visual Studio Code"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"https://github.com/hassio-addons/addon-influxdb#readme",rel:"noopener noreferrer",target:"_blank",children:"InfluxDB"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"https://github.com/hassio-addons/addon-ssh#readme",rel:"noopener noreferrer",target:"_blank",children:"SSH & Web Terminal"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"https://github.com/hassio-addons/addon-adguard-home#readme",rel:"noopener noreferrer",target:"_blank",children:"AdGuard Home"})}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"您可以通过附加组件信息选项卡上的 Ingress 图标来识别支持 Ingress 功能的附加组件："}),`
`,(0,n.jsxs)(e.p,{className:"img",children:[`
`,(0,n.jsx)(e.img,{src:"/home-assistant/images/blog/2019-04-hassio-ingress/ingress_sign.png",alt:"Add-on view with Ingress support"}),`
支持 Ingress 的附加组件视图截图。
`]}),`
`,(0,n.jsx)(e.p,{children:"请注意，要升级或安装这些启用了 Ingress 的附加组件，您需要运行 Home Assistant 0.91.3。"}),`
`,(0,n.jsxs)(e.h2,{id:"接下来",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#接下来",children:"#"}),"接下来"]}),`
`,(0,n.jsx)(e.p,{children:"发布 Ingress 功能只是一个开始。它让我们能够在未来实现更好的集成。在即将发布的 Home Assistant 0.92 中，我们将添加一项支持：通过附加组件详情页面上的开关，将指向您附加组件的链接添加到 Home Assistant 侧边栏。该链接将打开附加组件的 Ingress 界面，将附加组件嵌入 Home Assistant UI 中。这将使其在外观和体验上都像一个单一的系统。"}),`
`,(0,n.jsxs)(e.h2,{id:"其他新变化",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他新变化",children:"#"}),"其他新变化"]}),`
`,(0,n.jsx)(e.p,{children:"在添加 Ingress 支持的过程中，我们还对 Hass.io 用户界面中的其他一些内容进行了调整和打磨："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"附加组件视图中的网络端口现在带有描述，让您了解它们的用途。"}),`
`,(0,n.jsx)(e.li,{children:"重新加载附加组件商店时，现在会显示加载动画，以指示正在重新加载。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"面向附加组件开发者",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#面向附加组件开发者",children:"#"}),"面向附加组件开发者"]}),`
`,(0,n.jsx)(e.p,{children:"从今天起，Ingress 作为一项附加功能加入，附加组件作者可以选择支持它，前提是附加组件中的应用程序支持该功能。在不同端口上暴露附加组件的旧方式仍将可用。支持哪种方式由附加组件作者自行决定，也可以选择同时支持两者。"}),`
`,(0,n.jsx)(e.p,{children:'如果附加组件要同时支持两者，则不应默认启用通过端口暴露附加组件。相反，应允许用户通过在附加组件配置面板的"网络"部分中指定端口号来启用端口访问。'}),`
`,(0,n.jsxs)(e.p,{children:["您是想要在附加组件中支持 Ingress 的附加组件开发者吗？",(0,n.jsx)(e.a,{href:"https://developers.home-assistant.io/docs/apps/presentation/#ingress",rel:"noopener noreferrer",target:"_blank",children:"请查阅开发者文档"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"常见问题与已知问题",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常见问题与已知问题",children:"#"}),"常见问题与已知问题"]}),`
`,(0,n.jsx)(e.p,{children:"Hass.io Ingress 是一项全新且复杂的技术。毫无疑问，随着大家开始使用它，我们会发现新的问题。以下是一些常见问题，以及 Ingress 功能目前的一些已知问题。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"升级附加组件后，我无法直接访问它。"}),(0,n.jsx)(e.br,{}),`
对附加组件的直接访问现在可能已被附加组件开发者默认禁用。如果附加组件支持同时运行 Ingress 和直接访问，您可以通过在附加组件配置的"网络"部分中设置端口号来重新启用直接访问。`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsxs)(e.strong,{children:["升级附加组件后，我的 ",(0,n.jsx)(e.code,{children:"panel_iframe"})," 无法正常工作了。"]}),(0,n.jsx)(e.br,{}),`
这与上面的问题有关。一旦您重新启用直接访问，您的 iFrame 面板就会恢复正常。在 0.92 中自动面板集成落地之前，您也可以手动添加一个指向 Ingress 的面板。`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:'我无法升级我的附加组件："此更新与您的系统不再兼容。"'}),(0,n.jsx)(e.br,{}),`
请将您的 Home Assistant 安装更新到 0.91.3 或更高版本。`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"我无法使用 Tor Browser 或 Firefox 通过 Ingress 访问附加组件。"}),(0,n.jsx)(e.br,{}),`
我们在最后一刻发现了一个影响基于 Firefox 的浏览器（包括 Tor Browser）的问题。访问使用 WebSockets 的附加组件时存在一些问题。我们已经确定了该问题，预计它将随 Home Assistant 0.91.4 的发布得到解决。`]}),`
`]}),`
`]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(a,{...s})}):a(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2019-04-15-hassio-ingress.md"]={toc:[{id:"已支持-ingress-的附加组件",text:"已支持 Ingress 的附加组件",depth:2},{id:"接下来",text:"接下来",depth:2},{id:"其他新变化",text:"其他新变化",depth:2},{id:"面向附加组件开发者",text:"面向附加组件开发者",depth:2},{id:"常见问题与已知问题",text:"常见问题与已知问题",depth:2}],title:"Hass.io Ingress 功能介绍",headingTitle:"Hass.io Ingress 功能介绍",frontmatter:{title:"Hass.io Ingress 功能介绍",description:"Ingress 让 Hass.io 加载项能够将其用户界面与 Home Assistant 无缝集成。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"Ingress 让 Hass.io 加载项能够将其用户界面与 Home Assistant 无缝集成。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},r.d(e,{},{default:d})}}]);