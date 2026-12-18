"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["alg"],{PT4(e,s,t){t.N(s);var r=t.r("X1"),n=t.r("l");function i(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"the-things-network-cloud-storage",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#the-things-network-cloud-storage",children:"#"}),"The Things Network (Cloud Storage)"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"The Things Network (Cloud Storage)"})," 集成 集成会根据 ",(0,r.jsx)(s.a,{href:"https://www.thethingsnetwork.org/",rel:"noopener noreferrer",target:"_blank",children:"The Things Network"})," 存储的已解码数据字段创建传感器。"]}),`
`,(0,r.jsxs)(s.p,{children:["要通过 LoRaWAN 设备集成连接实时设备流量，请使用 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/thethingsnetwork_lorawan/index.html",children:"The Things Network"}),"。"]}),`
`,(0,r.jsx)(s.p,{children:"The Things Network 支持多种集成方式来提供数据："}),`





















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"The Things Network 集成"}),(0,r.jsx)(s.th,{children:"Home Assistant 平台"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.a,{href:"https://www.thethingsindustries.com/docs/integrations/mqtt",rel:"noopener noreferrer",target:"_blank",children:"MQTT"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.a,{href:"/home-assistant/integrations/mqtt.html",children:(0,r.jsx)(s.code,{children:"MQTT"})})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.a,{href:"https://www.thethingsindustries.com/docs/integrations/storage",rel:"noopener noreferrer",target:"_blank",children:"Storage"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.a,{href:"#setup",children:(0,r.jsx)(s.code,{children:"thethingsnetwork"})})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.a,{href:"https://www.thethingsindustries.com/docs/integrations/webhooks",rel:"noopener noreferrer",target:"_blank",children:"HTTP"})}),(0,r.jsx)(s.td,{})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"Home Assistant 目前支持以下设备类型："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"#prerequisites",children:"前提条件"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"#sensor",children:"传感器"})}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["访问 ",(0,r.jsx)(s.a,{href:"https://console.thethingsnetwork.org/",rel:"noopener noreferrer",target:"_blank",children:"The Things Network Console"})," 网站，使用您的 The Things Network 凭据登录，然后从 ",(0,r.jsx)(s.strong,{children:"Applications"})," 中选择您的应用程序。"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Application ID"})," 用于标识您的数据范围。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{src:"/home-assistant/images/integrations/thethingsnetwork/applications.png",alt:"Application overview"})}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"在集成菜单下，启用存储集成："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{src:"/home-assistant/images/integrations/thethingsnetwork/storage_integration.png",alt:"Storage Integration"})}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["确保您的设备已配置 ",(0,r.jsx)(s.a,{href:"https://www.thethingsindustries.com/docs/integrations/payload-formatters/",rel:"noopener noreferrer",target:"_blank",children:"Uplink Payload Formatter"}),"。"]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{src:"/home-assistant/images/integrations/thethingsnetwork/payload_formatters.png",alt:"Payload Formatters"})}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"您需要一个 API 密钥才能读取应用程序中的数据。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["所需的最低权限为 ",(0,r.jsx)(s.code,{children:"Read Application Traffic (uplink and downlink)"}),"。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{src:"/home-assistant/images/integrations/thethingsnetwork/apis_key.png",alt:"API keys"})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 The Things Network (Cloud Storage) hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=thethingsnetwork",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=thethingsnetwork",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"The Things Network (Cloud Storage)"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsxs)(s.p,{children:["The Things Network 解码的所有上行消息（包含 ",(0,r.jsx)(s.code,{children:"decoded_payload"})," 条目）都将由此集成处理。",(0,r.jsx)(s.code,{children:"decoded_payload"})," 中的每个字段都会被添加为一个 Home Assistant 传感器实体。"]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(i,{...e})}):i(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fthethingsnetwork.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"传感器",text:"传感器",depth:2}],title:"The Things Network (Cloud Storage)",headingTitle:"The Things Network (Cloud Storage)",frontmatter:{title:"The Things Network (Cloud Storage)",ha_release:.55,ha_domain:"thethingsnetwork",ha_integration_type:"hub",ha_category:["Wireless protocols","Web & data connectors"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@angelnu"],ha_platforms:["sensor"],description:"在 Home Assistant 中读取 The Things Network 存储的设备数据。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中读取 The Things Network 存储的设备数据。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},t.d(s,{},{default:h})}}]);