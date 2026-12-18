"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["q6c"],{L2(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),l=r.r("A");function c(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"glances",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#glances",children:"#"}),"Glances"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Glances"})," 集成 集成允许您监控由 ",(0,i.jsx)(s.a,{href:"https://github.com/nicolargo/glances",rel:"noopener noreferrer",target:"_blank",children:"Glances"})," API 提供的系统信息。这使您能够跟踪远程主机并在 Home Assistant 中显示其统计数据。"]}),`
`,(0,i.jsxs)(s.h2,{id:"设置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置",children:"#"}),"设置"]}),`
`,(0,i.jsx)(l.P,{type:"important",title:"Important",children:(0,i.jsx)(s.p,{children:`
对 Glances API 版本 2 的支持已被弃用。建议将您的 Glances 服务器升级到版本 3。升级后，请重新加载集成以重新连接。`})}),`
`,(0,i.jsxs)(s.p,{children:["这些传感器需要在主机上以 ",(0,i.jsx)(s.a,{href:"https://glances.readthedocs.io/en/latest/quickstart.html#web-server-mode",rel:"noopener noreferrer",target:"_blank",children:"Web 服务器模式"})," 运行一个 ",(0,i.jsx)(s.code,{children:"glances"})," 实例。支持的最低 ",(0,i.jsx)(s.code,{children:"glances"})," 版本为 2.3。"]}),`
`,(0,i.jsxs)(s.p,{children:["有关自动启动 ",(0,i.jsx)(s.code,{children:"glances"})," 的详细信息，请参阅 ",(0,i.jsx)(s.a,{href:"https://github.com/nicolargo/glances/wiki/Start-Glances-through-Systemd",rel:"noopener noreferrer",target:"_blank",children:"通过 Systemd 启动 Glances"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Glances service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=glances",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=glances",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Glances"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"集成实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成实体",children:"#"}),"集成实体"]}),`
`,(0,i.jsx)(s.p,{children:"如果平台中可用，Glances 集成将添加以下传感器："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`对于每个检测到的磁盘（或挂载点），将创建以下传感器：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"disk_use_percent：已用磁盘空间的百分比。"}),`
`,(0,i.jsx)(s.li,{children:"disk_use：已用磁盘空间。"}),`
`,(0,i.jsx)(s.li,{children:"disk_free：可用磁盘空间。"}),`
`,(0,i.jsx)(s.li,{children:"disk_size：磁盘总大小。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`对于每个检测到的物理磁盘，将创建以下传感器：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"diskio_read：从设备读取数据的平均速率，单位为每秒兆字节。"}),`
`,(0,i.jsx)(s.li,{children:"diskio_write：写入设备数据的平均速率，单位为每秒兆字节。"}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.li,{children:"memory_use_percent：已用内存的百分比。"}),`
`,(0,i.jsx)(s.li,{children:"memory_use：已用内存。"}),`
`,(0,i.jsx)(s.li,{children:"memory_free：可用内存。"}),`
`,(0,i.jsx)(s.li,{children:"swap_use_percent：已用交换空间的百分比。"}),`
`,(0,i.jsx)(s.li,{children:"swap_use：已用交换空间。"}),`
`,(0,i.jsx)(s.li,{children:"swap_free：可用交换空间。"}),`
`,(0,i.jsx)(s.li,{children:"processor_load：负载。"}),`
`,(0,i.jsx)(s.li,{children:"process_running：正在运行的进程数。"}),`
`,(0,i.jsx)(s.li,{children:"process_total：进程总数。"}),`
`,(0,i.jsx)(s.li,{children:"process_thread：线程数。"}),`
`,(0,i.jsx)(s.li,{children:"process_sleeping：处于休眠状态的进程数。"}),`
`,(0,i.jsx)(s.li,{children:"cpu_use_percent：已用 CPU 的百分比。"}),`
`,(0,i.jsx)(s.li,{children:"sensor_temp：为每个提供温度的设备创建的温度传感器（取决于平台）。"}),`
`,(0,i.jsx)(s.li,{children:"docker_active：活跃 Docker 容器的数量。"}),`
`,(0,i.jsx)(s.li,{children:"docker_cpu_use：Docker 容器的总 CPU 使用率百分比。"}),`
`,(0,i.jsx)(s.li,{children:"docker_memory_use：Docker 容器使用的总内存。"}),`
`,(0,i.jsxs)(s.li,{children:[`对于每个检测到的 RAID，将创建以下传感器：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"raid_available：RAID 可用设备的数量。"}),`
`,(0,i.jsx)(s.li,{children:"raid_used：RAID 已使用设备的数量。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`对于每个检测到的网络接口，将创建以下传感器：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"network_rx：自上次更新以来接收数据的平均速率，单位为每秒兆比特。"}),`
`,(0,i.jsx)(s.li,{children:"network_tx：自上次更新以来发送数据的平均速率，单位为每秒兆比特。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`对于每个检测到的 GPU（显卡），将创建以下传感器：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"memory_use：已用可用 VRAM 的百分比。"}),`
`,(0,i.jsx)(s.li,{children:"processor_use：GPU 处理器的负载百分比。"}),`
`,(0,i.jsx)(s.li,{children:"temperature：GPU 报告的温度，单位为摄氏度。"}),`
`,(0,i.jsx)(s.li,{children:"fan_speed：GPU 风扇的转速百分比。"}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.li,{children:"uptime：服务器运行时间。"}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["并非所有平台都能提供所有指标。例如，GPU 传感器需要安装 py3nvml Python 包，CPU 温度传感器需要在 Ubuntu 中安装并配置 ",(0,i.jsx)(s.code,{children:"lmsensors"}),"，并且在其他平台上可能完全不可用。"]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(c,{...e})}):c(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fglances.md"]={toc:[{id:"设置",text:"设置",depth:2},{id:"配置",text:"配置",depth:2},{id:"集成实体",text:"集成实体",depth:2}],title:"Glances",headingTitle:"Glances",frontmatter:{title:"Glances",ha_release:"0.7.3",ha_domain:"glances",ha_integration_type:"service",ha_category:["Monitoring"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@engrbm87"],ha_platforms:["diagnostics","sensor"],description:"将 Glances 传感器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Glances 传感器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);