"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["2mo"],{Lk(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l");function t(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"kaco-modbus",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#kaco-modbus",children:"#"}),"KACO Modbus"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"KACO Modbus"}),` 集成 将 Home Assistant 连接到
`,(0,n.jsx)(e.a,{href:"https://kaco-newenergy.com/",rel:"noopener noreferrer",target:"_blank",children:"KACO new energy"}),` 太阳能逆变器，并显示其发电情况。
逆变器通过您的本地网络直接读取，因此无需云账户或制造商门户。`]}),`
`,(0,n.jsxs)(e.h2,{id:"支持的设备",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,n.jsx)(e.p,{children:"通过 Modbus TCP 提供 SunSpec 的 KACO 逆变器，涵盖当前的三相产品系列，包括 NX3、TL3 和 NH3 系列。"}),`
`,(0,n.jsxs)(e.h2,{id:"前提条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"逆变器需要通过其以太网端口与 Home Assistant 建立网络连接。"}),`
`,(0,n.jsx)(e.li,{children:"需要在逆变器上启用 Modbus TCP。这是逆变器本身的一项设置，可以通过其显示屏或 Web 界面访问，通常位于 SunSpec 或 Modbus 协议设置中。"}),`
`,(0,n.jsx)(e.li,{children:"逆变器一次只接受一个 Modbus 连接，因此任何其他通过 Modbus 轮询它的程序都需要先停止。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 KACO Modbus device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=kaco_modbus",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=kaco_modbus",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"KACO Modbus"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Host"})}),"：逆变器的主机名或 IP 地址。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Port"})}),"：要连接的 Modbus TCP 端口。除非已更改，KACO 逆变器使用 ",(0,n.jsx)(e.code,{children:"502"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Modbus unit ID"})}),"：逆变器的 Modbus 单元 ID，也称为其设备地址。除非逆变器通过 RS485 转 TCP 网关访问（此时需要使用在该网关上配置的地址），否则请保持为 ",(0,n.jsx)(e.code,{children:"1"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["如果逆变器的 Modbus 单元 ID 发生变化，请前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，打开集成卡片上的三点菜单 [mdi:dots-vertical]，然后选择 ",(0,n.jsx)(e.strong,{children:"Reconfigure"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"支持的功能",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsxs)(e.h3,{id:"传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"AC power（交流功率）"}),"：逆变器当前馈入电网的功率。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"AC current（交流电流）"}),"：逆变器正在输出的电流，涵盖所有相。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"DC power（直流功率）"}),"：来自太阳能电池板、转换前的功率。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Total energy produced（总发电量）"}),"：逆变器的生命周期电能计数器。按照",(0,n.jsx)(e.a,{href:"/home-assistant/docs/energy/solar-panels/index.html",children:"集成您的太阳能电池板"}),"中的说明，将其作为太阳能发电来源添加到",(0,n.jsx)(e.a,{href:"/home-assistant/docs/energy/index.html",children:"能源仪表盘"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Temperature（温度）"}),"：逆变器机柜内的温度。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Operating state（运行状态）"}),"：",(0,n.jsx)(e.strong,{children:"Off（关闭）"}),"、",(0,n.jsx)(e.strong,{children:"Asleep（休眠）"}),"、",(0,n.jsx)(e.strong,{children:"Starting up（启动中）"}),"、",(0,n.jsx)(e.strong,{children:"Producing（发电中）"}),"、",(0,n.jsx)(e.strong,{children:"Throttled（受限）"}),"、",(0,n.jsx)(e.strong,{children:"Shutting down（关机中）"}),"、",(0,n.jsx)(e.strong,{children:"Fault（故障）"}),"或 ",(0,n.jsx)(e.strong,{children:"Standby（待机）"}),"。在自动化中，请使用底层值，例如 ",(0,n.jsx)(e.strong,{children:"Shutting down"})," 对应 ",(0,n.jsx)(e.code,{children:"shutting_down"}),"。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"以下传感器默认禁用："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Apparent power（视在功率）"}),"、",(0,n.jsx)(e.strong,{children:"Reactive power（无功功率）"}),"和 ",(0,n.jsx)(e.strong,{children:"Power factor（功率因数）"}),"：逆变器输出与电网的关系。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Grid frequency（电网频率）"}),"：其馈入电网的频率。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"DC voltage（直流电压）"}),"和 ",(0,n.jsx)(e.strong,{children:"DC current（直流电流）"}),"：来自电池板的输入。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Voltage L1"}),"、",(0,n.jsx)(e.strong,{children:"Voltage L2"}),"、",(0,n.jsx)(e.strong,{children:"Voltage L3"}),"：每相的相电压。线电压不可用。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Current L1"}),"、",(0,n.jsx)(e.strong,{children:"Current L2"}),"、",(0,n.jsx)(e.strong,{children:"Current L3"}),"：每相的电流。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["当逆变器处于休眠状态时，它会停止测量，因此 ",(0,n.jsx)(e.strong,{children:"Temperature"}),"、",(0,n.jsx)(e.strong,{children:"Power factor"}),"、",(0,n.jsx)(e.strong,{children:"Grid frequency"})," 以及各相电压在夜间会显示为未知。真正为零的读数（例如 ",(0,n.jsx)(e.strong,{children:"AC power"}),"）仍会报告为零。"]}),`
`,(0,n.jsxs)(e.h3,{id:"mpp-追踪器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mpp-追踪器",children:"#"}),"MPP 追踪器"]}),`
`,(0,n.jsxs)(e.p,{children:["逆变器中的每个最大功率点（MPP）追踪器都有自己的设备：",(0,n.jsx)(e.strong,{children:"MPPT 1"}),"、",(0,n.jsx)(e.strong,{children:"MPPT 2"})," 等。MPP 追踪器是一个直流输入，通常连接着自己的一串太阳能电池板。这些设备是逆变器的子设备。它们的传感器以其命名；例如 ",(0,n.jsx)(e.strong,{children:"MPPT 1 DC power"}),"。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"DC power"}),"：此输入上的输入功率。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"DC voltage"})," 和 ",(0,n.jsx)(e.strong,{children:"DC current"}),`：此输入上的电压和电流。
`,(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["各 MPP 追踪器的 ",(0,n.jsx)(e.strong,{children:"DC power"})," 之和等于逆变器的 ",(0,n.jsx)(e.strong,{children:"DC power"}),"。不通过 SunSpec 报告其 MPP 追踪器的逆变器不会生成这些设备。"]}),`
`,(0,n.jsxs)(e.h2,{id:"数据更新",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"KACO Modbus"})," 集成 每 30 秒轮询一次逆变器。"]}),`
`,(0,n.jsxs)(e.h2,{id:"已知限制",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsx)(e.p,{children:"仅支持提供 Modbus TCP 的逆变器。仅提供制造商串口协议的 KACO 逆变器无法与此集成一起使用。"}),`
`,(0,n.jsxs)(e.h2,{id:"诊断",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#诊断",children:"#"}),"诊断"]}),`
`,(0,n.jsxs)(e.p,{children:["诊断下载包含逆变器的原始寄存器映射，可以帮助开发人员在没有硬件的情况下重现问题。序列号会被隐去。报告问题时请附上下载的文件。更多信息，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#download-diagnostics",children:"下载诊断"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"移除集成",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。之后在逆变器上禁用 Modbus TCP 是可选的。"}),`
`,(0,n.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"设备"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集线器"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"服务"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["要确认，请选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(e.strong,{children:"移除"}),"或",(0,n.jsx)(e.strong,{children:"保留"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(t,{...s})}):t(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fkaco_modbus.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"mpp-追踪器",text:"MPP 追踪器",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"诊断",text:"诊断",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"KACO Modbus",headingTitle:"KACO Modbus",frontmatter:{title:"KACO Modbus",ha_release:2026.1,ha_domain:"kaco_modbus",ha_integration_type:"device",ha_category:["Solar & batteries"],ha_iot_class:"Local Polling",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@g4bri3lDev"],ha_platforms:["diagnostics","sensor"],description:"通过 Modbus TCP 将 KACO 太阳能逆变器与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"通过 Modbus TCP 将 KACO 太阳能逆变器与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:d})}}]);