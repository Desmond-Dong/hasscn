"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["4yq"],{EW1(e,s,r){r.N(s);var i=r.r("X1"),t=r.r("l");function n(e){let s={a:"a",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...t.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"livisi-smart-home",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#livisi-smart-home",children:"#"}),"LIVISI Smart Home"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"LIVISI Smart Home"})," 集成 允许您将 LIVISI Smart Home Controller（SHC）连接到 Home Assistant。SHC 可以控制连接到它的 RWE/innogy 兼容设备。"]}),`
`,(0,i.jsx)(s.p,{children:"目前该集成（integration）支持以下设备："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"室内智能插座（Indoor Smart Plug，PSS）"}),`
`,(0,i.jsx)(s.li,{children:"嵌入式开关（Inwall Switch，ISSx）"}),`
`,(0,i.jsx)(s.li,{children:"室外智能插座（Outdoor Smart Plug，PSSO）"}),`
`,(0,i.jsx)(s.li,{children:"房间供暖控制（Room Heating Control，VRCC），包括对物理供暖设备的支持，例如散热器恒温器（Radiator Thermostat，RSTx）、房间恒温器（Room Thermostat，WRT）或地暖控制（Floor Heating Control，FSC8）"}),`
`,(0,i.jsx)(s.li,{children:"墙壁开关（Wall Switches，ISS、ISS2）"}),`
`,(0,i.jsx)(s.li,{children:"门窗传感器（Window-Door Sensor，WDS）"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsx)(s.p,{children:"此集成仅与 LIVISI SmartHome 的本地版本通信。"}),`
`,(0,i.jsxs)(s.p,{children:["要激活本地 SmartHome 功能，请使用 LIVISI App，前往 ",(0,i.jsx)(s.strong,{children:"Settings"}),"（设置）>> ",(0,i.jsx)(s.strong,{children:"General Settings"}),"（常规设置）>> ",(0,i.jsx)(s.strong,{children:"Local SmartHome"}),"（本地 SmartHome），然后点击 ",(0,i.jsx)(s.strong,{children:"Activate"}),"（激活）。"]}),`
`,(0,i.jsxs)(s.p,{children:["更多信息请访问 ",(0,i.jsx)(s.a,{href:"https://community.livisi.de",rel:"noopener noreferrer",target:"_blank",children:"LIVISI Community"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 LIVISI Smart Home hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=livisi",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["转到 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[`在右下角，选择
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=livisi",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"LIVISI Smart Home"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"额外配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#额外配置",children:"#"}),"额外配置"]}),`
`,(0,i.jsx)(s.p,{children:"当前集成无法自动发现您的 SHC，需要手动配置。您需要提供控制器的 IP 地址和本地密码。"}),`
`,(0,i.jsxs)(s.h2,{id:"设备发现",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备发现",children:"#"}),"设备发现"]}),`
`,(0,i.jsx)(s.p,{children:"所有设备都会被集成自动发现并纳入。如果您在 LIVISI SmartHome 中添加了新设备，该设备将在几分钟后自动出现在 Home Assistant 中。"})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(n,{...e})}):n(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Flivisi.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"额外配置",text:"额外配置",depth:3},{id:"设备发现",text:"设备发现",depth:2}],title:"LIVISI Smart Home",headingTitle:"LIVISI Smart Home",frontmatter:{title:"LIVISI Smart Home",ha_release:2022.12,ha_domain:"livisi",ha_integration_type:"hub",ha_category:["Smart home hubs"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@StefanIacobLivisi","@planbnet"],ha_platforms:["binary_sensor","climate","switch"],description:"访问并控制您的 LIVISI Smart Home Controller（SHC）及其连接的 RWE/innogy 设备。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"访问并控制您的 LIVISI Smart Home Controller（SHC）及其连接的 RWE/innogy 设备。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);