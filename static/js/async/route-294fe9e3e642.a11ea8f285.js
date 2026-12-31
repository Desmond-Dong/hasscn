"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["pbb"],{sC3(e,s,r){r.N(s);var i=r.r("X1"),t=r.r("l");function n(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...t.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"saj-solar-inverter",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#saj-solar-inverter",children:"#"}),"SAJ Solar Inverter"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"SAJ 太阳能逆变器"}),"集成集成通过其本地网页界面轮询 ",(0,i.jsx)(s.a,{href:"https://www.saj-electric.com/",rel:"noopener noreferrer",target:"_blank",children:"SAJ"})," 太阳能逆变器，并将数值作为传感器呈现在 Home Assistant 中。"]}),`
`,(0,i.jsx)(s.p,{children:"在开始之前，请确保您可以在网络上的浏览器中打开逆变器的本地网页界面。并非每个 SAJ 连接模块都提供本地网页界面。"}),`
`,(0,i.jsx)(s.p,{children:"通过以太网模块连接的逆变器与通过 Wi-Fi 模块连接的逆变器有所不同。Wi-Fi 模块需要用户名和密码进行身份验证，而以太网模块则不需要。"}),`
`,(0,i.jsxs)(s.h2,{id:"支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(s.p,{children:"以下连接模块在提供本地网页界面的情况下，已知可与本集成配合使用："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"以太网连接模块"}),`
`,(0,i.jsx)(s.li,{children:"较旧的 Wi-Fi 模块，如 WiFi-D 和 OLED"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"不支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的设备",children:"#"}),"不支持的设备"]}),`
`,(0,i.jsx)(s.p,{children:"以下连接模块不受本集成支持："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"AIO3"}),"。该模块不提供本集成所需的本地网页界面。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 SAJ Solar Inverter hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=saj",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=saj",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"SAJ Solar Inverter"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"host"})}),"：SAJ 太阳能逆变器的 IP 地址。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"type"})}),"：连接模块类型：'ethernet' 或 'wifi'。默认值：'ethernet'。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"username"})}),"：登录 SAJ 太阳能逆变器的用户名（仅在类型为 'wifi' 时使用，但如果逆变器仍使用默认凭据（可能为空），则可以跳过）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"password"})}),"：登录 SAJ 太阳能逆变器的密码（仅在类型为 'wifi' 时使用，但如果逆变器仍使用默认凭据（可能为空），则可以跳过）。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"在设置过程中，系统会提示您选择连接类型（以太网或 Wi-Fi）并提供必要的信息。Wi-Fi 连接可能需要用户名和密码。"}),`
`,(0,i.jsxs)(s.h2,{id:"传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsxs)(s.h3,{id:"能源传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能源传感器",children:"#"}),"能源传感器"]}),`
`,(0,i.jsx)(s.p,{children:"本集成提供以下与能源相关的传感器："}),`























































`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"name"}),(0,i.jsx)(s.th,{children:"单位"}),(0,i.jsx)(s.th,{style:{textAlign:"left"},children:"描述"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"current_power"}),(0,i.jsx)(s.td,{children:"W"}),(0,i.jsx)(s.td,{style:{textAlign:"left"},children:"逆变器当前产生的功率。"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"today_yield"}),(0,i.jsx)(s.td,{children:"kWh"}),(0,i.jsx)(s.td,{style:{textAlign:"left"},children:"今日发电量。"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"today_time"}),(0,i.jsx)(s.td,{children:"h"}),(0,i.jsx)(s.td,{style:{textAlign:"left"},children:"逆变器今日运行时间。"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"today_max_current"}),(0,i.jsx)(s.td,{children:"W"}),(0,i.jsx)(s.td,{style:{textAlign:"left"},children:"今日最大瞬时功率。（仅适用于通过以太网模块的连接）"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"total_yield"}),(0,i.jsx)(s.td,{children:"kWh"}),(0,i.jsx)(s.td,{style:{textAlign:"left"},children:"累计总发电量。"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"total_time"}),(0,i.jsx)(s.td,{children:"h"}),(0,i.jsx)(s.td,{style:{textAlign:"left"},children:"逆变器总运行时间。"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"total_co2_reduced"}),(0,i.jsx)(s.td,{children:"kg"}),(0,i.jsx)(s.td,{style:{textAlign:"left"},children:"累计减少的 CO2（千克）。"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"temperature"}),(0,i.jsx)(s.td,{children:"°C"}),(0,i.jsx)(s.td,{style:{textAlign:"left"},children:"逆变器的温度。"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"state"}),(0,i.jsx)(s.td,{children:"N/A"}),(0,i.jsx)(s.td,{style:{textAlign:"left"},children:"逆变器的实时状态。"})]})]})]}),`
`,(0,i.jsxs)(s.h3,{id:"诊断传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#诊断传感器",children:"#"}),"诊断传感器"]}),`
`,(0,i.jsx)(s.p,{children:"本集成还提供诊断传感器，帮助您了解和排查与逆变器的连接问题。"}),`
`,(0,i.jsx)(s.p,{children:"诊断传感器包括："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"逆变器 IP 地址"})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"单位"}),"：无"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：显示 Home Assistant 当前用于连接逆变器的 IP 地址，当您的路由器分配动态 IP 地址时非常有用"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"连接类型"})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"单位"}),"：无"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：指示本集成是使用以太网模块还是 Wi-Fi 模块与逆变器通信"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"序列号"})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"单位"}),"：无"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：显示设备报告的逆变器序列号，可帮助您将 Home Assistant 中的设备与物理逆变器上的标签或 SAJ 网页界面中的条目进行匹配"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsx)(s.p,{children:"本集成不支持自动发现。请通过输入逆变器的 IP 地址或主机名手动进行设置。"}),`
`,(0,i.jsx)(s.p,{children:"对于 Wi-Fi 连接，请确保使用正确的凭据。"}),`
`,(0,i.jsxs)(s.p,{children:["如果设置失败是因为 Home Assistant 无法连接到逆变器，请确认您可以在浏览器中打开逆变器的本地网页界面。如果没有本地网页界面（例如使用 AIO3 模块），本集成将无法连接。请参阅",(0,i.jsx)(s.a,{href:"#unsupported-devices",children:"不支持的设备"}),"。"]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(n,{...e})}):n(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fsaj.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"不支持的设备",text:"不支持的设备",depth:2},{id:"配置",text:"配置",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"能源传感器",text:"能源传感器",depth:3},{id:"诊断传感器",text:"诊断传感器",depth:3},{id:"故障排除",text:"故障排除",depth:2}],title:"SAJ Solar Inverter",headingTitle:"SAJ Solar Inverter",frontmatter:{title:"SAJ Solar Inverter",ha_release:.1,ha_domain:"saj",related:[{docs:"/docs/configuration/"},{title:"配置文件"}],ha_integration_type:"hub",ha_category:["Solar & batteries"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@fredericvl","@edurenye"],ha_platforms:["sensor"],description:"将 SAJ 太阳能逆变器连接到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 SAJ 太阳能逆变器连接到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:d})}}]);