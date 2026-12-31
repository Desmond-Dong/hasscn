"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["nw"],{f5c(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function d(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"ezviz",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ezviz",children:"#"}),"EZVIZ"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"EZVIZ"}),` 集成使用 ezvizlife.com API 与设备进行交互。
它还通过使用摄像头的本地 IP 暴露 RTSP 流（因此托管 Home Assistant 的设备必须能够访问摄像头的本地 IP）。`]}),`
`,(0,i.jsxs)(s.p,{children:["该集成从 EZVIZ 移动应用所使用的 API 获取数据，",(0,i.jsx)(s.a,{href:"https://apiieu.ezvizlife.com",rel:"noopener noreferrer",target:"_blank",children:"API 托管在此处"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"每个摄像头的密码通常写在二维码附近。它可能位于设备底部或用户手册中。通常被称为摄像头的“验证码”。"}),`
`,(0,i.jsx)(s.p,{children:"摄像头上的本地 RTSP 服务器需要启用。操作方法如下："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开 EZVIZ 移动应用。"}),`
`,(0,i.jsx)(s.li,{children:"选择个人资料图标。"}),`
`,(0,i.jsxs)(s.li,{children:["依次进入 ",(0,i.jsx)(s.strong,{children:"设置"})," > ",(0,i.jsx)(s.strong,{children:"局域网实时查看"})," > ",(0,i.jsx)(s.strong,{children:"开始扫描"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"选择您的摄像头。"}),`
`,(0,i.jsxs)(s.li,{children:["选择右上角的齿轮状图标 > ",(0,i.jsx)(s.strong,{children:"本地服务器设置"})," > ",(0,i.jsx)(s.strong,{children:"启用 RTSP"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 EZVIZ integration 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=ezviz",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=ezviz",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"EZVIZ"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["如果您的 EZVIZ 账户启用了两步验证，EZVIZ 会在设置过程中向您发送一个验证码。在 ",(0,i.jsx)(s.strong,{children:"验证码"})," 字段中输入此验证码以完成设置。"]}),`
`,(0,i.jsx)(s.p,{children:"您的摄像头现在会在集成选项中显示为“已发现的设备”。请为每个摄像头完成设置，以便在 Home Assistant 中查看视频流。"}),`
`,(0,i.jsx)(s.p,{children:"如果需要访问高分辨率或低分辨率视频流，您也可以更改摄像头选项。不过通常情况下，无需对选项进行任何修改即可正常工作。"}),`
`,(0,i.jsxs)(s.h3,{id:"集成实体选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成实体选项",children:"#"}),"集成实体选项"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"Request Timeout (seconds)"}),"（请求超时（秒））："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"此选项决定 Home Assistant 在放弃之前等待 EZVIZ API 返回数据的时长。此超时以秒为单位。如果 API 响应时间超过指定的超时时间，Home Assistant 将停止等待并认为请求已失败。请根据您的网络状况和 EZVIZ API 的响应速度调整此值。对于较慢的网络连接，可能需要设置更长的超时时间。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["示例：如果您将 ",(0,i.jsx)(s.strong,{children:"Request Timeout"}),"（请求超时）设置为 30 秒（默认选项），Home Assistant 将最多等待 30 秒以获取 EZVIZ API 的响应，之后才会超时。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"此选项仅对主 EZVIZ 云实体有效。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"Arguments passed to ffmpeg for cameras"}),"（传递给摄像头 ffmpeg 的参数）："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"此选项允许您为从 EZVIZ 摄像头捕获视频定义额外参数。虽然摄像头分辨率和编解码器设置通常在“Ezviz Studio”桌面应用中配置，但您可以使用此选项来选择用于捕获视频的所需视频流或子码流。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["要选择合适的视频流或子码流，请在 ",(0,i.jsx)(s.code,{children:"Arguments passed to ffmpeg for cameras"})," 字段中指定相应的通道路径。通道路径用于标识摄像头的特定视频流或子码流。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["示例：如果您想使用摄像头的子码流，可以将通道路径指定为 ",(0,i.jsx)(s.code,{children:"/Streaming/Channels/102"}),"。或者，如果您偏好主码流，则使用 ",(0,i.jsx)(s.code,{children:"/Streaming/Channels/101"}),"。您还可以根据摄像头的功能和资源需求配置多个视频流/子码流选项。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"如果此设置无效或未指定，摄像头通常默认使用主码流。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"此选项仅对摄像头实体有效。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"防盗报警控制面板实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#防盗报警控制面板实体",children:"#"}),"防盗报警控制面板实体"]}),`
`,(0,i.jsxs)(s.p,{children:["EZVIZ 平台中的防盗报警控制面板实体允许用户管理和控制其所有 EZVIZ 设备的布防状态。通过此实体，用户可以在三个选项之间进行选择：",(0,i.jsx)(s.strong,{children:"外出布防"}),"、",(0,i.jsx)(s.strong,{children:"在家布防（睡眠）"})," 和 ",(0,i.jsx)(s.strong,{children:"撤防"}),"。"]}),`
`,(0,i.jsxs)(s.h3,{id:"ota-更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ota-更新",children:"#"}),"OTA 更新"]}),`
`,(0,i.jsx)(s.p,{children:"触发设备 OTA 固件更新流程以获取最新的稳定版本。"}),`
`,(0,i.jsxs)(s.h3,{id:"移动侦测灵敏度",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移动侦测灵敏度",children:"#"}),"移动侦测灵敏度"]}),`
`,(0,i.jsx)(s.p,{children:"移动侦测灵敏度可以通过“Detection sensitivity”（侦测灵敏度）数字（number）实体进行调整。需要注意的是，此实体从设备获取信息，如果您的电池供电摄像头处于睡眠模式，它将不会更新，因为此措施旨在延长电池寿命并防止过度耗电。"}),`
`,(0,i.jsxs)(s.h3,{id:"警笛",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#警笛",children:"#"}),"警笛"]}),`
`,(0,i.jsx)(s.p,{children:`警笛（Siren）实体允许您激活设备上的报警功能。在大多数摄像头中，报警功能包含频闪灯和/或声音警报，旨在威慑潜在的入侵者。
一旦触发，警笛将在 60 秒后自动关闭（这是 EZVIZ 的行为，并非通过集成实现）。或者，您也可以通过该实体手动关闭警笛。`}),`
`,(0,i.jsxs)(s.h3,{id:"ptz",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ptz",children:"#"}),"PTZ"]}),`
`,(0,i.jsx)(s.p,{children:"在支持 PTZ（云台）的摄像头上，提供上/下/左/右按钮用于平移和俯仰控制。"}),`
`,(0,i.jsxs)(s.h3,{id:"警告音",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#警告音",children:"#"}),"警告音"]}),`
`,(0,i.jsx)(s.p,{children:"如果您的摄像头支持移动侦测警告音，您可以使用此实体来选择级别。"}),`
`,(0,i.jsxs)(s.h3,{id:"电池工作模式",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电池工作模式",children:"#"}),"电池工作模式"]}),`
`,(0,i.jsx)(s.p,{children:"对于电池供电的摄像头，您可以使用此实体选择电池工作模式，以优化电池消耗。"}),`





























`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"电池工作模式"}),(0,i.jsx)(s.th,{children:"描述"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"已接入电源"}),(0,i.jsx)(s.td,{children:"摄像头将持续录像。摄像头应保持接入电源。"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"高性能"}),(0,i.jsx)(s.td,{children:"单个视频片段更长，但耗电更多。"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"省电"}),(0,i.jsx)(s.td,{children:"单个视频片段更短，但更省电。"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"超级省电"}),(0,i.jsx)(s.td,{children:"睡眠模式开启。主动实时查看可以唤醒摄像头。"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"自定义"}),(0,i.jsx)(s.td,{children:"摄像头将使用在应用中注册的时间表。"})]})]})]}),`
`,(0,i.jsxs)(s.h3,{id:"灯光实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯光实体",children:"#"}),"灯光实体"]}),`
`,(0,i.jsx)(s.p,{children:"摄像头与灯光组合设备将添加灯光（light）实体。您可以将其打开/关闭并设置亮度。"}),`
`,(0,i.jsxs)(s.h3,{id:"图像实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#图像实体",children:"#"}),"图像实体"]}),`
`,(0,i.jsx)(s.p,{children:"图像（image）实体表示摄像头最近侦测到的事件，并在 Home Assistant 中以可视化方式呈现该事件。"}),`
`,(0,i.jsxs)(s.h2,{id:"动作列表",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"authentication failed"}),"（身份验证失败）：Google、Facebook、TikTok 或其他基于 OAuth 的账户将无法使用。请使用通过用户名和密码登录的 EZVIZ 账户。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"The verification code is invalid or has expired"}),"（验证码无效或已过期）：请输入 EZVIZ 发送给您的最新验证码。如果验证码仍然无效，请重新开始设置以接收新的验证码。"]}),`
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(d,{...e})}):d(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fezviz.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"集成实体选项",text:"集成实体选项",depth:3},{id:"防盗报警控制面板实体",text:"防盗报警控制面板实体",depth:3},{id:"ota-更新",text:"OTA 更新",depth:3},{id:"移动侦测灵敏度",text:"移动侦测灵敏度",depth:3},{id:"警笛",text:"警笛",depth:3},{id:"ptz",text:"PTZ",depth:3},{id:"警告音",text:"警告音",depth:3},{id:"电池工作模式",text:"电池工作模式",depth:3},{id:"灯光实体",text:"灯光实体",depth:3},{id:"图像实体",text:"图像实体",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"故障排除",text:"故障排除",depth:2}],title:"EZVIZ",headingTitle:"EZVIZ",frontmatter:{title:"EZVIZ",ha_release:.107,ha_domain:"ezviz",related:[{docs:"/dashboards/picture-glance/#creating-a-card-to-control-the-camera"},{title:"从仪表盘控制摄像头"}],ha_category:["Cameras"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@RenierM26"],ha_platforms:["alarm_control_panel","binary_sensor","button","camera","diagnostics","image","light","number","select","sensor","siren","switch","update"],description:"在 Home Assistant 中集成 EZVIZ 摄像头。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中集成 EZVIZ 摄像头。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);