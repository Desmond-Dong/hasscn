"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["47y"],{q3(e,s,a){a.N(s);var n=a.r("X1"),r=a.r("l"),i=a.r("A");function t(e){let s={a:"a",code:"code",div:"div",h1:"h1",h2:"h2",h3:"h3","iconify-icon":"iconify-icon",li:"li",ol:"ol",p:"p",path:"path",pre:"pre",span:"span",svg:"svg",ul:"ul",...r.R(),...e.components},a=s["iconify-icon"];return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"macos",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#macos",children:"#"}),"macOS"]}),`
`,(0,n.jsx)(s.p,{children:"在 Mac 上，Home Assistant 运行在虚拟机中。您的 Mac 继续运行 macOS，而 Home Assistant Operating System 在其旁边的虚拟机中运行。"}),`
`,(0,n.jsxs)(s.h2,{id:"安装-home-assistant-operating-system",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装-home-assistant-operating-system",children:"#"}),"安装 Home Assistant Operating System"]}),`
`,(0,n.jsx)(s.p,{children:"前提条件："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`Mac 上的 VirtualBox。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["如果 VirtualBox 不支持您的 Mac，并且您有使用虚拟机的经验，可以尝试使用 ",(0,n.jsx)(s.a,{href:"https://mac.getutm.app/",rel:"noopener noreferrer",target:"_blank",children:"UTM"})," 代替。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"下载合适的镜像",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#下载合适的镜像",children:"#"}),"下载合适的镜像"]}),`
`,(0,n.jsx)(s.p,{children:"下载与您 Mac 芯片匹配的镜像："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"https://github.com/home-assistant/operating-system/releases/download//haos_ova-.vdi.zip",rel:"noopener noreferrer",target:"_blank",children:"VirtualBox（Intel 芯片）"})," (.vdi)"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"https://github.com/home-assistant/operating-system/releases/download//haos_generic-aarch64-.vdi.zip",rel:"noopener noreferrer",target:"_blank",children:"VirtualBox（Apple silicon 芯片）"})," (.vdi)"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"下载镜像后，请先解压镜像再继续。"}),`
`,(0,n.jsxs)(s.h3,{id:"创建并配置虚拟机",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建并配置虚拟机",children:"#"}),"创建并配置虚拟机"]}),`
`,(0,n.jsx)(s.p,{children:"创建虚拟机时，请根据预期的工作负载分配内存和 CPU 资源。如果工作负载增加，您可以稍后增加这些资源。"}),`
`,(0,n.jsx)(s.p,{children:"虚拟机至少需要以下资源："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"内存：2 GB RAM"}),`
`,(0,n.jsx)(s.li,{children:"处理器：2 个 vCPU"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"要创建虚拟机，请按照以下步骤操作："}),`
`,(0,n.jsxs)(s.h3,{id:"启动您的虚拟机",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#启动您的虚拟机",children:"#"}),"启动您的虚拟机"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`启动虚拟机。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"结果：Home Assistant Operating System 启动。这可能需要几分钟时间。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["在 Mac 的浏览器中，访问 ",(0,n.jsx)(s.a,{href:"http://homeassistant.local",target:"_blank",rel:"noopener noreferrer",children:"homeassistant.local"}),"。"]}),`
`]}),`
`,(0,n.jsx)(i.P,{type:"note",title:"Note",children:(0,n.jsxs)(s.p,{children:[`
如果您的网络配置较为严格，可能需要通过 `,(0,n.jsx)(s.a,{href:"http://homeassistant",target:"_blank",rel:"noopener noreferrer",children:"homeassistant"})," 或 ",(0,n.jsx)(s.code,{children:"http://X.X.X.X"}),"（将 X.X.X.X 替换为您虚拟机的 IP 地址）访问 Home Assistant。"]})}),`
`,(0,n.jsx)(s.p,{children:"在 Home Assistant Operating System 安装完成并可访问后，您可以继续进行入门引导（onboarding）。"}),`
`,(0,n.jsx)(s.a,{href:"/home-assistant/getting-started/onboarding/",className:"link-card next-step",children:`
    `}),(0,n.jsx)(s.div,{className:"material-card text",children:(0,n.jsxs)(s.a,{href:"/home-assistant/getting-started/onboarding/",className:"link-card next-step",children:[`
        `,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(a,{inline:"",icon:""}),"  Onboarding"]}),`
        `,(0,n.jsx)(s.svg,{viewBox:"0 0 24 24",children:(0,n.jsx)(s.path,{d:"M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,n.jsx)(s.code,{children:(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"</div>"})})})})}),`
`]})})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(t,{...e})}):t(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Finstallation%2Fmacos.md"]={toc:[{id:"安装-home-assistant-operating-system",text:"安装 Home Assistant Operating System",depth:2},{id:"下载合适的镜像",text:"下载合适的镜像",depth:3},{id:"创建并配置虚拟机",text:"创建并配置虚拟机",depth:3},{id:"启动您的虚拟机",text:"启动您的虚拟机",depth:3}],title:"macOS",headingTitle:"macOS",frontmatter:{title:"macOS",description:"在 Mac 上的虚拟机中运行 Home Assistant。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",installation_type:"macos",search:!1},description:"在 Mac 上的虚拟机中运行 Home Assistant。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},a.d(s,{},{default:l})}}]);