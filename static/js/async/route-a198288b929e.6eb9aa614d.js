"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["agz"],{vh(e,r,s){s.N(r);var n=s.r("X1"),i=s.r("l"),d=s.r("A");function t(e){let r={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.h1,{id:"modern-forms",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#modern-forms",children:"#"}),"Modern Forms"]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:"https://modernforms.com/",rel:"noopener noreferrer",target:"_blank",children:"Modern Forms"})," 提供一系列智能 Wi-Fi 连接风扇，支持通过云端或本地控制风扇和灯光。在支持睡眠定时器的风扇型号上，风扇和灯光的定时器可以独立设置和清除。"]}),`
`,(0,n.jsxs)(r.h2,{id:"配置",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(r.p,{children:"要将 Modern Forms integration 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=modern_forms",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(r.details,{children:[`
`,(0,n.jsx)(r.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(r.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:["转到 ",(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`在右下角，选择
`,(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=modern_forms",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:["搜索 ",(0,n.jsx)(r.strong,{children:"Modern Forms"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(d.P,{type:"note",title:"Note",children:(0,n.jsx)(r.p,{children:`
如果 Modern Forms 风扇未安装灯具，则灯光实体（entity）和相关操作将不会显示。`})}),`
`,(0,n.jsxs)(r.h2,{id:"风扇",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#风扇",children:"#"}),"风扇"]}),`
`,(0,n.jsx)(r.p,{children:"Modern Forms 集成支持 Modern Forms 风扇，包括方向控制和风扇的睡眠定时器操作。"}),`
`,(0,n.jsxs)(r.p,{children:["配备微风（breeze）硬件的风扇型号还支持 ",(0,n.jsx)(r.strong,{children:"Breeze"})," 预设模式，该模式会改变风扇转速以产生更自然的气流。选择 ",(0,n.jsx)(r.strong,{children:"Normal"})," 可恢复恒定的风扇转速。关闭风扇不会清除预设模式。如果 ",(0,n.jsx)(r.strong,{children:"Breeze"})," 处于激活状态，下次打开风扇时会恢复该模式。没有微风硬件的风扇型号不支持此预设模式。"]}),`
`,(0,n.jsxs)(r.h2,{id:"灯光",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯光",children:"#"}),"灯光"]}),`
`,(0,n.jsx)(r.p,{children:"Modern Forms 集成支持风扇的灯光，包括亮度和睡眠定时器操作。"}),`
`,(0,n.jsx)(r.p,{children:"某些风扇型号有多个灯具，例如独立的向上灯和向下灯。每个灯具都有自己独立的灯光实体，您可以使用在 Modern Forms 应用中为其指定的名称来独立控制。"}),`
`,(0,n.jsx)(r.p,{children:"支持色温范围的灯具允许您在灯光实体中调节色温以及亮度。"}),`
`,(0,n.jsxs)(r.h2,{id:"二进制传感器",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,n.jsx)(r.p,{children:"在支持睡眠定时器的风扇型号上，Modern Forms 集成为以下信息提供二进制传感器："}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"风扇睡眠定时器激活状态"}),`
`,(0,n.jsx)(r.li,{children:"灯光睡眠定时器激活状态"}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"不支持睡眠定时器的风扇型号上没有这些实体。"}),`
`,(0,n.jsxs)(r.h2,{id:"按钮",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,n.jsxs)(r.p,{children:["Modern Forms 集成提供一个 ",(0,n.jsx)(r.strong,{children:"Restart"})," 按钮用于重启风扇。"]}),`
`,(0,n.jsxs)(r.h2,{id:"数字number",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字number",children:"#"}),"数字（number）"]}),`
`,(0,n.jsx)(r.p,{children:"在配备微风硬件的风扇型号上，Modern Forms 集成提供一个数字实体来配置以下设置："}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"微风强度 - 微风预设激活时风扇转速的波动幅度。范围：1-3。"}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"没有微风硬件的风扇型号上没有此实体。"}),`
`,(0,n.jsxs)(r.h2,{id:"传感器",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsx)(r.p,{children:"在支持睡眠定时器的风扇型号上，Modern Forms 集成为以下信息提供传感器："}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"风扇睡眠定时器到期时间"}),`
`,(0,n.jsx)(r.li,{children:"灯光睡眠定时器到期时间"}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"不支持睡眠定时器的风扇型号上没有这些实体。"}),`
`,(0,n.jsxs)(r.h2,{id:"开关",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,n.jsx)(r.p,{children:"Modern Forms 集成支持风扇的以下可切换属性："}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"离家模式（Away mode）- 让风扇模拟有人在家。"}),`
`,(0,n.jsx)(r.li,{children:"自适应学习 - 用于离家模式的学习。"}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"不支持自适应学习的风扇型号上没有自适应学习开关。"}),`
`,(0,n.jsxs)(r.h2,{id:"动作列表",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(r.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(r.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsx)(d.P,{type:"note",title:"Note",children:(0,n.jsxs)(r.p,{children:[`
Modern Forms 风扇使用 NTP（通过 `,(0,n.jsx)(r.code,{children:"pool.ntp.org"}),"）设置其内部时钟并检查睡眠定时器是否到期。只有当风扇能够访问互联网上的 NTP 服务器时，睡眠定时器才能工作。您可以阻止风扇的云端访问，仅允许出站 NTP（UDP 端口 123），以保持睡眠定时器正常工作。"]})}),`
`,(0,n.jsxs)(r.h2,{id:"故障排除",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(r.p,{children:["在极少数情况下，风扇可能会报告与实际不符的状态，例如仍在运行却显示为关闭。如果风扇似乎没有响应，或者其状态与您看到的不符，请选择 ",(0,n.jsx)(r.strong,{children:"Restart"})," 按钮，并给风扇一两分钟时间重新连接，而不是立即认为它已恢复。如果这样没有帮助，通常可以通过断路器或开关对风扇断电重启来解决。"]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...i.R(),...e.components};return r?(0,n.jsx)(r,{...e,children:(0,n.jsx)(t,{...e})}):t(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fmodern_forms.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"风扇",text:"风扇",depth:2},{id:"灯光",text:"灯光",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:2},{id:"按钮",text:"按钮",depth:2},{id:"数字number",text:"数字（number）",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"开关",text:"开关",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"故障排除",text:"故障排除",depth:2}],title:"Modern Forms",headingTitle:"Modern Forms",frontmatter:{title:"Modern Forms",ha_release:2021.7,ha_domain:"modern_forms",ha_category:["Fans & ventilation","Bulbs & lamps"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@wonderslug"],ha_platforms:["binary_sensor","button","diagnostics","fan","light","number","sensor","switch"],description:"将 Modern Forms 智能风扇与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Modern Forms 智能风扇与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(r,{},{default:h})}}]);