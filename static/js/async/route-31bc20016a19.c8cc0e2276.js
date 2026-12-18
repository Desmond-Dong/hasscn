"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["24i"],{T8(s,d,e){e.N(d);var r=e.r("X1"),i=e.r("l");function t(s){let d={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(d.h1,{id:"philips-tv",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#philips-tv",children:"#"}),"Philips TV"]}),`
`,(0,r.jsxs)(d.p,{children:[(0,r.jsx)(d.strong,{children:"Philips TV"})," 集成 集成允许您控制支持 ",(0,r.jsx)(d.a,{href:"http://jointspace.sourceforge.net/",rel:"noopener noreferrer",target:"_blank",children:"jointSPACE"})," JSON-API 的 Philips 电视。"]}),`
`,(0,r.jsxs)(d.h2,{id:"前提条件",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(d.p,{children:"在添加该集成之前，值得先检查一下此集成是否适用于您。由于电视之间存在差异，您可能需要尝试不同的地址："}),`
`,(0,r.jsxs)(d.ul,{children:[`
`,(0,r.jsxs)(d.li,{children:["有些电视使用 ",(0,r.jsx)(d.code,{children:"https://"})," 和端口 1926，其他电视则使用 ",(0,r.jsx)(d.code,{children:"http://"})," 和端口 1925。"]}),`
`]}),`
`,(0,r.jsxs)(d.h3,{id:"检查是否可以使用此集成",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#检查是否可以使用此集成",children:"#"}),"检查是否可以使用此集成"]}),`
`,(0,r.jsxs)(d.ol,{children:[`
`,(0,r.jsxs)(d.li,{children:[`检查您的电视是否响应以下组合之一：
`,(0,r.jsxs)(d.ul,{children:[`
`,(0,r.jsx)(d.li,{children:(0,r.jsx)(d.code,{children:"http://IP_ADDRESS_OF_TV:1925/system"})}),`
`,(0,r.jsx)(d.li,{children:(0,r.jsx)(d.code,{children:"https://IP_ADDRESS_OF_TV:1926/system"})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(d.li,{children:[`如果您收到了响应，则可以使用此集成。
`,(0,r.jsxs)(d.ul,{children:[`
`,(0,r.jsxs)(d.li,{children:["在响应中，您还应该能看到电视使用的 API 版本（",(0,r.jsx)(d.code,{children:'"api_version":{"Major":6...'}),"）。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(d.li,{children:["对于较旧的电视，请按照",(0,r.jsx)(d.a,{href:"http://jointspace.sourceforge.net/download.html",rel:"noopener noreferrer",target:"_blank",children:"此处"}),`的说明激活 API，并确认您的型号是否受支持。
`,(0,r.jsxs)(d.ul,{children:[`
`,(0,r.jsx)(d.li,{children:"请注意，并非所有列出的支持 jointSPACE 的设备都会在端口 1925 上运行 JSON 接口。"}),`
`,(0,r.jsx)(d.li,{children:"至少 2011 年之前的某些型号就是如此。"}),`
`,(0,r.jsx)(d.li,{children:"另外请注意，API 版本 6 需要使用电视上显示的 PIN 码进行身份验证。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(d.h2,{id:"配置",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(d.p,{children:"要将 Philips TV device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(d.p,{children:(0,r.jsx)(d.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=philips_js",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(d.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(d.details,{children:[`
`,(0,r.jsx)(d.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(d.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(d.ul,{children:[`
`,(0,r.jsxs)(d.li,{children:[`
`,(0,r.jsx)(d.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(d.li,{children:[`
`,(0,r.jsxs)(d.p,{children:["转到 ",(0,r.jsx)(d.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(d.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(d.li,{children:[`
`,(0,r.jsxs)(d.p,{children:[`在右下角，选择
`,(0,r.jsx)(d.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=philips_js",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(d.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(d.li,{children:[`
`,(0,r.jsxs)(d.p,{children:["搜索 ",(0,r.jsx)(d.strong,{children:"Philips TV"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(d.li,{children:[`
`,(0,r.jsx)(d.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(d.h3,{id:"功能",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#功能",children:"#"}),"功能"]}),`




























































































































`,(0,r.jsxs)(d.table,{children:[(0,r.jsx)(d.thead,{children:(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.th,{children:"功能"}),(0,r.jsx)(d.th,{children:"1"}),(0,r.jsx)(d.th,{children:"5"}),(0,r.jsx)(d.th,{children:"6 (Android)"}),(0,r.jsx)(d.th,{children:"6 (Saphi)"})]})}),(0,r.jsxs)(d.tbody,{children:[(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"开机"}),(0,r.jsx)(d.td,{children:"WOL / IR 发射器"}),(0,r.jsx)(d.td,{children:"?"}),(0,r.jsx)(d.td,{children:"是（如果始终开启）"}),(0,r.jsx)(d.td,{children:"WOL / IR 发射器"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"音量检测"}),(0,r.jsx)(d.td,{children:"是"}),(0,r.jsx)(d.td,{children:"?"}),(0,r.jsx)(d.td,{children:"是（不支持 CEC）"}),(0,r.jsx)(d.td,{children:"是"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"音量增大/减小"}),(0,r.jsx)(d.td,{children:"是"}),(0,r.jsx)(d.td,{children:"?"}),(0,r.jsx)(d.td,{children:"是"}),(0,r.jsx)(d.td,{children:"是"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"设置音量"}),(0,r.jsx)(d.td,{children:"是"}),(0,r.jsx)(d.td,{children:"?"}),(0,r.jsx)(d.td,{children:"是"}),(0,r.jsx)(d.td,{children:"是"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"信号源选择"}),(0,r.jsx)(d.td,{children:"是"}),(0,r.jsx)(d.td,{children:"?"}),(0,r.jsx)(d.td,{children:"是"}),(0,r.jsx)(d.td,{children:"否"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"信号源检测"}),(0,r.jsx)(d.td,{children:"是"}),(0,r.jsx)(d.td,{children:"?"}),(0,r.jsx)(d.td,{children:"否"}),(0,r.jsx)(d.td,{children:"否"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"频道选择"}),(0,r.jsx)(d.td,{children:"是"}),(0,r.jsx)(d.td,{children:"?"}),(0,r.jsx)(d.td,{children:"是"}),(0,r.jsx)(d.td,{children:"是"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"频道检测"}),(0,r.jsx)(d.td,{children:"是"}),(0,r.jsx)(d.td,{children:"?"}),(0,r.jsx)(d.td,{children:"是"}),(0,r.jsx)(d.td,{children:"否"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"收藏频道"}),(0,r.jsx)(d.td,{children:"否"}),(0,r.jsx)(d.td,{children:"?"}),(0,r.jsx)(d.td,{children:"是"}),(0,r.jsx)(d.td,{children:"是"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"应用选择"}),(0,r.jsx)(d.td,{children:"否"}),(0,r.jsx)(d.td,{children:"?"}),(0,r.jsx)(d.td,{children:"是"}),(0,r.jsx)(d.td,{children:"否"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"应用检测"}),(0,r.jsx)(d.td,{children:"否"}),(0,r.jsx)(d.td,{children:"?"}),(0,r.jsx)(d.td,{children:"是"}),(0,r.jsx)(d.td,{children:"否"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"浏览 URL"}),(0,r.jsx)(d.td,{children:"否"}),(0,r.jsx)(d.td,{children:"否"}),(0,r.jsx)(d.td,{children:"否"}),(0,r.jsx)(d.td,{children:"否"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"发送按键"}),(0,r.jsx)(d.td,{children:"否"}),(0,r.jsx)(d.td,{children:"否"}),(0,r.jsx)(d.td,{children:"否"}),(0,r.jsx)(d.td,{children:"是"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Ambilight 控制"}),(0,r.jsx)(d.td,{children:"是"}),(0,r.jsx)(d.td,{children:"?"}),(0,r.jsx)(d.td,{children:"是"}),(0,r.jsx)(d.td,{children:"?"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Ambilight 样式"}),(0,r.jsx)(d.td,{children:"否"}),(0,r.jsx)(d.td,{children:"?"}),(0,r.jsx)(d.td,{children:"是"}),(0,r.jsx)(d.td,{children:"是"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Ambilight 测量"}),(0,r.jsx)(d.td,{children:"否"}),(0,r.jsx)(d.td,{children:"否"}),(0,r.jsx)(d.td,{children:"否"}),(0,r.jsx)(d.td,{children:"否"})]})]})]}),`
`,(0,r.jsxs)(d.h3,{id:"打开设备",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#打开设备",children:"#"}),"打开设备"]}),`
`,(0,r.jsxs)(d.p,{children:["Philips TV 并不总是支持通过 API 开机。您可以通过红外（IR）发射器开机，某些型号也可以使用 Wake On LAN（WOL）开机。为了从实体触发此命令，该集成提供了一个 ",(0,r.jsx)(d.code,{children:"device trigger"}),"（设备触发器），可以将其设置为在 ",(0,r.jsx)(d.code,{children:"media_player"})," 被要求开机时执行。"]}),`
`,(0,r.jsxs)(d.h3,{id:"遥控器",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#遥控器",children:"#"}),"遥控器"]}),`
`,(0,r.jsxs)(d.p,{children:["该集成提供了一个遥控器实体，用于直接向电视发送遥控按键。以下命令列表可用于 ",(0,r.jsx)(d.code,{children:"remote.send_command"})," 动作。"]}),`









































































































































































































































































`,(0,r.jsxs)(d.table,{children:[(0,r.jsx)(d.thead,{children:(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.th,{children:"命令"}),(0,r.jsx)(d.th,{children:"备注"})]})}),(0,r.jsxs)(d.tbody,{children:[(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Standby"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"CursorUp"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"CursorDown"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"CursorLeft"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"CursorRight"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Confirm"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Back"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Exit"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"WatchTV"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Home"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Source"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"List"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Find"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Options"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Adjust"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"RedColour"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"GreenColour"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"YellowColour"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"BlueColour"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Play"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"PlayPause"}),(0,r.jsx)(d.td,{children:"在 Android 设备上映射为与 Play 相同"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Pause"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"FastForward"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Stop"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Rewind"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Record"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"ChannelStepUp"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"ChannelStepDown"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Digit0"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Digit1"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Digit2"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Digit3"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Digit4"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Digit5"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Digit6"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Digit7"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Digit8"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Digit9"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Dot"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"VolumeUp"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"VolumeDown"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Mute"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Teletext"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Subtitle"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"ClosedCaption"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"TvGuide"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Info"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"AmbilightOnOff"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Viewmode"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"3dFormat"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Multiview"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"PictureStyle"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"3dDepth"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"SoundStyle"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"SurroundMode"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"HeadphonesVolume"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"2PlayerGaming"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Setup"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"WhiteColour"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"PowerOn"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"PowerOff"}),(0,r.jsx)(d.td,{children:"在 Android 上映射为与 Standby 相同"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"Online"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"SmartTV"}),(0,r.jsx)(d.td,{})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"PhilipsMenu"}),(0,r.jsx)(d.td,{})]})]})]}),`
`,(0,r.jsxs)(d.h3,{id:"ambilight",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ambilight",children:"#"}),"Ambilight"]}),`
`,(0,r.jsx)(d.p,{children:"该集成提供了一个灯光实体，用于控制电视上 Ambilight 的模式。它允许设置固定的背景颜色，或将电视切换到电视支持的某种休闲模式之一。"}),`
`,(0,r.jsx)(d.p,{children:"当灯光实体开启时，它控制 Ambilight；当它关闭时，电视以其标准的基于视频的方式控制 Ambilight。"}),`
`,(0,r.jsx)(d.p,{children:"限制："}),`
`,(0,r.jsxs)(d.ul,{children:[`
`,(0,r.jsx)(d.li,{children:"该集成不公开当前 Ambilight 的测量值，因为这会使 Home Assistant 的事件总线过载。"}),`
`,(0,r.jsx)(d.li,{children:"不支持控制电视的标准（非专家）样式。"}),`
`]}),`
`,(0,r.jsxs)(d.h4,{id:"ambilighthue",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ambilighthue",children:"#"}),"Ambilight+Hue"]}),`
`,(0,r.jsx)(d.p,{children:`某些电视允许您将处理后的 Ambilight 颜色数据同步到您的 Philips Hue bridge。这可以让您的 Hue 灯光与电视的 Ambilight 同步，而无需购买 Hue Play HDMI Sync Box。
当您的电视支持此功能时，该集成会公开一个“Ambilight+Hue”开关实体，使您能够切换此功能。`}),`
`,(0,r.jsxs)(d.h2,{id:"二进制传感器",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,r.jsx)(d.p,{children:`一些较新的 OS 版本支持通过 API 进行直播电视录制功能。
对于这些电视，此集成支持两个实体：`}),`
`,(0,r.jsxs)(d.ul,{children:[`
`,(0,r.jsx)(d.li,{children:"有新录制可用"}),`
`,(0,r.jsx)(d.li,{children:"录制进行中"}),`
`]})]})}function h(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:d}={...i.R(),...s.components};return d?(0,r.jsx)(d,{...s,children:(0,r.jsx)(t,{...s})}):t(s)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fphilips_js.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"检查是否可以使用此集成",text:"检查是否可以使用此集成",depth:3},{id:"配置",text:"配置",depth:2},{id:"功能",text:"功能",depth:3},{id:"打开设备",text:"打开设备",depth:3},{id:"遥控器",text:"遥控器",depth:3},{id:"ambilight",text:"Ambilight",depth:3},{id:"ambilighthue",text:"Ambilight+Hue",depth:4},{id:"二进制传感器",text:"二进制传感器",depth:2}],title:"Philips TV",headingTitle:"Philips TV",frontmatter:{title:"Philips TV",ha_release:.34,ha_domain:"philips_js",ha_integration_type:"device",ha_category:["TV & streaming"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@elupus"],ha_platforms:["binary_sensor","diagnostics","light","media_player","remote","switch"],description:"将 Philips 电视添加到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Philips 电视添加到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},e.d(d,{},{default:h})}}]);