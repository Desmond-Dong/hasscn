"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["g14"],{VR(e,s,i){i.N(s);var n=i.r("X1"),r=i.r("l");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"lg-netcast",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#lg-netcast",children:"#"}),"LG Netcast"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"LG Netcast"}),` 集成 集成允许您控制运行 NetCast 3.0（2012 年发布的 LG 智能电视型号）和 NetCast 4.0（2013 年发布的 LG 智能电视型号）的 LG 智能电视。
对于新的 LG webOS 电视，请使用 `,(0,n.jsx)(s.a,{href:"/home-assistant/integrations/webostv.html#media-player",children:"LG webOS TV"})," 平台。"]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 LG Netcast device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=lg_netcast",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=lg_netcast",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"LG Netcast"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"触发器列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器列表",children:"#"}),"触发器列表"]}),`
`,(0,n.jsxs)(s.p,{children:["该集成目前尚未提供任何已记录在案的触发器。请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/triggers/index.html",children:"触发器参考"}),"以查看来自其他集成的触发器。"]}),`
`,(0,n.jsxs)(s.h2,{id:"遥控器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#遥控器",children:"#"}),"遥控器"]}),`
`,(0,n.jsx)(s.p,{children:"LG Netcast 集成为每台已配置的电视创建一个媒体播放器实体（entity）和一个遥控器实体。"}),`
`,(0,n.jsxs)(s.p,{children:["要从自动化或脚本中切换频道，请使用 ",(0,n.jsx)(s.a,{href:"/home-assistant/actions/media_player.play_media/index.html",children:(0,n.jsx)(s.strong,{children:"播放指定媒体"})})," 动作，并选择您的 LG Netcast 媒体播放器实体作为目标。将 ",(0,n.jsx)(s.strong,{children:"媒体内容 ID"})," 设置为频道号，将 ",(0,n.jsx)(s.strong,{children:"媒体内容类型"})," 设置为 ",(0,n.jsx)(s.code,{children:"channel"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["要发送遥控器命令，请使用 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/remote/index.html",children:"Remote"})," 集成提供的 ",(0,n.jsx)(s.code,{children:"remote.send_command"})," 动作，并选择您的 LG Netcast 遥控器实体作为目标。"]}),`
`,(0,n.jsxs)(s.h3,{id:"在自动化中发送遥控命令",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在自动化中发送遥控命令",children:"#"}),"在自动化中发送遥控命令"]}),`
`,(0,n.jsx)(s.p,{children:"要从自动化或脚本中发送遥控命令："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["打开现有的自动化或脚本，或者选择 ",(0,n.jsx)(s.strong,{children:"创建自动化"})," > ",(0,n.jsx)(s.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果您正在设置新的自动化，请在 ",(0,n.jsx)(s.strong,{children:"当"})," 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"然后执行"})," 部分，选择 ",(0,n.jsx)(s.strong,{children:"添加动作"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择您想要控制的对象。在 ",(0,n.jsx)(s.strong,{children:"按目标"})," 下，选择您的 LG Netcast 遥控器实体。"]}),`
`,(0,n.jsxs)(s.li,{children:["在该目标显示的动作中，选择 ",(0,n.jsx)(s.strong,{children:"发送遥控命令"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["输入要发送的 ",(0,n.jsx)(s.strong,{children:"命令"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"支持的命令包括："}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"完整按键代码列表"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"APPS"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"ASPECT_RATIO"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"AUDIO_DESCRIPTION"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"AV_MODE"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"BACK"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"BLUE"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"CHANNEL_DOWN"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"CHANNEL_UP"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"DASH"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"DOWN"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"ENERGY_SAVING"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"EPG"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"EXIT"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"EXTERNAL_INPUT"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"FAST_FORWARD"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"FAVORITE_CHANNEL"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"GREEN"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"HOME_MENU"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"LEFT"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"LIVE_TV"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"LR_3D"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"MARK"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"MUTE_TOGGLE"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"NUMBER_0"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"NUMBER_1"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"NUMBER_2"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"NUMBER_3"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"NUMBER_4"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"NUMBER_5"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"NUMBER_6"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"NUMBER_7"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"NUMBER_8"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"NUMBER_9"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"OK"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"PAUSE"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"PIP_CHANNEL_DOWN"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"PIP_CHANNEL_UP"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"PIP_SECONDARY_VIDEO"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"PLAY"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"POWER"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"PREVIOUS_CHANNEL"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"PROGRAM_INFORMATION"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"PROGRAM_LIST"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"QUICK_MENU"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"RECORD"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"RECORDING_LIST"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"RED"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"REPEAT"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"RESERVATION_PROGRAM_LIST"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"REWIND"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"RIGHT"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"SHOW_SUBTITLE"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"SIMPLINK"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"SKIP_BACKWARD"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"SKIP_FORWARD"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"STOP"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"SWITCH_VIDEO"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"TELE_TEXT"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"TEXT_OPTION"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"UP"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"VIDEO_3D"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"VOLUME_DOWN"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"VOLUME_UP"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"YELLOW"})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["要打开电视，请使用 ",(0,n.jsx)(s.a,{href:"/home-assistant/triggers/lg_netcast.turn_on/index.html",children:"设备被请求打开"})," 触发器。"]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(l,{...e})}):l(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Flg_netcast.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"触发器列表",text:"触发器列表",depth:2},{id:"遥控器",text:"遥控器",depth:2},{id:"在自动化中发送遥控命令",text:"在自动化中发送遥控命令",depth:3}],title:"LG Netcast",headingTitle:"LG Netcast",frontmatter:{title:"LG Netcast",ha_release:.2,ha_domain:"lg_netcast",ha_integration_type:"device",ha_category:["TV & streaming"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@Drafteed","@splinter98"],ha_platforms:["media_player","remote"],description:"如何在 Home Assistant 中集成 LG 电视（Netcast 3.0 和 4.0）的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何在 Home Assistant 中集成 LG 电视（Netcast 3.0 和 4.0）的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:d})}}]);