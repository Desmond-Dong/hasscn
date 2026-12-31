"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["su"],{PL(s,e,r){r.N(e);var i=r.r("X1"),n=r.r("l"),t=r.r("A");function l(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"system-monitor",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#system-monitor",children:"#"}),"System monitor"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"System monitor"}),"（系统监控）集成 允许您监控运行 Home Assistant 的主机上的磁盘使用情况、内存使用情况、网络使用情况、CPU 使用情况以及正在运行的进程。"]}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 System monitor integration 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=systemmonitor",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["转到 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[`在右下角，选择
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=systemmonitor",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"System monitor"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"传感器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsxs)(t.P,{type:"note",title:"Note",children:[(0,i.jsxs)(e.p,{children:[`
所有实体（entity）默认都是禁用的，您需要`,(0,i.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"启用实体"}),"才能使用它们。"]}),(0,i.jsx)(e.p,{children:"所有传感器也被标记为诊断类，不会自动添加到自动仪表盘中。"})]}),`
`,(0,i.jsxs)(e.h3,{id:"磁盘",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#磁盘",children:"#"}),"磁盘"]}),`
`,(0,i.jsx)(e.p,{children:"每个发现的磁盘/挂载点都会创建一个传感器"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Disk free"}),"：磁盘上的可用空间量"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Disk use"}),"：磁盘上的已用空间量"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Disk usage (%)"}),"：磁盘空间使用百分比"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"网络",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#网络",children:"#"}),"网络"]}),`
`,(0,i.jsx)(e.p,{children:"每个发现的网络接口都会创建一个传感器"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"IPv4 address"}),"：分配给网络接口的 IPv4 地址"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"IPv6 address"}),"：分配给网络接口的 IPv6 地址"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Network in"}),"：网络接口接收的数据总量（MiB）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Network out"}),"：网络接口发送的数据总量（MiB）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Packets in"}),"：网络接口接收的数据包数量"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Packets out"}),"：网络接口发送的数据包数量"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Network throughput in"}),"：当前入站网络速度（MB/s）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Network throughput out"}),"：当前出站网络速度（MB/s）"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"压力失速信息psi",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#压力失速信息psi",children:"#"}),"压力失速信息（PSI）"]}),`
`,(0,i.jsx)(e.p,{children:`PSI 可以告诉您系统是否受限于 CPU、内存或 IO。
与内存利用率不同，PSI 实际上可以告诉您系统是否内存不足。`}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"some"}),` 行表示在给定资源上至少有部分任务失速的时间占比。
`,(0,i.jsx)(e.code,{children:"full"}),` 行表示在给定资源上所有非空闲任务同时失速的时间占比。
在这种状态下，CPU 周期实际上被浪费了，长时间处于这种状态的工作负载被认为是颠簸（thrashing）。
这对性能有严重影响，因此将这种情况与部分任务失速但 CPU 仍在做有效工作的状态区分开来是很有用的。
因此，处于失速状态这一子集的时间会被单独跟踪，并在 `,(0,i.jsx)(e.code,{children:"full"})," 平均值中导出。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"内存压力 Some/Full 10秒、60秒、300秒平均值（%）"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"内存压力 Some/Full 总计（累计微秒）"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"IO 压力 Some/Full 10秒、60秒、300秒平均值（%）"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"IO 压力 Some/Full 总计（累计微秒）"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"CPU 压力 Some 10秒、60秒、300秒平均值（%）"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"CPU 压力 Some 总计（累计微秒）"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://docs.kernel.org/accounting/psi.html",rel:"noopener noreferrer",target:"_blank",children:"https://docs.kernel.org/accounting/psi.html"})}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://facebookmicrosites.github.io/psi/docs/overview",rel:"noopener noreferrer",target:"_blank",children:"https://facebookmicrosites.github.io/psi/docs/overview"})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"其他",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他",children:"#"}),"其他"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Battery"}),"：剩余电池电量百分比"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Battery empty"}),"：未接电源时电池耗尽的预计时间"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Charging"}),"：电池正在充电（二进制传感器）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Fan speed"}),"：内置风扇转速"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Load (1 min)"}),"：过去 1 分钟的系统平均负载"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Load (5 min)"}),"：过去 5 分钟的系统平均负载"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Load (15 min)"}),"：过去 15 分钟的系统平均负载"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Memory free"}),"：可用系统内存量"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Memory use"}),"：已使用的系统内存量"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Memory usage (%)"}),"：系统内存使用百分比"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Processor use"}),"：CPU 使用百分比"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Processor temperature"}),"：处理器当前温度"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Swap free"}),"：可用交换内存量"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Swap use"}),"：已使用的交换内存量"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Swap usage (%)"}),"：交换内存使用百分比"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Uptime"}),"：系统上次启动的日期和时间"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"添加-process-二进制传感器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加-process-二进制传感器",children:"#"}),"添加 ",(0,i.jsx)(e.code,{children:"process"})," 二进制传感器"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"process"})," 二进制传感器需要通过配置项选项进行配置。前往 ",(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})}),"，选择 ",(0,i.jsx)(e.strong,{children:"System Monitor"})," 集成并选择 ",(0,i.jsx)(e.strong,{children:"Configure"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["您可以从预填充的列表（当前正在运行的进程）中选择，或手动输入进程名称，系统将为每个选定的 ",(0,i.jsx)(e.code,{children:"process"})," 创建一个二进制传感器。"]}),`
`,(0,i.jsxs)(e.h2,{id:"磁盘使用情况",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#磁盘使用情况",children:"#"}),"磁盘使用情况"]}),`
`,(0,i.jsx)(t.P,{type:"note",title:"Note",children:(0,i.jsx)(e.p,{children:`
磁盘使用情况传感器不支持监控文件夹/目录大小。它仅针对“磁盘”（更具体地说是 Linux 上的挂载点）。`})}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsxs)(e.strong,{children:["Linux ",(0,i.jsx)(e.code,{children:"df -H"})," 命令的输出示例"]})}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"$"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" df"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -H"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"Filesystem"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      Size"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Used"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" Avail"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" Use%"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" Mounted"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" on"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"/dev/root"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        29G"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"   12G"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"   16G"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  42%"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"devtmpfs"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        805M"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"     0"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  805M"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"   0%"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /dev"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"tmpfs"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"           934M"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"     0"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  934M"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"   0%"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /dev/shm"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"/dev/mmcblk0p1"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  253M"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"   54M"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  199M"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  22%"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /boot"})]}),`
`,(0,i.jsx)(e.span,{className:"line"})]})})}),`
`,(0,i.jsxs)(e.h2,{id:"处理器温度",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#处理器温度",children:"#"}),"处理器温度"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"如果没有可用的硬件传感器数据（例如，因为该集成运行在虚拟化环境中），则不会创建该传感器实体。"}),`
`,(0,i.jsx)(e.li,{children:"测量单位（摄氏度与华氏度）将根据系统配置进行选择。"}),`
`,(0,i.jsx)(e.li,{children:"只读取第一个与处理器相关的硬件传感器，也就是说，无法获取各个核心的温度（即使硬件传感器提供了该级别的详细信息）。"}),`
`]})]})}function o(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(l,{...s})}):l(s)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fsystemmonitor.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"磁盘",text:"磁盘",depth:3},{id:"网络",text:"网络",depth:3},{id:"压力失速信息psi",text:"压力失速信息（PSI）",depth:3},{id:"其他",text:"其他",depth:3},{id:"添加-process-二进制传感器",text:"添加 `process` 二进制传感器",depth:2},{id:"磁盘使用情况",text:"磁盘使用情况",depth:2},{id:"处理器温度",text:"处理器温度",depth:2}],title:"System monitor",headingTitle:"System monitor",frontmatter:{title:"System monitor",ha_release:"pre 0.7",ha_domain:"systemmonitor",ha_category:["Monitoring"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@gjohansson-ST"],ha_platforms:["binary_sensor","diagnostics","sensor"],description:"关于如何监控 Home Assistant 主机的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何监控 Home Assistant 主机的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:o})}}]);