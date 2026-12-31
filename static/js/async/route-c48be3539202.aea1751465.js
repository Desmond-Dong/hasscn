"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["nkt"],{uWY(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l"),t=i.r("A");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"cielo-home",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#cielo-home",children:"#"}),"Cielo Home"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Cielo Home"})," 集成 集成允许您通过基于云的 ",(0,r.jsx)(s.strong,{children:"Cielo Connect API"}),"，直接在 Home Assistant 中控制 ",(0,r.jsx)(s.a,{href:"https://www.cielowigle.com",rel:"noopener noreferrer",target:"_blank",children:"Cielo"})," 设备。"]}),`
`,(0,r.jsxs)(s.h2,{id:"支持的设备",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Cielo Home"})," 集成 集成支持以下设备。"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Cielo Breez Max"}),"：适用于迷你分体式空调的智能温控器。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Cielo Breez Edge Pro"}),"：适用于迷你分体式空调的智能温控器。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Cielo Thermostat Eco"}),"：适用于中央空调（HVAC）系统的智能温控器。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Cielo Smart Thermostat"}),"：适用于中央空调（HVAC）系统的智能温控器。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(s.p,{children:"在将 Cielo 设备与 Home Assistant 集成之前，请确保："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["您的 Cielo 设备已在 ",(0,r.jsx)(s.strong,{children:"Cielo Home"})," 应用中注册。"]}),`
`,(0,r.jsx)(s.li,{children:"该设备属于上面列出的受支持设备。"}),`
`,(0,r.jsx)(s.li,{children:"该设备已配置遥控器（自动或手动）。"}),`
`,(0,r.jsx)(s.li,{children:"您的 Home Assistant 服务器可以访问互联网。"}),`
`,(0,r.jsx)(s.li,{children:"在继续之前，请确保 Cielo 设备与 Home Assistant 完全兼容。"}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"重要的-api-密钥规则",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重要的-api-密钥规则",children:"#"}),"重要的 API 密钥规则"]}),`
`,(0,r.jsx)(s.p,{children:"为了保障安全并防止未经授权的访问，Cielo 实施了以下 API 安全限制："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"每个 API 密钥只能使用一次。"}),`
`,(0,r.jsx)(s.li,{children:"在当前密钥被撤销之前，无法生成新的 API 密钥。"}),`
`,(0,r.jsx)(s.li,{children:"每月最多可生成 3 个密钥。"}),`
`,(0,r.jsx)(s.li,{children:"生成新的 API 密钥后，请等待 60 秒，它才会显示在屏幕上。"}),`
`,(0,r.jsx)(s.li,{children:"撤销 API 密钥后，Home Assistant 将立即或在约一分钟内断开连接。"}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"获取-api-密钥",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取-api-密钥",children:"#"}),"获取 API 密钥"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["访问 ",(0,r.jsx)(s.a,{href:"https://home.cielowigle.com",rel:"noopener noreferrer",target:"_blank",children:"Cielo Web Portal"}),"。"]}),`
`,(0,r.jsx)(s.li,{children:"通过选择左上角的汉堡菜单图标 [mdi:menu] 打开菜单。"}),`
`,(0,r.jsxs)(s.li,{children:["在侧边栏中选择 ",(0,r.jsx)(s.strong,{children:"Home Assistant"}),"。"]}),`
`,(0,r.jsx)(s.li,{children:"将显示 API 密钥。从对话框中复制该 API 密钥。"}),`
`]}),`
`,(0,r.jsx)(t.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(s.p,{children:[`
如果出现 `,(0,r.jsx)(s.strong,{children:"This key is already used"})," 消息，您必须先撤销旧密钥，然后才能生成新密钥。"]})}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Cielo Home hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=cielo_home",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=cielo_home",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Cielo Home"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"API key"})}),"：来自您的 Cielo Home 账户的 API 密钥。获取方法请参见",(0,r.jsx)(s.a,{href:"#obtaining-an-api-key",children:"获取 API 密钥"}),"。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"如果身份验证成功，Home Assistant 将自动为账户中所有受支持的 Cielo 设备创建 climate 实体和传感器实体。"}),`
`,(0,r.jsxs)(t.P,{type:"note",title:"Note",children:[(0,r.jsx)(s.p,{children:`
如果在 Home Assistant 中配置集成之后添加或设置了新的 Cielo 设备，您必须重新加载该集成：`}),(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"Cielo Home"}),"，然后在右角选择三个点 [mdi:dots-vertical] 菜单。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"Reload"}),`。
:::`]}),`
`]}),(0,r.jsxs)(s.h2,{id:"支持的功能",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),(0,r.jsxs)(s.p,{children:["每个受支持的设备至少暴露一个 ",(0,r.jsx)(s.strong,{children:"climate"})," 实体。"]}),(0,r.jsx)(s.p,{children:`:::note
取决于设备的支持情况，某些实体可能不可用，因为设备不支持它们。`})]}),`
`,(0,r.jsxs)(s.h3,{id:"climate-实体",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#climate-实体",children:"#"}),"Climate 实体"]}),`
`,(0,r.jsx)(s.p,{children:"climate 平台将兼容的 Cielo 设备集成到 Home Assistant 中，允许通过其用户界面进行控制。"}),`
`,(0,r.jsxs)(s.h4,{id:"cielo-breez-max-与-cielo-breez-edge-pro",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#cielo-breez-max-与-cielo-breez-edge-pro",children:"#"}),"Cielo Breez Max 与 Cielo Breez Edge Pro"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"HVAC 模式"}),"（因设备而异）：制热、制冷、除湿、送风、自动、关闭"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"温度控制"}),"：在适用的情况下提供目标温度。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"风扇模式"}),"：在适用的情况下提供风扇模式。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"垂直摆动位置"}),"：在适用的情况下提供垂直摆动位置。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"预设"}),"：Home、Away、Sleep 和 Pets（在受支持且已定义的情况下）"]}),`
`]}),`
`,(0,r.jsx)(t.P,{type:"note",title:"Note",children:(0,r.jsx)(s.p,{children:`
某些风扇模式或摆动位置取决于设备的遥控器配置。`})}),`
`,(0,r.jsxs)(s.h4,{id:"cielo-smart-thermostat-与-cielo-smart-thermostat-eco",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#cielo-smart-thermostat-与-cielo-smart-thermostat-eco",children:"#"}),"Cielo Smart Thermostat 与 Cielo Smart Thermostat Eco"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"HVAC 模式"}),"（因设备而异）：制冷、自动、制热、关闭"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"温度控制"}),"：设置温度设定点。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"预设"}),"：Home、Away、Sleep 和 Pets（在受支持且已定义的情况下）"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsx)(s.p,{children:"每个受支持的设备还会暴露传感器实体，它们显示在与 climate 实体相同的设备下："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"温度"}),"：报告设备当前的室内温度。单位（°C 或 °F）遵循设备设置。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"湿度"}),"：报告设备当前的湿度，以百分比表示。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"数据更新",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(s.p,{children:"此集成依赖于云端 轮询，数据大约每 120 秒（2 分钟）刷新一次。如果 Cielo API 或您的设备变得不可用，Home Assistant 将自动重试。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"在 Cielo Home 应用中或通过红外遥控器所做的手动更改会在下一次轮询时自动同步。"}),`
`]}),`
`,(0,r.jsx)(t.P,{type:"note",title:"Note",children:(0,r.jsx)(s.p,{children:`
如果设备是在集成之后添加的，您需要重新加载 Cielo Home 集成。`})}),`
`,(0,r.jsxs)(s.h2,{id:"动作",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作",children:"#"}),"动作"]}),`
`,(0,r.jsx)(s.p,{children:"此集成_不_提供任何自定义服务动作。所有控制均通过标准的 Home Assistant climate 服务执行。"}),`
`,(0,r.jsxs)(s.h2,{id:"api-限制",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#api-限制",children:"#"}),"API 限制"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"API 密钥不能重复使用。"}),`
`,(0,r.jsx)(s.li,{children:"撤销 API 密钥将立即断开 Home Assistant 的连接。"}),`
`,(0,r.jsx)(s.li,{children:"在过去 30 天内，您最多可以生成三个 API 密钥。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"故障排除",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsx)(s.p,{children:"此集成依赖于有效的互联网连接以及对 Cielo Home API 的访问。在提交问题之前，请检查以下几点："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"确认您的 Home Assistant 可以访问互联网。"}),`
`,(0,r.jsx)(s.li,{children:"通过在 Cielo Home 应用中查看其状态，验证您的 Cielo 设备是否在线。"}),`
`,(0,r.jsx)(s.li,{children:"确保设备的遥控器配置已完成。没有遥控器的设备将不会暴露 HVAC 模式。"}),`
`,(0,r.jsx)(s.li,{children:"检查您的 API 密钥是否仍然有效且未被撤销。"}),`
`,(0,r.jsx)(s.li,{children:"重新配置集成并提供一个新生成的密钥。"}),`
`,(0,r.jsx)(s.li,{children:"尝试在 Home Assistant 中手动刷新实体。"}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["如果执行这些步骤后设备仍然无法加载，请联系 ",(0,r.jsx)(s.a,{href:"https://support.cielowigle.com/",rel:"noopener noreferrer",target:"_blank",children:"Cielo Tech Support"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"移除集成",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。无需额外步骤。"}),`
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
`]}),`
`,(0,r.jsx)(t.P,{type:"note",title:"Note",children:(0,r.jsxs)(s.p,{children:[`
`,(0,r.jsx)(s.strong,{children:"可选"}),"：在 ",(0,r.jsx)(s.a,{href:"https://home.cielowigle.com",rel:"noopener noreferrer",target:"_blank",children:"Cielo Home Web Portal"})," 中撤销您的 API 密钥。"]})})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(l,{...e})}):l(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fcielo_home.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"重要的-api-密钥规则",text:"重要的 API 密钥规则",depth:3},{id:"获取-api-密钥",text:"获取 API 密钥",depth:3},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"climate-实体",text:"Climate 实体",depth:3},{id:"cielo-breez-max-与-cielo-breez-edge-pro",text:"Cielo Breez Max 与 Cielo Breez Edge Pro",depth:4},{id:"cielo-smart-thermostat-与-cielo-smart-thermostat-eco",text:"Cielo Smart Thermostat 与 Cielo Smart Thermostat Eco",depth:4},{id:"传感器",text:"传感器",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"动作",text:"动作",depth:2},{id:"api-限制",text:"API 限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Cielo Home",headingTitle:"Cielo Home",frontmatter:{title:"Cielo Home",ha_release:2026.6,ha_domain:"cielo_home",ha_integration_type:"hub",ha_category:["Heat pumps & air conditioning","Thermostats & heating"],ha_iot_class:"Cloud Polling",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@ihsan-cielo","@mudasar-cielo"],ha_platforms:["climate","sensor"],description:"关于如何在 Home Assistant 中集成 Cielo 智能温控器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中集成 Cielo 智能温控器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:h})}}]);