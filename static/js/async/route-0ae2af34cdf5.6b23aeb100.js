"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["fvp"],{CvT(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l"),t=i.r("A");function h(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"hive",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#hive",children:"#"}),"Hive"]}),`
`,(0,r.jsxs)(s.p,{children:["Home Assistant 的 ",(0,r.jsx)(s.strong,{children:"Hive"})," 集成允许您与 ",(0,r.jsx)(s.a,{href:"https://www.hivehome.com",rel:"noopener noreferrer",target:"_blank",children:"hivehome.com"})," 提供的受支持设备和服务进行交互。"]}),`
`,(0,r.jsxs)(s.p,{children:["此 Hive 集成使用您在 ",(0,r.jsx)(s.a,{href:"https://sso.hivehome.com",rel:"noopener noreferrer",target:"_blank",children:"Hive 网站"}),"上使用的相同用户名和密码，在 Home Assistant 中进行配置。必须启用 2FA 身份验证才能使用此集成。配置完成后，Home Assistant 将检测并添加所有 Hive 设备，包括对多区域供暖的支持。"]}),`
`,(0,r.jsx)(t.P,{type:"note",title:"Note",children:(0,r.jsx)(s.p,{children:`
所使用的凭据必须是 Hive 账户所有者的凭据。共享账户或次要用户无法与此集成一起使用。`})}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Hive hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=hive",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=hive",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Hive"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"动作列表",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"平台",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#平台",children:"#"}),"平台"]}),`
`,(0,r.jsxs)(s.h3,{id:"二进制传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"hive"})," 二进制传感器集成将您的 Hive 传感器集成到 Home Assistant 中。"]}),`
`,(0,r.jsx)(s.p,{children:"该平台支持以下 Hive 设备和传感器："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`设备
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Hive 门窗传感器"}),`
`,(0,r.jsx)(s.li,{children:"Hive 运动传感器"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`传感器
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Hive Hub 在线状态"}),`
`,(0,r.jsx)(s.li,{children:"Hive Hub 360 玻璃破碎"}),`
`,(0,r.jsx)(s.li,{children:"Hive Hub 360 狗吠"}),`
`,(0,r.jsx)(s.li,{children:"Hive Hub 360 烟雾 CO2"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"温控",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#温控",children:"#"}),"温控"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"hive"})," 温控平台将您的 Hive 温控器和 Hive 散热器阀门集成到 Home Assistant 中，支持设置",(0,r.jsx)(s.strong,{children:"模式"}),"和设置",(0,r.jsx)(s.strong,{children:"目标温度"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["可以通过使用",(0,r.jsx)(s.strong,{children:"Boost"}),"（升压）预设来为 Hive 供暖设置短暂升压，这将以比当前温度高 0.5 度的温度开启升压功能 30 分钟。"]}),`
`,(0,r.jsx)(s.p,{children:"该平台支持以下 Hive 产品："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Hive Active Heating"}),`
`,(0,r.jsx)(s.li,{children:"Hive Multi-zone"}),`
`,(0,r.jsx)(s.li,{children:"Hive Radiator Valve"}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"灯光",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯光",children:"#"}),"灯光"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"hive"})," 灯光平台将您的 Hive 灯具集成到 Home Assistant 中，根据灯具型号支持控制各种设置。"]}),`
`,(0,r.jsx)(s.p,{children:"该平台支持以下 Hive 产品："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Hive Active Light Dimmable"}),`
`,(0,r.jsx)(s.li,{children:"Hive Active Light Cool to Warm White"}),`
`,(0,r.jsx)(s.li,{children:"Hive Active Light Color Changing"}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"hive"})," 传感器集成将 Hive 数据作为传感器呈现。"]}),`
`,(0,r.jsx)(s.p,{children:"该平台呈现以下传感器："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"受支持产品的电池电量"}),`
`,(0,r.jsx)(s.li,{children:"受支持产品的升压状态"}),`
`,(0,r.jsx)(s.li,{children:"受支持产品的模式"}),`
`,(0,r.jsx)(s.li,{children:"受支持产品的状态"}),`
`,(0,r.jsx)(s.li,{children:"受支持产品的当前温度"}),`
`,(0,r.jsx)(s.li,{children:"受支持产品的目标温度"}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"开关",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"hive"})," 开关平台将您的 Hive 插座集成到 Home Assistant 中，支持控制您的设备。"]}),`
`,(0,r.jsx)(s.p,{children:"该平台支持以下 Hive 产品："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Hive Active Plug"}),`
`,(0,r.jsx)(s.li,{children:"Hive Heat on Demand"}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"热水器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#热水器",children:"#"}),"热水器"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"hive"})," 热水器平台将您的 Hive 热水集成到 Home Assistant 中，支持设置",(0,r.jsx)(s.strong,{children:"模式"}),"。"]}),`
`,(0,r.jsx)(s.p,{children:"该平台支持以下 Hive 产品："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Hot Water Control"}),`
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
`,(0,r.jsx)(t.P,{type:"note",title:"Note",children:(0,r.jsx)(s.p,{children:`
移除集成还会将此 Home Assistant 实例从您的 Hive 账户中注销。如果您再次设置该集成，则需要在配置过程中注册一个新设备。`})})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(h,{...e})}):h(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fhive.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"平台",text:"平台",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"温控",text:"温控",depth:3},{id:"灯光",text:"灯光",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"开关",text:"开关",depth:3},{id:"热水器",text:"热水器",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Hive",headingTitle:"Hive",frontmatter:{title:"Hive",ha_release:.59,ha_domain:"hive",ha_integration_type:"hub",ha_category:["Thermostats & heating","Bulbs & lamps","Plugs & switches"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@Rendili","@KJonline"],ha_platforms:["binary_sensor","climate","light","sensor","switch","water_heater"],description:"将 Hive 设备与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Hive 设备与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:l})}}]);