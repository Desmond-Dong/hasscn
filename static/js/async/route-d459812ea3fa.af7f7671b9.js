"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["8a9"],{iV(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l"),t=i.r("A");function d(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"ping-icmp",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ping-icmp",children:"#"}),"Ping (ICMP)"]}),`
`,(0,n.jsx)(e.p,{children:"Home Assistant 目前支持以下设备类型："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"#binary-sensor",children:"二元传感器"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"#sensors",children:"传感器"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"#presence-detection",children:"存在检测"})}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 Ping (ICMP) service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=ping",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=ping",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"Ping (ICMP)"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"设置对话框会询问以下信息："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"主机"})}),"：你希望 Home Assistant 执行 ping 的设备的主机名或 IP 地址。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"向集成添加设备",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#向集成添加设备",children:"#"}),"向集成添加设备"]}),`
`,(0,n.jsx)(e.p,{children:"添加设备之前，请为其分配稳定的网络地址。对于要 ping 的设备，请使用静态 IP 地址或路由器中的 DHCP 保留地址。如果地址发生变化，Home Assistant 会继续检查旧地址。"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，然后选择 ",(0,n.jsx)(e.strong,{children:"添加集成"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["搜索并选择 ",(0,n.jsx)(e.strong,{children:"Ping"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"添加服务"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"主机"})," 中，输入设备的主机名或 IP 地址。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"提交"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"可选：更改默认设备名称或将设备添加到区域。"}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"完成"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"轮询间隔",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#轮询间隔",children:"#"}),"轮询间隔"]}),`
`,(0,n.jsx)(e.p,{children:`默认情况下，该集成每 30 秒 ping 一次设备。
如果希望以不同的间隔执行 ping，可以在集成的系统选项中禁用自动刷新（启用更新轮询），并创建具有所需频率的自定义自动化。`}),`
`,(0,n.jsx)(e.p,{children:"有关如何定义自定义间隔的详细步骤，请按照以下过程操作。"}),`
`,(0,n.jsxs)(e.h3,{id:"定义自定义轮询间隔",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#定义自定义轮询间隔",children:"#"}),"定义自定义轮询间隔"]}),`
`,(0,n.jsx)(e.p,{children:"如果您想定义设备轮询数据的特定时间间隔，可以禁用默认的轮询间隔，并创建自己的轮询自动化。"}),`
`,(0,n.jsx)(e.p,{children:"要关闭默认轮询并创建自己的轮询自动化，请按照以下步骤操作："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，并选择您的集成。"]}),`
`,(0,n.jsxs)(e.li,{children:["在集成条目上，选择三个点 [mdi:dots-vertical] 菜单，然后选择",(0,n.jsx)(e.strong,{children:"系统选项"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["关闭",(0,n.jsx)(e.strong,{children:"启用变更轮询"}),"，然后选择",(0,n.jsx)(e.strong,{children:"更新"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果 Home Assistant 要求您重启，请重启它。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，并选择",(0,n.jsx)(e.strong,{children:"创建自动化"})," > ",(0,n.jsx)(e.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"添加您希望轮询数据时的触发器和条件。"}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"添加动作"}),"，选择",(0,n.jsx)(e.strong,{children:"按类型"}),"，选择",(0,n.jsx)(e.strong,{children:"执行动作"}),"，然后选择",(0,n.jsx)(e.strong,{children:"执行动作"}),"旁边的 ",(0,n.jsx)(e.strong,{children:"+"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"动作"}),"下，搜索并选择",(0,n.jsx)(e.a,{href:"/home-assistant/actions/homeassistant.update_entity/index.html",children:(0,n.jsx)(e.strong,{children:"更新实体"})}),"动作。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"要更新的实体"}),`下，选择您想要轮询的实体。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"您只能选择实体。不支持区域、设备和标签。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"许多集成最多每 10 秒更新一次数据。如果您更频繁地轮询，Home Assistant 会等到 10 秒过后才会再次更新数据。"}),`
`,(0,n.jsxs)(e.h2,{id:"配置选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置选项",children:"#"}),"配置选项"]}),`
`,(0,n.jsx)(e.p,{children:"该集成提供以下配置选项："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"主机"})}),"：你希望 Home Assistant 执行 ping 的设备的主机名或 IP 地址。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Ping 次数"})}),"：要向目标发送的回显请求数量。默认值为 5。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"视为在家"})}),"：设备追踪器在上次成功 ping 后继续将设备报告为 home 的秒数。默认值为 180 秒（3 分钟）。二元传感器反映最新的 ping 检查结果。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"二元传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二元传感器",children:"#"}),"二元传感器"]}),`
`,(0,n.jsx)(e.p,{children:`二元传感器会发送 ICMP 回显请求，因此你可以检查设备（或特定 IP 地址上的主机）是否可达，并确定从你的 Home Assistant 实例到该主机的往返时间。
此传感器默认启用。默认轮询间隔为 30 秒。`}),`
`,(0,n.jsxs)(e.h2,{id:"传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsx)(e.p,{children:"该集成将不同的往返时间（以毫秒为单位）作为实体公开："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"Round Trip Time Mean Deviation"})," - 标准差"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"Round Trip Time Average"})," - 平均往返时间"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"Round Trip Time Minimum"})," - 最短往返时间"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"Round Trip Time Maximum"})," - 最长往返时间"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"Jitter"})," - 往返时间的变化量"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"Packet loss"})," - 未收到 ICMP 回复的百分比"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["当主机完全不回复时，",(0,n.jsx)(e.code,{children:"Packet loss"})," 显示 100%，并且往返时间和抖动实体会变为不可用，因为没有什么可测量的。当无法解析主机名时，所有这些实体都会变为不可用。"]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsxs)(e.strong,{children:["这些实体",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"，如有需要，可以在 UI 中启用。"]})}),`
`,(0,n.jsxs)(e.h2,{id:"存在检测",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#存在检测",children:"#"}),"存在检测"]}),`
`,(0,n.jsxs)(e.p,{children:["使用 ping 存在检测来检查设备在你的网络中是否可达，并将其用作存在信号（例如 ",(0,n.jsx)(e.code,{children:"home"})," 或 ",(0,n.jsx)(e.code,{children:"not_home"}),"）。当你希望检测连接到家庭网络的手机、平板电脑或其他设备的存在状态时，这会很有帮助。"]}),`
`,(0,n.jsx)(e.p,{children:"当你向集成添加设备或地址时，Home Assistant 会为不同用途创建不同的实体："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"二元传感器默认启用，并显示设备或地址是否可达。"}),`
`,(0,n.jsxs)(e.li,{children:["设备追踪器默认禁用，并提供存在状态，例如 ",(0,n.jsx)(e.code,{children:"home"})," 或 ",(0,n.jsx)(e.code,{children:"not_home"}),"。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"要将 ping 用于存在检测，请启用设备追踪器实体："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，然后选择 ",(0,n.jsx)(e.strong,{children:"Ping"})," 集成。"]}),`
`,(0,n.jsx)(e.li,{children:"选择要追踪的设备或地址。"}),`
`,(0,n.jsxs)(e.li,{children:["要查看所有实体，请在 ",(0,n.jsx)(e.strong,{children:"诊断"})," 下选择 ",(0,n.jsx)(e.strong,{children:"N 个已禁用实体"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择带有人员图标 [mdi:account] 的实体，选择齿轮 [mdi:cog-outline]，然后开启 ",(0,n.jsx)(e.strong,{children:"启用"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"更新"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["这些设备追踪器是",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/device_tracker/index.html#connection-trackers",children:"连接追踪器"}),"。它们的 ",(0,n.jsx)(e.code,{children:"tracking_type"})," 状态属性设置为 ",(0,n.jsx)(e.code,{children:"connection"}),"，并报告设备是否连接到关联的地理位置区域，默认情况下为家庭地理位置区域。它们不提供纬度或经度属性。在自动化中进行简单的家庭存在检查时，请使用检查追踪器是否为 ",(0,n.jsx)(e.code,{children:"home"})," 的状态条件。"]}),`
`,(0,n.jsx)(t.P,{type:"note",title:"Note",children:(0,n.jsx)(e.p,{children:`
手机在空闲时可能会关闭 Wi-Fi。单个 ping 追踪器本身可能并不可靠。`})}),`
`,(0,n.jsxs)(e.p,{children:["对于基于人员的存在检测，请将 ping 设备追踪器添加到",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/person/index.html",children:"人员"}),"实体。你可以将其与同一人员的其他追踪器结合使用，例如来自 Home Assistant Companion 应用或路由器集成的追踪器。这样，Home Assistant 就可以使用多个信号来决定该人员是否在家。"]}),`
`,(0,n.jsxs)(e.p,{children:["如果你只需要来自多个 ping 设备或地址的一个开/关存在信号，并且不使用人员实体，请使用 ping 二元传感器实体创建",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/group/index.html#binary-sensor-light-and-switch-groups",children:"二元传感器组"})," 辅助元素。默认情况下，当至少一个分组设备可达时，该组为 ",(0,n.jsx)(e.code,{children:"on"}),"。"]}),`
`,(0,n.jsxs)(e.h3,{id:"ping-存在检测的工作原理",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ping-存在检测的工作原理",children:"#"}),"ping 存在检测的工作原理"]}),`
`,(0,n.jsx)(e.p,{children:"该集成通过向配置的主机名或 IP 地址发送 ICMP 回显请求来检查存在状态。对于阻止 UDP 或 TCP 数据包但仍会响应 ICMP 请求的设备（例如某些 Android 手机），它也可以工作。"}),`
`,(0,n.jsx)(e.p,{children:"由于 ping 使用配置的地址，因此不需要设备的 MAC 地址。这对于位于另一个子网上的设备会很有帮助，在这些情况下，依赖 ARP 的方法（例如某些网络扫描）无法工作。"})]})}function h(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(d,{...s})}):d(s)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fping.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"向集成添加设备",text:"向集成添加设备",depth:2},{id:"轮询间隔",text:"轮询间隔",depth:2},{id:"定义自定义轮询间隔",text:"定义自定义轮询间隔",depth:3},{id:"配置选项",text:"配置选项",depth:2},{id:"二元传感器",text:"二元传感器",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"存在检测",text:"存在检测",depth:2},{id:"ping-存在检测的工作原理",text:"ping 存在检测的工作原理",depth:3}],title:"Ping (ICMP)",headingTitle:"Ping (ICMP)",frontmatter:{title:"Ping (ICMP)",ha_release:.43,ha_domain:"ping",ha_integration_type:"service",ha_category:["Network presence","Monitoring"],ha_iot_class:"Local Polling",ha_quality_scale:"internal",ha_config_flow:!0,ha_codeowners:["@jpbede"],ha_platforms:["binary_sensor","device_tracker","diagnostics","sensor"],description:"有关如何在 Home Assistant 中使用 ICMP ping 检查的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何在 Home Assistant 中使用 ICMP ping 检查的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:h})}}]);