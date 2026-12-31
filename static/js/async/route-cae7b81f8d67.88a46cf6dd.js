"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["g3u"],{NN(e,s,n){n.N(s);var i=n.r("X1"),r=n.r("l"),t=n.r("A");function a(e){let s={a:"a",code:"code",div:"div",h1:"h1",h2:"h2",h3:"h3","iconify-icon":"iconify-icon",li:"li",ol:"ol",p:"p",path:"path",pre:"pre",span:"span",svg:"svg",ul:"ul",...r.R(),...e.components},n=s["iconify-icon"];return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"windows",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#windows",children:"#"}),"Windows"]}),`
`,(0,i.jsx)(s.p,{children:"在 Windows 计算机上，Home Assistant 运行在虚拟机中。您的计算机继续运行 Windows，而 Home Assistant Operating System 在其旁边的虚拟机中运行。"}),`
`,(0,i.jsxs)(s.p,{children:["如果您想将计算机专用于 Home Assistant，请改为直接在其上安装 Home Assistant Operating System。具体步骤请参阅 ",(0,i.jsx)(s.a,{href:"/home-assistant/installation/generic-x86-64/index.html",children:"Generic x86-64"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"安装-home-assistant-operating-system",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装-home-assistant-operating-system",children:"#"}),"安装 Home Assistant Operating System"]}),`
`,(0,i.jsx)(s.p,{children:"前提条件："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Windows 计算机上受支持的虚拟机管理程序（hypervisor）：VirtualBox、VMware Workstation 或 Hyper-V。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"下载合适的镜像",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#下载合适的镜像",children:"#"}),"下载合适的镜像"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"https://github.com/home-assistant/operating-system/releases/download//haos_ova-.vdi.zip",rel:"noopener noreferrer",target:"_blank",children:"VirtualBox"})," (.vdi)"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"https://github.com/home-assistant/operating-system/releases/download//haos_ova-.vmdk.zip",rel:"noopener noreferrer",target:"_blank",children:"VMware Workstation"})," (.vmdk)"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"https://github.com/home-assistant/operating-system/releases/download//haos_ova-.vhdx.zip",rel:"noopener noreferrer",target:"_blank",children:"Hyper-V"})," (.vhdx)"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"下载镜像后，请先解压镜像再继续。"}),`
`,(0,i.jsxs)(s.h3,{id:"创建并配置虚拟机",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建并配置虚拟机",children:"#"}),"创建并配置虚拟机"]}),`
`,(0,i.jsx)(s.p,{children:"创建虚拟机时，请根据预期的工作负载分配内存和 CPU 资源。如果工作负载增加，您可以稍后增加这些资源。"}),`
`,(0,i.jsx)(s.p,{children:"虚拟机至少需要以下资源："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"内存：2 GB RAM"}),`
`,(0,i.jsx)(s.li,{children:"处理器：2 个 vCPU"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"要创建虚拟机，请按照您所使用的虚拟机管理程序的说明操作："}),`
`,(0,i.jsxs)(s.h3,{id:"启动您的虚拟机",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#启动您的虚拟机",children:"#"}),"启动您的虚拟机"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`启动虚拟机。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"结果：Home Assistant Operating System 启动。这可能需要几分钟时间。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["在您计算机的浏览器中，转到 ",(0,i.jsx)(s.a,{href:"http://homeassistant.local",target:"_blank",rel:"noopener noreferrer",children:"homeassistant.local"}),"。"]}),`
`]}),`
`,(0,i.jsx)(t.P,{type:"note",title:"Note",children:(0,i.jsxs)(s.p,{children:[`
如果您运行的是较旧版本的 Windows，或者网络配置较为严格，您可能需要通过 `,(0,i.jsx)(s.a,{href:"http://homeassistant",target:"_blank",rel:"noopener noreferrer",children:"homeassistant"})," 或 ",(0,i.jsx)(s.code,{children:"http://X.X.X.X"}),"（将 X.X.X.X 替换为您虚拟机的 IP 地址）访问 Home Assistant。"]})}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant Operating System 已安装并可访问后，您可以继续进行入门引导（onboarding）。"}),`
`,(0,i.jsx)(s.a,{href:"/home-assistant/getting-started/onboarding/",className:"link-card next-step",children:`
    `}),(0,i.jsx)(s.div,{className:"material-card text",children:(0,i.jsxs)(s.a,{href:"/home-assistant/getting-started/onboarding/",className:"link-card next-step",children:[`
        `,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(n,{inline:"",icon:""}),"  Onboarding"]}),`
        `,(0,i.jsx)(s.svg,{viewBox:"0 0 24 24",children:(0,i.jsx)(s.path,{d:"M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"})}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,i.jsx)(s.code,{children:(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"</div>"})})})})}),`
`]})})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(a,{...e})}):a(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Finstallation%2Fwindows.md"]={toc:[{id:"安装-home-assistant-operating-system",text:"安装 Home Assistant Operating System",depth:2},{id:"下载合适的镜像",text:"下载合适的镜像",depth:3},{id:"创建并配置虚拟机",text:"创建并配置虚拟机",depth:3},{id:"启动您的虚拟机",text:"启动您的虚拟机",depth:3}],title:"Windows",headingTitle:"Windows",frontmatter:{title:"Windows",description:"在 Windows 计算机上通过虚拟机运行 Home Assistant。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",installation_type:"windows",search:!1},description:"在 Windows 计算机上通过虚拟机运行 Home Assistant。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:d})}}]);