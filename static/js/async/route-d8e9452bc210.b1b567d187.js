"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["mh"],{f4I(s,e,i){i.N(e);var a=i.r("X1"),n=i.r("l");function r(s){let e={a:"a",code:"code",h1:"h1",h3:"h3",li:"li",p:"p",ul:"ul",...n.R(),...s.components};return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)(e.h1,{id:"hassbian-121---是时候了不是吗",children:[(0,a.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#hassbian-121---是时候了不是吗",children:"#"}),"HASSbian 1.21 - 是时候了，不是吗"]}),`
`,(0,a.jsxs)(e.h3,{id:"hassbian-121---是时候了不是吗-1",children:[(0,a.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#hassbian-121---是时候了不是吗-1",children:"#"}),"Hassbian 1.21 - 是时候了，不是吗"]}),`
`,(0,a.jsxs)(e.p,{children:["由于我，HASSbian 的开发者，一直在搬家、换了新工作等等，我几乎没有时间用于 HASSbian 的开发。1.2 版本已经处于预发布状态好几个月了，只是没有很好地对外宣传。希望这次发布能改变这一点，我会尽力更频繁地发布。没有从 1.1 升级到 1.21 的简单方法，但 95% 的变更可以通过安装 ",(0,a.jsx)(e.a,{href:"https://github.com/home-assistant/hassbian-scripts/releases/latest",rel:"noopener noreferrer",target:"_blank",children:"hassbian-config"})," 软件包来完成。更多信息请查看 ",(0,a.jsx)(e.a,{href:"https://github.com/home-assistant/hassbian-scripts/",rel:"noopener noreferrer",target:"_blank",children:"hassbian-config"})," 页面。"]}),`
`,(0,a.jsxs)(e.h3,{id:"hassbian-122---昨晚的罪过",children:[(0,a.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#hassbian-122---昨晚的罪过",children:"#"}),"Hassbian 1.22 - 昨晚的罪过"]}),`
`,(0,a.jsx)(e.p,{children:"开发有时快速而愉快，但有时也会犯错。"}),`
`,(0,a.jsx)(e.p,{children:"在 1.21 发布时，OpenZWave 构建脚本中的一个小问题尽管是已知 bug，却没有被修正。问题很简单，只是为 OpenZWave 配置文件夹创建的符号链接有问题。这个问题已经修复，并且由于一些新内容本来就已就绪，我们也一并带来了。下面的列表已根据更新后的信息进行了补充。"}),`
`,(0,a.jsxs)(e.h3,{id:"hassbian-config",children:[(0,a.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#hassbian-config",children:"#"}),"Hassbian-config"]}),`
`,(0,a.jsxs)(e.p,{children:["为了让您能够进一步自定义安装，我们包含了一个名为 ",(0,a.jsx)(e.code,{children:"hassbian-config"})," 的工具。该工具附带一组软件包，可以轻松安装，以便更方便地自定义您的 Home Assistant 安装。它取代了 1.1 中 ",(0,a.jsx)(e.code,{children:"hassbian-scripts"})," 的功能。"]}),`
`,(0,a.jsxs)(e.ul,{children:[`
`,(0,a.jsx)(e.li,{children:"安装 Hue。配置 Python 可执行文件以允许使用低位端口号，供与 Amazon Echo、Google Home 和 Mycroft.ai 配合使用的 Emulated Hue 组件使用。"}),`
`,(0,a.jsx)(e.li,{children:"安装 Mosquitto MQTT 服务器。从 Mosquitto 项目的官方仓库安装最新的 Mosquitto 软件包和客户端工具。现在包含 websocket 支持。"}),`
`,(0,a.jsxs)(e.li,{children:["安装 Libcec。添加本地 ",(0,a.jsx)(e.a,{href:"/integrations/hdmi_cec/",children:"HDMI-CEC 支持"}),"。"]}),`
`,(0,a.jsx)(e.li,{children:"安装 Open Z-Wave-pip。从 pip 软件包安装 Python Open Z-Wave。这是安装 Z-Wave 支持最快且推荐的方式，但不预装 OZWCP。"}),`
`,(0,a.jsx)(e.li,{children:"安装 Open Z-Wave。从 git 安装 Python Open Z-Wave 和 OZWCP。"}),`
`,(0,a.jsx)(e.li,{children:"安装 Samba。允许网络上的任何人从任何计算机编辑您的配置。此共享是不安全的，如果您与他人共享网络，不建议使用。"}),`
`,(0,a.jsx)(e.li,{children:"安装 Tellstick。安装 Tellstick 软件包，用于控制和使用已连接的 Tellstick。"}),`
`,(0,a.jsx)(e.li,{children:"安装 Tradfri。安装使用 IKEA Trådfri 所需的依赖。"}),`
`]}),`
`,(0,a.jsxs)(e.h3,{id:"春季大扫除",children:[(0,a.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#春季大扫除",children:"#"}),"春季大扫除"]}),`
`,(0,a.jsx)(e.p,{children:"在这个镜像中，还对基础系统以及生成我们 Raspberry Pi 镜像的脚本进行了相当多的清理。"}),`
`,(0,a.jsxs)(e.ul,{children:[`
`,(0,a.jsxs)(e.li,{children:["将 ",(0,a.jsx)(e.code,{children:"hassbian-scripts"})," 文件夹替换为 ",(0,a.jsx)(e.code,{children:"hassbian-config"}),"。"]}),`
`,(0,a.jsxs)(e.li,{children:["更新 ",(0,a.jsx)(e.code,{children:"pi-gen"}),"。我们的构建脚本已升级，再次更贴近 Raspbian 镜像。现在，如果您愿意，可以使用 Docker 构建此镜像。"]}),`
`,(0,a.jsx)(e.li,{children:"添加了 libtool 和 autoconf 软件包。某些 pip 软件包的依赖项。"}),`
`,(0,a.jsx)(e.li,{children:"Pi ZeroW 现在应该可以在此镜像上正常工作。"}),`
`]}),`
`,(0,a.jsxs)(e.p,{children:["要关注有关 HASSbian 镜像开发的讨论或做出贡献，请加入我们的 ",(0,a.jsx)(e.a,{href:"https://discord.gg/8X8DTH4",rel:"noopener noreferrer",target:"_blank",children:"Discord 聊天服务器"}),"。"]}),`
`,(0,a.jsx)(e.p,{children:"要开始使用新镜像，请查看入门部分中的安装说明。"})]})}function h(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,a.jsx)(e,{...s,children:(0,a.jsx)(r,{...s})}):r(s)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2017-04-30-hassbian-1.21-its-about-time.md"]={toc:[{id:"hassbian-121---是时候了不是吗-1",text:"Hassbian 1.21 - 是时候了，不是吗",depth:3},{id:"hassbian-122---昨晚的罪过",text:"Hassbian 1.22 - 昨晚的罪过",depth:3},{id:"hassbian-config",text:"Hassbian-config",depth:3},{id:"春季大扫除",text:"春季大扫除",depth:3}],title:"HASSbian 1.21 - 是时候了，不是吗",headingTitle:"HASSbian 1.21 - 是时候了，不是吗",frontmatter:{title:"HASSbian 1.21 - 是时候了，不是吗",description:"适用于 Home Assistant 的 HASSbian Raspberry Pi 镜像新版本发布 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"适用于 Home Assistant 的 HASSbian Raspberry Pi 镜像新版本发布 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},i.d(e,{},{default:h})}}]);