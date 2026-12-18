"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["0jv"],{UY4(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l");function l(s){let e={a:"a",code:"code",h2:"h2",img:"img",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"FleetGO"})," 集成 允许您将配备 ",(0,n.jsx)(e.a,{href:"https://fleetgo.com",rel:"noopener noreferrer",target:"_blank",children:"FleetGO"})," 硬件的车辆集成到 Home Assistant 中。它可以让您查看车辆的某些详细信息，还可以在地图上显示您的车辆。"]}),`
`,(0,n.jsxs)(e.h2,{id:"设置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置",children:"#"}),"设置"]}),`
`,(0,n.jsxs)(e.p,{children:["要使用此 集成，您需要一个 ",(0,n.jsx)(e.strong,{children:"API key"})," 和 ",(0,n.jsx)(e.strong,{children:"API secret"}),"，可以通过联系 ",(0,n.jsx)(e.a,{href:"mailto:info@fleetgo.com?subject=API%20Key",children:"info@fleetgo.com"})," 来申请。"]}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsxs)(e.p,{children:["要在您的安装中使用此设备追踪器，请将以下内容添加到您的 ",(0,n.jsx)(e.code,{children:"configuration.yaml"}),` 文件中。
更改 `,(0,n.jsx)(e.code,{children:"configuration.yaml"})," 文件后，",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/index.html#reloading-the-configuration-to-apply-changes",children:"重启 Home Assistant"})," 以应用更改。  该集成现在显示在集成页面的 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 下方。其实体列在集成卡片本身以及 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/entities/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/entities.svg",alt:"Open Entities in your Home Assistant instance."})})," 标签页上。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"device_tracker"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"platform"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" fleetgo"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    client_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" YOUR_CLIENT_ID"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    client_secret"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" YOUR_CLIENT_SECRET"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    username"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" YOUR_FLEETGO_USERNAME"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    password"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" YOUR_FLEETGO_PASSWORD"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    include"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"LICENSE_PLATE"})]})]})})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"client_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 用于连接 FleetGO API 的客户端 ID。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"client_secret"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 用于连接 FleetGO API 的客户端密钥。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"username"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 您的 FleetGO 用户名。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"password"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 您的 FleetGO 密码。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"include"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 要包含的车牌列表，如果未指定，则将添加所有车辆。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:["有关如何配置要追踪的人员的说明，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/device_tracker/index.html",children:"设备追踪器集成页面"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"可用属性",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可用属性",children:"#"}),"可用属性"]}),`

















































































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"属性"}),(0,n.jsx)(e.th,{children:"描述"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"latitude"}),(0,n.jsx)(e.td,{children:"您的车辆的纬度"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"longitude"}),(0,n.jsx)(e.td,{children:"您的车辆的经度"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"altitude"}),(0,n.jsx)(e.td,{children:"您的车辆的海拔高度"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"id"}),(0,n.jsx)(e.td,{children:"用于标识您车辆的标识符"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"make"}),(0,n.jsx)(e.td,{children:"车辆的品牌"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"model"}),(0,n.jsx)(e.td,{children:"您的车辆的型号"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"license_plate"}),(0,n.jsx)(e.td,{children:"车牌号"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"active"}),(0,n.jsx)(e.td,{children:"发动机当前是否处于运行状态"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"odo"}),(0,n.jsx)(e.td,{children:"里程表读数（公里）"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"speed"}),(0,n.jsx)(e.td,{children:"您的车辆的当前速度，单位为 KM/h"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"last_seen"}),(0,n.jsx)(e.td,{children:"您的车辆上次与 API 通信的日期和时间"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"fuel_level"}),(0,n.jsx)(e.td,{children:"车辆的燃油液位 [1]"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"malfunction_light"}),(0,n.jsx)(e.td,{children:"是否有任何故障指示灯亮起 [1]"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"coolant_temperature"}),(0,n.jsx)(e.td,{children:"冷却液温度 [1]"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"power_voltage"}),(0,n.jsx)(e.td,{children:"硬件测量的电源电压 [1]"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"distance_from_home"}),(0,n.jsx)(e.td,{children:"您的车辆距离 Home Assistant 家庭位置有多远"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"current_max_speed"}),(0,n.jsx)(e.td,{children:"设备当前所在道路的最高限速（如果可用）"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"current_address"}),(0,n.jsx)(e.td,{children:"包含设备当前所在地址信息的对象。它会解析为距离设备坐标最近的地址。"})]})]})]}),`
`,(0,n.jsx)(e.p,{children:"[1] 仅在某些车辆和硬件版本上可用。"})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(l,{...s})}):l(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ffleetgo.md"]={toc:[{id:"设置",text:"设置",depth:2},{id:"配置",text:"配置",depth:2},{id:"可用属性",text:"可用属性",depth:2}],title:"FleetGO",headingTitle:"",frontmatter:{title:"FleetGO",ha_release:.76,ha_domain:"fleetgo",related:[{docs:"/docs/configuration/"},{title:"配置文件"}],ha_category:["Cars & EVs","Trackers"],ha_iot_class:"Cloud Polling",ha_quality_scale:"legacy",ha_platforms:["device_tracker"],description:"关于如何将 FleetGO 用作设备追踪器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何将 FleetGO 用作设备追踪器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:t})}}]);