"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["05"],{Wu(e,s,r){r.N(s);var t=r.r("X1"),i=r.r("l");function n(e){let s={a:"a",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(s.h1,{id:"iskra",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#iskra",children:"#"}),"iskra"]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.a,{href:"https://www.iskra.eu/",rel:"noopener noreferrer",target:"_blank",children:"Iskra"})," 集成 集成允许您将 Iskra 电能表和电能质量分析仪连接到 Home Assistant。数据通过 Modbus TCP 或 Iskra Smart Gateway 的 REST API 进行轮询。"]}),`
`,(0,t.jsxs)(s.h2,{id:"支持的设备",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,t.jsx)(s.p,{children:"本集成支持 Iskra 的设备，请勿将其与 Iskraemeco 混淆，后者是另一家电能表制造商，通常被电力供应商用于计费目的。"}),`
`,(0,t.jsxs)(s.h3,{id:"电能表",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电能表",children:"#"}),"电能表"]}),`
`,(0,t.jsx)(s.p,{children:"大多数 Iskra 的 DIN 导轨安装式电能表支持通过 RS485 和 IR 的 Modbus RTU。要集成它们，您需要一个 Modbus TCP 网关或 Iskra 的 Smart Gateway："}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["Impact 系列（",(0,t.jsx)(s.a,{href:"https://www.iskra.eu/en/Iskra-Energy-meters/",rel:"noopener noreferrer",target:"_blank",children:"IE38XX / IE14XX"}),"）"]}),`
`,(0,t.jsxs)(s.li,{children:["WM 系列（",(0,t.jsx)(s.a,{href:"https://www.iskra.eu/en/Iskra-Energy-meters/",rel:"noopener noreferrer",target:"_blank",children:"WM3XX / WM1XX"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"电能质量分析仪",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电能质量分析仪",children:"#"}),"电能质量分析仪"]}),`
`,(0,t.jsx)(s.p,{children:"这些设备通常支持以太网连接，并使用 Modbus TCP 进行数据轮询："}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["iMT/MT 系列（",(0,t.jsx)(s.a,{href:"https://www.iskra.eu/en/NEW_SERIES_Universal_measuring_devices_/",rel:"noopener noreferrer",target:"_blank",children:"MTXXX / iMTXXX"}),"）"]}),`
`,(0,t.jsxs)(s.li,{children:["iMC/MC 系列（",(0,t.jsx)(s.a,{href:"https://www.iskra.eu/en/NEW_SERIES_Universal_measuring_devices_/",rel:"noopener noreferrer",target:"_blank",children:"MCXXX / iMCXXX"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"配置选项",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置选项",children:"#"}),"配置选项"]}),`
`,(0,t.jsx)(s.p,{children:"有两种方式可以在 Home Assistant 中配置您的设备："}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:(0,t.jsx)(s.a,{href:"#smart-gateway-with-rest-api",children:"使用带 REST API 的 Smart Gateway"})}),`
`,(0,t.jsx)(s.li,{children:(0,t.jsx)(s.a,{href:"#modbus-tcp-connection",children:"使用 Modbus TCP 连接"})}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"带-rest-api-的-smart-gateway",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#带-rest-api-的-smart-gateway",children:"#"}),"带 REST API 的 Smart Gateway"]}),`
`,(0,t.jsx)(s.p,{children:"如果您的设备支持通过 RS485/IR 的 Modbus RTU，您可以使用 Iskra 的 Smart Gateway 通过 REST API 连接它们："}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Smart Gateway"}),"：将您的设备连接到 Smart Gateway，并将设备添加到 Smart Gateway 的配置中。还建议为您的 Smart Gateway 设置静态 IP。"]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Home Assistant"}),"：添加 Iskra 集成，输入 Smart Gateway 的 ",(0,t.jsx)(s.strong,{children:"IP 地址"}),"，并在 Home Assistant 集成中选择 ",(0,t.jsx)(s.strong,{children:"RestAPI"})," 作为连接类型。如果需要身份验证，Home Assistant 会提示您输入 Smart Gateway 的",(0,t.jsx)(s.strong,{children:"凭据"}),"。在 Smart Gateway 上配置的所有设备将自动添加到您的 Home Assistant 中。"]}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"modbus-tcp-连接",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#modbus-tcp-连接",children:"#"}),"Modbus TCP 连接"]}),`
`,(0,t.jsx)(s.p,{children:"如果您的设备支持直接网络连接，例如 PQ 分析仪（通常是 iMC/MC 系列/iMT/MT 系列），您可以使用 Modbus TCP："}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"设备"}),"：使用 ",(0,t.jsx)(s.a,{href:"https://www.iskra.si/sl/Programska-oprema/MiQen/",rel:"noopener noreferrer",target:"_blank",children:"MiQen"})," 软件找到您的设备，并将其配置为使用静态 IP。"]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Home Assistant"}),"：添加 Iskra 集成，输入设备的 ",(0,t.jsx)(s.strong,{children:"IP 地址"}),"，并在 Home Assistant 集成中选择 ",(0,t.jsx)(s.strong,{children:"Modbus TCP"})," 作为连接类型。Home Assistant 会提示您输入设备的 Modbus TCP 端口和 Modbus 地址。"]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"配置",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,t.jsx)(s.p,{children:"要将 iskra hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,t.jsx)(s.p,{children:(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=iskra",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,t.jsxs)(s.details,{children:[`
`,(0,t.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,t.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:["转到 ",(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:[`在右下角，选择
`,(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=iskra",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:["搜索 ",(0,t.jsx)(s.strong,{children:"iskra"})," 并选择它。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"传感器",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,t.jsx)(s.p,{children:"本集成提供每个相位的功率、电流和电压的详细信息。数据每分钟更新一次。"}),`





















































































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"名称"}),(0,t.jsx)(s.th,{children:"单位"}),(0,t.jsx)(s.th,{children:"描述"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"total_active_power"}),(0,t.jsx)(s.td,{children:"W"}),(0,t.jsx)(s.td,{children:"总有功功率"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"total_reactive_power"}),(0,t.jsx)(s.td,{children:"var"}),(0,t.jsx)(s.td,{children:"总无功功率"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"total_apparent_power"}),(0,t.jsx)(s.td,{children:"VA"}),(0,t.jsx)(s.td,{children:"总视在功率"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"phase1_power"}),(0,t.jsx)(s.td,{children:"W"}),(0,t.jsx)(s.td,{children:"相位 1 有功功率"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"phase2_power"}),(0,t.jsx)(s.td,{children:"W"}),(0,t.jsx)(s.td,{children:"相位 2 有功功率"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"phase3_power"}),(0,t.jsx)(s.td,{children:"W"}),(0,t.jsx)(s.td,{children:"相位 3 有功功率"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"phase1_voltage"}),(0,t.jsx)(s.td,{children:"V"}),(0,t.jsx)(s.td,{children:"相位 1 电压"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"phase2_voltage"}),(0,t.jsx)(s.td,{children:"V"}),(0,t.jsx)(s.td,{children:"相位 2 电压"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"phase3_voltage"}),(0,t.jsx)(s.td,{children:"V"}),(0,t.jsx)(s.td,{children:"相位 3 电压"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"phase1_current"}),(0,t.jsx)(s.td,{children:"A"}),(0,t.jsx)(s.td,{children:"相位 1 电流"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"phase2_current"}),(0,t.jsx)(s.td,{children:"A"}),(0,t.jsx)(s.td,{children:"相位 2 电流"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"phase3_current"}),(0,t.jsx)(s.td,{children:"A"}),(0,t.jsx)(s.td,{children:"相位 3 电流"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"frequency"}),(0,t.jsx)(s.td,{children:"Hz"}),(0,t.jsx)(s.td,{children:"频率"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"non_resettable_counter_x"}),(0,t.jsx)(s.td,{children:"Wh/varh/VAh"}),(0,t.jsx)(s.td,{children:"按设备配置的不可重置电能计数器"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"resettable_counter_x"}),(0,t.jsx)(s.td,{children:"Wh/varh/VAh"}),(0,t.jsx)(s.td,{children:"按设备配置的可重置电能计数器"})]})]})]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,t.jsx)(s,{...e,children:(0,t.jsx)(n,{...e})}):n(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fiskra.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"电能表",text:"电能表",depth:3},{id:"电能质量分析仪",text:"电能质量分析仪",depth:3},{id:"配置选项",text:"配置选项",depth:2},{id:"带-rest-api-的-smart-gateway",text:"带 REST API 的 Smart Gateway",depth:3},{id:"modbus-tcp-连接",text:"Modbus TCP 连接",depth:3},{id:"配置",text:"配置",depth:2},{id:"传感器",text:"传感器",depth:2}],title:"iskra",headingTitle:"iskra",frontmatter:{title:"iskra",ha_release:2024.1,ha_domain:"iskra",ha_integration_type:"hub",ha_category:["Meters & monitoring"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@iskramis"],ha_platforms:["sensor"],description:"将 Iskra 电能表连接到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Iskra 电能表连接到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);