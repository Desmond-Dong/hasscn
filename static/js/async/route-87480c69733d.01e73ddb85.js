"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["97c"],{XB(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"the-things-network",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#the-things-network",children:"#"}),"The Things Network"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"The Things Network"})," 集成 集成将 ",(0,r.jsx)(s.a,{href:"https://www.thethingsnetwork.org/",rel:"noopener noreferrer",target:"_blank",children:"The Things Network"})," 或您自己的 The Things Stack 服务器连接到 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/lorawan/index.html",children:"LoRaWAN"}),"。单独的设备集成会将您的 LoRaWAN 传感器的读数转换为可在仪表盘和自动化中使用的实体（entity）。"]}),`
`,(0,r.jsxs)(s.p,{children:["对于基于存储的已解码载荷字段的传感器，请使用 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/thethingsnetwork/index.html",children:"The Things Network (Cloud Storage)"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"在 The Things Network 或 The Things Stack 中拥有一个已注册设备的应用程序。"}),`
`,(0,r.jsx)(s.li,{children:"附近有一个网关，可将您设备的流量转发到该网络。"}),`
`,(0,r.jsx)(s.li,{children:"一个有权访问该应用程序的 API 密钥。"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"要创建应用程序 API 密钥："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.a,{href:"https://console.thethingsnetwork.org/",rel:"noopener noreferrer",target:"_blank",children:"The Things Network 控制台"}),"或您服务器的控制台中打开您的应用程序。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"API keys"})," > ",(0,r.jsx)(s.strong,{children:"Add API key"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["输入一个名称，例如 ",(0,r.jsx)(s.code,{children:"Home Assistant"}),`，并授予以下单独权限：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"View devices in application"}),"（查看应用程序中的设备）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Read application traffic (uplink and downlink)"}),"（读取应用程序流量（上行和下行））。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Write downlink application traffic"}),"（写入下行应用程序流量），如果您想通过兼容的设备集成发送命令。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.li,{children:"创建密钥并复制它。控制台只显示一次。"}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["更多详情请参阅 ",(0,r.jsx)(s.a,{href:"https://www.thethingsindustries.com/docs/integrations/adding-applications/#create-application-api-key",rel:"noopener noreferrer",target:"_blank",children:"The Things Stack API 密钥说明"}),"。应用程序 API 密钥仅能访问该应用程序。"]}),`
`,(0,r.jsx)(s.p,{children:"请使用设备的目录条目注册设备，以便 Home Assistant 能够识别其品牌和型号。实体支持取决于相应的 LoRaWAN 设备集成。不需要载荷格式化器和存储集成（Storage Integration）。"}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 The Things Network hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=thethingsnetwork_lorawan",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=thethingsnetwork_lorawan",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"The Things Network"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"选择您的区域，输入 API 密钥，并选择要连接的应用程序。Home Assistant 会在显示应用程序列表之前检查该密钥。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Region"})}),"：在控制台 URL 中选择区域：",(0,r.jsx)(s.strong,{children:"Europe (EU1)"}),"、",(0,r.jsx)(s.strong,{children:"North America (NAM1)"})," 或 ",(0,r.jsx)(s.strong,{children:"Australia (AU1)"}),"。默认为 ",(0,r.jsx)(s.strong,{children:"Europe (EU1)"}),"。对于其他 The Things Stack 部署，请选择 ",(0,r.jsx)(s.strong,{children:"Custom server"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"API key"})}),"：上面创建的密钥。它需要对每个所选应用程序具有设备读取和流量读取权限。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Application Server"})}),"：选择 ",(0,r.jsx)(s.strong,{children:"Custom server"})," 时显示。输入 API 服务器地址，包括协议和端口，例如 ",(0,r.jsx)(s.code,{children:"https://thethings.example.com:8884"}),"。标准区域选项会自动填写服务器地址。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Identity Server"})}),"：选择 ",(0,r.jsx)(s.strong,{children:"Custom server"})," 时显示。如果它与 Application Server 不同，请输入其 API 服务器地址。留空则使用相同地址。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Applications"})}),"：选择 API 密钥可访问的一个或多个应用程序。只有这些应用程序中的设备才会暴露给 Home Assistant。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"支持的功能",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsxs)(s.p,{children:["此集成本身不会创建实体。它提供与您应用程序的连接。当出现受支持的设备时，Home Assistant 会在 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 的 ",(0,r.jsx)(s.strong,{children:"Discovered"})," 部分显示匹配的 LoRaWAN 设备集成。该设备集成会创建实体。"]}),`
`,(0,r.jsxs)(s.h2,{id:"数据更新",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(s.p,{children:"设备读数通过实时事件流到达。设备列表的更改通过服务器事件和每 30 秒一次的检查来检测。如果连接中断，Home Assistant 会重新连接。"}),`
`,(0,r.jsxs)(s.h2,{id:"已知限制",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"不会从存储中获取历史读数。重启或重新连接后，请等待设备的下一次传输。"}),`
`,(0,r.jsx)(s.li,{children:"对于同一个 Identity Server，每个应用程序只能属于一个连接。"}),`
`,(0,r.jsx)(s.li,{children:"应用程序必须提供已解密的载荷。不支持配置为跳过载荷解密的应用程序。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"故障排除",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"无法连接到 The Things Stack"}),`
`,(0,r.jsxs)(s.h3,{id:"症状无法连接到-the-things-stack",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状无法连接到-the-things-stack",children:"#"}),"症状：无法连接到 The Things Stack"]}),`
`,(0,r.jsxs)(s.h4,{id:"描述",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,r.jsx)(s.p,{children:"API 服务器地址和端口可能与 Web 控制台地址不同。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.p,{children:["检查所选区域是否与您的应用程序匹配，以及 Home Assistant 是否可以访问该服务器。The Things Network 使用端口 ",(0,r.jsx)(s.code,{children:"8884"}),"。对于自定义部署，请与您的服务器管理员确认 API 服务器地址和端口。"]}),`
`]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"API 密钥被拒绝或没有可用的应用"}),`
`,(0,r.jsxs)(s.h3,{id:"症状api-密钥被拒绝或没有可用的应用程序",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状api-密钥被拒绝或没有可用的应用程序",children:"#"}),"症状：API 密钥被拒绝或没有可用的应用程序"]}),`
`,(0,r.jsxs)(s.h4,{id:"描述-1",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,r.jsx)(s.p,{children:"API 密钥受其权限和范围限制。应用程序密钥仅暴露其自己的应用程序。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-1",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.p,{children:["检查密钥是否未过期或未被撤销，并且具有",(0,r.jsx)(s.a,{href:"#prerequisites",children:"前提条件"}),"中列出的权限。如果 Home Assistant 要求您重新进行身份验证，请输入一个可访问相同应用程序的替换密钥。"]}),`
`]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"某设备没有实体或读数"}),`
`,(0,r.jsxs)(s.h3,{id:"症状设备没有实体或读数",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设备没有实体或读数",children:"#"}),"症状：设备没有实体或读数"]}),`
`,(0,r.jsxs)(s.h4,{id:"描述-2",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,r.jsx)(s.p,{children:"实体需要兼容的设备集成和新的上行数据。不会重放存储的读数。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-2",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,r.jsx)(s.p,{children:"检查设备是否属于所选应用程序、是否具有 DevEUI，以及是否使用正确的目录品牌和型号。发现时添加兼容的 LoRaWAN 设备集成。"}),`
`,(0,r.jsx)(s.p,{children:"在服务器控制台中检查设备的实时数据。如果那里没有出现上行数据，请检查设备的网络设置和网关覆盖范围。如果出现了上行数据，请在 Home Assistant 保持连接的情况下等待新的传输。"}),`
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
`,(0,r.jsx)(s.p,{children:"移除连接会停止来自其应用程序的更新。您的应用程序、网关和设备仍保留在服务器上的注册状态。如果 API 密钥不再使用，您可以在服务器控制台中将其删除。"})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fthethingsnetwork_lorawan.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"症状无法连接到-the-things-stack",text:"症状：无法连接到 The Things Stack",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"症状api-密钥被拒绝或没有可用的应用程序",text:"症状：API 密钥被拒绝或没有可用的应用程序",depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"症状设备没有实体或读数",text:"症状：设备没有实体或读数",depth:3},{id:"描述-2",text:"描述",depth:4},{id:"解决方法-2",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"The Things Network",headingTitle:"The Things Network",frontmatter:{title:"The Things Network",ha_release:2026.11,ha_domain:"thethingsnetwork_lorawan",ha_integration_type:"hub",ha_category:["Wireless protocols"],ha_iot_class:"Cloud Push",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@balloob"],description:"将 The Things Network 和 The Things Stack 应用程序连接到 Home Assistant。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 The Things Network 和 The Things Stack 应用程序连接到 Home Assistant。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:h})}}]);