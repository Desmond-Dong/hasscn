"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["z"],{bLMP(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"volkszaehler",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#volkszaehler",children:"#"}),"Volkszaehler"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Volkszaehler"})," 集成 会使用由 ",(0,n.jsx)(s.a,{href:"https://wiki.volkszaehler.org/",rel:"noopener noreferrer",target:"_blank",children:"Volkszaehler"})," API 提供的系统信息。"]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Volkszaehler device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=volkszaehler",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=volkszaehler",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Volkszaehler"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"以下配置选项可用："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Host"})}),"：Volkszaehler 服务器的 IP 地址或主机名。例如，",(0,n.jsx)(s.code,{children:"192.168.1.100"})," 或 ",(0,n.jsx)(s.code,{children:"volkszaehler.local"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Port"})}),"：Volkszaehler 服务器的端口号。默认为 ",(0,n.jsx)(s.code,{children:"80"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"UUID"})}),"：要监控的通道的 UUID。在 Volkszaehler Web 界面中，选择通道旁边的“信息”图标即可找到它。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Use middleware.php"})}),"：默认启用。如果您的 Volkszaehler 端点 URL 中不包含 ",(0,n.jsx)(s.code,{children:"middleware.php"}),"（例如某些 Docker 安装或自定义端点），请将其关闭。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["每个通道都会添加平均功率、消耗量、最大功率和最小功率的传感器。要监控其他通道，请选择 ",(0,n.jsx)(s.strong,{children:"添加通道"}),"，将其添加为 Volkszaehler 集成的子条目。"]}),`
`,(0,n.jsxs)(s.h2,{id:"从-yaml-配置迁移",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-yaml-配置迁移",children:"#"}),"从 YAML 配置迁移"]}),`
`,(0,n.jsxs)(s.p,{children:["如果您之前在 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 中配置过此集成，Home Assistant 启动时会自动导入该配置。系统会创建一个修复问题，提醒您 YAML 配置已被弃用。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"monitored_conditions"})," 设置不会被导入。配置流程会为每个通道创建全部四个传感器。"]}),`
`,(0,n.jsxs)(s.p,{children:["导入完成后，请从 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 中移除 Volkszaehler 传感器配置，并重启 Home Assistant。"]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(l,{...e})}):l(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fvolkszaehler.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"从-yaml-配置迁移",text:"从 YAML 配置迁移",depth:2}],title:"Volkszaehler",headingTitle:"Volkszaehler",frontmatter:{title:"Volkszaehler",ha_release:.78,ha_domain:"volkszaehler",ha_integration_type:"device",ha_category:["Meters & monitoring"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@StefanSchoof"],ha_platforms:["sensor"],description:"有关如何将 Volkszaehler 传感器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何将 Volkszaehler 传感器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);