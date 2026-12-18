"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["hw"],{d3R(e,s,n){n.N(s);var t=n.r("X1"),i=n.r("l");function r(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",strong:"strong",ul:"ul",...i.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(s.h1,{id:"保护您的-home-assistant-安全",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#保护您的-home-assistant-安全",children:"#"}),"保护您的 Home Assistant 安全"]}),`
`,(0,t.jsx)(s.p,{children:"Home Assistant 运行在您自己的硬件上，不依赖任何云服务即可工作，这已经消除了联网智能家居平台所带来的一大类风险。即便如此，您仍应采取一些简单的步骤来保障 Home Assistant 的安全，尤其是当您计划从家庭网络之外访问它时。"}),`
`,(0,t.jsxs)(s.h2,{id:"检查清单",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#检查清单",children:"#"}),"检查清单"]}),`
`,(0,t.jsx)(s.p,{children:"保障 Home Assistant 安全最重要的事项："}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["为每个账户使用强而唯一的密码，并启用",(0,t.jsx)(s.a,{href:"/home-assistant/docs/authentication/multi-factor-auth/index.html",children:"多重身份验证"}),"。"]}),`
`,(0,t.jsxs)(s.li,{children:["将敏感数据集中存放在",(0,t.jsx)(s.a,{href:"/home-assistant/docs/configuration/secrets/index.html",children:"密钥（secrets）"}),`中（并记得备份）。
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"注意"}),"：将密钥存储在 ",(0,t.jsx)(s.code,{children:"secrets.yaml"})," 中并不会对其进行加密。"]}),`
`]}),`
`]}),`
`,(0,t.jsx)(s.li,{children:"随每次月度发布保持系统更新。"}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"关于账户安全基础",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于账户安全基础",children:"#"}),"关于账户安全基础"]}),`
`,(0,t.jsx)(s.p,{children:"您的账户是第一道防线，尤其是当您从家庭网络之外访问 Home Assistant 时。"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:"为每个账户选择强而唯一的密码。密码管理器可以让这变得更容易。"}),`
`,(0,t.jsxs)(s.li,{children:["启用",(0,t.jsx)(s.a,{href:"/home-assistant/docs/authentication/multi-factor-auth/index.html",children:"多重身份验证"}),"以获得额外的保护层。"]}),`
`,(0,t.jsx)(s.li,{children:"仅向需要管理员权限的账户授予管理员访问权限。"}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:["更多信息，请参阅",(0,t.jsx)(s.a,{href:"/home-assistant/docs/authentication/index.html",children:"身份验证"}),"。"]}),`
`,(0,t.jsxs)(s.h2,{id:"启用-home-assistant-远程访问的方法",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#启用-home-assistant-远程访问的方法",children:"#"}),"启用 Home Assistant 远程访问的方法"]}),`
`,(0,t.jsxs)(s.p,{children:["如果您想从家庭网络之外访问 Home Assistant，请设置一种安全的",(0,t.jsx)(s.a,{href:"/home-assistant/docs/configuration/remote/index.html",children:"远程访问"}),"方式，而不是将其直接暴露在互联网上。"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:["最简单、最安全的选择是 ",(0,t.jsx)(s.a,{href:"https://www.home-assistant.io/link/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Link"}),"。它无需端口转发或证书设置，而且您的订阅将支持 ",(0,t.jsx)(s.a,{href:"https://www.openhomefoundation.org",rel:"noopener noreferrer",target:"_blank",children:"Open Home Foundation"}),"——Home Assistant、ESPHome 以及更多开源项目背后的非营利组织。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:["另一种选择是通过 ",(0,t.jsx)(s.a,{href:"/home-assistant/integrations/duckdns/index.html",children:"Duck DNS"})," 应用集成 Let's Encrypt 来使用 TLS/SSL。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:["要远程访问您的实例，请使用 ",(0,t.jsx)(s.a,{href:"https://pivpn.io",rel:"noopener noreferrer",target:"_blank",children:"VPN"})," 或 ",(0,t.jsx)(s.a,{href:"/home-assistant/blog/2017-11-02-secure-shell-tunnel/index.html",children:"SSH 隧道"}),"。请确保在路由器上转发所需的端口。"]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:["有关每种选项的更多说明，请参阅",(0,t.jsx)(s.a,{href:"/home-assistant/docs/configuration/remote/index.html",children:"远程访问"}),"。"]}),`
`,(0,t.jsxs)(s.h3,{id:"手动安装的额外建议",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#手动安装的额外建议",children:"#"}),"手动安装的额外建议"]}),`
`,(0,t.jsx)(s.p,{children:"除上述内容外，我们建议您考虑以下几点以提高安全性："}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["对于使用 SSH 的系统，在 sshd 配置（通常为 ",(0,t.jsx)(s.code,{children:"/etc/ssh/sshd_config"}),"）中设置 ",(0,t.jsx)(s.code,{children:"PermitRootLogin no"}),"，并使用 SSH 密钥而非密码进行身份验证。如果您启用了对 SSH 服务的远程访问，这一点尤为重要。"]}),`
`,(0,t.jsxs)(s.li,{children:[`遵循最佳实践指南锁定主机，例如：
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.a,{href:"https://www.debian.org/doc/manuals/securing-debian-manual/index.en.html",rel:"noopener noreferrer",target:"_blank",children:"Securing Debian Manual"}),"（这也适用于 Raspberry Pi OS）"]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.a,{href:"https://access.redhat.com/documentation/en-us/red_hat_enterprise_linux/7/html/security_guide/index",rel:"noopener noreferrer",target:"_blank",children:"Red Hat Enterprise Linux 7 Security Guide"}),"、",(0,t.jsx)(s.a,{href:"https://www.cisecurity.org/cis-benchmarks/",rel:"noopener noreferrer",target:"_blank",children:"CIS Red Hat Enterprise Linux 7 Benchmark"})]}),`
`]}),`
`]}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,t.jsx)(s,{...e,children:(0,t.jsx)(r,{...e})}):r(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Fconfiguration%2Fsecuring.md"]={toc:[{id:"检查清单",text:"检查清单",depth:2},{id:"关于账户安全基础",text:"关于账户安全基础",depth:2},{id:"启用-home-assistant-远程访问的方法",text:"启用 Home Assistant 远程访问的方法",depth:2},{id:"手动安装的额外建议",text:"手动安装的额外建议",depth:3}],title:"保护您的 Home Assistant 安全",headingTitle:"保护您的 Home Assistant 安全",frontmatter:{title:"保护您的 Home Assistant 安全",description:"推荐的设置和最佳实践，帮助您保障 Home Assistant 的安全，从强密码到安全的远程访问。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/docs/configuration/"},{docs:"/docs/configuration/remote/"},{title:"远程访问"},{docs:"/docs/authentication/"},{title:"身份验证"},{docs:"/docs/authentication/multi-factor-auth/"},{title:"多重身份验证"},{docs:"/docs/configuration/secrets/"},{title:"Secrets.yaml 文件"},{docs:"/link/"},{title:"Home Assistant Link"},{url:"https://nabucasa.com/config/"},{title:"Nabu Casa"}],search:!1},description:"推荐的设置和最佳实践，帮助您保障 Home Assistant 的安全，从强密码到安全的远程访问。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:a})}}]);