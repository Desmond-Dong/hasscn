"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ws"],{HeU(e,s,r){r.N(s);var n=r.r("X1"),t=r.r("l");function i(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...t.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"deluge",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#deluge",children:"#"}),"Deluge"]}),`
`,(0,n.jsx)(s.p,{children:"目前 Home Assistant 中支持以下设备类型："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#sensor",children:"传感器"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#switch",children:"开关"})}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsx)(s.p,{children:"要使用此集成，你需要执行以下操作："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"在 Deluge 设置中启用以下选项：守护进程 > 允许远程连接"}),`
`,(0,n.jsxs)(s.li,{children:["设置完成后，守护进程有一个名为 localclient 的账户。请参阅",(0,n.jsx)(s.a,{href:"https://dev.deluge-torrent.org/wiki/UserGuide/Authentication",rel:"noopener noreferrer",target:"_blank",children:"此处"}),"以获取本地客户端的密码，或在认证文件中添加一行你自己的用户名和密码。使用其中的一组凭据来验证集成与守护进程的连接。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Deluge service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=deluge",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["转到 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[`在右下角，选择
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=deluge",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Deluge"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"deluge"})," 平台允许你在 Home Assistant 内使用 ",(0,n.jsx)(s.a,{href:"https://deluge-torrent.org/",rel:"noopener noreferrer",target:"_blank",children:"Deluge"})," 监控你的下载，并基于这些信息设置自动化。"]}),`
`,(0,n.jsxs)(s.h2,{id:"开关",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"deluge"})," 开关平台允许你在 Home Assistant 内控制你的 ",(0,n.jsx)(s.a,{href:"https://deluge-torrent.org/",rel:"noopener noreferrer",target:"_blank",children:"Deluge"})," 客户端。该平台使你可以将所有种子切换为暂停，然后再将它们全部取消暂停。"]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(i,{...e})}):i(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fdeluge.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"开关",text:"开关",depth:2}],title:"Deluge",headingTitle:"Deluge",frontmatter:{title:"Deluge",ha_release:.57,ha_domain:"deluge",ha_integration_type:"service",ha_category:["NAS & servers"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@tkdrob"],ha_platforms:["sensor","switch"],description:"如何在 Home Assistant 中集成 Deluge 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何在 Home Assistant 中集成 Deluge 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);