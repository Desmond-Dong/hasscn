"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["c8"],{rMM(e,s,t){t.N(s);var i=t.r("X1"),r=t.r("l"),n=t.r("A");function l(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"airzone-cloud",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#airzone-cloud",children:"#"}),"Airzone Cloud"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成与 ",(0,i.jsx)(s.a,{href:"https://www.airzone.es/en/",rel:"noopener noreferrer",target:"_blank",children:"Airzone 设备"}),"的 Cloud API 交互。"]}),`
`,(0,i.jsxs)(n.P,{type:"important",title:"Important",children:[(0,i.jsxs)(s.p,{children:[`
Airzone 对从家庭外部控制某些设备收取订阅费用。本地控制仍然免费。当 Home Assistant 与您的 Airzone 设备处于同一网络时，此集成无需订阅即可工作。哪些设备需要订阅取决于您的设备。详情请参阅 `,(0,i.jsx)(s.a,{href:"https://support.airzonecontrol.com/aa/en/faqs/wird-sich-die-integration-mit-drittanbietersystemen-alexa-google-home-knx-bacnet-modbus-usw-mit-dem-neuen-modell-andern/",rel:"noopener noreferrer",target:"_blank",children:"Airzone 支持"}),"。"]}),(0,i.jsxs)(s.p,{children:["如果您的设备支持本地 API，您也可以使用 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/airzone/index.html",children:"Airzone"})," 集成，它不使用云端。"]})]}),`
`,(0,i.jsx)(s.p,{children:"Airzone 设备有两种主要类型："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"https://www.airzonecontrol.com/aa/en/control-solutions/aidoo/wi-fi/",rel:"noopener noreferrer",target:"_blank",children:"Aidoo"})," / ",(0,i.jsx)(s.a,{href:"https://www.airzonecontrol.com/aa/en/control-solutions/aidoo/pro/",rel:"noopener noreferrer",target:"_blank",children:"Aidoo Pro"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"https://www.airzonecontrol.com/aa/en/control-solutions/easyzone/",rel:"noopener noreferrer",target:"_blank",children:"Easyzone（美国）"})," / ",(0,i.jsx)(s.a,{href:"https://www.airzonecontrol.com/ib/es/soluciones-de-control/flexa/",rel:"noopener noreferrer",target:"_blank",children:"Flexa（欧洲）"})]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"aidoo--aidoo-pro",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#aidoo--aidoo-pro",children:"#"}),"Aidoo / Aidoo Pro"]}),`
`,(0,i.jsx)(s.p,{children:"这些设备是 Wi-Fi 控制器，通常连接到单个分体式空调系统。"}),`
`,(0,i.jsxs)(s.h2,{id:"easyzone美国-flexa欧洲",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#easyzone美国-flexa欧洲",children:"#"}),"Easyzone（美国）/ Flexa（欧洲）"]}),`
`,(0,i.jsx)(s.p,{children:"这些设备连接到管道式空调、电动风口以及每个房间（区域）的独立恒温器。因此，通过单个管道式空调系统，用户可以开关空调，并在每个房间设置不同的期望温度。"}),`
`,(0,i.jsxs)(s.p,{children:["典型的 Airzone HVAC 系统由一个父设备和多个子设备组成。",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/climate/index.html#action-set-hvac-mode",children:"HVAC 模式"}),"只能在父设备上更改。在子设备上，您只能启用或禁用 HVAC，并调整该特定设备的期望温度。"]}),`
`,(0,i.jsxs)(s.p,{children:["请注意，多个 HVAC 系统可以连接到同一个 Airzone Web 服务器。在这种情况下，每个 HVAC 系统将有一个",(0,i.jsx)(s.em,{children:"父区域"}),"，并且每个 HVAC 系统还可能有",(0,i.jsx)(s.em,{children:"子区域"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Airzone Cloud hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=airzone_cloud",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=airzone_cloud",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Airzone Cloud"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Username"})}),"：Cloud API 用户名"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Password"})}),"：Cloud API 密码"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"二元传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二元传感器",children:"#"}),"二元传感器"]}),`
`,(0,i.jsxs)(s.p,{children:["对于每个 Airzone 系统（HVAC 机器），将创建以下",(0,i.jsx)(s.em,{children:"二元传感器"}),"："]}),`













