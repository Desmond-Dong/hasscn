"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["rvt"],{Xv(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),o=r.r("A");function l(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"powerfox-local",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#powerfox-local",children:"#"}),"Powerfox Local"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Powerfox Local"})," 集成 集成允许您通过本地网络直接从 ",(0,i.jsx)(s.a,{href:"https://shop.powerfox.energy/collections/frontpage",rel:"noopener noreferrer",target:"_blank",children:"Poweropti"})," 设备收集数据，而无需依赖 Powerfox 云端 API。"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"https://www.powerfox.energy/",rel:"noopener noreferrer",target:"_blank",children:"Powerfox"})," 是一家德国公司，提供用于读取电力、水、燃气和热能的智能电表（Poweropti）。此集成直接与您本地网络上的设备通信，提供更快的更新速度，且不依赖互联网连接或 Powerfox 云服务。"]}),`
`,(0,i.jsx)(o.P,{type:"note",title:"Note",children:(0,i.jsxs)(s.p,{children:[`
此集成仅支持`,(0,i.jsx)(s.strong,{children:"电表"}),"。如果您需要支持水表、燃气表或热能表，或者更倾向于使用 Powerfox 云端 API，请参阅 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/powerfox.html",children:"Powerfox"})," 集成。"]})}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["使用本地接口需要订阅 ",(0,i.jsx)(s.strong,{children:"powerfox PRO Service"}),"。PRO Service 可在 ",(0,i.jsx)(s.a,{href:"https://shop.powerfox.energy/",rel:"noopener noreferrer",target:"_blank",children:"powerfox Shop"})," 购买。"]}),`
`,(0,i.jsxs)(s.li,{children:["您的 Poweropti 设备必须运行 ",(0,i.jsx)(s.strong,{children:"v2.02.07 或更高版本的固件"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(s.p,{children:"以下 Poweropti 型号支持本地接口："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"PA 201901"}),`
`,(0,i.jsx)(s.li,{children:"PA 201902"}),`
`,(0,i.jsx)(s.li,{children:"PB 202001 (poweropti+)"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Powerfox Local device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=powerfox_local",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=powerfox_local",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Powerfox Local"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"配置参数",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置参数",children:"#"}),"配置参数"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Host"})}),"：您的 Poweropti 设备在本地网络上的主机名或 IP 地址。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"API key"})}),"：您的 Poweropti 设备的 API 密钥。默认值为设备标签上印制的 12 位设备 ID（例如，",(0,i.jsx)(s.code,{children:"1097bd725557"}),"）。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"自动发现",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动发现",children:"#"}),"自动发现"]}),`
`,(0,i.jsx)(s.p,{children:"如果您的 Poweropti 设备与 Home Assistant 处于同一网络，它将通过 mDNS/Zeroconf 自动被发现。您只需确认设置即可，无需手动输入主机或 API 密钥。"}),`
`,(0,i.jsxs)(s.h2,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(s.p,{children:"该集成每 5 秒轮询一次 Poweropti 设备，并提供实时测量数据。"}),`
`,(0,i.jsxs)(s.h2,{id:"动作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作",children:"#"}),"动作"]}),`
`,(0,i.jsx)(s.p,{children:"此集成不提供额外的动作。"}),`
`,(0,i.jsxs)(s.h2,{id:"示例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,i.jsxs)(s.h3,{id:"在用电量激增时收到警报",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在用电量激增时收到警报",children:"#"}),"在用电量激增时收到警报"]}),`
`,(0,i.jsx)(s.p,{children:"使用此自动化来关注您的用电量突然出现的峰值。当 Poweropti 传感器报告的功率超过 4 kW 并持续两分钟时，Home Assistant 会发送通知，以便您快速做出反应（例如关闭大功率负载）。"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"YAML 自动化示例"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Powerfox high usage alert"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Notify me when the Poweropti meter reports sustained high power draw."'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" numeric_state"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.poweropti_power"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    above"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 4000"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    for"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      minutes"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 2"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.send_message"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.my_device"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      title"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "High consumption detected"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"Poweropti currently reports {{ states('sensor.poweropti_power') }} W.\""})]})]})})}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["请将阈值和 ",(0,i.jsx)(s.code,{children:"notify"})," 目标替换为您安装中实际存在的实体。"]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(s.p,{children:["Powerfox Local 平台提供可在您的",(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/energy",rel:"noopener noreferrer",target:"_blank",children:"能源仪表盘"}),"中使用的传感器。"]}),`
`,(0,i.jsxs)(s.h3,{id:"电表",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电表",children:"#"}),"电表"]}),`
`,(0,i.jsx)(s.p,{children:"它将创建以下传感器："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Power (W)"}),"：当前测量的有功功率。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Energy usage (Wh)"}),"：自安装以来的总用电量。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Energy usage - high tariff (Wh)"}),"：高费率时段的用电量。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Energy usage - low tariff (Wh)"}),"：低费率时段的用电量。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Energy return (Wh)"}),"：回馈到电网的电量。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"无法连接到设备"}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"确保 Poweropti 设备已通电，并与 Home Assistant 连接到同一网络。"}),`
`,(0,i.jsxs)(s.li,{children:[`验证主机（IP 地址或主机名）和 API 密钥是否正确。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"默认 API 密钥是设备标签上印制的 12 位设备 ID。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"401 Unauthorized error"}),`
`,(0,i.jsxs)(s.p,{children:["本地接口仅在拥有有效的 ",(0,i.jsx)(s.strong,{children:"powerfox PRO Service"})," 订阅时可用。"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"验证您的设备是否已在 Powerfox 应用或商店中激活 PRO Service。"}),`
`,(0,i.jsxs)(s.li,{children:["同时，请确保您设备的固件版本为 ",(0,i.jsx)(s.em,{children:"v2.02.07 或更高"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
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
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(l,{...e})}):l(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fpowerfox_local.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"配置",text:"配置",depth:2},{id:"配置参数",text:"配置参数",depth:3},{id:"自动发现",text:"自动发现",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"动作",text:"动作",depth:2},{id:"示例",text:"示例",depth:2},{id:"在用电量激增时收到警报",text:"在用电量激增时收到警报",depth:3},{id:"支持的功能",text:"支持的功能",depth:2},{id:"电表",text:"电表",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Powerfox Local",headingTitle:"Powerfox Local",frontmatter:{title:"Powerfox Local",ha_release:2026.3,ha_domain:"powerfox_local",ha_integration_type:"device",ha_category:["Meters & monitoring"],ha_iot_class:"Local Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@klaasnicolaas"],ha_platforms:["diagnostics","sensor"],description:"介绍如何在本地将 Powerfox 设备与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"介绍如何在本地将 Powerfox 设备与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);