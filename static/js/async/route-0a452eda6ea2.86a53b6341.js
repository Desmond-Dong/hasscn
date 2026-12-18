"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["jhl"],{aq3(s,e,n){n.N(e);var r=n.r("X1"),i=n.r("l"),l=n.r("A");function t(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"network-ups-tools-nut",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#network-ups-tools-nut",children:"#"}),"Network UPS Tools (NUT)"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Network UPS Tools (NUT)"})," 集成 集成允许您通过 ",(0,r.jsx)(e.a,{href:"https://networkupstools.org/",rel:"noopener noreferrer",target:"_blank",children:"NUT"})," 服务器监控和管理用于电池备份的不间断电源（UPS）、电源分配单元（PDU）或其他类似的电源设备。它让您可以查看状态、接收重要事件的通知，并作为一个或多个此类设备的设备动作执行命令。"]}),`
`,(0,r.jsx)(e.p,{children:`此集成无法直接与 UPS 或电源设备通信。
因此，需要一台 NUT 服务器。该集成使用 NUT 协议与
NUT 服务器通信，以获取数据和状态信息。`}),`
`,(0,r.jsxs)(e.h2,{id:"支持的设备",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,r.jsxs)(e.p,{children:["此集成支持与 NUT 兼容的硬件设备。NUT 的硬件兼容性列表可在 ",(0,r.jsx)(e.a,{href:"https://networkupstools.org/",rel:"noopener noreferrer",target:"_blank",children:`Network
UPS Tools`})," 网站上获取。"]}),`
`,(0,r.jsxs)(e.h2,{id:"前提条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(e.p,{children:`您必须已配置一台 NUT 服务器来监控一台或多台受支持的
电源设备。`}),`
`,(0,r.jsx)(e.p,{children:`无法自动检测 NUT 服务器 IP 地址的
变化。因此，您应该为 NUT 服务器配置静态
IP 地址、通过 DHCP 分配固定的 IP 地址保留，或根据您的网络情况
使用 DNS。`}),`
`,(0,r.jsx)(e.p,{children:`此外，如果需要身份验证，您还需要
用户名和密码才能登录 NUT 服务器。`}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 Network UPS Tools (NUT) device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=nut",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=nut",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"Network UPS Tools (NUT)"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"设置此集成需要以下信息："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Host"})}),"：您的 NUT 服务器的 IP 地址或主机名。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Port"})}),"：您的 NUT 服务器的网络端口。NUT 服务器的默认端口为 '3493'。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Username"})}),"：登录您的 NUT 服务器所用的用户名。用户名是可选的。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Password"})}),"：登录您的 NUT 服务器所用的密码。密码是可选的。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:[`您可以在安装后更新这些设置。为此，请通过
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),` 重新配置 NUT 设备，
选择要更新的 NUT 设备对应的 [mdi:dots-vertical]，
然后选择 `,(0,r.jsx)(e.strong,{children:"Reconfigure"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"支持的功能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsx)(e.p,{children:`
此 NUT 集成使用 NUT 协议从 NUT 服务器获取“变量”。
只有您的设备可用的传感器和诊断传感器才会被添加到 Home Assistant 中。`})}),`
`,(0,r.jsx)(l.P,{type:"important",title:"Important",children:(0,r.jsxs)(e.p,{children:[`
为使用按钮和开关，为设备配置的用户名和密码必须在 NUT 服务器上被授予
`,(0,r.jsx)(e.code,{children:"instcmds"}),` 权限。如果未指定用户
凭据，按钮和开关将不可用。有关配置信息，请参阅 `,(0,r.jsx)(e.a,{href:"https://networkupstools.org/documentation.html",rel:"noopener noreferrer",target:"_blank",children:`NUT 服务器
文档`}),"。"]})}),`
`,(0,r.jsxs)(e.h3,{id:"传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsx)(e.p,{children:"传感器提供有关 NUT 设备的信息。"}),`
`,(0,r.jsx)(e.p,{children:"以下传感器可能可用："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Alarms"}),"：UPS 报警"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Battery charge (%)"}),"：电池电量"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Charging status"}),"：电池充电器的状态，可用状态为：",(0,r.jsx)(e.code,{children:"charging"}),"、",(0,r.jsx)(e.code,{children:"discharging"}),"、",(0,r.jsx)(e.code,{children:"floating"}),"、",(0,r.jsx)(e.code,{children:"resting"}),"、",(0,r.jsx)(e.code,{children:"unknown"}),"、",(0,r.jsx)(e.code,{children:"disabled"})," 和 ",(0,r.jsx)(e.code,{children:"off"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input current (A)"}),"：输入电流"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input load (%)"}),"：（ePDU）输入上的负载"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input voltage (V)"}),"：输入电压"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Load (%)"}),"：UPS 上的负载"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Outlet apparent power (VA)"}),"：所有插座的视在功率"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Outlet current (A)"}),"：所有插座的电流"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Outlet real power (W)"}),"：所有插座的有功功率"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Outlet voltage (V)"}),"：所有插座的电压"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Output phases"}),"：输出相位"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Output voltage (V)"}),"：输出电压"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Status"}),"：“Status data”的人类可读版本（见下文）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Status data"}),"：UPS 状态"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Status data"})," 传感器会被转换为一个名为 ",(0,r.jsx)(e.strong,{children:"Status"}),` 的人类可读虚拟
传感器。`]}),`
`,(0,r.jsx)(e.p,{children:"一些电源设备提供关于单个插座的监控信息。以下传感器可能对每个此类插座可用："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Outlet NAME current (A)"}),"：指定插座的电流"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Outlet NAME description"}),"：指定插座的描述"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Outlet NAME power (VA)"}),"：指定插座的视在功率"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Outlet NAME real power (W)"}),"：指定插座的有功功率"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:[`有关这些传感器报告值的更多信息，可参阅 Network UPS Tools 仓库中关于
`,(0,r.jsx)(e.a,{href:"https://github.com/networkupstools/nut/blob/master/docs/nut-names.txt",rel:"noopener noreferrer",target:"_blank",children:"变量名称"}),"的文档。"]}),`
`,(0,r.jsxs)(e.h3,{id:"诊断传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#诊断传感器",children:"#"}),"诊断传感器"]}),`
`,(0,r.jsx)(e.p,{children:"诊断传感器提供有关 NUT 设备的附加信息。"}),`
`,(0,r.jsx)(l.P,{type:"important",title:"Important",children:(0,r.jsxs)(e.p,{children:[`
为减少 Home Assistant 的存储开销，此集成的大多数诊断传感器默认处于禁用状态。
标有星号 * 的诊断传感器默认启用。要使用已禁用的
传感器，您需要先启用它们。有关如何操作的说明，请参阅`,(0,r.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:`启用或禁用
实体`}),`
文档。`]})}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsx)(e.p,{children:`
某些诊断传感器的值在下表和 NUT 的文档中被描述为“opaque by mfg”（由制造商定义的不透明值）。
这意味着传感器返回的值可能因制造商而异。`})}),`
`,(0,r.jsx)(e.p,{children:"以下诊断传感器可能可用："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Ambient humidity (%)"}),"*：环境相对湿度"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Ambient humidity status"}),"*：相对于阈值的环境湿度状态，可用状态为：",(0,r.jsx)(e.code,{children:"good"}),"、",(0,r.jsx)(e.code,{children:"warning-low"}),"、",(0,r.jsx)(e.code,{children:"critical-low"}),"、",(0,r.jsx)(e.code,{children:"warning-high"})," 和 ",(0,r.jsx)(e.code,{children:"critical-high"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Ambient temperature (°C)"}),"*：环境温度"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Ambient temperature status"}),"*：相对于阈值的环境温度状态，可用状态为：",(0,r.jsx)(e.code,{children:"good"}),"、",(0,r.jsx)(e.code,{children:"warning-low"}),"、",(0,r.jsx)(e.code,{children:"critical-low"}),"、",(0,r.jsx)(e.code,{children:"warning-high"})," 和 ",(0,r.jsx)(e.code,{children:"critical-high"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Apparent power (VA)"}),"：视在功率的当前值"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Battery alarm threshold"}),"：电池报警阈值"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Battery capacity (Ah)"}),"：电池容量"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Battery chemistry"}),"：电池化学类型（opaque by mfg）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Battery current (A)"}),"：电池电流"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Battery date"}),"：电池安装或上次更换日期（opaque by mfg）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Battery manuf date"}),"：电池制造日期（opaque by mfg）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Battery runtime (secs)"}),"：设备估算的剩余电池续航时间"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Battery temperature (°C)"}),"：电池温度"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Battery voltage (V)"}),"：电池电压"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Beeper status"}),"：UPS 蜂鸣器状态，可用状态为：",(0,r.jsx)(e.code,{children:"enabled"}),"、",(0,r.jsx)(e.code,{children:"disabled"})," 和 ",(0,r.jsx)(e.code,{children:"muted"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Efficiency (%)"}),"：UPS 的效率（输出电流与输入电流之比）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"External contacts"}),"：UPS 外部接触传感器（opaque by mfg）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"High battery voltage (V)"}),"：最大电池电压（100% 电量）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"High voltage transfer (V)"}),"：高电压转换点"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input L1 current (A)"}),"：输入 L1 电流"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input L1 line frequency (Hz)"}),"：输入 L1 线路频率"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input L1 real power (W)"}),"：输入 L1 所有（ePDU）相位有功功率的总和值"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input L1-N voltage (V)"}),"：输入 L1-N 电压"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input L2 current (A)"}),"：输入 L2 电流"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input L2 line frequency (Hz)"}),"：输入 L2 线路频率"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input L2 real power (W)"}),"：输入 L2 所有（ePDU）相位有功功率的总和值"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input L2-N voltage (V)"}),"：输入 L2-N 电压"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input L3 current (A)"}),"：输入 L3 电流"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input L3 line frequency (Hz)"}),"：输入 L3 线路频率"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input L3-N voltage (V)"}),"：输入 L3-N 电压"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input L3 real power (W)"}),"：输入 L3 所有（ePDU）相位有功功率的总和值"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input bypass L1 current (A)"}),"：输入旁路 L1 电流"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input bypass L1 real power (W)"}),"：输入旁路 L1 的有功功率值"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input bypass L1-N voltage (V)"}),"：输入旁路 L1-N 电压"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input bypass L2 current (A)"}),"：输入旁路 L2 电流"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input bypass L2 real power (W)"}),"：输入旁路 L2 的有功功率值"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input bypass L2-N voltage (V)"}),"：输入旁路 L2-N 电压"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input bypass L3 current (A)"}),"：输入旁路 L3 电流"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input bypass L3 real power (W)"}),"：输入旁路 L3 的有功功率值"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input bypass L3-N voltage (V)"}),"：输入旁路 L3-N 电压"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input bypass current (A)"}),"：输入旁路电流"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input bypass frequency (Hz)"}),"：输入旁路线路频率"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input bypass phases"}),"：输入旁路线路相位"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input bypass real power (W)"}),"：输入旁路的有功功率值"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input bypass voltage (V)"}),"：输入旁路电压"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input current status"}),"：相对于阈值的电流状态，可用状态为：",(0,r.jsx)(e.code,{children:"good"}),"、",(0,r.jsx)(e.code,{children:"warning-low"}),"、",(0,r.jsx)(e.code,{children:"critical-low"}),"、",(0,r.jsx)(e.code,{children:"warning-high"})," 和 ",(0,r.jsx)(e.code,{children:"critical-high"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input frequency (Hz)"}),"：输入线路频率"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input frequency status"}),"：频率状态，可用状态为：",(0,r.jsx)(e.code,{children:"good"})," 和 ",(0,r.jsx)(e.code,{children:"out-of-range"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input nominal frequency (Hz)"}),"：标称输入线路频率"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input phases"}),"：输入线路相位"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input power (VA)"}),"：所有（ePDU）相位视在功率的总和值"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input power sensitivity"}),"：输入电源灵敏度"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input real power (W)"}),"：所有（ePDU）相位有功功率的总和值"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Input voltage status"}),"：相对于阈值的状态"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Language"}),"：前面板使用的语言（opaque by mfg）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Load reboot timer (secs)"}),"：负载重启前的等待时间"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Load restart delay (secs)"}),"：重启负载前的等待间隔"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Load shutdown timer (secs)"}),"：负载关闭前的等待时间"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Load start timer (secs)"}),"：负载启动前的等待时间"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Low battery runtime (secs)"}),"：UPS 切换到低电量（LB）时的剩余电池续航时间"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Low battery setpoint (%)"}),"：UPS 切换到低电量（LB）时的剩余电池电量"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Low battery voltage (V)"}),"：触发 FSD 状态的最低电池电压"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Low voltage transfer (V)"}),"：低电压转换点"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Minimum battery runtime to start (secs)"}),"：断电后 UPS 重启所需的最小电池续航时间"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Minimum battery to start (%)"}),"：断电后 UPS 重启所需的最小电池电量"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Nominal battery voltage (V)"}),"：标称电池电压"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Nominal input voltage (V)"}),"：标称输入电压"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Nominal output current (A)"}),"：标称输出电流"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Nominal output frequency (Hz)"}),"：标称输出频率"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Nominal output power (VA)"}),"：标称输出视在功率"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Nominal output real power (W)"}),"：标称输出有功功率"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Nominal output voltage (V)"}),"：标称输出电压"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Nominal power (VA)"}),"：标称视在功率值"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Nominal real power (W)"}),"：标称有功功率值"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Number of bad batteries"}),"：损坏电池组的数量"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Number of batteries"}),"：内部电池组的数量"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Output L1 current (A)"}),"：输出 L1 电流"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Output L1 power percent (%)"}),"：输出 L1 相对于最大负载的视在功率百分比"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Output L1 real power (W)"}),"：输出 L1 有功功率"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Output L1-N voltage (V)"}),"：输出 L1-N 电压"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Output L2 current (A)"}),"：输出 L2 电流"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Output L2 power percent (%)"}),"：输出 L2 相对于最大负载的视在功率百分比"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Output L2 real power (W)"}),"：输出 L2 有功功率"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Output L2-N voltage (V)"}),"：输出 L2-N 电压"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Output L3 current (A)"}),"：输出 L3 电流"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Output L3 power percent (%)"}),"：输出 L3 相对于最大负载的视在功率百分比"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Output L3 real power (W)"}),"：输出 L3 有功功率"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Output L3-N voltage (V)"}),"：输出 L3-N 电压"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Output apparent power (VA)"}),"：输出视在功率"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Output current (A)"}),"：输出电流"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Output frequency (Hz)"}),"：输出频率"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Output phases"}),"：输出相位"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Output real power (W)"}),"：输出有功功率"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Overload setting (%)"}),"：UPS 切换到过载状态时的负载"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Real power (W)"}),"：有功功率的当前值"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Reboot on battery"}),"：UPS 从电池冷启动"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Self test date"}),"：上次自检的日期（opaque by mfg）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Self test interval (secs)"}),"：自检之间的间隔"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Self test result"}),"：上次自检的结果（opaque by mfg）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Shutdown ability"}),"：启用或禁用 UPS 的关机能力"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Start on ac"}),"：UPS 在通电或重新通电时启动"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Start on battery"}),"：允许 UPS 从电池启动"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"System identifier"}),"：UPS 系统标识符（opaque by mfg）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Total battery current (A)"}),"：电池总电流"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"UPS reboot delay (secs)"}),"：重启 UPS 前的等待间隔"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"UPS shutdown delay (secs)"}),"：使用延迟关机命令后关机的等待间隔"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"UPS temperature (°C)"}),"：UPS 温度"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"UPS type"}),"：UPS 类型（opaque by mfg）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Voltage transfer reason"}),"：上次转换到电池的原因（opaque by mfg）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Warning battery setpoint (%)"}),"：UPS 切换到“Warning”状态时的电池电量"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Watchdog status"}),"：UPS 看门狗状态"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"以下诊断传感器可能对每个单独监控的插座可用："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Outlet NAME current status"}),"：指定插座相对于阈值的电流状态"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"按钮",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,r.jsx)(e.p,{children:"此 NUT 集成将为您的设备可用的 NUT 服务器命令添加按钮。"}),`
`,(0,r.jsx)(e.p,{children:"以下按钮对每个可开关的插座可用："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Power cycle outlet NAME"}),"：对指定插座执行电源循环"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"开关",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,r.jsx)(e.p,{children:"此 NUT 集成将为您的设备可用的 NUT 服务器命令添加开关。"}),`
`,(0,r.jsx)(e.p,{children:"以下开关对每个可开关的插座可用："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Power outlet NAME"}),"：打开/关闭指定插座的电源"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"数据更新",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsxs)(e.p,{children:[`此集成使用 轮询 从 NUT
服务器获取数据。默认轮询间隔为每 60 秒一次。如有需要，您也可以
`,(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/general/index.html#defining-a-custom-polling-interval",children:`定义自定义轮询
间隔`}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"nut-设备命令",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#nut-设备命令",children:"#"}),"NUT 设备命令"]}),`
`,(0,r.jsx)(l.P,{type:"important",title:"Important",children:(0,r.jsxs)(e.p,{children:[`
为使用按钮、开关和设备 动作，为设备配置的用户名和密码必须在 NUT 服务器上被授予 `,(0,r.jsx)(e.code,{children:"instcmds"})," 权限。如果未指定用户凭据，这些实体和设备动作将不可用。有关配置信息，请参阅 ",(0,r.jsx)(e.a,{href:"https://networkupstools.org/documentation.html",rel:"noopener noreferrer",target:"_blank",children:"NUT 服务器文档"}),"。"]})}),`
`,(0,r.jsxs)(e.p,{children:["Home Assistant 会为每个受支持的无参数 NUT ",(0,r.jsx)(e.a,{href:"https://networkupstools.org/docs/user-manual.chunked/apcs03.html",rel:"noopener noreferrer",target:"_blank",children:"命令"}),"创建一个设备动作。对于受支持的插座命令，您还可以在 UI 中使用开关实体、按钮实体，或在自动化中使用标准的",(0,r.jsx)(e.a,{href:"/home-assistant/actions/button.press/index.html",children:"按钮按下动作"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"nut-自动化示例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#nut-自动化示例",children:"#"}),"NUT 自动化示例"]}),`
`,(0,r.jsx)(e.p,{children:"您可以在 Home Assistant 自动化 中使用 NUT 传感器来响应电源事件，例如 UPS 切换到电池供电，或电池电量降至您选择的水平以下。以下示例首先展示 UI 操作步骤，随后展示相同的 YAML 自动化。"}),`
`,(0,r.jsxs)(e.p,{children:["在使用这些示例之前，请确保 NUT 集成已配置，并且您的通知目标可用。这些示例使用 ",(0,r.jsx)(e.code,{children:"notify.my_device"})," 作为移动设备通知目标。请将其替换为您自己的 Home Assistant 设置中使用的通知目标。"]}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,r.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,r.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,r.jsx)(e.kbd,{children:"Cmd"}),"+",(0,r.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,r.jsxs)(e.h3,{id:"自动化ups-切换到电池供电时发送通知",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化ups-切换到电池供电时发送通知",children:"#"}),"自动化：UPS 切换到电池供电时发送通知"]}),`
`,(0,r.jsxs)(e.p,{children:["当 UPS 状态传感器变为 ",(0,r.jsx)(e.strong,{children:"On Battery, Battery Discharging"})," 时，此自动化会发送通知。"]}),`
`,(0,r.jsx)(e.p,{children:"在可视化自动化编辑器中："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"触发器"}),`：状态改变
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"实体"}),"：UPS 状态（",(0,r.jsx)(e.code,{children:"sensor.ups_status"}),"）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"到"}),"：",(0,r.jsx)(e.code,{children:"On Battery, Battery Discharging"})]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"目标"}),"：My Device（",(0,r.jsx)(e.code,{children:"notify.my_device"}),"）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"消息"}),"：",(0,r.jsx)(e.code,{children:"The UPS lost power and is now on battery."})]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"UPS 切换到电池供电时通知的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify when the UPS switches to battery"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.ups_status"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "On Battery, Battery Discharging"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "The UPS lost power and is now on battery."'})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"自动化ups-电池电量低时发送通知",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化ups-电池电量低时发送通知",children:"#"}),"自动化：UPS 电池电量低时发送通知"]}),`
`,(0,r.jsx)(e.p,{children:"当 UPS 电池电量降至 25% 以下时，此自动化会发送通知。"}),`
`,(0,r.jsx)(e.p,{children:"在自动化编辑器中："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"触发器"}),`：数值状态越过阈值
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"实体"}),"：UPS 电池电量（",(0,r.jsx)(e.code,{children:"sensor.ups_battery_charge"}),"）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"低于"}),"：",(0,r.jsx)(e.code,{children:"25"})]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"目标"}),"：My Device（",(0,r.jsx)(e.code,{children:"notify.my_device"}),"）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"消息"}),"：",(0,r.jsx)(e.code,{children:"The UPS battery charge is below 25 percent."})]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"UPS 电池电量低时通知的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify when the UPS battery is low"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.ups_battery_charge"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      below: 25"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "The UPS battery charge is below 25 percent."'})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"已知限制",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsx)(e.p,{children:`并非所有 NUT 功能都可通过此集成使用。以下是
已知限制：`}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:`此 NUT 集成仅支持 NUT“变量”和
“命令”的一个子集。`}),`
`,(0,r.jsx)(e.li,{children:`此 NUT 集成仅支持读取，而不支持设置 NUT
“变量”。`}),`
`,(0,r.jsx)(e.li,{children:`此 NUT 集成不支持需要
参数的 NUT“命令”。`}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"故障排除",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(e.h3,{id:"使用-nut-列出所有变量",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-nut-列出所有变量",children:"#"}),"使用 NUT 列出所有变量"]}),`
`,(0,r.jsxs)(e.p,{children:[`NUT 服务器提供关于您的电源设备的“变量”。如果您
对运行 NUT 服务器的系统有命令行访问权限，您
可以使用 `,(0,r.jsx)(e.code,{children:"upsc"})," 命令直接查询 NUT。"]}),`
`,(0,r.jsxs)(e.p,{children:["以下示例中，NUT 服务器配置了一个名为 ",(0,r.jsx)(e.code,{children:"my_ups"})," 的设备："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"shell",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"$"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" upsc"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" my_ups"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ups.timer.reboot:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"battery.voltage:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 27.0"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ups.firmware.aux:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" L3"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -P"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ups.mfr:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" American"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" Power"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" Conversion"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"battery.runtime.low:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 120"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ups.delay.shutdown:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 20"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ups.load:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 19"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ups.realpower.nominal:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 600"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"battery.charge.warning:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 50"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"battery.charge.low:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 10"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ups.vendorid:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 051d"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ups.timer.shutdown:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -1"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ups.test.result:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" No"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" test"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" initiated"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ups.firmware:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 868.L3"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -P.D"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"battery.mfr.ups.serial:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 3B1519X19994"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ups.productid:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 0002"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"battery.runtime:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 2552"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"battery.voltage.nominal:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 24.0"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"battery.type:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" PbAc"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ups.mfr.ups.status:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" OL"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ups.model:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" Back-UPS"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" RS1000G"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ups.beeper.status:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" disabled"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"battery.charge:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 100"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"input.sensitivity:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" medium"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"input.transfer.low:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 88"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"input.transfer.high:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 147"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"input.voltage:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 121.0"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"input.voltage.nominal:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 120"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"input.transfer.reason:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" input"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" voltage"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" out"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" of"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" range"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"output.current:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 1.10"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"output.frequency:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 60.20"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"output.voltage:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 121.50"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"output.voltage.nominal:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 120"})]})]})})}),`
`,(0,r.jsxs)(e.h3,{id:"使用-nut-列出所有命令",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-nut-列出所有命令",children:"#"}),"使用 NUT 列出所有命令"]}),`
`,(0,r.jsxs)(e.p,{children:[`NUT 服务器提供用于控制您的电源设备的命令。如果您
对运行 NUT 服务器的系统有命令行访问权限，您
可以使用 `,(0,r.jsx)(e.code,{children:"upscmd -l"})," 直接查询 NUT 以获取可用的远程命令。"]}),`
`,(0,r.jsxs)(e.p,{children:["以下示例中，NUT 服务器配置了一个名为 ",(0,r.jsx)(e.code,{children:"my_ups"})," 的设备："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"$"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" upscmd"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -l"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" my_ups"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"Instant"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" commands"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" supported"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" on"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" UPS"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" [my_ups]:"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"beeper.disable"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" Disable"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" the"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" UPS"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" beeper"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"beeper.enable"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" Enable"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" the"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" UPS"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" beeper"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"test"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:".battery.start.quick"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" Start"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" a"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" quick"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" battery"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" test"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"test"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:".battery.stop"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" Stop"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" the"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" battery"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" test"})]})]})})}),`
`,(0,r.jsxs)(e.h3,{id:"用户凭据和权限",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用户凭据和权限",children:"#"}),"用户凭据和权限"]}),`
`,(0,r.jsxs)(e.p,{children:["要通过 NUT 集成执行设备动作，您必须在配置中指定用户凭据。这些凭据存储在 ",(0,r.jsx)(e.code,{children:"upsd.users"})," 文件中，该文件是 NUT 服务器配置的一部分。此文件定义了访问 UPS 设备的用户的用户名、密码和权限。"]}),`
`,(0,r.jsx)(e.p,{children:"如果未为给定设备指定用户凭据，则不会有任何动作可用。"}),`
`,(0,r.jsxs)(e.p,{children:["请确保您指定的用户具有执行所需命令的必要权限。以下是 ",(0,r.jsx)(e.code,{children:"upsd.users"})," 文件中具有命令权限的用户示例："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"[my_user]"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"    password = my_password"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"    actions = SET"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"    instcmds = ALL"})})]})})}),`
`,(0,r.jsxs)(e.p,{children:["在此示例中，用户 ",(0,r.jsx)(e.code,{children:"my_user"})," 有权执行所有命令（",(0,r.jsx)(e.code,{children:"instcmds = ALL"}),"）。"]}),`
`,(0,r.jsx)(e.p,{children:"Home Assistant 无法在不执行动作的情况下判断用户是否可以访问某个特定动作。如果您尝试执行用户没有权限执行的动作，将在运行时抛出异常。"}),`
`,(0,r.jsxs)(e.h2,{id:"移除集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(e.p,{children:`此集成遵循标准的集成移除流程。无需
额外步骤。`}),`
`,(0,r.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,r.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"设备"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集线器"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"服务"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["要确认，请选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,r.jsx)(e.strong,{children:"移除"}),"或",(0,r.jsx)(e.strong,{children:"保留"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,r.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function c(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(t,{...s})}):t(s)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fnut.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"诊断传感器",text:"诊断传感器",depth:3},{id:"按钮",text:"按钮",depth:3},{id:"开关",text:"开关",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"nut-设备命令",text:"NUT 设备命令",depth:2},{id:"nut-自动化示例",text:"NUT 自动化示例",depth:2},{id:"自动化ups-切换到电池供电时发送通知",text:"自动化：UPS 切换到电池供电时发送通知",depth:3},{id:"自动化ups-电池电量低时发送通知",text:"自动化：UPS 电池电量低时发送通知",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"使用-nut-列出所有变量",text:"使用 NUT 列出所有变量",depth:3},{id:"使用-nut-列出所有命令",text:"使用 NUT 列出所有命令",depth:3},{id:"用户凭据和权限",text:"用户凭据和权限",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Network UPS Tools (NUT)",headingTitle:"Network UPS Tools (NUT)",frontmatter:{title:"Network UPS Tools (NUT)",ha_release:.34,ha_domain:"nut",related:[{url:"https://www.networkupstools.org"},{title:"Network UPS Tools"}],ha_integration_type:"device",ha_category:["Backup power"],ha_iot_class:"Local Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@bdraco","@ollo69","@pestevez","@tdfountain"],ha_platforms:["button","diagnostics","sensor","switch"],description:"在 Home Assistant 中设置 NUT 传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中设置 NUT 传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:c})}}]);