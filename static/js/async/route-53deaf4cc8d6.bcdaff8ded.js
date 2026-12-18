"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ndk"],{Ad(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l");function a(s){let e={a:"a",code:"code",h1:"h1",h3:"h3",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"hassbian-11---玩具箱",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#hassbian-11---玩具箱",children:"#"}),"HASSbian 1.1 - 玩具箱"]}),`
`,(0,r.jsxs)(e.p,{children:["今晚我很高兴地宣布我们的 Raspberry Pi 镜像 ",(0,r.jsx)(e.strong,{children:"HASSbian 1.1 - The Toy-box"}),` 发布新版本。
你可能会问为什么叫 Toy-box（玩具箱）？因为它很好地概括了这些变化。`]}),`
`,(0,r.jsx)(e.p,{children:"相比之前的镜像，变化有大有小，让我们先从有趣的部分开始。"}),`
`,(0,r.jsxs)(e.h3,{id:"hassbian-scripts",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#hassbian-scripts",children:"#"}),"Hassbian-scripts"]}),`
`,(0,r.jsxs)(e.p,{children:[`这是一组为你的 Raspberry Pi 安装添加额外功能的脚本。
这些脚本以 `,(0,r.jsx)(e.code,{children:"pi"}),` 用户身份运行，并安装一组工具或软件包。
目前包括：`]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["安装 Libcec。添加本地 ",(0,r.jsx)(e.a,{href:"/integrations/hdmi_cec/",children:"HDMI-CEC 支持"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"安装 Mosquitto。从 Mosquitto 项目的官方仓库安装最新的 Mosquitto 软件包和客户端工具。现在包含 websocket 支持。"}),`
`,(0,r.jsx)(e.li,{children:"安装 OpenZWave。安装 OpenZWave 并为使用 USB 或 GPIO ZWave 控制器做好准备。"}),`
`,(0,r.jsx)(e.li,{children:"安装 Samba。安装 Samba 软件包并通过 smb 共享你的配置，使其可以在任何计算机上编辑，无需单独的文件传输软件。此共享未加密，如果你的安装可公开访问，则不建议使用。"}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["所有这些脚本都位于 ",(0,r.jsx)(e.code,{children:"/home/pi/hassbian-scripts/"}),` 目录中。该目录实际上是一个在首次启动时克隆的 git 仓库，之后可以轻松更新到最新版本。
要以 `,(0,r.jsx)(e.code,{children:"pi"})," 用户身份更新 hassbian-scripts 目录，请执行以下命令。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"cd"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" hassbian-scripts"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"git"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" pull"})]})]})})}),`
`,(0,r.jsxs)(e.p,{children:["要使用任何 hassbian-scripts，请以 ",(0,r.jsx)(e.code,{children:"pi"})," 用户身份执行以下命令。这里以 libcec 脚本为例。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(e.code,{children:(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"sudo"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ./hassbian-scripts/install_libcec.sh"})]})})})}),`
`,(0,r.jsxs)(e.p,{children:["有关这些脚本的更多信息，请查看 ",(0,r.jsx)(e.a,{href:"https://github.com/home-assistant/hassbian-scripts",rel:"noopener noreferrer",target:"_blank",children:"hassbian-scripts 仓库"}),"。"]}),`
`,(0,r.jsxs)(e.h3,{id:"春季大扫除",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#春季大扫除",children:"#"}),"春季大扫除"]}),`
`,(0,r.jsx)(e.p,{children:"在这个镜像中，还对基础系统以及生成我们 Raspberry Pi 镜像的脚本进行了不少清理。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"更新 pi-gen。我们的构建脚本已升级，以更贴近 Raspbian 镜像。这个镜像基本上是一个 Raspbian lite 镜像，加上 Home Assistant、依赖项以及对基础系统的一小部分更改。"}),`
`,(0,r.jsx)(e.li,{children:"移除了 Mosquitto。没有听起来那么糟糕，因为它的安装已被移至我们新的 hassbian-scripts 之一。"}),`
`,(0,r.jsx)(e.li,{children:"添加了 rng-tools。让你的 HASSbian 安装使用 Raspberry Pi 的硬件熵生成支持。"}),`
`,(0,r.jsxs)(e.li,{children:["添加了 avahi-daemon 软件包。你的 Raspberry Pi 现在应该可以通过 ",(0,r.jsx)(e.a,{href:"https://hassbian.local",rel:"noopener noreferrer",target:"_blank",children:"hassbian.local"})," 访问。"]}),`
`,(0,r.jsx)(e.li,{children:"添加了 htop。用户友好的交互式进程监视器。"}),`
`,(0,r.jsx)(e.li,{children:"添加了 tmux。一个出色的终端复用器，让通过 ssh 使用命令行更加轻松。"}),`
`,(0,r.jsxs)(e.li,{children:["将 ",(0,r.jsx)(e.code,{children:"homeassistant"})," 用户添加到 ",(0,r.jsx)(e.code,{children:"dialout"})," 组。简化了对需要此权限的硬件（如 ZWave USB 控制器）的使用。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"未来展望",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#未来展望",children:"#"}),"未来展望"]}),`
`,(0,r.jsxs)(e.p,{children:[`当然，未来还有更多计划，对于这个镜像将来如何运作，还有更多的计划和期望。
在不久的将来，`,(0,r.jsx)(e.a,{href:"https://github.com/Landrash",rel:"noopener noreferrer",target:"_blank",children:"@Landrash"})," 还在开发更多脚本，包括 tellstick、emulated_hue 以及控制 Home Assistant 的脚本。"]}),`
`,(0,r.jsxs)(e.p,{children:["要参与有关 HASSbian 镜像开发的讨论或做出贡献，请加入我们的 ",(0,r.jsx)(e.a,{href:"https://discord.gg/8X8DTH4",rel:"noopener noreferrer",target:"_blank",children:"Discord 聊天服务器"}),"。"]}),`
`,(0,r.jsx)(e.p,{children:"要开始使用新镜像，请查看入门部分中的安装说明。"})]})}function h(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(a,{...s})}):a(s)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2017-02-03-hassbian-toybox.md"]={toc:[{id:"hassbian-scripts",text:"Hassbian-scripts",depth:3},{id:"春季大扫除",text:"春季大扫除",depth:3},{id:"未来展望",text:"未来展望",depth:3}],title:"HASSbian 1.1 - 玩具箱",headingTitle:"HASSbian 1.1 - 玩具箱",frontmatter:{title:"HASSbian 1.1 - 玩具箱",description:"面向 Home Assistant 的 HASSbian Raspberry Pi 镜像新版本发布 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"面向 Home Assistant 的 HASSbian Raspberry Pi 镜像新版本发布 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},i.d(e,{},{default:h})}}]);