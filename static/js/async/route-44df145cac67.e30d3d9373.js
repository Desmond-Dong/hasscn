"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["24f"],{s5K(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"rabbit-air",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#rabbit-air",children:"#"}),"Rabbit Air"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Rabbit Air"})," 集成让您可以通过本地网络控制您的空气净化器。"]}),`
`,(0,r.jsxs)(s.h2,{id:"支持的设备",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,r.jsx)(s.p,{children:"目前支持以下设备型号："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"MinusA2（第二代）"}),`
`,(0,r.jsx)(s.li,{children:"A3"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(s.p,{children:["要设置该集成，您需要从 ",(0,r.jsx)(s.strong,{children:"Rabbit Air 2"})," 应用中获取 ",(0,r.jsx)(s.strong,{children:"Thing ID"})," 和 ",(0,r.jsx)(s.strong,{children:"User key"}),"。在 Home Assistant 中，将 ",(0,r.jsx)(s.strong,{children:"Thing ID"})," 用作 ",(0,r.jsx)(s.code,{children:"host"})," 的一部分，将 ",(0,r.jsx)(s.strong,{children:"User key"})," 用作 ",(0,r.jsx)(s.code,{children:"access_token"}),"。"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["打开 ",(0,r.jsx)(s.strong,{children:"Rabbit Air 2"})," 应用。您将看到连接到您账户的设备列表。"]}),`
`,(0,r.jsx)(s.li,{children:"点击您的 Rabbit Air 设备，打开设备控制页面。"}),`
`,(0,r.jsxs)(s.li,{children:["在右上角，点击三点菜单并选择 ",(0,r.jsx)(s.strong,{children:"Rename"}),"（重命名）。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.strong,{children:"Rename device"}),"（重命名设备）屏幕上，点击您的设备名称（例如 ",(0,r.jsx)(s.strong,{children:"MinusA2"}),"）以展开该部分，显示 ",(0,r.jsx)(s.strong,{children:"Thing ID"})," 和 ",(0,r.jsx)(s.strong,{children:"User key"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Thing ID"})," 是设备的 mDNS 主机名。您可以在 ",(0,r.jsx)(s.strong,{children:"Thing ID"})," 末尾添加后缀 ",(0,r.jsx)(s.code,{children:".local"}),"，将其用作 ",(0,r.jsx)(s.code,{children:"host"}),"。将 ",(0,r.jsx)(s.strong,{children:"User key"})," 用作 ",(0,r.jsx)(s.code,{children:"access_token"}),"。"]}),`
`,(0,r.jsx)(s.p,{children:"例如，应用中显示："}),`
`,(0,r.jsxs)(s.p,{className:"img",children:[`
  `,(0,r.jsxs)(s.a,{href:"/home-assistant/images/integrations/rabbitair/rename_device_menu.jpg",target:"_blank",children:[`
    `,(0,r.jsx)(s.img,{height:"460",src:"/home-assistant/images/integrations/rabbitair/rename_device_menu.jpg",alt:"Screenshot: Rabbit Air 2 device menu with Rename selected"}),`
  `]}),`
  `,(0,r.jsxs)(s.a,{href:"/home-assistant/images/integrations/rabbitair/rename_device_keys.jpg",target:"_blank",children:[`
    `,(0,r.jsx)(s.img,{height:"460",src:"/home-assistant/images/integrations/rabbitair/rename_device_keys.jpg",alt:"Screenshot: Rabbit Air 2 Rename device screen showing Thing ID and User key"}),`
  `]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["然后将 ",(0,r.jsx)(s.strong,{children:"Thing ID"})," 用作 ",(0,r.jsx)(s.code,{children:"host"}),"，将 ",(0,r.jsx)(s.strong,{children:"User key"})," 用作 ",(0,r.jsx)(s.code,{children:"access_token"}),"。"]}),`
`,(0,r.jsx)(s.p,{children:"如果应用提示“您的设备不受支持”，则可能表示您尝试连接的是第一代 MinusA2 型号（较旧的硬件版本）。该集成尚不支持此型号。"}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Rabbit Air device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=rabbitair",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=rabbitair",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Rabbit Air"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"host"})}),"：设备的主机名或 IP 地址。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"access_token"})}),"：可在 Rabbit Air 应用中获取的访问令牌（Access Token）。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"支持的功能",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Rabbit Air"})," 集成提供以下实体。"]}),`
`,(0,r.jsxs)(s.h3,{id:"风扇",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#风扇",children:"#"}),"风扇"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Rabbit Air"}),"：打开或关闭空气净化器、选择预设模式，或手动设置风速。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"空气质量"}),"：显示设备报告的当前空气质量。该传感器可以报告 ",(0,r.jsx)(s.code,{children:"lowest"}),"、",(0,r.jsx)(s.code,{children:"low"}),"、",(0,r.jsx)(s.code,{children:"medium"}),"、",(0,r.jsx)(s.code,{children:"high"})," 或 ",(0,r.jsx)(s.code,{children:"highest"}),"。"]}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Frabbitair.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"风扇",text:"风扇",depth:3},{id:"传感器",text:"传感器",depth:3}],title:"Rabbit Air",headingTitle:"Rabbit Air",frontmatter:{title:"Rabbit Air",ha_release:2024.2,ha_domain:"rabbitair",ha_integration_type:"device",ha_category:["Air purifiers & humidifiers"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@rabbit-air"],ha_platforms:["fan","sensor"],description:"如何在 Home Assistant 中集成 Rabbit Air 空气净化器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何在 Home Assistant 中集成 Rabbit Air 空气净化器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:a})}}]);