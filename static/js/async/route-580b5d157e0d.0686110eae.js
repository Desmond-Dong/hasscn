"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ypi"],{CXw(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li","lite-youtube":"lite-youtube",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components},r=s["lite-youtube"];return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"harbor-sleep",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#harbor-sleep",children:"#"}),"Harbor Sleep"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Harbor Sleep"})," 集成 集成（integration）让您可以在 Home Assistant 中监控 ",(0,i.jsx)(s.a,{href:"https://harbor.co/",rel:"noopener noreferrer",target:"_blank",children:"Harbor Sleep"})," 婴儿监视器。"]}),`
`,(0,i.jsx)(s.p,{children:"如需了解设置流程的完整演示，请观看下方视频。"}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(r,{videoid:"2HrpScE2vLw",videotitle:"Harbor Home Assistant Setup"})}),`
`,(0,i.jsxs)(s.h2,{id:"支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(s.p,{children:"支持以下设备："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Harbor Sleep 婴儿监视器"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsx)(s.p,{children:"在设置集成之前，请确保您已具备："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"已在 Harbor 应用中设置好的 Harbor Sleep 婴儿监视器"}),`
`,(0,i.jsx)(s.li,{children:"印在 Harbor 摄像头上的 10 位序列号"}),`
`,(0,i.jsx)(s.li,{children:"来自 Harbor 应用的客户端证书"}),`
`,(0,i.jsx)(s.li,{children:"与客户端证书匹配的私钥"}),`
`,(0,i.jsx)(s.li,{children:"Harbor 设备在您网络中的本地 IP 地址"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"获取客户端证书和私钥",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取客户端证书和私钥",children:"#"}),"获取客户端证书和私钥"]}),`
`,(0,i.jsx)(s.p,{children:"要从 Harbor 应用获取客户端证书和私钥："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"打开应用。"}),`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.strong,{children:"Live"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["打开 ",(0,i.jsx)(s.strong,{children:"Camera Settings"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["一直向下滚动，直到找到 ",(0,i.jsx)(s.strong,{children:"Advanced Settings"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"Request Client Certs"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"将证书保存在您在集成设置过程中可以访问的位置。集成设置完成后请将其删除。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Harbor Sleep device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=harbor",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=harbor",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Harbor Sleep"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Serial number"})}),"：印在 Harbor 设备上的 10 位序列号。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Client certificate"})}),"：来自 Harbor 应用的客户端证书。请粘贴完整的 PEM 证书，包括 ",(0,i.jsx)(s.code,{children:"-----BEGIN CERTIFICATE-----"})," 和 ",(0,i.jsx)(s.code,{children:"-----END CERTIFICATE-----"})," 行。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Private key"})}),"：来自 Harbor 应用的私钥。请粘贴完整的 PEM 私钥，包括 ",(0,i.jsx)(s.code,{children:"-----BEGIN PRIVATE KEY-----"})," 和 ",(0,i.jsx)(s.code,{children:"-----END PRIVATE KEY-----"})," 行。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"IP address"})}),"：Harbor 设备的本地 IP 地址。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsx)(s.p,{children:"Harbor Sleep 集成为已连接的 Harbor 设备提供选择（select）、传感器（sensor）和开关（switch）实体。"}),`
`,(0,i.jsxs)(s.h3,{id:"选择实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择实体",children:"#"}),"选择实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"夜间模式"}),"：将摄像头的夜间模式设置为 ",(0,i.jsx)(s.strong,{children:"Auto"}),"、",(0,i.jsx)(s.strong,{children:"On"})," 或 ",(0,i.jsx)(s.strong,{children:"Off"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"观看者"}),"：当前活跃观看者的数量。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"温度"}),"：Harbor 设备报告的温度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"比特率"}),"：当前视频流的比特率。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Wi-Fi 强度"}),"：Harbor 设备报告的 Wi-Fi 信号强度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"视频流质量"}),"：当前视频流的质量。可能的值为 ",(0,i.jsx)(s.strong,{children:"Excellent"}),"、",(0,i.jsx)(s.strong,{children:"Good"}),"、",(0,i.jsx)(s.strong,{children:"Fair"}),"、",(0,i.jsx)(s.strong,{children:"Poor"})," 和 ",(0,i.jsx)(s.strong,{children:"Unknown"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"开关",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"摄像头"}),"：开启或关闭摄像头视频流。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"翻转图像"}),"：将摄像头图像旋转 180 度，或恢复为正向。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"时钟叠加"}),"：显示或隐藏烧录在视频中的时钟叠加层。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(s.p,{children:"Harbor Sleep 集成使用本地推送。Home Assistant 与 Harbor 设备保持本地连接，并在设备发送新数据时更新实体。"}),`
`,(0,i.jsxs)(s.h2,{id:"动作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作",children:"#"}),"动作"]}),`
`,(0,i.jsx)(s.p,{children:"此集成不提供额外的动作。"}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(s.p,{children:["该集成不提供摄像头实体。要获取摄像头视频流，您必须在 ",(0,i.jsx)(s.code,{children:"go2rtc"}),"、",(0,i.jsx)(s.code,{children:"frigate"})," 或类似平台上设置 WHIP 端点，然后添加一个连接到接收该 WHIP 端点的服务器的摄像头实体。更多信息请参阅 ",(0,i.jsx)(s.a,{href:"https://github.com/Harbor-Systems/harbor-python#whip-endpoint",rel:"noopener noreferrer",target:"_blank",children:"Harbor Python README"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.h3,{id:"无法连接",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法连接",children:"#"}),"无法连接"]}),`
`,(0,i.jsx)(s.p,{children:"如果 Home Assistant 在设置过程中无法连接到 Harbor 设备，请尝试以下步骤："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"确保 Harbor 设备已通电。"}),`
`,(0,i.jsx)(s.li,{children:"确保 Harbor 设备和 Home Assistant 处于同一本地网络。"}),`
`,(0,i.jsx)(s.li,{children:"确保序列号恰好为 10 位数字。"}),`
`,(0,i.jsx)(s.li,{children:"确保客户端证书和私钥已完整复制。"}),`
`,(0,i.jsx)(s.li,{children:"确保您输入的本地 IP 地址属于 Harbor 设备，并且可以从 Home Assistant 访问。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
`,(0,i.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(s.strong,{children:"删除"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"设备"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"集线器"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"服务"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["要确认，请选择",(0,i.jsx)(s.strong,{children:"删除"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(s.strong,{children:"移除"}),"或",(0,i.jsx)(s.strong,{children:"保留"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fharbor.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"获取客户端证书和私钥",text:"获取客户端证书和私钥",depth:3},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"选择实体",text:"选择实体",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"开关",text:"开关",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"动作",text:"动作",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"无法连接",text:"无法连接",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Harbor Sleep",headingTitle:"Harbor Sleep",frontmatter:{title:"Harbor Sleep",ha_release:2026.8,ha_domain:"harbor",ha_integration_type:"device",ha_category:["Health & wellbeing","Cameras"],ha_iot_class:"Local Push",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@Lash-L","@afgarcia86"],ha_platforms:["select","sensor","switch"],description:"在 Home Assistant 中设置 Harbor Sleep 婴儿监视器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中设置 Harbor Sleep 婴儿监视器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:h})}}]);