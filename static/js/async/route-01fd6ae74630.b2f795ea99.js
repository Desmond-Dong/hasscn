"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["vk"],{qi(s,r,n){n.N(r);var i=n.r("X1"),e=n.r("l"),l=n.r("A");function d(s){let r={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...e.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(r.h1,{id:"apc-ups-daemon",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#apc-ups-daemon",children:"#"}),"APC UPS Daemon"]}),`
`,(0,i.jsxs)(r.p,{children:[(0,i.jsx)(r.strong,{children:"APC UPS Daemon"})," 集成 用于在 APC 设备上配置了网络信息服务器（Network Information Server，",(0,i.jsx)(r.a,{href:"http://www.apcupsd.org/",rel:"noopener noreferrer",target:"_blank",children:"apcupsd"}),"）时，与来自 ",(0,i.jsx)(r.a,{href:"www.apc.com",children:"APC"})," 的 UPS 设备集成。使用场景：在 Home Assistant 中设置通知集成后，你可以发送通知。例如，当 UPS 切换到电池供电时，或电池电量过低时。你也可以用它来跟踪 UPS 负载。"]}),`
`,(0,i.jsxs)(r.h2,{id:"支持的设备",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsxs)(r.p,{children:["一般来说，",(0,i.jsx)(r.a,{href:"http://www.apcupsd.org/",rel:"noopener noreferrer",target:"_blank",children:"apcupsd"})," 支持的任何设备也受此集成支持。这包括大多数 APC UPS 型号，例如 Smart-UPS 型号以及 Back-UPS 型号等简单信号型号。"]}),`
`,(0,i.jsxs)(r.h2,{id:"先决条件",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#先决条件",children:"#"}),"先决条件"]}),`
`,(0,i.jsxs)(r.ol,{children:[`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"安装 apcupsd。"}),`
`,(0,i.jsxs)(r.p,{children:["首先，在与 UPS 连接的机器上安装 ",(0,i.jsx)(r.a,{href:"http://www.apcupsd.org/",rel:"noopener noreferrer",target:"_blank",children:"apcupsd"}),`。它可在 Linux、macOS、Windows、BSD、Solaris 等系统上运行。
通常可以通过操作系统的包管理器安装。`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"配置 apcupsd 以允许网络访问。"}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:["打开 ",(0,i.jsx)(r.code,{children:"apcupsd.conf"})," 文件（通常位于 ",(0,i.jsx)(r.code,{children:"/etc/apcupsd/"}),"），并确保其设置为监听网络连接。"]}),`
`,(0,i.jsxs)(r.li,{children:["查找以下行：",(0,i.jsx)(r.code,{children:"NISIP 0.0.0.0"})," 和 ",(0,i.jsx)(r.code,{children:"NISPORT 3551"}),"。"]}),`
`,(0,i.jsx)(r.li,{children:"此设置允许其在端口 3551 上接受所有网络接口的连接。"}),`
`,(0,i.jsx)(r.li,{children:"如果愿意，也可以将其设置为 Home Assistant 可访问的特定 IP 地址和端口。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"启动 apcupsd 服务。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"配置",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(r.p,{children:"要将 APC UPS Daemon device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=apcupsd",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(r.details,{children:[`
`,(0,i.jsx)(r.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(r.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["转到 ",(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:[`在右下角，选择
`,(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=apcupsd",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["搜索 ",(0,i.jsx)(r.strong,{children:"APC UPS Daemon"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:(0,i.jsx)(r.code,{children:"主机"})}),"：上述配置的 APC UPS Daemon 的 IP 地址。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:(0,i.jsx)(r.code,{children:"端口"})}),"：上述配置的 APC UPS Daemon 的端口。"]}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"支持的功能",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(r.h3,{id:"实体",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体",children:"#"}),"实体"]}),`
`,(0,i.jsx)(r.p,{children:"APC UPS Daemon 集成提供以下实体。"}),`
`,(0,i.jsxs)(r.h4,{id:"二进制传感器",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"在线状态"}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：指示 UPS 是否在线，即是否由市电线路而非电池为连接的设备供电。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：所有"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.h4,{id:"传感器",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsx)(l.P,{type:"note",title:"Note",children:(0,i.jsxs)(r.p,{children:[`
某些传感器`,(0,i.jsx)(r.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"，因为它们主要用于诊断或故障排除。你可以在 ",(0,i.jsx)(r.strong,{children:(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/entities/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/entities.svg",alt:"Open Settings > Devices & services > Entities in your Home Assistant instance."})})})," > 要启用的传感器实体 > [mdi:cog] > ",(0,i.jsx)(r.strong,{children:"启用"})," 中手动启用它们。"]})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"警报延迟"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：UPS 警报的延迟时间。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：所有"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"电池更换日期"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：上次更换电池的日期。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：所有"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"电池电压"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：UPS 提供的电池电压。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：所有"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"电池"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：电池的充电百分比。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：所有"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"电池供电总时间"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：自 apcupsd 启动以来使用电池供电的总（累计）时间，以秒为单位。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：所有"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"切换电压上限"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：UPS 切换到电池供电的线路电压上限。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：所有"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"输入电压"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：UPS 返回的当前线路电压。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：所有"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"负载"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：UPS 估算的负载容量百分比。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：所有"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"切换电压下限"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：UPS 切换到电池供电的线路电压下限。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：所有"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"电池超时"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：如果电池供电时间超过此值，apcupsd 将关闭你的系统。值为零表示禁用此功能。该值在配置文件中设置（TIMEOUT）。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：所有"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"电池关机"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：如果电池充电百分比（BCHARGE）低于此值，apcupsd 将关闭你的系统。该值在配置文件中设置（BATTERYLEVEL）。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：所有"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"关机时间"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：如果剩余运行时间等于或低于此值，apcupsd 将关闭你的系统。该值在配置文件中设置（MINUTES）。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：所有"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"电池标称电压"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：标称电池电压。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：所有"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"标称输入电压"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：UPS 配置为期望的输入电压。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：所有"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"标称输出功率"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：UPS 设计提供的最大功率，以瓦特为单位。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：所有"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"切换次数"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：自 apcupsd 启动以来切换到电池供电的次数。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：所有"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"上次自检"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：UPS 上次执行自检的日期和时间。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：所有"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"备注"}),"：仅在执行自检（自动或手动）后才可用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"自检结果"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),`：上次自检的结果，可能为以下值：
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"OK：自检表明电池良好"}),`
`,(0,i.jsx)(r.li,{children:"BT：自检因电池容量不足而失败"}),`
`,(0,i.jsx)(r.li,{children:"NG：自检因过载而失败"}),`
`,(0,i.jsx)(r.li,{children:"NO：无结果"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：所有"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"启动时间"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：apcupsd 启动的时间/日期。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：所有"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"状态"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：UPS 的当前状态（例如 ONLINE、CHARGING 或 ONBATT）"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：所有"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"剩余时间"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：UPS 估算的电池剩余运行时间。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：所有"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"电池供电时间"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：当前使用电池供电的时间（秒），或 0。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：所有"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"模式"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：apcupsd 按配置文件（UPSMODE）中指定的模式运行"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：所有"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"从电池切换"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：上次从电池切换的时间/日期。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：所有"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"切换到电池"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：上次切换到电池供电的时间/日期。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：所有"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"备注"}),"：此实体仅在发生切换到电池供电事件后才可用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"电池状态"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：电池的状态。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：Back-UPS Pro 和 Smart-UPS"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"线路频率"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：UPS 给出的线路频率，以赫兹为单位。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：Back-UPS Pro 和 Smart-UPS"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"负载视在功率"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：“视在负载”状况，表示根据电压和电流计算出的 UPS 负载。这是衡量 UPS 向连接设备提供多少功率的指标，通常以其容量的百分比表示。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：Back-UPS Pro 和 Smart-UPS"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"输出电压"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：UPS 向你的设备提供的电压"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：Back-UPS Pro 和 Smart-UPS"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"故障电池组"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：故障电池组的数量。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：Smart-UPS"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"DIP 开关设置"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：带有 DIP 开关的 UPS 上的当前 DIP 开关设置。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：Smart-UPS"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"低电量信号"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：UPS 发出低电量信号时的剩余运行时间下限。此时 apcupsd 将强制立即紧急关机。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：Smart-UPS"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"关机延迟"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：UPS 在收到来自 apcupsd 的断电命令后，在关闭你的设备电源之前提供的宽限延迟。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：Smart-UPS"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"唤醒延迟"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：在断电状况后恢复供电时，UPS 在恢复你的设备电源之前等待的时间。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：Smart-UPS"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"外部电池"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：用户定义的外部电池数量。此处填写正确的数量有助于 UPS 更准确地计算剩余运行时间。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：Smart-UPS"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"内部温度"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：UPS 提供的内部温度。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：Smart-UPS"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"输入电压状态"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：输入线路电压状态。“OK”表示正常运行。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：Smart-UPS"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"主站更新"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：主设备上次向该设备发送更新的时间。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：Smart-UPS"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"输入电压最高值"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：自 UPS 启动以来 UPS 报告的最高线路电压。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：Smart-UPS"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"输入电压最低值"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：自 UPS 启动以来 UPS 返回的最低线路电压。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：Smart-UPS"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"标称输出电压"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：UPS 在使用电池供电时尝试提供的输出电压。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：Smart-UPS"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"标称视在功率"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：额定视在功率容量。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：Smart-UPS"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"输出电流"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：UPS 向连接设备提供的输出电流"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：Smart-UPS"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"恢复供电要求"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：断电状况后，UPS 在恢复你的设备电源之前电池必须达到的充电百分比。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：Smart-UPS"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"自检间隔"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：自动自检之间的间隔，以小时为单位。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：Smart-UPS"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"从电池切换"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：自 apcupsd 启动以来上次离开电池供电的日期和时间。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：Smart-UPS"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"环境湿度"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：UPS 测得的环境湿度。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：带可选配件（例如温度/湿度传感器或 SNMP 网络卡）的 Smart-UPS。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"环境温度"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：UPS 测得的环境温度。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：带可选配件（例如温度/湿度传感器或 SNMP 网络卡）的 Smart-UPS。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"电缆类型"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：配置文件中指定的电缆（UPSCABLE）。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：所有"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"备注"}),"：默认禁用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"驱动程序"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：用于与 UPS 通信的驱动程序。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：所有"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"备注"}),"：默认禁用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"主机名"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：收集 UPS 数据的机器名称。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：所有"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"备注"}),"：默认禁用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"上次切换"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：上次切换到电池供电的原因。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：所有"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"备注"}),"：默认禁用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"制造日期"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：UPS 的制造日期。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：Smart-UPS"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"备注"}),"：默认禁用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"寄存器 1 故障"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：UPS 故障寄存器 1 的值。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：Smart-UPS"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"备注"}),"：默认禁用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"寄存器 2 故障"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：UPS 故障寄存器 2 的值。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：Smart-UPS"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"备注"}),"：默认禁用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"寄存器 3 故障"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：UPS 故障寄存器 3 的值。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：Smart-UPS"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"备注"}),"：默认禁用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"灵敏度"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：UPS 对线路电压波动的灵敏度级别。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：所有"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"备注"}),"：默认禁用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.strong,{children:"状态标志"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述"}),"：状态标志。英文版本由 STATUS 给出。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"适用机型"}),"：所有"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"备注"}),"：默认禁用。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"示例",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,i.jsxs)(r.h3,{id:"自动化ups-负载过高时通知",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化ups-负载过高时通知",children:"#"}),"自动化：UPS 负载过高时通知"]}),`
`,(0,i.jsx)(r.p,{children:"此示例在 UPS 负载升至 80% 以上时发送通知。"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(r.code,{children:[(0,i.jsxs)(r.span,{className:"line",children:[(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "APC UPS load high notification"'})]}),`
`,(0,i.jsxs)(r.span,{className:"line",children:[(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(r.span,{className:"line",children:[(0,i.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" numeric_state"})]}),`
`,(0,i.jsxs)(r.span,{className:"line",children:[(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.apc_ups_load"})]}),`
`,(0,i.jsxs)(r.span,{className:"line",children:[(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"    above"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-constant)"},children:" 80"})]}),`
`,(0,i.jsxs)(r.span,{className:"line",children:[(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(r.span,{className:"line",children:[(0,i.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.send_message"})]}),`
`,(0,i.jsxs)(r.span,{className:"line",children:[(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(r.span,{className:"line",children:[(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.my_device"})]}),`
`,(0,i.jsxs)(r.span,{className:"line",children:[(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(r.span,{className:"line",children:[(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "APC UPS load is above 80%."'})]})]})})}),`
`,(0,i.jsxs)(r.h2,{id:"数据更新",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(r.p,{children:"该集成默认每 60 秒从你的 APC UPS Daemon 轮询 数据。"}),`
`,(0,i.jsxs)(r.h2,{id:"已知限制",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(r.p,{children:["此集成不允许你控制 UPS。例如，你不能运行自检。要运行自检，请使用 ",(0,i.jsx)(r.a,{href:"http://www.apcupsd.org/",rel:"noopener noreferrer",target:"_blank",children:"apcupsd"})," 提供的 ",(0,i.jsx)(r.code,{children:"apctest"})," 命令。"]}),`
`,(0,i.jsxs)(r.h2,{id:"故障排除",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(r.h3,{id:"无法连接",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法连接",children:"#"}),"无法连接"]}),`
`,(0,i.jsxs)(r.p,{children:["如果在设置集成时遇到 ",(0,i.jsx)(r.strong,{children:"Failed to connect"})," 错误（和/或在 Home Assistant 日志中遇到 ",(0,i.jsx)(r.code,{children:"ConnectionRefusedError: Connection refused"})," 错误），这意味着 Home Assistant 无法连接到 APC UPS 守护进程。请检查 apcupsd 配置文件中的 ",(0,i.jsx)(r.code,{children:"NISIP"}),"/",(0,i.jsx)(r.code,{children:"NISPORT"})," 是否已正确配置。此外，尝试在主机上运行 ",(0,i.jsx)(r.code,{children:"apcaccess"}),"，以查看守护进程是否正常工作。"]}),`
`,(0,i.jsxs)(r.h3,{id:"某些实体不再提供",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#某些实体不再提供",children:"#"}),"某些实体不再提供"]}),`
`,(0,i.jsx)(r.p,{children:"如果 Home Assistant 重启后某些实体缺失，很可能是因为它们表示基于事件的数据，仅在特定 UPS 事件（例如切换到电池供电）后才出现。APC UPS Daemon 重启时这些实体会被清除，并且在相应事件再次发生之前不会重新出现。"}),`
`,(0,i.jsxs)(r.h2,{id:"移除集成",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(r.p,{children:"此集成遵循标准集成移除流程。无需额外步骤。"}),`
`,(0,i.jsxs)(r.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(r.ol,{children:[`
`,(0,i.jsxs)(r.li,{children:["前往 ",(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(r.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(r.strong,{children:"删除"}),`。
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.strong,{children:"设备"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.strong,{children:"集线器"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.strong,{children:"服务"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:["要确认，请选择",(0,i.jsx)(r.strong,{children:"删除"}),`。
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(r.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(r.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(r.strong,{children:"移除"}),"或",(0,i.jsx)(r.strong,{children:"保留"}),`。
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(r.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(r.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function c(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...e.R(),...s.components};return r?(0,i.jsx)(r,{...s,children:(0,i.jsx)(d,{...s})}):d(s)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fapcupsd.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"先决条件",text:"先决条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"实体",text:"实体",depth:3},{id:"二进制传感器",text:"二进制传感器",depth:4},{id:"传感器",text:"传感器",depth:4},{id:"示例",text:"示例",depth:2},{id:"自动化ups-负载过高时通知",text:"自动化：UPS 负载过高时通知",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"无法连接",text:"无法连接",depth:3},{id:"某些实体不再提供",text:"某些实体不再提供",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"APC UPS Daemon",headingTitle:"APC UPS Daemon",frontmatter:{title:"APC UPS Daemon",ha_release:.13,ha_domain:"apcupsd",ha_integration_type:"device",ha_category:["Backup power"],ha_iot_class:"Local Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@yuxincs"],ha_platforms:["binary_sensor","diagnostics","sensor"],description:"如何将 apcupsd 状态集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何将 apcupsd 状态集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(r,{},{default:c})}}]);