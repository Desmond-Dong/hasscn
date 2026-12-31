"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["z02"],{lAP(e,s,i){i.N(s);var n=i.r("X1"),r=i.r("l"),t=i.r("A");function a(e){let s={a:"a",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"集成单个设备的能耗",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成单个设备的能耗",children:"#"}),"集成单个设备的能耗"]}),`
`,(0,n.jsx)(s.p,{children:"Home Assistant 可以将单个设备的能耗集成到 Home Assistant 中。这样你就可以看到单个设备对总能耗的影响。除了能耗之外，Home Assistant 还支持跟踪单个水表和燃气设备的用量，让你可以监控家中特定设备的用水量和燃气消耗量。"}),`
`,(0,n.jsxs)(s.h2,{id:"用于能源监测的硬件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用于能源监测的硬件",children:"#"}),"用于能源监测的硬件"]}),`
`,(0,n.jsxs)(s.h3,{id:"智能插座",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#智能插座",children:"#"}),"智能插座"]}),`
`,(0,n.jsx)(s.p,{children:"智能插座位于设备与电源插座之间，测量流经设备的电能。"}),`
`,(0,n.jsx)(s.p,{children:"根据你家中使用的协议，可以使用基于 Zigbee、Z-Wave 或 Wi-Fi 的插座。"}),`
`,(0,n.jsxs)(s.h3,{id:"智能继电器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#智能继电器",children:"#"}),"智能继电器"]}),`
`,(0,n.jsx)(s.p,{children:"智能继电器安装在你“普通”开关的后面，使其变得智能。它让你可以通过 Home Assistant 以及连接的按钮/开关来控制设备。"}),`
`,(0,n.jsxs)(s.h2,{id:"用于用水监测的硬件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用于用水监测的硬件",children:"#"}),"用于用水监测的硬件"]}),`
`,(0,n.jsx)(s.p,{children:"要跟踪单个用水设备，你可以使用："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"具备设备级监测功能的智能水表。"}),`
`,(0,n.jsx)(s.li,{children:"测量流向特定电器水流量的管道式流量计。"}),`
`,(0,n.jsx)(s.li,{children:"能自行上报用水量的智能电器（如洗衣机和洗碗机）。"}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["有关水表硬件和集成的更多信息，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/energy/water/index.html",children:"用水量文档"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"用于燃气监测的硬件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用于燃气监测的硬件",children:"#"}),"用于燃气监测的硬件"]}),`
`,(0,n.jsx)(s.p,{children:"许多使用燃气的智能电器（如热泵）会将其消耗量上报给 Home Assistant。"}),`
`,(0,n.jsxs)(s.p,{children:["有关燃气表硬件和集成的更多信息，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/energy/gas/index.html",children:"燃气用量文档"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"带有功率w传感器的设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#带有功率w传感器的设备",children:"#"}),"带有功率（W）传感器的设备"]}),`
`,(0,n.jsxs)(s.p,{children:["一些智能设备（如空调机组和锅炉）只提供以瓦特为单位的功率传感器。你可以将此类设备及其功率传感器添加到",(0,n.jsx)(s.strong,{children:"能源"}),"仪表盘中，并创建一个根据功率计算能耗的能量传感器。详情请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/energy/faq/index.html#using-a-power-sensor-or-a-flow-rate-sensor",children:"使用功率传感器或流量传感器"}),"。如果你想自行选择该传感器的设置，可以先使用 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/integration/index.html#energy",children:"Integration (Riemann sum integral) 集成"}),"创建它，然后将其作为单个设备添加。有关设置用于",(0,n.jsx)(s.strong,{children:"能源"}),"仪表盘的实体的信息，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/energy/faq/index.html#symptom-the-sensor-doesnt-appear-in-the-selection-list",children:"排查缺失的实体"}),"。"]}),`
`,(0,n.jsx)(s.img,{src:"/home-assistant/images/docs/energy/devices.png",alt:"Graphic showing energy flowing from the home to individual devices.",style:{border:"0",boxShadow:"none",display:"block",maxHeight:"400px",margin:"0 auto"}}),`
`,(0,n.jsxs)(s.h2,{id:"上游设备与层级关系",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#上游设备与层级关系",children:"#"}),"上游设备与层级关系"]}),`
`,(0,n.jsx)(s.p,{children:"你可以通过将一个设备设置为另一个设备的“上游设备”来创建设备层级。这意味着你可以在能源配置中建立设备之间的父子关系。这适用于能源、水和燃气设备。"}),`
`,(0,n.jsx)(s.p,{children:"例如，假设有一个断路器监测某条电路的总能耗，同时也单独跟踪连接到该电路的各个设备。"}),`
`,(0,n.jsx)(s.p,{children:`对于用水量，你可能有一个主水管水表，以及洗衣机或洗碗机等电器的独立水表。如果不设置设备层级，Home Assistant 可能会重复计算这些用量。通过设置层级，它能理解这些关系，并准确显示单个设备的用量而不会重复计算。
要设置上游设备关系：`}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"将一个能源、水或燃气消耗实体添加为单个设备。"}),`
`,(0,n.jsx)(s.li,{children:"然后，在配置其他单个设备时，你可以选择之前添加的单个实体作为它们的上游设备。"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"这种层级视图帮助你了解哪些设备从哪些来源消耗能源、水或燃气，并防止用量被重复计算。"}),`
`,(0,n.jsx)(t.P,{type:"important",title:"Important",children:(0,n.jsx)(s.p,{children:`
要设置层级关系，你必须先将所有相关实体作为单个设备添加到能源仪表盘中。只有已列在单个设备下的设备才能被选为其他设备的“上游设备”。`})})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Fenergy%2Findividual-devices.md"]={toc:[{id:"用于能源监测的硬件",text:"用于能源监测的硬件",depth:2},{id:"智能插座",text:"智能插座",depth:3},{id:"智能继电器",text:"智能继电器",depth:3},{id:"用于用水监测的硬件",text:"用于用水监测的硬件",depth:2},{id:"用于燃气监测的硬件",text:"用于燃气监测的硬件",depth:2},{id:"带有功率w传感器的设备",text:"带有功率（W）传感器的设备",depth:2},{id:"上游设备与层级关系",text:"上游设备与层级关系",depth:2}],title:"集成单个设备的能耗",headingTitle:"集成单个设备的能耗",frontmatter:{title:"集成单个设备的能耗",description:"了解如何在 Home Assistant 家庭能源管理中添加单个设备能耗的信息。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"了解如何在 Home Assistant 家庭能源管理中添加单个设备能耗的信息。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:h})}}]);