`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{style:{textAlign:"left"},children:"条件"}),(0,i.jsx)(s.th,{style:{textAlign:"left"},children:"描述"})]})}),(0,i.jsx)(s.tbody,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{style:{textAlign:"left"},children:"problems"}),(0,i.jsx)(s.td,{style:{textAlign:"left"},children:"指示当前系统存在错误或警告。"})]})})]}),`
`,(0,i.jsxs)(s.p,{children:["对于每个 Airzone 区域（恒温器），将创建以下",(0,i.jsx)(s.em,{children:"二元传感器"}),"："]}),`

















`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{style:{textAlign:"left"},children:"条件"}),(0,i.jsx)(s.th,{style:{textAlign:"left"},children:"描述"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{style:{textAlign:"left"},children:"air_quality_active"}),(0,i.jsx)(s.td,{style:{textAlign:"left"},children:"指示空气质量控制正在运行。"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{style:{textAlign:"left"},children:"problems"}),(0,i.jsx)(s.td,{style:{textAlign:"left"},children:"指示当前区域存在错误或警告。"})]})]})]}),`
`,(0,i.jsxs)(s.h2,{id:"climate",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#climate",children:"#"}),"Climate"]}),`
`,(0,i.jsx)(s.p,{children:"对于每个 Airzone Aidoo（HVAC Wi-Fi 控制器），将创建一个 climate 实体。"}),`
`,(0,i.jsx)(s.p,{children:"对于每个 Airzone 区域（恒温器），将创建一个 climate 实体。"}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsxs)(s.strong,{children:["HVAC 模式只能在",(0,i.jsx)(s.em,{children:"父区域"}),"上更改。"]})}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.em,{children:"子区域"}),"只能启用/禁用相应",(0,i.jsx)(s.em,{children:"父区域"}),"上选择的当前 HVAC 模式。尝试在",(0,i.jsx)(s.em,{children:"子区域"}),"上更改 HVAC 模式将导致 Home Assistant 报错。"]}),`
`,(0,i.jsxs)(s.h2,{id:"select",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#select",children:"#"}),"Select"]}),`
`,(0,i.jsxs)(s.p,{children:["对于每个 Airzone 区域（恒温器），将创建以下",(0,i.jsx)(s.em,{children:"选择器"}),"："]}),`













`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{style:{textAlign:"left"},children:"条件"}),(0,i.jsx)(s.th,{style:{textAlign:"left"},children:"描述"})]})}),(0,i.jsx)(s.tbody,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{style:{textAlign:"left"},children:"air_quality"}),(0,i.jsx)(s.td,{style:{textAlign:"left"},children:"选择所需的空气质量工作模式。"})]})})]}),`
`,(0,i.jsxs)(s.h2,{id:"传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsxs)(s.p,{children:["对于每个 Airzone Aidoo（HVAC Wi-Fi 控制器），将创建以下",(0,i.jsx)(s.em,{children:"传感器"}),"："]}),`













`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{style:{textAlign:"left"},children:"条件"}),(0,i.jsx)(s.th,{style:{textAlign:"left"},children:"描述"})]})}),(0,i.jsx)(s.tbody,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{style:{textAlign:"left"},children:"temperature"}),(0,i.jsx)(s.td,{style:{textAlign:"left"},children:"测量 HVAC 恒温器的温度。"})]})})]}),`
`,(0,i.jsxs)(s.p,{children:["对于每个 Airzone 区域（恒温器），将创建以下",(0,i.jsx)(s.em,{children:"传感器"}),"："]}),`

































`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{style:{textAlign:"left"},children:"条件"}),(0,i.jsx)(s.th,{style:{textAlign:"left"},children:"描述"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{style:{textAlign:"left"},children:"air_quality_index"}),(0,i.jsx)(s.td,{style:{textAlign:"left"},children:"指示当前区域的空气质量指数。"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{style:{textAlign:"left"},children:"humidity"}),(0,i.jsx)(s.td,{style:{textAlign:"left"},children:"测量当前区域的相对湿度。"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{style:{textAlign:"left"},children:"pm1"}),(0,i.jsx)(s.td,{style:{textAlign:"left"},children:"直径小于 1 µm 的颗粒物浓度。"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{style:{textAlign:"left"},children:"pm2_5"}),(0,i.jsx)(s.td,{style:{textAlign:"left"},children:"直径小于 2.5 µm 的颗粒物浓度。"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{style:{textAlign:"left"},children:"pm10"}),(0,i.jsx)(s.td,{style:{textAlign:"left"},children:"直径小于 10 µm 的颗粒物浓度。"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{style:{textAlign:"left"},children:"temperature"}),(0,i.jsx)(s.td,{style:{textAlign:"left"},children:"测量当前区域的温度。"})]})]})]}),`
`,(0,i.jsxs)(s.p,{children:["对于每个 Airzone WebServer（HVAC Wi-Fi 控制器），将创建以下",(0,i.jsx)(s.em,{children:"传感器"}),"："]}),`













