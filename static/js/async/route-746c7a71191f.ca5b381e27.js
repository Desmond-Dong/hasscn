"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["dno"],{wic(e,r,s){s.N(r);var i=s.r("X1"),n=s.r("l");function t(e){let r={a:"a",abbr:"abbr",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(r.h1,{id:"v2c",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#v2c",children:"#"}),"V2C"]}),`
`,(0,i.jsxs)(r.p,{children:[(0,i.jsx)(r.strong,{children:"V2C"})," 集成 允许在 Home Assistant 中监控和控制本地的 ",(0,i.jsx)(r.a,{href:"https://v2charge.com/trydan/",rel:"noopener noreferrer",target:"_blank",children:"V2C"})," Trydan EVSE。"]}),`
`,(0,i.jsx)(r.p,{children:"Home Assistant 目前支持以下平台："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#binary-sensor",children:"二进制传感器"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#sensor",children:"传感器"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#number",children:"数字"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#select",children:"选择"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#light",children:"灯"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#switch",children:"开关"})}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"前提条件",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsx)(r.p,{children:"要配置 V2C 集成，您需要输入 Trydan EVSE 的 IP 地址。"}),`
`,(0,i.jsxs)(r.h2,{id:"配置",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(r.p,{children:"要将 V2C device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=v2c",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=v2c",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["搜索 ",(0,i.jsx)(r.strong,{children:"V2C"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"二进制传感器",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,i.jsx)(r.p,{children:"V2C 集成目前提供以下二进制传感器："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"connected：指示 EVSE 是否已连接到车辆"}),`
`,(0,i.jsx)(r.li,{children:"charging：指示正在进行的充电会话"}),`
`,(0,i.jsx)(r.li,{children:"ready：指示您可以断开与车辆的连接"}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"传感器",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsx)(r.p,{children:"V2C 集成目前提供以下传感器："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"charge_power：当前为车辆充电的功率。"}),`
`,(0,i.jsx)(r.li,{children:"charge_energy：当前充电会话中传输到车辆的电能。"}),`
`,(0,i.jsx)(r.li,{children:"charge_time：当前充电会话所花费的时间。"}),`
`,(0,i.jsx)(r.li,{children:"meter_error：来自 EVSE 的关于动态功率控制模式相关错误的信息。在不使用该模式时可以忽略。"}),`
`,(0,i.jsxs)(r.li,{children:["house_power：您家庭消耗的功率。如果您安装并配置了 V2C 应用中随您的 ",(0,i.jsx)(r.abbr,{title:"electric vehicle supply equipment",children:"EVSE"}),"（电动汽车供电设备）附带的 ",(0,i.jsx)(r.abbr,{title:"current transformer",children:"CT"}),"（电流互感器）钳形表的设置，则此数据可用。"]}),`
`,(0,i.jsxs)(r.li,{children:["fv_power：您的光伏系统产生的功率。如果您安装并配置了 V2C 应用中随您的 ",(0,i.jsx)(r.abbr,{title:"electric vehicle supply equipment",children:"EVSE"}),"（电动汽车供电设备）附带的 ",(0,i.jsx)(r.abbr,{title:"current transformer",children:"CT"}),"（电流互感器）钳形表的设置，则此数据可用。"]}),`
`,(0,i.jsxs)(r.li,{children:["battery_power：输送至家用电池的功率。如果您安装并配置了 V2C 应用中随您的 ",(0,i.jsx)(r.abbr,{title:"electric vehicle supply equipment",children:"EVSE"}),"（电动汽车供电设备）附带的 ",(0,i.jsx)(r.abbr,{title:"current transformer",children:"CT"}),"（电流互感器）钳形表的设置，则此数据可用。"]}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"数字",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字",children:"#"}),"数字"]}),`
`,(0,i.jsx)(r.p,{children:"V2C 集成目前提供以下数字实体（entity）："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"intensity：用于为车辆充电的电流"}),`
`,(0,i.jsx)(r.li,{children:"voltage_installation：安装电压"}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"选择",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择",children:"#"}),"选择"]}),`
`,(0,i.jsx)(r.p,{children:"V2C 集成目前提供以下选择实体："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"charge_mode：将充电模式设置为单相或三相。"}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"灯",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯",children:"#"}),"灯"]}),`
`,(0,i.jsx)(r.p,{children:"V2C 集成目前提供以下灯："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"Logo LED：指示 V2C 标志背后的灯。"}),`
`,(0,i.jsx)(r.li,{children:"Light LED：指示充电器的灯。"}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"开关",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,i.jsx)(r.p,{children:"V2C 集成目前提供以下开关："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"pause session：暂停充电会话"}),`
`,(0,i.jsx)(r.li,{children:"lock EVSE：禁用 EVSE"}),`
`,(0,i.jsx)(r.li,{children:"charge point timer：仅允许在预定义时间段内充电（在移动应用中设置）"}),`
`,(0,i.jsx)(r.li,{children:"dynamic intensity modulation：启用动态电流调制"}),`
`,(0,i.jsx)(r.li,{children:"pause dynamic control modulation：暂停动态控制调制"}),`
`]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...n.R(),...e.components};return r?(0,i.jsx)(r,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fv2c.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"数字",text:"数字",depth:2},{id:"选择",text:"选择",depth:2},{id:"灯",text:"灯",depth:2},{id:"开关",text:"开关",depth:2}],title:"V2C",headingTitle:"V2C",frontmatter:{title:"V2C",ha_release:2023.12,ha_domain:"v2c",ha_integration_type:"device",ha_category:["EV charging"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@dgomes"],ha_platforms:["binary_sensor","diagnostics","light","number","select","sensor","switch"],description:"将 V2C Trydan EVSE 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 V2C Trydan EVSE 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(r,{},{default:h})}}]);