"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([[38],{gR(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),a=r.r("A");function t(e){let s={a:"a",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"big-ass-fans",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#big-ass-fans",children:"#"}),"Big Ass Fans"]}),`
`,(0,i.jsxs)(s.p,{children:["将 ",(0,i.jsx)(s.a,{href:"https://www.bigassfans.com/",rel:"noopener noreferrer",target:"_blank",children:"Big Ass Fans"})," 设备集成到 Home Assistant 中。"]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"固件为 3.0 及更高版本的 Haiku 风扇（不支持旧版 SenseME 固件）"}),`
`,(0,i.jsx)(s.li,{children:"固件为 3.0 及更高版本的已停产的 Haiku 灯具（不支持旧版 SenseME 固件）"}),`
`,(0,i.jsx)(s.li,{children:"i6 风扇"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"平台",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#平台",children:"#"}),"平台"]}),`
`,(0,i.jsxs)(s.h3,{id:"二进制传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,i.jsx)(s.p,{children:"对于支持 Auto Comfort 且运行固件 3.1 或更高版本的设备，可以使用占用传感器 实体。该传感器的保持时间约为 5 分钟，并推送状态更新。"}),`
`,(0,i.jsxs)(s.h3,{id:"气候",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#气候",children:"#"}),"气候"]}),`
`,(0,i.jsx)(s.p,{children:"对于支持 Auto Comfort 的设备，气候 实体允许调整目标温度。"}),`
`,(0,i.jsx)(a.P,{type:"note",title:"Note",children:(0,i.jsxs)(s.p,{children:[`
`,(0,i.jsx)(s.strong,{children:"气候和气候传感器变为不可用："})," 在某些型号上，气候以及温度等一些传感器由遥控器提供，而非风扇本身。当风扇与遥控器失去连接时，这些实体可能会变为不可用，而风扇本身仍然可用。请查阅厂商文档，了解如何在风扇与遥控器之间重新建立连接，并重新加载集成以恢复实体的可用性。"]})}),`
`,(0,i.jsxs)(s.h3,{id:"数字",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字",children:"#"}),"数字"]}),`
`,(0,i.jsx)(s.p,{children:"可以调整支持 Auto Comfort 的设备的最小和最大风速。"}),`
`,(0,i.jsx)(s.p,{children:"运动检测后返回自动模式或重新关闭的超时时间以秒为单位。"}),`
`,(0,i.jsxs)(s.h3,{id:"传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsx)(s.p,{children:"如果设备支持，该集成会创建以下传感器，它们通过推送接收更新："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"温度"}),`
`,(0,i.jsx)(s.li,{children:"湿度"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"此外还提供一些诊断传感器，它们通常不接收推送更新，如需要可在 UI 中启用。"}),`
`,(0,i.jsxs)(s.h3,{id:"开关",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,i.jsx)(s.p,{children:"该集成将 Whoosh 模式表示为风扇的开关。启用 Whoosh 后，风扇将锁定当前风速，并在锁定点附近变化风速。"}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Big Ass Fans device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=baf",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=baf",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Big Ass Fans"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fbaf.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"平台",text:"平台",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"气候",text:"气候",depth:3},{id:"数字",text:"数字",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"开关",text:"开关",depth:3},{id:"配置",text:"配置",depth:2}],title:"Big Ass Fans",headingTitle:"Big Ass Fans",frontmatter:{title:"Big Ass Fans",ha_release:2022.6,ha_domain:"baf",ha_integration_type:"device",ha_category:["Fans & ventilation"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@bdraco","@jfroy"],ha_platforms:["binary_sensor","climate","fan","light","number","sensor","switch"],description:"将 BAF 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 BAF 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:h})}}]);