`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{style:{textAlign:"left"},children:"条件"}),(0,i.jsx)(s.th,{style:{textAlign:"left"},children:"描述"})]})}),(0,i.jsx)(s.tbody,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{style:{textAlign:"left"},children:"rssi"}),(0,i.jsx)(s.td,{style:{textAlign:"left"},children:"Wi-Fi RSSI。"})]})})]}),`
`,(0,i.jsxs)(s.h2,{id:"switch",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#switch",children:"#"}),"Switch"]}),`
`,(0,i.jsx)(s.p,{children:"对于每个 Airzone 区域（恒温器），将创建一个 switch 实体，用于打开或关闭恒温器（不更改 HVAC 模式）。"}),`
`,(0,i.jsxs)(s.h2,{id:"热水器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#热水器",children:"#"}),"热水器"]}),`
`,(0,i.jsxs)(s.p,{children:["对于每个支持的 Airzone 设备，将创建一个",(0,i.jsx)(s.em,{children:"热水器实体"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"设置失败并出现 402 Payment Required 错误"}),`
`,(0,i.jsxs)(s.h3,{id:"症状402-payment-required",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状402-payment-required",children:"#"}),'症状："402 Payment Required"']}),`
`,(0,i.jsxs)(s.p,{children:["集成无法连接到 Airzone Cloud API，并报告 HTTP ",(0,i.jsx)(s.code,{children:"402 Payment Required"})," 错误。"]}),`
`,(0,i.jsxs)(s.h3,{id:"描述",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"在没有订阅的情况下，只有当 Home Assistant 和 Airzone 设备处于同一网络时，Airzone 才允许使用此集成。如果您的网络使用 IPv6，Airzone Cloud API 可能无法识别它们处于同一网络，从而返回此错误。"}),`
`,(0,i.jsxs)(s.h3,{id:"解决方案",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方案",children:"#"}),"解决方案"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"确保 Home Assistant 和 Airzone 设备处于同一网络。"}),`
`,(0,i.jsxs)(s.li,{children:["如果您的网络使用 IPv6，请让 Home Assistant 通过 IPv4 连接到 ",(0,i.jsx)(s.code,{children:"m.airzonecloud.com"}),"，例如在路由器中设置一条 DNS 规则，使该主机名不返回 IPv6 地址。不要在 Home Assistant 主机上关闭 IPv6，因为其他集成（如 Matter）需要它。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果您的设备支持本地 API，请改用 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/airzone/index.html",children:"Airzone"})," 集成。"]}),`
`,(0,i.jsx)(s.li,{children:"如果错误仍然存在，请联系 Airzone 支持以检查您的订阅。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
`,(0,i.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(s.strong,{children:"删除"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"设备"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"集线器"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"服务"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["要确认，请选择",(0,i.jsx)(s.strong,{children:"删除"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(s.strong,{children:"移除"}),"或",(0,i.jsx)(s.strong,{children:"保留"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(l,{...e})}):l(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fairzone_cloud.md"]={toc:[{id:"aidoo--aidoo-pro",text:"Aidoo / Aidoo Pro",depth:2},{id:"easyzone美国-flexa欧洲",text:"Easyzone（美国）/ Flexa（欧洲）",depth:2},{id:"配置",text:"配置",depth:2},{id:"二元传感器",text:"二元传感器",depth:2},{id:"climate",text:"Climate",depth:2},{id:"select",text:"Select",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"switch",text:"Switch",depth:2},{id:"热水器",text:"热水器",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"症状402-payment-required",text:'症状："402 Payment Required"',depth:3},{id:"描述",text:"描述",depth:3},{id:"解决方案",text:"解决方案",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Airzone Cloud",headingTitle:"Airzone Cloud",frontmatter:{title:"Airzone Cloud",ha_release:2023.6,ha_domain:"airzone_cloud",ha_integration_type:"hub",ha_category:["Heat pumps & air conditioning"],ha_iot_class:"Cloud Push",ha_config_flow:!0,ha_codeowners:["@Noltari"],ha_platforms:["binary_sensor","climate","diagnostics","select","sensor","switch","water_heater"],description:"有关如何在 Home Assistant 中集成 Airzone Cloud 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何在 Home Assistant 中集成 Airzone Cloud 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},t.d(s,{},{default:d})}}]);