"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ay0"],{GFq(s,e,i){i.N(e);var t=i.r("X1"),n=i.r("l");function r(s){let e={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...n.R(),...s.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(e.h1,{id:"安装问题故障排除",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装问题故障排除",children:"#"}),"安装问题故障排除"]}),`
`,(0,t.jsx)(e.p,{children:"在安装和引导设置 Home Assistant 的过程中，您可能会遇到问题。本页面旨在帮助您解决最常见的问题。"}),`
`,(0,t.jsxs)(e.h2,{id:"无法在浏览器中访问-home-assistant",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法在浏览器中访问-home-assistant",children:"#"}),"无法在浏览器中访问 Home Assistant"]}),`
`,(0,t.jsxs)(e.h3,{id:"症状",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状",children:"#"}),"症状"]}),`
`,(0,t.jsx)(e.p,{children:"尝试在浏览器中访问 Home Assistant 时，浏览器显示“This site can't be reached”（无法访问此网站）的消息。"}),`
`,(0,t.jsxs)(e.h3,{id:"描述",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,t.jsx)(e.p,{children:"这意味着浏览器无法在网络中找到您的 Home Assistant 安装。"}),`
`,(0,t.jsxs)(e.h3,{id:"解决方法",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,t.jsx)(e.p,{children:"要解决此问题，请尝试以下步骤："}),`
`,(0,t.jsxs)(e.ol,{children:[`
`,(0,t.jsx)(e.li,{children:"确保您的 Home Assistant 设备已通电（LED 指示灯亮起）。"}),`
`,(0,t.jsxs)(e.li,{children:[`确保您的 Home Assistant 安装已连接到互联网：
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsx)(e.li,{children:"确保以太网电缆已插入 Home Assistant 和您的路由器或交换机。"}),`
`,(0,t.jsxs)(e.li,{children:[`确保您的网络可以访问互联网。
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsx)(e.li,{children:"首次启动时，将进行时间同步。请确保您的网络允许 NTP。"}),`
`,(0,t.jsxs)(e.li,{children:[`首次启动时，Home Assistant 会完成安装。它需要访问以下 URL：
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsx)(e.li,{children:"version.home-assistant.io：获取新版本信息。"}),`
`,(0,t.jsx)(e.li,{children:"github.com：更新 Home Assistant 应用商店的元数据。"}),`
`,(0,t.jsx)(e.li,{children:"ghcr.io：GitHub 容器镜像仓库，用于获取新的 Home Assistant 更新。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(e.li,{children:[`确保您打开浏览器访问 Home Assistant 的系统与 Home Assistant 连接在同一网络中。
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsx)(e.li,{children:"例如，如果运行浏览器的系统使用的是 Wi-Fi，请确保它连接的是与 Home Assistant 相同的 Wi-Fi。"}),`
`]}),`
`]}),`
`,(0,t.jsxs)(e.li,{children:[`确保您输入的地址正确无误。
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsxs)(e.li,{children:["对于 Home Assistant Operating System，典型的 URL 是 ",(0,t.jsx)(e.a,{href:"http://homeassistant.local/",rel:"noopener noreferrer",target:"_blank",children:"http://homeassistant.local/"}),"。"]}),`
`,(0,t.jsxs)(e.li,{children:["如果 Home Assistant 未在该地址打开，请尝试 ",(0,t.jsx)(e.a,{href:"http://homeassistant.local:8123/",rel:"noopener noreferrer",target:"_blank",children:"http://homeassistant.local:8123/"}),"。如果其他服务（例如反向代理）已占用端口 ",(0,t.jsx)(e.code,{children:"80"}),"，则可能会发生这种情况。"]}),`
`,(0,t.jsxs)(e.li,{children:["如果您运行的是较旧版本的 Windows，或者网络配置较为严格，请尝试改用 ",(0,t.jsx)(e.a,{href:"http://homeassistant/",rel:"noopener noreferrer",target:"_blank",children:"http://homeassistant/"})," 或 ",(0,t.jsx)(e.a,{href:"http://homeassistant:8123/",rel:"noopener noreferrer",target:"_blank",children:"http://homeassistant:8123/"}),"。"]}),`
`,(0,t.jsxs)(e.li,{children:["对于 Home Assistant Container，请使用安装指南中显示的地址，通常为 ",(0,t.jsx)(e.code,{children:"http://<host>:8123"}),"。"]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(e.li,{children:[`系统可能仍在启动中。请等待几分钟，然后刷新页面。
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsx)(e.li,{children:"刷新方式可能因浏览器而异。请查找刷新 [mdi:refresh] 图标，或按 CTRL+R 或 CTRL+SHIFT+R。"}),`
`]}),`
`]}),`
`,(0,t.jsxs)(e.li,{children:[`检查路由器的 Web 界面，查看分配给您的 Home Assistant 安装的 IP 地址。
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsxs)(e.li,{children:["直接在浏览器中输入该 IP 地址。对于 Home Assistant Operating System，请先尝试 ",(0,t.jsx)(e.code,{children:"http://x.x.x.x"}),"，如有需要再尝试 ",(0,t.jsx)(e.code,{children:"http://x.x.x.x:8123"}),"。对于 Home Assistant Container，请使用 ",(0,t.jsx)(e.code,{children:"http://x.x.x.x:8123"}),"。"]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(e.li,{children:[`如果您仍然无法访问 Home Assistant，请将键盘和显示器连接到运行 Home Assistant 的设备上，以访问控制台并查看 Home Assistant 卡在了哪里。
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsxs)(e.li,{children:["如果您使用的是 Home Assistant Green，请按照以下步骤",(0,t.jsx)(e.a,{href:"https://support.nabucasa.com/hc/articles/25153288092829",rel:"noopener noreferrer",target:"_blank",children:"访问控制台"}),"。"]}),`
`,(0,t.jsxs)(e.li,{children:["如果您使用的是 Home Assistant Yellow，请按照以下步骤",(0,t.jsx)(e.a,{href:"https://support.nabucasa.com/hc/articles/25454894609693",rel:"noopener noreferrer",target:"_blank",children:"从 Windows 访问控制台"}),"，或",(0,t.jsx)(e.a,{href:"https://support.nabucasa.com/hc/articles/25454972435357",rel:"noopener noreferrer",target:"_blank",children:"从 Linux 或 macOS 访问控制台"}),"。"]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(e.li,{children:[(0,t.jsx)(e.a,{href:"/home-assistant/help/index.html",children:"向我们的社区寻求帮助"}),"。"]}),`
`]}),`
`,(0,t.jsxs)(e.h2,{id:"安装-home-assistant-时出错",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装-home-assistant-时出错",children:"#"}),"“安装 Home Assistant 时出错”"]}),`
`,(0,t.jsxs)(e.h3,{id:"症状-1",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状-1",children:"#"}),"症状"]}),`
`,(0,t.jsxs)(e.p,{children:["您正在进行引导设置流程，但收到 ",(0,t.jsx)(e.strong,{children:"Error installing Home Assistant"}),"（安装 Home Assistant 时出错）的消息。"]}),`
`,(0,t.jsx)(e.p,{children:(0,t.jsx)(e.img,{src:"/home-assistant/images/getting-started/error_installing_ha.png",alt:"引导设置期间安装 Home Assistant 时出错"})}),`
`,(0,t.jsxs)(e.h3,{id:"解决方法-1",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,t.jsxs)(e.ol,{children:[`
`,(0,t.jsxs)(e.li,{children:[`确保您的网络可以访问互联网。
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsx)(e.li,{children:"首次启动时，将进行时间同步。请确保您的网络允许 NTP。"}),`
`,(0,t.jsxs)(e.li,{children:[`首次启动时，Home Assistant 会完成安装。它需要访问以下 URL：
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsx)(e.li,{children:"version.home-assistant.io：获取新版本信息。"}),`
`,(0,t.jsx)(e.li,{children:"github.com：更新 Home Assistant 应用商店的元数据。"}),`
`,(0,t.jsx)(e.li,{children:"ghcr.io：GitHub 容器镜像仓库，用于获取新的 Home Assistant 更新。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsx)(e.li,{children:"更改网络环境后，请等待几分钟。Home Assistant 会尝试重新连接。"}),`
`,(0,t.jsxs)(e.li,{children:[(0,t.jsx)(e.a,{href:"/home-assistant/help/index.html",children:"向我们的社区寻求帮助"}),"。"]}),`
`]}),`
`,(0,t.jsxs)(e.h2,{id:"卡在正在准备-home-assistant",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#卡在正在准备-home-assistant",children:"#"}),"卡在“正在准备 Home Assistant”"]}),`
`,(0,t.jsxs)(e.h3,{id:"症状-2",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状-2",children:"#"}),"症状"]}),`
`,(0,t.jsxs)(e.p,{children:["您正在进行引导设置流程，但该过程似乎卡在了 ",(0,t.jsx)(e.strong,{children:"Preparing Home Assistant"}),"（正在准备 Home Assistant）这一步。"]}),`
`,(0,t.jsxs)(e.h3,{id:"解决方法-2",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,t.jsxs)(e.ol,{children:[`
`,(0,t.jsxs)(e.li,{children:["选择 ",(0,t.jsx)(e.strong,{children:"Show details"}),`（显示详细信息）以查看日志文件。
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsx)(e.li,{children:"日志文件可能会提供有关当前状态的更多信息。"}),`
`]}),`
`]}),`
`,(0,t.jsxs)(e.li,{children:[`确保您的网络可以访问互联网。
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsx)(e.li,{children:"首次启动时，将进行时间同步。请确保您的网络允许 NTP。"}),`
`,(0,t.jsxs)(e.li,{children:[`首次启动时，Home Assistant 会完成安装。它需要访问以下 URL：
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsx)(e.li,{children:"version.home-assistant.io：获取新版本信息。"}),`
`,(0,t.jsx)(e.li,{children:"github.com：更新 Home Assistant 应用商店的元数据。"}),`
`,(0,t.jsx)(e.li,{children:"ghcr.io：GitHub 容器镜像仓库，用于获取新的 Home Assistant 更新。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsx)(e.li,{children:"更改网络环境后，请等待几分钟。Home Assistant 会尝试重新连接。"}),`
`,(0,t.jsxs)(e.li,{children:[(0,t.jsx)(e.a,{href:"/home-assistant/help/index.html",children:"向我们的社区寻求帮助"}),"。"]}),`
`]})]})}function h(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,t.jsx)(e,{...s,children:(0,t.jsx)(r,{...s})}):r(s)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Finstallation%2Ftroubleshooting.md"]={toc:[{id:"无法在浏览器中访问-home-assistant",text:"无法在浏览器中访问 Home Assistant",depth:2},{id:"症状",text:"症状",depth:3},{id:"描述",text:"描述",depth:3},{id:"解决方法",text:"解决方法",depth:3},{id:"安装-home-assistant-时出错",text:"“安装 Home Assistant 时出错”",depth:2},{id:"症状-1",text:"症状",depth:3},{id:"解决方法-1",text:"解决方法",depth:3},{id:"卡在正在准备-home-assistant",text:"卡在“正在准备 Home Assistant”",depth:2},{id:"症状-2",text:"症状",depth:3},{id:"解决方法-2",text:"解决方法",depth:3}],title:"安装问题故障排除",headingTitle:"安装问题故障排除",frontmatter:{title:"安装问题故障排除",description:"常见的安装问题及其解决方法。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"常见的安装问题及其解决方法。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:h})}}]);