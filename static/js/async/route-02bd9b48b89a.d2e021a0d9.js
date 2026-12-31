"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["2oy"],{Efu(e,s,t){t.N(s);var i=t.r("X1"),n=t.r("l");function r(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"meteorologisk-institutt-metno",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#meteorologisk-institutt-metno",children:"#"}),"Meteorologisk institutt (Met.no)"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Meteorologisk institutt (Met.no)"})," 集成 使用 ",(0,i.jsx)(s.a,{href:"https://met.no/",rel:"noopener noreferrer",target:"_blank",children:"Met.no"})," 网络服务获取您所在位置的气象数据。天气预报由挪威气象局（Norwegian Meteorological Institute）和 NRK 提供。该服务免费，且不需要 API 密钥。"]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Meteorologisk institutt (Met.no) service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=met",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=met",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Meteorologisk institutt (Met.no)"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:[`在初始设置期间，如果您设置了家庭位置，Home Assistant 会为该位置设置此集成。
此预报跟随您的家庭位置。
当您更改家庭位置时，预报也会随之更改。
要更改您的家庭位置，请按照`,(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/basic/index.html#editing-the-home-information",children:"编辑家庭信息"}),"中的步骤操作。"]}),`
`,(0,i.jsxs)(s.p,{children:["要为更多地点获取预报，请为每个地点",(0,i.jsx)(s.a,{href:"/home-assistant/common-tasks/general/integrations/index.html#adding-another-instance-of-an-integration",children:"添加一个服务"}),`。
`,(0,i.jsx)(s.strong,{children:"位置"}),`地图从您的家庭位置开始。
您自行添加的预报会保留在其所在位置，即使您之后更改了家庭位置也是如此。`]}),`
`,(0,i.jsxs)(s.p,{children:["创建服务时，您可以输入",(0,i.jsx)(s.strong,{children:"设备名称"}),"并选择一个",(0,i.jsx)(s.strong,{children:"区域"}),`。
天气 实体 会使用该设备名称。
如果没有名称，它会显示该地点的坐标，例如 `,(0,i.jsx)(s.code,{children:"Met.no (59.91, 10.75)"}),`。
对于其他地点的预报，您通常不需要 区域。
当该地点属于您的家庭时，区域会很有帮助，例如您设置为区域的度假屋。
要了解更多信息，请参阅`,(0,i.jsx)(s.a,{href:"/home-assistant/docs/organizing/areas/index.html",children:"区域"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"配置选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置选项",children:"#"}),"配置选项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Location"})}),"：要获取天气预报的地点。如果您更改了初始设置所设置的预报位置，它就不再跟随您的家庭位置。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Elevation"})}),"：位置的海拔高度（米）。这会影响温度预报的准确性，尤其是在山区。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(s.p,{children:["该集成为每个配置的位置创建一个 ",(0,i.jsx)(s.code,{children:"weather"})," 实体。每个实体提供当前天气、每日预报和每小时预报。"]}),`
`,(0,i.jsx)(s.p,{children:"该实体公开以下当前天气属性："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"温度和露点"}),`
`,(0,i.jsx)(s.li,{children:"湿度和气压"}),`
`,(0,i.jsx)(s.li,{children:"风速、阵风和风向"}),`
`,(0,i.jsx)(s.li,{children:"云量"}),`
`,(0,i.jsx)(s.li,{children:"紫外线指数"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"预报还包括降水量和降水概率。"}),`
`,(0,i.jsxs)(s.h2,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(s.p,{children:"该集成每 55 到 65 分钟轮询一次天气数据。轮询间隔是随机的，以分散 Met.no API 的负载。"}),`
`,(0,i.jsx)(s.p,{children:"当您更新 Home Assistant 的家庭位置时，该集成会自动刷新跟踪家庭位置的实例的天气数据。"}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(s.p,{children:["该集成使用免费的 Met.no 公共 API。使用须遵守 ",(0,i.jsx)(s.a,{href:"https://api.met.no/doc/TermsOfService",rel:"noopener noreferrer",target:"_blank",children:"Met.no 服务条款"}),"，其中包括合理使用政策和署名要求。"]}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。"}),`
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
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(r,{...e})}):r(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fmet.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"配置选项",text:"配置选项",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Meteorologisk institutt (Met.no)",headingTitle:"Meteorologisk institutt (Met.no)",frontmatter:{title:"Meteorologisk institutt (Met.no)",ha_release:.79,ha_domain:"met",related:[{docs:"/integrations/weather/"},{title:"天气实体"},{url:"https://api.met.no/doc/TermsOfService"},{title:"Met.no 服务条款"}],ha_integration_type:"service",ha_category:["Forecasts"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@danielhiversen"],ha_platforms:["diagnostics","weather"],description:"如何将 Met.no 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何将 Met.no 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},t.d(s,{},{default:a})}}]);