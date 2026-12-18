"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["32w"],{My(e,s,i){i.N(s);var r=i.r("X1"),t=i.r("l");function n(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...t.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"chirpstack",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#chirpstack",children:"#"}),"ChirpStack"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"ChirpStack"})," 集成 可将您的 ",(0,r.jsx)(s.a,{href:"https://www.chirpstack.io/",rel:"noopener noreferrer",target:"_blank",children:"ChirpStack"})," LoRaWAN 网络连接到 Home Assistant。选择一个租户及其应用，使其设备可供 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/lorawan/index.html",children:"LoRaWAN"})," 设备集成使用。"]}),`
`,(0,r.jsxs)(s.h2,{id:"支持的设备",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,r.jsx)(s.p,{children:"安装 LoRaWAN 设备集成，为其支持的型号添加传感器或控制项。"}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"一个正在运行的 ChirpStack v4 服务器，且设备已注册在某个应用中。"}),`
`,(0,r.jsx)(s.li,{children:"Home Assistant 能够访问服务器的 gRPC API。如果使用反向代理，请将其配置为转发 gRPC 流量。"}),`
`,(0,r.jsx)(s.li,{children:"在 ChirpStack 中启用了设备事件保留。"}),`
`,(0,r.jsx)(s.li,{children:"一个 ChirpStack API 密钥，可访问该租户及其应用、设备和设备配置文件。"}),`
`,(0,r.jsx)(s.li,{children:"如果您的密钥仅限一个租户，则需要该租户的 UUID。在 ChirpStack 中打开该租户后，可从 URL 中找到它。"}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["在 ChirpStack 的 ",(0,r.jsx)(s.strong,{children:"API keys"})," 页面创建 API 密钥，可在服务器级别或租户内部创建。只读密钥可以接收数据，但设备命令需要写入权限。"]}),`
`,(0,r.jsx)(s.p,{children:"使用与 ChirpStack 全局设备目录中匹配型号相关联的设备配置文件，以便 Home Assistant 能够识别制造商和型号。"}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 ChirpStack hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=chirpstack",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=chirpstack",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"ChirpStack"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Endpoint"})}),"：ChirpStack 服务器地址，例如 ",(0,r.jsx)(s.code,{children:"http://192.168.1.20:8080"}),"。您可以粘贴 ChirpStack Web 界面中的 URL；Home Assistant 会保留协议、主机和端口。使用 ",(0,r.jsx)(s.code,{children:"https://"})," 可通过受信任证书建立安全连接。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"API key"})}),"：在 ChirpStack 中创建的 API 密钥。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Tenant"})}),"：从列表中选择一个租户。对于限定租户范围的密钥，请改为输入其 UUID。当密钥只能列出一个租户时，将跳过此步骤。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Applications"})}),"：选择一个或多个应用。只有这些应用中的设备才可供 Home Assistant 使用。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"Home Assistant 会为所选应用发现设备集成。确认后即可添加支持的设备。要连接另一个租户，请再添加一个 ChirpStack 条目。"}),`
`,(0,r.jsxs)(s.h2,{id:"数据更新",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(s.p,{children:"设备读数通过 ChirpStack 的实时事件流到达。该集成每 30 秒检查一次新增和移除的设备。如果连接失败，Home Assistant 会自动重试。如果 ChirpStack 拒绝该 API 密钥，Home Assistant 会要求您重新进行身份验证。"}),`
`,(0,r.jsxs)(s.h2,{id:"已知限制",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"不支持 ChirpStack v3 和 gRPC-Web 端点。"}),`
`,(0,r.jsx)(s.li,{children:"设备的配置文件必须使用可识别的制造商和型号标识。"}),`
`,(0,r.jsx)(s.li,{children:"Home Assistant 离线期间发送的测量值不会被恢复。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"故障排查",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排查",children:"#"}),"故障排查"]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"无法连接"}),`
`,(0,r.jsxs)(s.h3,{id:"现象设置报告连接错误",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#现象设置报告连接错误",children:"#"}),"现象：设置报告连接错误"]}),`
`,(0,r.jsxs)(s.h4,{id:"描述",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,r.jsx)(s.p,{children:"Home Assistant 无法访问 ChirpStack gRPC API。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,r.jsx)(s.p,{children:"检查端点协议和端口、防火墙规则以及反向代理配置。代理必须同时转发 gRPC 流量和 Web 界面流量。"}),`
`]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"API 密钥被拒绝"}),`
`,(0,r.jsxs)(s.h3,{id:"现象设置拒绝-api-密钥",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#现象设置拒绝-api-密钥",children:"#"}),"现象：设置拒绝 API 密钥"]}),`
`,(0,r.jsxs)(s.h4,{id:"描述-1",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,r.jsx)(s.p,{children:"该密钥无法访问所选租户或应用。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-1",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,r.jsx)(s.p,{children:"检查该密钥是否有权访问所选租户、应用、设备和设备配置文件。限定租户范围的密钥无法列出租户，因此被要求时请提供租户 UUID。"}),`
`]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"没有设备或读数"}),`
`,(0,r.jsxs)(s.h3,{id:"现象设备缺失或传感器读数保持未知",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#现象设备缺失或传感器读数保持未知",children:"#"}),"现象：设备缺失或传感器读数保持未知"]}),`
`,(0,r.jsxs)(s.h4,{id:"描述-2",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,r.jsx)(s.p,{children:"Home Assistant 无法识别设备型号，或尚未收到读数。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-2",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,r.jsx)(s.p,{children:"检查应用中是否包含设备，以及其配置文件是否标识了某个受 Home Assistant 设备集成支持的型号。自定义载荷格式化器不提供制造商和型号标识。"}),`
`,(0,r.jsx)(s.p,{children:"如果设备出现但读数保持未知，请检查 ChirpStack 是否保留设备事件，以及 Home Assistant 和 ChirpStack 的时钟是否同步。读数会在上行链路到达时更新。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"移除集成",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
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
`]}),`
`,(0,r.jsx)(s.p,{children:"移除 ChirpStack 条目会将该租户与 Home Assistant 断开连接，并从相应的设备集成中移除其设备。它不会从 ChirpStack 中删除设备或应用。"})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(n,{...e})}):n(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fchirpstack.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排查",text:"故障排查",depth:2},{id:"现象设置报告连接错误",text:"现象：设置报告连接错误",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"现象设置拒绝-api-密钥",text:"现象：设置拒绝 API 密钥",depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"现象设备缺失或传感器读数保持未知",text:"现象：设备缺失或传感器读数保持未知",depth:3},{id:"描述-2",text:"描述",depth:4},{id:"解决方法-2",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"ChirpStack",headingTitle:"ChirpStack",frontmatter:{title:"ChirpStack",ha_release:2026.11,ha_domain:"chirpstack",ha_integration_type:"hub",ha_category:["Wireless protocols"],ha_iot_class:"Local Push",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@balloob"],description:"将 ChirpStack LoRaWAN 应用连接到 Home Assistant。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 ChirpStack LoRaWAN 应用连接到 Home Assistant。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:a})}}]);