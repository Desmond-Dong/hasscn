"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["97s"],{ssB(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l"),d=r.r("A");function h(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"e3dc",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#e3dc",children:"#"}),"E3/DC"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"E3/DC"})," 集成 通过 Modbus TCP 将 Home Assistant 连接到 HagerEnergy 的 E3/DC 家庭电站。它会读取太阳能、电池、家庭、电网和壁挂式充电桩之间的功率流。"]}),`
`,(0,n.jsxs)(e.h2,{id:"使用场景",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"查看电能流向。太阳能发电、电池充电和放电、家庭用电以及电网取电和馈电都是实时传感器。"}),`
`,(0,n.jsx)(e.li,{children:"利用多余太阳能运行电器。当太阳能功率超过家庭用电量时，启动大功率负载。"}),`
`,(0,n.jsx)(e.li,{children:"了解家庭何时使用备用电源。应急电源传感器显示电站何时在电网故障期间为家庭供电。"}),`
`,(0,n.jsxs)(e.li,{children:["注意备用电源何时未就绪。",(0,n.jsx)(e.strong,{children:"应急电源就绪"}),"二进制传感器显示电站能否切换到应急电源。切换后能为家庭供电多久取决于电池的荷电状态，这由",(0,n.jsx)(e.strong,{children:"电池"}),"传感器显示。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"支持的设备",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,n.jsx)(e.p,{children:'该集成支持 Modbus 接口使用 E3/DC 协议（"Simple Mode"）的 E3/DC 家庭电站，例如 S10 E、S10 E PRO、S10 X、S20 X PRO 和 E3/DC one，以及运行 Q10 和 P10 固件系列的系统。'}),`
`,(0,n.jsx)(e.p,{children:"较新的固件版本会增加寄存器：版本 2025_06 引入的故障安全超时，版本 2025_43 引入的逆变器模式，以及版本 2026_04 引入的电池限制和储能电量。SG Ready 状态随 32 位功率表数值提供。集成会在设置期间检查你的固件提供其中哪些寄存器，并只添加匹配的实体。固件更新后，请重新加载集成。"}),`
`,(0,n.jsxs)(e.h2,{id:"不支持的设备",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的设备",children:"#"}),"不支持的设备"]}),`
`,(0,n.jsx)(e.p,{children:"不支持 Modbus 接口的 SunSpec 协议模式。仅能通过 RSCP 协议访问的 E3/DC 系统也不受支持。"}),`
`,(0,n.jsxs)(e.h2,{id:"先决条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#先决条件",children:"#"}),"先决条件"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["在电站上，转到 ",(0,n.jsx)(e.strong,{children:"主菜单"})," > ",(0,n.jsx)(e.strong,{children:"智能功能"})," > ",(0,n.jsx)(e.strong,{children:"智能家居"})," > ",(0,n.jsx)(e.strong,{children:"Modbus"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["开启 ",(0,n.jsx)(e.strong,{children:"Modbus"}),"，并将 ",(0,n.jsx)(e.strong,{children:"协议"})," 设置为 ",(0,n.jsx)(e.strong,{children:"E3DC"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["记下端口。默认值为 ",(0,n.jsx)(e.code,{children:"502"}),"。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"电站只应答来自其自身子网内设备的 Modbus 请求。"}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 E3/DC device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=e3dc",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(e.p,{children:[`E3/DC 可以被 Home Assistant 自动发现。如果发现了一个实例，
它将显示为 `,(0,n.jsx)(e.strong,{children:"已发现"}),"。然后您就可以立即进行设置。"]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(e.p,{children:`如果没有被自动发现，别担心！您可以设置一个
手动集成条目：`}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[`在右下角，选择
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=e3dc",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"E3/DC"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"主机"})}),"：电站的主机名或 IP 地址。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"端口"})}),"：在电站的智能家居菜单中设置的 Modbus TCP 端口。默认值为 ",(0,n.jsx)(e.code,{children:"502"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["发现的电站会在默认端口 ",(0,n.jsx)(e.code,{children:"502"})," 上设置。如果你设置了其他端口，请手动添加集成。"]}),`
`,(0,n.jsx)(d.P,{type:"note",title:"Note",children:(0,n.jsx)(e.p,{children:`
Home Assistant 可以在多个集成之间共享 Modbus 连接。如果另一个集成已经与同一电站通信，则会共享该连接，而不是再打开第二个连接。`})}),`
`,(0,n.jsxs)(e.h2,{id:"重新配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新配置",children:"#"}),"重新配置"]}),`
`,(0,n.jsx)(e.p,{children:"如果电站获得新的 IP 地址，或你更改了它的 Modbus 端口，你可以在不移除集成的情况下更新条目："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，然后选择 ",(0,n.jsx)(e.strong,{children:"E3/DC"})," 集成。"]}),`
`,(0,n.jsxs)(e.li,{children:["在电站条目旁边，选择三点菜单 [mdi:dots-vertical]，然后选择 ",(0,n.jsx)(e.strong,{children:"重新配置"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["更新 ",(0,n.jsx)(e.strong,{children:"主机"})," 和 ",(0,n.jsx)(e.strong,{children:"端口"}),"，然后选择 ",(0,n.jsx)(e.strong,{children:"提交"}),"。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"集成会再次读取序列号，并且仅当这些设置指向同一电站时才接受新设置。"}),`
`,(0,n.jsx)(e.p,{children:"当 Home Assistant 在新的 IP 地址发现该电站时，它会自行更新主机。"}),`
`,(0,n.jsxs)(e.h2,{id:"支持的功能",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsxs)(e.h3,{id:"传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsx)(e.p,{children:"电站设备具有以下传感器："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"光伏功率"}),"、",(0,n.jsx)(e.strong,{children:"电池功率"}),"、",(0,n.jsx)(e.strong,{children:"家庭用电功率"}),"和",(0,n.jsx)(e.strong,{children:"电网功率"}),"，单位为瓦特。电池功率在放电时为正，在充电时为负。电网功率在从电网取电时为正，在向电网馈电时为负。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"电池"}),"：电池的荷电状态。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"自给自足率"}),"和",(0,n.jsx)(e.strong,{children:"自用电率"}),"，单位为百分比。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"这些传感器取决于已安装的硬件："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"壁挂式充电桩功率"}),"和",(0,n.jsx)(e.strong,{children:"壁挂式充电桩太阳能功率"}),"，单位为瓦特，前提是配置了壁挂式充电桩。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"附加馈线功率"}),"，单位为瓦特，前提是功率表测量附加馈线，例如第二个光伏逆变器。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"应急电源"}),"，前提是电站支持应急电源。它显示应急电源是活动、非活动还是不可用。在 S10 E 和 S10 E PRO 上，",(0,n.jsx)(e.strong,{children:"电机开关关闭"}),"表示应急电源电机开关未处于开启位置。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"集成在启动时会检查壁挂式充电桩和功率表。添加壁挂式充电桩或功率表后，请重新加载集成。"}),`
`,(0,n.jsx)(e.p,{children:"这些传感器取决于固件："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"储能电量"}),"、",(0,n.jsx)(e.strong,{children:"电池容量"}),"、",(0,n.jsx)(e.strong,{children:"最大充电功率"}),"和",(0,n.jsx)(e.strong,{children:"最大放电功率"}),"，前提是电站报告其电池容量。最大放电功率为负值。除储能电量外，其余都是诊断传感器。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"逆变器模式"}),"，一个诊断传感器。它显示正常运行，或空闲、离网节能模式。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"有功功率故障安全超时"}),"和",(0,n.jsx)(e.strong,{children:"无功功率故障安全超时"}),"，默认禁用的诊断传感器。它们显示有功功率或无功功率设定值保持多长时间。超时为 0 会关闭故障安全功能。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"SG Ready 状态"}),"，默认禁用的诊断传感器。它显示 SG Ready 运行状态：",(0,n.jsx)(e.strong,{children:"阻断"}),"、",(0,n.jsx)(e.strong,{children:"正常运行"}),"、",(0,n.jsx)(e.strong,{children:"建议开启"}),"或",(0,n.jsx)(e.strong,{children:"强制开启"}),"。任何其他值都显示为未知。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"二进制传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,n.jsx)(e.p,{children:"电站设备具有以下二进制传感器："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"充电已锁定"}),"和",(0,n.jsx)(e.strong,{children:"放电已锁定"}),"：能量管理系统已阻止电池工作。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"应急电源就绪"}),"：电池充电后即可使用应急电源。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"充电受预测限制"}),"：天气预报会根据预期日照限制充电容量。这显示当前是否正在发生这种情况，并不表示预测设置是否已开启。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"馈入受限"}),"：由于达到最大馈入量，输出受到限制。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"充电锁定时间段"}),"和",(0,n.jsx)(e.strong,{children:"放电锁定时间段"}),"：来自 ",(0,n.jsx)(e.strong,{children:"Smart Charge"})," 的锁定时间处于活动状态。默认禁用。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"数据更新",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(e.p,{children:"集成每 5 秒轮询一次电站。"}),`
`,(0,n.jsxs)(e.h2,{id:"示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,n.jsxs)(e.h3,{id:"能源仪表盘",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能源仪表盘",children:"#"}),"能源仪表盘"]}),`
`,(0,n.jsxs)(e.p,{children:["电站报告功率，但不报告电能总量。",(0,n.jsx)(e.strong,{children:"能源"}),"仪表盘可以根据功率传感器创建电能传感器。这些传感器在你创建它们时开始计数。"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"光伏功率"}),"从不为负，因此仪表盘可以直接使用它："]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_energy/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_energy.svg",alt:"Open Settings > Dashboards > Energy in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"太阳能电池板"})," 下，选择 ",(0,n.jsx)(e.strong,{children:"添加太阳能发电"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"光伏功率"})," 作为功率传感器，然后选择 ",(0,n.jsx)(e.strong,{children:"保存"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"创建"})," 以创建电能传感器。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"电网功率"}),"和",(0,n.jsx)(e.strong,{children:"电池功率"}),"会随功率流向改变符号。仪表盘需要每个方向一个功率传感器，因此请先将它们各自拆分为两个："]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/helpers/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/helpers.svg",alt:"Open Settings > Devices & services > Helpers in your Home Assistant instance."})}),"，然后选择 ",(0,n.jsx)(e.strong,{children:"创建辅助元素"})," > ",(0,n.jsx)(e.strong,{children:"模板"})," > ",(0,n.jsx)(e.strong,{children:"传感器"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["为下面的每个模板创建一个传感器。将单位设置为 ",(0,n.jsx)(e.strong,{children:"W"}),"，设备类别设置为 ",(0,n.jsx)(e.strong,{children:"功率"}),"，状态类别设置为 ",(0,n.jsx)(e.strong,{children:"测量"}),`。将实体 ID 替换为你的电站的实体 ID。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["电网取电：",(0,n.jsx)(e.code,{children:"{{ max(states('sensor.e3_dc_s10_x_grid_power') | float(0), 0) }}"})]}),`
`,(0,n.jsxs)(e.li,{children:["电网馈电：",(0,n.jsx)(e.code,{children:"{{ max(-(states('sensor.e3_dc_s10_x_grid_power') | float(0)), 0) }}"})]}),`
`,(0,n.jsxs)(e.li,{children:["电池充电：",(0,n.jsx)(e.code,{children:"{{ max(-(states('sensor.e3_dc_s10_x_battery_power') | float(0)), 0) }}"})]}),`
`,(0,n.jsxs)(e.li,{children:["电池放电：",(0,n.jsx)(e.code,{children:"{{ max(states('sensor.e3_dc_s10_x_battery_power') | float(0), 0) }}"})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["在每个表单中，在 ",(0,n.jsx)(e.strong,{children:"附加选项"})," 下，将电网传感器的 ",(0,n.jsx)(e.strong,{children:"可用性"})," 设置为 ",(0,n.jsx)(e.code,{children:"{{ has_value('sensor.e3_dc_s10_x_grid_power') }}"}),"，或将电池传感器的 ",(0,n.jsx)(e.strong,{children:"可用性"})," 设置为 ",(0,n.jsx)(e.code,{children:"{{ has_value('sensor.e3_dc_s10_x_battery_power') }}"}),"。这样，当电站无法访问时，这些传感器将不可用。否则，电能传感器会将那段时间计为 0 W。"]}),`
`,(0,n.jsxs)(e.li,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_energy/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_energy.svg",alt:"Open Settings > Dashboards > Energy in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"电网"})," 下，选择 ",(0,n.jsx)(e.strong,{children:"添加电网连接"}),"。将 ",(0,n.jsx)(e.strong,{children:"功率测量类型"})," 设置为 ",(0,n.jsx)(e.strong,{children:"两个传感器"}),"，选择电网取电和馈电传感器，然后选择 ",(0,n.jsx)(e.strong,{children:"保存"}),"。然后选择 ",(0,n.jsx)(e.strong,{children:"创建"})," 以创建电能传感器。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"家庭电池储能"})," 下，选择 ",(0,n.jsx)(e.strong,{children:"添加电池系统"}),"。在 ",(0,n.jsx)(e.strong,{children:"你的电池测量什么？"})," 下，选择 ",(0,n.jsx)(e.strong,{children:"仅总输入和输出"}),"。将 ",(0,n.jsx)(e.strong,{children:"功率测量类型"})," 设置为 ",(0,n.jsx)(e.strong,{children:"两个传感器"}),"，选择电池放电和充电传感器，然后选择 ",(0,n.jsx)(e.strong,{children:"保存"}),"。然后选择 ",(0,n.jsx)(e.strong,{children:"创建"})," 以创建电能传感器。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"已知限制",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"该集成只从电站读取数据。它无法更改电站的设置，也无法控制电池。"}),`
`,(0,n.jsxs)(e.li,{children:["电站不报告电能计数器。要跟踪电能，例如在能源仪表盘中，请基于功率传感器创建一个 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/integration/index.html",children:"Integral"})," 辅助元素。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"壁挂式充电桩功率"}),"和",(0,n.jsx)(e.strong,{children:"壁挂式充电桩太阳能功率"}),"是所有壁挂式充电桩的总和。电站不报告每个壁挂式充电桩的功率。"]}),`
`,(0,n.jsx)(e.li,{children:"电站只报告 E3/DC 自家的壁挂式充电桩。其他制造商的壁挂式充电桩不会显示。"}),`
`,(0,n.jsxs)(e.li,{children:["某些固件（例如 E3/DC One 上的 H20_2026_44）报告的电池容量为 0。此时集成不会创建 ",(0,n.jsx)(e.strong,{children:"储能电量"}),"、",(0,n.jsx)(e.strong,{children:"电池容量"}),"、",(0,n.jsx)(e.strong,{children:"最大充电功率"}),"或",(0,n.jsx)(e.strong,{children:"最大放电功率"}),"传感器。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"故障排查",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排查",children:"#"}),"故障排查"]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"设置提示该设备不是 E3/DC 储能电站"}),`
`,(0,n.jsxs)(e.h3,{id:"症状设备已应答但它不是处于-e3dc-协议模式的-e3dc-电站",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设备已应答但它不是处于-e3dc-协议模式的-e3dc-电站",children:"#"}),'症状："设备已应答，但它不是处于 E3/DC 协议模式的 E3/DC 电站"']}),`
`,(0,n.jsx)(e.p,{children:'添加集成时，表单会显示此错误。已设置的集成会停止，并显示"设备不是处于 E3/DC 协议模式的 E3/DC 电站"。'}),`
`,(0,n.jsxs)(e.h4,{id:"描述",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,n.jsx)(e.p,{children:"集成会检查寄存器 40001 中的 E3/DC 标识符。只有当电站的 Modbus 接口使用 E3/DC 协议时，电站才会报告该标识符。"}),`
`,(0,n.jsxs)(e.h4,{id:"解决方法",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["在电站上，转到 ",(0,n.jsx)(e.strong,{children:"主菜单"})," > ",(0,n.jsx)(e.strong,{children:"智能功能"})," > ",(0,n.jsx)(e.strong,{children:"智能家居"})," > ",(0,n.jsx)(e.strong,{children:"Modbus"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["将 ",(0,n.jsx)(e.strong,{children:"协议"})," 设置为 ",(0,n.jsx)(e.strong,{children:"E3DC"}),"，而不是 ",(0,n.jsx)(e.strong,{children:"SUN_SPEC"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"再次添加集成，或重新加载它。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"设置时连接失败"}),`
`,(0,n.jsxs)(e.h3,{id:"症状连接失败",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状连接失败",children:"#"}),'症状："连接失败"']}),`
`,(0,n.jsx)(e.p,{children:"添加集成时，表单会显示此错误。已设置的集成会持续重试，并且其传感器不可用。"}),`
`,(0,n.jsxs)(e.h4,{id:"描述-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,n.jsx)(e.p,{children:"Home Assistant 在输入的主机和端口上未收到电站的应答。"}),`
`,(0,n.jsxs)(e.h4,{id:"解决方法-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["检查电站的",(0,n.jsx)(e.strong,{children:"智能家居"}),"菜单中是否已开启 Modbus，以及端口是否匹配。"]}),`
`,(0,n.jsx)(e.li,{children:"检查 Home Assistant 是否与电站处于同一子网。电站只应答来自其自身子网内设备的 Modbus 请求。"}),`
`,(0,n.jsxs)(e.li,{children:["检查主机是否为电站当前的 IP 地址。如果已更改，请用新地址",(0,n.jsx)(e.a,{href:"#reconfiguration",children:"重新配置"}),"该条目。为防止地址再次变化，请在路由器中为电站分配固定 IP 地址。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"设置提示序列号不同"}),`
`,(0,n.jsxs)(e.h3,{id:"症状此地址上的设备序列号为-而不是-",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状此地址上的设备序列号为-而不是-",children:"#"}),'症状："此地址上的设备序列号为 …，而不是 …"']}),`
`,(0,n.jsx)(e.p,{children:"之前正常工作的集成会因该错误而停止。"}),`
`,(0,n.jsxs)(e.h4,{id:"描述-2",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,n.jsx)(e.p,{children:"Home Assistant 通过添加集成时读取的序列号来识别你的电站。现在，此条目的主机和端口上有另一台电站应答。例如，你的路由器将该 IP 地址分配给了另一台 E3/DC 电站。"}),`
`,(0,n.jsxs)(e.h4,{id:"解决方法-2",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["如果此条目的电站已移至新的 IP 地址，请用该地址",(0,n.jsx)(e.a,{href:"#reconfiguration",children:"重新配置"}),"该条目。在路由器中设置固定 IP 地址可防止它再次移动。"]}),`
`,(0,n.jsx)(e.li,{children:"如果要改用现在应答的电站，请将其添加为新条目，并删除此条目。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"移除集成",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(e.p,{children:"此集成遵循标准集成移除流程。"}),`
`,(0,n.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"设备"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集线器"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"服务"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["要确认，请选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(e.strong,{children:"移除"}),"或",(0,n.jsx)(e.strong,{children:"保留"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["移除集成后，如果没有其他用途，请在电站的",(0,n.jsx)(e.strong,{children:"智能家居"}),"菜单中关闭 Modbus。"]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(h,{...s})}):h(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fe3dc.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"不支持的设备",text:"不支持的设备",depth:2},{id:"先决条件",text:"先决条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"重新配置",text:"重新配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"示例",text:"示例",depth:2},{id:"能源仪表盘",text:"能源仪表盘",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排查",text:"故障排查",depth:2},{id:"症状设备已应答但它不是处于-e3dc-协议模式的-e3dc-电站",text:'症状："设备已应答，但它不是处于 E3/DC 协议模式的 E3/DC 电站"',depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"症状连接失败",text:'症状："连接失败"',depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"症状此地址上的设备序列号为-而不是-",text:'症状："此地址上的设备序列号为 …，而不是 …"',depth:3},{id:"描述-2",text:"描述",depth:4},{id:"解决方法-2",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"E3/DC",headingTitle:"E3/DC",frontmatter:{title:"E3/DC",ha_categories:["energy.solar_batteries"],ha_release:2026.12,ha_iot_class:"Local Polling",ha_codeowners:["@AlCalzone"],ha_domain:"e3dc",ha_config_flow:!0,ha_integration_type:"device",ha_platforms:["binary_sensor","diagnostics","sensor"],ha_quality_scale:"silver",ha_zeroconf:!0,ha_category:["Solar & batteries"],description:"有关如何通过 Modbus TCP 将 E3/DC 家庭电站与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何通过 Modbus TCP 将 E3/DC 家庭电站与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:t})}}]);