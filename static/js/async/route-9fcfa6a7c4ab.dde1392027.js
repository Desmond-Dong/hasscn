"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["dk"],{P4(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l"),t=i.r("A");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"gree-climate",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#gree-climate",children:"#"}),"Gree Climate"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Gree"})," 集成 集成允许您在 Home Assistant 中控制 ",(0,r.jsx)(s.a,{href:"https://global.gree.com/",rel:"noopener noreferrer",target:"_blank",children:"Gree 智能暖通空调设备"}),"。"]}),`
`,(0,r.jsx)(s.p,{children:"目前 Home Assistant 支持以下设备类型："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"#climate",children:"Climate"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"#switch",children:"Switch"})}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Gree Climate integration 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=gree",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["转到 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[`在右下角，选择
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=gree",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Gree Climate"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(t.P,{type:"important",title:"Important",children:(0,r.jsx)(s.p,{children:`
设备必须先使用 Gree+ 应用或设备制造商提供的应用绑定到 WiFi。目前无法通过此集成将设备连接到 WiFi。`})}),`
`,(0,r.jsxs)(s.h2,{id:"支持的型号",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的型号",children:"#"}),"支持的型号"]}),`
`,(0,r.jsx)(s.p,{children:"任何能与 Gree+ 应用配合使用的 Gree 智能设备都应受支持，包括非 Gree 品牌的设备，例如以下厂商销售的某些设备："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Trane"}),`
`,(0,r.jsx)(s.li,{children:"Innova"}),`
`,(0,r.jsx)(s.li,{children:"Cooper & Hunter"}),`
`,(0,r.jsx)(s.li,{children:"Proklima"}),`
`,(0,r.jsx)(s.li,{children:"Tadiran"}),`
`,(0,r.jsx)(s.li,{children:"Heiwa"}),`
`,(0,r.jsx)(s.li,{children:"Ekokai"}),`
`,(0,r.jsx)(s.li,{children:"Lessar"}),`
`,(0,r.jsx)(s.li,{children:"Tosot"}),`
`,(0,r.jsx)(s.li,{children:"Wilfa"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"climate",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#climate",children:"#"}),"Climate"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"gree"})," climate 平台将 Gree 暖通空调系统集成到 Home Assistant 中，可控制以下参数的设置："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"/home-assistant/integrations/climate/index.html#action-set-hvac-mode",children:(0,r.jsx)(s.code,{children:"set_hvac_mode"})})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"/home-assistant/integrations/climate/index.html#action-set-temperature",children:(0,r.jsx)(s.code,{children:"target temperature"})})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"/home-assistant/integrations/climate/index.html#action-turn-on",children:(0,r.jsx)(s.code,{children:"turn on/off"})})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"/home-assistant/integrations/climate/index.html#action-set-fan-mode",children:(0,r.jsx)(s.code,{children:"fan mode"})})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"/home-assistant/integrations/climate/index.html#action-set-swing-mode",children:(0,r.jsx)(s.code,{children:"swing mode"})})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"/home-assistant/integrations/climate/index.html#action-set-swing-horizontal-mode",children:(0,r.jsx)(s.code,{children:"swing horizontal mode"})})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"/home-assistant/integrations/climate/index.html#action-set-preset-mode",children:(0,r.jsx)(s.code,{children:"set_preset_mode"})})}),`
`]}),`
`,(0,r.jsx)(t.P,{type:"note",title:"Note",children:(0,r.jsxs)(s.p,{children:[`
预设模式 `,(0,r.jsx)(s.strong,{children:"Away"})," 代表 Gree 的“8°C 制热模式”。"]})}),`
`,(0,r.jsxs)(s.h3,{id:"摆风模式",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#摆风模式",children:"#"}),"摆风模式"]}),`
`,(0,r.jsx)(s.p,{children:"垂直和水平气流方向均可独立控制，并支持精细的位置控制。"}),`
`,(0,r.jsx)(t.P,{type:"important",title:"Important",children:(0,r.jsxs)(s.p,{children:[`
垂直摆风模式的取值在 Home Assistant 2026.x 中发生了变化。如果您的自动化或脚本使用了旧值（`,(0,r.jsx)(s.code,{children:"off"}),"、",(0,r.jsx)(s.code,{children:"vertical"}),"、",(0,r.jsx)(s.code,{children:"horizontal"})," 或 ",(0,r.jsx)(s.code,{children:"both"}),"），则需要将其更新为下面列出的新值。"]})}),`
`,(0,r.jsx)(s.p,{children:"垂直摆风模式控制上/下气流方向，支持以下位置："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"default"}),"：设备默认位置"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"full_swing"}),"：全垂直扫风"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"fixed_upper"}),"：固定在上部位置"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"fixed_upper_middle"}),"：固定在中上部位置"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"fixed_middle"}),"：固定在中间位置"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"fixed_lower_middle"}),"：固定在中下部位置"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"fixed_lower"}),"：固定在下部位置"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"swing_upper"}),"：在上部范围内摆动"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"swing_upper_middle"}),"：在中上部范围内摆动"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"swing_middle"}),"：在中间范围内摆动"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"swing_lower_middle"}),"：在中下部范围内摆动"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"swing_lower"}),"：在下部范围内摆动"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"水平摆风模式控制左/右气流方向，支持以下位置："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"default"}),"：设备默认位置"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"full_swing"}),"：全水平扫风"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"left"}),"：固定在左侧位置"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"left_center"}),"：固定在左中位置"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"center"}),"：固定在中间位置"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"right_center"}),"：固定在右中位置"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"right"}),"：固定在右侧位置"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"switch",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#switch",children:"#"}),"Switch"]}),`
`,(0,r.jsx)(s.p,{children:"Gree 设备提供多个开关以控制各种功能："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"面板灯"}),"：打开/关闭前面板灯。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"静音模式"}),"：启用/禁用静音模式功能。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Xtra fan"}),"：启用/禁用额外风扇模式，以帮助去除盘管上的湿气。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"移除集成",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。"}),`
`,(0,r.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,r.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,r.jsx)(s.strong,{children:"删除"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"设备"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"集线器"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"服务"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["要确认，请选择",(0,r.jsx)(s.strong,{children:"删除"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,r.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,r.jsx)(s.strong,{children:"移除"}),"或",(0,r.jsx)(s.strong,{children:"保留"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,r.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(l,{...e})}):l(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fgree.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"支持的型号",text:"支持的型号",depth:2},{id:"climate",text:"Climate",depth:2},{id:"摆风模式",text:"摆风模式",depth:3},{id:"switch",text:"Switch",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Gree Climate",headingTitle:"Gree Climate",frontmatter:{title:"Gree Climate",ha_release:.117,ha_domain:"gree",ha_category:["Heat pumps & air conditioning"],ha_iot_class:"Local Polling",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@cmroche"],ha_platforms:["climate","diagnostics","switch"],description:"如何在 Home Assistant 中集成 Gree 智能设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何在 Home Assistant 中集成 Gree 智能设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:d})}}]);