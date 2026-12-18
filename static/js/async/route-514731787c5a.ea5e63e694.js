"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["0dx"],{sI(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l");function d(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"dlna-digital-media-renderer",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#dlna-digital-media-renderer",children:"#"}),"DLNA Digital Media Renderer"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"DLNA Digital Media Renderer"})," 集成 集成允许您控制 ",(0,r.jsx)(s.a,{href:"https://www.dlna.org/",rel:"noopener noreferrer",target:"_blank",children:"DLNA Digital Media Renderer"})," 设备，例如支持 DLNA 的电视或收音机。"]}),`
`,(0,r.jsxs)(s.p,{children:["请注意，某些设备（如三星电视）对播放来源相当挑剔。TTS 动作在这些设备上可能无法使用。如果 play_media 动作无法工作，请尝试从 DLNA/DMS（如 ",(0,r.jsx)(s.a,{href:"https://sourceforge.net/projects/minidlna/",rel:"noopener noreferrer",target:"_blank",children:"MiniDLNA"}),"）播放。"]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 DLNA Digital Media Renderer device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=dlna_dmr",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=dlna_dmr",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"DLNA Digital Media Renderer"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"选项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,r.jsxs)(s.p,{children:["DLNA DMR 设备的选项可以通过 ",(0,r.jsx)(s.strong,{children:"设置"})," > ",(0,r.jsx)(s.strong,{children:"设备与服务"})," > ",(0,r.jsx)(s.strong,{children:"DLNA Digital Media Renderer"})," > ",(0,r.jsx)(s.strong,{children:"配置"})," 进行设置。"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Event listener port"})}),"：用于监听 DLNA 设备发送的事件的本地端口。如果未设置，将随机分配一个端口。如果由于防火墙或 NAT 原因需要特定的传入端口，请使用此选项。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Event listener callback URL"})}),"：DLNA 设备发送的事件的本地 URL 目标。其格式应为 ",(0,r.jsx)(s.code,{children:"http://{host}:{port}/notify"}),"，其中关键字 ",(0,r.jsx)(s.code,{children:"{host}"})," 和 ",(0,r.jsx)(s.code,{children:"{port}"})," 会自动填充，但也可以在此处显式设置，例如 ",(0,r.jsx)(s.code,{children:"http://192.88.99.1:5555/notify"}),"。如果由于网络地址转换（NAT）导致 Home Assistant 看到的本地 IP 地址或端口不是设备应连接的地址，请使用此选项。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Poll for device availability"})}),"：定期尝试连接 DLNA 设备，即使其不可用。如果 Home Assistant 未收到设备发送的 SSDP 通告（例如当您网络上的 IP 多播出现故障时），请启用此选项。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Show incompatible media when browsing"})}),"：浏览媒体时，显示所有媒体文件和链接，即使设备报告其与该媒体类型不兼容。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"动作",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作",children:"#"}),"动作"]}),`
`,(0,r.jsxs)(s.p,{children:["DLNA 设备可以支持一系列功能。根据设备本身，可能支持以下",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/media_player/index.html#actions",children:"媒体播放器"}),"动作："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"media_player.volume_up"}),"、",(0,r.jsx)(s.code,{children:"media_player.volume_down"})," 和 ",(0,r.jsx)(s.code,{children:"media_player.volume_set"})]}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"media_player.volume_mute"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"media_player.media_play"})}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"media_player.media_pause"})," 和 ",(0,r.jsx)(s.code,{children:"media_player.media_play_pause"})]}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"media_player.media_stop"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"media_player.media_next_track"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"media_player.media_previous_track"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"media_player.play_media"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"media_player.shuffle_set"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"media_player.repeat_set"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"media_player.select_sound_mode"})}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"播放媒体",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#播放媒体",children:"#"}),"播放媒体"]}),`
`,(0,r.jsxs)(s.p,{children:["大多数 DLNA DMR 设备可以从本地 HTTP 服务器播放媒体。为获得最佳效果，请使用 HTTP 而非 HTTPS，并使用 IP 地址而非主机名来引用服务器，例如 ",(0,r.jsx)(s.code,{children:"http://192.168.1.1:8080/song.mp3"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["要在自动化或脚本中在 DLNA DMR 设备上播放媒体，请使用",(0,r.jsx)(s.a,{href:"/home-assistant/actions/media_player.play_media/index.html",children:(0,r.jsx)(s.strong,{children:"播放指定媒体"})}),"动作，并选择 DLNA 媒体播放器作为目标。"]}),`
`,(0,r.jsxs)(s.h3,{id:"媒体来源",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体来源",children:"#"}),"媒体来源"]}),`
`,(0,r.jsxs)(s.p,{children:["DLNA Digital Media Renderer 集成可以浏览任何已配置的",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/media_source/index.html",children:"媒体来源"}),"。显示的媒体将根据 DLNA DMR 设备的能力进行过滤。"]}),`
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
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(d,{...e})}):d(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fdlna_dmr.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"选项",text:"选项",depth:2},{id:"动作",text:"动作",depth:2},{id:"播放媒体",text:"播放媒体",depth:2},{id:"媒体来源",text:"媒体来源",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"DLNA Digital Media Renderer",headingTitle:"DLNA Digital Media Renderer",frontmatter:{title:"DLNA Digital Media Renderer",ha_release:.76,ha_domain:"dlna_dmr",ha_integration_type:"device",ha_category:["Media & entertainment"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@chishm"],ha_platforms:["diagnostics","media_player"],description:"将 DLNA DMR 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 DLNA DMR 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:a})}}]);