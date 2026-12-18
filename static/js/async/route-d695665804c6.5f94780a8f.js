"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["gwx"],{uL(e,s,n){n.N(s);var r=n.r("X1"),i=n.r("l");function t(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"energenie-power-sockets",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#energenie-power-sockets",children:"#"}),"Energenie Power Sockets"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Energenie Power-Sockets"})," 集成 允许您将 ",(0,r.jsx)(s.a,{href:"https://energenie.com/item.aspx?id=7556&lang=de",rel:"noopener noreferrer",target:"_blank",children:"Energenie USB Power-Sockets"})," 添加到您的 Home Assistant 设置中。"]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Energenie Power Sockets device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=energenie_power_sockets",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=energenie_power_sockets",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Energenie Power Sockets"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"故障排除",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsx)(s.p,{children:"如果您运行的是 Home Assistant Container 安装：根据您的系统配置，可能需要通过创建 udev 规则来授予 USB 设备明确的用户访问权限。"}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"创建 udev 规则"}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["通过调用 ",(0,r.jsx)(s.code,{children:"lsusb"})," 查找 USB 设备的 ",(0,r.jsx)(s.em,{children:"vendor_id"})," 和 ",(0,r.jsx)(s.em,{children:"product_id"}),"："]}),`
`]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"lsusb"})}),`
`,(0,r.jsx)(s.span,{className:"line"}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"#e.g.: Bus 001 Device 005: ID 04b4:fd15 Cypress Semiconductor Corp. Energenie EG-PMS2"})})]})})}),`
`,(0,r.jsxs)(s.ol,{start:"2",children:[`
`,(0,r.jsx)(s.li,{children:"通过调用以下命令创建 udev 规则："}),`
`]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"sudo"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" echo"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' \'SUBSYSTEM=="usb", ATTR{idVendor}=="04b4", ATTR{idProduct}=="fd15", MODE="0666"\''}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" /lib/udev/rules.d/60-energenie-usb.rules"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"sudo"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" udevadm"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" control"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --reload-rules"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"sudo"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" udevadm"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" trigger"})]})]})})}),`
`]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fenergenie_power_sockets.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"故障排除",text:"故障排除",depth:2}],title:"Energenie Power Sockets",headingTitle:"Energenie Power Sockets",frontmatter:{title:"Energenie Power Sockets",ha_release:2024.5,ha_domain:"energenie_power_sockets",ha_integration_type:"device",ha_category:["Plugs & switches"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@gnumpi"],ha_platforms:["switch"],description:"将 Energenie Power-Strip 开关集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Energenie Power-Strip 开关集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:o})}}]);