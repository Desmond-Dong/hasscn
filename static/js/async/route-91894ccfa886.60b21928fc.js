"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["k5"],{kGw(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l");function t(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"flexit-nordic-bacnet",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#flexit-nordic-bacnet",children:"#"}),"Flexit Nordic (BACnet)"]}),`
`,(0,r.jsxs)(s.p,{children:["将 ",(0,r.jsx)(s.a,{href:"https://www.flexit.no/en/",rel:"noopener noreferrer",target:"_blank",children:"Flexit"})," Nordic 系列新风机组集成到 Home Assistant 中。"]}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(s.p,{children:"您的 Flexit 设备应配备以太网端口，且无需额外的模块。此集成通过以太网使用 BACnet 协议进行通信。"}),`
`,(0,r.jsx)(s.p,{children:"要配置此集成，您需要获取设备的 IP 地址和设备 ID（Device ID）。"}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"在手机上打开 Flexit Go 应用。"}),`
`,(0,r.jsxs)(s.li,{children:["在主屏幕上，选择",(0,r.jsx)(s.strong,{children:"查找产品"}),"按钮。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择您的设备并选择",(0,r.jsx)(s.strong,{children:"连接"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["输入安装商代码（默认：1000）并选择",(0,r.jsx)(s.strong,{children:"登录"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["前往",(0,r.jsx)(s.strong,{children:"更多"})," > ",(0,r.jsx)(s.strong,{children:"安装商"})," > ",(0,r.jsx)(s.strong,{children:"通信"})," > ",(0,r.jsx)(s.strong,{children:"BACnet 设置"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["记下",(0,r.jsx)(s.strong,{children:"IP 地址"}),"和",(0,r.jsx)(s.strong,{children:"设备 ID"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Flexit Nordic (BACnet) device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=flexit_bacnet",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=flexit_bacnet",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Flexit Nordic (BACnet)"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"IP address"})}),"：您的 Flexit Nordic 设备的 IP 地址。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Device ID"})}),"：您的 Flexit Nordic 设备的设备 ID。通常为 2。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"平台",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#平台",children:"#"}),"平台"]}),`
`,(0,r.jsx)(s.p,{children:"此集成支持以下平台。"}),`
`,(0,r.jsxs)(s.h3,{id:"空调climate",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#空调climate",children:"#"}),"空调（Climate）"]}),`
`,(0,r.jsx)(s.p,{children:"此集成添加了一个空调实体（entity），带有预设通风模式和风扇模式的控制，并具有温度状态。"}),`
`,(0,r.jsxs)(s.h3,{id:"传感器sensor",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器sensor",children:"#"}),"传感器（Sensor）"]}),`
`,(0,r.jsx)(s.p,{children:"此集成添加了多个传感器实体，用于读取设备的不同数据。目前支持以下传感器："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"室外空气温度"}),`
`,(0,r.jsx)(s.li,{children:"送风温度"}),`
`,(0,r.jsx)(s.li,{children:"排风温度"}),`
`,(0,r.jsx)(s.li,{children:"抽气温度"}),`
`,(0,r.jsx)(s.li,{children:"抽气湿度（仅限内置湿度传感器的机组）"}),`
`,(0,r.jsx)(s.li,{children:"房间温度"}),`
`,(0,r.jsx)(s.li,{children:"壁炉通风剩余时长"}),`
`,(0,r.jsx)(s.li,{children:"快速通风剩余时长"}),`
`,(0,r.jsx)(s.li,{children:"送风风扇控制信号"}),`
`,(0,r.jsx)(s.li,{children:"送风风扇"}),`
`,(0,r.jsx)(s.li,{children:"排风风扇控制信号"}),`
`,(0,r.jsx)(s.li,{children:"排风风扇"}),`
`,(0,r.jsx)(s.li,{children:"电加热器功率"}),`
`,(0,r.jsx)(s.li,{children:"空气滤网运行时间"}),`
`,(0,r.jsx)(s.li,{children:"热交换器效率"}),`
`,(0,r.jsx)(s.li,{children:"热交换器转速"}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"二进制传感器binary-sensor",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器binary-sensor",children:"#"}),"二进制传感器（Binary sensor）"]}),`
`,(0,r.jsxs)(s.p,{children:["此集成添加了一个名为 ",(0,r.jsx)(s.em,{children:"Air filter polluted"}),"（滤网已污染）的二进制传感器实体，用于提示是否需要更换机组内的滤网。"]}),`
`,(0,r.jsxs)(s.h3,{id:"数字number",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字number",children:"#"}),"数字（Number）"]}),`
`,(0,r.jsx)(s.p,{children:"此集成添加了用于设置各模式下风扇设定值的实体："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"离家（Away）"}),`
`,(0,r.jsx)(s.li,{children:"在家（Home）"}),`
`,(0,r.jsx)(s.li,{children:"壁炉（Fireplace）"}),`
`,(0,r.jsx)(s.li,{children:"高速（High）"}),`
`,(0,r.jsx)(s.li,{children:"抽油烟机（Cooker hood）"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"此集成还添加了用于设置剩余时间（分钟）的实体："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"壁炉模式运行时间（以分钟为单位）"}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"开关switch",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关switch",children:"#"}),"开关（Switch）"]}),`
`,(0,r.jsx)(s.p,{children:"此集成添加了以下开关："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.em,{children:"Electric heater"}),"（电加热器），用于控制机组内的加热元件。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"关于关闭设备的说明",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于关闭设备的说明",children:"#"}),"关于关闭设备的说明"]}),`
`,(0,r.jsx)(s.p,{children:"Flexit 建议不要在面向普通用户的界面中提供关闭机组的功能。因此，该功能将来会从此集成中移除。"}),`
`,(0,r.jsx)(s.p,{children:"关闭机组的后果可能代价高昂且影响广泛。例如，在冰点温度下可能会出现冷凝问题，转轮式热交换器也可能会结冰。"}),`
`,(0,r.jsx)(s.p,{children:"如果您需要关闭机组，请务必采取所有必要的预防措施，例如为系统安装防冻风阀。"}),`
`,(0,r.jsx)(s.p,{children:"此外，Flexit 建议在更换滤网之前先将机组从电源插座上拔下。为防止损坏，在拔下设备电源之前，请务必先从控制面板（或将来通过 Home Assistant 中的动作）启动受控关机。"}),`
`,(0,r.jsxs)(s.h2,{id:"数据更新",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(s.p,{children:"此集成默认每 60 秒轮询一次 Flexit 设备的数据。此间隔不可配置。"}),`
`,(0,r.jsxs)(s.h2,{id:"移除集成",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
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
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fflexit_bacnet.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"平台",text:"平台",depth:2},{id:"空调climate",text:"空调（Climate）",depth:3},{id:"传感器sensor",text:"传感器（Sensor）",depth:3},{id:"二进制传感器binary-sensor",text:"二进制传感器（Binary sensor）",depth:3},{id:"数字number",text:"数字（Number）",depth:3},{id:"开关switch",text:"开关（Switch）",depth:3},{id:"关于关闭设备的说明",text:"关于关闭设备的说明",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Flexit Nordic (BACnet)",headingTitle:"Flexit Nordic (BACnet)",frontmatter:{title:"Flexit Nordic (BACnet)",ha_release:2024.1,ha_domain:"flexit_bacnet",ha_integration_type:"device",ha_category:["Fans & ventilation"],ha_iot_class:"Local Polling",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@lellky","@piotrbulinski"],ha_platforms:["binary_sensor","climate","number","sensor","switch"],description:"有关如何将 Flexit 新风机组集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何将 Flexit 新风机组集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:l})}}]);