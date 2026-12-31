"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["qa7"],{UUn(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l");function t(s){let e={a:"a",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"goal-zero-yeti",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#goal-zero-yeti",children:"#"}),"Goal Zero Yeti"]}),`
`,(0,r.jsxs)(e.p,{children:["这个 ",(0,r.jsx)(e.strong,{children:"Goal Zero Yeti"})," 集成 会从支持 Wi-Fi 的 ",(0,r.jsx)(e.a,{href:"https://www.goalzero.com",rel:"noopener noreferrer",target:"_blank",children:"Goal Zero Yeti"})," 拉取数据。"]}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 Goal Zero Yeti device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=goalzero",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["转到 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[`在右下角，选择
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=goalzero",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"Goal Zero Yeti"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"集成实体",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成实体",children:"#"}),"集成实体"]}),`
`,(0,r.jsx)(e.p,{children:"每个添加的配置条目都会创建以下二进制传感器（binary sensor）："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Backlight（背光）"}),"：指示背光当前是否开启。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"App Online（应用在线）"}),"：指示移动应用是否正在被使用。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Charging（充电中）"}),"：显示电池当前是否正在充电。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input Detected（检测到输入）"}),"：显示设备是否检测到电源输入。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"还会创建以下开关（switch）："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"12V Port Status（12V 端口状态）"}),"：指示 12V 电源端口当前是否开启。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"USB Port Status（USB 端口状态）"}),"：指示 USB 电源端口当前是否开启。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"AC Port Status（AC 端口状态）"}),"：指示 AC 电源端口当前是否开启。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"还会创建以下传感器（sensor）："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Watts In（输入功率）"}),"：显示输入的瓦数。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Amps In（输入电流）"}),"：显示输入的安培数。(",(0,r.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),")"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Watts Out（输出功率）"}),"：显示输出的瓦数。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Amps Out（输出电流）"}),"：显示输出的安培数。(默认禁用)"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"WH Out（输出瓦时）"}),"：显示输出的瓦时数。(默认禁用)"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"WH Stored（已存储瓦时）"}),"：显示当前存储的瓦时数。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Volts（电压）"}),"：显示电池的电压。(默认禁用)"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"State of Charge Percent（电量百分比）"}),"：显示当前的电池电量百分比。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Temperature（温度）"}),"：显示电池温度。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Time to Empty/Full（充满/耗尽时间）"}),"：根据当前使用情况，以分钟为单位显示耗尽或充满所需的剩余时间。当电池没有活动时显示 -1。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Wi-fi Strength（Wi-Fi 信号强度）"}),"：显示设备与所连接接入点之间的 Wi-Fi 信号强度。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Total Run Time（总运行时间）"}),"：设备的总运行时间。(默认禁用)"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Wi-Fi SSID"}),"：设备所连接的 Wi-Fi 网络。(默认禁用)"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"IP Address（IP 地址）"}),"：设备的 IP 地址。(默认禁用)"]}),`
`]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(t,{...s})}):t(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fgoalzero.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"集成实体",text:"集成实体",depth:2}],title:"Goal Zero Yeti",headingTitle:"Goal Zero Yeti",frontmatter:{title:"Goal Zero Yeti",ha_release:.116,ha_domain:"goalzero",ha_integration_type:"device",ha_category:["Backup power"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@tkdrob"],ha_platforms:["binary_sensor","sensor","switch"],description:"将 Goal Zero Yeti 集成到 Home Assistant 的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Goal Zero Yeti 集成到 Home Assistant 的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:l})}}]);