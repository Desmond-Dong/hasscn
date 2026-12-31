"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["rxo"],{DzE(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l");function a(s){let e={a:"a",code:"code",details:"details",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"SolaX Power"})," 集成 将 Home Assistant 连接到 Solax 太阳能逆变器。Solax 逆变器可以连接到家庭 Wi-Fi 网络并暴露 REST API。此集成会获取诸如光伏发电量、电池电量和功率，以及回馈到电网的电量等信息。"]}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 SolaX Power device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=solax",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[`在右下角，选择
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=solax",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"SolaX Power"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"逆变器型号选择",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#逆变器型号选择",children:"#"}),"逆变器型号选择"]}),`
`,(0,n.jsx)(e.p,{children:"此集成会自动检测您的逆变器型号。如果自动检测出多个兼容的逆变器型号，您可以在设置过程中从下拉列表中手动选择您的逆变器型号。"}),`
`,(0,n.jsxs)(e.h3,{id:"可选的模板传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可选的模板传感器",children:"#"}),"可选的模板传感器"]}),`
`,(0,n.jsxs)(e.p,{children:["如果您想转换来自多个面板的数值，或查看房屋的总用电量，可以使用",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/template.html",children:"模板平台"}),"。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry for template platform"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"sensor"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Total PV power"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    unit_of_measurement"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "W"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    state"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"{{ (states('sensor.pv1_power') | float(default=0)) + (states('sensor.pv2_power') | float(default=0)) }}\""})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Load power"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    unit_of_measurement"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "W"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    state"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"{{ (states('sensor.power_now') | float(default=0)) - (states('sensor.exported_power') | float(default=0)) }}\""})]})]})})}),`
`,(0,n.jsxs)(e.h3,{id:"配置能源仪表盘",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置能源仪表盘",children:"#"}),"配置能源仪表盘"]}),`
`,(0,n.jsx)(e.p,{children:"通常，您需要在能源仪表盘中配置来自逆变器的至少 3 个传感器："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["用于",(0,n.jsx)(e.strong,{children:"电网用电"}),"（Grid Consumption）的用电传感器（单位为 kWh）。"]}),`
`,(0,n.jsxs)(e.li,{children:["用于",(0,n.jsx)(e.strong,{children:"回馈电网"}),"（Return to grid）的馈电传感器（单位为 kWh），例如您未消耗而是回馈到电网的太阳能电池板电量。"]}),`
`,(0,n.jsxs)(e.li,{children:["用于",(0,n.jsx)(e.strong,{children:"太阳能发电"}),"（Solar production）的并网发电量传感器（单位为 kWh）。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["如果您的逆变器报告电池电量和功率，您还可以将电池添加到能源仪表盘中。配置可用的电池充电和放电能量传感器，以及用于",(0,n.jsx)(e.strong,{children:"当前"}),"（Now）标签页上",(0,n.jsx)(e.strong,{children:"能源分布"}),"卡片的电池功率传感器。"]}),`
`,(0,n.jsxs)(e.p,{children:["请检查电池功率传感器报告的方向。如果它在充电时报告正值、放电时报告负值，请将",(0,n.jsx)(e.strong,{children:"功率测量类型"}),"设置为",(0,n.jsx)(e.strong,{children:"反向"}),"（Inverted）。这会使",(0,n.jsx)(e.strong,{children:"当前"}),"（Now）标签页上的",(0,n.jsx)(e.strong,{children:"能源分布"}),"卡片使用预期的电池功率方向。"]})]})}function o(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(a,{...s})}):a(s)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fsolax.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"逆变器型号选择",text:"逆变器型号选择",depth:3},{id:"可选的模板传感器",text:"可选的模板传感器",depth:3},{id:"配置能源仪表盘",text:"配置能源仪表盘",depth:3}],title:"SolaX Power",headingTitle:"",frontmatter:{title:"SolaX Power",ha_release:.94,ha_domain:"solax",ha_integration_type:"device",ha_category:["Solar & batteries"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@squishykid","@Darsstar"],ha_platforms:["sensor"],description:"在 Home Assistant 中集成 Solax 传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中集成 Solax 传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:o})}}]);