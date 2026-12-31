"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ac2"],{YbN(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),t=r.r("A");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",h5:"h5",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"washington-state-department-of-transportation-wsdot",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#washington-state-department-of-transportation-wsdot",children:"#"}),"Washington State Department of Transportation (WSDOT)"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"华盛顿州交通部（Washington State Department of Transportation，WSDOT）"}),"集成将为您提供来自",(0,n.jsx)(s.a,{href:"https://wsdot.com/",rel:"noopener noreferrer",target:"_blank",children:"华盛顿州交通部（WSDOT）"}),"的出行时间信息。"]}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.p,{children:["首先，您需要从 ",(0,n.jsx)(s.a,{href:"https://wsdot.com/traffic/api/",rel:"noopener noreferrer",target:"_blank",children:"WSDOT API 网页"}),"获取一个免费的出行者信息 ",(0,n.jsx)(s.code,{children:"api_key"}),"。只需输入您的电子邮件地址即可立即获取密钥。"]}),`
`,(0,n.jsxs)(s.p,{children:["获得密钥后，您就可以配置 ",(0,n.jsx)(s.strong,{children:"WSDOT"})," 传感器了。"]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Washington State Department of Transportation (WSDOT) service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=wsdot",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=wsdot",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Washington State Department of Transportation (WSDOT)"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"api_key"})}),"：您从 WSDOT 获取的 API 密钥。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"travel_time"})}),"（默认 ",(0,n.jsx)(s.code,{children:"仅使用 "}),"id``）：路线的名称。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"支持的功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsx)(t.P,{type:"note",title:"Note",children:(0,n.jsxs)(s.p,{children:[`
`,(0,n.jsx)(s.strong,{children:"WSDOT"})," 确实提供渡轮时刻表、山口和收费信息，但到目前为止，此平台仅提供出行时间（Travel Time）数据。"]})}),`
`,(0,n.jsxs)(s.h2,{id:"示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,n.jsx)(s.p,{children:"以下是使用中的传感器示例："}),`
`,(0,n.jsxs)(s.p,{className:"img",children:[`
    `,(0,n.jsx)(s.img,{src:"/home-assistant/images/screenshots/wsdot_sensor.png",alt:"screenshot of a travel duration x time of day graph showing that the I-90 Eastbound HOV lane from Seattle to Bellevue has held steady at 11 minutes for the last 16 minutes"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"数据更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"WSDOT"})," 每 3 分钟检索一次出行时间更新。目前无法配置此间隔。"]}),`
`,(0,n.jsxs)(s.h2,{id:"高级配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#高级配置",children:"#"}),"高级配置"]}),`
`,(0,n.jsxs)(s.p,{children:["如果您想手动整理 ",(0,n.jsx)(s.strong,{children:"WSDOT"})," 提供的传感器，可以编辑您的 ",(0,n.jsx)(s.code,{children:"configuration.yaml"}),` 文件，以移除、重命名或重新添加路线。
更改 `,(0,n.jsx)(s.code,{children:"configuration.yaml"})," 文件后，",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/index.html#reloading-the-configuration-to-apply-changes",children:"重启 Home Assistant"})," 以应用更改。  该集成现在显示在集成页面的 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 下方。其实体列在集成卡片本身以及 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/entities/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/entities.svg",alt:"Open Entities in your Home Assistant instance."})})," 标签页上。"]}),`
`,(0,n.jsxs)(s.p,{children:["弄清楚哪条路线对应哪个出行时间 ID（",(0,n.jsx)(s.code,{children:"id"}),`）有点难度。如果您访问
`,(0,n.jsx)(s.a,{href:"https://wsdot.com/Traffic/api/TravelTimes/TravelTimesREST.svc/GetTravelTimesAsJson?AccessCode=%5Byour_api_key_here%5D",rel:"noopener noreferrer",target:"_blank",children:"https://wsdot.com/Traffic/api/TravelTimes/TravelTimesREST.svc/GetTravelTimesAsJson?AccessCode=[your_api_key_here]"}),`
并替换为您自己的 `,(0,n.jsx)(s.code,{children:"api_key"}),`，您将获得所有可用路线的列表。
在其中搜索并找到键 `,(0,n.jsx)(s.code,{children:"TravelTimeID"}),`。
它就是您需要的编号。`]}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.p,{children:[`如果这里的提示都无法解决您的问题，欢迎
`,(0,n.jsx)(s.a,{href:"https://github.com/home-assistant/core/issues/new?template=bug_report.yml&integration_name=wsdot&integration_link=https%3A%2F%2Fwww.home-assistant.io%2Fintegrations%2Fwsdot",rel:"noopener noreferrer",target:"_blank",children:"提交错误报告"}),`
并尽可能附上
`,(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#debug-logs-and-diagnostics",children:"调试日志"}),`和
`,(0,n.jsx)(s.a,{href:"/home-assistant/integrations/diagnostics.html",children:"诊断数据"}),"。"]}),`
`,(0,n.jsxs)(s.h3,{id:"无法设置设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法设置设备",children:"#"}),"无法设置设备"]}),`
`,(0,n.jsxs)(s.h4,{id:"症状invalid-api-key无效的-api-密钥",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状invalid-api-key无效的-api-密钥",children:"#"}),"症状：“Invalid API Key”（无效的 API 密钥）"]}),`
`,(0,n.jsx)(s.p,{children:"在尝试设置集成时，表单显示“Invalid API Key”消息。"}),`
`,(0,n.jsxs)(s.h5,{id:"描述",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,n.jsxs)(s.p,{children:["这意味着配置中输入的 API 密钥被 ",(0,n.jsx)(s.a,{href:"https://wsdot.wa.gov",rel:"noopener noreferrer",target:"_blank",children:"https://wsdot.wa.gov"})," 拒绝访问。"]}),`
`,(0,n.jsxs)(s.h5,{id:"解决方法",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,n.jsx)(s.p,{children:"要解决此问题，请尝试以下步骤："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`仔细检查您输入的 API 密钥是否正确。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["正确的 API 密钥是由八、四、四、四、十二个十六进制字符（",(0,n.jsx)(s.code,{children:"0,1,2,3,4,5,6,7,8,9,a,b,c,d,e,f"}),"）组成的序列。"]}),`
`,(0,n.jsxs)(s.li,{children:["示例：",(0,n.jsx)(s.code,{children:"0123456a-789b-012c-345d-6789012345ef"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"请确保包含连字符，且没有多余的空格或换行符。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`测试您的 API 密钥。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["通过在浏览器中将其输入到以下 URL，直接对 WSDOT 测试您的 API 密钥：",(0,n.jsx)(s.a,{href:"https://wsdot.wa.gov/Traffic/api/TravelTimes/TravelTimesREST.svc/GetTravelTimesAsJson?AccessCode=%5Byour-api-key-here%5D",rel:"noopener noreferrer",target:"_blank",children:"https://wsdot.wa.gov/Traffic/api/TravelTimes/TravelTimesREST.svc/GetTravelTimesAsJson?AccessCode=[your-api-key-here]"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"如果返回一个显示“Invalid Access Code”的“Request Error”页面，您需要检查您的密钥或获取新密钥。"}),`
`,(0,n.jsx)(s.li,{children:"如果返回一个原始 JSON 数据页面，则说明您的 API 密钥有效。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`获取新的 API 密钥。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果您尚未获取 API 密钥，或者丢失或输错了之前的 API 密钥，您可以获取一个新的。"}),`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://wsdot.wa.gov/traffic/api/",rel:"noopener noreferrer",target:"_blank",children:"https://wsdot.wa.gov/traffic/api/"}),"，输入您的电子邮件并点击 ",(0,n.jsx)(s.kbd,{children:"Submit"})," 按钮。新的 API 密钥将立即显示在输入框下方。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"未显示数据",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#未显示数据",children:"#"}),"未显示数据"]}),`
`,(0,n.jsxs)(s.h4,{id:"症状显示unknown未知时间",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状显示unknown未知时间",children:"#"}),"症状：显示“Unknown”（未知）时间"]}),`
`,(0,n.jsxs)(s.h5,{id:"描述-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,n.jsxs)(s.p,{children:["一个或多个 ",(0,n.jsx)(s.strong,{children:"WSDOT"})," 元素内容显示 ",(0,n.jsx)(s.code,{children:"unknown"}),"。"]}),`
`,(0,n.jsxs)(s.h5,{id:"解决方法-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"WSDOT"}),` 出行传感器每 3 分钟轮询一次新的出行时间。
您可能需要等待最多 4 分钟才能填充初始时长。`]}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。"}),`
`,(0,n.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"设备"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集线器"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"服务"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["要确认，请选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(s.strong,{children:"移除"}),"或",(0,n.jsx)(s.strong,{children:"保留"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fwsdot.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"示例",text:"示例",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"高级配置",text:"高级配置",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"无法设置设备",text:"无法设置设备",depth:3},{id:"症状invalid-api-key无效的-api-密钥",text:"症状：“Invalid API Key”（无效的 API 密钥）",depth:4},{id:"未显示数据",text:"未显示数据",depth:3},{id:"症状显示unknown未知时间",text:"症状：显示“Unknown”（未知）时间",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Washington State Department of Transportation (WSDOT)",headingTitle:"Washington State Department of Transportation (WSDOT)",frontmatter:{title:"Washington State Department of Transportation (WSDOT)",ha_release:.37,ha_domain:"wsdot",related:[{docs:"/docs/configuration/"},{title:"配置文件"},{docs:"/docs/configuration/troubleshooting/#debug-logs-and-diagnostics"},{title:"调试日志"}],ha_integration_type:"service",ha_category:["Vehicles & transport","Local services"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@ucodery"],ha_platforms:["sensor"],description:"将 WSDOT 数据集成到您家中的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 WSDOT 数据集成到您家中的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:d})}}]);