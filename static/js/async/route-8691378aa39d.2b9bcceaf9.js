"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["hxi"],{GWN(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l");function l(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"indi-allsky",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#indi-allsky",children:"#"}),"INDI Allsky"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"INDI Allsky"})," 集成会将 Home Assistant 与你的 ",(0,r.jsx)(e.a,{href:"https://github.com/aaronwmorris/indi-allsky",rel:"noopener noreferrer",target:"_blank",children:"INDI Allsky"})," 摄像头服务器连接起来。INDI Allsky 是一套全天候摄像头系统，专为天文摄影、夜空拍摄、云量监测和大气监测而设计。"]}),`
`,(0,r.jsxs)(e.h2,{id:"前提条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(e.p,{children:"你的 INDI Allsky 服务器必须正在运行并连接到你的本地网络。在大多数情况下，Home Assistant 会使用 Zeroconf/mDNS 自动发现你的服务器。"}),`
`,(0,r.jsxs)(e.p,{children:["如果你的服务器未被自动发现，你需要提供 INDI Allsky Web 服务器实例的连接详细信息，包括主机名或 IP 地址以及端口号（默认启用 SSL 时使用端口 ",(0,r.jsx)(e.code,{children:"443"}),"）。"]}),`
`,(0,r.jsx)(e.p,{children:"如果你的实例需要登录，你还需要一个 INDI Allsky 用户账户的用户名和密码。"}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 INDI Allsky service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=indi_allsky",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["转到 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[`在右下角，选择
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=indi_allsky",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"INDI Allsky"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Host"})}),"：你的 INDI Allsky Web 服务器的主机名或 IP 地址（例如 ",(0,r.jsx)(e.code,{children:"allsky.local"})," 或 ",(0,r.jsx)(e.code,{children:"192.168.1.100"}),"）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Port"})}),"：INDI Allsky 的 Web 服务器端口号（默认：",(0,r.jsx)(e.code,{children:"443"}),"）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Username"})}),"：你的 INDI Allsky 用户账户的用户名。如果你的 INDI Allsky 实例需要登录才能查看页面，例如启用了 ",(0,r.jsx)(e.code,{children:"INDI_ALLSKY_AUTH_ALL_VIEWS"}),"，则此项为必填项。请同时输入用户名和密码，或将两者都留空。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Password"})}),"：你的 INDI Allsky 用户账户的密码。如果你的 INDI Allsky 实例需要登录，则此项为必填项。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"SSL"})}),"：是否使用 HTTPS/SSL 连接（默认：",(0,r.jsx)(e.code,{children:"true"}),"）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Verify SSL"})}),"：是否验证 INDI Allsky Web 服务器的 SSL 证书（默认：",(0,r.jsx)(e.code,{children:"true"}),"）。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"如果你在 INDI Allsky 中更改了密码，或在设置集成后开启了登录功能，Home Assistant 会要求你输入用户名和密码。"}),`
`,(0,r.jsxs)(e.h2,{id:"重新配置集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新配置集成",children:"#"}),"重新配置集成"]}),`
`,(0,r.jsx)(e.p,{children:"要在初始设置后更新连接详细信息（主机、端口、凭据或 SSL 设置）："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"INDI Allsky"})," 集成条目上，选择 [mdi:dots-vertical] 菜单，然后选择 ",(0,r.jsx)(e.strong,{children:"重新配置"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["根据需要更新连接设置，然后选择 ",(0,r.jsx)(e.strong,{children:"提交"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"支持的功能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"INDI Allsky"})," 集成提供以下实体："]}),`
`,(0,r.jsxs)(e.h3,{id:"二元传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二元传感器",children:"#"}),"二元传感器"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"夜间"}),"：指示最新一次拍摄是否发生在夜间。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"摄像头",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#摄像头",children:"#"}),"摄像头"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"最新拍摄"}),"：提供来自你的 INDI Allsky 服务器的最新图像。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"图像",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#图像",children:"#"}),"图像"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"最新 keogram"}),"：显示最近生成的全天图像合成图（keogram）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"最新星轨"}),"：显示最近生成的星轨图像合成图。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"摄像头传感器温度"}),"：摄像头传感器温度（单位为 °C）。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"摄像头 SQM"}),"：根据摄像头曝光计算出的天空质量计（SQM）星等值。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"摄像头 SQM ADU"}),"：摄像头 SQM 原始模拟数字单位（ADU）计数。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"设备 SQM"}),"：来自专用硬件 SQM 设备的天空质量计星等读数。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"除露加热器占空比"}),"：除露加热器功率输出水平（单位为 %）。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"露点"}),"：计算得出的空气露点温度（单位为 °C）。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"曝光时间"}),"：最新一次拍摄的曝光时长（单位为秒）。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"风扇占空比"}),"：散热风扇输出水平（单位为 %）。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"霜点"}),"：计算得出的空气霜点温度（单位为 °C）。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"热指数"}),"：计算得出的热指数温度（单位为 °C）。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"天空质量"}),"：天空质量计（SQM）读数。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"恒星"}),"：最新图像中检测到的恒星数量。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"风向"}),"：测得的风向（单位为度）。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"像素合并模式"}),"（默认禁用）：拍摄时使用的像素合并模式。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"摄像头 ID"}),"（",(0,r.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"）：摄像头的标识符。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"CPU 温度"}),"（默认禁用）：服务器主机的 CPU 温度（单位为 °C）。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"曝光创建时间"}),"（默认禁用）：创建曝光时的时间戳。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"文件名"}),"（默认禁用）：最新拍摄图像的文件名。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"增益"}),"（默认禁用）：摄像头增益设置。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"动态硬件传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动态硬件传感器",children:"#"}),"动态硬件传感器"]}),`
`,(0,r.jsx)(e.p,{children:"连接到你的 INDI Allsky 实例的其他硬件传感器（例如环境温度、相对湿度、气压、电压、电流、功率或照度传感器）会自动被发现，并使用适当的测量单位和设备类别动态创建。"}),`
`,(0,r.jsxs)(e.h2,{id:"媒体源",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体源",children:"#"}),"媒体源"]}),`
`,(0,r.jsxs)(e.p,{children:["该集成会将你的 INDI Allsky 摄像头添加到",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/media_source/index.html",children:"媒体浏览器"}),"中，以便你可以在 Home Assistant 中查看其图像并播放其延时视频。要打开它，请在侧边栏中选择 ",(0,r.jsx)(e.strong,{children:"媒体"}),"，选择 ",(0,r.jsx)(e.strong,{children:"INDI Allsky"}),"，然后选择你的 INDI Allsky 实例。"]}),`
`,(0,r.jsx)(e.p,{children:"媒体按三个文件夹组织："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"最新媒体"}),"：最新的快照、keogram、星轨和延时视频。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"延时与生成的媒体"}),"：白天和夜晚的延时视频及其 keogram 和星轨，按年份和月份组织。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"拍摄图像历史记录"}),"：你的摄像头拍摄的各个图像，按年、月、日、小时组织。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"数据更新",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(e.p,{children:"每当 Home Assistant 请求时，摄像头实体会按需从 INDI Allsky 服务器获取最新图像。传感器数据通过持久的本地 WebSocket 连接实时推送。"}),`
`,(0,r.jsxs)(e.h2,{id:"故障排查",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排查",children:"#"}),"故障排查"]}),`
`,(0,r.jsxs)(e.h3,{id:"设置期间无法连接",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置期间无法连接",children:"#"}),"设置期间无法连接"]}),`
`,(0,r.jsx)(e.p,{children:"如果在设置期间看到“无法连接”错误，请验证以下事项："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsx)(e.li,{children:"INDI Allsky 服务器已开机并连接到你的本地网络。"}),`
`,(0,r.jsx)(e.li,{children:"主机名或 IP 地址以及端口号正确，并且可以从 Home Assistant 访问。"}),`
`,(0,r.jsxs)(e.li,{children:["如果使用带有自签名 SSL 证书的 HTTPS 连接，请在配置选项中禁用 ",(0,r.jsx)(e.strong,{children:"验证 SSL"}),"。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"大多数 INDI Allsky 服务器会通过 Zeroconf 自动发现。如果你的服务器未被发现，请验证你的 INDI Allsky 服务器上已启用 Zeroconf/mDNS（Avahi），并且跨网络子网或 VLAN 的多播流量未被阻止。"}),`
`,(0,r.jsxs)(e.h3,{id:"下载诊断信息",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#下载诊断信息",children:"#"}),"下载诊断信息"]}),`
`,(0,r.jsxs)(e.p,{children:["如果你需要报告问题，可以从 ",(0,r.jsx)(e.strong,{children:"INDI Allsky"})," 集成下载",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/diagnostics/index.html",children:"诊断信息"}),"。"]}),`
`,(0,r.jsx)(e.p,{children:"下载的 JSON 文件包含你的连接状态和最新的协调器数据。主机、用户名和密码等敏感字段会自动脱敏。在分享文件之前，请检查该文件，确认其中不包含任何其他敏感信息。"}),`
`,(0,r.jsxs)(e.h2,{id:"已知限制",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["该集成无法使用 OpenID Connect（OIDC）登录。如果你在 INDI Allsky 中使用 OIDC，请保持用户名和密码登录开启（将 ",(0,r.jsx)(e.code,{children:"LOCAL_AUTH_ENABLE"})," 设置为 ",(0,r.jsx)(e.code,{children:"true"}),"），并为 Home Assistant 使用本地用户账户。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"移除集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。"}),`
`,(0,r.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,r.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"设备"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集线器"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"服务"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["要确认，请选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,r.jsx)(e.strong,{children:"移除"}),"或",(0,r.jsx)(e.strong,{children:"保留"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,r.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(l,{...s})}):l(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Findi_allsky.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"重新配置集成",text:"重新配置集成",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"二元传感器",text:"二元传感器",depth:3},{id:"摄像头",text:"摄像头",depth:3},{id:"图像",text:"图像",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"动态硬件传感器",text:"动态硬件传感器",depth:3},{id:"媒体源",text:"媒体源",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"故障排查",text:"故障排查",depth:2},{id:"设置期间无法连接",text:"设置期间无法连接",depth:3},{id:"下载诊断信息",text:"下载诊断信息",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"INDI Allsky",headingTitle:"INDI Allsky",frontmatter:{title:"INDI Allsky",ha_release:2026.1,ha_domain:"indi_allsky",ha_integration_type:"service",ha_category:["DIY & makers","Weather & alerts"],ha_iot_class:"Local Push",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@TN-1"],ha_platforms:["binary_sensor","camera","diagnostics","image","sensor"],description:"有关如何将 INDI Allsky 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何将 INDI Allsky 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:d})}}]);