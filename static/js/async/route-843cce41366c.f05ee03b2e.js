"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["8v2"],{oYR(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",h5:"h5",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"electricity-maps",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#electricity-maps",children:"#"}),"Electricity Maps"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Electricity Maps"})," 集成（原名为 CO2Signal）会查询 ",(0,i.jsx)(s.a,{href:"https://app.electricitymaps.com/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Electricity Maps"}),` API，以获取特定区域的 CO2 强度。
可以通过家庭位置、纬度/经度或区域键（zone key）为你的家庭收集数据。`]}),`
`,(0,i.jsxs)(s.p,{children:["此 API 使用与 ",(0,i.jsx)(s.a,{href:"https://app.electricitymaps.com/map/",rel:"noopener noreferrer",target:"_blank",children:"Electricity Maps 应用"}),` 所示相同的数据。
并非世界上所有国家/地区都受支持，因此在设置集成之前，请检查该应用以验证本地可用性。`]}),`
`,(0,i.jsxs)(s.h2,{id:"使用场景",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,i.jsx)(s.p,{children:"Electricity Maps 集成可帮助你实时了解电网的碳强度。此信息可用于："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"在碳强度较低的时段安排高能耗任务（例如为电动汽车充电或运行电器）。"}),`
`,(0,i.jsx)(s.li,{children:"创建响应电网条件变化的自动化。"}),`
`,(0,i.jsx)(s.li,{children:"可视化你所在区域在迈向更清洁能源方面的进展。"}),`
`,(0,i.jsx)(s.li,{children:"了解天气条件如何影响你所在区域的可再生能源可用性。"}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/energy/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/energy.svg",alt:"Open Energy Dashboard in your Home Assistant instance."})})," 中跟踪你家庭能源使用的碳影响。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.p,{children:["要配置并使用此集成，你需要通过在 ",(0,i.jsx)(s.a,{href:"https://app.electricitymaps.com/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Electricity Maps Home Assistant 页面"})," 上激活 Home Assistant 访问权限，从 Electricity Maps 获取免费的 API 密钥。"]}),`
`,(0,i.jsxs)(s.p,{children:["请注意，API 密钥仅限于一个位置，称为区域（zone）。区域表示特定的电网区域。这些区域与你的公用事业提供商不匹配。激活访问时，你需要为家庭位置选择并指定区域。例如，美国有多个区域，如 ",(0,i.jsx)(s.code,{children:"US-CENT-SWPP"}),"（Southwest Power Pool）、",(0,i.jsx)(s.code,{children:"US-CAR-DUK"}),"（Duke Energy Carolinas）或 ",(0,i.jsx)(s.code,{children:"US-CAR-CPLE"}),"（Duke Energy Progress East）。"]}),`
`,(0,i.jsx)(s.p,{children:"要查找你的区域标识符，你可以："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["检查 ",(0,i.jsx)(s.a,{href:"https://app.electricitymaps.com/map/live/fifteen_minutes",rel:"noopener noreferrer",target:"_blank",children:"Electricity Maps 应用"}),"，查看哪个区域覆盖你的位置。你可以从 URL 获取确切的区域键。对于法国，URL 类似于 ",(0,i.jsx)(s.code,{children:".../map/zone/FR/live/..."}),"。区域键位于 ",(0,i.jsx)(s.code,{children:".../zone/{zone key}"})," 之后。在此示例中，区域键为 ",(0,i.jsx)(s.code,{children:"FR"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["使用 ",(0,i.jsx)(s.a,{href:"https://app.electricitymaps.com/coverage",rel:"noopener noreferrer",target:"_blank",children:"覆盖范围表"})," 按地理区域查找区域。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Electricity Maps service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=co2signal",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=co2signal",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Electricity Maps"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"该集成在设置时提供以下配置选项："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"位置"})}),"：在以下选项中选择：使用 Home Assistant 配置的家庭位置、特定区域键，或自定义纬度/经度坐标。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"API 密钥"})}),"：激活访问后，在 ",(0,i.jsx)(s.a,{href:"https://app.electricitymaps.com/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Electricity Maps Home Assistant 页面"})," 上显示的 API 密钥。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"当基于纬度/经度配置位置时，系统会提示你输入以下内容："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"纬度"})}),"：你家庭位置的纬度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"经度"})}),"：你家庭位置的经度。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"当基于区域键配置位置时，系统会提示你输入以下内容："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"区域键"})}),"：你家庭位置的区域键。对于大多数国家/地区，这是两位字母的 ISO 3166-1 alpha-2 国家/地区代码（例如，德国的 ",(0,i.jsx)(s.code,{children:"DE"}),"，英国的 ",(0,i.jsx)(s.code,{children:"GB"}),"）。但是，对于美国，你需要指定包含特定电网区域的区域键，例如 Southwest Power Pool 的 ",(0,i.jsx)(s.code,{children:"US-CENT-SWPP"}),"、Duke Energy Carolinas 的 ",(0,i.jsx)(s.code,{children:"US-CAR-DUK"}),"，或 Duke Energy Progress East 的 ",(0,i.jsx)(s.code,{children:"US-CAR-CPLE"}),"。你可以在 ",(0,i.jsx)(s.a,{href:"https://app.electricitymaps.com",rel:"noopener noreferrer",target:"_blank",children:"Electricity Maps 应用"})," 中找到区域键，或使用 ",(0,i.jsx)(s.a,{href:"https://app.electricitymaps.com/developer-hub/api/reference#zones",rel:"noopener noreferrer",target:"_blank",children:"Zones API 参考"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(s.h3,{id:"传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsx)(s.p,{children:"该集成会为每个已配置的位置创建两个传感器："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"碳强度"}),"：显示你所在区域电力生产的碳强度，单位为 gCO2eq/kWh（每千瓦时二氧化碳当量的克数）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"化石燃料百分比"}),"：显示当前电网中有多少比例的电力生产依赖化石燃料。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"示例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,i.jsxs)(s.h3,{id:"创建仪表盘卡片",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建仪表盘卡片",children:"#"}),"创建仪表盘卡片"]}),`
`,(0,i.jsx)(s.p,{children:"你可以创建仪表卡片来可视化电力的碳强度："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" gauge"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"entity"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.electricity_maps_carbon_intensity"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Carbon Intensity"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"min"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"max"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 500"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"severity"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  green"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  yellow"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 150"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  red"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 300"})]})]})})}),`
`,(0,i.jsxs)(s.h3,{id:"自动化示例在碳强度低时运行电器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化示例在碳强度低时运行电器",children:"#"}),"自动化示例：在碳强度低时运行电器"]}),`
`,(0,i.jsx)(s.p,{children:"此自动化会在碳强度降至特定阈值以下时启动洗碗机："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Run Dishwasher at Low Carbon Intensity"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Starts the dishwasher when carbon intensity is low"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" numeric_state"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.electricity_maps_carbon_intensity"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    below"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 100"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    for"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      minutes"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 10"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    after"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "22:00:00"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    before"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "06:00:00"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" binary_sensor.dishwasher_ready"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    state"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" switch.turn_on"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" switch.dishwasher"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.send_message"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.my_device"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"Dishwasher started during low carbon intensity period ({{ states('sensor.electricity_maps_carbon_intensity') }} gCO2eq/kWh)\""})]})]})})}),`
`,(0,i.jsxs)(s.h3,{id:"创建历史记录图表以跟踪变化",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建历史记录图表以跟踪变化",children:"#"}),"创建历史记录图表以跟踪变化"]}),`
`,(0,i.jsx)(s.p,{children:"将此添加到你的仪表盘，以跟踪碳强度在一天中的变化："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" history-graph"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"entities"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"entity"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.electricity_maps_carbon_intensity"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    name"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Carbon Intensity"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"hours_to_show"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 24"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"refresh_interval"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 60"})]})]})})}),`
`,(0,i.jsxs)(s.h3,{id:"能源仪表盘集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能源仪表盘集成",children:"#"}),"能源仪表盘集成"]}),`
`,(0,i.jsx)(s.p,{children:"设置完成后，Electricity Maps 集成会自动用于能源仪表盘。碳强度数据会在能源仪表盘中显示为实时仪表，展示你家庭用电的碳足迹。"}),`
`,(0,i.jsx)(s.p,{children:"你无需手动配置任何内容——能源仪表盘会自动检测并使用该集成，根据你的能源消耗和当前电网碳强度来计算并显示你家庭的碳排放。"}),`
`,(0,i.jsx)(s.p,{children:"要查看此信息："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["导航到 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/energy/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/energy.svg",alt:"Open Energy Dashboard in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"在仪表盘中查找碳强度仪表。"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"如果你在能源仪表盘中看不到碳信息："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"确保 Electricity Maps 集成已正确设置并正常工作。"}),`
`,(0,i.jsx)(s.li,{children:"确认你已在 Home Assistant 中配置能源监控。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(s.p,{children:"该集成默认每 15 分钟从 Electricity Maps API 轮询 数据。实际更新频率可能受你的 API 套餐的速率限制约束。"}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["API 密钥仅限于一个区域。区域表示特定的电网区域。激活访问时你需要指定该区域。你可以在 ",(0,i.jsx)(s.a,{href:"https://app.electricitymaps.com/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Electricity Maps Home Assistant 页面"})," 上更改区域。如果你需要更改区域，则需要删除并重新配置该集成。"]}),`
`,(0,i.jsx)(s.li,{children:"并非所有地理区域都受 Electricity Maps 支持。请查看其应用以了解你所在区域是否有覆盖。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.h3,{id:"集成设置失败",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成设置失败",children:"#"}),"集成设置失败"]}),`
`,(0,i.jsxs)(s.h4,{id:"症状设置期间显示给定的令牌无效",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设置期间显示给定的令牌无效",children:"#"}),"症状：设置期间显示“给定的令牌无效”"]}),`
`,(0,i.jsx)(s.p,{children:"如果你在设置期间看到令牌无效错误，你的 API 密钥可能无效或已过期。"}),`
`,(0,i.jsxs)(s.h5,{id:"解决方法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["确认你已从 ",(0,i.jsx)(s.a,{href:"https://app.electricitymaps.com/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Electricity Maps Home Assistant 页面"})," 正确复制 API 密钥。"]}),`
`,(0,i.jsxs)(s.li,{children:["检查你的 Home Assistant 访问权限在 ",(0,i.jsx)(s.a,{href:"https://app.electricitymaps.com/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Electricity Maps Home Assistant 页面"})," 上是否仍然有效。"]}),`
`,(0,i.jsx)(s.li,{children:"如果问题仍然存在，请尝试生成新的 API 密钥。"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"症状设置期间显示所选位置没有可用数据",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设置期间显示所选位置没有可用数据",children:"#"}),"症状：设置期间显示“所选位置没有可用数据”"]}),`
`,(0,i.jsx)(s.p,{children:"如果你收到“所选位置没有可用数据”错误，则你提供的坐标或区域键可能不受 Electricity Maps 支持，或者可能存在区域不匹配。"}),`
`,(0,i.jsxs)(s.h5,{id:"解决方法-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["检查 ",(0,i.jsx)(s.a,{href:"https://app.electricitymaps.com",rel:"noopener noreferrer",target:"_blank",children:"Electricity Maps 应用"})," 以验证你所在位置的覆盖情况。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果使用区域键，请确认你使用的是正确格式。例如，对于美国，你应该使用像 ",(0,i.jsx)(s.code,{children:"US-CENT-SWPP"})," 这样的特定区域键，而不是仅使用 ",(0,i.jsx)(s.code,{children:"US"}),"。对于国家级数据，请使用两位 ISO 国家/地区代码。"]}),`
`,(0,i.jsxs)(s.li,{children:["确保你在 Home Assistant 中输入的区域键与激活访问时选择的区域一致。如果你需要更改区域，请在 ",(0,i.jsx)(s.a,{href:"https://app.electricitymaps.com/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Electricity Maps Home Assistant 页面"})," 上更改，然后删除并重新配置该集成。"]}),`
`,(0,i.jsx)(s.li,{children:"尝试使用区域键而不是坐标。这样更准确，也更不容易出错。"}),`
`,(0,i.jsx)(s.li,{children:"如果你的确切位置不受支持，请尝试使用最近的支持位置。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"传感器显示不可用",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器显示不可用",children:"#"}),"传感器显示“不可用”"]}),`
`,(0,i.jsx)(s.p,{children:"如果成功设置后传感器显示为“不可用”，则 API 连接可能存在问题。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"检查你的互联网连接。"}),`
`,(0,i.jsx)(s.li,{children:"确认你的 API 密钥当天仍有可用配额。"}),`
`,(0,i.jsx)(s.li,{children:"检查 Electricity Maps 服务是否正在经历停机。"}),`
`,(0,i.jsx)(s.li,{children:"如果问题仍然存在，请重启 Home Assistant。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成遵循标准集成移除流程。无需额外步骤。"}),`
`,(0,i.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(s.strong,{children:"删除"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"设备"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"集线器"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"服务"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["要确认，请选择",(0,i.jsx)(s.strong,{children:"删除"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(s.strong,{children:"移除"}),"或",(0,i.jsx)(s.strong,{children:"保留"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(l,{...e})}):l(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fco2signal.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"示例",text:"示例",depth:2},{id:"创建仪表盘卡片",text:"创建仪表盘卡片",depth:3},{id:"自动化示例在碳强度低时运行电器",text:"自动化示例：在碳强度低时运行电器",depth:3},{id:"创建历史记录图表以跟踪变化",text:"创建历史记录图表以跟踪变化",depth:3},{id:"能源仪表盘集成",text:"能源仪表盘集成",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"集成设置失败",text:"集成设置失败",depth:3},{id:"症状设置期间显示给定的令牌无效",text:"症状：设置期间显示“给定的令牌无效”",depth:4},{id:"症状设置期间显示所选位置没有可用数据",text:"症状：设置期间显示“所选位置没有可用数据”",depth:4},{id:"传感器显示不可用",text:"传感器显示“不可用”",depth:3},{id:"解决方法-2",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Electricity Maps",headingTitle:"Electricity Maps",frontmatter:{title:"Electricity Maps",ha_release:.87,ha_domain:"co2signal",ha_integration_type:"service",ha_category:["Energy"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@jpbede","@VIKTORVAV99"],ha_platforms:["diagnostics","sensor"],description:"有关如何在 Home Assistant 中使用 Electricity Maps（原名为 CO2Signal）数据的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何在 Home Assistant 中使用 Electricity Maps（原名为 CO2Signal）数据的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);