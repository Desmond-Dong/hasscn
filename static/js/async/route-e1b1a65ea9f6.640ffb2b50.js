"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["e1n"],{rQ(e,r,s){s.N(r);var i=s.r("X1"),n=s.r("l"),t=s.r("A");function a(e){let r={a:"a",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(r.h1,{id:"raspberry-pi-power-supply-checker",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#raspberry-pi-power-supply-checker",children:"#"}),"Raspberry Pi Power Supply Checker"]}),`
`,(0,i.jsxs)(r.p,{children:[(0,i.jsx)(r.strong,{children:"Raspberry Pi Power Supply Checker"})," 集成 集成（integration）可让您检测运行 Home Assistant 的 Raspberry Pi 上的",(0,i.jsx)(r.a,{href:"https://www.raspberrypi.com/documentation/computers/raspberry-pi.html#power-supply-warnings",rel:"noopener noreferrer",target:"_blank",children:"电源问题"}),"。"]}),`
`,(0,i.jsxs)(t.P,{type:"note",title:"Note",children:[(0,i.jsx)(r.p,{children:`
此集成只能监测 Home Assistant 所运行的那台 Raspberry Pi。它无法通过网络监测远程的 Raspberry Pi。`}),(0,i.jsx)(r.p,{children:"如果您有多台 Raspberry Pi，并且在其中一台上运行 Home Assistant，此集成只会检查安装了 Home Assistant 的那台 Pi 的电源状态。"})]}),`
`,(0,i.jsxs)(r.h2,{id:"配置",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(r.p,{children:"要将 Raspberry Pi Power Supply Checker integration 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=rpi_power",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(r.details,{children:[`
`,(0,i.jsx)(r.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(r.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["转到 ",(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:[`在右下角，选择
`,(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=rpi_power",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["搜索 ",(0,i.jsx)(r.strong,{children:"Raspberry Pi Power Supply Checker"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"支持的功能",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsx)(r.p,{children:"此集成与内核的电源管理系统交互，以检测 Raspberry Pi 是否获得了足够的电力。它会创建一个二进制传感器（binary sensor），用于指示您的电源是否充足（正常状态），或者是否存在电压问题（问题状态）。"}),`
`,(0,i.jsx)(r.p,{children:"如果检测到问题，请考虑升级为质量更高的电源，以便为您的 Raspberry Pi 型号提供稳定 5V 电压和足够的电流。"})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...n.R(),...e.components};return r?(0,i.jsx)(r,{...e,children:(0,i.jsx)(a,{...e})}):a(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Frpi_power.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2}],title:"Raspberry Pi Power Supply Checker",headingTitle:"Raspberry Pi Power Supply Checker",frontmatter:{title:"Raspberry Pi Power Supply Checker",ha_release:.116,ha_domain:"rpi_power",ha_category:["Boards & hardware interfaces","Monitoring"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@shenxn","@swetoast"],ha_platforms:["binary_sensor"],description:"关于如何在 Home Assistant 中集成 Raspberry Pi Power Supply Checker 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中集成 Raspberry Pi Power Supply Checker 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(r,{},{default:o})}}]);