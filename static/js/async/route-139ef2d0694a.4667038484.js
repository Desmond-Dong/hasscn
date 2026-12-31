"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["4rj"],{PM(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l");function d(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"edifier-infrared",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#edifier-infrared",children:"#"}),"Edifier Infrared"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Edifier Infrared"})," 集成 集成允许您使用之前在 Home Assistant 中配置的任意红外发射器来控制 Edifier 音箱。"]}),`
`,(0,r.jsx)(s.p,{children:"由于该集成通过红外通信，它以单向、“发送即忘”的方式工作：命令会发送到音箱，但没有反馈通道来确认当前状态。因此该集成使用假定状态。"}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(s.p,{children:["此集成需要一个已在 Home Assistant 中设置完成、并提供 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/infrared/index.html",children:"红外"})," 实体 的红外遥控适配器（代理）。有关可以使用的遥控适配器，请参阅 ",(0,r.jsx)(s.a,{href:"/home-assistant/connectivity/infrared/index.html#infrared-remote-adapters",children:"红外遥控适配器"}),"。"]}),`
`,(0,r.jsx)(s.p,{children:"例如，您可以使用一个 ESPHome 设备，将其红外 LED 对准您的 Edifier 音箱。"}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Edifier Infrared device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=edifier_infrared",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=edifier_infrared",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Edifier Infrared"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Speaker model or remote profile"})}),"：要控制的 Edifier 音箱型号或遥控器配置文件。请选择与您的硬件最匹配的选项，以便集成使用正确的红外命令集。某些选项对应的是共享的遥控器配置文件，而非确切的音箱型号名称。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"IR transmitter"})}),"：用于发送命令的红外发射器实体。这必须是由硬件集成（如 ESPHome）提供的、且已配置红外发射器的实体。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"支持的设备",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,r.jsx)(s.p,{children:"该集成支持以下 Edifier 音箱型号和遥控器配置文件："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"R1280DB"}),`
`,(0,r.jsx)(s.li,{children:"R1280T"}),`
`,(0,r.jsx)(s.li,{children:"R1380DB"}),`
`,(0,r.jsx)(s.li,{children:"R1700BT"}),`
`,(0,r.jsx)(s.li,{children:"R1700BTs"}),`
`,(0,r.jsx)(s.li,{children:"R1855DB"}),`
`,(0,r.jsx)(s.li,{children:"R2000DB"}),`
`,(0,r.jsx)(s.li,{children:"R2730DB"}),`
`,(0,r.jsx)(s.li,{children:"RC10D1"}),`
`,(0,r.jsx)(s.li,{children:"RC13D"}),`
`,(0,r.jsx)(s.li,{children:"RC17A"}),`
`,(0,r.jsx)(s.li,{children:"RC20G"}),`
`,(0,r.jsx)(s.li,{children:"RC31A"}),`
`,(0,r.jsx)(s.li,{children:"RC80B"}),`
`,(0,r.jsx)(s.li,{children:"S3000 Pro"}),`
`,(0,r.jsx)(s.li,{children:"S360DB"}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["其中多个型号共享相同的红外命令集，因此随相同遥控器出货的其他 Edifier 音箱也可能适用——请尝试列表中最接近的型号。如果您的型号不在列表中且希望获得支持，请携带从您的遥控器捕获的红外信号",(0,r.jsx)(s.a,{href:"https://github.com/home-assistant-libs/infrared-protocols/issues",rel:"noopener noreferrer",target:"_blank",children:"在 infrared-protocols 仓库中提交 issue"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"支持的功能",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Edifier Infrared"})," 集成提供以下实体。"]}),`
`,(0,r.jsxs)(s.h3,{id:"媒体播放器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体播放器",children:"#"}),"媒体播放器"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Edifier 音箱"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"描述"}),"：代表 Edifier 音箱，允许您通过红外命令控制它。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"支持的功能"}),"：打开、关闭、音量增大、音量减小、静音、播放、暂停、下一曲和上一曲。支持的具体功能取决于所选型号，因为并非每个 Edifier 遥控器都提供相同的按钮。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"按钮",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,r.jsx)(s.p,{children:"某些型号还提供按钮实体，用于媒体播放器实体未提供的功能，例如选择特定输入源或切换音效。可用的按钮取决于所选型号，因为并非每个 Edifier 遥控器都提供相同的按钮。可能的按钮包括："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Bluetooth"}),"：将音箱切换到其蓝牙输入。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"USB"}),"：将音箱切换到其 USB 输入。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Line 1"})," 和 ",(0,r.jsx)(s.strong,{children:"Line 2"}),"：将音箱切换到对应的线路输入。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Line / Balanced"}),"：在线路输入和平衡输入之间切换。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"AUX"}),"：将音箱切换到其辅助输入。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"PC"}),"：将音箱切换到其 PC 输入。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Optical"}),"：将音箱切换到其光纤输入。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Coaxial"}),"：将音箱切换到其同轴输入。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Optical / Coaxial"}),"：在光纤输入和同轴输入之间切换。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Classic EQ"}),"、",(0,r.jsx)(s.strong,{children:"Dynamic EQ"}),"、",(0,r.jsx)(s.strong,{children:"Monitor EQ"})," 和 ",(0,r.jsx)(s.strong,{children:"Vocal EQ"}),"：选择对应的均衡器预设。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"FX on"})," 和 ",(0,r.jsx)(s.strong,{children:"FX off"}),"：打开或关闭音箱的音效。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"已知限制",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"该集成使用假定状态，这意味着 Home Assistant 无法读取音箱的实际状态（例如，它是开启还是关闭，或者当前音量是多少）。"}),`
`,(0,r.jsx)(s.li,{children:"打开和关闭音箱发送的是同一个红外电源切换命令，这是红外遥控器的标准做法。播放和暂停也是如此。"}),`
`,(0,r.jsx)(s.li,{children:"音量控制仅支持步进调节；无法设置绝对音量级别。"}),`
`,(0,r.jsx)(s.li,{children:"媒体播放器实体不提供输入源选择功能。对于支持该功能的型号，提供了专用按钮来切换输入源。"}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"R1280T"})," 型号仅支持音量增大、音量减小和静音，因为其遥控器没有电源或播放按钮。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"S360DB"})," 型号不支持静音，因为其遥控器没有静音按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"移除集成",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(s.p,{children:"该集成遵循标准的集成移除流程。"}),`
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
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(d,{...e})}):d(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fedifier_infrared.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"媒体播放器",text:"媒体播放器",depth:3},{id:"按钮",text:"按钮",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Edifier Infrared",headingTitle:"Edifier Infrared",frontmatter:{title:"Edifier Infrared",ha_release:2026.7,ha_domain:"edifier_infrared",ha_integration_type:"device",ha_category:["Speakers & audio"],ha_iot_class:"Assumed State",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@abmantis"],ha_platforms:["button","media_player"],description:"通过红外发射器控制 Edifier 音箱的集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"通过红外发射器控制 Edifier 音箱的集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:l})}}]);