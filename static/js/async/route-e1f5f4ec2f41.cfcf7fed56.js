"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["fge"],{yzF(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l");function l(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"silla-prism",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#silla-prism",children:"#"}),"Silla Prism"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Silla Prism"})," 集成 集成（integration）让您可以通过其原生 MQTT 协议，从 Home Assistant 监控和控制 ",(0,r.jsx)(e.a,{href:"https://silla.industries",rel:"noopener noreferrer",target:"_blank",children:"Silla Prism"})," 电动汽车壁挂充电桩。",(0,r.jsx)(e.a,{href:"https://silla.industries",rel:"noopener noreferrer",target:"_blank",children:"Silla"})," 是一家意大利电动汽车充电设备制造商。"]}),`
`,(0,r.jsxs)(e.h2,{id:"前提条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(e.p,{children:"此集成通过 MQTT 代理（broker）与 Prism 通信；充电桩本身充当 MQTT 客户端。在添加它之前，您需要："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["在 Home Assistant 中设置好带有代理的 ",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/mqtt/index.html",children:"MQTT 集成"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 Prism 上启用 MQTT，并指向同一个代理。在 ",(0,r.jsx)(e.strong,{children:"Silla"})," 应用中设备的 MQTT 设置里进行配置，并记下 ",(0,r.jsx)(e.strong,{children:"基础主题"}),"（默认值为 ",(0,r.jsx)(e.code,{children:"prism"}),"）。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"基础主题可以在 Silla 应用中配置，因此不同安装之间可能有所不同。您在那里设置的值必须与 Home Assistant 使用的值一致。"}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 Silla Prism device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=silla_prism",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["转到 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[`在右下角，选择
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=silla_prism",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"Silla Prism"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["当 Prism 重新连接到代理时，它会自行宣告，Home Assistant 会提供自动设置。自动发现仅在使用默认基础主题（",(0,r.jsx)(e.code,{children:"prism"}),"）时有效，因为发现主题是固定的。如果您在 Silla 应用中更改了基础主题，请手动添加集成并输入该主题。"]}),`
`,(0,r.jsx)(e.p,{children:"要使用多个 Prism，请在 Silla 应用中为每个设备设置各自的基础主题，然后分别添加每个设备。共享相同基础主题的设备会发布到相同的 MQTT 主题，无法区分。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Base topic"})}),"：Prism 发布到的 MQTT 主题前缀，在 Silla 应用中配置。必须完全匹配，且末尾不能有斜杠。默认值为 ",(0,r.jsx)(e.code,{children:"prism"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"支持的功能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsx)(e.p,{children:"此集成会创建一个包含以下实体的单一设备。"}),`
`,(0,r.jsxs)(e.h3,{id:"传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"状态"}),"：充电端口的状态（空闲、等待、充电中或已暂停）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"功率"}),"：当前输送给车辆的功率。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"电流"}),"：当前输送给车辆的电流。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"电压"}),"：测量的线路电压。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"导引电流"}),"：通过控制导引线向车辆发出的电流信号。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"会话电量"}),"：当前充电会话期间输送的电量。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"总电量"}),"：Prism 累计输送的电量。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"会话开始时间"}),"：车辆连接的时间。Prism 每分钟仅报告一次已流逝的会话时间，因此 Home Assistant 会据此推算开始时间。前端随后会显示一个在更新之间保持准确的时长。在没有车辆连接时该值为未知，并且在充电暂停期间时钟仍会继续运行。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"错误"}),"：端口报告的故障。Prism MQTT 协议仅记录了“无错误”状态，因此任何其他代码都会被报告为未知。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"温度"}),"：Prism 的内部温度。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"电网功率"}),"：从电网获取的功率。正值表示输入，负值表示输出。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"数字number",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字number",children:"#"}),"数字（number）"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"最大充电电流"}),"：端口向车辆提供的最高电流，范围为 6 到 32 A。它与您使用 ",(0,r.jsx)(e.strong,{children:"+"})," 和 ",(0,r.jsx)(e.strong,{children:"-"})," 按钮调整的设置相同。车辆实际取用的电流可能会更小。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"选择select",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择select",children:"#"}),"选择（select）"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"充电模式"}),`：端口的运行模式：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"太阳能"}),"：仅使用可用的剩余功率充电。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"正常"}),"：以最大充电电流充电。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"已暂停"}),"：在不断开车辆连接的情况下暂停充电。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["当负载均衡耗尽可用功率时，Prism 也可能自行暂停充电。该模式无法从 Home Assistant 设置，因此在其持续期间充电模式为 ",(0,r.jsx)(e.code,{children:"unknown"}),"。状态传感器仍会将端口报告为已暂停。"]}),`
`,(0,r.jsxs)(e.h2,{id:"数据更新",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(e.p,{children:"每当数值发生变化时，Prism 都会推送一条 MQTT 消息，因此实体会实时更新。状态主题在代理上以保留（retain）方式存储，因此 Home Assistant 在重启后会立即恢复当前值。会话时间是例外：Prism 发布它时不带保留标志，大约每分钟一次，因此会话开始时间传感器在重启后可能保持未知长达几分钟。"}),`
`,(0,r.jsxs)(e.h2,{id:"已知限制",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"仅支持第一个充电端口。在 Prism DUO 上，第二根电缆不会被暴露。"}),`
`,(0,r.jsx)(e.li,{children:"用于自定义负载均衡的电流限制、夜间计划以及充电授权尚未被暴露。"}),`
`,(0,r.jsxs)(e.li,{children:["太阳能和家庭功率流仅在 Prism 上配置了 Powerwall 或兼容的电表时才有意义；否则它们会报告 ",(0,r.jsx)(e.code,{children:"0"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"移除集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。无需额外步骤。"}),`
`,(0,r.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,r.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"设备"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集线器"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"服务"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["要确认，请选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,r.jsx)(e.strong,{children:"移除"}),"或",(0,r.jsx)(e.strong,{children:"保留"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,r.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(l,{...s})}):l(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fsilla_prism.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"数字number",text:"数字（number）",depth:3},{id:"选择select",text:"选择（select）",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Silla Prism",headingTitle:"Silla Prism",frontmatter:{title:"Silla Prism",ha_release:2026.9,ha_domain:"silla_prism",ha_integration_type:"device",ha_category:["EV charging"],ha_iot_class:"Local Push",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@ebaschiera"],ha_platforms:["number","select","sensor"],description:"有关如何将 Silla Prism EV 壁挂充电桩与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何将 Silla Prism EV 壁挂充电桩与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:t})}}]);