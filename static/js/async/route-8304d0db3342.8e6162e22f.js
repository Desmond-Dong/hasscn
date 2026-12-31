"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["cgg"],{gF(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),d=r.r("A");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"system-bridge",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#system-bridge",children:"#"}),"System Bridge"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"https://system-bridge.timmo.dev",rel:"noopener noreferrer",target:"_blank",children:"System Bridge"})," 是一个运行在本地计算机上的应用程序，通过其 API/WebSocket 共享系统信息。你还可以向设备发送命令，例如打开 URL 或发送键盘按键。"]}),`
`,(0,i.jsxs)(s.h2,{id:"使用场景",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"关注你的计算机"}),"：在仪表盘上查看 CPU、内存、磁盘、GPU、网络和电池使用情况，并在磁盘将满或电池电量不足时收到通知。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"围绕计算机进行自动化"}),"：在计算机锁定时调暗灯光，或对摄像头正在使用做出反应。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"从 Home Assistant 控制计算机"}),"：锁定、睡眠或关闭计算机，关闭其显示器，控制其媒体，或在其上打开 URL。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"向桌面发送通知"}),"：在计算机上显示带按钮和声音的通知，例如有人按门铃时。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsxs)(s.p,{children:["该集成适用于任何运行 ",(0,i.jsx)(s.a,{href:"https://system-bridge.timmo.dev",rel:"noopener noreferrer",target:"_blank",children:"System Bridge"})," 5.28.6 或更高版本的计算机。System Bridge 提供 Linux 和 Windows 安装包。macOS 未获得官方支持，但你可以从源代码构建 System Bridge 以在其上运行。某些功能取决于操作系统；请参阅",(0,i.jsx)(s.a,{href:"#known-limitations",children:"已知限制"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.h3,{id:"版本",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#版本",children:"#"}),"版本"]}),`
`,(0,i.jsx)(s.p,{children:"此集成需要 System Bridge 5.28.6 或更高版本。不支持旧版本。"}),`
`,(0,i.jsxs)(s.h3,{id:"密钥或配对码",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#密钥或配对码",children:"#"}),"密钥或配对码"]}),`
`,(0,i.jsxs)(s.p,{children:["Home Assistant 使用自己的密钥登录 System Bridge。要进行设置，你需要来自计算机的密钥或配对码。在该计算机上打开 System Bridge ",(0,i.jsx)(s.a,{href:"https://system-bridge.timmo.dev/using/web-client/",rel:"noopener noreferrer",target:"_blank",children:"Web 客户端"}),"，前往 ",(0,i.jsx)(s.strong,{children:"Settings"})," > ",(0,i.jsx)(s.strong,{children:"Devices"}),"，或在该处运行 ",(0,i.jsx)(s.code,{children:'system-bridge client key create "Home Assistant"'}),"。配对码只能使用一次，有效期为 5 分钟，Home Assistant 会用它换取自己的密钥。"]}),`
`,(0,i.jsx)(s.p,{children:"如果你在引入密钥之前使用 System Bridge 令牌设置了集成，Home Assistant 会在下次连接时用该令牌换取自己的密钥。你无需执行任何操作。"}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 System Bridge device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=system_bridge",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=system_bridge",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"System Bridge"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Host"})}),"：运行 System Bridge 的计算机的主机名或 IP 地址。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Port"})}),"：System Bridge 监听的端口。默认值为 ",(0,i.jsx)(s.code,{children:"9170"}),"，你可以在计算机上通过 ",(0,i.jsx)(s.code,{children:"SYSTEM_BRIDGE_PORT"})," 环境变量进行更改。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Key or pairing code"})}),"：来自 System Bridge Web 客户端中 ",(0,i.jsx)(s.strong,{children:"Settings"})," > ",(0,i.jsx)(s.strong,{children:"Devices"})," 的密钥或配对码。你也可以粘贴配对码附带的链接。重新配对会替换 Home Assistant 的密钥，而不是添加另一个。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["Home Assistant 会发现网络上运行 System Bridge 的计算机。发现的计算机会显示在 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 下，你只需输入密钥或配对码。"]}),`
`,(0,i.jsxs)(s.h2,{id:"二进制传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,i.jsx)(s.p,{children:"此集成提供以下二进制传感器："}),`

































`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"名称"}),(0,i.jsx)(s.th,{children:"描述"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"AC Power"}),(0,i.jsx)(s.td,{children:"设备是否使用交流电源"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Battery Is Charging"}),(0,i.jsx)(s.td,{children:"电池是否正在充电"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Camera In Use"}),(0,i.jsx)(s.td,{children:"摄像头/网络摄像头是否正在使用"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Session lock"}),(0,i.jsx)(s.td,{children:"用户会话是已锁定还是已解锁"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Pending Reboot"}),(0,i.jsx)(s.td,{children:"是否有待处理的重启"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"New Version Available"}),(0,i.jsx)(s.td,{children:"是否有新版本可用"})]})]})]}),`
`,(0,i.jsxs)(s.h2,{id:"传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsx)(s.p,{children:"此集成提供以下传感器："}),`









































































































































`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"名称"}),(0,i.jsx)(s.th,{children:"描述"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Battery"}),(0,i.jsx)(s.td,{children:"设备的电池电量"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Battery State"}),(0,i.jsx)(s.td,{children:"电池的充电状态"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Battery Time Remaining"}),(0,i.jsx)(s.td,{children:"电池预计耗尽的时间"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Boot Time"}),(0,i.jsx)(s.td,{children:"设备开机时间"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"CPU Package Power"}),(0,i.jsx)(s.td,{children:"整个 CPU 封装的功耗（瓦）"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"CPU Speed"}),(0,i.jsx)(s.td,{children:"当前 CPU 速度"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Disk Read Rate"}),(0,i.jsx)(s.td,{children:"所有磁盘的总读取速率"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Disk Write Rate"}),(0,i.jsx)(s.td,{children:"所有磁盘的总写入速率"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Displays Connected"}),(0,i.jsx)(s.td,{children:"已连接的显示器数量"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Display Resolution X"}),(0,i.jsx)(s.td,{children:"显示器分辨率（横向）"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Display Resolution Y"}),(0,i.jsx)(s.td,{children:"显示器分辨率（纵向）"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Display Refresh Rate"}),(0,i.jsx)(s.td,{children:"显示器刷新率"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Filesystem(s)"}),(0,i.jsx)(s.td,{children:"每个驱动器号/文件系统挂载点使用的空间"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"GPU Memory Free"}),(0,i.jsx)(s.td,{children:"GPU 空闲显存（GB）"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"GPU Usage %"}),(0,i.jsx)(s.td,{children:"GPU 使用率百分比"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Idle Time"}),(0,i.jsx)(s.td,{children:"距用户上次键盘或鼠标输入的时间"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Kernel"}),(0,i.jsx)(s.td,{children:"内核的版本信息"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Latest Version"}),(0,i.jsx)(s.td,{children:"System Bridge 最新版本"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Load"}),(0,i.jsx)(s.td,{children:"系统负载百分比"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Load Average (1 min)"}),(0,i.jsx)(s.td,{children:"1 分钟内的平均负载"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Power Usage"}),(0,i.jsx)(s.td,{children:"功耗（瓦）（如果可用）"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Memory Free"}),(0,i.jsx)(s.td,{children:"空闲内存（RAM）（GB）"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Memory Used"}),(0,i.jsx)(s.td,{children:"已用内存（RAM）（GB）"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Memory Usage"}),(0,i.jsx)(s.td,{children:"内存（RAM）使用百分比"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Network Download Rate"}),(0,i.jsx)(s.td,{children:"System Bridge 报告的设备总下载速率"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Network Upload Rate"}),(0,i.jsx)(s.td,{children:"System Bridge 报告的设备总上传速率"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Interface SSID"}),(0,i.jsx)(s.td,{children:"无线接口连接的 Wi-Fi 网络"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Interface Signal Strength"}),(0,i.jsx)(s.td,{children:"无线接口的 Wi-Fi 信号强度（dBm）"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Operating System"}),(0,i.jsx)(s.td,{children:"操作系统的版本信息"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Processes"}),(0,i.jsx)(s.td,{children:"显示系统上的进程数量"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Swap Usage"}),(0,i.jsx)(s.td,{children:"交换分区使用百分比"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Version"}),(0,i.jsx)(s.td,{children:"System Bridge 版本"})]})]})]}),`
`,(0,i.jsx)(s.p,{children:"以下传感器也可用，但默认未启用："}),`





















































































































`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"名称"}),(0,i.jsx)(s.th,{children:"描述"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Battery Power"}),(0,i.jsx)(s.td,{children:"电池功耗（瓦）"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Battery Voltage"}),(0,i.jsx)(s.td,{children:"电池电压（伏）"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"CPU Core Power"}),(0,i.jsx)(s.td,{children:"每个 CPU 核心的功耗（瓦）"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"CPU Temperature"}),(0,i.jsx)(s.td,{children:"CPU 的当前温度"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"CPU Voltage"}),(0,i.jsx)(s.td,{children:"CPU 的当前电压"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Per-disk Read Rate"}),(0,i.jsx)(s.td,{children:"每个磁盘的读取速率"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Per-disk Write Rate"}),(0,i.jsx)(s.td,{children:"每个磁盘的写入速率"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"GPU Core Clock Speed"}),(0,i.jsx)(s.td,{children:"GPU 核心时钟速度（MHz）"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"GPU Decoder Usage"}),(0,i.jsx)(s.td,{children:"GPU 视频解码器使用率百分比"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"GPU Encoder Usage"}),(0,i.jsx)(s.td,{children:"GPU 视频编码器使用率百分比"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"GPU Memory Clock Speed"}),(0,i.jsx)(s.td,{children:"GPU 显存时钟速度（MHz）"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"GPU Fan Speed"}),(0,i.jsx)(s.td,{children:"GPU 风扇转速（RPM）"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"GPU Fan Speed Percentage"}),(0,i.jsx)(s.td,{children:"GPU 风扇转速百分比"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"GPU Memory Total"}),(0,i.jsx)(s.td,{children:"GPU 总显存"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"GPU Memory Used"}),(0,i.jsx)(s.td,{children:"GPU 已用显存（GB）"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"GPU Memory Usage"}),(0,i.jsx)(s.td,{children:"GPU 显存使用百分比"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"GPU Performance State"}),(0,i.jsxs)(s.td,{children:["GPU 性能状态，例如 ",(0,i.jsx)(s.code,{children:"P0"})]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"GPU Power Limit"}),(0,i.jsx)(s.td,{children:"GPU 功耗限制（瓦）"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"GPU Power Usage"}),(0,i.jsx)(s.td,{children:"GPU 功耗"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"GPU Temperature"}),(0,i.jsx)(s.td,{children:"GPU 的当前温度"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Interface Download Rate"}),(0,i.jsx)(s.td,{children:"每个网络接口的下载速率"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Interface Upload Rate"}),(0,i.jsx)(s.td,{children:"每个网络接口的上传速率"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Interface Link Rate"}),(0,i.jsx)(s.td,{children:"无线接口的 Wi-Fi 链路速率（Mbps）"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Load CPU"}),(0,i.jsx)(s.td,{children:"每个 CPU 核心的负载百分比"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Load Average (5 min)"}),(0,i.jsx)(s.td,{children:"5 分钟内的平均负载"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Load Average (15 min)"}),(0,i.jsx)(s.td,{children:"15 分钟内的平均负载"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Swap Used"}),(0,i.jsx)(s.td,{children:"已用交换分区（GB）"})]})]})]}),`
`,(0,i.jsx)(s.p,{children:"平均负载传感器仅添加到报告平均负载的设备上。"}),`
`,(0,i.jsxs)(s.p,{children:["按核心划分的 CPU 传感器以核心命名，例如 ",(0,i.jsx)(s.code,{children:"Load CPU 0"})," 和 ",(0,i.jsx)(s.code,{children:"CPU core 0 power"}),"。在不报告 CPU 功耗的设备上，CPU 功耗传感器显示为未知。"]}),`
`,(0,i.jsx)(s.p,{children:"并非每个 GPU 都会报告每个数值。System Bridge 无法为某个 GPU 读取的 GPU 传感器（例如某些集成显卡上的编码器和解码器使用率）显示为未知。"}),`
`,(0,i.jsxs)(s.p,{children:["网络接口传感器以接口命名，例如 ",(0,i.jsx)(s.code,{children:"eth0 download rate"}),"。下载和上传速率传感器默认显示 Mbit/s，你可以在实体设置中更改单位。回环接口被排除在外，稍后出现的接口（例如 USB 网络适配器）的传感器会在其首次出现时添加。当接口未连接时，Wi-Fi 传感器显示为未知，并且在 macOS 上不可用。"]}),`
`,(0,i.jsxs)(s.p,{children:["按磁盘划分的传感器以磁盘命名，例如 ",(0,i.jsx)(s.code,{children:"/dev/sda1 read rate"}),"。它们仅针对报告读取和写入活动的磁盘添加，稍后出现的磁盘（例如 USB 驱动器）会在其首次出现时获得其传感器。"]}),`
`,(0,i.jsxs)(s.p,{children:["System Bridge 发现的每块电池，包括连接设备中的电池（例如无线鼠标或耳机），也会获得以其型号命名的电量和状态传感器，例如 ",(0,i.jsx)(s.code,{children:"PRO X SUPERLIGHT 2c battery"}),"。对于已连接的设备，它们是启用的；对于设备自身的电池，默认是禁用的，因为上面的电池传感器已经涵盖了它们。稍后出现的电池（例如耳机被打开）的传感器会在其首次出现时添加。AC Power 二进制传感器仅添加到报告它的设备上，因此台式机不会获得该传感器。"]}),`
`,(0,i.jsxs)(s.h2,{id:"显示器控制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#显示器控制",children:"#"}),"显示器控制"]}),`
`,(0,i.jsxs)(s.p,{children:["每个报告亮度的显示器都会获得一个 ",(0,i.jsx)(s.code,{children:"Display YOUR_DISPLAY_ID brightness"})," 数字实体，用于将其亮度设置为 0 到 100%。每个报告电源状态的显示器都会获得一个 ",(0,i.jsx)(s.code,{children:"Display YOUR_DISPLAY_ID power"})," 开关实体，用于打开或关闭它。当显示器处于待机、挂起或关闭状态时，开关显示为关闭。稍后连接的显示器会在其首次报告这些值时获得其实体。不报告这两个值的显示器不会获得这些实体。"]}),`
`,(0,i.jsx)(s.p,{children:"亮度在内置屏幕上通过背光设置，在外接显示器上通过显示数据通道命令接口（DDC/CI）设置。电源通过 DDC/CI 设置。在带有 Hyprland 的 Linux 上，不支持 DDC/CI 的屏幕通过 Hyprland 打开和关闭。"}),`
`,(0,i.jsxs)(s.h2,{id:"电源按钮",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电源按钮",children:"#"}),"电源按钮"]}),`
`,(0,i.jsxs)(s.p,{children:["该集成为每个电源命令提供一个按钮：",(0,i.jsx)(s.strong,{children:"Sleep"}),"、",(0,i.jsx)(s.strong,{children:"Hibernate"}),"、",(0,i.jsx)(s.strong,{children:"Restart"}),"、",(0,i.jsx)(s.strong,{children:"Shut down"}),"、",(0,i.jsx)(s.strong,{children:"Lock"})," 和 ",(0,i.jsx)(s.strong,{children:"Log out"}),"。按下其中一个会立即将命令发送到设备，无需确认，因此请为使用它们的任何仪表盘按钮添加确认。如果 System Bridge 为某个命令报告错误，按下按钮会显示该错误。"]}),`
`,(0,i.jsxs)(s.p,{children:["这些按钮与 ",(0,i.jsx)(s.a,{href:"/home-assistant/actions/system_bridge.power_command/index.html",children:(0,i.jsx)(s.code,{children:"system_bridge.power_command"})})," 动作的功能相同，并且更容易添加到仪表盘或自动化中。"]}),`
`,(0,i.jsxs)(s.h2,{id:"命令按钮",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#命令按钮",children:"#"}),"命令按钮"]}),`
`,(0,i.jsxs)(s.p,{children:["设备",(0,i.jsx)(s.a,{href:"https://system-bridge.timmo.dev/features/commands/",rel:"noopener noreferrer",target:"_blank",children:"命令允许列表"}),"中的每个命令都会获得一个以其命名的按钮。在 System Bridge 中添加、重命名或删除命令会立即添加、重命名或删除其按钮。"]}),`
`,(0,i.jsxs)(s.p,{children:["按下按钮会在设备上运行该命令并等待其完成。如果命令无法运行、以 ",(0,i.jsx)(s.code,{children:"0"})," 以外的代码退出，或在几秒钟内未完成，按下按钮会显示错误。耗时较长的命令会继续在设备上运行。"]}),`
`,(0,i.jsx)(s.p,{children:"任何能在 Home Assistant 中按下按钮的人都可以运行该命令，因此只将你愿意从 Home Assistant 运行的命令添加到允许列表中。"}),`
`,(0,i.jsxs)(s.h2,{id:"电源控制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电源控制",children:"#"}),"电源控制"]}),`
`,(0,i.jsxs)(s.p,{children:["在带有 power-profiles-daemon 的 Linux 上，",(0,i.jsx)(s.strong,{children:"Power profile"})," 选择实体会显示当前活动的电源配置文件，例如 ",(0,i.jsx)(s.strong,{children:"Balanced"}),"、",(0,i.jsx)(s.strong,{children:"Performance"})," 或 ",(0,i.jsx)(s.strong,{children:"Power saver"}),"，并可切换到其他配置文件。仅列出设备支持的配置文件。"]}),`
`,(0,i.jsxs)(s.p,{children:["在 Linux 上，",(0,i.jsx)(s.strong,{children:"Keep awake"})," 开关实体会阻止设备进入空闲状态，因此它不会因空闲而锁定、黑屏或睡眠。将其关闭可让设备再次进入空闲。在 Omarchy 上，这与栏中的保持唤醒开关相同。"]}),`
`,(0,i.jsx)(s.p,{children:"每个实体都会在设备首次报告它时添加，因此不支持电源配置文件或保持唤醒的设备不会获得它们。这些功能需要 System Bridge 5.20.0 或更高版本。"}),`
`,(0,i.jsxs)(s.h2,{id:"媒体播放器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体播放器",children:"#"}),"媒体播放器"]}),`
`,(0,i.jsx)(s.p,{children:"该集成为设备上当前播放的媒体提供一个媒体播放器。它显示 System Bridge 报告的标题、艺术家、专辑、进度和其他详细信息，你可以播放、暂停、停止和跳过曲目。如果 System Bridge 报告媒体的封面图（例如专辑封面），媒体播放器也会显示它。这适用于图像的网址，以及 GIF、JPEG、PNG 或 WebP 格式的图像。"}),`
`,(0,i.jsx)(s.p,{children:"你还能控制什么取决于操作系统："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Linux"}),"：使用 System Bridge 5.20.0 或更高版本，当播放器支持时，你还可以快进/快退、设置音量，以及打开或关闭随机播放和循环播放。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Windows"}),"：随机播放和循环播放会显示，但无法更改。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"macOS"}),"：仅提供播放、暂停和停止。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["当多个应用程序正在播放时，媒体播放器会跟随正在播放的那个，否则跟随第一个已暂停的。使用 System Bridge 5.23.0 或更高版本，其源列表包含它能看到的所有播放器：选择一个以显示和控制该播放器，或选择 ",(0,i.jsx)(s.code,{children:"Automatic"})," 以恢复跟随正在播放的那个。Home Assistant 重启时，该选择会重置。"]}),`
`,(0,i.jsxs)(s.h3,{id:"音频设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#音频设备",children:"#"}),"音频设备"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"Audio"})," 媒体播放器设置系统默认输出的音量并将其静音，因此它代表的是系统音量。当你切换输出时它会跟随默认输出，这使它成为自动化中使用的首选。它的音源列表包含你的输出设备：选择其中一个即可将其设为默认。主媒体播放器上的音量是正在播放的应用自身的音量，而不是系统音量。"]}),`
`,(0,i.jsxs)(s.p,{children:["每个音频输出设备（如扬声器或耳机）也会有一个以它命名的媒体播放器，例如 ",(0,i.jsx)(s.code,{children:"Speakers output"}),"，用于设置其音量并将其静音。"]}),`
`,(0,i.jsxs)(s.p,{children:["每个音频输入设备（如麦克风）会有一个 ",(0,i.jsx)(s.code,{children:"Microphone input volume"})," 数字实体，用于将其音量设置为 0 到 100%，以及一个 ",(0,i.jsx)(s.code,{children:"Microphone input mute"})," 开关实体，用于将其静音。只有当 System Bridge 报告了输入设备的音量或静音状态后，它才会获得这些实体。",(0,i.jsx)(s.code,{children:"Audio input"})," 选择实体用于选择默认输入设备。"]}),`
`,(0,i.jsx)(s.p,{children:"之后连接的音频设备（如 USB 耳机）会在首次出现时获得其实体，并在断开连接时变为不可用。"}),`
`,(0,i.jsxs)(s.p,{children:["音频设备需要 System Bridge 5.16.0 或更高版本，且仅支持 Linux 或 Windows。在 Linux 上，还需要支持 JSON 的 ",(0,i.jsx)(s.code,{children:"pactl"}),"（PulseAudio 16 或更高版本），并使用 PulseAudio 或带有 ",(0,i.jsx)(s.code,{children:"pipewire-pulse"})," 的 PipeWire。"]}),`
`,(0,i.jsxs)(s.h2,{id:"媒体源",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体源",children:"#"}),"媒体源"]}),`
`,(0,i.jsx)(s.p,{children:"此集成可作为媒体源，与媒体浏览器集成一起使用。你可以浏览并查看系统中的媒体，并在媒体播放器（如你的网页浏览器和其他受支持的媒体播放器）中播放。"}),`
`,(0,i.jsxs)(s.h2,{id:"更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新",children:"#"}),"更新"]}),`
`,(0,i.jsx)(s.p,{children:"该集成提供了一个更新组件，当应用程序有新版本可用时会通知你。"}),`
`,(0,i.jsxs)(s.h2,{id:"通知器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通知器",children:"#"}),"通知器"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"System Bridge"})," 集成 会为每台计算机添加一个 notify 实体。要发送普通通知，请使用 ",(0,i.jsx)(s.code,{children:"notify.send_message"})," 动作。有关更多通知选项，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/actions/system_bridge.send_message/index.html",children:"发送消息"}),"。要关闭通知，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/actions/system_bridge.dismiss_message/index.html",children:"关闭消息"}),"。有关在自动化中使用通知器的更多说明，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/getting-started/automation/index.html",children:"自动化入门页面"}),"。"]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: notify.send_message"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: notify.my_computer"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    title: "Reminder"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    message: "Have you considered frogs?"'})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"通知事件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通知事件",children:"#"}),"通知事件"]}),`
`,(0,i.jsxs)(s.p,{children:["使用 System Bridge 5.20.0 或更高版本时，每台计算机都有一个通知 事件 实体，例如 ",(0,i.jsx)(s.code,{children:"event.my_computer_notification"}),"。当 Home Assistant 发送的通知在计算机上被点击或关闭时会触发该事件；使用 System Bridge 5.27.0 或更高版本时，当 System Bridge 从任何地方发送通知时也会触发。"]}),`

























`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"事件类型"}),(0,i.jsx)(s.th,{children:"属性"}),(0,i.jsx)(s.th,{children:"时机"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"sent"})}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.code,{children:"notification_id"}),"、",(0,i.jsx)(s.code,{children:"title"}),"、",(0,i.jsx)(s.code,{children:"message"}),"、",(0,i.jsx)(s.code,{children:"buttons"})]}),(0,i.jsxs)(s.td,{children:["System Bridge 发送了一条通知，来自 Home Assistant 或其他应用。",(0,i.jsx)(s.code,{children:"buttons"})," 列出了每个按钮的 ",(0,i.jsx)(s.code,{children:"id"})," 和 ",(0,i.jsx)(s.code,{children:"label"}),"。"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"clicked"})}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.code,{children:"notification_id"}),"、",(0,i.jsx)(s.code,{children:"action"})]}),(0,i.jsxs)(s.td,{children:["通知或其某个按钮被点击。",(0,i.jsx)(s.code,{children:"action"})," 是按钮的 ",(0,i.jsx)(s.code,{children:"id"}),"，如果是通知本身则为 ",(0,i.jsx)(s.code,{children:"default"}),"。"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"closed"})}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.code,{children:"notification_id"}),"、",(0,i.jsx)(s.code,{children:"reason"})]}),(0,i.jsxs)(s.td,{children:["通知在没有点击的情况下关闭。",(0,i.jsx)(s.code,{children:"reason"})," 为 ",(0,i.jsx)(s.code,{children:"expired"}),"、",(0,i.jsx)(s.code,{children:"dismissed"})," 或 ",(0,i.jsx)(s.code,{children:"closed"}),"。"]})]})]})]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"notification_id"})," 对于关于同一条通知的所有事件都是相同的，并且与 ",(0,i.jsx)(s.code,{children:"system_bridge.send_message"})," 返回的 ",(0,i.jsx)(s.code,{children:"id"})," 匹配，因此你可以跟踪一条通知从 ",(0,i.jsx)(s.code,{children:"sent"})," 到被点击或关闭的全过程。Linux 会报告点击和关闭，Windows 仅报告点击，macOS 两者都不报告。"]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: event.my_computer_notification"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      not_from: unavailable"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: state"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: event.my_computer_notification"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      attribute: event_type"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      state: clicked"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: template"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      value_template: \"{{ trigger.to_state.attributes.action == 'unlock' }}\""})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: lock.unlock"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: lock.front_door"})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"动作列表",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(s.p,{children:"System Bridge 通过 WebSocket 连接在数据变化时将其发送到 Home Assistant。如果 30 秒内没有数据到达，Home Assistant 会检查连接是否仍然打开，如果没有则重新连接。"}),`
`,(0,i.jsx)(s.p,{children:"使用 System Bridge 5.24.0 及更高版本时，计算机会在进入睡眠或关机之前告知 Home Assistant，因此其实体会立即变为不可用。Home Assistant 会在计算机不可用时记录一次日志，并在其恢复时再记录一次。"}),`
`,(0,i.jsx)(s.p,{children:"当无法连接到计算机时，Home Assistant 会在 30 秒后尝试重新连接，之后每次失败后的等待时间翻倍，最长为 2 分钟。一旦重新连接，实体会再次更新。"}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"macOS 上不支持显示亮度控制和电源控制。"}),`
`,(0,i.jsx)(s.li,{children:"显示器可以报告其亮度或电源状态，但不支持对其进行更改。在这种情况下，动作会失败并显示来自 System Bridge 的错误消息。"}),`
`,(0,i.jsx)(s.li,{children:"某些显示器在关闭时会停止响应 DDC/CI，因此无法从 Home Assistant 重新打开它们。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"system-bridge-自动化示例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#system-bridge-自动化示例",children:"#"}),"System Bridge 自动化示例"]}),`
`,(0,i.jsx)(d.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(s.kbd,{children:"Cmd"}),"+",(0,i.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(s.h3,{id:"自动化离开家时锁定计算机",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化离开家时锁定计算机",children:"#"}),"自动化：离开家时锁定计算机"]}),`
`,(0,i.jsxs)(s.p,{children:["此自动化会在所有人都离开家时锁定计算机。将 ",(0,i.jsx)(s.code,{children:"button.my_computer_lock"})," 替换为你计算机的 ",(0,i.jsx)(s.strong,{children:"Lock"})," 按钮。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"触发器"}),`：区域占用已清空
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"区域"}),"：Home（",(0,i.jsx)(s.code,{children:"zone.home"}),"）"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"动作"}),`：按下按钮
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"目标"}),"：计算机锁定（",(0,i.jsx)(s.code,{children:"button.my_computer_lock"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"离开家时锁定计算机的 YAML 示例"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Lock the computer when leaving home"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: zone.occupancy_cleared"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      options:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        zone: zone.home"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: button.press"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: button.my_computer_lock"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"自动化磁盘快满时通知",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化磁盘快满时通知",children:"#"}),"自动化：磁盘快满时通知"]}),`
`,(0,i.jsxs)(s.p,{children:["此自动化会在计算机上的磁盘使用率超过 90% 时向你的手机发送通知。将 ",(0,i.jsx)(s.code,{children:"sensor.my_computer_c_space_used"})," 替换为该磁盘的已用空间传感器。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"触发器"}),`：数值状态超过阈值
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"实体"}),"：C: 盘已用空间（",(0,i.jsx)(s.code,{children:"sensor.my_computer_c_space_used"}),"）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"高于"}),"：",(0,i.jsx)(s.code,{children:"90"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"动作"}),`：发送通知消息
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"目标"}),"：我的手机（",(0,i.jsx)(s.code,{children:"notify.my_phone"}),"）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"标题"}),"：",(0,i.jsx)(s.code,{children:"Disk nearly full"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"消息"}),"：你计算机上的 C: 盘使用率已超过 90%。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"磁盘快满时发送通知的 YAML 示例"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Computer disk nearly full"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.my_computer_c_space_used"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      above: 90"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_phone"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        title: "Disk nearly full"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "The C: drive on your computer is more than 90% full."'})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"自动化门铃响时在计算机上显示通知",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化门铃响时在计算机上显示通知",children:"#"}),"自动化：门铃响时在计算机上显示通知"]}),`
`,(0,i.jsxs)(s.p,{children:["此自动化会在有人按门铃时在计算机上显示通知。将 ",(0,i.jsx)(s.code,{children:"event.front_door_doorbell"})," 替换为你门铃的事件实体，将 ",(0,i.jsx)(s.code,{children:"notify.my_computer"})," 替换为你计算机的 notify 实体。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"触发器"}),`：门铃已响
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"目标"}),"：前门门铃（",(0,i.jsx)(s.code,{children:"event.front_door_doorbell"}),"）"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"动作"}),`：发送通知消息
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"目标"}),"：我的计算机（",(0,i.jsx)(s.code,{children:"notify.my_computer"}),"）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"标题"}),"：",(0,i.jsx)(s.code,{children:"Doorbell"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"消息"}),"：有人在门口。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"门铃响时在计算机上显示通知的 YAML 示例"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Doorbell notification on the computer"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: doorbell.rang"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: event.front_door_doorbell"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_computer"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        title: "Doorbell"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "Someone is at the door."'})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"无法连接到 System Bridge"}),`
`,(0,i.jsxs)(s.h3,{id:"症状设置无法连接或计算机的实体一直不可用",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设置无法连接或计算机的实体一直不可用",children:"#"}),"症状：设置无法连接，或计算机的实体一直不可用"]}),`
`,(0,i.jsxs)(s.h4,{id:"描述",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant 无法连接到你输入的主机和端口上的 System Bridge。计算机在睡眠或关机时其实体也会不可用。这是正常现象，一旦计算机恢复，实体会再次更新。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["检查 System Bridge 是否正在计算机上运行，例如打开其",(0,i.jsx)(s.a,{href:"https://system-bridge.timmo.dev/using/web-client/",rel:"noopener noreferrer",target:"_blank",children:"网页客户端"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["检查主机和端口。从网络上的另一台设备，在浏览器中打开 ",(0,i.jsx)(s.code,{children:"http://YOUR_COMPUTER:9170"}),"（如果你更改了端口，请使用你的端口）。如果 System Bridge 网页客户端能够加载，说明该设备可以连接到计算机。"]}),`
`,(0,i.jsx)(s.li,{children:"检查计算机的防火墙以及 Home Assistant 与计算机之间的任何路由，确保允许在 System Bridge 端口上的传入连接。"}),`
`,(0,i.jsxs)(s.li,{children:["如果计算机通过 DHCP 获取 IP 地址，请为其分配固定地址，或使用其主机名。要更改已添加计算机的主机或端口，请前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，选择 ",(0,i.jsx)(s.strong,{children:"System Bridge"}),"，然后在该计算机条目上选择 ",(0,i.jsx)(s.strong,{children:"Reconfigure"}),"。Home Assistant 发现的计算机其地址会自动更新。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"身份验证失败"}),`
`,(0,i.jsxs)(s.h3,{id:"症状home-assistant-要求你重新进行身份验证",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状home-assistant-要求你重新进行身份验证",children:"#"}),"症状：Home Assistant 要求你重新进行身份验证"]}),`
`,(0,i.jsxs)(s.h4,{id:"描述-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,i.jsxs)(s.p,{children:["System Bridge 不再接受 Home Assistant 的密钥，例如在网页客户端的 ",(0,i.jsx)(s.strong,{children:"Settings"})," > ",(0,i.jsx)(s.strong,{children:"Devices"})," 下删除了密钥之后，或重新安装 System Bridge 之后。"]}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.p,{children:["在 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 下，在通知上选择 ",(0,i.jsx)(s.strong,{children:"Reconfigure"}),"，然后输入新的密钥或配对码。"]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"需要升级 System Bridge"}),`
`,(0,i.jsxs)(s.h3,{id:"症状修复问题显示需要升级-system-bridge",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状修复问题显示需要升级-system-bridge",children:"#"}),'症状：修复问题显示"需要升级 System Bridge"']}),`
`,(0,i.jsxs)(s.h4,{id:"描述-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"计算机运行的 System Bridge 版本低于 5.28.6。在 System Bridge 更新之前，Home Assistant 不会设置该集成。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,i.jsx)(s.p,{children:"在计算机上更新 System Bridge。Home Assistant 会持续重试，并在更新完成后设置该集成。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。移除它不会更改你计算机上的 System Bridge。如果也要停止 System Bridge，请在计算机上将其卸载。"}),`
`,(0,i.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(s.strong,{children:"删除"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"设备"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"集线器"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"服务"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["要确认，请选择",(0,i.jsx)(s.strong,{children:"删除"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(s.strong,{children:"移除"}),"或",(0,i.jsx)(s.strong,{children:"保留"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fsystem_bridge.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"版本",text:"版本",depth:3},{id:"密钥或配对码",text:"密钥或配对码",depth:3},{id:"配置",text:"配置",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"显示器控制",text:"显示器控制",depth:2},{id:"电源按钮",text:"电源按钮",depth:2},{id:"命令按钮",text:"命令按钮",depth:2},{id:"电源控制",text:"电源控制",depth:2},{id:"媒体播放器",text:"媒体播放器",depth:2},{id:"音频设备",text:"音频设备",depth:3},{id:"媒体源",text:"媒体源",depth:2},{id:"更新",text:"更新",depth:2},{id:"通知器",text:"通知器",depth:2},{id:"通知事件",text:"通知事件",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"system-bridge-自动化示例",text:"System Bridge 自动化示例",depth:2},{id:"自动化离开家时锁定计算机",text:"自动化：离开家时锁定计算机",depth:3},{id:"自动化磁盘快满时通知",text:"自动化：磁盘快满时通知",depth:3},{id:"自动化门铃响时在计算机上显示通知",text:"自动化：门铃响时在计算机上显示通知",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"症状设置无法连接或计算机的实体一直不可用",text:"症状：设置无法连接，或计算机的实体一直不可用",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"症状home-assistant-要求你重新进行身份验证",text:"症状：Home Assistant 要求你重新进行身份验证",depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"症状修复问题显示需要升级-system-bridge",text:'症状：修复问题显示"需要升级 System Bridge"',depth:3},{id:"描述-2",text:"描述",depth:4},{id:"解决方法-2",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"System Bridge",headingTitle:"System Bridge",frontmatter:{title:"System Bridge",ha_release:2021.6,ha_domain:"system_bridge",ha_integration_type:"device",ha_category:["Monitoring"],ha_iot_class:"Local Push",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@timmo001"],ha_platforms:["binary_sensor","button","diagnostics","event","media_player","notify","number","select","sensor","switch","update"],description:"如何将 System Bridge 集成集成到 Home Assistant 中。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何将 System Bridge 集成集成到 Home Assistant 中。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:l})}}]);