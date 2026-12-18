"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["hwg"],{jvc(e,s,r){r.N(s);var n=r.r("X1"),a=r.r("l");function i(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...a.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"canary",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#canary",children:"#"}),"Canary"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Canary"})," 集成 允许您将 ",(0,n.jsx)(s.a,{href:"https://canary.is",rel:"noopener noreferrer",target:"_blank",children:"Canary"})," 设备集成到 Home Assistant 中。"]}),`
`,(0,n.jsx)(s.p,{children:"目前 Home Assistant 支持以下设备类型："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"报警"}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#camera",children:"摄像头"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#sensor",children:"传感器"})}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Canary hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=canary",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=canary",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Canary"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"加载后，您的前端将拥有以下实体："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"每个摄像头一个由移动触发的摄像头图像。"}),`
`,(0,n.jsx)(s.li,{children:"每个位置一个报警控制面板。"}),`
`,(0,n.jsx)(s.li,{children:"每个摄像头一个报告温度的传感器。"}),`
`,(0,n.jsx)(s.li,{children:"每个摄像头一个报告湿度的传感器。"}),`
`,(0,n.jsx)(s.li,{children:"每个摄像头一个报告空气质量的传感器。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"摄像头",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#摄像头",children:"#"}),"摄像头"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"canary"})," 摄像头平台允许您在 Home Assistant 中观看 ",(0,n.jsx)(s.a,{href:"https://canary.is",rel:"noopener noreferrer",target:"_blank",children:"Canary"})," 摄像头的实时视频流。这需要已配置 ",(0,n.jsxs)(s.a,{href:"/home-assistant/integrations/ffmpeg/index.html",children:[(0,n.jsx)(s.code,{children:"ffmpeg"})," 集成"]}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["设置好 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/canary/index.html",children:"Canary 集成"}),"后，您的 ",(0,n.jsx)(s.a,{href:"https://canary.is",rel:"noopener noreferrer",target:"_blank",children:"Canary"})," 摄像头应会自动显示。"]}),`
`,(0,n.jsxs)(s.h2,{id:"传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"canary"})," 传感器平台允许您将 ",(0,n.jsx)(s.a,{href:"https://canary.is",rel:"noopener noreferrer",target:"_blank",children:"Canary"})," 设备的传感器集成到 Home Assistant 中。"]}),`
`,(0,n.jsxs)(s.p,{children:["要将 ",(0,n.jsx)(s.code,{children:"canary"})," 传感器添加到您的安装中，请按照上述说明操作。"]}),`
`,(0,n.jsx)(s.p,{children:"加载后，您将看到以下传感器："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"每个摄像头一个报告温度的传感器。"}),`
`,(0,n.jsx)(s.li,{children:"每个摄像头一个报告湿度的传感器。"}),`
`,(0,n.jsx)(s.li,{children:"每个摄像头一个报告空气质量的传感器。"}),`
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...a.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(i,{...e})}):i(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fcanary.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"摄像头",text:"摄像头",depth:2},{id:"传感器",text:"传感器",depth:2}],title:"Canary",headingTitle:"Canary",frontmatter:{title:"Canary",ha_release:.6,ha_domain:"canary",ha_integration_type:"hub",ha_category:["Cameras","Alarm systems"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_platforms:["alarm_control_panel","camera","sensor"],description:"将您的 Canary 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将您的 Canary 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);