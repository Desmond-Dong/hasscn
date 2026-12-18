"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["suo"],{UC(e,r,s){s.N(r);var i=s.r("X1"),n=s.r("l"),h=s.r("A");function d(e){let r={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",h5:"h5",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(r.h1,{id:"nrgkick",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#nrgkick",children:"#"}),"NRGkick"]}),`
`,(0,i.jsxs)(r.p,{children:[(0,i.jsx)(r.strong,{children:"NRGkick"})," 集成 集成允许您使用 Home Assistant 监控 DiniTech 的 ",(0,i.jsx)(r.a,{href:"https://www.nrgkick.com/",rel:"noopener noreferrer",target:"_blank",children:"NRGkick"})," 便携式电动车充电器（Wallbox）。它支持实时监控充电状态、跟踪能耗、控制充电行为，并将电动车充电数据集成到 Home Assistant 能源仪表盘中。"]}),`
`,(0,i.jsx)(r.p,{children:"该集成通过本地 REST JSON API 直接连接到本地网络中的设备，无需云连接。"}),`
`,(0,i.jsxs)(r.h2,{id:"使用场景",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,i.jsx)(r.p,{children:"您可以使用 NRGkick 集成来："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"实时监控电动车充电"})," - 直接在仪表盘上跟踪充电状态、当前功率、本次充电电量以及各相位的数值。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"优化家庭能源管理"})," - 将充电器添加到 Home Assistant 能源仪表盘，将电动车充电纳入整体能源监控系统。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"创建智能充电自动化"}),`，例如：
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"在充电停止或达到电量目标时接收通知"}),`
`,(0,i.jsxs)(r.li,{children:["根据太阳能余量控制充电电流（参见",(0,i.jsx)(r.a,{href:"#automation-charge-your-ev-from-solar-surplus",children:"太阳能余量充电示例"}),"）"]}),`
`,(0,i.jsx)(r.li,{children:"在电价高峰时段暂停充电"}),`
`,(0,i.jsx)(r.li,{children:"响应充电器报告的警告或错误"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"在 SIM 型号上跟踪充电器位置"})," - 在地图视图和基于地理位置区域的自动化中使用 GPS 设备跟踪器。"]}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"支持的设备",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(r.p,{children:"以下 NRGkick 充电器受此集成支持："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"NRGkick Gen2（Smart Cable / Flexible Wallbox）"}),`
`]}),`
`,(0,i.jsx)(r.p,{children:"包括 16A 和 32A 版本，以及带蜂窝网络（SIM）和 GPS 功能的型号。"}),`
`,(0,i.jsx)(h.P,{type:"note",title:"Note",children:(0,i.jsx)(r.p,{children:`
NRGkick 16A light 型号需要一次性购买"NRGkick App incl. Bluetooth/Wi-Fi connectivity"升级才能使用本地 API。`})}),`
`,(0,i.jsxs)(r.h2,{id:"不支持的设备",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的设备",children:"#"}),"不支持的设备"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"NRGkick Gen1（仅支持蓝牙）"}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"前提条件",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"Home Assistant 和 NRGkick 设备需要处于同一本地网络。"}),`
`,(0,i.jsx)(r.li,{children:"您的 NRGkick 设备需要 SmartModule 固件 4.0.0.0 或更新版本。"}),`
`,(0,i.jsx)(r.li,{children:"需要在 NRGkick 应用中启用 REST JSON API。"}),`
`]}),`
`,(0,i.jsx)(r.p,{children:"启用 API 的步骤："}),`
`,(0,i.jsxs)(r.ol,{children:[`
`,(0,i.jsx)(r.li,{children:"在智能手机上打开厂商提供的 NRGkick 应用。"}),`
`,(0,i.jsxs)(r.li,{children:["前往 ",(0,i.jsx)(r.strong,{children:"Extended"})," > ",(0,i.jsx)(r.strong,{children:"Local API"}),"。"]}),`
`,(0,i.jsxs)(r.li,{children:["启用 ",(0,i.jsx)(r.strong,{children:"JSON API"}),"。"]}),`
`,(0,i.jsx)(r.li,{children:"可选：启用身份验证并设置用户名和密码。"}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"配置",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(r.p,{children:"要将 NRGkick device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=nrgkick",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=nrgkick",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["搜索 ",(0,i.jsx)(r.strong,{children:"NRGkick"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(r.p,{children:"如果您在 NRGkick 应用中启用了身份验证，请在设置过程中输入用户名和密码。"}),`
`,(0,i.jsxs)(r.h2,{id:"配置选项",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置选项",children:"#"}),"配置选项"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:(0,i.jsx)(r.code,{children:"Host"})}),"：NRGkick 设备的主机名或 IP 地址，例如 ",(0,i.jsx)(r.code,{children:"nrgkick.local"})," 或 ",(0,i.jsx)(r.code,{children:"192.0.2.10"}),"。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:(0,i.jsx)(r.code,{children:"Username"})}),"：HTTP Basic Authentication 的用户名（可选）。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:(0,i.jsx)(r.code,{children:"Password"})}),"：HTTP Basic Authentication 的密码（可选）。"]}),`
`]}),`
`,(0,i.jsxs)(r.p,{children:["上述配置之后也可以通过 ",(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 进行调整。在 ",(0,i.jsx)(r.strong,{children:"NRGkick"})," 集成上，选择 [mdi:dots-vertical]，然后选择 ",(0,i.jsx)(r.strong,{children:"Reconfigure"}),"。"]}),`
`,(0,i.jsxs)(r.h2,{id:"支持的功能",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsx)(r.p,{children:"以下是该集成提供的实体的完整概览。"}),`
`,(0,i.jsxs)(r.h3,{id:"二进制传感器",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,i.jsx)(r.p,{children:"该集成提供一个二进制传感器："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Charge permitted"}),"：指示车辆当前是否被允许充电。如果该传感器为开启（状态：",(0,i.jsx)(r.code,{children:"on"}),"），则允许充电。如果为关闭（状态：",(0,i.jsx)(r.code,{children:"off"}),"），则不允许充电。"]}),`
`]}),`
`,(0,i.jsxs)(r.h3,{id:"传感器",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsx)(r.p,{children:"该集成会创建以下传感器："}),`
`,(0,i.jsx)(h.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(r.p,{children:[`
将充电器添加到 `,(0,i.jsx)(r.a,{href:"https://www.home-assistant.io/home-energy-management/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant 能源仪表盘"}),"是此集成最实用的功能之一。建议将 ",(0,i.jsx)(r.strong,{children:"Total charged energy"})," 传感器添加到能源仪表盘配置中。"]})}),`
`,(0,i.jsxs)(r.h4,{id:"设备信息",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备信息",children:"#"}),"设备信息"]}),`
`,(0,i.jsxs)(r.h5,{id:"常规",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常规",children:"#"}),"常规"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Rated current"}),"（A）：NRGkick 的最大额定电流。"]}),`
`]}),`
`,(0,i.jsxs)(r.h5,{id:"连接头",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#连接头",children:"#"}),"连接头"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Connector phase count"}),"：所连接配件的相数。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Connector max current"}),"（A）：所连接配件的最大电流。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Connector type"}),"：配件类型（例如 Type 2、CEE、家用插头）。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Connector serial"}),"**：配件序列号。"]}),`
`]}),`
`,(0,i.jsxs)(r.h5,{id:"电网",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电网",children:"#"}),"电网"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Grid voltage"}),"（V）：检测到的电网电压类型。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Grid frequency"}),"（Hz）：检测到的电网频率。"]}),`
`]}),`
`,(0,i.jsxs)(r.h5,{id:"网络",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#网络",children:"#"}),"网络"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"SSID"}),"**：当前连接的 Wi-Fi 网络名称。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Signal strength"}),"**（dBm）：Wi-Fi 信号强度（RSSI）。"]}),`
`]}),`
`,(0,i.jsxs)(r.h5,{id:"蜂窝网络仅在可用时",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#蜂窝网络仅在可用时",children:"#"}),"蜂窝网络（仅在可用时）"]}),`
`,(0,i.jsx)(r.p,{children:"这些传感器仅在 NRGkick SIM 型号上可用。"}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Cellular operator"}),"**：蜂窝网络运营商。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Cellular signal strength"}),"**（dBm）：蜂窝信号强度（RSSI）。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Cellular mode"}),"**：蜂窝网络模式。"]}),`
`]}),`
`,(0,i.jsxs)(r.h4,{id:"设备数值",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备数值",children:"#"}),"设备数值"]}),`
`,(0,i.jsxs)(r.h5,{id:"能量",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能量",children:"#"}),"能量"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Total charged energy"}),"（kWh）：累计总充电能量。这是推荐在 Home Assistant 能源仪表盘中使用的传感器。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Charged energy"}),"（kWh）：最近一次充电会话的充电能量。虽然可以使用，但不建议在 Home Assistant 能源仪表盘中使用此传感器，因为它会在每次会话后重置。"]}),`
`]}),`
`,(0,i.jsxs)(r.h5,{id:"功率流",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#功率流",children:"#"}),"功率流"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Offered charging current"}),"（A）：发送给电动车的最大电流信号。这可能与设置的充电电流不同，例如在负载管理进行限制时。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Peak power"}),"**（W）：最近一次充电会话中的最高功率。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Total active power"}),"（W）：所有相位的总有功功率。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Total reactive power"}),"**（var）：所有相位的总无功功率。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Total apparent power"}),"**（VA）：所有相位的总视在功率。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Total power factor"}),"**（%）：所有相位的功率因数。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Average voltage"}),"（V）：所有相位的平均电压，包括未充电时。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Powerflow grid frequency"}),"**（Hz）：功率流数据中报告的电网频率。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"L1 voltage"}),"**（V）：L1 相的电压。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"L1 current"}),"（A）：L1 相的电流。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"L1 active power"}),"（W）：L1 相的有功功率。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"L1 reactive power"}),"**（var）：L1 相的无功功率。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"L1 apparent power"}),"**（VA）：L1 相的视在功率。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"L1 power factor"}),"**（%）：L1 相的功率因数。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"L2 voltage"}),"**（V）：L2 相的电压。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"L2 current"}),"（A）：L2 相的电流。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"L2 active power"}),"（W）：L2 相的有功功率。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"L2 reactive power"}),"**（var）：L2 相的无功功率。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"L2 apparent power"}),"**（VA）：L2 相的视在功率。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"L2 power factor"}),"**（%）：L2 相的功率因数。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"L3 voltage"}),"**（V）：L3 相的电压。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"L3 current"}),"（A）：L3 相的电流。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"L3 active power"}),"（W）：L3 相的有功功率。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"L3 reactive power"}),"**（var）：L3 相的无功功率。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"L3 apparent power"}),"**（VA）：L3 相的视在功率。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"L3 power factor"}),"**（%）：L3 相的功率因数。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Neutral current"}),"**（A）：中性线（N）上的电流。"]}),`
`]}),`
`,(0,i.jsxs)(r.h5,{id:"常规-1",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常规-1",children:"#"}),"常规"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Charging rate"}),"：基于用户定义的电动车平均能耗计算的充电速率，单位为公里/小时。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Vehicle connected since"}),"：根据设备报告的连接时间得出的时间戳。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Vehicle charging time"}),"（s）：最近一次充电会话的充电时间。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Status"}),`：充电状态。状态可以是以下之一：
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.em,{children:"Standby"}),"（状态：",(0,i.jsx)(r.code,{children:"standby"}),"）：未连接车辆，充电器处于空闲状态。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.em,{children:"Connected"}),"（状态：",(0,i.jsx)(r.code,{children:"connected"}),"）：车辆已连接并就绪。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.em,{children:"Charging"}),"（状态：",(0,i.jsx)(r.code,{children:"charging"}),"）：车辆正在充电。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.em,{children:"Error"}),"（状态：",(0,i.jsx)(r.code,{children:"error"}),"）：充电器报告了错误。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.em,{children:"Wakeup"}),"（状态：",(0,i.jsx)(r.code,{children:"wakeup"}),"）：充电器正在唤醒或准备会话。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Charge count"}),"：车辆插拔充电次数。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"RCD trigger"}),"：指示 RCD 是否被触发以及触发类型。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Warning"}),"：设备报告的当前警告代码。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Error"}),"：设备报告的当前错误代码。"]}),`
`]}),`
`,(0,i.jsxs)(r.h5,{id:"温度",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#温度",children:"#"}),"温度"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Housing temperature"}),"（°C）：NRGkick 外壳温度。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Connector L1 temperature"}),"（°C）：配件第 1 相温度。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Connector L2 temperature"}),"（°C）：配件第 2 相温度。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Connector L3 temperature"}),"（°C）：配件第 3 相温度。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Domestic plug 1 temperature"}),"（°C）：家用配件第 1 引脚温度。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Domestic plug 2 temperature"}),"（°C）：家用配件第 2 引脚温度。"]}),`
`]}),`
`,(0,i.jsx)(h.P,{type:"important",title:"Important",children:(0,i.jsxs)(r.p,{children:[`
标记有 ** 的传感器默认处于禁用状态。如果要使用它们，需要先启用。有关如何操作的详细信息，请参阅`,(0,i.jsx)(r.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"启用或禁用实体"}),"文档。"]})}),`
`,(0,i.jsxs)(r.h3,{id:"设备跟踪器",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备跟踪器",children:"#"}),"设备跟踪器"]}),`
`,(0,i.jsx)(r.p,{children:"该集成会创建以下设备跟踪器："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"GPS tracker"}),"：设备当前位置（经纬度）和位置精度。"]}),`
`]}),`
`,(0,i.jsx)(r.p,{children:"该设备跟踪器仅在 NRGkick SIM 型号上可用。"}),`
`,(0,i.jsxs)(r.h3,{id:"控制项",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制项",children:"#"}),"控制项"]}),`
`,(0,i.jsx)(r.p,{children:"该集成会创建以下控制项。"}),`
`,(0,i.jsxs)(r.h4,{id:"开关",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Charging enabled"}),"：打开以启用充电。关闭以暂停充电。"]}),`
`]}),`
`,(0,i.jsxs)(r.h4,{id:"数字输入",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字输入",children:"#"}),"数字输入"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Charging current"}),"（A）：设置充电电流（6 A 至您的设备和所连接配件支持的最大值）。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Phase count"}),"：设置相数（1 至 3，取决于所连接的配件）。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Energy limit"}),"（Wh）：为当前充电会话设置能量限制（0 = 无限制）。"]}),`
`]}),`
`,(0,i.jsxs)(r.h3,{id:"关键实体",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关键实体",children:"#"}),"关键实体"]}),`
`,(0,i.jsxs)(r.p,{children:["实体 ID 取决于设备在 Home Assistant 中的名称。以下示例假设默认设备名称为 ",(0,i.jsx)(r.code,{children:"NRGkick"}),"。"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.code,{children:"sensor.nrgkick_offered_charging_current"}),"：发送的充电电流。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.code,{children:"sensor.nrgkick_charged_energy"}),"：充电能量。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.code,{children:"sensor.nrgkick_total_charged_energy"}),"：累计总充电能量。推荐用于 Home Assistant 能源仪表盘。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.code,{children:"sensor.nrgkick_status"}),"：充电状态。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.code,{children:"binary_sensor.nrgkick_charge_permitted"}),"：指示当前是否允许充电。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.code,{children:"device_tracker.nrgkick_gps_tracker"}),"：设备当前位置（仅限 SIM 型号）。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.code,{children:"number.nrgkick_charging_current"}),"：设置充电电流。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.code,{children:"number.nrgkick_energy_limit"}),"：为当前充电会话设置能量限制（0 = 无限制）。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.code,{children:"number.nrgkick_phase_count"}),"：设置相数。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.code,{children:"switch.nrgkick_charging_enabled"}),"：打开以启用充电。关闭以暂停充电。"]}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"nrgkick-自动化示例",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#nrgkick-自动化示例",children:"#"}),"NRGkick 自动化示例"]}),`
`,(0,i.jsx)(r.p,{children:"您可以将 NRGkick 控制项与家中的其他传感器结合，构建智能充电自动化。以下是一个入门示例。"}),`
`,(0,i.jsxs)(r.h3,{id:"自动化利用太阳能余量为电动车充电",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化利用太阳能余量为电动车充电",children:"#"}),"自动化：利用太阳能余量为电动车充电"]}),`
`,(0,i.jsx)(r.p,{children:"使用原本会输送到电网的太阳能为电动车充电。此蓝图会根据可用的余电量调整充电电流，可以在 1 相和 3 相之间切换，并在余电不足时暂停充电。"}),`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/blueprint_import/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/blueprint_import.svg",alt:"Open Import blueprint in your Home Assistant instance."})})}),`
`,(0,i.jsx)(r.p,{children:"要使用此蓝图，您需要一个电网功率传感器，用于测量电网接入点的功率，包括 NRGkick 使用的功率。该传感器必须至少每 10 秒更新一次。仅靠太阳能发电传感器是不够的。"}),`
`,(0,i.jsx)(r.p,{children:"该蓝图使用以下 NRGkick 实体："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.strong,{children:"Total active power"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.strong,{children:"Charging enabled"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.strong,{children:"Charging current"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.strong,{children:"Phase count"})}),`
`]}),`
`,(0,i.jsxs)(r.p,{children:["在自动化开启期间，它会控制充电。如果想改为从电网充电，请关闭该自动化。有关设置的完整列表，请参阅",(0,i.jsx)(r.a,{href:"https://community.home-assistant.io/t/nrgkick-charge-your-ev-from-solar-surplus-dynamic-current-1-3-phase-switching/1027907",rel:"noopener noreferrer",target:"_blank",children:"社区论坛上的蓝图讨论"}),"。"]}),`
`,(0,i.jsxs)(r.h2,{id:"数据更新",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(r.p,{children:"该集成通过 轮询 方式从设备获取更新。"}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"轮询间隔：30 秒。"}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"已知限制",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:["该集成只能提供通过 NRGkick 本地 JSON API 可用的监控数据和控制项。仅在 NRGkick 应用中可用且未通过本地 JSON API 公开的设置和功能无法从 Home Assistant 管理（例如定时充电、太阳能充电）。不过，您可以使用可用的控制项和自动化在 Home Assistant 中构建类似功能。对于太阳能充电，您可以使用",(0,i.jsx)(r.a,{href:"#automation-charge-your-ev-from-solar-surplus",children:"太阳能余量充电蓝图"}),"。"]}),`
`,(0,i.jsx)(r.li,{children:"SIM 专属实体（如蜂窝传感器和 GPS 设备跟踪器）仅在支持 SIM 的型号上可用，因为只有这些设备提供相关数据。"}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"故障排除",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(r.h3,{id:"无法连接到设备",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法连接到设备",children:"#"}),"无法连接到设备"]}),`
`,(0,i.jsx)(r.p,{children:"如果设置因连接错误而失败："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"确认设备在您的网络中可达（例如启动 NRGkick 应用或在网页浏览器中输入设备 IP）。"}),`
`,(0,i.jsx)(r.li,{children:"确认已在 NRGkick 应用中启用 REST JSON API。"}),`
`,(0,i.jsx)(r.li,{children:"如果您使用了身份验证，请核对用户名和密码。"}),`
`]}),`
`,(0,i.jsxs)(r.h3,{id:"实体显示不可用",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体显示不可用",children:"#"}),"实体显示不可用"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"确认设备已通电并连接到 Wi-Fi 网络。"}),`
`,(0,i.jsx)(r.li,{children:"有时 NRGkick 设备在您的网络中不可达。可以通过拔掉设备电源、等待 30 秒后重新插上来重启设备。"}),`
`,(0,i.jsxs)(r.li,{children:["在 ",(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 下，选择 ",(0,i.jsx)(r.strong,{children:"NRGkick"}),"，然后重新加载该集成。"]}),`
`]}),`
`,(0,i.jsxs)(r.h3,{id:"部分相位传感器缺失或显示未知",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#部分相位传感器缺失或显示未知",children:"#"}),"部分相位传感器缺失或显示未知"]}),`
`,(0,i.jsx)(r.p,{children:"在使用单相电源充电时，这是正常现象。这些传感器通常只在三相电源可用且处于活动状态时才提供数值。"}),`
`,(0,i.jsxs)(r.h2,{id:"移除集成",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(r.p,{children:"此集成遵循标准的集成移除流程。"}),`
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
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...n.R(),...e.components};return r?(0,i.jsx)(r,{...e,children:(0,i.jsx)(d,{...e})}):d(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fnrgkick.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"不支持的设备",text:"不支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"配置选项",text:"配置选项",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"设备信息",text:"设备信息",depth:4},{id:"设备数值",text:"设备数值",depth:4},{id:"设备跟踪器",text:"设备跟踪器",depth:3},{id:"控制项",text:"控制项",depth:3},{id:"开关",text:"开关",depth:4},{id:"数字输入",text:"数字输入",depth:4},{id:"关键实体",text:"关键实体",depth:3},{id:"nrgkick-自动化示例",text:"NRGkick 自动化示例",depth:2},{id:"自动化利用太阳能余量为电动车充电",text:"自动化：利用太阳能余量为电动车充电",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"无法连接到设备",text:"无法连接到设备",depth:3},{id:"实体显示不可用",text:"实体显示不可用",depth:3},{id:"部分相位传感器缺失或显示未知",text:"部分相位传感器缺失或显示未知",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"NRGkick",headingTitle:"NRGkick",frontmatter:{title:"NRGkick",ha_release:2026.2,ha_domain:"nrgkick",related:[{url:"https://www.nrgkick.com/"},{title:"NRGkick 网站"}],ha_integration_type:"device",ha_category:["EV charging"],ha_iot_class:"Local Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@andijakl"],ha_platforms:["binary_sensor","device_tracker","diagnostics","number","sensor","switch"],description:"通过本地 REST JSON API 集成 NRGkick Gen2 便携式电动车充电器。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"通过本地 REST JSON API 集成 NRGkick Gen2 便携式电动车充电器。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(r,{},{default:l})}}]);