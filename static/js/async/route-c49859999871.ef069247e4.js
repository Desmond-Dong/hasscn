"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["rcm"],{Wom(e,s,i){i.N(s);var n=i.r("X1"),r=i.r("l");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"sia-alarm-systems",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sia-alarm-systems",children:"#"}),"SIA Alarm Systems"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"SIA 报警系统"}),"集成 集成提供了与多种实现 SIA 协议的报警系统的集成，包括 ",(0,n.jsx)(s.a,{href:"https://ajax.systems/",rel:"noopener noreferrer",target:"_blank",children:"Ajax Systems"}),"。该协议仅支持监听，因此不允许您开启/关闭报警系统，它只是更新状态以反映您的报警情况，并允许您根据该状态采取行动，例如在报警触发时打开所有灯光并拉开窗帘。底层软件包支持不同版本的 SIA，包括 DC-09、DC-04 以及有限的 ADM-CID 子集。如果您的报警系统使用 ADM-CID 标准但无法正常工作，请",(0,n.jsx)(s.a,{href:"https://github.com/eavanvalkenburg/pysiaalarm/issues/new",rel:"noopener noreferrer",target:"_blank",children:"在此"}),"提交 issue。"]}),`
`,(0,n.jsx)(s.p,{children:"要使用此平台，您需要将报警系统设置为使用 SIA 协议进行通信，并在报警系统上配置若干内容。此集成的基本工作原理是 Home Assistant 在一个端口上监听来自报警系统的消息，处理并响应该消息，最后更新 Home Assistant 中的一个或多个实体。"}),`
`,(0,n.jsxs)(s.h2,{id:"报警系统设置以-ajax-systems-主机为例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#报警系统设置以-ajax-systems-主机为例",children:"#"}),"报警系统设置（以 Ajax Systems 主机为例）"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"在主机的设置中，前往监控站页面。"}),`
`,(0,n.jsx)(s.li,{children:"选择“SIA Protocol”。"}),`
`,(0,n.jsx)(s.li,{children:"启用“Connect on demand”。"}),`
`,(0,n.jsx)(s.li,{children:"填写 Account Id - 3-16 个 ASCII 十六进制字符。例如 AAA。"}),`
`,(0,n.jsx)(s.li,{children:"填写 Home Assistant 的 IP 地址。主机必须能够访问此 IP 地址。无需云连接。"}),`
`,(0,n.jsxs)(s.li,{children:["填写 Home Assistant 的监听端口。此端口不能被 Home Assistant 所在机器上的其他任何程序使用，请参阅下方关于",(0,n.jsx)(s.a,{href:"#port-usage",children:"端口使用"}),"的说明。"]}),`
`,(0,n.jsx)(s.li,{children:"选择首选网络。如果主机和 Home Assistant 在同一网络中，首选以太网。多网络情况未经测试。"}),`
`,(0,n.jsx)(s.li,{children:"启用定期报告。这是报警系统向监控站报告的时间间隔，默认为 1 分钟。此组件在将报警系统标记为不可用之前增加了 30 秒，以应对 Ajax 与 Home Assistant 之间的轻微延迟以及 Home Assistant 的异步特性。"}),`
`,(0,n.jsx)(s.li,{children:"建议使用加密，但这是可选的。密码为 16、24 或 32 个 ASCII 字符。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 SIA Alarm Systems hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=sia",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=sia",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"SIA Alarm Systems"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"port"})}),"：您的报警系统将用于通信的端口，必须按照上述说明在报警系统中设置。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"account"})}),"：用于通信的主机账户。3-16 个 ASCII 十六进制字符。必须按照上述说明在报警系统中设置。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"encryption_key"})}),"：编码密钥。16、24 或 32 个 ASCII 字符。必须与主机属性中的设置相同。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"ping_interval"})}),"：报警系统发送“自动通信测试报告”消息所使用的 ping 间隔（以分钟为单位），该组件在将该账户的所有实体（报警和二进制传感器）标记为不可用之前会增加 30 秒。必须在 1 到 1440 分钟之间。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"zones"})}),"：您的报警系统中配置的防区数量。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"additional_account"})}),"：用于询问是否需要添加其他账户，如果需要，在检查当前输入后会打开下一个账户的对话框。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["ASCII 字符为 0-9 和 ABCDEF，因此账户类似于 ",(0,n.jsx)(s.code,{children:"346EB"}),"，加密密钥使用相同的字符，但长度必须为 16、24 或 32 个字符。"]}),`
`,(0,n.jsxs)(s.h3,{id:"关于监控多个报警系统的说明",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于监控多个报警系统的说明",children:"#"}),"关于监控多个报警系统的说明"]}),`
`,(0,n.jsx)(s.p,{children:"如果您有多个想要监控的账户（报警系统），可以选择让它们都通过同一端口通信，在这种情况下，使用对话框中的附加账户复选框来设置下一个账户，并重复此操作直到全部设置完成。您也可以选择让它们在不同的端口上运行，在这种情况下，使用不同的端口将此组件设置两次。"}),`
`,(0,n.jsxs)(s.h3,{id:"端口使用",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#端口使用",children:"#"}),"端口使用"]}),`
`,(0,n.jsx)(s.p,{children:"此组件使用的端口必须是您的 Home Assistant 实例所在机器上没有其他进程使用的端口。如果您有复杂的网络设置，或者想要监控其他位置的报警系统，您很可能需要为此打开防火墙和/或创建网络路由。该集成只会监听进入该端口的消息，不会主动发送，只会向报警系统回复确认。"}),`
`,(0,n.jsxs)(s.h3,{id:"实体",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体",children:"#"}),"实体"]}),`
`,(0,n.jsxs)(s.p,{children:["在初始版本中，设置完成后，您会看到每个账户和防区组合对应一个 alarm_control_panel。该实体将具有 5 个属性，反映为该账户和防区收到的所有消息，包括 ",(0,n.jsx)(s.code,{children:"last_code"}),"、",(0,n.jsx)(s.code,{children:"last_zone"}),"、",(0,n.jsx)(s.code,{children:"last_message"}),"、",(0,n.jsx)(s.code,{children:"last_id"}),"、",(0,n.jsx)(s.code,{children:"last_timestamp"})," 字段。alarm_control_panel 的状态本身会根据一个值的子集进行更改，包括但不限于以下代码：",(0,n.jsx)(s.code,{children:"CA"}),"、",(0,n.jsx)(s.code,{children:"CB"}),"、",(0,n.jsx)(s.code,{children:"CG"}),"、",(0,n.jsx)(s.code,{children:"BA"}),"、",(0,n.jsx)(s.code,{children:"TA"}),"、",(0,n.jsx)(s.code,{children:"OA"}),"、",(0,n.jsx)(s.code,{children:"NC"}),"、",(0,n.jsx)(s.code,{children:"NL"}),"，完整列表请查看 GitHub 上的代码。如果您预期状态会发生变化但没有变化，请记录当时的代码，并在 GitHub 上创建一个 issue。"]}),`
`,(0,n.jsxs)(s.h3,{id:"事件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件",children:"#"}),"事件"]}),`
`,(0,n.jsxs)(s.p,{children:["通过 SIA 进入您系统的每个事件也会被转发到 Home Assistant 的内部事件总线，从而可以直接根据收到的代码触发自动化。这些事件创建时 event_type 设置为 ",(0,n.jsx)(s.code,{children:"sia_event_<port>_<account>"}),"。event_data 包含许多字段，详情见下文。"]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"SIA 集成发出的 HA 事件中 event_data 的字段。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"message_type"}),`
`,(0,n.jsx)(s.li,{children:"receiver"}),`
`,(0,n.jsx)(s.li,{children:"line"}),`
`,(0,n.jsx)(s.li,{children:"account"}),`
`,(0,n.jsx)(s.li,{children:"sequence"}),`
`,(0,n.jsx)(s.li,{children:"content"}),`
`,(0,n.jsx)(s.li,{children:"ti"}),`
`,(0,n.jsx)(s.li,{children:"id"}),`
`,(0,n.jsxs)(s.li,{children:["ri (also known as ",(0,n.jsx)(s.code,{children:"zone"}),")"]}),`
`,(0,n.jsx)(s.li,{children:"code"}),`
`,(0,n.jsx)(s.li,{children:"message"}),`
`,(0,n.jsx)(s.li,{children:"x_data"}),`
`,(0,n.jsx)(s.li,{children:"timestamp"}),`
`,(0,n.jsx)(s.li,{children:"event_qualifier"}),`
`,(0,n.jsx)(s.li,{children:"event_type"}),`
`,(0,n.jsx)(s.li,{children:"partition"}),`
`,(0,n.jsxs)(s.li,{children:[`extended_data (list)
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"identifier"}),`
`,(0,n.jsx)(s.li,{children:"name"}),`
`,(0,n.jsx)(s.li,{children:"description"}),`
`,(0,n.jsx)(s.li,{children:"length"}),`
`,(0,n.jsx)(s.li,{children:"characters"}),`
`,(0,n.jsx)(s.li,{children:"value"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`sia_code
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"code"}),`
`,(0,n.jsx)(s.li,{children:"type"}),`
`,(0,n.jsx)(s.li,{children:"description"}),`
`,(0,n.jsx)(s.li,{children:"concerns"}),`
`]}),`
`]}),`
`]}),`
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(l,{...e})}):l(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fsia.md"]={toc:[{id:"报警系统设置以-ajax-systems-主机为例",text:"报警系统设置（以 Ajax Systems 主机为例）",depth:2},{id:"配置",text:"配置",depth:2},{id:"关于监控多个报警系统的说明",text:"关于监控多个报警系统的说明",depth:3},{id:"端口使用",text:"端口使用",depth:3},{id:"实体",text:"实体",depth:3},{id:"事件",text:"事件",depth:3}],title:"SIA Alarm Systems",headingTitle:"SIA Alarm Systems",frontmatter:{title:"SIA Alarm Systems",ha_release:2021.6,ha_domain:"sia",ha_integration_type:"hub",ha_category:["Alarm systems"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@eavanvalkenburg"],ha_platforms:["alarm_control_panel","binary_sensor"],description:"有关如何集成基于 SIA 的报警系统的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何集成基于 SIA 的报警系统的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:t})}}]);