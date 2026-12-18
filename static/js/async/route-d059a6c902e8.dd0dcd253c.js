"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["abo"],{R3(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l"),a=r.r("A");function l(s){let e={a:"a",code:"code",em:"em",h1:"h1",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"30-分钟在-pi-zero-w-上运行-home-assistant",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#30-分钟在-pi-zero-w-上运行-home-assistant",children:"#"}),"30 分钟在 Pi Zero W 上运行 Home Assistant"]}),`
`,(0,n.jsxs)(e.p,{className:"img",children:[`
  `,(0,n.jsx)(e.img,{src:"/home-assistant/images/blog/2017-05-hassbian-pi-zero/home_assistant_plus_rpi_600x315.png"}),`
`]}),`
`,(0,n.jsx)(a.P,{type:"warning",title:"Warning",children:(0,n.jsxs)(e.p,{children:[`
`,(0,n.jsx)(e.em,{children:(0,n.jsx)(e.strong,{children:"本文是一篇非常过时的"})}),"指南。如果你按照本文操作，你将安装一个非常过时的 Hassbian 版本，而且所用的硬件平台也只适合测试。",(0,n.jsx)(e.em,{children:(0,n.jsx)(e.strong,{children:"我们强烈建议你不要按照本文操作"})}),"。"]})}),`
`,(0,n.jsxs)(e.p,{children:["昨天看到 ",(0,n.jsx)(e.a,{href:"/home-assistant/blog/2017-04-30-hassbian-1.21-its-about-time/index.html",children:"HASSbian 1.21 的发布公告"}),"，是不是超级兴奋？"]}),`
`,(0,n.jsxs)(e.p,{children:["今天我们将把最新的 HASSbian 刷写到 ",(0,n.jsx)(e.a,{href:"https://www.raspberrypi.org/products/raspberry-pi-zero/",rel:"noopener noreferrer",target:"_blank",children:"Raspberry Pi Zero W"}),` 上。
`,(0,n.jsx)(e.strong,{children:"还有一个额外的好处"}),"：除了一根用于供电的 USB 线之外，不需要任何其他线缆！"]}),`
`,(0,n.jsx)(e.p,{children:"你需要准备："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"一块 Raspberry Pi Zero W（一台内置 WiFi 的超棒微型电脑）"}),`
`,(0,n.jsx)(e.li,{children:"一张 microSD 卡"}),`
`,(0,n.jsx)(e.li,{children:"一个 USB 电源"}),`
`,(0,n.jsx)(e.li,{children:"WiFi"}),`
`,(0,n.jsx)(e.li,{children:"一台台式机或笔记本电脑"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"让我们开始吧！"}),`
`,(0,n.jsxs)(e.p,{children:["首先，从",(0,n.jsx)(e.a,{href:"https://github.com/home-assistant/pi-gen/releases/tag/v1.21",rel:"noopener noreferrer",target:"_blank",children:"这里"}),"下载 HASSbian 1.21 镜像。"]}),`
`,(0,n.jsx)(e.p,{children:"解压它。"}),`
`,(0,n.jsxs)(e.p,{children:["将其刷写到 microSD 卡上。如果你需要刷写工具，可以试试 ",(0,n.jsx)(e.a,{href:"https://www.balena.io/etcher",rel:"noopener noreferrer",target:"_blank",children:"balenaEtcher"}),"。"]}),`
`,(0,n.jsx)(e.p,{children:'刷写完成后，拔出再重新插入。你应该会看到一个名为 "boot" 的驱动器。'}),`
`,(0,n.jsxs)(e.p,{children:["就在这个驱动器的根目录下（不要放进任何文件夹），创建一个名为 ",(0,n.jsx)(e.code,{children:"wpa_supplicant.conf"})," 的文件。"]}),`
`,(0,n.jsxs)(e.p,{children:[`配置文件的内容应该类似于这样：
（你可能需要根据自己的配置进行调整，提示请见`,(0,n.jsx)(e.a,{href:"https://www.raspberrypi.org/documentation/configuration/wireless/wireless-cli.md",rel:"noopener noreferrer",target:"_blank",children:"这里"}),"）"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"network={"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:'    ssid="YOUR_WIFI_NETWORK_NAME_HERE"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:'    psk="YOUR_WIFI_PASSWORD_HERE"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"    key_mgmt=WPA-PSK"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"}"})})]})})}),`
`,(0,n.jsx)(e.p,{children:"接下来，把 SD 卡插入 Raspberry Pi Zero W，然后接通电源。"}),`
`,(0,n.jsxs)(e.p,{children:["大约一分钟后，使用你的 SSH 客户端连接到 HASSbian（在 Mac 上是 ",(0,n.jsx)(e.code,{children:"hassbian.local"}),"），用户名为 ",(0,n.jsx)(e.code,{children:"pi"}),"。默认密码是 ",(0,n.jsx)(e.code,{children:"raspberry"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["建议修改密码。为此，请使用 ",(0,n.jsx)(e.code,{children:"passwd"})," 命令。"]}),`
`,(0,n.jsx)(e.p,{children:"接下来，在 SSH 控制台中输入以下两条命令："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"sudo"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" systemctl"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" enable"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" install_homeassistant.service"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"sudo"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" systemctl"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" start"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" install_homeassistant.service"})]})]})})}),`
`,(0,n.jsx)(e.p,{children:"等待大约 15-20 分钟，瞧！你就已经在 30 分钟内让 Home Assistant 运行在你的 Raspberry Pi Zero W 上了。"}),`
`,(0,n.jsxs)(e.p,{children:["要试用它，请访问 ",(0,n.jsx)(e.code,{children:"http://hassbian:8123"}),"，如果你使用的是 Mac，则访问 ",(0,n.jsx)(e.code,{children:"http://hassbian.local:8123"}),"。"]}),`
`,(0,n.jsx)(e.p,{children:"有关 HASSbian 的更多详细信息，请查看相关文档。"})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(l,{...s})}):l(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2017-05-01-home-assistant-on-raspberry-pi-zero-in-30-minutes.md"]={toc:[],title:"30 分钟在 Pi Zero W 上运行 Home Assistant",headingTitle:"30 分钟在 Pi Zero W 上运行 Home Assistant",frontmatter:{title:"30 分钟在 Pi Zero W 上运行 Home Assistant",description:"在 Pi Zero W 上安装 Home Assistant（Hassbian） 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"在 Pi Zero W 上安装 Home Assistant（Hassbian） 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},r.d(e,{},{default:t})}}]);