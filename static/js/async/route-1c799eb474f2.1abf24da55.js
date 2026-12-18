"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["58q"],{DT(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),a=r.r("A");function d(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"axis",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#axis",children:"#"}),"Axis"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"https://www.axis.com/",rel:"noopener noreferrer",target:"_blank",children:"Axis Communications"})," 设备包括监控摄像头、扬声器、门禁控制以及其他与安全相关的联网硬件。事件 API（Event API）适用于固件 5.50 及更高版本。"]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Axis device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=axis",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["转到 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[`在右下角，选择
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=axis",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Axis"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(a.P,{type:"tip",title:"Tip",children:(0,i.jsx)(s.p,{children:`
建议您在 Axis 设备上专门为 Home Assistant 创建一个用户。对于传感器功能，创建具有查看者权限的用户就足够了。如果您需要额外的功能控制，则需要管理员权限。`})}),`
`,(0,i.jsxs)(s.h2,{id:"调试集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#调试集成",children:"#"}),"调试集成"]}),`
`,(0,i.jsx)(s.p,{children:"如果您在使用设备或集成时遇到问题，可以将调试打印信息添加到日志中。"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"logger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" info"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  logs"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    axis"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" debug"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    homeassistant.components.axis"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" debug"})]})]})})}),`
`,(0,i.jsxs)(s.h3,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.p,{children:["如果您遇到问题并希望报告问题，请始终先确保您使用的是最新的 ",(0,i.jsx)(s.a,{href:"https://www.axis.com/support/firmware",rel:"noopener noreferrer",target:"_blank",children:"Axis OS 版本"}),"。"]}),`
`,(0,i.jsxs)(s.h3,{id:"发现过程故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#发现过程故障排除",children:"#"}),"发现过程故障排除"]}),`
`,(0,i.jsxs)(s.p,{children:["如果您的设备未被发现。请在摄像头上转到 ",(0,i.jsx)(s.strong,{children:"System Options"})," > ",(0,i.jsx)(s.strong,{children:"Advanced"})," > ",(0,i.jsx)(s.strong,{children:"Plain Configuration"}),"。将下拉框改为 ",(0,i.jsx)(s.code,{children:"network"}),"，并点击 ",(0,i.jsx)(s.code,{children:"Select Group"}),"。如果 ",(0,i.jsx)(s.code,{children:"Network Interface I0 ZeroConf"})," 包含 ",(0,i.jsx)(s.code,{children:"169.x.x.x"})," IP 地址，请取消勾选此部分中 ",(0,i.jsx)(s.code,{children:"Enabled"})," 旁边的复选框，然后点击 ",(0,i.jsx)(s.code,{children:"Save"}),"。"]}),`
`,(0,i.jsxs)(s.h3,{id:"完整集成需要互联网访问",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#完整集成需要互联网访问",children:"#"}),"完整集成需要互联网访问"]}),`
`,(0,i.jsx)(s.p,{children:"如果 Axis 设备没有互联网访问，Home Assistant 可能只显示摄像头流。其他实体（例如传感器和输出控制）可能不会出现。为确保所有设备功能可用，请确保摄像头在初始设置期间具有互联网访问。"}),`
`,(0,i.jsxs)(s.h3,{id:"报告问题",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#报告问题",children:"#"}),"报告问题"]}),`
`,(0,i.jsx)(s.p,{children:"在创建详细描述与集成相关问题的 issue 时，请务必分享设备型号和固件，并准备好日志。日志可能包含敏感信息，因此在分享前请务必仔细检查。"}),`
`,(0,i.jsxs)(s.h2,{id:"二进制传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,i.jsx)(s.p,{children:"支持以下传感器类型："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"移动侦测（Fence guard/Loitering guard/Motion guard/Object analyzer/VMD3/VMD4）"}),`
`,(0,i.jsx)(s.li,{children:"被动红外移动侦测"}),`
`,(0,i.jsx)(s.li,{children:"声音侦测"}),`
`,(0,i.jsx)(s.li,{children:"白天/夜间模式"}),`
`,(0,i.jsx)(s.li,{children:"输入和受监控输入"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"摄像头",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#摄像头",children:"#"}),"摄像头"]}),`
`,(0,i.jsx)(s.p,{children:"Axis 摄像头平台可通过集成选项进行配置。可用选项（取决于设备）包括选择要使用的流配置文件和要显示的视频源。"}),`
`,(0,i.jsxs)(s.h3,{id:"流配置文件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#流配置文件",children:"#"}),"流配置文件"]}),`
`,(0,i.jsx)(s.p,{children:`流配置文件由分辨率、帧率和压缩等设置组成，并在设备上进行配置。
如果此设置被禁用（默认），将使用摄像头的默认流设置。`}),`
`,(0,i.jsxs)(s.h3,{id:"视频源",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#视频源",children:"#"}),"视频源"]}),`
`,(0,i.jsx)(s.p,{children:`视频源（视图区域）定义了摄像头传感器的一个子区域，通常是更关注的区域。可以在设备上配置其他视图区域。
如果此设置被禁用（默认），将使用摄像头的默认源。`}),`
`,(0,i.jsxs)(s.h2,{id:"事件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件",children:"#"}),"事件"]}),`
`,(0,i.jsxs)(s.p,{children:["Axis I8116-E 对讲机通过 ",(0,i.jsx)(s.strong,{children:"门铃"})," 事件实体提供支持。当按下门铃按钮时会触发此事件实体，允许您创建自动化或通知来响应门铃活动。"]}),`
`,(0,i.jsxs)(s.h2,{id:"灯",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯",children:"#"}),"灯"]}),`
`,(0,i.jsx)(s.p,{children:"控制连接到设备的红外 LED 灯的亮度和状态。"}),`
`,(0,i.jsxs)(s.h2,{id:"开关",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,i.jsx)(s.p,{children:"支持以下可控端口类型："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"输出"}),`
`,(0,i.jsx)(s.li,{children:"继电器"}),`
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(d,{...e})}):d(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Faxis.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"调试集成",text:"调试集成",depth:2},{id:"故障排除",text:"故障排除",depth:3},{id:"发现过程故障排除",text:"发现过程故障排除",depth:3},{id:"完整集成需要互联网访问",text:"完整集成需要互联网访问",depth:3},{id:"报告问题",text:"报告问题",depth:3},{id:"二进制传感器",text:"二进制传感器",depth:2},{id:"摄像头",text:"摄像头",depth:2},{id:"流配置文件",text:"流配置文件",depth:3},{id:"视频源",text:"视频源",depth:3},{id:"事件",text:"事件",depth:2},{id:"灯",text:"灯",depth:2},{id:"开关",text:"开关",depth:2}],title:"Axis",headingTitle:"Axis",frontmatter:{title:"Axis",ha_release:.45,ha_domain:"axis",ha_integration_type:"device",ha_category:["Cameras","Doorbells & intercoms"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@Kane610"],ha_platforms:["binary_sensor","camera","diagnostics","event","light","switch"],description:"Axis Communications 网络设备与 Home Assistant 之间的集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"Axis Communications 网络设备与 Home Assistant 之间的集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);