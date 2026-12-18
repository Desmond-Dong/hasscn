"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ar3"],{MI(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),t=r.r("A");function a(e){let s={a:"a",abbr:"abbr",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"ecosmart",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ecosmart",children:"#"}),"ecosmart"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"https://www.ecosmart.co.nz/",rel:"noopener noreferrer",target:"_blank",children:"ecosmart"})," 是一家新西兰电力零售商，它将每半小时的批发（现货）电价直接传递给客户。"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"ecosmart"})," 集成 将该价格引入 Home Assistant，以便你可以将用电转移到价格较低的半小时时段。"]}),`
`,(0,i.jsx)(s.p,{children:"ecosmart 只发布价格信号。它从不控制你的逆变器、电池或充电器。"}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsx)(s.p,{children:"你需要一个至少关联了一处房产的 ecosmart 电力账户，以及一个由你自己创建的 API 密钥。"}),`
`,(0,i.jsxs)(s.p,{children:["要创建密钥，请打开 ecosmart 应用并前往 ",(0,i.jsx)(s.strong,{children:"More"})," > ",(0,i.jsx)(s.strong,{children:"Settings"})," > ",(0,i.jsx)(s.strong,{children:"Advanced"})," > ",(0,i.jsx)(s.strong,{children:"API keys"}),"。"]}),`
`,(0,i.jsx)(t.P,{type:"important",title:"Important",children:(0,i.jsxs)(s.p,{children:[`
创建新密钥会禁用之前的密钥。如果你已在其他地方使用 ecosmart API 密钥，为 Home Assistant 创建密钥会导致那个工具停止工作。如果你之后又创建了另一个密钥，Home Assistant 会要求你提供它；请参阅`,(0,i.jsx)(s.a,{href:"#replacing-the-api-key",children:"替换 API 密钥"}),"。"]})}),`
`,(0,i.jsx)(s.p,{children:"如果你切换到 ecosmart 的流程尚未完成，密钥可能已经存在，但尚未附加任何连接点。此时设置会报告该密钥没有连接点。请在房产启用后重试。"}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 ecosmart service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=ecosmart",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=ecosmart",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"ecosmart"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"API key"})}),"：你在 ecosmart 应用中 ",(0,i.jsx)(s.strong,{children:"More"})," > ",(0,i.jsx)(s.strong,{children:"Settings"})," > ",(0,i.jsx)(s.strong,{children:"Advanced"})," > ",(0,i.jsx)(s.strong,{children:"API keys"})," 下创建的 API 密钥。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"替换-api-密钥",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#替换-api-密钥",children:"#"}),"替换 API 密钥"]}),`
`,(0,i.jsx)(s.p,{children:"在 ecosmart 应用中创建新密钥会禁用 Home Assistant 正在使用的密钥。你无需删除集成。可以通过以下任一方式将新密钥提供给 Home Assistant："}),`
`,(0,i.jsxs)(s.p,{children:["如果 Home Assistant 已经发现旧密钥被拒绝，ecosmart 条目会显示在 ",(0,i.jsx)(s.strong,{children:"Needs attention"})," 下。这大约在五分钟内发生。在那里选择 ",(0,i.jsx)(s.strong,{children:"Reconfigure"})," 并输入新密钥。"]}),`
`,(0,i.jsx)(s.p,{children:"要立即输入新密钥："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择 ",(0,i.jsx)(s.strong,{children:"ecosmart"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在条目旁边，选择三点 [mdi:dots-vertical] 菜单，然后选择 ",(0,i.jsx)(s.strong,{children:"Reconfigure"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["输入新密钥并选择 ",(0,i.jsx)(s.strong,{children:"Submit"}),"。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"新密钥必须属于同一个 ecosmart 账户。来自其他账户的密钥会被拒绝，旧密钥会保留。要添加其他账户，请再次添加该集成。"}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(s.p,{children:["对于 API 密钥可以访问的每个 ",(0,i.jsx)(s.abbr,{title:"Installation Control Point",children:"ICP"}),"，该集成都会创建一个服务设备。ICP 是标识新西兰电力连接点的十五位字符编号，会出现在你的账单上。如果你有多处房产，每处房产会获得一个设备，每个设备以其 ICP 命名，并按并网点建模，并网点即本地网络从国家电网取电的变电站。"]}),`
`,(0,i.jsxs)(s.p,{children:["每个设备都带有一个传感器。它以每千瓦时纽分（含 ",(0,i.jsx)(s.abbr,{title:"goods and services tax",children:"GST"}),"）为单位报告价格，这是新西兰电费账单使用的单位。这是批发电能价格，而非完整的零售费率；不包含网络损耗、线路费用、计量、税费以及 ecosmart 服务费。当市场供过于求时，价格可能为负值。这是真实情况，传感器会直接传递该值。"]}),`
`,(0,i.jsxs)(s.h3,{id:"传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Spot price"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Description"}),": 你的并网点当前的批发价格。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"动作列表",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(s.p,{children:"该集成针对每个并网点（而非每个 ICP）轮询 ecosmart API，因此同一变电站后的多处房产共享一次请求。"}),`
`,(0,i.jsx)(s.p,{children:"市场大约每五分钟重新发布一次现货价格，集成也以相同的频率轮询。"}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(s.h3,{id:"价格可用性",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#价格可用性",children:"#"}),"价格可用性"]}),`
`,(0,i.jsxs)(s.p,{children:["传感器不会猜测。当它没有可以确信的值时，它会报告 ",(0,i.jsx)(s.code,{children:"unavailable"}),"，你的自动化应处理这种情况。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"当最近发布的价格已过期或不包含值时，现货价格不可用。超过约十五分钟的价格绝不应该成为指示电池充电的依据。"}),`
`,(0,i.jsx)(s.li,{children:"当无法访问 ecosmart API 时，现货价格不可用，并在下一次成功轮询时恢复。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"能源仪表盘成本",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能源仪表盘成本",children:"#"}),"能源仪表盘成本"]}),`
`,(0,i.jsxs)(s.p,{children:["现货价格以每千瓦时纽分为单位，且仅为批发价格。不要将其用作",(0,i.jsx)(s.a,{href:"/home-assistant/docs/energy/index.html",children:"能源仪表盘"}),"中的电价。仪表盘会将此值视为每千瓦时美元，因此成本会高出 100 倍，而且仍会遗漏线路费用、损耗和手续费。"]}),`
`,(0,i.jsxs)(s.h3,{id:"添加或移除房产",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加或移除房产",children:"#"}),"添加或移除房产"]}),`
`,(0,i.jsx)(s.p,{children:"当你重新加载集成时，ecosmart 账户上的新房产会被添加。从账户中移除的房产会在 Home Assistant 中保留其设备，直到你删除集成并重新添加。"}),`
`,(0,i.jsxs)(s.h2,{id:"故障排查",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排查",children:"#"}),"故障排查"]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"设置报告该密钥没有连接点"}),`
`,(0,i.jsxs)(s.h3,{id:"症状api-密钥没有连接点",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状api-密钥没有连接点",children:"#"}),"症状：API 密钥没有连接点"]}),`
`,(0,i.jsx)(s.p,{children:"在设置期间，表单报告该密钥尚无任何连接点。密钥有效，但未附加任何房产。在切换到 ecosmart 仍在进行时，这是正常现象。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsx)(s.p,{children:"请在房产启用后重试。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"该集成遵循标准的集成移除流程。无需额外步骤。"}),`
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
`]}),`
`,(0,i.jsx)(s.p,{children:"移除集成不会撤销 API 密钥。要撤销它，请在 ecosmart 应用中创建新密钥，这会禁用旧密钥。"})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(a,{...e})}):a(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fecosmart.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"替换-api-密钥",text:"替换 API 密钥",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"价格可用性",text:"价格可用性",depth:3},{id:"能源仪表盘成本",text:"能源仪表盘成本",depth:3},{id:"添加或移除房产",text:"添加或移除房产",depth:3},{id:"故障排查",text:"故障排查",depth:2},{id:"症状api-密钥没有连接点",text:"症状：API 密钥没有连接点",depth:3},{id:"解决方法",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"ecosmart",headingTitle:"ecosmart",frontmatter:{title:"ecosmart",ha_release:2026.11,ha_domain:"ecosmart",related:[{url:"https://www.ecosmart.co.nz/electricity/api/home-assistant/"},{title:"ecosmart API 文档"}],ha_integration_type:"service",ha_category:["Energy prices"],ha_iot_class:"Cloud Polling",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@Daryn-L"],ha_platforms:["sensor"],description:"如何将 ecosmart 批发电价集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何将 ecosmart 批发电价集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:h})}}]);