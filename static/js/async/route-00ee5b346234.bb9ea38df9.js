"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["uv"],{WX(s,e,r){r.N(e);var i=r.r("X1"),n=r.r("l");function l(s){let e={a:"a",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"powersensor",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#powersensor",children:"#"}),"Powersensor"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Powersensor"})," 集成 集成可将 ",(0,i.jsx)(e.a,{href:"https://www.powersensor.com.au",rel:"noopener noreferrer",target:"_blank",children:"Powersensor"})," 设备接入 Home Assistant。该集成让您可以查看 Powersensor 插座和传感器的数据，并在自动化中使用它们。"]}),`
`,(0,i.jsxs)(e.h2,{id:"支持的设备",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(e.p,{children:"以下设备已知可被该集成支持："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"固件版本 >=8129 的 Powersensor 插座"}),`
`,(0,i.jsx)(e.li,{children:"固件版本 >=8129 的 Powersensor 传感器"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"不支持的设备",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的设备",children:"#"}),"不支持的设备"]}),`
`,(0,i.jsx)(e.p,{children:"运行固件版本 <8129 的设备不受支持，应进行升级；不过固件版本 >=8100 的设备在 Home Assistant 中可能具有部分功能。"}),`
`,(0,i.jsxs)(e.h2,{id:"前提条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsx)(e.p,{children:"在设置此集成之前，请确保满足以下条件："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"您的 Powersensor 插座已通电并连接到 Wi-Fi，且与 Home Assistant 处于同一网络"}),`
`,(0,i.jsxs)(e.li,{children:[`您的 Powersensor 传感器位于至少一个插座的信号范围内
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"传感器不会通过本地网络发送数据。它们通过蓝牙将数据发送到附近的插座，由插座转发给 Home Assistant。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`您的插座和传感器已在 Powersensor 移动应用中完成设置
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"该应用会引导您安装插座和传感器。Home Assistant 不使用该应用，因此即使您之后删除它，集成仍会继续工作。但您仍需要该应用来对安装进行更改，例如添加传感器或重新安装传感器以测量其他对象。"}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.li,{children:"您的设备运行固件版本 8129 或更高（可通过 Powersensor 移动应用检查）"}),`
`,(0,i.jsxs)(e.li,{children:[`Home Assistant 与您的 Powersensor 插座之间允许 UDP 和组播流量
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"Home Assistant 使用 mDNS 发现您的插座，而 mDNS 依赖组播。如果您的网络阻止组播（例如在不同 VLAN 之间），Home Assistant 将无法发现您的插座。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 Powersensor hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=powersensor_au",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=powersensor_au",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"Powersensor"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"重新配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新配置",children:"#"}),"重新配置"]}),`
`,(0,i.jsx)(e.p,{children:"每个 Powersensor 传感器都有一个角色，用于描述它所测量的对象：您家的市电供应、太阳能电池板、水，或单个电器。角色决定了传感器拥有哪些实体，以及家庭视图使用哪些传感器。传感器通常会根据您在 Powersensor 应用中的设置方式自行报告其角色。"}),`
`,(0,i.jsx)(e.p,{children:"一些较旧的传感器（第 6 版）可能会丢失其角色，例如在电池耗尽时，并且不再重新报告。您可以在 Home Assistant 中设置这些传感器的角色："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Powersensor"})," 集成上，选择三点 [mdi:dots-vertical] 菜单，然后选择 ",(0,i.jsx)(e.strong,{children:"Reconfigure"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择所示传感器的 ",(0,i.jsx)(e.strong,{children:"Role"}),"，然后选择 ",(0,i.jsx)(e.strong,{children:"Next"})," 以转到下一个传感器。"]}),`
`,(0,i.jsxs)(e.li,{children:["对于最后一个传感器，选择 ",(0,i.jsx)(e.strong,{children:"Submit"}),"。Home Assistant 会重新加载集成以应用新角色。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"传感器自行报告的角色始终具有最高优先级。如果传感器报告了不同的角色，它将替换您在此处设置的角色。要更改自行报告角色的传感器的角色，请在 Powersensor 应用中从您的安装中移除该传感器，然后以新角色重新安装。"}),`
`,(0,i.jsx)(e.p,{children:"集成找到至少一个传感器后，您就可以重新配置它。"}),`
`,(0,i.jsxs)(e.h2,{id:"支持的功能",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Powersensor"})," 集成提供以下实体。"]}),`
`,(0,i.jsxs)(e.h3,{id:"传感器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsx)(e.p,{children:"传感器拥有哪些实体取决于其角色。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Battery"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：传感器的电池电量。这是一个估计值，请参阅",(0,i.jsx)(e.a,{href:"#known-limitations",children:"已知限制"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Available for"}),"：所有传感器"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Power"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：传感器测量的功率。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Available for"}),"：具有市电、太阳能或电器角色的传感器"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Energy"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：传感器测量的总能量。传感器测量双向流动的能量，因此该值既可能上升也可能下降。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Available for"}),"：具有市电、太阳能或电器角色的传感器"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Volume flow rate"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：传感器测量的水流速率。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Available for"}),"：具有水角色的传感器"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Remarks"}),"：如果它一直不可用，请参阅",(0,i.jsx)(e.a,{href:"#troubleshooting",children:"故障排除"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Water"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：传感器测量的总水量。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Available for"}),"：具有水角色的传感器"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Remarks"}),"：如果它一直不可用，请参阅",(0,i.jsx)(e.a,{href:"#troubleshooting",children:"故障排除"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Device role"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：传感器当前的角色。如果传感器尚无角色，则显示 ",(0,i.jsx)(e.strong,{children:"Unknown"}),"，请参阅",(0,i.jsx)(e.a,{href:"#reconfiguration",children:"重新配置"}),"。如果传感器报告了 Home Assistant 不支持的角色，则显示 ",(0,i.jsx)(e.strong,{children:"Unsupported"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Available for"}),"：所有传感器"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Remarks"}),"：诊断实体"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Signal strength (Bluetooth)"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：传感器与转发其数据的插座之间的蓝牙信号强度。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Available for"}),"：所有传感器"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Remarks"}),"：诊断实体"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"插座",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#插座",children:"#"}),"插座"]}),`
`,(0,i.jsx)(e.p,{children:"每个插座都有以下实体。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Power"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：连接到插座的电器使用的功率。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Voltage"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：插座处的市电电压。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Remarks"}),"：此实体默认禁用"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Apparent current"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：连接到插座的电器汲取的总电流。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Remarks"}),"：此实体默认禁用"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Active current"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：与电压同相并向电器输送功率的那部分电流。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Remarks"}),"：此实体默认禁用"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Reactive current"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：与电压不同相且不向电器输送功率的那部分电流。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Remarks"}),"：此实体默认禁用"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Energy"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：连接到插座的电器使用的总能量。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Device role"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：插座的角色，始终为 ",(0,i.jsx)(e.strong,{children:"Appliance"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Remarks"}),"：诊断实体"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"家庭视图",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#家庭视图",children:"#"}),"家庭视图"]}),`
`,(0,i.jsxs)(e.p,{children:["该集成会添加一个 ",(0,i.jsx)(e.strong,{children:"Household view"})," 设备，将您的市电和太阳能传感器的读数合并为整个家庭的各项数据。一旦 Home Assistant 找到市电传感器，其实体就会出现。一旦同时找到太阳能传感器，太阳能相关实体就会出现。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Power - home use"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：您的家庭正在使用的功率。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Available for"}),"：拥有市电传感器的家庭"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Power - from grid"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：您的家庭从电网汲取的功率。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Available for"}),"：拥有市电传感器的家庭"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Energy - home usage"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：您的家庭已使用的总能量。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Available for"}),"：拥有市电传感器的家庭"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Energy - from grid"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：您的家庭已从电网汲取的总能量。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Available for"}),"：拥有市电传感器的家庭"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Power - to grid"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：您的家庭正输送到电网的功率。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Available for"}),"：同时拥有市电传感器和太阳能传感器的家庭"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Power - solar generation"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：您的太阳能电池板正在产生的功率。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Available for"}),"：同时拥有市电传感器和太阳能传感器的家庭"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Energy - to grid"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：您的家庭已输送到电网的总能量。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Available for"}),"：同时拥有市电传感器和太阳能传感器的家庭"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Energy - solar generation"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：您的太阳能电池板已产生的总能量。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Available for"}),"：同时拥有市电传感器和太阳能传感器的家庭"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"动作",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作",children:"#"}),"动作"]}),`
`,(0,i.jsx)(e.p,{children:"此集成不提供任何自定义动作。"}),`
`,(0,i.jsxs)(e.h2,{id:"已知限制",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"家庭视图仅在所有传感器都在报告数据时才计算各项数据。如果您的市电或太阳能传感器停止报告，家庭视图实体会保留其最后的值并停止更新，直到它重新开始报告。如果您的家庭不再使用太阳能（例如搬家后），请在 Powersensor 应用中重新设置您的插座和传感器，然后移除该集成并重新添加。"}),`
`,(0,i.jsx)(e.li,{children:"该集成在每个网络上仅支持一个 Powersensor 安装。一个安装包含一个市电传感器和至多一个太阳能传感器，而 Home Assistant 无法判断插座或传感器属于哪个安装。如果您的网络上有多个市电或太阳能传感器（因为有多个安装，或某个安装设置不正确），家庭视图会合并来自错误传感器的读数并显示错误的数据。每个传感器自身的实体仍会显示正确的值。要解决此问题，请将安装恢复出厂设置，并在 Powersensor 应用中重新设置。"}),`
`,(0,i.jsx)(e.li,{children:"更改传感器的角色不会移除属于其先前角色的实体。角色更改通常是暂时的，移除这些实体也会移除它们记录的历史数据。Home Assistant 重启后，不再匹配传感器角色的实体将显示为不可用，您可以删除不再需要的实体。"}),`
`,(0,i.jsx)(e.li,{children:"您在 Home Assistant 中设置的角色会在传感器自行报告角色时立即被替换。要更改自行报告角色的传感器的角色，请在 Powersensor 应用中从您的安装中移除该传感器，然后以新角色重新安装。"}),`
`,(0,i.jsx)(e.li,{children:"传感器在 Home Assistant 中不会与特定插座绑定。信号范围内的任何插座都可以转发传感器的数据，当传感器无法连接到当前插座时，它会转移到另一个插座。如果您移除一个插座，其传感器可能需要几个小时才能找到另一个插座，在此之前它们的实体将不可用。"}),`
`,(0,i.jsx)(e.li,{children:"电池电量是根据电池电压估算的，因此只是近似值。"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"故障排除",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"水传感器实体持续不可用"}),`
`,(0,i.jsxs)(e.h3,{id:"症状volume-flow-rate-和-water-显示为不可用",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状volume-flow-rate-和-water-显示为不可用",children:"#"}),"症状：Volume flow rate 和 Water 显示为不可用"]}),`
`,(0,i.jsxs)(e.p,{children:["水传感器的 ",(0,i.jsx)(e.strong,{children:"Volume flow rate"})," 和 ",(0,i.jsx)(e.strong,{children:"Water"})," 实体显示为不可用且不更新。"]}),`
`,(0,i.jsxs)(e.h4,{id:"解决方法",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsx)(e.p,{children:"水传感器可能缺少其水表量程设置。要设置它："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:"在 Powersensor 应用中，打开水传感器的设备页面。"}),`
`,(0,i.jsxs)(e.li,{children:["设置 ",(0,i.jsx)(e.strong,{children:"Water meter scale"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"移除设备",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除设备",children:"#"}),"移除设备"]}),`
`,(0,i.jsx)(e.p,{children:"要从 Home Assistant 中移除不再使用的插座或传感器："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:"拔下插座，或关闭传感器。"}),`
`,(0,i.jsx)(e.li,{children:"等待大约 5 分钟，直到 Home Assistant 停止从其接收数据。"}),`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，选择 ",(0,i.jsx)(e.strong,{children:"Powersensor"}),"，然后选择该设备。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择三点 [mdi:dots-vertical] 菜单，然后选择 ",(0,i.jsx)(e.strong,{children:"Delete"}),"。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"仍在网络上的设备无法被删除，因为它会随下一次读数重新出现。家庭视图无法被删除。"}),`
`,(0,i.jsxs)(e.h2,{id:"移除集成",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。"}),`
`,(0,i.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"设备"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集线器"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"服务"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["要确认，请选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(e.strong,{children:"移除"}),"或",(0,i.jsx)(e.strong,{children:"保留"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(l,{...s})}):l(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fpowersensor_au.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"不支持的设备",text:"不支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"重新配置",text:"重新配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"插座",text:"插座",depth:3},{id:"家庭视图",text:"家庭视图",depth:3},{id:"动作",text:"动作",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"症状volume-flow-rate-和-water-显示为不可用",text:"症状：Volume flow rate 和 Water 显示为不可用",depth:3},{id:"解决方法",text:"解决方法",depth:4},{id:"移除设备",text:"移除设备",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Powersensor",headingTitle:"Powersensor",frontmatter:{title:"Powersensor",ha_release:2026.12,ha_domain:"powersensor_au",related:[{url:"https://dius.github.io/homeassistant-powersensor/"},{title:"Powersensor 外部集成文档"}],ha_integration_type:"hub",ha_category:["Meters & monitoring","Meters & leak detection"],ha_iot_class:"Local Push",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@jasaw","@alex-romanenko"],ha_platforms:["sensor"],description:"如何将 Powersensor 插座和传感器与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何将 Powersensor 插座和传感器与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:t})}}]);