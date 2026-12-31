"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["kvi"],{ZsW(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"persang-infrared",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#persang-infrared",children:"#"}),"Persang Infrared"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Persang Infrared"})," 集成 集成允许您使用之前在 Home Assistant 中配置的任意红外发射器来控制 Persang 蓝牙扬声器。"]}),`
`,(0,n.jsx)(s.p,{children:"由于该集成通过红外通信，它以单向、即发即忘的方式工作：命令会发送到扬声器，但没有反馈通道来确认当前状态。因此该集成使用假定状态，并在重启后恢复它最后发送的状态。"}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成需要一个已在 Home Assistant 中设置完成、并提供 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/infrared/index.html",children:"红外"})," 实体 的红外遥控适配器（代理）。有关可以使用的遥控适配器，请参阅 ",(0,n.jsx)(s.a,{href:"/home-assistant/connectivity/infrared/index.html#infrared-remote-adapters",children:"红外遥控适配器"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:"例如，您可以使用一个 ESPHome 设备，将其红外 LED 对准您的扬声器。"}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Persang Infrared device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=persang_infrared",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=persang_infrared",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Persang Infrared"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Infrared transmitter"})}),"：用于发送命令的红外发射器实体。这必须是由硬件集成（如 ESPHome）提供的实体，且该硬件集成已配置了红外发射器。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"支持的设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,n.jsx)(s.p,{children:"这些红外命令是从随 Persang Octane 9 扬声器附带的遥控器上采集的。Persang 将同一款遥控器作为多种扬声器的备件出售，因此其他 Persang 型号很可能响应相同的命令，但目前仅验证了 Octane 9。"}),`
`,(0,n.jsxs)(s.p,{children:["如果您的扬声器没有响应，或者您希望支持其他 Persang 遥控器，请",(0,n.jsx)(s.a,{href:"https://github.com/home-assistant-libs/infrared-protocols/issues",rel:"noopener noreferrer",target:"_blank",children:"在 infrared-protocols 仓库中提交 issue"}),"，并附上从您的遥控器采集的红外信号。"]}),`
`,(0,n.jsxs)(s.h2,{id:"支持的功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Persang Infrared"})," 集成提供以下实体。"]}),`
`,(0,n.jsxs)(s.h3,{id:"媒体播放器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体播放器",children:"#"}),"媒体播放器"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Persang speaker"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：代表该扬声器，并允许您通过红外控制它。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"支持的功能"}),"：打开、关闭、音量增大、音量减小、静音、播放、暂停、下一曲和上一曲。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"按钮",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,n.jsx)(s.p,{children:"媒体播放器实体未涵盖的其余遥控器按钮以按钮实体的形式提供："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Mode"}),"：循环切换扬声器的播放模式。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Equalizer"}),"：循环切换扬声器的均衡器预设。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Scan"}),"：开始扫描当前音源。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Repeat"}),"：循环切换重复模式。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Number 0"})," 到 ",(0,n.jsx)(s.strong,{children:"Number 9"}),"：发送对应的数字键，扬声器用它来选择曲目。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"已知限制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"该集成使用假定状态，这意味着 Home Assistant 无法读取扬声器的实际状态（例如，它是开还是关，或者当前音量是多少）。"}),`
`,(0,n.jsx)(s.li,{children:"物理遥控器上的按键操作不会被跟踪。该集成只通过红外发射器发送命令，因此直接使用遥控器会使实体显示 Home Assistant 最后设置的状态。"}),`
`,(0,n.jsx)(s.li,{children:"打开和关闭扬声器发送的是同一个红外电源切换命令，这是红外遥控器的常见做法。播放和暂停、静音和取消静音也是如此。命令总是会被发送，因此如果扬声器和 Home Assistant 的状态不一致，发送相反的命令可以让它们重新同步。"}),`
`,(0,n.jsx)(s.li,{children:"音量控制仅支持步进调节；无法设置绝对音量。"}),`
`,(0,n.jsx)(s.li,{children:"重启后不会恢复静音状态。"}),`
`,(0,n.jsx)(s.li,{children:"不提供音源选择功能，因为遥控器上没有专门的音源按钮。"}),`
`,(0,n.jsx)(s.li,{children:"模式、均衡器和重复按钮是在可用设置之间循环切换，因此 Home Assistant 无法选择特定的设置，也无法判断当前激活的是哪一个。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。"}),`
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
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fpersang_infrared.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"媒体播放器",text:"媒体播放器",depth:3},{id:"按钮",text:"按钮",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Persang Infrared",headingTitle:"Persang Infrared",frontmatter:{title:"Persang Infrared",ha_release:2026.1,ha_domain:"persang_infrared",ha_integration_type:"device",ha_category:["Speakers & audio"],ha_iot_class:"Assumed State",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@Dr-Blank"],ha_platforms:["button","media_player"],description:"通过红外发射器控制 Persang 扬声器的集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"通过红外发射器控制 Persang 扬声器的集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);