"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["dmh"],{w0(e,r,s){s.N(r);var i=s.r("X1"),n=s.r("l");function l(e){let r={a:"a",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(r.h1,{id:"blue-current",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#blue-current",children:"#"}),"Blue Current"]}),`
`,(0,i.jsxs)(r.p,{children:[(0,i.jsx)(r.a,{href:"https://www.bluecurrent.nl/",rel:"noopener noreferrer",target:"_blank",children:"Blue Current"})," 是一家生产电动汽车充电器的荷兰公司。"]}),`
`,(0,i.jsx)(r.p,{children:"Blue Current 集成允许您将 Blue Current 账户连接到 Home Assistant，并监控您的充电桩。"}),`
`,(0,i.jsxs)(r.h2,{id:"前提条件",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(r.ol,{children:[`
`,(0,i.jsxs)(r.li,{children:["登录 ",(0,i.jsx)(r.a,{href:"https://my.bluecurrent.nl/",rel:"noopener noreferrer",target:"_blank",children:"my.bluecurrent.nl"}),"。"]}),`
`,(0,i.jsx)(r.li,{children:"点击您的用户名并进入设置。"}),`
`,(0,i.jsx)(r.li,{children:"启用高级选项。"}),`
`,(0,i.jsx)(r.li,{children:"再次点击您的用户名并进入高级选项。"}),`
`,(0,i.jsx)(r.li,{children:"生成一个 API 令牌。"}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"配置",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(r.p,{children:"要将 Blue Current hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=blue_current",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=blue_current",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["搜索 ",(0,i.jsx)(r.strong,{children:"Blue Current"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"传感器",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsx)(r.p,{children:"Blue Current 集成提供以下传感器："}),`
`,(0,i.jsxs)(r.h3,{id:"充电桩传感器",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#充电桩传感器",children:"#"}),"充电桩传感器"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"活动"}),`
`,(0,i.jsx)(r.li,{children:"平均电流"}),`
`,(0,i.jsx)(r.li,{children:"平均电压"}),`
`,(0,i.jsx)(r.li,{children:"能耗（kWh）"}),`
`,(0,i.jsxs)(r.li,{children:[`最大用电量（安培）
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"充电桩可使用的最大安培数。"}),`
`]}),`
`]}),`
`,(0,i.jsx)(r.li,{children:"离线时间"}),`
`,(0,i.jsx)(r.li,{children:"开始时间"}),`
`,(0,i.jsx)(r.li,{children:"停止时间"}),`
`,(0,i.jsx)(r.li,{children:"总费用（EUR）"}),`
`,(0,i.jsx)(r.li,{children:"总功率（估算）"}),`
`,(0,i.jsx)(r.li,{children:"车辆状态"}),`
`]}),`
`,(0,i.jsxs)(r.p,{children:["以下传感器也会被创建，但",(0,i.jsx)(r.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认处于禁用状态"}),"："]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"电流相位 1-3"}),`
`,(0,i.jsx)(r.li,{children:"离线最大用电量"}),`
`,(0,i.jsx)(r.li,{children:"剩余电流"}),`
`,(0,i.jsx)(r.li,{children:"智能充电最大用电量"}),`
`,(0,i.jsx)(r.li,{children:"电压相位 1-3"}),`
`]}),`
`,(0,i.jsxs)(r.h3,{id:"电网传感器",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电网传感器",children:"#"}),"电网传感器"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"电网平均电流"}),`
`,(0,i.jsx)(r.li,{children:"电网最大电流"}),`
`]}),`
`,(0,i.jsx)(r.p,{children:"以下传感器也会被创建，但默认处于禁用状态："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"电网电流相位 1-3"}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"按钮",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,i.jsx)(r.p,{children:"Blue Current 集成提供以下按钮："}),`
`,(0,i.jsxs)(r.h3,{id:"充电桩按钮",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#充电桩按钮",children:"#"}),"充电桩按钮"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"重置"}),`
`,(0,i.jsx)(r.li,{children:"重启"}),`
`,(0,i.jsx)(r.li,{children:"停止充电会话"}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"开关",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,i.jsx)(r.p,{children:"Blue Current 集成提供以下开关："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:["切换 ",(0,i.jsx)(r.strong,{children:"即插即充（Plug & Charge）"}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"允许您无需刷卡即可开始充电会话。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`仅切换已关联的充电卡
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"启用后，访客将无法使用该充电桩，仅允许已关联的充电卡使用。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`切换充电桩封锁
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"启用或禁用充电桩。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"动作列表",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(r.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(r.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...n.R(),...e.components};return r?(0,i.jsx)(r,{...e,children:(0,i.jsx)(l,{...e})}):l(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fblue_current.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"充电桩传感器",text:"充电桩传感器",depth:3},{id:"电网传感器",text:"电网传感器",depth:3},{id:"按钮",text:"按钮",depth:2},{id:"充电桩按钮",text:"充电桩按钮",depth:3},{id:"开关",text:"开关",depth:2},{id:"动作列表",text:"动作列表",depth:2}],title:"Blue Current",headingTitle:"Blue Current",frontmatter:{title:"Blue Current",ha_release:2024.1,ha_domain:"blue_current",ha_integration_type:"hub",ha_category:["EV charging"],ha_iot_class:"Cloud Push",ha_config_flow:!0,ha_codeowners:["@gleeuwen","@jtodorova23"],ha_platforms:["button","sensor","switch"],description:"关于如何在 Home Assistant 中集成 Blue Current 充电桩的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中集成 Blue Current 充电桩的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(r,{},{default:h})}}]);