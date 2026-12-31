"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["69z"],{la(i,e,s){s.N(e);var r=s.r("X1"),n=s.r("l");function t(i){let e={a:"a",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...i.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"starlink",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#starlink",children:"#"}),"Starlink"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Starlink"})," 集成 允许您将 ",(0,r.jsx)(e.a,{href:"https://www.starlink.com/",rel:"noopener noreferrer",target:"_blank",children:"Starlink"})," 集成到 Home Assistant 中。"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"重要提示："})," 如果您的 Starlink 处于旁路模式（bypass mode），您需要为其开放一条路由，以便能够访问本地 API。否则此集成将无法工作。"]}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 Starlink device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=starlink",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["转到 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[`在右下角，选择
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=starlink",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"Starlink"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"Ping - Starlink 测量到的 ping 延迟，单位为毫秒"}),`
`,(0,r.jsx)(e.li,{children:"Ping 丢包率 - 失败的 ping 请求（即“丢包”）的百分比。这是 Starlink 应用中“正常运行时间”（Uptime）的反向指标。"}),`
`,(0,r.jsx)(e.li,{children:"信号质量 - Dishy 报告的信号质量，以百分比表示"}),`
`,(0,r.jsx)(e.li,{children:"方位角 - Dishy 朝向的方向，以度为单位"}),`
`,(0,r.jsx)(e.li,{children:"仰角 - Dishy 当前的仰角，以度为单位"}),`
`,(0,r.jsx)(e.li,{children:"上次重启 - Starlink 上次开机的时间"}),`
`,(0,r.jsx)(e.li,{children:"上行吞吐量 - 通过用户终端上传的数据量"}),`
`,(0,r.jsx)(e.li,{children:"下行吞吐量 - 通过用户终端下载的数据量"}),`
`,(0,r.jsx)(e.li,{children:"上传 - 通过用户终端上传的总字节数"}),`
`,(0,r.jsx)(e.li,{children:"下载 - 通过用户终端下载的总字节数"}),`
`,(0,r.jsx)(e.li,{children:"功率 - 上次测量的功率，单位为瓦"}),`
`,(0,r.jsx)(e.li,{children:"能耗 - 能源消耗，单位为千瓦时"}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"二元传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二元传感器",children:"#"}),"二元传感器"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"已连接 - Starlink 是否已连接到互联网"}),`
`,(0,r.jsx)(e.li,{children:"有可用更新 - 是否有待安装的更新"}),`
`,(0,r.jsx)(e.li,{children:"漫游模式 - Starlink 是否处于“漫游”状态。漫游是一项可选的升级服务，允许您在家庭地址之外使用您的 Starlink（也称为“便携模式”）"}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"诊断传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#诊断传感器",children:"#"}),"诊断传感器"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"受遮挡 - Dishy 当前是否被遮挡"}),`
`,(0,r.jsx)(e.li,{children:"加热中 - Dishy 当前是否在加热。这可能是由于低温，或是在尝试融化冰雪"}),`
`,(0,r.jsx)(e.li,{children:"休眠 - Starlink 是否处于“休眠”状态，依据 Starlink 应用中定义的时间表"}),`
`,(0,r.jsx)(e.li,{children:"支杆接近垂直 - Dishy 是否安装端正"}),`
`,(0,r.jsx)(e.li,{children:"电机卡住 - Dishy 是否无法移动"}),`
`,(0,r.jsx)(e.li,{children:"以太网速度慢 - 以太网链路是否未达到最高（千兆）速度"}),`
`,(0,r.jsx)(e.li,{children:"热节流 - Starlink 是否为避免过热而降低了性能"}),`
`,(0,r.jsx)(e.li,{children:"位置异常 - Starlink 是否检测到在其指定区域之外运行"}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"按钮",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"重启 - 重启您的用户终端"}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"开关",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"收起 - 控制 Dishy 是否收起"}),`
`,(0,r.jsx)(e.li,{children:"休眠时间表 - 控制 Starlink 是否按预定时间表进入节能休眠模式"}),`
`,(0,r.jsxs)(e.li,{children:["仅使用 Starlink 定位 - 控制 Dishy 是否仅使用 Starlink 卫星（不使用 GPS）来确定其位置。这与 Starlink 应用中的",(0,r.jsx)(e.strong,{children:"仅使用 Starlink 定位"}),"（Use Starlink positioning exclusively）设置相对应，在 GPS 被干扰或欺骗的地区可能会有所帮助。Dishy 重启时会关闭此设置。若要保持开启，请创建一个自动化，在",(0,r.jsx)(e.strong,{children:"上次重启"}),"传感器发生变化时重新打开该开关。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"设备追踪器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备追踪器",children:"#"}),"设备追踪器"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"设备位置 - 追踪 Dishy 的纬度、经度和海拔。您需要通过 Starlink 应用允许本地网络的位置访问权限，此功能才能工作。该功能在 Starlink 应用中默认禁用，因此在 Home Assistant 中也默认禁用。"}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"时间",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#时间",children:"#"}),"时间"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"休眠开始时间 - 如果启用了“休眠时间表”，Starlink 进入休眠模式的时间"}),`
`,(0,r.jsx)(e.li,{children:"休眠结束时间 - 如果启用了“休眠时间表”，Starlink 退出休眠模式的时间"}),`
`]})]})}function l(){let i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...i.components};return e?(0,r.jsx)(e,{...i,children:(0,r.jsx)(t,{...i})}):t(i)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fstarlink.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"二元传感器",text:"二元传感器",depth:3},{id:"诊断传感器",text:"诊断传感器",depth:4},{id:"按钮",text:"按钮",depth:3},{id:"开关",text:"开关",depth:3},{id:"设备追踪器",text:"设备追踪器",depth:3},{id:"时间",text:"时间",depth:3}],title:"Starlink",headingTitle:"Starlink",frontmatter:{title:"Starlink",ha_release:2023.2,ha_domain:"starlink",ha_integration_type:"device",ha_category:["Routers & network"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_platforms:["binary_sensor","button","device_tracker","diagnostics","sensor","switch","time"],description:"将 Starlink 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Starlink 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(e,{},{default:l})}}]);