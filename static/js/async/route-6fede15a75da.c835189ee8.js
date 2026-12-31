"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["tzq"],{CGa(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l"),l=i.r("A");function d(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"webmin",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#webmin",children:"#"}),"Webmin"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"https://webmin.com",rel:"noopener noreferrer",target:"_blank",children:"Webmin"})," 是一个基于网页的界面，用于类 Unix 服务器的系统管理。"]}),`
`,(0,r.jsx)(s.p,{children:"此集成提供用于监控服务器 CPU 和内存使用情况的传感器。"}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(s.h3,{id:"身份验证设置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#身份验证设置",children:"#"}),"身份验证设置"]}),`
`,(0,r.jsx)(l.P,{type:"warning",title:"Warning",children:(0,r.jsx)(s.p,{children:`
在公开具有系统级访问权限的服务之前，请务必考虑您自己的设置和安全需求。`})}),`
`,(0,r.jsx)(s.p,{children:"作为一种良好的安全实践，请为 Home Assistant 创建一个专用的 Webmin 用户。使用专用账户可以确保在您更改 Webmin 的主登录方式时，此集成仍能不间断地运行，并且可以实现更细粒度的访问控制，从而只向 Home Assistant 提供必要的数据和访问权限。"}),`
`,(0,r.jsxs)(s.h4,{id:"建议的用户设置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#建议的用户设置",children:"#"}),"建议的用户设置"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"使用强密码创建账户，"}),`
`,(0,r.jsxs)(s.li,{children:["仅启用 ",(0,r.jsx)(s.em,{children:'"Can accept RPC calls"'}),' 权限（位于"Permissions for all modules"下），']}),`
`,(0,r.jsxs)(s.li,{children:["考虑为其他用户禁用 ",(0,r.jsx)(s.em,{children:'"Can accept RPC calls"'})," 权限（除非有特殊需要），"]}),`
`,(0,r.jsx)(s.li,{children:"考虑将此账户限制为仅允许通过您的 Home Assistant 实例的 IP 地址进行访问（如果合适的话）。"}),`
`]}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsx)(s.p,{children:`
Webmin API 会忽略通过前端设置的任何双因素认证（2FA）。即使启用了 2FA，仍然可以仅使用用户名和密码来使用 API。`})}),`
`,(0,r.jsxs)(s.h3,{id:"所需的-webmin-perl-模块",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#所需的-webmin-perl-模块",children:"#"}),"所需的 Webmin Perl 模块"]}),`
`,(0,r.jsxs)(s.p,{children:["在配置集成之前，请确保已通过 ",(0,r.jsx)(s.a,{href:"https://webmin.com/docs/modules/perl-modules/",rel:"noopener noreferrer",target:"_blank",children:"Webmin Perl Modules"})," 安装 ",(0,r.jsx)(s.code,{children:"XML::Parser"})," Perl 模块。"]}),`
`,(0,r.jsxs)(s.h4,{id:"安装-xmlparser-perl-模块",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装-xmlparser-perl-模块",children:"#"}),"安装 XML::Parser Perl 模块"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["在 Webmin 界面中，前往 ",(0,r.jsx)(s.strong,{children:"Tools"})," > ",(0,r.jsx)(s.strong,{children:"Perl Modules"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.strong,{children:"Install module"})," 选项卡下，在 ",(0,r.jsx)(s.strong,{children:"From CPAN"})," 文本框中输入 ",(0,r.jsx)(s.code,{children:"XML::Parser"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择对话框底部的 ",(0,r.jsx)(s.strong,{children:"Install"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[`确认安装成功。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`如果安装成功：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"继续 Home Assistant 的其余步骤。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`如果安装失败：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["请参阅 ",(0,r.jsx)(s.a,{href:"https://webmin.com/docs/modules/perl-modules/",rel:"noopener noreferrer",target:"_blank",children:"Webmin Perl Modules 文档"}),"以解决 Webmin 的相关问题。"]}),`
`,(0,r.jsxs)(s.li,{children:["重试模块安装，并确认 ",(0,r.jsx)(s.code,{children:"XML::Parser"})," 已列在 Perl Modules 页面的 ",(0,r.jsx)(s.strong,{children:"Existing Modules"})," 下。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Webmin device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=webmin",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["转到 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[`在右下角，选择
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=webmin",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Webmin"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsxs)(s.p,{children:[`
所有实体（entity）默认均为`,(0,r.jsx)(s.strong,{children:"禁用"}),"状态。您必须启用您想要使用的实体。"]})}),`
`,(0,r.jsx)(s.p,{children:"提供以下传感器："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"负载（1 分钟）"}),`
`,(0,r.jsx)(s.li,{children:"负载（5 分钟）"}),`
`,(0,r.jsx)(s.li,{children:"负载（15 分钟）"}),`
`,(0,r.jsx)(s.li,{children:"内存总量"}),`
`,(0,r.jsx)(s.li,{children:"可用内存"}),`
`,(0,r.jsx)(s.li,{children:"交换空间总量"}),`
`,(0,r.jsx)(s.li,{children:"可用交换空间"}),`
`,(0,r.jsx)(s.li,{children:"所有磁盘的总空间"}),`
`,(0,r.jsx)(s.li,{children:"所有磁盘的可用空间"}),`
`,(0,r.jsx)(s.li,{children:"所有磁盘的已用空间"}),`
`,(0,r.jsxs)(s.li,{children:[`对于每个文件系统挂载点：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"已用空间"}),`
`,(0,r.jsx)(s.li,{children:"可用空间"}),`
`,(0,r.jsx)(s.li,{children:"总空间"}),`
`,(0,r.jsx)(s.li,{children:"已用 inode"}),`
`,(0,r.jsx)(s.li,{children:"可用 inode"}),`
`,(0,r.jsx)(s.li,{children:"inode 总数"}),`
`,(0,r.jsx)(s.li,{children:"磁盘使用率（百分比）"}),`
`,(0,r.jsx)(s.li,{children:"inode 使用率（百分比）"}),`
`]}),`
`]}),`
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(d,{...e})}):d(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fwebmin.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"身份验证设置",text:"身份验证设置",depth:3},{id:"建议的用户设置",text:"建议的用户设置",depth:4},{id:"所需的-webmin-perl-模块",text:"所需的 Webmin Perl 模块",depth:3},{id:"安装-xmlparser-perl-模块",text:"安装 XML::Parser Perl 模块",depth:4},{id:"配置",text:"配置",depth:2},{id:"传感器",text:"传感器",depth:2}],title:"Webmin",headingTitle:"Webmin",frontmatter:{title:"Webmin",ha_release:2024.3,ha_domain:"webmin",ha_integration_type:"device",ha_category:["NAS & servers"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@autinerd"],ha_platforms:["diagnostics","sensor"],description:"如何在 Home Assistant 中设置 Webmin 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何在 Home Assistant 中设置 Webmin 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:t})}}]);