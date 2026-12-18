"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["uk5"],{EaL(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function t(e){let s={a:"a",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"skybell",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#skybell",children:"#"}),"SkyBell"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"SkyBell"})," 集成 允许您将 ",(0,i.jsx)(s.a,{href:"http://www.skybell.com/",rel:"noopener noreferrer",target:"_blank",children:"Skybell.com"})," 门铃集成到 Home Assistant 中。"]}),`
`,(0,i.jsx)(s.p,{children:"目前 Home Assistant 支持以下设备类型："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"/home-assistant/integrations/skybell/index.html#binary-sensor",children:"二进制传感器"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"/home-assistant/integrations/skybell/index.html#camera",children:"摄像头"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"/home-assistant/integrations/skybell/index.html#light",children:"灯"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"/home-assistant/integrations/skybell/index.html#sensor",children:"传感器"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"/home-assistant/integrations/skybell/index.html#switch",children:"开关"})}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"目前此平台仅支持 SkyBell HD。"}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 SkyBell hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=skybell",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=skybell",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"SkyBell"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"集成实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成实体",children:"#"}),"集成实体"]}),`
`,(0,i.jsxs)(s.h3,{id:"二进制传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,i.jsx)(s.p,{children:"每个添加的配置条目都会创建以下二进制传感器："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"按钮"}),"：当门铃按钮被按下时。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"运动"}),"：当检测到运动时。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"摄像头",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#摄像头",children:"#"}),"摄像头"]}),`
`,(0,i.jsx)(s.p,{children:'有两种可用的摄像头类型："Avatar"（默认类型）显示 SkyBell 头像图像，并会定期更新为最新图像。另一种类型是 "Activity"，显示摄像头捕获的最新事件（运动、门铃或按需）的快照。'}),`
`,(0,i.jsxs)(s.h3,{id:"灯",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯",children:"#"}),"灯"]}),`
`,(0,i.jsx)(s.p,{children:"灯支持开关和 RGB 颜色。"}),`
`,(0,i.jsxs)(s.h3,{id:"传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Chime Level"}),"：室外铃声音量级别。（0 表示关闭）"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"开关",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Do Not Disturb"}),"：禁用室内铃声。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Motion Sensor"}),"：打开/关闭运动感应。（启用此项会将应用内通知重置为开启）"]}),`
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fskybell.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"集成实体",text:"集成实体",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"摄像头",text:"摄像头",depth:2},{id:"灯",text:"灯",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"开关",text:"开关",depth:3}],title:"SkyBell",headingTitle:"SkyBell",frontmatter:{title:"SkyBell",ha_release:.56,ha_domain:"skybell",ha_integration_type:"hub",ha_category:["Doorbells & intercoms"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@tkdrob"],ha_platforms:["binary_sensor","camera","light","sensor","switch"],description:"关于如何在 Home Assistant 中集成您的 Skybell HD 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中集成您的 Skybell HD 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:l})}}]);