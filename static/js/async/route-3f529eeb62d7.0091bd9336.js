"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ga"],{Bow(e,t,s){s.N(t);var i=s.r("X1"),l=s.r("l");function n(e){let t={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...l.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(t.h1,{id:"airzone",children:[(0,i.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#airzone",children:"#"}),"Airzone"]}),`
`,(0,i.jsxs)(t.p,{children:["此集成与 ",(0,i.jsx)(t.a,{href:"https://www.airzone.es/en/",rel:"noopener noreferrer",target:"_blank",children:"Airzone HVAC 分区系统"}),"的本地 API 进行交互。"]}),`
`,(0,i.jsxs)(t.p,{children:["典型的 Airzone 设备每个 HVAC 系统都有一个",(0,i.jsx)(t.em,{children:"父区域"}),"（主温控器），这是唯一可以更改 HVAC 模式的区域。其余的是",(0,i.jsx)(t.em,{children:"子区域"}),"，它们只能启用或禁用 HVAC，并调整该特定区域的目标温度。"]}),`
`,(0,i.jsxs)(t.p,{children:["请注意，多个 HVAC 系统可以连接到同一个 Airzone WebServer。在这种情况下，每个 HVAC 系统都会有一个",(0,i.jsx)(t.em,{children:"父区域"}),"，并且每个 HVAC 系统也可能有",(0,i.jsx)(t.em,{children:"子区域"}),"。"]}),`
`,(0,i.jsxs)(t.h2,{id:"配置",children:[(0,i.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(t.p,{children:"要将 Airzone hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(t.p,{children:(0,i.jsx)(t.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=airzone",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(t.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(t.details,{children:[`
`,(0,i.jsx)(t.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(t.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(t.ul,{children:[`
`,(0,i.jsxs)(t.li,{children:[`
`,(0,i.jsx)(t.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(t.li,{children:[`
`,(0,i.jsxs)(t.p,{children:["转到 ",(0,i.jsx)(t.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(t.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(t.li,{children:[`
`,(0,i.jsxs)(t.p,{children:[`在右下角，选择
`,(0,i.jsx)(t.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=airzone",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(t.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(t.li,{children:[`
`,(0,i.jsxs)(t.p,{children:["搜索 ",(0,i.jsx)(t.strong,{children:"Airzone"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(t.li,{children:[`
`,(0,i.jsx)(t.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(t.ul,{children:[`
`,(0,i.jsxs)(t.li,{children:[(0,i.jsx)(t.strong,{children:(0,i.jsx)(t.code,{children:"Host"})}),"：网络 IP 地址"]}),`
`,(0,i.jsxs)(t.li,{children:[(0,i.jsx)(t.strong,{children:(0,i.jsx)(t.code,{children:"Port"})}),"：网络端口"]}),`
`,(0,i.jsxs)(t.li,{children:[(0,i.jsx)(t.strong,{children:(0,i.jsx)(t.code,{children:"ID"})}),"：Airzone 系统 ID（仅当您的设备不支持系统 ID 0 时才需要）"]}),`
`]}),`
`,(0,i.jsxs)(t.h2,{id:"mqtt-更新",children:[(0,i.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mqtt-更新",children:"#"}),"MQTT 更新"]}),`
`,(0,i.jsxs)(t.p,{children:["Airzone 在兼容的 Airzone WebServer 上支持可选的 MQTT 更新。要启用它们，请将 Airzone WebServer 配置为连接到 MQTT 代理，并在 Home Assistant 中设置 ",(0,i.jsx)(t.a,{href:"/home-assistant/integrations/mqtt/index.html",children:"MQTT 集成"})," 以使用相同的代理。"]}),`
`,(0,i.jsxs)(t.p,{children:["要为现有的 Airzone 集成配置 MQTT 更新，请转到 ",(0,i.jsx)(t.strong,{children:"设置"})," > ",(0,i.jsx)(t.strong,{children:"设备与服务"}),"，选择 ",(0,i.jsx)(t.strong,{children:"Airzone"}),"，然后打开该集成的选项。输入在 Airzone WebServer 上配置的 ",(0,i.jsx)(t.strong,{children:"MQTT 主题前缀"}),"。"]}),`
`,(0,i.jsx)(t.p,{children:"将 MQTT 主题前缀留空以禁用 MQTT 更新。即使启用了 MQTT，该集成也会继续轮询 Airzone HTTP API，因为 MQTT API 仅提供部分设备和属性的更新。"}),`
`,(0,i.jsxs)(t.h2,{id:"二进制传感器",children:[(0,i.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,i.jsxs)(t.p,{children:["对于每个 Airzone 系统（HVAC 设备），会创建以下",(0,i.jsx)(t.em,{children:"二进制传感器"}),"："]}),`













`,(0,i.jsxs)(t.table,{children:[(0,i.jsx)(t.thead,{children:(0,i.jsxs)(t.tr,{children:[(0,i.jsx)(t.th,{style:{textAlign:"left"},children:"条件"}),(0,i.jsx)(t.th,{style:{textAlign:"left"},children:"描述"})]})}),(0,i.jsx)(t.tbody,{children:(0,i.jsxs)(t.tr,{children:[(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"problems"}),(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"系统有错误或警告。"})]})})]}),`
`,(0,i.jsxs)(t.p,{children:["对于 Airzone WebServer，会创建以下",(0,i.jsx)(t.em,{children:"二进制传感器"}),"："]}),`













`,(0,i.jsxs)(t.table,{children:[(0,i.jsx)(t.thead,{children:(0,i.jsxs)(t.tr,{children:[(0,i.jsx)(t.th,{style:{textAlign:"left"},children:"条件"}),(0,i.jsx)(t.th,{style:{textAlign:"left"},children:"描述"})]})}),(0,i.jsx)(t.tbody,{children:(0,i.jsxs)(t.tr,{children:[(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"cloud_connected"}),(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"WebServer 已连接到 Airzone Cloud。诊断传感器。"})]})})]}),`
`,(0,i.jsxs)(t.p,{children:["对于每个 Airzone 区域（温控器），会创建以下",(0,i.jsx)(t.em,{children:"二进制传感器"}),"："]}),`

































`,(0,i.jsxs)(t.table,{children:[(0,i.jsx)(t.thead,{children:(0,i.jsxs)(t.tr,{children:[(0,i.jsx)(t.th,{style:{textAlign:"left"},children:"条件"}),(0,i.jsx)(t.th,{style:{textAlign:"left"},children:"描述"})]})}),(0,i.jsxs)(t.tbody,{children:[(0,i.jsxs)(t.tr,{children:[(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"air_demand"}),(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"HVAC 正在运行。"})]}),(0,i.jsxs)(t.tr,{children:[(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"battery_low"}),(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"温控器电池警告。"})]}),(0,i.jsxs)(t.tr,{children:[(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"cold_demand"}),(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"制冷正在运行。"})]}),(0,i.jsxs)(t.tr,{children:[(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"floor_demand"}),(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"地暖正在运行。"})]}),(0,i.jsxs)(t.tr,{children:[(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"heat_demand"}),(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"制热正在运行。"})]}),(0,i.jsxs)(t.tr,{children:[(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"problems"}),(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"区域有错误或警告。"})]})]})]}),`
`,(0,i.jsxs)(t.h2,{id:"气候",children:[(0,i.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#气候",children:"#"}),"气候"]}),`
`,(0,i.jsxs)(t.p,{children:["对于每个 Airzone 区域（温控器），会创建一个",(0,i.jsx)(t.em,{children:"气候实体"}),"。"]}),`
`,(0,i.jsx)(t.p,{children:(0,i.jsxs)(t.strong,{children:["HVAC 模式只能在",(0,i.jsx)(t.em,{children:"父区域"}),"上更改。"]})}),`
`,(0,i.jsxs)(t.p,{children:[(0,i.jsx)(t.em,{children:"子区域"}),"只能启用/禁用相应",(0,i.jsx)(t.em,{children:"父区域"}),"上当前选定的 HVAC 模式。尝试在",(0,i.jsx)(t.em,{children:"子区域"}),"上更改 HVAC 模式将导致 Home Assistant 错误。"]}),`
`,(0,i.jsxs)(t.h2,{id:"选择",children:[(0,i.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择",children:"#"}),"选择"]}),`
`,(0,i.jsxs)(t.p,{children:["对于每个 Airzone 系统（HVAC 设备），会创建以下",(0,i.jsx)(t.em,{children:"选择"}),"："]}),`













`,(0,i.jsxs)(t.table,{children:[(0,i.jsx)(t.thead,{children:(0,i.jsxs)(t.tr,{children:[(0,i.jsx)(t.th,{style:{textAlign:"left"},children:"条件"}),(0,i.jsx)(t.th,{style:{textAlign:"left"},children:"描述"})]})}),(0,i.jsx)(t.tbody,{children:(0,i.jsxs)(t.tr,{children:[(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"Q-Adapt"}),(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"气流控制算法。"})]})})]}),`
`,(0,i.jsxs)(t.p,{children:["对于每个 Airzone 区域（温控器），会创建以下",(0,i.jsx)(t.em,{children:"选择"}),"："]}),`

























`,(0,i.jsxs)(t.table,{children:[(0,i.jsx)(t.thead,{children:(0,i.jsxs)(t.tr,{children:[(0,i.jsx)(t.th,{style:{textAlign:"left"},children:"条件"}),(0,i.jsx)(t.th,{style:{textAlign:"left"},children:"描述"})]})}),(0,i.jsxs)(t.tbody,{children:[(0,i.jsxs)(t.tr,{children:[(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"Cold Angle"}),(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"制冷时的格栅角度。"})]}),(0,i.jsxs)(t.tr,{children:[(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"Heat Angle"}),(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"制热时的格栅角度。"})]}),(0,i.jsxs)(t.tr,{children:[(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"Heat Stage"}),(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"区域使用的制热阶段：空气、辐射或组合。仅为支持多个阶段的区域创建。"})]}),(0,i.jsxs)(t.tr,{children:[(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"Sleep"}),(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"自动睡眠的分钟数。"})]})]})]}),`
`,(0,i.jsxs)(t.h2,{id:"传感器",children:[(0,i.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsxs)(t.p,{children:["对于 Airzone DHW，会创建以下",(0,i.jsx)(t.em,{children:"传感器"}),"："]}),`













`,(0,i.jsxs)(t.table,{children:[(0,i.jsx)(t.thead,{children:(0,i.jsxs)(t.tr,{children:[(0,i.jsx)(t.th,{style:{textAlign:"left"},children:"条件"}),(0,i.jsx)(t.th,{style:{textAlign:"left"},children:"描述"})]})}),(0,i.jsx)(t.tbody,{children:(0,i.jsxs)(t.tr,{children:[(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"temperature"}),(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"当前 DHW 温度。"})]})})]}),`
`,(0,i.jsxs)(t.p,{children:["对于 Airzone WebServer，会创建以下",(0,i.jsx)(t.em,{children:"传感器"}),"："]}),`

















`,(0,i.jsxs)(t.table,{children:[(0,i.jsx)(t.thead,{children:(0,i.jsxs)(t.tr,{children:[(0,i.jsx)(t.th,{style:{textAlign:"left"},children:"条件"}),(0,i.jsx)(t.th,{style:{textAlign:"left"},children:"描述"})]})}),(0,i.jsxs)(t.tbody,{children:[(0,i.jsxs)(t.tr,{children:[(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"interface"}),(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"正在使用的网络接口：以太网或 Wi-Fi。诊断传感器。"})]}),(0,i.jsxs)(t.tr,{children:[(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"rssi"}),(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"WiFi RSSI。"})]})]})]}),`
`,(0,i.jsxs)(t.p,{children:["对于每个 Airzone 区域（温控器），会创建以下",(0,i.jsx)(t.em,{children:"传感器"}),"："]}),`





























`,(0,i.jsxs)(t.table,{children:[(0,i.jsx)(t.thead,{children:(0,i.jsxs)(t.tr,{children:[(0,i.jsx)(t.th,{style:{textAlign:"left"},children:"条件"}),(0,i.jsx)(t.th,{style:{textAlign:"left"},children:"描述"})]})}),(0,i.jsxs)(t.tbody,{children:[(0,i.jsxs)(t.tr,{children:[(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"battery"}),(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"当前区域温控器电池。"})]}),(0,i.jsxs)(t.tr,{children:[(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"eco_adapt"}),(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"Eco-Adapt 模式：关闭、手动、A、A+ 或 A++。诊断传感器。"})]}),(0,i.jsxs)(t.tr,{children:[(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"humidity"}),(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"当前区域相对湿度。"})]}),(0,i.jsxs)(t.tr,{children:[(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"temperature"}),(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"当前区域温度。"})]}),(0,i.jsxs)(t.tr,{children:[(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"signal_strength"}),(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"当前区域温控器信号强度。"})]})]})]}),`
`,(0,i.jsxs)(t.h2,{id:"开关",children:[(0,i.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,i.jsxs)(t.p,{children:["对于每个 Airzone 区域（温控器），会创建以下",(0,i.jsx)(t.em,{children:"开关实体"}),"："]}),`

















`,(0,i.jsxs)(t.table,{children:[(0,i.jsx)(t.thead,{children:(0,i.jsxs)(t.tr,{children:[(0,i.jsx)(t.th,{style:{textAlign:"left"},children:"条件"}),(0,i.jsx)(t.th,{style:{textAlign:"left"},children:"描述"})]})}),(0,i.jsxs)(t.tbody,{children:[(0,i.jsxs)(t.tr,{children:[(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"power"}),(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"开启或关闭该区域。"})]}),(0,i.jsxs)(t.tr,{children:[(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"anti_freeze"}),(0,i.jsx)(t.td,{style:{textAlign:"left"},children:"防冻保护。仅为支持该功能的区域创建。"})]})]})]}),`
`,(0,i.jsxs)(t.h2,{id:"热水器",children:[(0,i.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#热水器",children:"#"}),"热水器"]}),`
`,(0,i.jsxs)(t.p,{children:["如果支持，每个 Airzone 设备都会创建一个",(0,i.jsx)(t.em,{children:"热水器实体"}),"。"]}),`
`,(0,i.jsxs)(t.h2,{id:"移除集成",children:[(0,i.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(t.p,{children:"此集成遵循标准的集成移除流程。无需额外步骤。"}),`
`,(0,i.jsxs)(t.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(t.ol,{children:[`
`,(0,i.jsxs)(t.li,{children:["前往 ",(0,i.jsx)(t.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(t.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(t.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(t.strong,{children:"删除"}),`。
`,(0,i.jsxs)(t.ul,{children:[`
`,(0,i.jsxs)(t.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(t.ul,{children:[`
`,(0,i.jsx)(t.li,{children:(0,i.jsx)(t.strong,{children:"设备"})}),`
`,(0,i.jsx)(t.li,{children:(0,i.jsx)(t.strong,{children:"集线器"})}),`
`,(0,i.jsx)(t.li,{children:(0,i.jsx)(t.strong,{children:"服务"})}),`
`,(0,i.jsx)(t.li,{children:(0,i.jsx)(t.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(t.li,{children:["要确认，请选择",(0,i.jsx)(t.strong,{children:"删除"}),`。
`,(0,i.jsxs)(t.ul,{children:[`
`,(0,i.jsx)(t.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(t.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(t.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(t.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(t.strong,{children:"移除"}),"或",(0,i.jsx)(t.strong,{children:"保留"}),`。
`,(0,i.jsxs)(t.ul,{children:[`
`,(0,i.jsx)(t.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(t.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(t.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function r(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:t}={...l.R(),...e.components};return t?(0,i.jsx)(t,{...e,children:(0,i.jsx)(n,{...e})}):n(e)}r.__RSPRESS_PAGE_META={},r.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fairzone.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"mqtt-更新",text:"MQTT 更新",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:2},{id:"气候",text:"气候",depth:2},{id:"选择",text:"选择",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"开关",text:"开关",depth:2},{id:"热水器",text:"热水器",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Airzone",headingTitle:"Airzone",frontmatter:{title:"Airzone",ha_release:2022.4,ha_domain:"airzone",ha_integration_type:"hub",ha_category:["Heat pumps & air conditioning"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@Noltari"],ha_platforms:["binary_sensor","climate","diagnostics","select","sensor","switch","water_heater"],description:"在 Home Assistant 中集成 Airzone 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中集成 Airzone 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(t,{},{default:r})}}]);