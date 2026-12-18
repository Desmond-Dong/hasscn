"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["f7b"],{lp(e,i,s){s.N(i);var r=s.r("X1"),t=s.r("l"),n=s.r("A");function a(e){let i={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li","lite-youtube":"lite-youtube",p:"p",strong:"strong",summary:"summary",ul:"ul",...t.R(),...e.components},s=i["lite-youtube"];return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(i.h1,{id:"proximity",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#proximity",children:"#"}),"Proximity"]}),`
`,(0,r.jsxs)(i.p,{children:[(0,r.jsx)(i.strong,{children:"距离（Proximity）"}),"集成允许您监测设备或人员与特定",(0,r.jsx)(i.a,{href:"/home-assistant/integrations/zone/index.html",children:"地理位置区域"}),"的距离以及行进方向。"]}),`
`,(0,r.jsxs)(i.p,{children:["当您希望基于特定区域以外的位置执行自动化时，此集成有助于减少所需的自动化规则数量。基于",(0,r.jsx)(i.a,{href:"/home-assistant/docs/automation/trigger.html#zone-trigger",children:"地理位置区域"}),"和",(0,r.jsx)(i.a,{href:"/home-assistant/docs/automation/trigger.html#state-trigger",children:"状态"}),"的触发器可以实现类似的控制，但当需要考虑行进方向等因素时，规则数量会呈指数级增长。"]}),`
`,(0,r.jsx)(i.p,{children:"一些使用示例包括："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"当您接近家时调高恒温器温度"}),`
`,(0,r.jsx)(i.li,{children:"当您离家越远时调低温度"}),`
`]}),`
`,(0,r.jsxs)(i.h2,{id:"配置",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(i.p,{children:"要将 Proximity integration 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=proximity",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(i.details,{children:[`
`,(0,r.jsx)(i.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(i.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsx)(i.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsxs)(i.p,{children:["转到 ",(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsxs)(i.p,{children:[`在右下角，选择
`,(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=proximity",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsxs)(i.p,{children:["搜索 ",(0,r.jsx)(i.strong,{children:"Proximity"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsx)(i.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(n.P,{type:"note",title:"Note",children:(0,r.jsxs)(i.p,{children:[`
添加`,(0,r.jsx)(i.strong,{children:"距离（Proximity）"}),"集成时，系统会提示您定义",(0,r.jsx)(i.strong,{children:"容差距离"}),"。容差距离必须以米（m）为单位提供，用于过滤掉微小的 GPS 坐标变化（",(0,r.jsx)(i.em,{children:"由于 GPS 的不精确性"}),"），以计算行进方向。"]})}),`
`,(0,r.jsxs)(i.h2,{id:"传感器",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsx)(i.p,{children:"将创建以下传感器实体。"}),`
`,(0,r.jsxs)(i.h3,{id:"距离",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#距离",children:"#"}),"距离"]}),`
`,(0,r.jsxs)(i.p,{children:["对于每个被追踪的",(0,r.jsx)(i.a,{href:"/home-assistant/integrations/device_tracker/index.html",children:"设备"}),"或",(0,r.jsx)(i.a,{href:"/home-assistant/integrations/person/index.html",children:"人员"}),"，都会创建一个传感器，显示其与被监测区域边缘的距离，单位取决于您在 ",(0,r.jsx)(i.a,{href:"/home-assistant/docs/configuration/basic.html",children:"Home Assistant 单位系统"}),"中的选择。当被追踪的人员或设备进入被监测区域时，距离将设置为 0。"]}),`
`,(0,r.jsxs)(i.h3,{id:"行进方向",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#行进方向",children:"#"}),"行进方向"]}),`
`,(0,r.jsx)(i.p,{children:"对于每个被追踪的设备或人员，都会创建一个传感器，显示其前往或离开被监测区域的行进方向。可能的状态为："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.code,{children:"arrived"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.code,{children:"away_from"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.code,{children:"stationary"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.code,{children:"towards"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.code,{children:"unknown"})}),`
`]}),`
`,(0,r.jsx)(n.P,{type:"important",title:"Important",children:(0,r.jsx)(i.p,{children:`
要计算被追踪设备或人员的距离和行进方向，他们必须提供地理位置信息。`})}),`
`,(0,r.jsxs)(i.h3,{id:"最近的设备",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#最近的设备",children:"#"}),"最近的设备"]}),`
`,(0,r.jsxs)(i.p,{children:["会创建一个传感器，显示距离被监测区域最近（",(0,r.jsx)(i.em,{children:"距离最短"}),"）的设备或人员。如果多个设备或人员处于相同的最近距离，此传感器将显示所有这些设备或人员。"]}),`
`,(0,r.jsxs)(i.h3,{id:"最近距离",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#最近距离",children:"#"}),"最近距离"]}),`
`,(0,r.jsxs)(i.p,{children:["此传感器显示距离被监测区域最近的设备或人员的距离。单位取决于您在 ",(0,r.jsx)(i.a,{href:"/home-assistant/docs/configuration/basic.html",children:"Home Assistant 单位系统"}),"中的设置。当被追踪的人员或设备进入被监测区域时，距离将设置为 0。"]}),`
`,(0,r.jsxs)(i.h3,{id:"最近行进方向",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#最近行进方向",children:"#"}),"最近行进方向"]}),`
`,(0,r.jsx)(i.p,{children:"此传感器显示距离被监测区域最近的设备或人员的行进方向。可能的状态为："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.code,{children:"arrived"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.code,{children:"away_from"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.code,{children:"stationary"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.code,{children:"towards"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.code,{children:"unknown"})}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"视频教程",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#视频教程",children:"#"}),"视频教程"]}),`
`,(0,r.jsx)(i.p,{children:"这个全面的视频教程讲解了如何使用距离（Proximity）集成，根据您的存在状态（离开或进入房屋周围的区域）自动调节家中的供暖。"}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsx)(s,{videoid:"0ojMz1s3Y84",videotitle:"Mastering Geofencing in Home Assistant with Proximity and Presence Detection: An Ultimate Guide",posterquality:"maxresdefault"})})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:i}={...t.R(),...e.components};return i?(0,r.jsx)(i,{...e,children:(0,r.jsx)(a,{...e})}):a(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fproximity.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"距离",text:"距离",depth:3},{id:"行进方向",text:"行进方向",depth:3},{id:"最近的设备",text:"最近的设备",depth:3},{id:"最近距离",text:"最近距离",depth:3},{id:"最近行进方向",text:"最近行进方向",depth:3},{id:"视频教程",text:"视频教程",depth:3}],title:"Proximity",headingTitle:"Proximity",frontmatter:{title:"Proximity",ha_release:.13,ha_domain:"proximity",ha_category:["Presence & location","Calculate a value"],ha_iot_class:"calculated",ha_quality_scale:"internal",ha_config_flow:!0,ha_codeowners:["@mib1185"],ha_platforms:["diagnostics","sensor"],description:"在 Home Assistant 中设置距离（Proximity）监测的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中设置距离（Proximity）监测的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(i,{},{default:d})}}]);