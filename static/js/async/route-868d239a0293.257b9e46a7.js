"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["lxr"],{wZH(e,i,s){s.N(i);var n=s.r("X1"),t=s.r("l");function r(e){let i={a:"a",code:"code",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...t.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(i.p,{children:[(0,n.jsx)(i.strong,{children:"简单服务发现协议（SSDP）"}),"（UPnP 的一部分）集成 将扫描网络以查找受支持的设备和服务。发现的集成将显示在配置面板中集成页面的“已发现”部分。"]}),`
`,(0,n.jsxs)(i.p,{children:["集成可以通过在其 ",(0,n.jsx)(i.code,{children:"manifest.json"})," 中添加 ",(0,n.jsx)(i.a,{href:"https://contributors.home-assistant.io/core/integrations/manifest/#ssdp",rel:"noopener noreferrer",target:"_blank",children:"SSDP 部分"})," 来选择被自动发现。"]}),`
`,(0,n.jsxs)(i.h2,{id:"配置",children:[(0,n.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsxs)(i.p,{children:["此集成默认已启用，除非您已从配置中禁用或移除了 ",(0,n.jsx)(i.a,{href:"/home-assistant/integrations/default_config/index.html",children:(0,n.jsx)(i.code,{children:"default_config:"})})," 行。如果是这种情况，以下示例展示了如何手动启用此集成："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(i.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(i.code,{children:[(0,n.jsx)(i.span,{className:"line",children:(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,n.jsxs)(i.span,{className:"line",children:[(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:"ssdp"}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]})]})})}),`
`,(0,n.jsxs)(i.h2,{id:"故障排除",children:[(0,n.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(i.h3,{id:"ssdpupnp-浏览器",children:[(0,n.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ssdpupnp-浏览器",children:"#"}),"SSDP/UPnP 浏览器"]}),`
`,(0,n.jsxs)(i.p,{children:[(0,n.jsx)(i.strong,{children:"SSDP/UPnP 浏览器"}),"显示 Home Assistant 使用 SSDP（简单服务发现协议）发现的设备，SSDP 是 UPnP（通用即插即用）标准的核心部分。智能电视、媒体服务器和打印机等设备通常使用 SSDP 在网络上宣告自己。Home Assistant 会监听这些广播以自动检测兼容的设备。"]}),`
`,(0,n.jsxs)(i.p,{children:[`要打开 SSDP/UPnP 浏览器，请前往：
`,(0,n.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/config_ssdp/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(i.img,{src:"https://my.home-assistant.io/badges/config_ssdp.svg",alt:"Open Settings > System > Network > SSDP Browser in your Home Assistant instance."})})]}),`
`,(0,n.jsxs)(i.h2,{id:"已发现的集成",children:[(0,n.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已发现的集成",children:"#"}),"已发现的集成"]}),`
`,(0,n.jsx)(i.p,{children:"以下集成可由 SSDP 集成自动发现："}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/arcam_fmj/index.html",children:"Arcam FMJ 接收器"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/fritz/index.html",children:"AVM FRITZ!Box Tools"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/fritzbox/index.html",children:"AVM FRITZ!SmartHome"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/axis/index.html",children:"Axis"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/wemo/index.html",children:"Belkin WeMo"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/control4/index.html",children:"Control4"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/deconz/index.html",children:"deCONZ"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/denonavr/index.html",children:"Denon AVR 网络接收器"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/heos/index.html",children:"Denon HEOS"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/directv/index.html",children:"DirecTV"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/dlna_dmr/index.html",children:"DLNA 数字媒体渲染器"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/dlna_dms/index.html",children:"DLNA 数字媒体服务器"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/frontier_silicon/index.html",children:"Frontier Silicon"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/huawei_lte/index.html",children:"Huawei LTE"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/hyperion/index.html",children:"Hyperion"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/imeon_inverter/index.html",children:"Imeon 逆变器"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/kaleidescape/index.html",children:"Kaleidescape"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/keenetic_ndms2/index.html",children:"Keenetic NDMS2 路由器"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/lametric/index.html",children:"LaMetric"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/webostv/index.html",children:"LG webOS 电视"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/openhome/index.html",children:"Linn / OpenHome"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/harmony/index.html",children:"Logitech Harmony Hub"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/yamaha_musiccast/index.html",children:"MusicCast"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/nanoleaf/index.html",children:"Nanoleaf"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/netgear/index.html",children:"NETGEAR"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/octoprint/index.html",children:"OctoPrint"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/onkyo/index.html",children:"Onkyo"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/roku/index.html",children:"Roku"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/samsungtv/index.html",children:"Samsung Smart TV"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/syncthru/index.html",children:"Samsung SyncThru 打印机"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/sonos/index.html",children:"Sonos"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/braviatv/index.html",children:"Sony Bravia 电视"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/songpal/index.html",children:"Sony Songpal"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/synology_dsm/index.html",children:"Synology DSM"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/unifi/index.html",children:"UniFi Network"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/unifiprotect/index.html",children:"UniFi Protect"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/isy994/index.html",children:"Universal Devices ISY/IoX"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/upnp/index.html",children:"UPnP/IGD"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/wilight/index.html",children:"WiLight"})}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:i}={...t.R(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fssdp.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"ssdpupnp-浏览器",text:"SSDP/UPnP 浏览器",depth:3},{id:"已发现的集成",text:"已发现的集成",depth:2}],title:"Simple Service Discovery Protocol (SSDP)",headingTitle:"",frontmatter:{title:"Simple Service Discovery Protocol (SSDP)",ha_release:.94,ha_domain:"ssdp",ha_integration_type:"system",ha_iot_class:"Local Push",ha_quality_scale:"internal",description:"使用 SSDP 协议发现网络上的集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"使用 SSDP 协议发现网络上的集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(i,{},{default:a})}}]);