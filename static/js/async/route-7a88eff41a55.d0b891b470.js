"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["h6j"],{USj(e,r,s){s.N(r);var i=s.r("X1"),n=s.r("l"),t=s.r("A");function a(e){let r={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(r.h1,{id:"supervisor-更新",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#supervisor-更新",children:"#"}),"Supervisor 更新"]}),`
`,(0,i.jsxs)(r.h2,{id:"将快照重命名为备份",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将快照重命名为备份",children:"#"}),"将快照重命名为备份"]}),`
`,(0,i.jsx)(r.p,{children:`"快照"是我们从 Supervisor 诞生之初就一直在使用的术语，
但对于不了解它的人来说，这个名称并不直观。
在接下来的几周内，我们将在所有软件和文档中开始使用"备份"。`}),`
`,(0,i.jsx)(r.p,{children:"其功能没有任何变化，这仅仅是一次重命名，以便更容易理解。"}),`
`,(0,i.jsxs)(r.h2,{id:"supervised-安装",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#supervised-安装",children:"#"}),"Supervised 安装"]}),`
`,(0,i.jsx)(t.P,{type:"note",title:"Note",children:(0,i.jsx)(r.p,{children:`
拥有 Supervisor 并不意味着它就是 supervised 安装，Home Assistant Operating System 也拥有 Supervisor，以下信息不适用于 Home Assistant Operating System。`})}),`
`,(0,i.jsx)(r.p,{children:`虽然我们尽量不破坏 supervised 安装，但确实有一些需要更改的地方。
这些调整需要您手动应用到您的安装中。如果不进行这些调整，您的日志中将开始出现警告，并且您的安装最终将被标记为不受支持。`}),`
`,(0,i.jsxs)(r.p,{children:["如果您有兴趣让 supervised 安装所需的更改更易于维护，请查看",(0,i.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2021/08/24/supervisor_update/",rel:"noopener noreferrer",target:"_blank",children:"开发者网站上的博客"}),"。"]}),`
`,(0,i.jsxs)(r.p,{children:["作为进行这些调整的替代方案，您可以将您的安装迁移到 ",(0,i.jsx)(r.a,{href:"/installation/",children:"Home Assistant Operating System"}),"。"]}),`
`,(0,i.jsxs)(r.h2,{id:"bullseye",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#bullseye",children:"#"}),"Bullseye"]}),`
`,(0,i.jsx)(r.p,{children:"两周前，Debian 11（Bullseye）发布了。即将发布的 Supervisor 版本将把该版本识别为受支持的操作系统。这意味着如果您正在运行 Home Assistant Supervised，就可以开始升级了。"}),`
`,(0,i.jsx)(r.p,{children:`对上一个版本（Debian 10（Buster））的支持现已被弃用，并将在 4 个月宽限期后的第一个 Supervisor 版本中被移除。
这意味着您需要在接下来的 4 个月内更新到 Debian 11。`}),`
`,(0,i.jsxs)(r.h3,{id:"环境变量",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#环境变量",children:"#"}),"环境变量"]}),`
`,(0,i.jsx)(r.p,{children:`您需要添加几个环境变量，才能让 Supervisor 与更新版本的 Supervisor 正常配合工作。
这些变量必须添加到 Supervisor 容器的运行命令中，在大多数安装中，这是由服务文件调用的一个脚本。`}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.code,{children:"SUPERVISOR_SHARE"})," - Supervisor 数据文件所在目录的路径，通常为 ",(0,i.jsx)(r.code,{children:"/usr/share/hassio"}),"。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.code,{children:"SUPERVISOR_NAME"})," - Supervisor 容器的名称，通常为 ",(0,i.jsx)(r.code,{children:"hassio_supervisor"})]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.code,{children:"SUPERVISOR_MACHINE"})," - 您使用的机器。有关机器类型的列表，请",(0,i.jsx)(r.a,{href:"https://github.com/home-assistant/supervised-installer#supported-machine-types",rel:"noopener noreferrer",target:"_blank",children:"查看这里"})]}),`
`]}),`
`,(0,i.jsxs)(r.h3,{id:"os-agent",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#os-agent",children:"#"}),"OS Agent"]}),`
`,(0,i.jsxs)(r.p,{children:["最近，我们创建了一个 ",(0,i.jsx)(r.a,{href:"https://github.com/home-assistant/os-agent",rel:"noopener noreferrer",target:"_blank",children:"OS Agent"}),`。OS Agent 可以实现主机操作系统与 Supervisor 之间更好的通信，从而启用新功能。
您可以在其 `,(0,i.jsx)(r.a,{href:"https://github.com/home-assistant/os-agent",rel:"noopener noreferrer",target:"_blank",children:"GitHub 仓库"}),"中找到 OS Agent 的安装说明。"]}),`
`,(0,i.jsxs)(r.p,{children:["如果您有兴趣，我们还刚刚发布了一篇",(0,i.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2021/08/24/supervisor_update/",rel:"noopener noreferrer",target:"_blank",children:"开发者网站上的博客"}),"。"]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...n.R(),...e.components};return r?(0,i.jsx)(r,{...e,children:(0,i.jsx)(a,{...e})}):a(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2021-08-24-supervisor-update.md"]={toc:[{id:"将快照重命名为备份",text:"将快照重命名为备份",depth:2},{id:"supervised-安装",text:"Supervised 安装",depth:2},{id:"bullseye",text:"Bullseye",depth:2},{id:"环境变量",text:"环境变量",depth:3},{id:"os-agent",text:"OS Agent",depth:3}],title:"Supervisor 更新",headingTitle:"Supervisor 更新",frontmatter:{title:"Supervisor 更新",description:"Supervisor 即将进行的更改 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"Supervisor 即将进行的更改 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},s.d(r,{},{default:h})}}]);