"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["cb"],{gQT(e,s,n){n.N(s);var a=n.r("X1"),r=n.r("l");function l(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",span:"span",...r.R(),...e.components};return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)(s.h1,{id:"网络管理器",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#网络管理器",children:"#"}),"网络管理器"]}),`
`,(0,a.jsxs)(s.h2,{id:"问题",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#问题",children:"#"}),"问题"]}),`
`,(0,a.jsx)(s.p,{children:"Supervisor 利用主机上的 Network Manager 向附加组件提供网络信息，并让您可以选择通过 UI 或命令行管理网络接口。"}),`
`,(0,a.jsx)(s.p,{children:"这要求 NetworkManager 已安装、处于活动状态，并且控制着主机上至少一个网络接口。"}),`
`,(0,a.jsx)(s.p,{children:"当前支持的 NetworkManager 最低版本为：1.14.6。"}),`
`,(0,a.jsxs)(s.h2,{id:"解决方法",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,a.jsx)(s.p,{children:"如果您尚未安装，请在主机上安装或更新 Network Manager。"}),`
`,(0,a.jsxs)(s.p,{children:[`安装后，您需要确保它管理着至少一个接口
`,(0,a.jsx)(s.a,{href:"https://wiki.debian.org/NetworkManager",rel:"noopener noreferrer",target:"_blank",children:"请参阅 network manager 的文档"}),"。"]}),`
`,(0,a.jsx)(s.p,{children:`以下是一些示例文件，可用于让 Network Manager 控制所有
物理接口。`}),`
`,(0,a.jsxs)(s.p,{children:[(0,a.jsx)(s.code,{children:"/etc/NetworkManager/NetworkManager.conf"}),"："]}),`
`,(0,a.jsx)(a.Fragment,{children:(0,a.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,a.jsxs)(s.code,{children:[(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"[main]"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"dns=default"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"plugins=keyfile"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"autoconnect-retries-default=0"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"rc-manager=file"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"[keyfile]"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"unmanaged-devices=type:bridge;type:tun;driver:veth"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"[logging]"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"backend=journal"})})]})})}),`
`,(0,a.jsxs)(s.p,{children:[(0,a.jsx)(s.code,{children:"/etc/NetworkManager/system-connections/default"}),"："]}),`
`,(0,a.jsx)(a.Fragment,{children:(0,a.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,a.jsxs)(s.code,{children:[(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"[connection]"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"id=Supervisor default"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"uuid=b653440a-544a-4e4f-aef5-6c443171c4f8"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"type=802-3-ethernet"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"llmnr=2"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"mdns=2"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"[ipv4]"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"method=auto"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"[ipv6]"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"addr-gen-mode=stable-privacy"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"method=auto"})})]})})}),`
`,(0,a.jsxs)(s.p,{children:[(0,a.jsx)(s.code,{children:"/etc/network/interfaces"}),"："]}),`
`,(0,a.jsx)(a.Fragment,{children:(0,a.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,a.jsxs)(s.code,{children:[(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"source /etc/network/interfaces.d/*"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"auto lo"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"iface lo inet loopback"})})]})})}),`
`,(0,a.jsxs)(s.p,{children:[`您也可以直接重新运行我们的
`,(0,a.jsx)(s.a,{href:"https://github.com/home-assistant/supervised-installer",rel:"noopener noreferrer",target:"_blank",children:"便捷安装脚本"}),"。"]}),`
`,(0,a.jsx)(s.p,{children:"如果您没有在主机上手动对网络进行过任何操作，那么只需重新运行便捷安装脚本即可。"}),`
`,(0,a.jsx)(s.p,{children:"在您手动或通过脚本更改了网络配置之后，应重启主机，以便将更改传播到所有需要它的服务。"})]})}function i(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,a.jsx)(s,{...e,children:(0,a.jsx)(l,{...e})}):l(e)}i.__RSPRESS_PAGE_META={},i.__RSPRESS_PAGE_META["home-assistant%2Fmore-info%2Funsupported%2Fnetwork_manager.md"]={toc:[{id:"问题",text:"问题",depth:2},{id:"解决方法",text:"解决方法",depth:2}],title:"网络管理器",headingTitle:"网络管理器",frontmatter:{title:"网络管理器",description:"关于 Network Manager 为何将安装标记为不受支持的更多信息。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于 Network Manager 为何将安装标记为不受支持的更多信息。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:i})}}]);