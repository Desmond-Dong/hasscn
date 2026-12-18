"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["qlc"],{f0(e,i,s){s.N(i);var n=s.r("X1"),r=s.r("l");function t(e){let i={a:"a",code:"code",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(i.p,{children:[(0,n.jsx)(i.strong,{children:"零配置网络（Zero-configuration networking，zeroconf）"}),"集成 集成会扫描网络以查找受支持的设备和服务。发现的集成将显示在配置面板的集成页面中的“已发现”部分。它还会使 Home Assistant 可被网络中的其他服务发现。Zeroconf 有时也被称为 Bonjour、Rendezvous 和 Avahi。"]}),`
`,(0,n.jsxs)(i.p,{children:["集成可以通过在其 ",(0,n.jsx)(i.code,{children:"manifest.json"})," 中添加 ",(0,n.jsx)(i.a,{href:"https://contributors.home-assistant.io/core/integrations/manifest/#zeroconf",rel:"noopener noreferrer",target:"_blank",children:"Zeroconf 部分"})," 或 ",(0,n.jsx)(i.a,{href:"https://contributors.home-assistant.io/core/integrations/manifest/#homekit",rel:"noopener noreferrer",target:"_blank",children:"HomeKit 部分"})," 来选择被自动发现。"]}),`
`,(0,n.jsxs)(i.h2,{id:"配置",children:[(0,n.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsxs)(i.p,{children:["此集成默认已启用，除非您已从配置中禁用或移除了 ",(0,n.jsx)(i.a,{href:"/home-assistant/integrations/default_config/index.html",children:(0,n.jsx)(i.code,{children:"default_config:"})})," 行。如果是这种情况，并且您希望 Home Assistant 使用 zeroconf 和 HomeKit 扫描集成，以下示例展示了如何手动启用此集成："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(i.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(i.code,{children:[(0,n.jsx)(i.span,{className:"line",children:(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,n.jsxs)(i.span,{className:"line",children:[(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:"zeroconf"}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]})]})})}),`
`,(0,n.jsxs)(i.h2,{id:"网络接口与自动检测",children:[(0,n.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#网络接口与自动检测",children:"#"}),"网络接口与自动检测"]}),`
`,(0,n.jsxs)(i.p,{children:["Zeroconf 基于 ",(0,n.jsx)(i.a,{href:"/home-assistant/integrations/network/index.html",children:"Network"})," 集成来选择要在哪些接口上进行广播。"]}),`
`,(0,n.jsx)(i.p,{children:"如果所选接口之一具有通过 Network 集成启用的 IPv6 地址，则将自动启用 IPv6。"}),`
`,(0,n.jsxs)(i.h2,{id:"故障排除",children:[(0,n.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(i.h3,{id:"zeroconf-浏览器",children:[(0,n.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#zeroconf-浏览器",children:"#"}),"Zeroconf 浏览器"]}),`
`,(0,n.jsxs)(i.p,{children:[(0,n.jsx)(i.strong,{children:"Zeroconf 浏览器"}),"显示 Home Assistant 使用 Zeroconf（也称为 mDNS 或 Bonjour）发现的设备。此方法允许设备在本地网络上通告其服务，而无需中央目录。Home Assistant 使用 Zeroconf 主动搜索特定服务，任何匹配的设备都将显示在此浏览器中。"]}),`
`,(0,n.jsxs)(i.p,{children:[`要打开 Zeroconf 浏览器，请前往：
`,(0,n.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/config_zeroconf/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(i.img,{src:"https://my.home-assistant.io/badges/config_zeroconf.svg",alt:"Open Settings > System > Network > Zeroconf Browser in your Home Assistant instance."})})]}),`
`,(0,n.jsxs)(i.h3,{id:"依赖-zeroconf-流量的集成无响应",children:[(0,n.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#依赖-zeroconf-流量的集成无响应",children:"#"}),"依赖 Zeroconf 流量的集成无响应"]}),`
`,(0,n.jsxs)(i.p,{children:["某些集成依赖 Zeroconf 流量才能工作，例如 ",(0,n.jsx)(i.a,{href:"/home-assistant/integrations/homekit/index.html",children:"HomeKit"}),` 集成。
如果主机设备配置不正确，这些集成将不会响应来自其他设备的流量。`]}),`
`,(0,n.jsxs)(i.h4,{id:"使用-macvtap-适配器的-libvirt-虚拟机",children:[(0,n.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-macvtap-适配器的-libvirt-虚拟机",children:"#"}),"使用 macvtap 适配器的 Libvirt 虚拟机"]}),`
`,(0,n.jsx)(i.p,{children:"默认情况下，libvirt 创建的 macvtap 适配器不允许客户机接收 Zeroconf 或多播流量。"}),`
`,(0,n.jsxs)(i.p,{children:["通过在适配器的 XML 中添加 ",(0,n.jsx)(i.code,{children:'trustGuestRxFilters="yes"'})," 设置，将虚拟机配置为接受此流量。例如："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(i.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"xml",children:(0,n.jsxs)(i.code,{children:[(0,n.jsxs)(i.span,{className:"line",children:[(0,n.jsx)(i.span,{style:{color:"var(--shiki-foreground)"},children:"<"}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-string-expression)"},children:"interface"}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-function)"},children:" type"}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"direct"'}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-function)"},children:" trustGuestRxFilters"}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"yes"'}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-foreground)"},children:">"})]}),`
`,(0,n.jsxs)(i.span,{className:"line",children:[(0,n.jsx)(i.span,{style:{color:"var(--shiki-foreground)"},children:"  <"}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-string-expression)"},children:"mac"}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-function)"},children:" address"}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"xx:xx:xx:xx:xx:xx"'}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-foreground)"},children:"/>"})]}),`
`,(0,n.jsxs)(i.span,{className:"line",children:[(0,n.jsx)(i.span,{style:{color:"var(--shiki-foreground)"},children:"  <"}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-string-expression)"},children:"source"}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-function)"},children:" dev"}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"eno1"'}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-function)"},children:" mode"}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"bridge"'}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-foreground)"},children:"/>"})]}),`
`,(0,n.jsxs)(i.span,{className:"line",children:[(0,n.jsx)(i.span,{style:{color:"var(--shiki-foreground)"},children:"  <"}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-string-expression)"},children:"model"}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-function)"},children:" type"}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"virtio"'}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-foreground)"},children:"/>"})]}),`
`,(0,n.jsxs)(i.span,{className:"line",children:[(0,n.jsx)(i.span,{style:{color:"var(--shiki-foreground)"},children:"  <"}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-string-expression)"},children:"link"}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-function)"},children:" state"}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"up"'}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-foreground)"},children:"/>"})]}),`
`,(0,n.jsxs)(i.span,{className:"line",children:[(0,n.jsx)(i.span,{style:{color:"var(--shiki-foreground)"},children:"  <"}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-string-expression)"},children:"address"}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-function)"},children:" type"}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"pci"'}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-function)"},children:" domain"}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"0x0000"'}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-function)"},children:" bus"}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"0x01"'}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-function)"},children:" slot"}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"0x00"'}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-function)"},children:" function"}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"0x0"'}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-foreground)"},children:"/>"})]}),`
`,(0,n.jsxs)(i.span,{className:"line",children:[(0,n.jsx)(i.span,{style:{color:"var(--shiki-foreground)"},children:"</"}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-token-string-expression)"},children:"interface"}),(0,n.jsx)(i.span,{style:{color:"var(--shiki-foreground)"},children:">"})]})]})})}),`
`,(0,n.jsxs)(i.p,{children:["这仅适用于 ",(0,n.jsx)(i.code,{children:"virtio"})," 网络适配器类型，并且出于安全原因默认处于禁用状态。更多详情请参阅 ",(0,n.jsx)(i.a,{href:"https://libvirt.org/formatdomain.html#elementsNICS",rel:"noopener noreferrer",target:"_blank",children:"libvirt 文档"}),"。"]}),`
`,(0,n.jsxs)(i.h2,{id:"已发现的集成",children:[(0,n.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已发现的集成",children:"#"}),"已发现的集成"]}),`
`,(0,n.jsxs)(i.p,{children:["以下集成会被 ",(0,n.jsx)(i.code,{children:"zeroconf"})," 集成自动发现："]}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/onewire/index.html",children:"1-Wire"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/airgradient/index.html",children:"AirGradient"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/altruist/index.html",children:"Altruist"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/androidtv_remote/index.html",children:"Android TV Remote"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/apple_tv/index.html",children:"Apple TV"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/awair/index.html",children:"Awair"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/axis/index.html",children:"Axis"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/bang_olufsen/index.html",children:"Bang & Olufsen"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/baf/index.html",children:"Big Ass Fans"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/blebox/index.html",children:"BleBox 设备"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/bluesound/index.html",children:"Bluesound"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/bond/index.html",children:"Bond"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/bosch_shc/index.html",children:"Bosch SHC"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/soundtouch/index.html",children:"Bose SoundTouch"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/brother/index.html",children:"Brother 打印机"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/bsblan/index.html",children:"BSB-Lan"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/cambridge_audio/index.html",children:"Cambridge Audio"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/daikin/index.html",children:"大金空调"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/deako/index.html",children:"Deako"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/heos/index.html",children:"Denon HEOS"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/devialet/index.html",children:"Devialet"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/devolo_home_control/index.html",children:"devolo Home Control"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/devolo_home_network/index.html",children:"devolo Home Network"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/doorbird/index.html",children:"DoorBird"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/droplet/index.html",children:"Droplet"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/ecobee/index.html",children:"ecobee"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/eheimdigital/index.html",children:"EHEIM Digital"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/guardian/index.html",children:"Elexa Guardian"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/elgato/index.html",children:"Elgato Light"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/elmax/index.html",children:"Elmax"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/enphase_envoy/index.html",children:"Enphase Envoy"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/esphome/index.html",children:"ESPHome"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/freebox/index.html",children:"Freebox"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/cast/index.html",children:"Google Cast"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/home_connect/index.html",children:"Home Connect"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/homekit/index.html",children:"HomeKit Bridge"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/homekit_controller/index.html",children:"HomeKit 设备"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/homewizard/index.html",children:"HomeWizard Energy"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/hunterdouglas_powerview/index.html",children:"Hunter Douglas PowerView"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/ipp/index.html",children:"互联网打印协议（IPP）"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/iometer/index.html",children:"IOmeter"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/roomba/index.html",children:"iRobot Roomba 和 Braava"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/kodi/index.html",children:"Kodi"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/lektrico/index.html",children:"Lektrico 充电桩"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/linkplay/index.html",children:"LinkPlay"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/lookin/index.html",children:"LOOKin"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/loqed/index.html",children:"LOQED Touch 智能锁"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/lutron_caseta/index.html",children:"Lutron Caséta"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/matter/index.html",children:"Matter"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/miele/index.html",children:"Miele"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/modern_forms/index.html",children:"Modern Forms"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/music_assistant/index.html",children:"Music Assistant"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/nanoleaf/index.html",children:"Nanoleaf"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/nam/index.html",children:"Nettigo 空气监测仪"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/nut/index.html",children:"Network UPS Tools (NUT)"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/octoprint/index.html",children:"OctoPrint"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/overkiz/index.html",children:"Overkiz"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/forked_daapd/index.html",children:"OwnTone"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/peblar/index.html",children:"Peblar"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/hue/index.html",children:"Philips Hue"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/philips_js/index.html",children:"Philips 电视"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/plex/index.html",children:"Plex 媒体服务器"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/plugwise/index.html",children:"Plugwise"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/powerfox/index.html",children:"Powerfox"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/pure_energie/index.html",children:"Pure Energie"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/rabbitair/index.html",children:"Rabbit Air"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/rachio/index.html",children:"Rachio"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/rainmachine/index.html",children:"RainMachine"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/romy/index.html",children:"ROMY 扫地机器人"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/russound_rio/index.html",children:"Russound RIO"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/samsungtv/index.html",children:"三星智能电视"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/shelly/index.html",children:"Shelly"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/slide_local/index.html",children:"Slide Local"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/smappee/index.html",children:"Smappee"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/smlight/index.html",children:"SMLIGHT SLZB"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/sonos/index.html",children:"Sonos"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/synology_dsm/index.html",children:"Synology DSM"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/system_bridge/index.html",children:"System Bridge"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/tailwind/index.html",children:"Tailwind"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/technove/index.html",children:"TechnoVE"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/thread/index.html",children:"Thread"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/vegehub/index.html",children:"Vegetronix VegeHub"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/vizio/index.html",children:"VIZIO SmartCast"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/motionmount/index.html",children:"Vogel's MotionMount"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/volumio/index.html",children:"Volumio"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/wled/index.html",children:"WLED"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/wyoming/index.html",children:"Wyoming 协议"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/xiaomi_aqara/index.html",children:"小米网关（Aqara）"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/xiaomi_miio/index.html",children:"小米 Home"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/yeelight/index.html",children:"Yeelight"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/zha/index.html",children:"Zigbee Home Automation"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/zwave_js/index.html",children:"Z-Wave"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/zwave_me/index.html",children:"Z-Wave.Me"})}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:i}={...r.R(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fzeroconf.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"网络接口与自动检测",text:"网络接口与自动检测",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"zeroconf-浏览器",text:"Zeroconf 浏览器",depth:3},{id:"依赖-zeroconf-流量的集成无响应",text:"依赖 Zeroconf 流量的集成无响应",depth:3},{id:"使用-macvtap-适配器的-libvirt-虚拟机",text:"使用 macvtap 适配器的 Libvirt 虚拟机",depth:4},{id:"已发现的集成",text:"已发现的集成",depth:2}],title:"Zero-configuration networking (zeroconf)",headingTitle:"",frontmatter:{title:"Zero-configuration networking (zeroconf)",ha_release:.18,ha_domain:"zeroconf",ha_integration_type:"system",ha_iot_class:"Local Push",ha_quality_scale:"internal",ha_codeowners:["@bdraco"],description:"通过 Zeroconf 协议暴露 Home Assistant。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"通过 Zeroconf 协议暴露 Home Assistant。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(i,{},{default:a})}}]);