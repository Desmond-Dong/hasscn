"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["d1"],{XtF(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l");function t(s){let e={a:"a",abbr:"abbr",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"zhonghong",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#zhonghong",children:"#"}),"ZhongHong"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"ZhongHong"})," 集成 集成让您可以从 Home Assistant 控制 ZhongHong HVAC 网关背后的空调。"]}),`
`,(0,i.jsxs)(e.p,{children:["该网关连接在中央空调或 ",(0,i.jsx)(e.abbr,{title:"variable refrigerant flow",children:"VRF"}),"（变冷媒流量）空调系统的总线上，并将室内机接入您的本地网络。Home Assistant 通过 TCP 直接与其通信，因此无需云账户或互联网连接，而且网关会实时上报变化，包括通过墙面面板或遥控器进行的操作。"]}),`
`,(0,i.jsxs)(e.h2,{id:"前提条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"一台在您的网络中可访问的 ZhongHong HVAC 网关。请记下它所设置的 IP 地址。"}),`
`,(0,i.jsxs)(e.li,{children:["网关地址。每个网关都有自己的地址，出厂默认为 ",(0,i.jsx)(e.code,{children:"1"}),"，只有在系统安装时被修改过才会不同。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 ZhongHong hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=zhong_hong",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["转到 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[`在右下角，选择
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=zhong_hong",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"ZhongHong"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Host"})}),"：网关在您网络中的主机名或 IP 地址。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Port"})}),"：网关接受连接的端口。除非在网关上修改过，否则为 ",(0,i.jsx)(e.code,{children:"9999"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Gateway address"})}),"：网关自身应答的地址，出厂默认为 ",(0,i.jsx)(e.code,{children:"1"}),"。仅当网关被设置为其他地址时才需要修改。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"支持的功能",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsx)(e.p,{children:"设置网关后，会发现其背后的每台室内机，并为每台创建一个 climate 实体（entity），以其应答的地址命名。请将它们重命名为您容易识别的名称，例如每台室内机所在的房间。"}),`
`,(0,i.jsx)(e.p,{children:"每个实体会上报其室内机测得的温度，并允许您："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"打开和关闭室内机。"}),`
`,(0,i.jsx)(e.li,{children:"在 16 到 30 °C 之间以 1 °C 为步长设置目标温度。"}),`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"制冷"}),"、",(0,i.jsx)(e.strong,{children:"制热"}),"、",(0,i.jsx)(e.strong,{children:"除湿"}),"和",(0,i.jsx)(e.strong,{children:"仅送风"}),"模式之间选择。"]}),`
`,(0,i.jsxs)(e.li,{children:["将风速设置为",(0,i.jsx)(e.strong,{children:"低"}),"、",(0,i.jsx)(e.strong,{children:"中低"}),"、",(0,i.jsx)(e.strong,{children:"中"}),"、",(0,i.jsx)(e.strong,{children:"中高"}),"或",(0,i.jsx)(e.strong,{children:"高"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"数据更新",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(e.p,{children:"网关会在状态变化发生时将其推送到 Home Assistant，因此通过墙面面板打开空调的操作会在几秒内反映出来，无需 Home Assistant 主动询问。"}),`
`,(0,i.jsx)(e.p,{children:"在集成设置完成时，Home Assistant 会向网关查询一次每台室内机的状态。之后它只进行监听。"}),`
`,(0,i.jsxs)(e.h2,{id:"已知限制",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"同一时间只能有一个程序与网关通信。当 Home Assistant 已连接时，网关会拒绝其他所有连接，因此 Home Assistant 和手机应用无法同时连接到它。"}),`
`,(0,i.jsxs)(e.li,{children:["室内机只在集成设置完成时被发现一次。之后添加到系统中的室内机不会自动出现；请从 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})})," 重新加载集成以发现它。"]}),`
`,(0,i.jsx)(e.li,{children:"每个实体都会提供全部五档风速。许多空调只有三档，且无法得知它具有哪几档，因此室内机会忽略它不支持的风速并保持原来的风速。"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"故障排除",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(e.h3,{id:"设置期间无法连接到网关",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置期间无法连接到网关",children:"#"}),"设置期间无法连接到网关"]}),`
`,(0,i.jsx)(e.p,{children:"请检查地址和端口是否正确，以及 Home Assistant 能否访问网关，然后确保没有其他程序正在与它通信。由于同一时间只能有一个程序连接，连接到网关的手机应用或另一个 Home Assistant 实例会导致设置无法成功。"}),`
`,(0,i.jsxs)(e.h3,{id:"未发现任何空调",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#未发现任何空调",children:"#"}),"未发现任何空调"]}),`
`,(0,i.jsx)(e.p,{children:"网关有响应但未上报任何室内机。可能是网关地址与网关实际设置的地址不匹配，或者网关尚未就绪——这是它在完成系统中室内机发现之前会报告的状态。"}),`
`,(0,i.jsxs)(e.h3,{id:"某个实体不再跟随其空调",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#某个实体不再跟随其空调",children:"#"}),"某个实体不再跟随其空调"]}),`
`,(0,i.jsxs)(e.p,{children:["与网关的连接很可能已断开，导致实体显示的是最后获知的状态。请从 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})})," 重新加载集成以重新连接。如果仍然无效，请将网关关闭后重新开启，并检查是否有其他程序占用了连接。"]}),`
`,(0,i.jsxs)(e.h2,{id:"移除集成",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。"}),`
`,(0,i.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"设备"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集线器"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"服务"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["要确认，请选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(e.strong,{children:"移除"}),"或",(0,i.jsx)(e.strong,{children:"保留"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function h(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(t,{...s})}):t(s)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fzhong_hong.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"设置期间无法连接到网关",text:"设置期间无法连接到网关",depth:3},{id:"未发现任何空调",text:"未发现任何空调",depth:3},{id:"某个实体不再跟随其空调",text:"某个实体不再跟随其空调",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"ZhongHong",headingTitle:"ZhongHong",frontmatter:{title:"ZhongHong",ha_release:.72,ha_domain:"zhong_hong",ha_integration_type:"hub",ha_category:["Heat pumps & air conditioning"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@crhan"],ha_platforms:["climate"],description:"关于如何将 ZhongHong HVAC 网关背后的空调集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何将 ZhongHong HVAC 网关背后的空调集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:h})}}]);