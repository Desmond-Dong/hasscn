"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["yhp"],{DEB(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),o=r.r("A");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"powerfox-cloud",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#powerfox-cloud",children:"#"}),"Powerfox Cloud"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Powerfox Cloud"})," 集成 集成允许您通过其云 API 获取数据，从而在 Home Assistant 中收集 ",(0,n.jsx)(s.a,{href:"https://shop.powerfox.energy/collections/frontpage",rel:"noopener noreferrer",target:"_blank",children:"Poweropti"})," 设备的数据。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"https://www.powerfox.energy/",rel:"noopener noreferrer",target:"_blank",children:"Powerfox"})," 是一家德国公司，提供用于读取电、水、燃气和热量的智能电表（Poweropti）。他们拥有自己的云平台，您可以在该平台上监控设备的使用情况，并深入了解您的能源消耗。"]}),`
`,(0,n.jsx)(s.p,{children:"Powerfox FLOW 设备通过每日/每小时报告端点提供其测量数据，而其他设备则提供实时数据。"}),`
`,(0,n.jsx)(o.P,{type:"note",title:"Note",children:(0,n.jsxs)(s.p,{children:[`
如果您拥有 `,(0,n.jsx)(s.strong,{children:"PA 201901"}),"、",(0,n.jsx)(s.strong,{children:"PA 201902"})," 或 ",(0,n.jsx)(s.strong,{children:"PB 202001"}),"（poweropti+），并且希望在不依赖云端的情况下本地轮询您的设备，请参阅 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/powerfox_local.html",children:"Powerfox Local"})," 集成。"]})}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Powerfox Cloud hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=powerfox",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["转到 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[`在右下角，选择
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=powerfox",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Powerfox Cloud"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"配置参数",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置参数",children:"#"}),"配置参数"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Email"})}),"：您的 Powerfox 账户的电子邮箱地址。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Password"})}),"：您的 Powerfox 账户的密码。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"poweropti-设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#poweropti-设备",children:"#"}),"Poweropti 设备"]}),`
`,(0,n.jsxs)(s.p,{children:["目前并非所有 Poweropti 设备都受支持。请查看下面的列表，确认您的设备是否适用于此集成。如果您的设备尚不受支持，请创建",(0,n.jsx)(s.a,{href:"/home-assistant/help/index.html",children:"功能请求"}),"。"]}),`



































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"设备"}),(0,n.jsx)(s.th,{children:"类型"}),(0,n.jsx)(s.th,{children:"是否支持"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"PA 201901 / PA 201902"}),(0,n.jsx)(s.td,{children:"电表"}),(0,n.jsx)(s.td,{children:"是"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"PB 202001"}),(0,n.jsx)(s.td,{children:"电表"}),(0,n.jsx)(s.td,{children:"是"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"WA 201902"}),(0,n.jsx)(s.td,{children:"水表"}),(0,n.jsx)(s.td,{children:"是"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Powerfox FLOW"}),(0,n.jsx)(s.td,{children:"燃气表"}),(0,n.jsx)(s.td,{children:"是（报告）"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"HA 201902"}),(0,n.jsx)(s.td,{children:"热量表"}),(0,n.jsx)(s.td,{children:"是"})]})]})]}),`
`,(0,n.jsxs)(s.h2,{id:"数据更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(s.p,{children:"该集成每 10 秒轮询一次 Powerfox 云端。电表、热量表和水表返回实时快照。Powerfox FLOW 依赖于每小时/每日报告端点。协调器仍然每 10 秒轮询一次，但数值会在 Powerfox 发布新的报告数据块时刷新。"}),`
`,(0,n.jsxs)(s.h2,{id:"动作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作",children:"#"}),"动作"]}),`
`,(0,n.jsx)(s.p,{children:"此集成不提供额外的动作。"}),`
`,(0,n.jsxs)(s.h2,{id:"示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,n.jsxs)(s.h3,{id:"在用电量激增时收到提醒",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在用电量激增时收到提醒",children:"#"}),"在用电量激增时收到提醒"]}),`
`,(0,n.jsx)(s.p,{children:"使用此自动化来关注您的用电量突然出现的峰值。当 Powerfox 传感器报告的功率超过 4 kW 并持续两分钟时，Home Assistant 会发送通知，以便您快速做出反应（例如关闭大功率负载）。"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"YAML 自动化示例"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Powerfox high usage alert"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Notify me when the Powerfox meter reports sustained high power draw."'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" numeric_state"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.poweropti_power"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    above"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 4000"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    for"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      minutes"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 2"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.send_message"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.my_device"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      title"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "High consumption detected"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"Powerfox currently reports {{ states('sensor.poweropti_power') }} W.\""})]})]})})}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["请替换阈值数值，并将 ",(0,n.jsx)(s.code,{children:"notify"})," 目标替换为您安装中实际存在的实体。"]}),`
`,(0,n.jsxs)(s.h2,{id:"支持的功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsxs)(s.p,{children:["Powerfox 平台主要提供传感器，您可以在",(0,n.jsx)(s.a,{href:"https://www.home-assistant.io/energy",rel:"noopener noreferrer",target:"_blank",children:"能源仪表盘"}),"中使用它们。"]}),`
`,(0,n.jsxs)(s.h3,{id:"电表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电表",children:"#"}),"电表"]}),`
`,(0,n.jsx)(s.p,{children:"它将创建以下传感器："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Power (W)"}),"：测得的有功功率。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Energy usage (kWh)"}),"：自安装以来使用的能量。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Energy usage - low tariff (kWh)"}),"：低费率下的能量使用量。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Energy usage - high tariff (kWh)"}),"：高费率下的能量使用量。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Energy returned (kWh)"}),"：回馈到电网的能量。"]}),`
`]}),`
`,(0,n.jsx)(o.P,{type:"note",title:"Note",children:(0,n.jsx)(s.p,{children:`
只有当您的 Poweropti 设备支持时，能量费率传感器才可用。`})}),`
`,(0,n.jsxs)(s.h3,{id:"水表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#水表",children:"#"}),"水表"]}),`
`,(0,n.jsx)(s.p,{children:"它将创建以下传感器："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Cold water (m³)"}),"：冷水使用量。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Warm water (m³)"}),"：热水使用量。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"热量表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#热量表",children:"#"}),"热量表"]}),`
`,(0,n.jsx)(s.p,{children:"它将创建以下传感器："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Total energy (kWh)"}),"：已使用的能量。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Delta energy (kWh)"}),"：自上次更新以来使用的能量。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Total volume (m³)"}),"：已使用的水量。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Delta volume (m³)"}),"：自上次更新以来使用的水量。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"powerfox-flow-燃气表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#powerfox-flow-燃气表",children:"#"}),"Powerfox FLOW 燃气表"]}),`
`,(0,n.jsx)(s.p,{children:"FLOW 数据通过 Powerfox 报告端点公开，并提供每日/每小时汇总数据。该集成会创建："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Gas consumption today (m³)"}),"：今日消耗的燃气量。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Gas consumption energy today (kWh)"}),"：今日消耗的燃气能量。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Current gas consumption (m³)"}),"：当前燃气消耗速率。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Current gas consumption energy (kWh)"}),"：当前燃气能量消耗速率。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Gas cost today (€)"}),"：今日燃气总费用（需要在 Powerfox 应用中设置费率）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Minimum consumption today (m³)"}),"：截至今日观察到的最低每小时消耗量。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Maximum consumption today (m³)"}),"：截至今日观察到的最高每小时消耗量。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Average consumption today (m³)"}),"：截至今日观察到的平均每小时消耗量。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Minimum consumption energy today (kWh)"}),"：截至今日观察到的最低每小时能量消耗量。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Maximum consumption energy today (kWh)"}),"：截至今日观察到的最高每小时能量消耗量。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Average consumption energy today (kWh)"}),"：截至今日观察到的平均每小时能量消耗量。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Maximum gas cost today (€)"}),"：截至今日观察到的最高每小时燃气费用。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["基于能量的变体在实体注册表中",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认处于禁用状态"}),"。如果您在 Powerfox 中配置了燃气到 kWh 的转换，请启用它们。"]}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"费用传感器始终为零"}),`
`,(0,n.jsx)(s.p,{children:"只有在 Powerfox 应用中配置了费率时，Powerfox 才会发布货币字段。请在 Powerfox 应用中设置费率，然后等待下一次报告；一旦 API 公开这些字段，Home Assistant 传感器就会填充数据。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需执行额外步骤。"}),`
`,(0,n.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"设备"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集线器"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"服务"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["要确认，请选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(s.strong,{children:"移除"}),"或",(0,n.jsx)(s.strong,{children:"保留"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(t,{...e})}):t(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fpowerfox.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"配置参数",text:"配置参数",depth:3},{id:"poweropti-设备",text:"Poweropti 设备",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"动作",text:"动作",depth:2},{id:"示例",text:"示例",depth:2},{id:"在用电量激增时收到提醒",text:"在用电量激增时收到提醒",depth:3},{id:"支持的功能",text:"支持的功能",depth:2},{id:"电表",text:"电表",depth:3},{id:"水表",text:"水表",depth:3},{id:"热量表",text:"热量表",depth:3},{id:"powerfox-flow-燃气表",text:"Powerfox FLOW 燃气表",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Powerfox Cloud",headingTitle:"Powerfox Cloud",frontmatter:{title:"Powerfox Cloud",ha_release:2025.1,ha_domain:"powerfox",ha_integration_type:"hub",ha_category:["Meters & monitoring","Meters & leak detection"],ha_iot_class:"Cloud Polling",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@klaasnicolaas"],ha_platforms:["diagnostics","sensor"],description:"在 Home Assistant 中集成 Powerfox Cloud 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中集成 Powerfox Cloud 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:l})}}]);