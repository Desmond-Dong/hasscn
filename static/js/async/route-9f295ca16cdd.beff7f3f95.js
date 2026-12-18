"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["mtn"],{Nu(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l");function a(e){let s={a:"a",code:"code",em:"em",h1:"h1",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"piwheel-在旧版本-raspbianhassbian-上的问题",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#piwheel-在旧版本-raspbianhassbian-上的问题",children:"#"}),"Piwheel 在旧版本 Raspbian/Hassbian 上的问题"]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsxs)(s.em,{children:["如果您正在使用 ",(0,r.jsx)(s.a,{href:"https://www.home-assistant.io/hassio/installation/",rel:"noopener noreferrer",target:"_blank",children:"Hass.io"}),"、",(0,r.jsx)(s.a,{href:"https://www.home-assistant.io/docs/installation/docker/",rel:"noopener noreferrer",target:"_blank",children:"Docker"})," 或基于 Debian Buster 的发行版，则此内容不适用于您。"]})}),`
`,(0,r.jsx)(s.p,{children:"升级到 Home Assistant 0.96.0 版本后，一些用户开始看到如下错误："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsx)(s.code,{children:(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"ImportError: /usr/lib/arm-linux-gnueabihf/libssl.so.1.1: version `OPENSSL_1_1_1' not found (required by /srv/homeassistant/lib/python3.7/site-packages/cryptography/hazmat/bindings/_openssl.abi3.so"})})})})}),`
`,(0,r.jsx)(s.p,{children:"并且所有通过 SSL（https）进行通信的集成都停止了工作。"}),`
`,(0,r.jsx)(s.p,{children:"如果您通过手动安装或 Hassbian 安装了以下系统之一，则此内容适用于您："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Raspbian Jessie"}),`
`,(0,r.jsx)(s.li,{children:"Raspbian Stretch"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"造成这种情况的原因在于，piwheels 会通过查看正在使用的 Python 版本来确定您所使用的操作系统版本。"}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," 在",(0,r.jsx)(s.a,{href:"https://github.com/home-assistant/hassbian-scripts/issues/307#issuecomment-512963048",rel:"noopener noreferrer",target:"_blank",children:"此 issue"})," 中添加了有关该问题及潜在解决方案的说明。"]}),`
`,(0,r.jsx)(s.p,{children:"针对此问题有两种潜在的解决方案，其中方案 1 被认为是最佳选择。"}),`
`,(0,r.jsxs)(s.h2,{id:"方案-1",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#方案-1",children:"#"}),"方案 1"]}),`
`,(0,r.jsx)(s.p,{children:"将您的发行版升级到 Debian Buster。"}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"注意！此选项将升级您的整个系统，_可能_会对您正在运行的其他内容产生负面影响。"})}),`
`,(0,r.jsx)(s.p,{children:"在继续执行此操作之前，请确保您拥有系统的最新备份。"}),`
`,(0,r.jsxs)(s.h3,{id:"步骤",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#步骤",children:"#"}),"步骤"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["在以下文件中，将 ",(0,r.jsx)(s.code,{children:"stretch"})," 或 ",(0,r.jsx)(s.code,{children:"jessie"})," 更改为 ",(0,r.jsx)(s.code,{children:"buster"}),`：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"/etc/apt/sources.list"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"/etc/apt/sources.list.d/raspi.list"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"/etc/apt/sources.list.d/hassbian.list"})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["运行 ",(0,r.jsx)(s.code,{children:"sudo apt-get update"})]}),`
`,(0,r.jsxs)(s.li,{children:["运行 ",(0,r.jsx)(s.code,{children:"sudo apt-get -y dist-upgrade"})]}),`
`,(0,r.jsxs)(s.li,{children:["运行 ",(0,r.jsx)(s.code,{children:"sudo reboot"})]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"方案-2",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#方案-2",children:"#"}),"方案 2"]}),`
`,(0,r.jsx)(s.p,{children:"禁用 piwheels 预构建软件包。"}),`
`,(0,r.jsx)(s.p,{children:`此选项在初始阶段是一种更快的方法，但其巨大的缺点是必须在本地编译软件包。
只有当您的系统上运行着使用第一种方案将无法正常工作的其他内容时，才应使用此选项。`}),`
`,(0,r.jsxs)(s.h3,{id:"步骤-1",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#步骤-1",children:"#"}),"步骤"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["编辑 ",(0,r.jsx)(s.code,{children:"/etc/pip.conf"})," 并注释掉包含 piwheels 的那一行，如下所示："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"[global]"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"# extra-index-url=https://www.piwheels.org/simple"})})]})})}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["运行 ",(0,r.jsx)(s.code,{children:"source /srv/homeassistant/bin/activate"})]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["运行 ",(0,r.jsx)(s.code,{children:"pip uninstall cryptography"})]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["运行 ",(0,r.jsx)(s.code,{children:"pip install --no-cache cryptography==2.7"})]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["运行 ",(0,r.jsx)(s.code,{children:"deactivate"})]}),`
`]}),`
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(a,{...e})}):a(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2019-07-19-piwheels.md"]={toc:[{id:"方案-1",text:"方案 1",depth:2},{id:"步骤",text:"步骤",depth:3},{id:"方案-2",text:"方案 2",depth:2},{id:"步骤-1",text:"步骤",depth:3}],title:"Piwheel 在旧版本 Raspbian/Hassbian 上的问题",headingTitle:"Piwheel 在旧版本 Raspbian/Hassbian 上的问题",frontmatter:{title:"Piwheel 在旧版本 Raspbian/Hassbian 上的问题",description:"如何修复旧版本 Hassbian/Raspbian 上 piwheels 的问题 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"如何修复旧版本 Hassbian/Raspbian 上 piwheels 的问题 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},i.d(s,{},{default:l})}}]);