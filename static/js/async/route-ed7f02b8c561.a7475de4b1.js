"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["w9s"],{QV(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l");function a(e){let s={a:"a",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"bosch-智能摄像头",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#bosch-智能摄像头",children:"#"}),"Bosch 智能摄像头"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Bosch 智能摄像头"}),"集成将您的 Bosch SingleKey ID 账户连接到 Home Assistant。账户中的每个摄像头都会被添加为一个摄像头实体，显示最新可用的事件图像。"]}),`
`,(0,r.jsxs)(s.h2,{id:"支持的设备",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,r.jsx)(s.p,{children:"以下摄像头支持通过此账户使用："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Eyes Outdoor 摄像头"}),`
`,(0,r.jsx)(s.li,{children:"360° Indoor 摄像头"}),`
`,(0,r.jsx)(s.li,{children:"Eyes Outdoor 摄像头 II"}),`
`,(0,r.jsx)(s.li,{children:"Eyes Indoor 摄像头 II"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(s.p,{children:"您需要一个 Bosch SingleKey ID 账户，并且该账户至少在 Bosch Smart Camera 应用中注册了一台摄像头。"}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Bosch 智能摄像头 hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=bosch_smart_camera",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=bosch_smart_camera",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Bosch 智能摄像头"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"您将被重定向到 Bosch 登录页面，使用您的 SingleKey ID 登录。"}),`
`,(0,r.jsxs)(s.h2,{id:"支持的功能",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsx)(s.p,{children:"该集成会为账户中的每台摄像头添加一个摄像头实体。该实体显示最新可用的事件图像，例如移动侦测或人员检测事件。它不是实时图像。图像会缓存 60 秒，因此仪表盘和自动化可以频繁请求它，而不会给 Bosch 云端带来额外负担。"}),`
`,(0,r.jsx)(s.p,{children:"每台摄像头还会作为一个设备被添加，并附带其型号和固件版本。添加到账户或从账户中移除的摄像头会自动在 Home Assistant 中添加或移除。"}),`
`,(0,r.jsxs)(s.h3,{id:"隐私模式",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#隐私模式",children:"#"}),"隐私模式"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"隐私模式"}),"（Privacy mode）开关用于开启或关闭摄像头的隐私模式。当隐私模式开启时，摄像头不会录制或传输视频。该开关与设备的配置实体一起显示。"]}),`
`,(0,r.jsxs)(s.h3,{id:"wi-fi-信号强度",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#wi-fi-信号强度",children:"#"}),"Wi-Fi 信号强度"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Wi-Fi 信号强度"}),"传感器以百分比显示摄像头连接到 Wi-Fi 网络的信号质量。它是一个诊断传感器，默认处于禁用状态。要使用它，请从摄像头的设备页面",(0,r.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"启用该实体"}),"。"]}),`
`,(0,r.jsxs)(s.h3,{id:"固件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#固件",children:"#"}),"固件"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"固件"}),"（Firmware）实体显示摄像头已安装的固件版本，以及是否有更新的版本可用。Bosch 会自行安装固件更新，因此您无法从 Home Assistant 启动更新。当更新正在安装时，该实体会显示其进度。"]}),`
`,(0,r.jsxs)(s.h3,{id:"摄像头灯光",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#摄像头灯光",children:"#"}),"摄像头灯光"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"摄像头灯光"}),"（Camera light）实体用于开启和关闭 Eyes Outdoor 摄像头的灯光。灯光无法调节亮度。该实体仅针对 Eyes Outdoor 摄像头添加。"]}),`
`,(0,r.jsxs)(s.h2,{id:"数据更新",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(s.p,{children:"该集成每 5 分钟轮询一次 Bosch 云端以获取摄像头列表。摄像头的图像仅在被请求时才会获取。"}),`
`,(0,r.jsxs)(s.h2,{id:"已知限制",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(s.h3,{id:"事件图像",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件图像",children:"#"}),"事件图像"]}),`
`,(0,r.jsx)(s.p,{children:"目前尚不支持实时视频流。摄像头实体仅显示最新可用的事件图像。没有任何事件图像的摄像头将没有图像可显示。"}),`
`,(0,r.jsxs)(s.h3,{id:"云端连接",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#云端连接",children:"#"}),"云端连接"]}),`
`,(0,r.jsx)(s.p,{children:"需要云端连接。"}),`
`,(0,r.jsxs)(s.h2,{id:"故障排除",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(s.h3,{id:"登录页面未返回到-home-assistant",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#登录页面未返回到-home-assistant",children:"#"}),"登录页面未返回到 Home Assistant"]}),`
`,(0,r.jsxs)(s.h4,{id:"症状",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状",children:"#"}),"症状"]}),`
`,(0,r.jsx)(s.p,{children:"登录后，您没有被送回 Home Assistant。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["确保在您用于登录的同一浏览器中，",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"My Home Assistant"})," 已配置为您实例的 URL。"]}),`
`,(0,r.jsxs)(s.li,{children:["从",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"重新开始设置。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"重新登录",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新登录",children:"#"}),"重新登录"]}),`
`,(0,r.jsxs)(s.h4,{id:"症状-1",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状-1",children:"#"}),"症状"]}),`
`,(0,r.jsx)(s.p,{children:"Home Assistant 显示该集成需要您重新登录。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-1",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,r.jsx)(s.p,{children:"按照提示使用您的 SingleKey ID 重新登录。摄像头及其实体将保持原样。"}),`
`,(0,r.jsxs)(s.h2,{id:"移除集成",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外的步骤。"}),`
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
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(a,{...e})}):a(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fbosch_smart_camera.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"隐私模式",text:"隐私模式",depth:3},{id:"wi-fi-信号强度",text:"Wi-Fi 信号强度",depth:3},{id:"固件",text:"固件",depth:3},{id:"摄像头灯光",text:"摄像头灯光",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"事件图像",text:"事件图像",depth:3},{id:"云端连接",text:"云端连接",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"登录页面未返回到-home-assistant",text:"登录页面未返回到 Home Assistant",depth:3},{id:"症状",text:"症状",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"重新登录",text:"重新登录",depth:3},{id:"症状-1",text:"症状",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Bosch 智能摄像头",headingTitle:"Bosch 智能摄像头",frontmatter:{title:"Bosch 智能摄像头",ha_categories:["security_safety.cameras"],ha_release:2026.11,ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_domain:"bosch_smart_camera",ha_codeowners:["@mosandlt"],ha_platforms:["camera","diagnostics","light","sensor","switch","update"],ha_integration_type:"hub",ha_quality_scale:"bronze",ha_category:["Cameras"],description:"关于如何将 Bosch 摄像头集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何将 Bosch 摄像头集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:t})}}]);