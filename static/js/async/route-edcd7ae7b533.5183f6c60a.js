"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["nry"],{tW(e,r,s){s.N(r);var i=s.r("X1"),n=s.r("l");function l(e){let r={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(r.h1,{id:"flipr",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#flipr",children:"#"}),"Flipr"]}),`
`,(0,i.jsx)(r.p,{children:`Go flipr 公司生产智能泳池监测和管理设备。Flipr 和 Flipr Hub 设备通过 Wi-Fi 和 SigFox 将数据发布到云端。
本集成让您可以在 Home Assistant 中访问您的 Flipr 所测量的信息，其数据与厂商智能手机应用中的数据相同。
本集成还让您可以访问 Flipr Hub，以控制您的泳池设备，如水泵、加热器和灯光。`}),`
`,(0,i.jsx)(r.p,{children:"目前 Home Assistant 支持以下设备类型："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#flipr",children:"Flipr"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#hub",children:"Hub"})}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"前提条件",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsx)(r.p,{children:"您需要使用该设备的独立应用来注册用户名和密码。"}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"https://play.google.com/store/apps/details?id=com.goflipr.flipr",rel:"noopener noreferrer",target:"_blank",children:"Google"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"https://apps.apple.com/app/id1225898851",rel:"noopener noreferrer",target:"_blank",children:"Apple"})}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"配置",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(r.p,{children:"要将 Flipr hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=flipr",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=flipr",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["搜索 ",(0,i.jsx)(r.strong,{children:"Flipr"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"flipr-1",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#flipr-1",children:"#"}),"Flipr"]}),`
`,(0,i.jsx)(r.p,{children:"Flipr 定期将 pH、氯含量或温度等数据发送到云服务器，以监测您的泳池。"}),`
`,(0,i.jsxs)(r.p,{children:["目前 Home Assistant 通过",(0,i.jsx)(r.strong,{children:"传感器（sensor）"}),"和",(0,i.jsx)(r.strong,{children:"二进制传感器（binary_sensor）"}),"支持以下信息："]}),`
`,(0,i.jsxs)(r.h2,{id:"实体",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体",children:"#"}),"实体"]}),`
`,(0,i.jsxs)(r.h3,{id:"传感器",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Chlorine"}),"：氯含量水平"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"pH"}),"：水的 pH 值"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Water temperature"}),"：水温"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Red OX"}),"：水的氧化还原电位，单位为 mV"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Last measure date"}),"：flipr 上次测量的日期"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Battery level"}),"：flipr 的电池电量百分比"]}),`
`]}),`
`,(0,i.jsxs)(r.h3,{id:"二进制传感器",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"pH Status"}),"：指示 pH 值是正常、过低还是过高"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Chlorine status"}),"：指示氯含量是正常、过低还是过高"]}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"hub",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#hub",children:"#"}),"Hub"]}),`
`,(0,i.jsx)(r.p,{children:"Hub 让您可以从 Home Assistant 控制您的设备（如水泵、加热器和灯光），以及您能想到的所有自动化。"}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"打开/关闭"})," Hub 内部的开关，并自动将 Hub 设置为手动模式。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"选择"})," Hub 的模式：自动（auto）、计划（planning）或手动（manual）。"]}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"动作",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作",children:"#"}),"动作"]}),`
`,(0,i.jsxs)(r.p,{children:["云端数据每 15 分钟轮询一次。如果您想强制刷新数据，可以使用 ",(0,i.jsx)(r.code,{children:"homeassistant.update_entity"})," 动作。"]}),`
`,(0,i.jsxs)(r.h2,{id:"提示",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#提示",children:"#"}),"提示"]}),`
`,(0,i.jsx)(r.p,{children:"建议您使用以下传感器创建自己的卡片，其中 [fliprid] 是您的 flipr 的 id："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.code,{children:"sensor.flipr_[fliprid]_chlorine"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.code,{children:"sensor.flipr_[fliprid]_ph"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.code,{children:"sensor.flipr_[fliprid]_red_ox"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.code,{children:"sensor.flipr_[fliprid]_water_temp"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.code,{children:"sensor.flipr_[fliprid]_last_measured"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.code,{children:"sensor.flipr_[fliprid]_battery_level"})}),`
`]}),`
`,(0,i.jsxs)(r.p,{children:["将 ",(0,i.jsx)(r.code,{children:"binary_sensor.flipr_[fliprid]_ph_status"})," 和 ",(0,i.jsx)(r.code,{children:"binary_sensor.flipr_[fliprid]_chlorine_status"})," 保留为徽章（badge）。"]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...n.R(),...e.components};return r?(0,i.jsx)(r,{...e,children:(0,i.jsx)(l,{...e})}):l(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fflipr.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"flipr-1",text:"Flipr",depth:2},{id:"实体",text:"实体",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"hub",text:"Hub",depth:2},{id:"动作",text:"动作",depth:2},{id:"提示",text:"提示",depth:2}],title:"Flipr",headingTitle:"Flipr",frontmatter:{title:"Flipr",ha_release:2021.8,ha_domain:"flipr",ha_integration_type:"hub",ha_category:["Pools & spas"],ha_iot_class:"Cloud Polling",description:"关于如何在 Home Assistant 中集成您的 Flipr 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中集成您的 Flipr 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(r,{},{default:d})}}]);