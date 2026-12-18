"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["dri"],{aJA(e,r,s){s.N(r);var i=s.r("X1"),t=s.r("l"),n=s.r("A");function a(e){let r={a:"a",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...t.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(r.h1,{id:"eufylife",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#eufylife",children:"#"}),"EufyLife"]}),`
`,(0,i.jsxs)(r.p,{children:[(0,i.jsx)(r.strong,{children:"EufyLife"})," 集成 集成允许您将 Eufy 智能体重秤与 Home Assistant 集成。"]}),`
`,(0,i.jsxs)(r.h2,{id:"支持的设备",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"https://service.eufy.com/product-description/a085g000000Nm5FAAS",rel:"noopener noreferrer",target:"_blank",children:"Smart Scale (T9140)"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"https://service.eufy.com/product-description/a08J1000000XqjzIAC",rel:"noopener noreferrer",target:"_blank",children:"Smart Scale A1 (T9120)"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"https://service.eufy.com/product-description/a085g000000NxQJAA0",rel:"noopener noreferrer",target:"_blank",children:"Smart Scale C1 (T9146)"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"https://service.eufy.com/product-description/a08J1000000XnJ9IAK/",rel:"noopener noreferrer",target:"_blank",children:"Smart Scale C20 (T9130)"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"https://service.eufy.com/product-description/a085g000000NxQIAA0",rel:"noopener noreferrer",target:"_blank",children:"Smart Scale P1 (T9147)"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"https://service.eufy.com/product-description/a085g000004wnz4AAA",rel:"noopener noreferrer",target:"_blank",children:"Smart Scale P2 (T9148)"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"https://service.eufy.com/product-description/a085g000004wpGjAAI",rel:"noopener noreferrer",target:"_blank",children:"Smart Scale P2 Pro (T9149)"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"https://service.eufy.com/product-description/a085g000004zMopAAE",rel:"noopener noreferrer",target:"_blank",children:"Smart Scale P3 (T9150)"})}),`
`]}),`
`,(0,i.jsx)(n.P,{type:"note",title:"Note",children:(0,i.jsx)(r.p,{children:`
此集成不支持 P2、P2 Pro 和 P3 的 Wi-Fi 功能。它只能通过蓝牙连接到您的智能体重秤。`})}),`
`,(0,i.jsxs)(r.h2,{id:"功能",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#功能",children:"#"}),"功能"]}),`
`,(0,i.jsx)(r.p,{children:"所有智能体重秤型号都提供一个重量传感器实体（entity）和一个实时重量传感器实体。实时重量实体在体重秤进行重量测量时会实时更新。重量实体仅在体重秤完成重量测量后才会更新为最终重量值。"}),`
`,(0,i.jsx)(r.p,{children:"Smart Scale P2 Pro 还提供一个心率传感器实体，用于显示体重秤最近一次测量的心率。"}),`
`,(0,i.jsxs)(r.p,{children:["一旦 ",(0,i.jsx)(r.a,{href:"/home-assistant/integrations/bluetooth.html",children:"Bluetooth"})," 集成启用并正常工作，EufyLife 集成将自动发现设备。或者，您可以按照以下步骤手动添加集成。"]}),`
`,(0,i.jsxs)(r.h2,{id:"配置",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(r.p,{children:"要将 EufyLife device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=eufylife_ble",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=eufylife_ble",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["搜索 ",(0,i.jsx)(r.strong,{children:"EufyLife"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...t.R(),...e.components};return r?(0,i.jsx)(r,{...e,children:(0,i.jsx)(a,{...e})}):a(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Feufylife_ble.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"功能",text:"功能",depth:2},{id:"配置",text:"配置",depth:2}],title:"EufyLife",headingTitle:"EufyLife",frontmatter:{title:"EufyLife",ha_release:2023.2,ha_domain:"eufylife_ble",ha_integration_type:"device",ha_category:["Health & wellbeing"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@bdr99"],ha_platforms:["sensor"],description:"有关如何将您的 EufyLife 蓝牙设备与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何将您的 EufyLife 蓝牙设备与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(r,{},{default:l})}}]);