"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["z8"],{Q1(e,d,r){r.N(d);var s=r.r("X1"),n=r.r("l");function i(e){let d={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(d.h1,{id:"imeon-inverter",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#imeon-inverter",children:"#"}),"Imeon Inverter"]}),`
`,(0,s.jsxs)(d.p,{children:[(0,s.jsx)(d.strong,{children:"Imeon Inverter"})," 集成 将在 Home Assistant 中轮询 ",(0,s.jsx)(d.a,{href:"https://imeon-energy.com/",rel:"noopener noreferrer",target:"_blank",children:"Imeon"})," 太阳能逆变器。"]}),`
`,(0,s.jsxs)(d.h2,{id:"先决条件",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#先决条件",children:"#"}),"先决条件"]}),`
`,(0,s.jsxs)(d.ul,{children:[`
`,(0,s.jsx)(d.li,{children:"Imeon 逆变器必须连接到本地网络。"}),`
`,(0,s.jsxs)(d.li,{children:[(0,s.jsx)(d.a,{href:"https://imeon-energy.com/os-one/",rel:"noopener noreferrer",target:"_blank",children:"OS One"})," 版本必须为 ",(0,s.jsx)(d.strong,{children:"1.8.1.4"})," 或更高。"]}),`
`,(0,s.jsxs)(d.li,{children:["必须在 Imeon 逆变器的 OS One 面板上激活 ",(0,s.jsx)(d.em,{children:"ModuleAPI"}),` 应用程序。
`,(0,s.jsxs)(d.ul,{children:[`
`,(0,s.jsxs)(d.li,{children:["为此，请连接到 ",(0,s.jsx)(d.strong,{children:"OS One"})," > ",(0,s.jsx)(d.strong,{children:"Applications"}),"，将鼠标悬停在 ",(0,s.jsx)(d.em,{children:"ModuleAPI"})," 上，然后选择 ",(0,s.jsx)(d.strong,{children:"Activate"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,s.jsxs)(d.h2,{id:"配置",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,s.jsx)(d.p,{children:"要将 Imeon Inverter device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,s.jsx)(d.p,{children:(0,s.jsx)(d.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=imeon_inverter",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(d.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,s.jsxs)(d.details,{children:[`
`,(0,s.jsx)(d.summary,{children:"手动配置步骤"}),`
`,(0,s.jsx)(d.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,s.jsxs)(d.ul,{children:[`
`,(0,s.jsxs)(d.li,{children:[`
`,(0,s.jsx)(d.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,s.jsxs)(d.li,{children:[`
`,(0,s.jsxs)(d.p,{children:["转到 ",(0,s.jsx)(d.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(d.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,s.jsxs)(d.li,{children:[`
`,(0,s.jsxs)(d.p,{children:[`在右下角，选择
`,(0,s.jsx)(d.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=imeon_inverter",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(d.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,s.jsxs)(d.li,{children:[`
`,(0,s.jsxs)(d.p,{children:["搜索 ",(0,s.jsx)(d.strong,{children:"Imeon Inverter"})," 并选择它。"]}),`
`]}),`
`,(0,s.jsxs)(d.li,{children:[`
`,(0,s.jsx)(d.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,s.jsxs)(d.ul,{children:[`
`,(0,s.jsxs)(d.li,{children:[(0,s.jsx)(d.strong,{children:(0,s.jsx)(d.code,{children:"主机"})}),"：逆变器的主机名或 IP 地址。当 Home Assistant 在网络中发现该逆变器时，不会显示此字段。"]}),`
`,(0,s.jsxs)(d.li,{children:[(0,s.jsx)(d.strong,{children:(0,s.jsx)(d.code,{children:"用户名"})}),"：你的 OS One 账户的用户名。"]}),`
`,(0,s.jsxs)(d.li,{children:[(0,s.jsx)(d.strong,{children:(0,s.jsx)(d.code,{children:"密码"})}),"：你的 OS One 账户的密码。"]}),`
`]}),`
`,(0,s.jsxs)(d.h2,{id:"支持的功能",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,s.jsx)(d.p,{children:"本文档概述了 Imeon Inverter 集成中可用的传感器，并详细说明其功能、单位和用途。"}),`
`,(0,s.jsxs)(d.h3,{id:"电池传感器",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电池传感器",children:"#"}),"电池传感器"]}),`



































`,(0,s.jsxs)(d.table,{children:[(0,s.jsx)(d.thead,{children:(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.th,{children:"传感器键"}),(0,s.jsx)(d.th,{children:"描述"}),(0,s.jsx)(d.th,{children:"单位"})]})}),(0,s.jsxs)(d.tbody,{children:[(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"battery_power"})}),(0,s.jsx)(d.td,{children:"电池当前使用或提供的功率。"}),(0,s.jsx)(d.td,{children:"W"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"battery_soc"})}),(0,s.jsx)(d.td,{children:"电池的荷电状态。"}),(0,s.jsx)(d.td,{children:"%"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"battery_status"})}),(0,s.jsx)(d.td,{children:"电池的当前状态。"}),(0,s.jsx)(d.td,{children:"—"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"battery_stored"})}),(0,s.jsx)(d.td,{children:"电池中存储的功率。"}),(0,s.jsx)(d.td,{children:"W"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"battery_consumed"})}),(0,s.jsx)(d.td,{children:"从电池消耗的功率。"}),(0,s.jsx)(d.td,{children:"W"})]})]})]}),`
`,(0,s.jsxs)(d.h3,{id:"电网传感器",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电网传感器",children:"#"}),"电网传感器"]}),`













































`,(0,s.jsxs)(d.table,{children:[(0,s.jsx)(d.thead,{children:(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.th,{children:"传感器键"}),(0,s.jsx)(d.th,{children:"描述"}),(0,s.jsx)(d.th,{children:"单位"})]})}),(0,s.jsxs)(d.tbody,{children:[(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"grid_current_l1"})}),(0,s.jsx)(d.td,{children:"电网线路 1 上的电流。"}),(0,s.jsx)(d.td,{children:"A"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"grid_current_l2"})}),(0,s.jsx)(d.td,{children:"电网线路 2 上的电流。"}),(0,s.jsx)(d.td,{children:"A"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"grid_current_l3"})}),(0,s.jsx)(d.td,{children:"电网线路 3 上的电流。"}),(0,s.jsx)(d.td,{children:"A"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"grid_frequency"})}),(0,s.jsx)(d.td,{children:"电网供电频率。"}),(0,s.jsx)(d.td,{children:"Hz"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"grid_voltage_l1"})}),(0,s.jsx)(d.td,{children:"电网线路 1 上的电压。"}),(0,s.jsx)(d.td,{children:"V"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"grid_voltage_l2"})}),(0,s.jsx)(d.td,{children:"电网线路 2 上的电压。"}),(0,s.jsx)(d.td,{children:"V"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"grid_voltage_l3"})}),(0,s.jsx)(d.td,{children:"电网线路 3 上的电压。"}),(0,s.jsx)(d.td,{children:"V"})]})]})]}),`
`,(0,s.jsxs)(d.h3,{id:"交流输入传感器",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#交流输入传感器",children:"#"}),"交流输入传感器"]}),`






























`,(0,s.jsxs)(d.table,{children:[(0,s.jsx)(d.thead,{children:(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.th,{children:"传感器键"}),(0,s.jsx)(d.th,{children:"描述"}),(0,s.jsx)(d.th,{children:"单位"})]})}),(0,s.jsxs)(d.tbody,{children:[(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"input_power_l1"})}),(0,s.jsx)(d.td,{children:"线路 1 的输入功率。"}),(0,s.jsx)(d.td,{children:"W"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"input_power_l2"})}),(0,s.jsx)(d.td,{children:"线路 2 的输入功率。"}),(0,s.jsx)(d.td,{children:"W"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"input_power_l3"})}),(0,s.jsx)(d.td,{children:"线路 3 的输入功率。"}),(0,s.jsx)(d.td,{children:"W"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"input_power_total"})}),(0,s.jsx)(d.td,{children:"总输入功率。"}),(0,s.jsx)(d.td,{children:"W"})]})]})]}),`
`,(0,s.jsxs)(d.h3,{id:"逆变器设置传感器",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#逆变器设置传感器",children:"#"}),"逆变器设置传感器"]}),`

























`,(0,s.jsxs)(d.table,{children:[(0,s.jsx)(d.thead,{children:(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.th,{children:"传感器键"}),(0,s.jsx)(d.th,{children:"描述"}),(0,s.jsx)(d.th,{children:"单位"})]})}),(0,s.jsxs)(d.tbody,{children:[(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"inverter_charging_current_limit"})}),(0,s.jsx)(d.td,{children:"逆变器的充电电流限制。"}),(0,s.jsx)(d.td,{children:"A"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"inverter_injection_power_limit"})}),(0,s.jsx)(d.td,{children:"逆变器的注入功率限制。"}),(0,s.jsx)(d.td,{children:"W"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"manager_inverter_state"})}),(0,s.jsx)(d.td,{children:"逆变器的当前状态（枚举）。"}),(0,s.jsx)(d.td,{children:"—"})]})]})]}),`
`,(0,s.jsxs)(d.h3,{id:"逆变器设置选择",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#逆变器设置选择",children:"#"}),"逆变器设置选择"]}),`















`,(0,s.jsxs)(d.table,{children:[(0,s.jsx)(d.thead,{children:(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.th,{children:"选择键"}),(0,s.jsx)(d.th,{children:"描述"}),(0,s.jsx)(d.th,{children:"单位"})]})}),(0,s.jsx)(d.tbody,{children:(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"manager_inverter_mode"})}),(0,s.jsx)(d.td,{children:"查看或更改逆变器运行模式。"}),(0,s.jsx)(d.td,{children:"—"})]})})]}),`
`,(0,s.jsxs)(d.h3,{id:"电表传感器",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电表传感器",children:"#"}),"电表传感器"]}),`















`,(0,s.jsxs)(d.table,{children:[(0,s.jsx)(d.thead,{children:(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.th,{children:"传感器键"}),(0,s.jsx)(d.th,{children:"描述"}),(0,s.jsx)(d.th,{children:"单位"})]})}),(0,s.jsx)(d.tbody,{children:(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"meter_power"})}),(0,s.jsx)(d.td,{children:"电表当前测得的功率。"}),(0,s.jsx)(d.td,{children:"W"})]})})]}),`
`,(0,s.jsxs)(d.h3,{id:"交流输出传感器",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#交流输出传感器",children:"#"}),"交流输出传感器"]}),`

































































`,(0,s.jsxs)(d.table,{children:[(0,s.jsx)(d.thead,{children:(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.th,{children:"传感器键"}),(0,s.jsx)(d.th,{children:"描述"}),(0,s.jsx)(d.th,{children:"单位"})]})}),(0,s.jsxs)(d.tbody,{children:[(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"output_current_l1"})}),(0,s.jsx)(d.td,{children:"线路 1 的输出电流。"}),(0,s.jsx)(d.td,{children:"A"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"output_current_l2"})}),(0,s.jsx)(d.td,{children:"线路 2 的输出电流。"}),(0,s.jsx)(d.td,{children:"A"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"output_current_l3"})}),(0,s.jsx)(d.td,{children:"线路 3 的输出电流。"}),(0,s.jsx)(d.td,{children:"A"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"output_frequency"})}),(0,s.jsx)(d.td,{children:"输出频率。"}),(0,s.jsx)(d.td,{children:"Hz"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"output_power_l1"})}),(0,s.jsx)(d.td,{children:"线路 1 的输出功率。"}),(0,s.jsx)(d.td,{children:"W"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"output_power_l2"})}),(0,s.jsx)(d.td,{children:"线路 2 的输出功率。"}),(0,s.jsx)(d.td,{children:"W"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"output_power_l3"})}),(0,s.jsx)(d.td,{children:"线路 3 的输出功率。"}),(0,s.jsx)(d.td,{children:"W"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"output_power_total"})}),(0,s.jsx)(d.td,{children:"总输出功率。"}),(0,s.jsx)(d.td,{children:"W"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"output_voltage_l1"})}),(0,s.jsx)(d.td,{children:"线路 1 的输出电压。"}),(0,s.jsx)(d.td,{children:"V"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"output_voltage_l2"})}),(0,s.jsx)(d.td,{children:"线路 2 的输出电压。"}),(0,s.jsx)(d.td,{children:"V"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"output_voltage_l3"})}),(0,s.jsx)(d.td,{children:"线路 3 的输出电压。"}),(0,s.jsx)(d.td,{children:"V"})]})]})]}),`
`,(0,s.jsxs)(d.h3,{id:"太阳能板传感器",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#太阳能板传感器",children:"#"}),"太阳能板传感器"]}),`



































`,(0,s.jsxs)(d.table,{children:[(0,s.jsx)(d.thead,{children:(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.th,{children:"传感器键"}),(0,s.jsx)(d.th,{children:"描述"}),(0,s.jsx)(d.th,{children:"单位"})]})}),(0,s.jsxs)(d.tbody,{children:[(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"pv_consumed"})}),(0,s.jsx)(d.td,{children:"本地消耗的光伏功率。"}),(0,s.jsx)(d.td,{children:"W"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"pv_injected"})}),(0,s.jsx)(d.td,{children:"注入电网的光伏功率。"}),(0,s.jsx)(d.td,{children:"W"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"pv_power_1"})}),(0,s.jsx)(d.td,{children:"光伏组串 1 的功率。"}),(0,s.jsx)(d.td,{children:"W"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"pv_power_2"})}),(0,s.jsx)(d.td,{children:"光伏组串 2 的功率。"}),(0,s.jsx)(d.td,{children:"W"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"pv_power_total"})}),(0,s.jsx)(d.td,{children:"光伏总发电功率。"}),(0,s.jsx)(d.td,{children:"W"})]})]})]}),`
`,(0,s.jsxs)(d.h3,{id:"温度传感器",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#温度传感器",children:"#"}),"温度传感器"]}),`




















`,(0,s.jsxs)(d.table,{children:[(0,s.jsx)(d.thead,{children:(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.th,{children:"传感器键"}),(0,s.jsx)(d.th,{children:"描述"}),(0,s.jsx)(d.th,{children:"单位"})]})}),(0,s.jsxs)(d.tbody,{children:[(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"temp_air_temperature"})}),(0,s.jsx)(d.td,{children:"环境空气温度。"}),(0,s.jsx)(d.td,{children:"°C"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"temp_component_temperature"})}),(0,s.jsx)(d.td,{children:"逆变器组件温度。"}),(0,s.jsx)(d.td,{children:"°C"})]})]})]}),`
`,(0,s.jsxs)(d.h3,{id:"监控传感器过去-24-小时",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#监控传感器过去-24-小时",children:"#"}),"监控传感器（过去 24 小时）"]}),`

























`,(0,s.jsxs)(d.table,{children:[(0,s.jsx)(d.thead,{children:(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.th,{children:"传感器键"}),(0,s.jsx)(d.th,{children:"描述"}),(0,s.jsx)(d.th,{children:"单位"})]})}),(0,s.jsxs)(d.tbody,{children:[(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"monitoring_self_produced"})}),(0,s.jsx)(d.td,{children:"自发自用功率。"}),(0,s.jsx)(d.td,{children:"W"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"monitoring_self_consumption"})}),(0,s.jsx)(d.td,{children:"自用率百分比。"}),(0,s.jsx)(d.td,{children:"%"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"monitoring_self_sufficiency"})}),(0,s.jsx)(d.td,{children:"自给自足率百分比。"}),(0,s.jsx)(d.td,{children:"%"})]})]})]}),`
`,(0,s.jsxs)(d.h3,{id:"监控传感器即时分钟数据",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#监控传感器即时分钟数据",children:"#"}),"监控传感器（即时分钟数据）"]}),`



































`,(0,s.jsxs)(d.table,{children:[(0,s.jsx)(d.thead,{children:(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.th,{children:"传感器键"}),(0,s.jsx)(d.th,{children:"描述"}),(0,s.jsx)(d.th,{children:"单位"})]})}),(0,s.jsxs)(d.tbody,{children:[(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"monitoring_minute_building_consumption"})}),(0,s.jsx)(d.td,{children:"建筑用电功率。"}),(0,s.jsx)(d.td,{children:"W"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"monitoring_minute_grid_consumption"})}),(0,s.jsx)(d.td,{children:"电网用电功率。"}),(0,s.jsx)(d.td,{children:"W"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"monitoring_minute_grid_injection"})}),(0,s.jsx)(d.td,{children:"注入电网的功率。"}),(0,s.jsx)(d.td,{children:"W"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"monitoring_minute_grid_power_flow"})}),(0,s.jsx)(d.td,{children:"与电网之间的净功率流。"}),(0,s.jsx)(d.td,{children:"W"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"monitoring_minute_solar_production"})}),(0,s.jsx)(d.td,{children:"太阳能发电功率。"}),(0,s.jsx)(d.td,{children:"W"})]})]})]}),`
`,(0,s.jsxs)(d.h3,{id:"时间线传感器",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#时间线传感器",children:"#"}),"时间线传感器"]}),`















`,(0,s.jsxs)(d.table,{children:[(0,s.jsx)(d.thead,{children:(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.th,{children:"传感器键"}),(0,s.jsx)(d.th,{children:"描述"}),(0,s.jsx)(d.th,{children:"单位"})]})}),(0,s.jsx)(d.tbody,{children:(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"timeline_type_msg"})}),(0,s.jsx)(d.td,{children:"当前时间线状态。"}),(0,s.jsx)(d.td,{children:"—"})]})})]}),`
`,(0,s.jsxs)(d.h3,{id:"每日电能计数器为-home-assistant-能源面板而设",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#每日电能计数器为-home-assistant-能源面板而设",children:"#"}),"每日电能计数器（为 Home Assistant 能源面板而设）"]}),`








































`,(0,s.jsxs)(d.table,{children:[(0,s.jsx)(d.thead,{children:(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.th,{children:"传感器键"}),(0,s.jsx)(d.th,{children:"描述"}),(0,s.jsx)(d.th,{children:"单位"})]})}),(0,s.jsxs)(d.tbody,{children:[(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"energy_pv"})}),(0,s.jsx)(d.td,{children:"今日光伏发电量。"}),(0,s.jsx)(d.td,{children:"Wh"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"energy_grid_injected"})}),(0,s.jsx)(d.td,{children:"今日注入电网的电量。"}),(0,s.jsx)(d.td,{children:"Wh"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"energy_grid_consumed"})}),(0,s.jsx)(d.td,{children:"今日从电网消耗的电量。"}),(0,s.jsx)(d.td,{children:"Wh"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"energy_building_consumption"})}),(0,s.jsx)(d.td,{children:"今日建筑用电量。"}),(0,s.jsx)(d.td,{children:"Wh"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"energy_battery_stored"})}),(0,s.jsx)(d.td,{children:"今日电池存储的电量。"}),(0,s.jsx)(d.td,{children:"Wh"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"energy_battery_consumed"})}),(0,s.jsx)(d.td,{children:"今日从电池消耗的电量。"}),(0,s.jsx)(d.td,{children:"Wh"})]})]})]}),`
`,(0,s.jsxs)(d.h3,{id:"预测",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#预测",children:"#"}),"预测"]}),`




















`,(0,s.jsxs)(d.table,{children:[(0,s.jsx)(d.thead,{children:(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.th,{children:"传感器键"}),(0,s.jsx)(d.th,{children:"描述"}),(0,s.jsx)(d.th,{children:"单位"})]})}),(0,s.jsxs)(d.tbody,{children:[(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"forecast_cons_remaining_today"})}),(0,s.jsx)(d.td,{children:"今日剩余用电量预测。"}),(0,s.jsx)(d.td,{children:"Wh"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"forecast_prod_remaining_today"})}),(0,s.jsx)(d.td,{children:"今日剩余发电量预测。"}),(0,s.jsx)(d.td,{children:"Wh"})]})]})]}),`
`,(0,s.jsxs)(d.h2,{id:"数据更新",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,s.jsx)(d.p,{children:"该集成每 60 秒轮询逆变器一次。"}),`
`,(0,s.jsxs)(d.h2,{id:"故障排除",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,s.jsxs)(d.h3,{id:"我的域名是什么",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我的域名是什么",children:"#"}),"我的域名是什么？"]}),`
`,(0,s.jsx)(d.p,{children:"域名是 Home Assistant 为你的逆变器指定的内部名称。它基于你最初为设备指定的名称，但经过格式化以避免内部问题。"}),`
`,(0,s.jsxs)(d.ul,{children:[`
`,(0,s.jsxs)(d.li,{children:["例如，名称 ",(0,s.jsx)(d.code,{children:"Imeon Inverter number 57"})," 会生成域名 ",(0,s.jsx)(d.code,{children:"imeon_inverter_number_57"}),"。"]}),`
`,(0,s.jsxs)(d.li,{children:["如果仍然找不到域名，请检查设备下实体的内部名称。每个变量的名称为 ",(0,s.jsx)(d.code,{children:"DOMAIN_variable-name"}),"，例如 ",(0,s.jsx)(d.code,{children:"neo_110_inverter_software_version"})," 表明域名为 ",(0,s.jsx)(d.code,{children:"neo_110"}),"。"]}),`
`]}),`
`,(0,s.jsxs)(d.h2,{id:"移除集成",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,s.jsx)(d.p,{children:"此集成遵循标准集成移除流程。无需额外步骤。"}),`
`,(0,s.jsxs)(d.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,s.jsxs)(d.ol,{children:[`
`,(0,s.jsxs)(d.li,{children:["前往 ",(0,s.jsx)(d.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(d.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,s.jsxs)(d.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,s.jsx)(d.strong,{children:"删除"}),`。
`,(0,s.jsxs)(d.ul,{children:[`
`,(0,s.jsxs)(d.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,s.jsxs)(d.ul,{children:[`
`,(0,s.jsx)(d.li,{children:(0,s.jsx)(d.strong,{children:"设备"})}),`
`,(0,s.jsx)(d.li,{children:(0,s.jsx)(d.strong,{children:"集线器"})}),`
`,(0,s.jsx)(d.li,{children:(0,s.jsx)(d.strong,{children:"服务"})}),`
`,(0,s.jsx)(d.li,{children:(0,s.jsx)(d.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,s.jsxs)(d.li,{children:["要确认，请选择",(0,s.jsx)(d.strong,{children:"删除"}),`。
`,(0,s.jsxs)(d.ul,{children:[`
`,(0,s.jsx)(d.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,s.jsxs)(d.li,{children:["如果 Home Assistant 要求你重启，请",(0,s.jsx)(d.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,s.jsxs)(d.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,s.jsx)(d.strong,{children:"移除"}),"或",(0,s.jsx)(d.strong,{children:"保留"}),`。
`,(0,s.jsxs)(d.ul,{children:[`
`,(0,s.jsx)(d.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,s.jsxs)(d.li,{children:["要稍后删除它们，请参阅",(0,s.jsx)(d.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:d}={...n.R(),...e.components};return d?(0,s.jsx)(d,{...e,children:(0,s.jsx)(i,{...e})}):i(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fimeon_inverter.md"]={toc:[{id:"先决条件",text:"先决条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"电池传感器",text:"电池传感器",depth:3},{id:"电网传感器",text:"电网传感器",depth:3},{id:"交流输入传感器",text:"交流输入传感器",depth:3},{id:"逆变器设置传感器",text:"逆变器设置传感器",depth:3},{id:"逆变器设置选择",text:"逆变器设置选择",depth:3},{id:"电表传感器",text:"电表传感器",depth:3},{id:"交流输出传感器",text:"交流输出传感器",depth:3},{id:"太阳能板传感器",text:"太阳能板传感器",depth:3},{id:"温度传感器",text:"温度传感器",depth:3},{id:"监控传感器过去-24-小时",text:"监控传感器（过去 24 小时）",depth:3},{id:"监控传感器即时分钟数据",text:"监控传感器（即时分钟数据）",depth:3},{id:"时间线传感器",text:"时间线传感器",depth:3},{id:"每日电能计数器为-home-assistant-能源面板而设",text:"每日电能计数器（为 Home Assistant 能源面板而设）",depth:3},{id:"预测",text:"预测",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"我的域名是什么",text:"我的域名是什么？",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Imeon Inverter",headingTitle:"Imeon Inverter",frontmatter:{title:"Imeon Inverter",ha_release:2025.5,ha_domain:"imeon_inverter",related:[{url:"https://imeon-energy.com/"},{title:"Imeon Energy website"}],ha_integration_type:"device",ha_category:["Solar & batteries"],ha_iot_class:"Local Polling",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@Imeon-Energy"],ha_platforms:["select","sensor"],description:"关于在 Home Assistant 中使用 Imeon Inverter 集成连接 Imeon 逆变器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于在 Home Assistant 中使用 Imeon Inverter 集成连接 Imeon 逆变器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(d,{},{default:t})}}]);