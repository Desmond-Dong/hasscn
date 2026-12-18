"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ywd"],{cpu(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),l=r.r("A");function d(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",h5:"h5",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"xiaomi-home",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#xiaomi-home",children:"#"}),"Xiaomi Home"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Xiaomi Home"})," 集成 集成支持以下设备："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#xiaomi-gateway",children:"小米网关"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#xiaomi-device-tracker",children:"小米设备追踪器"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#xiaomi-air-purifier-air-humidifier-and-standing-fan",children:"小米空气净化器、加湿器和落地扇"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#xiaomi-air-quality-monitor",children:"小米空气质量监测仪"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#xiaomi-ir-remote",children:"小米红外遥控器"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#xiaomi-mi-robot-vacuum",children:"小米米家扫地机器人"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#xiaomi-philips-light",children:"小米飞利浦灯具"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#xiaomi-smart-wi-fi-socket-and-smart-power-strip",children:"小米智能 Wi-Fi 插座和智能插线板"})}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.p,{children:[`大多数 Xiaomi Home 设备通过 Home Assistant 用户界面进行配置。
`,(0,i.jsx)(s.a,{href:"#xiaomi-device-tracker",children:"小米设备追踪器"}),"和",(0,i.jsx)(s.a,{href:"#xiaomi-ir-remote",children:"小米红外遥控器"}),"需要手动进行 YAML 配置。"]}),`
`,(0,i.jsx)(s.p,{children:"在将设备添加到 Home Assistant 之前："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"安装 Xiaomi Home 应用并登录您的账户。"}),`
`,(0,i.jsx)(s.li,{children:"将设备添加到 Xiaomi Home 应用中。"}),`
`,(0,i.jsx)(s.li,{children:"使用 Xiaomi Home 应用，而不是厂商专属应用（例如 Roborock 应用）。"}),`
`]}),`
`,(0,i.jsx)(l.P,{type:"note",title:"Note",children:(0,i.jsxs)(s.p,{children:[`
Xiaomi Home 设备可能无法跨子网或 VLAN 被发现。
有关网络要求和可能的解决方案，请参阅 `,(0,i.jsx)(s.a,{href:"https://python-miio.readthedocs.io/en/latest/troubleshooting.html#discover-devices-across-subnets",rel:"noopener noreferrer",target:"_blank",children:"python-miio 故障排除指南"}),"。"]})}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Xiaomi Home hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=xiaomi_miio",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=xiaomi_miio",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Xiaomi Home"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:`在设置过程中，输入您的 Xiaomi Home 账户凭据，并选择您在 Xiaomi Home 应用中使用的服务器区域。
Home Assistant 会获取设备的连接信息和 API 令牌，然后通过本地网络连接到设备。`}),`
`,(0,i.jsxs)(s.p,{children:["如果您无法使用 Xiaomi Home 账户，请选择",(0,i.jsx)(s.strong,{children:"手动配置（不推荐）"}),`。
您需要设备的 IP 地址和 32 位字符的 API 令牌。
有关查找 API 令牌的说明，请参阅`,(0,i.jsx)(s.a,{href:"#retrieving-the-access-token",children:"获取访问令牌"}),"。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Username"})}),"：您的 Xiaomi Home 账户的电子邮件地址或用户名。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Password"})}),"：您的 Xiaomi Home 账户的密码。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Server region"})}),"：您在 Xiaomi Home 应用中使用的服务器区域。区域列表请参阅",(0,i.jsx)(s.a,{href:"https://www.openhab.org/addons/bindings/miio/#country-servers",rel:"noopener noreferrer",target:"_blank",children:"国家服务器列表"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Configure manually (not recommended)"})}),"：打开此选项，使用设备的 IP 地址和 API 令牌（而不是您的 Xiaomi Home 账户）来设置设备。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"IP address"})}),"：设备的 IP 地址。仅在手动设置设备且 Home Assistant 尚未发现该设备时才需要。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"API token"})}),"：设备的 32 位字符 API 令牌。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"未发现不同子网上的设备"}),`
`,(0,i.jsxs)(s.h3,{id:"症状设备未被发现",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设备未被发现",children:"#"}),"症状：设备未被发现"]}),`
`,(0,i.jsx)(s.p,{children:"当您的 Xiaomi Home 设备与 Home Assistant 位于不同子网或 VLAN 时，无法被发现。"}),`
`,(0,i.jsxs)(s.h4,{id:"描述",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"Xiaomi Home 设备可能无法跨子网或 VLAN 进行通信。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.p,{children:["有关网络要求和可能的解决方案，请参阅 ",(0,i.jsx)(s.a,{href:"https://python-miio.readthedocs.io/en/latest/troubleshooting.html#discover-devices-across-subnets",rel:"noopener noreferrer",target:"_blank",children:"python-miio 故障排除指南"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"未检测到 Roborock 扫地机器人"}),`
`,(0,i.jsxs)(s.h3,{id:"症状扫地机器人未被检测到",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状扫地机器人未被检测到",children:"#"}),"症状：扫地机器人未被检测到"]}),`
`,(0,i.jsx)(s.p,{children:"Xiaomi Home 集成无法发现您的 Roborock 扫地机器人。"}),`
`,(0,i.jsxs)(s.h4,{id:"描述-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"Xiaomi Home 集成要求扫地机器人连接到 Xiaomi Home 应用，而不是 Roborock 应用。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.p,{children:[`将扫地机器人连接到 Xiaomi Home 应用。
更多信息请参阅 `,(0,i.jsx)(s.a,{href:"https://python-miio.readthedocs.io/en/latest/troubleshooting.html#roborock-vacuum-not-detected",rel:"noopener noreferrer",target:"_blank",children:"python-miio 故障排除指南"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"连接时断时续"}),`
`,(0,i.jsxs)(s.h3,{id:"症状设备间歇性不可用",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设备间歇性不可用",children:"#"}),"症状：设备间歇性不可用"]}),`
`,(0,i.jsx)(s.p,{children:"设备在 Home Assistant 中会周期性地停止响应。"}),`
`,(0,i.jsxs)(s.h4,{id:"描述-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"网络访问被阻断可能导致设备停止响应，直到其内部看门狗重启其软件。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.p,{children:["如果您阻断了扫地机器人的互联网访问，请将防火墙配置为拒绝连接（",(0,i.jsx)(s.code,{children:"REJECT"}),"），而不是静默丢弃（",(0,i.jsx)(s.code,{children:"DROP"}),`）。
更多信息请参阅 `,(0,i.jsx)(s.a,{href:"https://python-miio.readthedocs.io/en/latest/troubleshooting.html#intermittent-connection-issues-timeouts-xiaomi-vacuum",rel:"noopener noreferrer",target:"_blank",children:"python-miio 故障排除指南"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"小米网关",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#小米网关",children:"#"}),"小米网关"]}),`
`,(0,i.jsx)(s.p,{children:"Xiaomi Home 集成 集成允许您控制网关及其连接的子设备。"}),`
`,(0,i.jsxs)(s.h3,{id:"支持的小米网关型号",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的小米网关型号",children:"#"}),"支持的小米网关型号"]}),`





















































`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"网关"}),(0,i.jsx)(s.th,{children:"型号"}),(0,i.jsx)(s.th,{children:"Zigbee ID"}),(0,i.jsx)(s.th,{children:"Home Assistant 支持"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"欧洲版"}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.code,{children:"ZHWG11LM-763"}),", ",(0,i.jsx)(s.code,{children:"DGNWQ05LM"})]}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"lumi.gateway.mieu01"})}),(0,i.jsx)(s.td,{children:"使用 Xiaomi Home 凭据支持"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Aqara 空调伴侣"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"KTBL11LM"})}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"lumi.acpartner.v3"})}),(0,i.jsx)(s.td,{children:"支持"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Aqara 网关"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"ZHWG11LM"})}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"lumi.gateway.aqhm01"})}),(0,i.jsx)(s.td,{children:"支持"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"中国版"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"DGNWG02LM"})}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"lumi.gateway.v3"})}),(0,i.jsx)(s.td,{children:"支持"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Mijia Zigbee 3.0"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"ZNDMWG03LM"})}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"lumi.gateway.mgl03"})}),(0,i.jsx)(s.td,{children:"支持"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Aqara 空调伴侣"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"KTBL01LM"})}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"lumi.acpartner.v1"})}),(0,i.jsx)(s.td,{children:"未测试"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Mi 空调伴侣"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"KTBL02LM"})}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"lumi.acpartner.v2"})}),(0,i.jsx)(s.td,{children:"未测试"})]})]})]}),`
`,(0,i.jsxs)(s.h3,{id:"通过-xiaomi-home-获取已连接的子设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通过-xiaomi-home-获取已连接的子设备",children:"#"}),"通过 Xiaomi Home 获取已连接的子设备"]}),`
`,(0,i.jsxs)(s.p,{children:["某些网关（例如 ",(0,i.jsx)(s.code,{children:"lumi.gateway.mieu01"}),`）无法在本地获取已连接的子设备。
要添加其子设备，请使用 Xiaomi Home 服务。`]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"在设置过程中，提供您的 Xiaomi Home 账户凭据。"}),`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"Xiaomi Home"}),"，然后选择网关旁边的齿轮图标 [mdi:cog-outline]（",(0,i.jsx)(s.strong,{children:"配置"}),"）。"]}),`
`,(0,i.jsxs)(s.li,{children:["打开",(0,i.jsx)(s.strong,{children:"使用 Xiaomi Home 服务获取已连接的子设备"}),"，然后选择",(0,i.jsx)(s.strong,{children:"提交"}),"。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:`Home Assistant 会从 Xiaomi Home 获取子设备，然后通过本地网络控制它们并接收其状态更新。
如果需要凭据但尚未提供，Home Assistant 将启动重新认证流程。`}),`
`,(0,i.jsxs)(s.h3,{id:"网关功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#网关功能",children:"#"}),"网关功能"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"警报"}),"：布防或撤防网关警报，并显示其处于离家布防、已撤防还是布防中状态。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"灯"}),"：打开或关闭网关灯，并设置其亮度和颜色。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"照度"}),"：显示网关测量的照度，单位为勒克斯（lux）。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"支持的子设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的子设备",children:"#"}),"支持的子设备"]}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant 支持以下子设备："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"温湿度传感器（WSDCGQ01LM）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Zigbee ID：",(0,i.jsx)(s.code,{children:"lumi.sensor_ht"})]}),`
`,(0,i.jsx)(s.li,{children:"功能：温度和湿度传感器"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"温湿度传感器（WSDCGQ11LM）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Zigbee ID：",(0,i.jsx)(s.code,{children:"lumi.weather.v1"})]}),`
`,(0,i.jsx)(s.li,{children:"功能：温度、湿度和气压传感器"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"单键墙壁开关（QBKG11LM）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Zigbee ID：",(0,i.jsx)(s.code,{children:"lumi.ctrl_ln1"})]}),`
`,(0,i.jsx)(s.li,{children:"功能：开/关和切换控制，以及负载功率传感器"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"单键墙壁开关（QBKG11LM）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Zigbee ID：",(0,i.jsx)(s.code,{children:"lumi.ctrl_ln1.aq1"})]}),`
`,(0,i.jsx)(s.li,{children:"功能：开/关和切换控制，以及负载功率传感器"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"单键零火墙壁开关（QBKG04LM）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Zigbee ID：",(0,i.jsx)(s.code,{children:"lumi.ctrl_neutral1.v1"})]}),`
`,(0,i.jsx)(s.li,{children:"功能：开/关和切换控制"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"双键墙壁开关（QBKG12LM）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Zigbee ID：",(0,i.jsx)(s.code,{children:"lumi.ctrl_ln2"})]}),`
`,(0,i.jsx)(s.li,{children:"功能：开/关和切换控制，以及负载功率传感器"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"双键墙壁开关（QBKG12LM）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Zigbee ID：",(0,i.jsx)(s.code,{children:"lumi.ctrl_ln2.aq1"})]}),`
`,(0,i.jsx)(s.li,{children:"功能：开/关和切换控制，以及负载功率传感器"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"双键零火墙壁开关（QBKG03LM）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Zigbee ID：",(0,i.jsx)(s.code,{children:"lumi.ctrl_neutral2"})]}),`
`,(0,i.jsx)(s.li,{children:"功能：开/关和切换控制"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"D1 三键墙壁开关（QBKG26LM）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Zigbee ID：",(0,i.jsx)(s.code,{children:"lumi.switch.n3acn3"})]}),`
`,(0,i.jsx)(s.li,{children:"功能：开/关和切换控制，以及负载功率传感器"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"D1 三键零火墙壁开关（QBKG25LM）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Zigbee ID：",(0,i.jsx)(s.code,{children:"lumi.switch.l3acn3"})]}),`
`,(0,i.jsx)(s.li,{children:"功能：开/关和切换控制，以及负载功率传感器"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"墙壁插座（QBCZ11LM）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Zigbee ID：",(0,i.jsx)(s.code,{children:"lumi.ctrl_86plug.v1"})]}),`
`,(0,i.jsx)(s.li,{children:"功能：开/关和切换控制"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"墙壁插座（QBCZ11LM）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Zigbee ID：",(0,i.jsx)(s.code,{children:"lumi.ctrl_86plug.aq1"})]}),`
`,(0,i.jsx)(s.li,{children:"功能：开/关和切换控制，以及负载功率传感器"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"插头（ZNCZ02LM）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Zigbee ID：",(0,i.jsx)(s.code,{children:"lumi.plug"})]}),`
`,(0,i.jsx)(s.li,{children:"功能：开/关和切换控制，以及负载功率传感器"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"继电器（LLKZMK11LM）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Zigbee ID：",(0,i.jsx)(s.code,{children:"lumi.relay.c2acn01"})]}),`
`,(0,i.jsx)(s.li,{children:"功能：开/关和切换控制，以及负载功率传感器"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"智能 E27 灯泡（ZNLDP12LM）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Zigbee ID：",(0,i.jsx)(s.code,{children:"lumi.light.aqcn02"})]}),`
`,(0,i.jsx)(s.li,{children:"功能：开/关、亮度和色温控制"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"IKEA 智能 E27 白光灯泡（LED1545G12）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Zigbee ID：",(0,i.jsx)(s.code,{children:"ikea.light.led1545g12"})]}),`
`,(0,i.jsx)(s.li,{children:"功能：开/关、亮度和色温控制"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"IKEA 智能 E27 白光灯泡（LED1546G12）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Zigbee ID：",(0,i.jsx)(s.code,{children:"ikea.light.led1546g12"})]}),`
`,(0,i.jsx)(s.li,{children:"功能：开/关、亮度和色温控制"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"IKEA 智能 E12 白光灯泡（LED1536G5）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Zigbee ID：",(0,i.jsx)(s.code,{children:"ikea.light.led1536g5"})]}),`
`,(0,i.jsx)(s.li,{children:"功能：开/关、亮度和色温控制"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"IKEA 智能 GU10 白光灯泡（LED1537R6）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Zigbee ID：",(0,i.jsx)(s.code,{children:"ikea.light.led1537r6"})]}),`
`,(0,i.jsx)(s.li,{children:"功能：开/关、亮度和色温控制"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"IKEA 智能 E27 白光灯泡（LED1623G12）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Zigbee ID：",(0,i.jsx)(s.code,{children:"ikea.light.led1623g12"})]}),`
`,(0,i.jsx)(s.li,{children:"功能：开/关、亮度和色温控制"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"IKEA 智能 GU10 白光灯泡（LED1650R5）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Zigbee ID：",(0,i.jsx)(s.code,{children:"ikea.light.led1650r5"})]}),`
`,(0,i.jsx)(s.li,{children:"功能：开/关、亮度和色温控制"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"IKEA 智能 E12 白光灯泡（LED1649C5）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Zigbee ID：",(0,i.jsx)(s.code,{children:"ikea.light.led1649c5"})]}),`
`,(0,i.jsx)(s.li,{children:"功能：开/关、亮度和色温控制"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"可识别但不支持的子设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可识别但不支持的子设备",children:"#"}),"可识别但不支持的子设备"]}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant 可以识别这些子设备，但不会为它们创建实体。"}),`
`,(0,i.jsx)(s.p,{children:"每项列出了设备名称、型号和 Zigbee ID。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"按钮"}),"（WXKG01LM）：",(0,i.jsx)(s.code,{children:"lumi.sensor_switch"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"按钮"}),"（WXKG11LM 2015）：",(0,i.jsx)(s.code,{children:"lumi.sensor_switch.aq2"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"按钮"}),"（WXKG12LM）：",(0,i.jsx)(s.code,{children:"lumi.sensor_switch.aq3"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"按钮"}),"（WXKG11LM 2018）：",(0,i.jsx)(s.code,{children:"lumi.remote.b1acn01"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"魔方"}),"（MFKZQ01LM）：",(0,i.jsx)(s.code,{children:"lumi.sensor_cube.v1"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"魔方"}),"（MFKZQ01LM）：",(0,i.jsx)(s.code,{children:"lumi.sensor_cube.aqgl01"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"人体传感器"}),"（RTCGQ01LM）：",(0,i.jsx)(s.code,{children:"lumi.sensor_motion"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"人体传感器"}),"（RTCGQ11LM）：",(0,i.jsx)(s.code,{children:"lumi.sensor_motion.aq2"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"门窗传感器"}),"（MCCGQ01LM）：",(0,i.jsx)(s.code,{children:"lumi.sensor_magnet"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"门窗传感器"}),"（MCCGQ11LM）：",(0,i.jsx)(s.code,{children:"lumi.sensor_magnet.aq2"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"振动传感器"}),"（DJT11LM）：",(0,i.jsx)(s.code,{children:"lumi.vibration.aq1"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Honeywell 烟雾报警器"}),"（JTYJ-GD-01LM/BW）：",(0,i.jsx)(s.code,{children:"lumi.sensor_smoke"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Honeywell 天然气报警器"}),"（JTQJ-BF-01LM/BW）：",(0,i.jsx)(s.code,{children:"lumi.sensor_natgas"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"水浸传感器"}),"（SJCGQ11LM）：",(0,i.jsx)(s.code,{children:"lumi.sensor_wleak.aq1"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"无线单键开关"}),"（WXKG03LM 2016）：",(0,i.jsx)(s.code,{children:"lumi.sensor_86sw1.v1"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"无线单键开关"}),"（WXKG03LM 2018）：",(0,i.jsx)(s.code,{children:"lumi.remote.b186acn01"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"D1 无线单键开关"}),"（WXKG06LM）：",(0,i.jsx)(s.code,{children:"lumi.remote.b186acn02"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"无线双键开关"}),"（WXKG02LM 2016）：",(0,i.jsx)(s.code,{children:"lumi.sensor_86sw2.v1"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"无线双键开关"}),"（WXKG02LM 2018）：",(0,i.jsx)(s.code,{children:"lumi.remote.b286acn01"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"D1 无线双键开关"}),"（WXKG07LM）：",(0,i.jsx)(s.code,{children:"lumi.remote.b286acn02"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"窗帘"}),"（ZNCLDJ11LM）：",(0,i.jsx)(s.code,{children:"lumi.curtain"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"窗帘"}),"（ZNGZDJ11LM）：",(0,i.jsx)(s.code,{children:"lumi.curtain.aq2"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"窗帘 B1"}),"（ZNCLDJ12LM）：",(0,i.jsx)(s.code,{children:"lumi.curtain.hagl04"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"门锁 S1"}),"（ZNMS11LM）：",(0,i.jsx)(s.code,{children:"lumi.lock.aq1"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"门锁 S2"}),"（ZNMS12LM）：",(0,i.jsx)(s.code,{children:"lumi.lock.acn02"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"门锁 S2 pro"}),"（ZNMS13LM）：",(0,i.jsx)(s.code,{children:"lumi.lock.acn03"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Vima 转锁"}),"（A6121）：",(0,i.jsx)(s.code,{children:"lumi.lock.v1"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"温控器 S2"}),"（KTWKQ03ES）：",(0,i.jsx)(s.code,{children:"lumi.airrtc.tcpecn02"})]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"小米设备追踪器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#小米设备追踪器",children:"#"}),"小米设备追踪器"]}),`
`,(0,i.jsx)(s.p,{children:`小米 Mi Wi-Fi 中继器 2 设备追踪器需要手动进行 YAML 配置。
它会报告与中继器关联的 Wi-Fi 客户端。`}),`
`,(0,i.jsxs)(s.h3,{id:"配置设备追踪器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置设备追踪器",children:"#"}),"配置设备追踪器"]}),`
`,(0,i.jsxs)(s.p,{children:["要配置设备追踪器，请将其 IP 地址和访问令牌添加到您的 ",(0,i.jsx)(s.code,{children:"configuration.yaml"}),` 文件中。
有关查找访问令牌的说明，请参阅`,(0,i.jsx)(s.a,{href:"#retrieving-the-access-token",children:"获取访问令牌"}),"。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"device_tracker"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"platform"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" xiaomi_miio"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    host"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 192.168.130.73"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    token"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" YOUR_TOKEN"})]})]})})}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"host"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 您的小米设备的 IP 地址。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"token"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 您的小米 Mi Wi-Fi 中继器 2 的访问令牌。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]})]})})}),`
`,(0,i.jsxs)(s.h2,{id:"小米空气净化器加湿器和落地扇",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#小米空气净化器加湿器和落地扇",children:"#"}),"小米空气净化器、加湿器和落地扇"]}),`
`,(0,i.jsx)(s.p,{children:"空气净化器、加湿器和落地扇使用多个平台，让您能够设置设备的控制模式和参数。"}),`
`,(0,i.jsxs)(s.h3,{id:"支持的设备型号",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备型号",children:"#"}),"支持的设备型号"]}),`
`,(0,i.jsx)(s.p,{children:"以下列表显示了每个设备的名称和型号 ID。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"空气净化器"}),"：",(0,i.jsx)(s.code,{children:"zhimi.airpurifier.v1"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"空气净化器 2"}),"（FJY4006CN）：",(0,i.jsx)(s.code,{children:"zhimi.airpurifier.v2"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"空气净化器 V3"}),"：",(0,i.jsx)(s.code,{children:"zhimi.airpurifier.v3"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"空气净化器 V5"}),"：",(0,i.jsx)(s.code,{children:"zhimi.airpurifier.v5"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"空气净化器 Pro"}),"：",(0,i.jsx)(s.code,{children:"zhimi.airpurifier.v6"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"空气净化器 Pro V7"}),"：",(0,i.jsx)(s.code,{children:"zhimi.airpurifier.v7"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"空气净化器 2（mini）"}),"：",(0,i.jsx)(s.code,{children:"zhimi.airpurifier.m1"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"空气净化器（mini）"}),"：",(0,i.jsx)(s.code,{children:"zhimi.airpurifier.m2"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"空气净化器 MA1"}),"：",(0,i.jsx)(s.code,{children:"zhimi.airpurifier.ma1"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"空气净化器 MA2"}),"：",(0,i.jsx)(s.code,{children:"zhimi.airpurifier.ma2"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"空气净化器 2S"}),"：",(0,i.jsx)(s.code,{children:"zhimi.airpurifier.mc1"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"空气净化器 Super"}),"：",(0,i.jsx)(s.code,{children:"zhimi.airpurifier.sa1"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"空气净化器 Super 2"}),"：",(0,i.jsx)(s.code,{children:"zhimi.airpurifier.sa2"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"空气净化器 3（2019）（AC-M6-SC）"}),"：",(0,i.jsx)(s.code,{children:"zhimi.airpurifier.ma4"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"空气净化器 3H（2019）"}),"：",(0,i.jsx)(s.code,{children:"zhimi.airpurifier.mb3"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"空气净化器 Pro H"}),"：",(0,i.jsx)(s.code,{children:"zhimi.airpurifier.va1"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"空气净化器 Pro H 欧洲版"}),"：",(0,i.jsx)(s.code,{children:"zhimi.airpurifier.vb2"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"空气净化器 3C"}),"：",(0,i.jsx)(s.code,{children:"zhimi.airpurifier.mb4"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"空气净化器 3C"}),"：",(0,i.jsx)(s.code,{children:"zhimi.airp.mb4a"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"空气净化器 ZA1"}),"：",(0,i.jsx)(s.code,{children:"zhimi.airpurifier.za1"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"空气净化器 4（AC-M16-SC）"}),"：",(0,i.jsx)(s.code,{children:"zhimi.airp.mb5"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"空气净化器 4 PRO（AC-M15-SC）"}),"：",(0,i.jsx)(s.code,{children:"zhimi.airp.vb4"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"新风机 A1（MJXFJ-150-A1）"}),"：",(0,i.jsx)(s.code,{children:"dmaker.airfresh.a1"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"新风机 VA2"}),"：",(0,i.jsx)(s.code,{children:"zhimi.airfresh.va2"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"新风机 VA4"}),"：",(0,i.jsx)(s.code,{children:"zhimi.airfresh.va4"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"新风机 T2017（MJXFJ-300-G1）"}),"：",(0,i.jsx)(s.code,{children:"dmaker.airfresh.t2017"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"加湿器"}),"：",(0,i.jsx)(s.code,{children:"zhimi.humidifier.v1"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"加湿器 CA1"}),"：",(0,i.jsx)(s.code,{children:"zhimi.humidifier.ca1"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"加湿器 CA4"}),"：",(0,i.jsx)(s.code,{children:"zhimi.humidifier.ca4"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"加湿器 CB1"}),"：",(0,i.jsx)(s.code,{children:"zhimi.humidifier.cb1"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"加湿器 JSQ"}),"：",(0,i.jsx)(s.code,{children:"deerma.humidifier.jsq"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"加湿器 JSQ1"}),"：",(0,i.jsx)(s.code,{children:"deerma.humidifier.jsq1"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"加湿器 MJJSQ"}),"：",(0,i.jsx)(s.code,{children:"deerma.humidifier.mjjsq"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"落地扇 1X"}),"：",(0,i.jsx)(s.code,{children:"dmaker.fan.p5"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"变频落地扇"}),"：",(0,i.jsx)(s.code,{children:"zhimi.fan.za1"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"落地扇 2"}),"：",(0,i.jsx)(s.code,{children:"zhimi.fan.za3"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"落地扇 2S"}),"：",(0,i.jsx)(s.code,{children:"zhimi.fan.za4"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"落地扇"}),"：",(0,i.jsx)(s.code,{children:"zhimi.fan.sa1"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"直流落地扇"}),"：",(0,i.jsx)(s.code,{children:"zhimi.fan.v2"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"直流落地扇"}),"：",(0,i.jsx)(s.code,{children:"zhimi.fan.v3"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"落地扇 1C"}),"：",(0,i.jsx)(s.code,{children:"dmaker.fan.1c"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"塔扇"}),"：",(0,i.jsx)(s.code,{children:"dmaker.fan.p9"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"落地扇 2"}),"：",(0,i.jsx)(s.code,{children:"dmaker.fan.p10"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"落地扇 Pro"}),"：",(0,i.jsx)(s.code,{children:"dmaker.fan.p11"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"落地扇 2"}),"：",(0,i.jsx)(s.code,{children:"dmaker.fan.p18"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"落地扇 2 Pro"}),"：",(0,i.jsx)(s.code,{children:"dmaker.fan.p33"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"落地扇 3"}),"：",(0,i.jsx)(s.code,{children:"zhimi.fan.za5"})]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"根据型号不同，本页中没有单独章节介绍的空气净化器可以提供以下控制和实体。"}),`
`,(0,i.jsxs)(s.h3,{id:"控制项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制项",children:"#"}),"控制项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开或关闭空气净化器。"}),`
`,(0,i.jsx)(s.li,{children:"选择预设模式：自动（Auto）、静音（Silent）、最爱（Favorite）或待机（Idle）。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"属性",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性",children:"#"}),"属性"]}),`
`,(0,i.jsx)(s.p,{children:"除了标准风扇属性外，风扇实体还显示以下属性。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"extra_features"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"turbo_mode_supported"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"button_pressed"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"sleep_time"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"sleep_mode_learn_count"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"use_time"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"sleep_mode"})}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"数字实体number",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字实体number",children:"#"}),"数字实体（number）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"最爱等级"}),"：设置最爱（Favorite）模式下使用的风扇等级。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"传感器实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器实体",children:"#"}),"传感器实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"滤芯剩余寿命"}),"：以百分比显示滤芯剩余寿命。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"滤芯使用时长"}),"：显示滤芯已使用的时长（小时）。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"湿度"}),"：显示测得的湿度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电机转速"}),"：显示当前电机转速（rpm）。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"PM2.5"}),"：显示测得的 PM2.5 浓度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"净化量"}),"：显示净化空气的总体积（立方米）。默认禁用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"温度"}),"：显示测得的温度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"使用时长"}),"：显示设备总使用时长。",(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"开关实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关实体",children:"#"}),"开关实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"蜂鸣器"}),"：打开或关闭蜂鸣器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"童锁"}),"：打开或关闭童锁。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"学习模式"}),"：打开或关闭学习模式。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"LED"}),"：打开或关闭 LED。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"air-purifier-pro",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#air-purifier-pro",children:"#"}),"Air Purifier Pro"]}),`
`,(0,i.jsxs)(s.p,{children:["支持的型号 ID：",(0,i.jsx)(s.code,{children:"zhimi.airpurifier.v6"}),"。"]}),`
`,(0,i.jsxs)(s.h4,{id:"控制项-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制项-1",children:"#"}),"控制项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开或关闭空气净化器。"}),`
`,(0,i.jsx)(s.li,{children:"选择预设模式：自动（Auto）、静音（Silent）或最爱（Favorite）。"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"属性-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性-1",children:"#"}),"属性"]}),`
`,(0,i.jsx)(s.p,{children:"除了标准风扇属性外，风扇实体还显示以下属性。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"extra_features"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"turbo_mode_supported"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"button_pressed"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"use_time"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"sleep_time"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"sleep_mode_learn_count"})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"数字实体number-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字实体number-1",children:"#"}),"数字实体（number）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"最爱等级"}),"：设置最爱（Favorite）模式下使用的风扇等级。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"音量"}),"：设置设备音量。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"传感器实体-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器实体-1",children:"#"}),"传感器实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"滤芯剩余寿命"}),"：以百分比显示滤芯剩余寿命。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"滤芯使用时长"}),"：显示滤芯已使用的时长（小时）。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"湿度"}),"：显示测得的湿度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"照度"}),"：显示测得的光照强度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电机转速"}),"：显示当前电机转速（rpm）。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"PM2.5"}),"：显示测得的 PM2.5 浓度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"净化量"}),"：显示净化空气的总体积（立方米）。默认禁用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"第二电机转速"}),"：显示第二电机的当前转速（rpm）。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"温度"}),"：显示测得的温度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"使用时长"}),"：显示设备总使用时长。默认禁用。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"开关实体-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关实体-1",children:"#"}),"开关实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"童锁"}),"：打开或关闭童锁。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"学习模式"}),"：打开或关闭学习模式。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"LED"}),"：打开或关闭 LED。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"air-purifier-pro-v7",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#air-purifier-pro-v7",children:"#"}),"Air Purifier Pro V7"]}),`
`,(0,i.jsxs)(s.p,{children:["支持的型号 ID：",(0,i.jsx)(s.code,{children:"zhimi.airpurifier.v7"}),"。"]}),`
`,(0,i.jsxs)(s.h4,{id:"控制项-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制项-2",children:"#"}),"控制项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开或关闭空气净化器。"}),`
`,(0,i.jsx)(s.li,{children:"选择预设模式：自动（Auto）、静音（Silent）或最爱（Favorite）。"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"属性-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性-2",children:"#"}),"属性"]}),`
`,(0,i.jsx)(s.p,{children:"除了标准风扇属性外，风扇实体还显示以下属性。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"extra_features"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"turbo_mode_supported"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"button_pressed"})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"数字实体number-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字实体number-2",children:"#"}),"数字实体（number）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"最爱等级"}),"：设置最爱（Favorite）模式下使用的风扇等级。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"音量"}),"：设置设备音量。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"传感器实体-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器实体-2",children:"#"}),"传感器实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"滤芯剩余寿命"}),"：以百分比显示滤芯剩余寿命。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"滤芯使用时长"}),"：显示滤芯已使用的时长（小时）。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"湿度"}),"：显示测得的湿度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"照度"}),"：显示测得的光照强度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电机转速"}),"：显示当前电机转速（rpm）。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"PM2.5"}),"：显示测得的 PM2.5 浓度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"第二电机转速"}),"：显示第二电机的当前转速（rpm）。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"温度"}),"：显示测得的温度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"使用时长"}),"：显示设备总使用时长。默认禁用。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"开关实体-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关实体-2",children:"#"}),"开关实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"童锁"}),"：打开或关闭童锁。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"学习模式"}),"：打开或关闭学习模式。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"LED"}),"：打开或关闭 LED。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"air-purifier-ma2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#air-purifier-ma2",children:"#"}),"Air Purifier MA2"]}),`
`,(0,i.jsxs)(s.p,{children:["支持的型号 ID：",(0,i.jsx)(s.code,{children:"zhimi.airpurifier.ma2"}),"。"]}),`
`,(0,i.jsxs)(s.h4,{id:"控制项-3",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制项-3",children:"#"}),"控制项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开或关闭空气净化器。"}),`
`,(0,i.jsx)(s.li,{children:"选择预设模式：自动（Auto）、静音（Silent）、最爱（Favorite）或待机（Idle）。"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"属性-3",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性-3",children:"#"}),"属性"]}),`
`,(0,i.jsx)(s.p,{children:"除了标准风扇属性外，风扇实体还显示以下属性。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"extra_features"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"turbo_mode_supported"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"button_pressed"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"sleep_time"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"sleep_mode_learn_count"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"use_time"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"sleep_mode"})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"数字实体number-3",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字实体number-3",children:"#"}),"数字实体（number）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"最爱等级"}),"：设置最爱（Favorite）模式下使用的风扇等级。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"传感器实体-3",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器实体-3",children:"#"}),"传感器实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"滤芯剩余寿命"}),"：以百分比显示滤芯剩余寿命。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"滤芯使用时长"}),"：显示滤芯已使用的时长（小时）。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"湿度"}),"：显示测得的湿度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电机转速"}),"：显示当前电机转速（rpm）。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"PM2.5"}),"：显示测得的 PM2.5 浓度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"温度"}),"：显示测得的温度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"照度"}),"：显示设备顶部测得的光照强度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"使用时长"}),"：显示设备总使用时长。默认禁用。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"开关实体-3",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关实体-3",children:"#"}),"开关实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"蜂鸣器"}),"：打开或关闭蜂鸣器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"童锁"}),"：打开或关闭童锁。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"学习模式"}),"：打开或关闭学习模式。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"LED"}),"：打开或关闭 LED。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"air-purifier-2s",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#air-purifier-2s",children:"#"}),"Air Purifier 2S"]}),`
`,(0,i.jsxs)(s.p,{children:["支持的型号 ID：",(0,i.jsx)(s.code,{children:"zhimi.airpurifier.mc1"}),"。"]}),`
`,(0,i.jsxs)(s.h4,{id:"控制项-4",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制项-4",children:"#"}),"控制项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开或关闭空气净化器。"}),`
`,(0,i.jsx)(s.li,{children:"选择预设模式：自动（Auto）、静音（Silent）或最爱（Favorite）。"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"属性-4",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性-4",children:"#"}),"属性"]}),`
`,(0,i.jsx)(s.p,{children:"除了标准风扇属性外，风扇实体还显示以下属性。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"extra_features"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"turbo_mode_supported"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"button_pressed"})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"数字实体number-4",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字实体number-4",children:"#"}),"数字实体（number）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"最爱等级"}),"：设置最爱（Favorite）模式下使用的风扇等级。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"传感器实体-4",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器实体-4",children:"#"}),"传感器实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"滤芯剩余寿命"}),"：以百分比显示滤芯剩余寿命。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"滤芯使用时长"}),"：显示滤芯已使用的时长（小时）。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"湿度"}),"：显示测得的湿度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电机转速"}),"：显示当前电机转速（rpm）。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"PM2.5"}),"：显示测得的 PM2.5 浓度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"温度"}),"：显示测得的温度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"使用时长"}),"：显示设备总使用时长。默认禁用。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"开关实体-4",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关实体-4",children:"#"}),"开关实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"蜂鸣器"}),"：打开或关闭蜂鸣器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"童锁"}),"：打开或关闭童锁。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"学习模式"}),"：打开或关闭学习模式。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"LED"}),"：打开或关闭 LED。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"air-purifier-3-和-3h2019",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#air-purifier-3-和-3h2019",children:"#"}),"Air Purifier 3 和 3H（2019）"]}),`
`,(0,i.jsx)(s.p,{children:"支持的型号 ID："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"zhimi.airpurifier.ma4"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"zhimi.airpurifier.mb3"})}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"这些型号使用较新的 MiOT 通信协议。"}),`
`,(0,i.jsxs)(s.h4,{id:"控制项-5",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制项-5",children:"#"}),"控制项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开或关闭空气净化器。"}),`
`,(0,i.jsx)(s.li,{children:"选择预设模式：自动（Auto）、静音（Silent）、最爱（Favorite）或风扇（Fan）。"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"属性-5",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性-5",children:"#"}),"属性"]}),`
`,(0,i.jsxs)(s.p,{children:["除了标准风扇属性外，风扇实体还显示 ",(0,i.jsx)(s.code,{children:"use_time"})," 属性。"]}),`
`,(0,i.jsxs)(s.h4,{id:"数字实体number-5",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字实体number-5",children:"#"}),"数字实体（number）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"风扇等级"}),"：设置风扇（Fan）模式下使用的风扇等级，范围为 1 到 3。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"最爱等级"}),"：设置最爱（Favorite）模式下使用的风扇等级。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"选择实体select",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择实体select",children:"#"}),"选择实体（select）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"LED 亮度"}),"：设置 LED 的亮度：明亮（Bright）、昏暗（Dim）或关闭（Off）。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"传感器实体-5",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器实体-5",children:"#"}),"传感器实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"滤芯剩余寿命"}),"：以百分比显示滤芯剩余寿命。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"滤芯使用时长"}),"：显示滤芯已使用的时长（小时）。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"湿度"}),"：显示测得的湿度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电机转速"}),"：显示当前电机转速（rpm）。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"PM2.5"}),"：显示测得的 PM2.5 浓度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"净化量"}),"：显示净化空气的总体积（立方米）。默认禁用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"温度"}),"：显示测得的温度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"使用时长"}),"：显示设备总使用时长。默认禁用。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"开关实体-5",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关实体-5",children:"#"}),"开关实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"蜂鸣器"}),"：打开或关闭蜂鸣器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"童锁"}),"：打开或关闭童锁。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"air-purifier-pro-h-和-pro-h-eu",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#air-purifier-pro-h-和-pro-h-eu",children:"#"}),"Air Purifier Pro H 和 Pro H EU"]}),`
`,(0,i.jsx)(s.p,{children:"支持的型号 ID："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"zhimi.airpurifier.va1"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"zhimi.airpurifier.vb2"})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"控制项-6",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制项-6",children:"#"}),"控制项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开或关闭空气净化器。"}),`
`,(0,i.jsx)(s.li,{children:"选择预设模式：自动（Auto）、静音（Silent）、最爱（Favorite）或风扇（Fan）。"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"属性-6",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性-6",children:"#"}),"属性"]}),`
`,(0,i.jsxs)(s.p,{children:["除了标准风扇属性外，风扇实体还显示 ",(0,i.jsx)(s.code,{children:"use_time"})," 属性。"]}),`
`,(0,i.jsxs)(s.h4,{id:"数字实体number-6",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字实体number-6",children:"#"}),"数字实体（number）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"风扇等级"}),"：设置风扇（Fan）模式下使用的风扇等级，范围为 1 到 3。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"最爱等级"}),"：设置最爱（Favorite）模式下使用的风扇等级。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"选择实体select-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择实体select-1",children:"#"}),"选择实体（select）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"LED 亮度"}),"：设置 LED 的亮度：明亮（Bright）、昏暗（Dim）或关闭（Off）。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"传感器实体-6",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器实体-6",children:"#"}),"传感器实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"滤芯剩余寿命"}),"：以百分比显示滤芯剩余寿命。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"滤芯使用时长"}),"：显示滤芯已使用的时长（小时）。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"湿度"}),"：显示测得的湿度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电机转速"}),"：显示当前电机转速（rpm）。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"PM2.5"}),"：显示测得的 PM2.5 浓度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"净化量"}),"：显示净化空气的总体积（立方米）。默认禁用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"温度"}),"：显示测得的温度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"使用时长"}),"：显示设备总使用时长。默认禁用。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"开关实体-6",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关实体-6",children:"#"}),"开关实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"蜂鸣器"}),"：打开或关闭蜂鸣器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"童锁"}),"：打开或关闭童锁。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"air-purifier-3c",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#air-purifier-3c",children:"#"}),"Air Purifier 3C"]}),`
`,(0,i.jsx)(s.p,{children:"支持的型号 ID："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"zhimi.airpurifier.mb4"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"zhimi.airp.mb4a"})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"控制项-7",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制项-7",children:"#"}),"控制项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开或关闭空气净化器。"}),`
`,(0,i.jsx)(s.li,{children:"选择预设模式：自动（Auto）、静音（Silent）或最爱（Favorite）。"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"数字实体number-7",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字实体number-7",children:"#"}),"数字实体（number）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"最爱电机转速"}),"：设置最爱（Favorite）模式下使用的电机转速（rpm）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"LED 亮度"}),"：设置显示屏的亮度。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"传感器实体-7",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器实体-7",children:"#"}),"传感器实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"滤芯剩余寿命"}),"：以百分比显示滤芯剩余寿命。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"滤芯使用时长"}),"：显示滤芯已使用的时长（小时）。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电机转速"}),"：显示当前电机转速（rpm）。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"PM2.5"}),"：显示测得的 PM2.5 浓度。默认启用。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"开关实体-7",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关实体-7",children:"#"}),"开关实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"蜂鸣器"}),"：打开或关闭蜂鸣器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"童锁"}),"：打开或关闭童锁。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"air-purifier-za1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#air-purifier-za1",children:"#"}),"Air Purifier ZA1"]}),`
`,(0,i.jsxs)(s.p,{children:["支持的型号 ID：",(0,i.jsx)(s.code,{children:"zhimi.airpurifier.za1"}),"。"]}),`
`,(0,i.jsxs)(s.h4,{id:"控制项-8",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制项-8",children:"#"}),"控制项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开或关闭空气净化器。"}),`
`,(0,i.jsx)(s.li,{children:"选择预设模式：自动（Auto）、静音（Silent）或最爱（Favorite）。"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"属性-7",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性-7",children:"#"}),"属性"]}),`
`,(0,i.jsxs)(s.p,{children:["除了标准风扇属性外，风扇实体还显示 ",(0,i.jsx)(s.code,{children:"use_time"})," 属性。"]}),`
`,(0,i.jsxs)(s.h4,{id:"数字实体number-8",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字实体number-8",children:"#"}),"数字实体（number）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"最爱等级"}),"：设置最爱（Favorite）模式下使用的风扇等级。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"传感器实体-8",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器实体-8",children:"#"}),"传感器实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"滤芯剩余寿命"}),"：以百分比显示滤芯剩余寿命。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"滤芯使用时长"}),"：显示滤芯已使用的时长（小时）。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"湿度"}),"：显示测得的湿度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电机转速"}),"：显示当前电机转速（rpm）。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"PM2.5"}),"：显示测得的 PM2.5 浓度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"温度"}),"：显示测得的温度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"TVOC"}),"：显示测得的总挥发性有机化合物（TVOC）浓度。默认启用。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"开关实体-8",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关实体-8",children:"#"}),"开关实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"蜂鸣器"}),"：打开或关闭蜂鸣器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"童锁"}),"：打开或关闭童锁。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"选择实体select-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择实体select-2",children:"#"}),"选择实体（select）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"LED 亮度"}),"：设置显示屏的亮度：明亮（Bright）、昏暗（Dim）或关闭（Off）。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"air-purifier-v3",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#air-purifier-v3",children:"#"}),"Air Purifier V3"]}),`
`,(0,i.jsxs)(s.p,{children:["支持的型号 ID：",(0,i.jsx)(s.code,{children:"zhimi.airpurifier.v3"}),"。"]}),`
`,(0,i.jsxs)(s.h4,{id:"控制项-9",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制项-9",children:"#"}),"控制项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开或关闭空气净化器。"}),`
`,(0,i.jsx)(s.li,{children:"选择预设模式：自动（Auto）、静音（Silent）、最爱（Favorite）、待机（Idle）、中速（Medium）、高速（High）或强力（Strong）。"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"属性-8",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性-8",children:"#"}),"属性"]}),`
`,(0,i.jsx)(s.p,{children:"除了标准风扇属性外，风扇实体还显示以下属性。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"sleep_time"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"sleep_mode_learn_count"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"extra_features"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"use_time"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"button_pressed"})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"传感器实体-9",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器实体-9",children:"#"}),"传感器实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"滤芯剩余寿命"}),"：以百分比显示滤芯剩余寿命。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"滤芯使用时长"}),"：显示滤芯已使用的时长（小时）。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"照度"}),"：显示测得的光照强度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电机转速"}),"：显示当前电机转速（rpm）。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"PM2.5"}),"：显示测得的 PM2.5 浓度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"净化量"}),"：显示净化空气的总体积（立方米）。默认禁用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"第二电机转速"}),"：显示第二电机的当前转速（rpm）。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"使用时长"}),"：显示设备总使用时长。默认禁用。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"开关实体-9",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关实体-9",children:"#"}),"开关实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"蜂鸣器"}),"：打开或关闭蜂鸣器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"童锁"}),"：打开或关闭童锁。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"LED"}),"：打开或关闭 LED。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"air-purifier-4-和-4-pro",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#air-purifier-4-和-4-pro",children:"#"}),"Air Purifier 4 和 4 Pro"]}),`
`,(0,i.jsx)(s.p,{children:"支持的型号 ID："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"zhimi.airp.mb5"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"zhimi.airp.vb4"})}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"这些型号使用较新的 MiOT 通信协议。"}),`
`,(0,i.jsxs)(s.h4,{id:"控制项-10",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制项-10",children:"#"}),"控制项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开或关闭空气净化器。"}),`
`,(0,i.jsx)(s.li,{children:"选择预设模式：自动（Auto）、静音（Silent）、最爱（Favorite）或风扇（Fan）。"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"属性-9",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性-9",children:"#"}),"属性"]}),`
`,(0,i.jsxs)(s.p,{children:["除了标准风扇属性外，风扇实体还显示 ",(0,i.jsx)(s.code,{children:"use_time"})," 属性。"]}),`
`,(0,i.jsxs)(s.h4,{id:"数字实体number-9",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字实体number-9",children:"#"}),"数字实体（number）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"风扇等级"}),"：设置风扇（Fan）模式下使用的风扇等级，范围为 1 到 3。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"最爱等级"}),"：设置最爱（Favorite）模式下使用的风扇等级。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"选择实体select-3",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择实体select-3",children:"#"}),"选择实体（select）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"LED 亮度"}),"：设置显示屏的亮度：明亮（Bright）、昏暗（Dim）或关闭（Off）。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"传感器实体-10",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器实体-10",children:"#"}),"传感器实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"滤芯剩余寿命"}),"：以百分比显示滤芯剩余寿命。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"滤芯剩余使用天数"}),"：以天数显示滤芯剩余寿命。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"滤芯使用时长"}),"：显示滤芯已使用的时长（小时）。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"湿度"}),"：显示测得的湿度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电机转速"}),"：显示当前电机转速（rpm）。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"PM2.5"}),"：显示测得的 PM2.5 浓度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"PM10"}),"：显示测得的 PM10 浓度。仅在 Air Purifier 4 Pro 上可用。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"净化量"}),"：显示净化空气的总体积（立方米）。默认禁用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"温度"}),"：显示测得的温度。默认启用。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"开关实体-10",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关实体-10",children:"#"}),"开关实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"蜂鸣器"}),"：打开或关闭蜂鸣器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"童锁"}),"：打开或关闭童锁。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"负离子发生器"}),"：打开或关闭负离子发生器。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"air-fresh-a1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#air-fresh-a1",children:"#"}),"Air Fresh A1"]}),`
`,(0,i.jsxs)(s.p,{children:["支持的型号 ID：",(0,i.jsx)(s.code,{children:"dmaker.airfresh.a1"}),"。"]}),`
`,(0,i.jsxs)(s.h4,{id:"控制项-11",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制项-11",children:"#"}),"控制项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开或关闭设备。"}),`
`,(0,i.jsx)(s.li,{children:"选择预设模式：自动、睡眠或收藏。"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"二进制传感器实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器实体",children:"#"}),"二进制传感器实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"辅助加热状态"}),"：显示加热器当前是否开启。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"按钮实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮实体",children:"#"}),"按钮实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"重置滤尘器"}),"：重置滤尘器的剩余寿命和使用时长。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"传感器实体-11",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器实体-11",children:"#"}),"传感器实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"二氧化碳"}),"：显示测得的二氧化碳浓度，单位为 ppm。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"滤尘器剩余寿命"}),"：以百分比显示滤尘器的剩余寿命。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"滤尘器剩余寿命天数"}),"：以天数显示滤尘器的剩余寿命。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"PM2.5"}),"：显示测得的 PM2.5 浓度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"温度"}),"：显示测得的室外温度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"控制转速"}),"：显示当前电机转速，单位为 rpm。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"收藏模式转速"}),"：显示收藏模式下使用的电机转速，单位为 rpm。默认启用。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"开关实体-11",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关实体-11",children:"#"}),"开关实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"蜂鸣器"}),"：打开或关闭蜂鸣器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"童锁"}),"：打开或关闭童锁。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"显示屏"}),"：打开或关闭显示屏。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"辅助加热"}),"：打开或关闭加热器。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"新风机-va2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#新风机-va2",children:"#"}),"新风机 VA2"]}),`
`,(0,i.jsxs)(s.p,{children:["支持的型号 ID：",(0,i.jsx)(s.code,{children:"zhimi.airfresh.va2"}),"。"]}),`
`,(0,i.jsxs)(s.h4,{id:"控制项-12",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制项-12",children:"#"}),"控制项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开或关闭设备。"}),`
`,(0,i.jsx)(s.li,{children:"选择预设模式：自动或间歇。"}),`
`,(0,i.jsx)(s.li,{children:"设置风扇转速。"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"属性-10",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性-10",children:"#"}),"属性"]}),`
`,(0,i.jsx)(s.p,{children:"除了标准风扇属性外，风扇实体还显示以下属性。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"use_time"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"extra_features"})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"传感器实体-12",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器实体-12",children:"#"}),"传感器实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"二氧化碳"}),"：显示测得的二氧化碳浓度，单位为 ppm。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"滤网剩余寿命"}),"：以百分比显示滤网的剩余寿命。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"滤网使用时长"}),"：显示滤网已使用的时长，单位为小时。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"湿度"}),"：显示测得的湿度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"PM2.5"}),"：显示测得的 PM2.5 浓度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"温度"}),"：显示测得的温度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"使用时长"}),"：显示设备的总使用时长。默认禁用。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"选择实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择实体",children:"#"}),"选择实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"LED 亮度"}),"：设置 LED 的亮度：明亮、暗淡或关闭。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"开关实体-12",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关实体-12",children:"#"}),"开关实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"蜂鸣器"}),"：打开或关闭蜂鸣器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"童锁"}),"：打开或关闭童锁。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"LED"}),"：打开或关闭 LED。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"新风机-va4",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#新风机-va4",children:"#"}),"新风机 VA4"]}),`
`,(0,i.jsxs)(s.p,{children:["支持的型号 ID：",(0,i.jsx)(s.code,{children:"zhimi.airfresh.va4"}),"。"]}),`
`,(0,i.jsxs)(s.h4,{id:"控制项-13",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制项-13",children:"#"}),"控制项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开或关闭设备。"}),`
`,(0,i.jsx)(s.li,{children:"选择预设模式：自动或间歇。"}),`
`,(0,i.jsx)(s.li,{children:"设置风扇转速。"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"属性-11",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性-11",children:"#"}),"属性"]}),`
`,(0,i.jsx)(s.p,{children:"除了标准风扇属性外，风扇实体还显示以下属性。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"use_time"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"extra_features"})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"传感器实体-13",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器实体-13",children:"#"}),"传感器实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"二氧化碳"}),"：显示测得的二氧化碳浓度，单位为 ppm。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"滤网剩余寿命"}),"：以百分比显示滤网的剩余寿命。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"滤网使用时长"}),"：显示滤网已使用的时长，单位为小时。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"湿度"}),"：显示测得的湿度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"PM2.5"}),"：显示测得的 PM2.5 浓度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"温度"}),"：显示测得的温度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"使用时长"}),"：显示设备的总使用时长。默认禁用。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"选择实体-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择实体-1",children:"#"}),"选择实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"LED 亮度"}),"：设置 LED 的亮度：明亮、暗淡或关闭。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"开关实体-13",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关实体-13",children:"#"}),"开关实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"蜂鸣器"}),"：打开或关闭蜂鸣器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"童锁"}),"：打开或关闭童锁。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"LED"}),"：打开或关闭 LED。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"辅助加热"}),"：打开或关闭加热器。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"新风机-t2017",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#新风机-t2017",children:"#"}),"新风机 T2017"]}),`
`,(0,i.jsxs)(s.p,{children:["支持的型号 ID：",(0,i.jsx)(s.code,{children:"dmaker.airfresh.t2017"}),"。"]}),`
`,(0,i.jsxs)(s.h4,{id:"控制项-14",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制项-14",children:"#"}),"控制项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开或关闭设备。"}),`
`,(0,i.jsx)(s.li,{children:"选择预设模式：自动、睡眠或收藏。"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"二进制传感器实体-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器实体-1",children:"#"}),"二进制传感器实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"辅助加热状态"}),"：显示加热器当前是否开启。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"按钮实体-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮实体-1",children:"#"}),"按钮实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"重置滤尘器"}),"：重置滤尘器的剩余寿命和使用时长。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"重置上部滤网"}),"：重置上部滤网的剩余寿命和使用时长。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"选择实体-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择实体-2",children:"#"}),"选择实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"辅助加热档位"}),"：设置加热器档位：低、中或高。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"显示屏方向"}),"：设置显示屏的方向：正向、向左或向右。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"传感器实体-14",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器实体-14",children:"#"}),"传感器实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"二氧化碳"}),"：显示测得的二氧化碳浓度，单位为 ppm。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"滤尘器剩余寿命"}),"：以百分比显示滤尘器的剩余寿命。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"滤尘器剩余寿命天数"}),"：以天数显示滤尘器的剩余寿命。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"上部滤网剩余寿命"}),"：以百分比显示上部滤网的剩余寿命。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"上部滤网剩余寿命天数"}),"：以天数显示上部滤网的剩余寿命。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"PM2.5"}),"：显示测得的 PM2.5 浓度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"温度"}),"：显示测得的室外温度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"控制转速"}),"：显示当前电机转速，单位为 rpm。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"收藏模式转速"}),"：显示收藏模式下使用的电机转速，单位为 rpm。默认启用。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"开关实体-14",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关实体-14",children:"#"}),"开关实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"蜂鸣器"}),"：打开或关闭蜂鸣器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"童锁"}),"：打开或关闭童锁。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"显示屏"}),"：打开或关闭显示屏。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"辅助加热"}),"：打开或关闭加热器。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"加湿器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#加湿器",children:"#"}),"加湿器"]}),`
`,(0,i.jsxs)(s.p,{children:["支持的型号 ID：",(0,i.jsx)(s.code,{children:"zhimi.humidifier.v1"}),"。"]}),`
`,(0,i.jsxs)(s.h4,{id:"控制项-15",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制项-15",children:"#"}),"控制项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开或关闭加湿器。"}),`
`,(0,i.jsx)(s.li,{children:"选择模式：静音、中速、高速或强力。"}),`
`,(0,i.jsx)(s.li,{children:"以 10% 为步长，在 30% 到 80% 之间设置目标湿度。"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"二进制传感器实体-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器实体-2",children:"#"}),"二进制传感器实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"水箱"}),"：显示水箱是否已安装。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"选择实体-3",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择实体-3",children:"#"}),"选择实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"LED 亮度"}),"：设置 LED 的亮度：明亮、暗淡或关闭。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"传感器实体-15",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器实体-15",children:"#"}),"传感器实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"湿度"}),"：显示测得的湿度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"温度"}),"：显示测得的温度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"使用时长"}),"：显示设备的总使用时长。默认禁用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"水位"}),"：以百分比显示水箱中的水位。默认启用。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"开关实体-15",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关实体-15",children:"#"}),"开关实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"蜂鸣器"}),"：打开或关闭蜂鸣器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"童锁"}),"：打开或关闭童锁。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"加湿器-ca1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#加湿器-ca1",children:"#"}),"加湿器 CA1"]}),`
`,(0,i.jsxs)(s.p,{children:["支持的型号 ID：",(0,i.jsx)(s.code,{children:"zhimi.humidifier.ca1"}),"。"]}),`
`,(0,i.jsxs)(s.h4,{id:"控制项-16",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制项-16",children:"#"}),"控制项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开或关闭加湿器。"}),`
`,(0,i.jsx)(s.li,{children:"选择模式：静音、中速、高速或自动。"}),`
`,(0,i.jsx)(s.li,{children:"以 10% 为步长，在 30% 到 80% 之间设置目标湿度。"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"二进制传感器实体-3",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器实体-3",children:"#"}),"二进制传感器实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"水箱"}),"：显示水箱是否已安装。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"选择实体-4",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择实体-4",children:"#"}),"选择实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"LED 亮度"}),"：设置 LED 的亮度：明亮、暗淡或关闭。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"传感器实体-16",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器实体-16",children:"#"}),"传感器实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"湿度"}),"：显示测得的湿度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电机转速"}),"：显示当前电机转速，单位为 rpm。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"温度"}),"：显示测得的温度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"使用时长"}),"：显示设备的总使用时长。默认禁用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"水位"}),"：以百分比显示水箱中的水位。默认启用。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"开关实体-16",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关实体-16",children:"#"}),"开关实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"蜂鸣器"}),"：打开或关闭蜂鸣器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"童锁"}),"：打开或关闭童锁。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"干燥模式"}),"：打开或关闭干燥模式。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"加湿器-ca4",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#加湿器-ca4",children:"#"}),"加湿器 CA4"]}),`
`,(0,i.jsxs)(s.p,{children:["支持的型号 ID：",(0,i.jsx)(s.code,{children:"zhimi.humidifier.ca4"}),"。"]}),`
`,(0,i.jsxs)(s.h4,{id:"控制项-17",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制项-17",children:"#"}),"控制项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开或关闭加湿器。"}),`
`,(0,i.jsx)(s.li,{children:"选择模式：自动、低、中或高。"}),`
`,(0,i.jsx)(s.li,{children:"在 30% 到 80% 之间设置目标湿度。"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"二进制传感器实体-4",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器实体-4",children:"#"}),"二进制传感器实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"水箱"}),"：显示水箱是否已安装。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"数字实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字实体",children:"#"}),"数字实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电机转速"}),"：设置电机转速，单位为 rpm。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"选择实体-5",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择实体-5",children:"#"}),"选择实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"LED 亮度"}),"：设置 LED 的亮度：明亮、暗淡或关闭。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"传感器实体-17",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器实体-17",children:"#"}),"传感器实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"实际转速"}),"：显示当前电机转速，单位为 rpm。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"湿度"}),"：显示测得的湿度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"温度"}),"：显示测得的温度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"使用时长"}),"：显示设备的总使用时长。默认禁用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"水位"}),"：以百分比显示水箱中的水位。默认启用。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"开关实体-17",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关实体-17",children:"#"}),"开关实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"蜂鸣器"}),"：打开或关闭蜂鸣器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"童锁"}),"：打开或关闭童锁。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"清洁模式"}),"：打开或关闭清洁模式。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"干燥模式"}),"：打开或关闭干燥模式。"]}),`
`]}),`
`,(0,i.jsx)(l.P,{type:"note",title:"Note",children:(0,i.jsxs)(s.p,{children:[`
只有在加湿器开启时才能更改`,(0,i.jsx)(s.strong,{children:"清洁模式"}),"和",(0,i.jsx)(s.strong,{children:"电机转速"}),"。"]})}),`
`,(0,i.jsxs)(s.h3,{id:"加湿器-cb1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#加湿器-cb1",children:"#"}),"加湿器 CB1"]}),`
`,(0,i.jsxs)(s.p,{children:["支持的型号 ID：",(0,i.jsx)(s.code,{children:"zhimi.humidifier.cb1"}),"。"]}),`
`,(0,i.jsxs)(s.h4,{id:"控制项-18",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制项-18",children:"#"}),"控制项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开或关闭加湿器。"}),`
`,(0,i.jsx)(s.li,{children:"选择模式：静音、中速、高速或自动。"}),`
`,(0,i.jsx)(s.li,{children:"以 10% 为步长，在 30% 到 80% 之间设置目标湿度。"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"二进制传感器实体-5",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器实体-5",children:"#"}),"二进制传感器实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"水箱"}),"：显示水箱是否已安装。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"选择实体-6",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择实体-6",children:"#"}),"选择实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"LED 亮度"}),"：设置 LED 的亮度：明亮、暗淡或关闭。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"传感器实体-18",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器实体-18",children:"#"}),"传感器实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"湿度"}),"：显示测得的湿度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电机转速"}),"：显示当前电机转速，单位为 rpm。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"温度"}),"：显示测得的温度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"使用时长"}),"：显示设备的总使用时长。默认禁用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"水位"}),"：以百分比显示水箱中的水位。默认启用。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"开关实体-18",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关实体-18",children:"#"}),"开关实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"蜂鸣器"}),"：打开或关闭蜂鸣器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"童锁"}),"：打开或关闭童锁。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"干燥模式"}),"：打开或关闭干燥模式。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"加湿器-jsqjsq1-和-mjjsq",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#加湿器-jsqjsq1-和-mjjsq",children:"#"}),"加湿器 JSQ、JSQ1 和 MJJSQ"]}),`
`,(0,i.jsx)(s.p,{children:"支持的型号 ID："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"deerma.humidifier.jsq"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"deerma.humidifier.jsq1"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"deerma.humidifier.mjjsq"})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"控制项-19",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制项-19",children:"#"}),"控制项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开或关闭加湿器。"}),`
`,(0,i.jsx)(s.li,{children:"选择模式：低、中、高或湿度。"}),`
`,(0,i.jsx)(s.li,{children:"在 30% 到 80% 之间设置目标湿度。"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"二进制传感器实体-6",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器实体-6",children:"#"}),"二进制传感器实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"水箱"}),"：显示水箱是否已安装。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"水箱缺水"}),"：显示水箱是否已空。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"传感器实体-19",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器实体-19",children:"#"}),"传感器实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"湿度"}),"：显示测得的湿度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"温度"}),"：显示测得的温度。默认启用。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"开关实体-19",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关实体-19",children:"#"}),"开关实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"蜂鸣器"}),"：打开或关闭蜂鸣器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"LED"}),"：打开或关闭 LED。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"落地扇-1x",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#落地扇-1x",children:"#"}),"落地扇 1X"]}),`
`,(0,i.jsxs)(s.p,{children:["支持的型号 ID：",(0,i.jsx)(s.code,{children:"dmaker.fan.p5"}),"。"]}),`
`,(0,i.jsxs)(s.h4,{id:"控制项-20",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制项-20",children:"#"}),"控制项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开或关闭风扇。"}),`
`,(0,i.jsx)(s.li,{children:"选择预设模式：正常或自然风。"}),`
`,(0,i.jsx)(s.li,{children:"打开或关闭摆头。"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"数字实体-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字实体-1",children:"#"}),"数字实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"定时关闭倒计时"}),"：设置一个以分钟为单位的定时器，到时后风扇将关闭。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"摆头角度"}),"：设置摆头角度，单位为度。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"开关实体-20",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关实体-20",children:"#"}),"开关实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"蜂鸣器"}),"：打开或关闭蜂鸣器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"童锁"}),"：打开或关闭童锁。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"LED"}),"：打开或关闭 LED。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"落地扇",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#落地扇",children:"#"}),"落地扇"]}),`
`,(0,i.jsx)(s.p,{children:"支持的型号 ID："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"zhimi.fan.za1"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"zhimi.fan.za3"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"zhimi.fan.za4"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"zhimi.fan.sa1"})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"控制项-21",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制项-21",children:"#"}),"控制项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开或关闭风扇。"}),`
`,(0,i.jsx)(s.li,{children:"选择预设模式：正常或自然风。"}),`
`,(0,i.jsx)(s.li,{children:"打开或关闭摆头。"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"数字实体-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字实体-2",children:"#"}),"数字实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"定时关闭倒计时"}),"：设置一个以分钟为单位的定时器，到时后风扇将关闭。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"摆头角度"}),"：设置摆头角度，单位为度。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"选择实体-7",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择实体-7",children:"#"}),"选择实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"LED 亮度"}),"：设置 LED 的亮度：明亮、暗淡或关闭。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"开关实体-21",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关实体-21",children:"#"}),"开关实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"蜂鸣器"}),"：打开或关闭蜂鸣器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"童锁"}),"：打开或关闭童锁。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"直流落地扇",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#直流落地扇",children:"#"}),"直流落地扇"]}),`
`,(0,i.jsx)(s.p,{children:"支持的型号 ID："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"zhimi.fan.v2"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"zhimi.fan.v3"})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"控制项-22",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制项-22",children:"#"}),"控制项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开或关闭风扇。"}),`
`,(0,i.jsx)(s.li,{children:"选择预设模式：正常或自然风。"}),`
`,(0,i.jsx)(s.li,{children:"打开或关闭摆头。"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"数字实体-3",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字实体-3",children:"#"}),"数字实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"定时关闭倒计时"}),"：设置一个以分钟为单位的定时器，到时后风扇将关闭。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"摆头角度"}),"：设置摆头角度，单位为度。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"选择实体-8",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择实体-8",children:"#"}),"选择实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"LED 亮度"}),"：设置 LED 的亮度：明亮、暗淡或关闭。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"传感器实体-20",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器实体-20",children:"#"}),"传感器实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电池"}),"：以百分比显示电池电量。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"湿度"}),"：显示测得的湿度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"温度"}),"：显示测得的温度。默认启用。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"开关实体-22",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关实体-22",children:"#"}),"开关实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"蜂鸣器"}),"：打开或关闭蜂鸣器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"童锁"}),"：打开或关闭童锁。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"落地扇-1c",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#落地扇-1c",children:"#"}),"落地扇 1C"]}),`
`,(0,i.jsxs)(s.p,{children:["支持的型号 ID：",(0,i.jsx)(s.code,{children:"dmaker.fan.1c"}),"。"]}),`
`,(0,i.jsxs)(s.h4,{id:"控制项-23",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制项-23",children:"#"}),"控制项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开或关闭风扇。"}),`
`,(0,i.jsx)(s.li,{children:"选择预设模式：正常或自然风。"}),`
`,(0,i.jsx)(s.li,{children:"打开或关闭摆头。"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"数字实体-4",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字实体-4",children:"#"}),"数字实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"定时关闭倒计时"}),"：设置一个以分钟为单位的定时器，到时后风扇将关闭。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"开关实体-23",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关实体-23",children:"#"}),"开关实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"蜂鸣器"}),"：打开或关闭蜂鸣器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"童锁"}),"：打开或关闭童锁。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"LED"}),"：打开或关闭 LED。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"塔扇落地扇-2落地扇-2-pro落地扇-pro",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#塔扇落地扇-2落地扇-2-pro落地扇-pro",children:"#"}),"塔扇/落地扇 2/落地扇 2 Pro/落地扇 Pro"]}),`
`,(0,i.jsx)(s.p,{children:"支持的型号 ID："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"dmaker.fan.p9"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"dmaker.fan.p10"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"dmaker.fan.p11"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"dmaker.fan.p18"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"dmaker.fan.p33"})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"控制项-24",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制项-24",children:"#"}),"控制项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开或关闭风扇。"}),`
`,(0,i.jsx)(s.li,{children:"选择预设模式：正常或自然风。"}),`
`,(0,i.jsx)(s.li,{children:"打开或关闭摆头。"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"数字实体-5",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字实体-5",children:"#"}),"数字实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"定时关闭倒计时"}),"：设置一个以分钟为单位的定时器，到时后风扇将关闭。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"摆头角度"}),"：设置摆头角度，单位为度。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"开关实体-24",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关实体-24",children:"#"}),"开关实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"蜂鸣器"}),"：打开或关闭蜂鸣器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"童锁"}),"：打开或关闭童锁。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"LED"}),"：打开或关闭 LED。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"落地扇-3",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#落地扇-3",children:"#"}),"落地扇 3"]}),`
`,(0,i.jsxs)(s.p,{children:["支持的型号 ID：",(0,i.jsx)(s.code,{children:"zhimi.fan.za5"}),"。"]}),`
`,(0,i.jsxs)(s.h4,{id:"控制项-25",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制项-25",children:"#"}),"控制项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开或关闭风扇。"}),`
`,(0,i.jsx)(s.li,{children:"选择预设模式：正常或自然风。"}),`
`,(0,i.jsx)(s.li,{children:"打开或关闭摆头。"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"二进制传感器实体-7",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器实体-7",children:"#"}),"二进制传感器实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电源"}),"：显示电源是否已连接。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"数字实体-6",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字实体-6",children:"#"}),"数字实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"定时关闭倒计时"}),"：设置一个以分钟为单位的定时器，到时后风扇将关闭。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"LED 亮度"}),"：设置 LED 的亮度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"摆头角度"}),"：设置摆头角度，单位为度。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"传感器实体-21",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器实体-21",children:"#"}),"传感器实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"湿度"}),"：显示测得的湿度。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"温度"}),"：显示测得的温度。默认启用。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"开关实体-25",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关实体-25",children:"#"}),"开关实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"蜂鸣器"}),"：打开或关闭蜂鸣器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"童锁"}),"：打开或关闭童锁。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"负离子发生器"}),"：打开或关闭负离子发生器。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"动作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作",children:"#"}),"动作"]}),`
`,(0,i.jsxs)(s.p,{children:["这些设备支持标准的",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/humidifier/index.html",children:"加湿器"}),"和",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/fan/index.html",children:"风扇"}),"动作，例如 ",(0,i.jsx)(s.code,{children:"humidifier.set_humidity"}),"、",(0,i.jsx)(s.code,{children:"humidifier.set_mode"}),"、",(0,i.jsx)(s.code,{children:"fan.set_percentage"})," 和 ",(0,i.jsx)(s.code,{children:"fan.set_preset_mode"}),"。要对特定设备执行操作，请将其实体作为目标。"]}),`
`,(0,i.jsxs)(s.p,{children:["该集成还为空气净化器添加了小米专属动作，例如",(0,i.jsx)(s.strong,{children:"风扇重置滤网"}),"和",(0,i.jsx)(s.strong,{children:"风扇设置额外功能"}),"。完整列表请参见",(0,i.jsx)(s.a,{href:"#list-of-actions",children:"动作"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"小米空气质量检测仪",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#小米空气质量检测仪",children:"#"}),"小米空气质量检测仪"]}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant 会显示您的小米（Xiaomi Mi）空气质量监测仪（PM2.5）所测量的空气质量。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"空气质量"}),`：显示空气质量指数（AQI）。
其属性显示电源状态、充电状态、电池电量、时钟显示、夜间模式及其时间表，以及传感器状态。`]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"根据型号不同，单独的空气质量实体还会提供 PM2.5、PM10、二氧化碳、二氧化碳当量、总挥发性有机化合物（TVOC）、温度和湿度的读数。"}),`
`,(0,i.jsxs)(s.h2,{id:"小米红外遥控器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#小米红外遥控器",children:"#"}),"小米红外遥控器"]}),`
`,(0,i.jsxs)(s.p,{children:["小米红外遥控器（",(0,i.jsx)(s.code,{children:"ChuangmiIr"}),`）需要手动进行 YAML 配置。
它可以让您向其他设备发送红外命令。`]}),`
`,(0,i.jsxs)(s.h3,{id:"配置遥控器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置遥控器",children:"#"}),"配置遥控器"]}),`
`,(0,i.jsxs)(s.p,{children:["要配置遥控器，请将其 IP 地址和访问令牌添加到您的 ",(0,i.jsx)(s.code,{children:"configuration.yaml"}),` 文件中。
有关查找访问令牌的说明，请参阅`,(0,i.jsx)(s.a,{href:"#retrieving-the-access-token",children:"获取访问令牌"}),"。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"remote"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"platform"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" xiaomi_miio"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    host"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 192.168.42.42"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    token"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" YOUR_TOKEN"})]})]})})}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"host"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 遥控器的 IP 地址。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"token"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 遥控器的访问令牌。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 遥控器的名称。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"slot"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 用于存储已学习命令的插槽。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" integer"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"timeout"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 学习命令时等待的时间（秒）。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" integer"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 10"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"commands"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 命令列表"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" map"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  keys"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    command"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "[raw](#raw-commands) 或 [Pronto hex](#pronto-hex-codes) 格式的命令列表。"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]})]})})}),`
`,(0,i.jsxs)(s.h3,{id:"创建可复用的命令",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建可复用的命令",children:"#"}),"创建可复用的命令"]}),`
`,(0,i.jsx)(s.p,{children:"当您想在脚本或仪表盘控件中复用命令时，可以定义命名命令。"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"remote"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"platform"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" xiaomi_miio"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    name"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "bathroom remote"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    host"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 192.168.42.42"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    token"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" YOUR_TOKEN"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    slot"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    timeout"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 30"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    commands"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      activate_towel_heater"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        command"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"raw:base64:[optional_frequency]"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      read_bad_poem"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        command"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"raw:base64:[optional_frequency]"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"pronto:pronto_hex:[optional_repeat]"})]})]})})}),`
`,(0,i.jsxs)(s.h3,{id:"从仪表盘发送命令",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从仪表盘发送命令",children:"#"}),"从仪表盘发送命令"]}),`
`,(0,i.jsx)(s.p,{children:"您可以将命名命令作为实体按钮添加到仪表盘中。"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" entity-button"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"tap_action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" perform-action"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  perform_action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" remote.send_command"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  target"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" remote.xiaomi_miio_ir"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  data"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    command"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" activate_towel_heater"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"hold_action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" more-info"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"show_icon"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"show_name"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"entity"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" remote.xiaomi_miio_ir"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"icon"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "mdi:radiator"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Activate Towel Heater"})]})]})})}),`
`,(0,i.jsx)(s.p,{children:"您也可以在脚本中使用命名命令。"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"script"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  script:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    towel_heater:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      sequence:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - action: remote.send_command"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'            entity_id: "remote.bathroom_remote"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            command:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'              - "activate_towel_heater"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    please_cover_your_ears:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      sequence:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - action: remote.send_command"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'            entity_id: "remote.bathroom_remote"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            command:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'              - "read_bad_poem"'})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"命令格式",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#命令格式",children:"#"}),"命令格式"]}),`
`,(0,i.jsx)(s.p,{children:"小米红外遥控器支持 raw 和 Pronto hex 命令格式。"}),`
`,(0,i.jsxs)(s.h4,{id:"raw-命令",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#raw-命令",children:"#"}),"Raw 命令"]}),`
`,(0,i.jsxs)(s.p,{children:["raw 命令通过",(0,i.jsx)(s.a,{href:"/home-assistant/actions/xiaomi_miio.remote_learn_command/index.html",children:"遥控器学习命令"}),"动作进行学习。"]}),`
`,(0,i.jsx)(s.p,{children:"以下是一个 raw 命令示例："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(s.code,{children:(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"raw:Z6UFANEAAAAjAQAAAwkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQIAE"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"="})]})})})}),`
`,(0,i.jsx)(s.p,{children:"您可以将频率作为最后一个参数添加："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(s.code,{children:(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"raw:Z6UFANEAAAAjAQAAAwkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQIAE"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"=:38400"})]})})})}),`
`,(0,i.jsxs)(s.h4,{id:"pronto-hex-码",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pronto-hex-码",children:"#"}),"Pronto hex 码"]}),`
`,(0,i.jsx)(s.p,{children:"Pronto hex 码通常由设备制造商提供。"}),`
`,(0,i.jsx)(s.p,{children:"以下是一个 Pronto hex 命令示例："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(s.code,{children:(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"pronto:0000"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" 006C"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0022"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0002"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" 015B"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" 00AD"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0041"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0041"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0041"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0041"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0041"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0041"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0041"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0041"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0041"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0041"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0041"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0041"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0041"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0041"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0041"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0623"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" 015B"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0057"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" 0E6E"})]})})})}),`
`,(0,i.jsx)(s.p,{children:"当设备需要时，您可以将重复次数作为最后一个参数添加："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(s.code,{children:(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"pronto:0000"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" 006C"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0022"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0002"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" 015B"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" 00AD"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0041"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0041"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0041"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0041"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0041"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0041"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0041"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0041"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0041"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0041"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0041"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0041"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0041"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0041"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0041"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0623"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" 015B"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0057"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0016"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" 0E6E:2"})]})})})}),`
`,(0,i.jsx)(s.p,{children:"以下小米红外遥控器型号可通过其型号 ID 识别："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"chuangmi.ir.v2"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"chuangmi.remote.h102a03"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"chuangmi.remote.v2"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"chuangmi.remote.h102c01"})}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["Pronto hex 码仅适用于 ",(0,i.jsx)(s.code,{children:"chuangmi.ir.v2"}),"。"]}),`
`,(0,i.jsxs)(s.h3,{id:"可用动作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可用动作",children:"#"}),"可用动作"]}),`
`,(0,i.jsxs)(s.p,{children:["小米红外遥控器注册了一个通用的 ",(0,i.jsx)(s.code,{children:"remote.send_command"})," 动作，以及用于学习命令和控制遥控器 LED 的小米专属动作。"]}),`
`,(0,i.jsxs)(s.h4,{id:"remotesend_command",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#remotesend_command",children:"#"}),(0,i.jsx)(s.code,{children:"remote.send_command"})]}),`
`,(0,i.jsxs)(s.p,{children:["使用此动作发送命名命令或",(0,i.jsx)(s.a,{href:"#command-formats",children:"支持的格式"}),"之一的命令。"]}),`
`,(0,i.jsxs)(s.p,{children:["要学习新命令，请使用",(0,i.jsx)(s.strong,{children:"遥控器学习命令"}),"动作。学习完成后，base64 字符串会作为通知显示在“概览”中，您可以在那里复制它。学习到同一插槽的命令即使被覆盖，仍然可以使用 ",(0,i.jsx)(s.a,{href:"/home-assistant/actions/remote.send_command/index.html",children:(0,i.jsx)(s.code,{children:"remote.send_command"})})," 发送。"]}),`
`,(0,i.jsxs)(s.p,{children:["有关此集成添加的动作的完整列表，请参阅",(0,i.jsx)(s.a,{href:"#list-of-actions",children:"动作"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"小米扫地机器人",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#小米扫地机器人",children:"#"}),"小米扫地机器人"]}),`
`,(0,i.jsxs)(s.p,{children:["小米 Home 集成可让您控制您的",(0,i.jsx)(s.a,{href:"https://www.mi.com/roomrobot/",rel:"noopener noreferrer",target:"_blank",children:"小米扫地机器人"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"该扫地机器人支持以下动作："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"start"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"pause"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"stop"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"return_to_base"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"locate"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"clean_spot"})}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"set_fan_speed"}),`
风速：`,(0,i.jsx)(s.code,{children:"Silent"}),"、",(0,i.jsx)(s.code,{children:"Standard"}),"、",(0,i.jsx)(s.code,{children:"Medium"}),"、",(0,i.jsx)(s.code,{children:"Turbo"})," 和 ",(0,i.jsx)(s.code,{children:"Gentle"}),"（仅适用于拖地模式）。"]}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"xiaomi_clean_zone"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"xiaomi_clean_segment"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"xiaomi_goto"})}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"remote_control_*"}),"（控制您的机器人）"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"动作-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作-1",children:"#"}),"动作"]}),`
`,(0,i.jsxs)(s.p,{children:["除了 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/vacuum/index.html",children:"vacuum"})," 集成提供的所有动作（",(0,i.jsx)(s.code,{children:"start"}),"、",(0,i.jsx)(s.code,{children:"pause"}),"、",(0,i.jsx)(s.code,{children:"stop"}),"、",(0,i.jsx)(s.code,{children:"return_to_base"}),"、",(0,i.jsx)(s.code,{children:"locate"}),"、",(0,i.jsx)(s.code,{children:"set_fan_speed"})," 和 ",(0,i.jsx)(s.code,{children:"send_command"}),"）之外，此集成还添加了小米专属动作，用于清理区域和分区、将机器人发送到指定坐标以及远程控制机器人。完整列表请参阅",(0,i.jsx)(s.a,{href:"#list-of-actions",children:"动作"}),"。"]}),`
`,(0,i.jsxs)(s.h3,{id:"按钮实体-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮实体-2",children:"#"}),"按钮实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"重置主刷"}),"：重置主刷的剩余寿命。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"重置边刷"}),"：重置边刷的剩余寿命。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"重置滤网"}),"：重置滤网的剩余寿命。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"重置传感器脏污"}),"：重置传感器需要清洁前的剩余时间。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"传感器实体-22",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器实体-22",children:"#"}),"传感器实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电池"}),"：以百分比显示电池电量。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"当前清扫面积"}),"：显示当前清扫运行中已清扫的面积，单位为平方米。当扫地机器人未在清扫时，显示与",(0,i.jsx)(s.strong,{children:"上次清扫面积"}),"相同的值。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"当前清扫时长"}),"：显示当前清扫运行的时长。当扫地机器人未在清扫时，显示与",(0,i.jsx)(s.strong,{children:"上次清扫时长"}),"相同的值。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"勿扰开始"}),"：显示下一个勿扰时段的开始时间。默认禁用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"勿扰结束"}),"：显示当前或下一个勿扰时段的结束时间。默认禁用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"滤网剩余"}),"：显示滤网的剩余寿命。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"上次清扫面积"}),"：显示上次清扫运行中已清扫的面积，单位为平方米。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"上次清扫时长"}),"：显示上次清扫运行的时长。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"上次清扫结束"}),"：显示上次清扫运行的结束时间。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"上次清扫开始"}),"：显示上次清扫运行的开始时间。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"主刷剩余"}),"：显示主刷的剩余寿命。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"边刷剩余"}),"：显示边刷的剩余寿命。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"传感器脏污剩余"}),"：显示传感器需要清洁前的剩余时间。默认启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"总清扫面积"}),"：显示已清扫的总面积，单位为平方米。默认禁用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"总清扫次数"}),"：显示清扫运行的总次数。默认禁用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"总时长"}),"：显示总清扫时间。默认禁用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"总集尘次数"}),"：显示集尘的总次数。默认禁用。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"二进制传感器实体-8",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器实体-8",children:"#"}),"二进制传感器实体"]}),`
`,(0,i.jsx)(s.p,{children:"二进制传感器实体仅适用于带拖地功能的扫地机器人。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"水箱已安装"}),`：显示水箱是否已安装。默认启用。
在带独立拖布的型号上，额外的`,(0,i.jsx)(s.strong,{children:"拖布已安装"}),"实体会显示拖布是否已安装。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"缺水"}),"：显示水箱是否缺水。默认启用。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"属性-12",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性-12",children:"#"}),"属性"]}),`
`,(0,i.jsxs)(s.p,{children:["除了标准的 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/vacuum/index.html",children:"vacuum"})," 属性之外，扫地机器人实体还显示以下属性："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"status"}),"：扫地机器人报告的当前状态。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"error"}),"：当前错误（如果扫地机器人报告了错误）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"timers"}),"：扫地机器人上设置的清扫定时器（如果有）。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"清扫特定房间",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#清扫特定房间",children:"#"}),"清扫特定房间"]}),`
`,(0,i.jsxs)(s.p,{children:["使用 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/vacuum/index.html",children:(0,i.jsx)(s.code,{children:"vacuum.send_command"})})," 清扫特定房间："]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"script"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  script:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    vacuum_kitchen:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      alias: "Clean the kitchen"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      sequence:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - action: vacuum.send_command"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            entity_id: vacuum.xiaomi_vacuum_cleaner"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            command: app_segment_clean"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            params:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"              - 18"})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"params"}),` 值指定房间编号。
要清扫多个房间，请提供房间编号列表，例如 17 和 18。
有关查找有效房间编号及其对应房间的说明，请参阅`,(0,i.jsx)(s.a,{href:"#retrieving-room-numbers",children:"获取房间编号"}),"。"]}),`
`,(0,i.jsxs)(s.h3,{id:"重置维护时长",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重置维护时长",children:"#"}),"重置维护时长"]}),`
`,(0,i.jsxs)(s.p,{children:["扫地机器人实体将主刷、边刷、滤网和传感器需要维护前的剩余时间存储在 ",(0,i.jsx)(s.code,{children:"main_brush_left"}),"、",(0,i.jsx)(s.code,{children:"side_brush_left"}),"、",(0,i.jsx)(s.code,{children:"filter_left"})," 和 ",(0,i.jsx)(s.code,{children:"sensor_dirty_left"}),` 属性中。
这些值以小时为单位。
在清洁或更换部件后，使用 `,(0,i.jsx)(s.a,{href:"/home-assistant/integrations/vacuum/index.html",children:(0,i.jsx)(s.code,{children:"vacuum.send_command"})}),` 重置其维护时长。
此示例重置主刷：`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"script"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  script:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    reset_main_brush_left:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      alias: "Reset hours for main brush replacement"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      sequence:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - action: vacuum.send_command"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            entity_id: vacuum.xiaomi_vacuum_cleaner"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            command: reset_consumable"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            params:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'              - "main_brush_work_time"'})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"reset_consumable"})," 命令支持以下 ",(0,i.jsx)(s.code,{children:"params"})," 值："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"main_brush_work_time"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"side_brush_work_time"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"filter_work_time"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"sensor_dirty_time"})}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"获取区域清扫坐标",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取区域清扫坐标",children:"#"}),"获取区域清扫坐标"]}),`
`,(0,i.jsxs)(s.h4,{id:"使用-flolevacandroid",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-flolevacandroid",children:"#"}),"使用 FloleVac（Android）"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["下载 ",(0,i.jsx)(s.a,{href:"https://play.google.com/store/apps/details?id=de.flole.xiaomi",rel:"noopener noreferrer",target:"_blank",children:"FloleVac"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"使用您的小米 Home 账户登录。"}),`
`,(0,i.jsx)(s.li,{children:"在与扫地机器人连接到同一网络的情况下打开地图。"}),`
`,(0,i.jsxs)(s.li,{children:["选择",(0,i.jsx)(s.strong,{children:"区域清扫"}),"，然后在要清扫的区域周围画一个框。"]}),`
`,(0,i.jsxs)(s.li,{children:["长按",(0,i.jsx)(s.strong,{children:"清扫"}),"将区域坐标复制到剪贴板。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"使用-roborock-control-center需要-valetudo-固件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-roborock-control-center需要-valetudo-固件",children:"#"}),"使用 RoboRock Control Center（需要 Valetudo 固件）"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"https://github.com/LazyT/rrcc",rel:"noopener noreferrer",target:"_blank",children:"RoboRock Control Center"}),` 支持 root 和未 root 的扫地机器人，并且可以在没有云端的情况下本地工作。
如果您在已 root 的扫地机器人上安装 `,(0,i.jsx)(s.a,{href:"https://github.com/Hypfer/Valetudo",rel:"noopener noreferrer",target:"_blank",children:"Valetudo"})," 固件，则可以通过 SSH 连接到它并启用 MQTT 和地图功能。"]}),`
`,(0,i.jsx)(s.p,{children:`使用地图编辑器查找区域清扫的坐标。
此示例清扫一个区域：`}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"script"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  script:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    vacuum_kitchen:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      alias: "Vacuum kitchen"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      sequence:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - action: vacuum.send_command"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'            entity_id: "vacuum.xiaomi_vacuum_cleaner"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            command: app_zoned_clean"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            params:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"              - - 23084"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"                - 26282"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"                - 27628"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"                - 29727"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"                - 1"})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"获取房间编号",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取房间编号",children:"#"}),"获取房间编号"]}),`
`,(0,i.jsx)(s.p,{children:"使用 Miio 命令行工具获取房间编号："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(s.code,{children:(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"miiocli"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" roborockvacuum"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --ip"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"ip"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" of"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" the"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" vacuu"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"m"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --token"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"your"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" vacuum"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" toke"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"n"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" get_room_mapping"})]})})})}),`
`,(0,i.jsxs)(s.p,{children:["该命令以 ",(0,i.jsx)(s.code,{children:"(number, name)"}),` 对的形式返回房间编号及其用户定义的名称。
您也可以使用编号测试 `,(0,i.jsx)(s.code,{children:"clean_segment"})," 动作，以识别它清扫的房间。"]}),`
`,(0,i.jsx)(s.p,{children:`扫地机器人似乎使用编号 1 到 15 进行初始房间分区。
编号 16 及以上似乎是手动编辑创建的房间。`}),`
`,(0,i.jsxs)(s.h2,{id:"小米飞利浦灯具",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#小米飞利浦灯具",children:"#"}),"小米飞利浦灯具"]}),`
`,(0,i.jsx)(s.p,{children:"小米 Home 灯光平台允许您控制小米飞利浦 LED 球泡灯、小米飞利浦智睿 LED E14 蜡烛灯泡、小米飞利浦智睿筒灯、小米飞利浦 LED 吸顶灯、小米飞利浦护眼灯 2、小米飞利浦月光床头灯和飞利浦智睿台灯的状态。"}),`
`,(0,i.jsxs)(s.h3,{id:"功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#功能",children:"#"}),"功能"]}),`
`,(0,i.jsxs)(s.h4,{id:"飞利浦-led-球泡灯飞利浦智睿-led-蜡烛灯和飞利浦智睿筒灯",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#飞利浦-led-球泡灯飞利浦智睿-led-蜡烛灯和飞利浦智睿筒灯",children:"#"}),"飞利浦 LED 球泡灯、飞利浦智睿 LED 蜡烛灯和飞利浦智睿筒灯"]}),`
`,(0,i.jsx)(s.p,{children:"支持的型号 ID："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"philips.light.bulb"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"philips.light.candle"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"philips.light.candle2"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"philips.light.downlight"})}),`
`]}),`
`,(0,i.jsxs)(s.h5,{id:"控制项-26",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制项-26",children:"#"}),"控制项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开或关闭灯光。"}),`
`,(0,i.jsx)(s.li,{children:"设置亮度。"}),`
`,(0,i.jsx)(s.li,{children:"设置色温，范围约为 3000 K 到 5700 K。"}),`
`,(0,i.jsx)(s.li,{children:"选择固定场景：1、2、3 或 4。"}),`
`,(0,i.jsx)(s.li,{children:"延迟一段时间（秒）后关闭灯光。"}),`
`]}),`
`,(0,i.jsxs)(s.h5,{id:"属性-13",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性-13",children:"#"}),"属性"]}),`
`,(0,i.jsx)(s.p,{children:"除了标准的灯光属性之外，灯光实体还显示以下属性。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"scene"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"delayed_turn_off"})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"飞利浦-led-吸顶灯",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#飞利浦-led-吸顶灯",children:"#"}),"飞利浦 LED 吸顶灯"]}),`
`,(0,i.jsx)(s.p,{children:"支持的型号 ID："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"philips.light.ceiling"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"philips.light.zyceiling"})}),`
`]}),`
`,(0,i.jsxs)(s.h5,{id:"控制项-27",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制项-27",children:"#"}),"控制项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开或关闭灯光。"}),`
`,(0,i.jsx)(s.li,{children:"设置亮度。"}),`
`,(0,i.jsx)(s.li,{children:"设置色温，范围约为 2700 K 到 5700 K。"}),`
`,(0,i.jsx)(s.li,{children:"选择固定场景：1、2、3 或 4。"}),`
`,(0,i.jsx)(s.li,{children:"延迟一段时间（秒）后关闭灯光。"}),`
`]}),`
`,(0,i.jsxs)(s.h5,{id:"属性-14",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性-14",children:"#"}),"属性"]}),`
`,(0,i.jsx)(s.p,{children:"除了标准的灯光属性之外，灯光实体还显示以下属性。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"scene"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"delayed_turn_off"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"night_light_mode"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"automatic_color_temperature"})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"飞利浦智睿护眼灯-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#飞利浦智睿护眼灯-2",children:"#"}),"飞利浦智睿护眼灯 2"]}),`
`,(0,i.jsxs)(s.p,{children:["支持的型号 ID：",(0,i.jsx)(s.code,{children:"philips.light.sread1"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"此灯有两个灯光实体：护眼灯和氛围灯。"}),`
`,(0,i.jsxs)(s.h5,{id:"控制项-28",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制项-28",children:"#"}),"控制项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开或关闭护眼灯。"}),`
`,(0,i.jsx)(s.li,{children:"打开或关闭氛围灯。"}),`
`,(0,i.jsx)(s.li,{children:"设置每个灯的亮度。"}),`
`,(0,i.jsx)(s.li,{children:"选择固定场景：1、2、3 或 4。"}),`
`,(0,i.jsx)(s.li,{children:"打开或关闭夜灯模式。"}),`
`,(0,i.jsx)(s.li,{children:"延迟一段时间（秒）后关闭护眼灯。"}),`
`,(0,i.jsx)(s.li,{children:"打开或关闭眼疲劳提醒。"}),`
`,(0,i.jsx)(s.li,{children:"打开或关闭护眼模式。"}),`
`]}),`
`,(0,i.jsxs)(s.h5,{id:"属性-15",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性-15",children:"#"}),"属性"]}),`
`,(0,i.jsx)(s.p,{children:"除了标准的灯光属性之外，护眼灯实体还显示以下属性。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"scene"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"delayed_turn_off"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"night_light_mode"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"reminder"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"eyecare_mode"})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"飞利浦智睿台灯",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#飞利浦智睿台灯",children:"#"}),"飞利浦智睿台灯"]}),`
`,(0,i.jsx)(s.p,{children:"支持的型号 ID："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"philips.light.mono1"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"philips.light.hbulb"})}),`
`]}),`
`,(0,i.jsxs)(s.h5,{id:"控制项-29",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制项-29",children:"#"}),"控制项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开或关闭灯光。"}),`
`,(0,i.jsx)(s.li,{children:"设置亮度。"}),`
`,(0,i.jsx)(s.li,{children:"选择固定场景：1、2、3 或 4。"}),`
`,(0,i.jsx)(s.li,{children:"延迟一段时间（秒）后关闭灯光。"}),`
`]}),`
`,(0,i.jsxs)(s.h5,{id:"属性-16",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性-16",children:"#"}),"属性"]}),`
`,(0,i.jsx)(s.p,{children:"除了标准的灯光属性之外，灯光实体还显示以下属性。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"scene"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"delayed_turn_off"})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"飞利浦月光床头灯",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#飞利浦月光床头灯",children:"#"}),"飞利浦月光床头灯"]}),`
`,(0,i.jsxs)(s.p,{children:["支持的型号 ID：",(0,i.jsx)(s.code,{children:"philips.light.moonlight"}),"。"]}),`
`,(0,i.jsxs)(s.h5,{id:"控制项-30",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制项-30",children:"#"}),"控制项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开或关闭灯光。"}),`
`,(0,i.jsx)(s.li,{children:"设置亮度。"}),`
`,(0,i.jsx)(s.li,{children:"设置颜色。"}),`
`,(0,i.jsx)(s.li,{children:"设置色温，范围约为 1700 K 到 6500 K。"}),`
`,(0,i.jsx)(s.li,{children:"选择固定场景：1、2、3、4、5 或 6。"}),`
`]}),`
`,(0,i.jsxs)(s.h5,{id:"属性-17",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性-17",children:"#"}),"属性"]}),`
`,(0,i.jsx)(s.p,{children:"除了标准的灯光属性之外，灯光实体还显示以下属性。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"scene"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"sleep_assistant"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"sleep_off_time"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"total_assistant_sleep_time"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"band_sleep"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"band"})}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"动作-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作-2",children:"#"}),"动作"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成添加了设置固定场景、安排延迟关灯的动作，以及在飞利浦智睿护眼灯 2 上切换提醒、夜灯和护眼模式的动作。完整列表请参阅",(0,i.jsx)(s.a,{href:"#list-of-actions",children:"动作"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"小米智能-wi-fi-插座和智能插线板",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#小米智能-wi-fi-插座和智能插线板",children:"#"}),"小米智能 Wi-Fi 插座和智能插线板"]}),`
`,(0,i.jsx)(s.p,{children:"小米家庭（Xiaomi Home）开关平台可让您控制小米智能 Wi-Fi 插座、小米智能插线板和小米创米插头 V1。"}),`
`,(0,i.jsxs)(s.h3,{id:"功能-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#功能-1",children:"#"}),"功能"]}),`
`,(0,i.jsxs)(s.h4,{id:"小米智能-wi-fi-插座",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#小米智能-wi-fi-插座",children:"#"}),"小米智能 Wi-Fi 插座"]}),`
`,(0,i.jsx)(s.p,{children:"支持的型号 ID："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"chuangmi.plug.m1"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"chuangmi.plug.m3"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"chuangmi.plug.v2"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"chuangmi.plug.hmi205"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"chuangmi.plug.hmi206"})}),`
`]}),`
`,(0,i.jsxs)(s.h5,{id:"控制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制",children:"#"}),"控制"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开或关闭插座。"}),`
`]}),`
`,(0,i.jsxs)(s.h5,{id:"属性-18",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性-18",children:"#"}),"属性"]}),`
`,(0,i.jsx)(s.p,{children:"除了标准开关属性之外，该开关实体还会显示以下属性。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"model"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"temperature"})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"小米创米插头-v1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#小米创米插头-v1",children:"#"}),"小米创米插头 V1"]}),`
`,(0,i.jsx)(s.p,{children:"支持的型号 ID："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"chuangmi.plug.v1"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"chuangmi.plug.v3"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"chuangmi.plug.hmi208"})}),`
`]}),`
`,(0,i.jsxs)(s.h5,{id:"控制-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制-1",children:"#"}),"控制"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开或关闭插头。"}),`
`,(0,i.jsx)(s.li,{children:"打开或关闭 USB 端口。"}),`
`]}),`
`,(0,i.jsxs)(s.h5,{id:"属性-19",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性-19",children:"#"}),"属性"]}),`
`,(0,i.jsx)(s.p,{children:"除了标准开关属性之外，这些开关实体还会显示以下属性。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"model"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"temperature"})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"小米智能插线板",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#小米智能插线板",children:"#"}),"小米智能插线板"]}),`
`,(0,i.jsx)(s.p,{children:"支持的型号 ID："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"qmi.powerstrip.v1"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"zimi.powerstrip.v2"})}),`
`]}),`
`,(0,i.jsxs)(s.h5,{id:"控制-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制-2",children:"#"}),"控制"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开或关闭插线板。"}),`
`,(0,i.jsx)(s.li,{children:"打开或关闭 Wi-Fi 指示灯。"}),`
`,(0,i.jsx)(s.li,{children:"设置电价，范围为 0 到 999。"}),`
`,(0,i.jsxs)(s.li,{children:["将电源模式设置为绿色（Green）或普通（Normal）。仅在 ",(0,i.jsx)(s.code,{children:"qmi.powerstrip.v1"})," 上可用。"]}),`
`]}),`
`,(0,i.jsxs)(s.h5,{id:"属性-20",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性-20",children:"#"}),"属性"]}),`
`,(0,i.jsx)(s.p,{children:"除了标准开关属性之外，该开关实体还会显示以下属性。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"model"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"temperature"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"load_power"})}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["在 ",(0,i.jsx)(s.code,{children:"qmi.powerstrip.v1"})," 上，它还会显示 ",(0,i.jsx)(s.code,{children:"power_mode"})," 属性。"]}),`
`,(0,i.jsxs)(s.h4,{id:"小米空调伴侣-v3",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#小米空调伴侣-v3",children:"#"}),"小米空调伴侣 V3"]}),`
`,(0,i.jsxs)(s.p,{children:["支持的型号 ID：",(0,i.jsx)(s.code,{children:"lumi.acpartner.v3"}),`。
您无法控制 `,(0,i.jsx)(s.code,{children:"lumi.acpartner.v1"})," 和 ",(0,i.jsx)(s.code,{children:"lumi.acpartner.v2"})," 上的插座。"]}),`
`,(0,i.jsxs)(s.h5,{id:"控制-3",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制-3",children:"#"}),"控制"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开或关闭插座。"}),`
`]}),`
`,(0,i.jsxs)(s.h5,{id:"属性-21",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性-21",children:"#"}),"属性"]}),`
`,(0,i.jsx)(s.p,{children:"除了标准开关属性之外，该开关实体还会显示以下属性。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"model"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"load_power"})}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"动作-3",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作-3",children:"#"}),"动作"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成添加了用于切换 Wi-Fi 指示灯的动作，并在支持的插线板上设置电源模式和电价。完整列表请参见",(0,i.jsx)(s.a,{href:"#list-of-actions",children:"动作"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"动作列表",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"获取访问令牌",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取访问令牌",children:"#"}),"获取访问令牌"]}),`
`,(0,i.jsxs)(s.p,{children:["只有在手动设置设备，或在 ",(0,i.jsx)(s.code,{children:"configuration.yaml"}),` 中配置小米 Mi Wi-Fi 中继器 2 或小米红外遥控器时，才需要获取访问令牌（access token）。
对于其他设备，请在设置过程中登录您的小米家庭账户，以便 Home Assistant 自动获取令牌。`]}),`
`,(0,i.jsxs)(s.h3,{id:"xiaomi-cloud-tokens-extractor",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#xiaomi-cloud-tokens-extractor",children:"#"}),"Xiaomi Cloud Tokens Extractor"]}),`
`,(0,i.jsxs)(s.p,{children:["由社区维护的 ",(0,i.jsx)(s.a,{href:"https://github.com/PiotrMachowski/Xiaomi-cloud-tokens-extractor",rel:"noopener noreferrer",target:"_blank",children:"Xiaomi Cloud Tokens Extractor"}),` 可以检索连接到您小米账户的设备的令牌。
该项目为 Windows 提供可执行文件，并为其他平台提供 Python 源代码。
要运行源代码：`]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"安装依赖项："}),`
`]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(s.code,{children:(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"pip3"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" install"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" pycryptodome"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" pybase64"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" requests"})]})})})}),`
`,(0,i.jsxs)(s.ol,{start:"2",children:[`
`,(0,i.jsx)(s.li,{children:"运行脚本："}),`
`]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(s.code,{children:(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"python3"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" token_extractor.py"})]})})})}),`
`,(0,i.jsxs)(s.ol,{start:"3",children:[`
`,(0,i.jsx)(s.li,{children:"输入您小米账户的电子邮件地址或用户名、密码以及所在区域。"}),`
`,(0,i.jsx)(s.li,{children:"脚本会列出连接到该账户的设备及其 IP 地址和访问令牌。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"使用小米家庭获取网关访问令牌",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用小米家庭获取网关访问令牌",children:"#"}),"使用小米家庭获取网关访问令牌"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"安装小米家庭（Xiaomi Home）应用并登录您的账户。"}),`
`,(0,i.jsxs)(s.li,{children:["将区域设置为",(0,i.jsx)(s.strong,{children:"中国大陆"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"选择您的网关，然后选择三点菜单 [mdi:dots-vertical]。"}),`
`,(0,i.jsxs)(s.li,{children:["选择",(0,i.jsx)(s.strong,{children:"关于"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"反复点击页面底部的版本号以启用开发者模式。"}),`
`,(0,i.jsxs)(s.li,{children:["在 Android 上，选择",(0,i.jsx)(s.strong,{children:"Hub info"}),"，然后在 JSON 文本中找到 ",(0,i.jsx)(s.code,{children:"token"}),` 值。
在 iOS 上，选择从上往下第四个选项。`]}),`
`]}),`
`,(0,i.jsx)(l.P,{type:"note",title:"Note",children:(0,i.jsxs)(s.p,{children:[`
如果您需要多个设备的令牌，小米家庭应用可能会显示一个对该设备无效的令牌。
请改用 `,(0,i.jsx)(s.a,{href:"#xiaomi-cloud-tokens-extractor",children:"Xiaomi Cloud Tokens Extractor"}),"。"]})}),`
`,(0,i.jsxs)(s.h3,{id:"使用-get-mi-home-devices-token-应用获取访问令牌",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-get-mi-home-devices-token-应用获取访问令牌",children:"#"}),"使用 Get Mi Home Devices Token 应用获取访问令牌"]}),`
`,(0,i.jsxs)(s.p,{children:["在 Windows 或 macOS 上，您可以使用 ",(0,i.jsx)(s.a,{href:"https://github.com/Maxmudjon/Get_MiHome_devices_token/releases",rel:"noopener noreferrer",target:"_blank",children:"Get MiHome devices token"}),` 来获取访问令牌。
下载适用于您操作系统的文件，输入您的登录信息，然后按照应用的说明操作。`]}),`
`,(0,i.jsxs)(s.h3,{id:"其他获取访问令牌的方法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他获取访问令牌的方法",children:"#"}),"其他获取访问令牌的方法"]}),`
`,(0,i.jsxs)(l.P,{type:"note",title:"Note",children:[(0,i.jsxs)(s.p,{children:[`
这些方法依赖于旧版本的米家（Mi Home）应用，尚未在当前版本上验证。
请先尝试 `,(0,i.jsx)(s.a,{href:"#xiaomi-cloud-tokens-extractor",children:"Xiaomi Cloud Tokens Extractor"}),"。"]}),(0,i.jsx)(s.p,{children:"仅当令牌提取器不适用于您的设备时，才使用这些方法。"}),(0,i.jsx)(s.p,{children:"重置小米扫地机器人的 Wi-Fi 设置后，它会生成一个新的访问令牌。"}),(0,i.jsx)(s.p,{children:"这些方法需要使用小米家庭应用，而不是 Roborock 应用。"}),(0,i.jsx)(s.p,{children:"访问令牌包含 32 个十六进制字符。"})]}),`
`,(0,i.jsxs)(s.h4,{id:"android未-root",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#android未-root",children:"#"}),"Android（未 root）"]}),`
`,(0,i.jsx)(l.P,{type:"note",title:"Note",children:(0,i.jsxs)(s.p,{children:[`
此方法使用米家 `,(0,i.jsx)(s.code,{children:"5.4.49"})," 版本，最后一次验证是在 2019 年 12 月。"]})}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"在当前版本的小米家庭应用中设置您的扫地机器人。"}),`
`,(0,i.jsx)(s.li,{children:"如果扫地机器人已经设置过，请重置其 Wi-Fi 设置以生成新的访问令牌。"}),`
`,(0,i.jsxs)(s.li,{children:["安装米家 ",(0,i.jsx)(s.code,{children:"5.4.49"})," 版本，并在 ",(0,i.jsx)(s.code,{children:"Smarthome/logs"})," 文件夹中找到一个文本文件。"]}),`
`,(0,i.jsxs)(s.li,{children:["在文件中搜索 ",(0,i.jsx)(s.code,{children:"token"}),"，以找到 32 个字符的访问令牌。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"linux-和已-root-的-android",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#linux-和已-root-的-android",children:"#"}),"Linux 和已 root 的 Android"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"在当前版本的小米家庭应用中设置您的扫地机器人。"}),`
`,(0,i.jsx)(s.li,{children:"在路由器中为扫地机器人分配一个静态 IP 地址。"}),`
`,(0,i.jsxs)(s.li,{children:["在已 root 的 Android 设备上安装米家 ",(0,i.jsx)(s.code,{children:"5.4.54"}),` 版本并登录。
您无法同时安装两个米家版本。`]}),`
`,(0,i.jsx)(s.li,{children:"使用与设置扫地机器人时相同的服务器区域。"}),`
`,(0,i.jsxs)(s.li,{children:["使用 ",(0,i.jsx)(s.code,{children:"adb shell"})," 连接到设备并获取 root 权限。"]}),`
`,(0,i.jsxs)(s.li,{children:["运行 ",(0,i.jsx)(s.code,{children:"grep -R '\"token\"' /data/data/com.xiaomi.smarthome"})," 以查找访问令牌。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"ios",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ios",children:"#"}),"iOS"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:`在小米家庭应用中设置扫地机器人。
选择设置扫地机器人时所用的区域，因为产品名称因区域而异。`}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:`使用 iTunes 创建 iPhone 的未加密备份。
在 macOS 10.15 及更高版本上，请改用访达（Finder）。`}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["安装 ",(0,i.jsx)(s.a,{href:"https://www.imactools.com/iphonebackupviewer/",rel:"noopener noreferrer",target:"_blank",children:"iBackup Viewer"}),"，打开它并打开您的备份。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"打开“Raw Data”模块。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["导航到 ",(0,i.jsx)(s.code,{children:"com.xiaomi.mihome"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索名为类似 ",(0,i.jsx)(s.code,{children:"123456789_mihome.sqlite"}),` 的文件。
不要使用 `,(0,i.jsx)(s.code,{children:"_mihome.sqlite"}),`。
该文件通常位于 `,(0,i.jsx)(s.code,{children:"Documents"})," 文件夹中。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"将该文件保存到您的电脑上。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["安装 ",(0,i.jsx)(s.a,{href:"https://sqlitebrowser.org/",rel:"noopener noreferrer",target:"_blank",children:"DB Browser for SQLite"}),"，打开它，然后打开该 ",(0,i.jsx)(s.code,{children:".sqlite"})," 文件。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["选择 ",(0,i.jsx)(s.strong,{children:"Execute SQL"})," 选项卡。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"针对您的设备类型运行查询："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"sql",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"-- Retrieve the token for a vacuum"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"SELECT"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ZTOKEN "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"FROM"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ZDEVICE "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"WHERE"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ZMODEL "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"LIKE"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "%vacuum%"'})]}),`
`,(0,i.jsx)(s.span,{className:"line"}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"-- Retrieve the token for a smart power strip"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"SELECT"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ZTOKEN "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"FROM"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ZDEVICE "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"WHERE"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ZMODEL "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"LIKE"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "%powerstrip%"'})]}),`
`,(0,i.jsx)(s.span,{className:"line"}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"-- Retrieve the token for a smart plug"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"SELECT"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ZTOKEN "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"FROM"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ZDEVICE "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"WHERE"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ZMODEL "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"LIKE"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "%plug%"'})]})]})})}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"复制返回的 96 位十六进制字符串。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"在终端中运行以下命令："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(s.code,{children:(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"echo"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '0: <YOUR HEXADECIMAL STRING>'"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" xxd"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -r"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -p"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" openssl"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" enc"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -d"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -aes-128-ecb"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -nopad"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -nosalt"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -K"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 00000000000000000000000000000000"})]})})})}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"将生成的 32 个字符的字符串用作访问令牌。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"bluestacks",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#bluestacks",children:"#"}),"Bluestacks"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"在小米家庭应用中设置扫地机器人，使用设置扫地机器人时所选择的区域。"}),`
`,(0,i.jsxs)(s.li,{children:["安装 ",(0,i.jsx)(s.a,{href:"https://www.bluestacks.com",rel:"noopener noreferrer",target:"_blank",children:"BlueStacks"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在 BlueStacks 中安装 ",(0,i.jsx)(s.a,{href:"https://www.apkmirror.com/apk/xiaomi-inc/mihome/mihome-5-4-49-release/",rel:"noopener noreferrer",target:"_blank",children:"米家 5.4.49 版本"})," 并登录以同步您的设备。"]}),`
`,(0,i.jsxs)(s.li,{children:["在",(0,i.jsx)(s.strong,{children:"More Apps"}),"菜单中，打开",(0,i.jsx)(s.strong,{children:"File Manager"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择",(0,i.jsx)(s.strong,{children:"Explore"}),"，然后导航到 ",(0,i.jsx)(s.code,{children:"sdcard/SmartHome/logs/plug_DeviceManager"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择",(0,i.jsx)(s.strong,{children:"Export to Windows"}),"，然后将一个或多个文件导出到本地磁盘。"]}),`
`,(0,i.jsxs)(s.li,{children:["在导出的文件中搜索 ",(0,i.jsx)(s.code,{children:'"token":"<yourTokenHere>"'}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"miio-命令行工具",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#miio-命令行工具",children:"#"}),"Miio 命令行工具"]}),`
`,(0,i.jsxs)(s.p,{children:[`在将扫地机器人连接到小米家庭应用之前使用 Miio。
如果扫地机器人已经配对，请将其从应用中移除，并加入扫地机器人创建的 ad hoc Wi-Fi 网络。
否则，该命令可能会返回 `,(0,i.jsx)(s.code,{children:"???"})," 而不是访问令牌。"]}),`
`,(0,i.jsx)(s.p,{children:"要发现当前网络上的设备，请运行："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(s.code,{children:(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"npx"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" miio"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" discover"})]})})})}),`
`,(0,i.jsx)(s.p,{children:`该命令会列出与您的计算机连接到同一网络的设备。
请等待几分钟，让所有设备响应。`}),`
`,(0,i.jsx)(s.p,{children:"该命令以以下格式显示每个设备："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"Device ID: 48765421"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"Model info: zhimi.airpurifier.m1"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"Address: 192.168.100.9"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"Token: token-as-hex-here via auto-token"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"Support: At least basic"})})]})})}),`
`,(0,i.jsx)(s.p,{children:"输出包括："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"Device ID"}),"：设备的唯一标识符。重置设备后它不会改变。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"Model ID"}),"：型号 ID（如果可以识别）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"Address"}),"：设备的 IP 地址。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"Token"}),"：访问令牌，如果命令无法自动确定，则为 ",(0,i.jsx)(s.code,{children:"???"}),"。"]}),`
`]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(d,{...e})}):d(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fxiaomi_miio.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"症状设备未被发现",text:"症状：设备未被发现",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"症状扫地机器人未被检测到",text:"症状：扫地机器人未被检测到",depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"症状设备间歇性不可用",text:"症状：设备间歇性不可用",depth:3},{id:"描述-2",text:"描述",depth:4},{id:"解决方法-2",text:"解决方法",depth:4},{id:"小米网关",text:"小米网关",depth:2},{id:"支持的小米网关型号",text:"支持的小米网关型号",depth:3},{id:"通过-xiaomi-home-获取已连接的子设备",text:"通过 Xiaomi Home 获取已连接的子设备",depth:3},{id:"网关功能",text:"网关功能",depth:3},{id:"支持的子设备",text:"支持的子设备",depth:3},{id:"可识别但不支持的子设备",text:"可识别但不支持的子设备",depth:3},{id:"小米设备追踪器",text:"小米设备追踪器",depth:2},{id:"配置设备追踪器",text:"配置设备追踪器",depth:3},{id:"小米空气净化器加湿器和落地扇",text:"小米空气净化器、加湿器和落地扇",depth:2},{id:"支持的设备型号",text:"支持的设备型号",depth:3},{id:"控制项",text:"控制项",depth:3},{id:"属性",text:"属性",depth:3},{id:"数字实体number",text:"数字实体（number）",depth:3},{id:"传感器实体",text:"传感器实体",depth:3},{id:"开关实体",text:"开关实体",depth:3},{id:"air-purifier-pro",text:"Air Purifier Pro",depth:3},{id:"控制项-1",text:"控制项",depth:4},{id:"属性-1",text:"属性",depth:4},{id:"数字实体number-1",text:"数字实体（number）",depth:4},{id:"传感器实体-1",text:"传感器实体",depth:4},{id:"开关实体-1",text:"开关实体",depth:4},{id:"air-purifier-pro-v7",text:"Air Purifier Pro V7",depth:3},{id:"控制项-2",text:"控制项",depth:4},{id:"属性-2",text:"属性",depth:4},{id:"数字实体number-2",text:"数字实体（number）",depth:4},{id:"传感器实体-2",text:"传感器实体",depth:4},{id:"开关实体-2",text:"开关实体",depth:4},{id:"air-purifier-ma2",text:"Air Purifier MA2",depth:3},{id:"控制项-3",text:"控制项",depth:4},{id:"属性-3",text:"属性",depth:4},{id:"数字实体number-3",text:"数字实体（number）",depth:4},{id:"传感器实体-3",text:"传感器实体",depth:4},{id:"开关实体-3",text:"开关实体",depth:4},{id:"air-purifier-2s",text:"Air Purifier 2S",depth:3},{id:"控制项-4",text:"控制项",depth:4},{id:"属性-4",text:"属性",depth:4},{id:"数字实体number-4",text:"数字实体（number）",depth:4},{id:"传感器实体-4",text:"传感器实体",depth:4},{id:"开关实体-4",text:"开关实体",depth:4},{id:"air-purifier-3-和-3h2019",text:"Air Purifier 3 和 3H（2019）",depth:3},{id:"控制项-5",text:"控制项",depth:4},{id:"属性-5",text:"属性",depth:4},{id:"数字实体number-5",text:"数字实体（number）",depth:4},{id:"选择实体select",text:"选择实体（select）",depth:4},{id:"传感器实体-5",text:"传感器实体",depth:4},{id:"开关实体-5",text:"开关实体",depth:4},{id:"air-purifier-pro-h-和-pro-h-eu",text:"Air Purifier Pro H 和 Pro H EU",depth:3},{id:"控制项-6",text:"控制项",depth:4},{id:"属性-6",text:"属性",depth:4},{id:"数字实体number-6",text:"数字实体（number）",depth:4},{id:"选择实体select-1",text:"选择实体（select）",depth:4},{id:"传感器实体-6",text:"传感器实体",depth:4},{id:"开关实体-6",text:"开关实体",depth:4},{id:"air-purifier-3c",text:"Air Purifier 3C",depth:3},{id:"控制项-7",text:"控制项",depth:4},{id:"数字实体number-7",text:"数字实体（number）",depth:4},{id:"传感器实体-7",text:"传感器实体",depth:4},{id:"开关实体-7",text:"开关实体",depth:4},{id:"air-purifier-za1",text:"Air Purifier ZA1",depth:3},{id:"控制项-8",text:"控制项",depth:4},{id:"属性-7",text:"属性",depth:4},{id:"数字实体number-8",text:"数字实体（number）",depth:4},{id:"传感器实体-8",text:"传感器实体",depth:4},{id:"开关实体-8",text:"开关实体",depth:4},{id:"选择实体select-2",text:"选择实体（select）",depth:4},{id:"air-purifier-v3",text:"Air Purifier V3",depth:3},{id:"控制项-9",text:"控制项",depth:4},{id:"属性-8",text:"属性",depth:4},{id:"传感器实体-9",text:"传感器实体",depth:4},{id:"开关实体-9",text:"开关实体",depth:4},{id:"air-purifier-4-和-4-pro",text:"Air Purifier 4 和 4 Pro",depth:3},{id:"控制项-10",text:"控制项",depth:4},{id:"属性-9",text:"属性",depth:4},{id:"数字实体number-9",text:"数字实体（number）",depth:4},{id:"选择实体select-3",text:"选择实体（select）",depth:4},{id:"传感器实体-10",text:"传感器实体",depth:4},{id:"开关实体-10",text:"开关实体",depth:4},{id:"air-fresh-a1",text:"Air Fresh A1",depth:3},{id:"控制项-11",text:"控制项",depth:4},{id:"二进制传感器实体",text:"二进制传感器实体",depth:4},{id:"按钮实体",text:"按钮实体",depth:4},{id:"传感器实体-11",text:"传感器实体",depth:4},{id:"开关实体-11",text:"开关实体",depth:4},{id:"新风机-va2",text:"新风机 VA2",depth:3},{id:"控制项-12",text:"控制项",depth:4},{id:"属性-10",text:"属性",depth:4},{id:"传感器实体-12",text:"传感器实体",depth:4},{id:"选择实体",text:"选择实体",depth:4},{id:"开关实体-12",text:"开关实体",depth:4},{id:"新风机-va4",text:"新风机 VA4",depth:3},{id:"控制项-13",text:"控制项",depth:4},{id:"属性-11",text:"属性",depth:4},{id:"传感器实体-13",text:"传感器实体",depth:4},{id:"选择实体-1",text:"选择实体",depth:4},{id:"开关实体-13",text:"开关实体",depth:4},{id:"新风机-t2017",text:"新风机 T2017",depth:3},{id:"控制项-14",text:"控制项",depth:4},{id:"二进制传感器实体-1",text:"二进制传感器实体",depth:4},{id:"按钮实体-1",text:"按钮实体",depth:4},{id:"选择实体-2",text:"选择实体",depth:4},{id:"传感器实体-14",text:"传感器实体",depth:4},{id:"开关实体-14",text:"开关实体",depth:4},{id:"加湿器",text:"加湿器",depth:3},{id:"控制项-15",text:"控制项",depth:4},{id:"二进制传感器实体-2",text:"二进制传感器实体",depth:4},{id:"选择实体-3",text:"选择实体",depth:4},{id:"传感器实体-15",text:"传感器实体",depth:4},{id:"开关实体-15",text:"开关实体",depth:4},{id:"加湿器-ca1",text:"加湿器 CA1",depth:3},{id:"控制项-16",text:"控制项",depth:4},{id:"二进制传感器实体-3",text:"二进制传感器实体",depth:4},{id:"选择实体-4",text:"选择实体",depth:4},{id:"传感器实体-16",text:"传感器实体",depth:4},{id:"开关实体-16",text:"开关实体",depth:4},{id:"加湿器-ca4",text:"加湿器 CA4",depth:3},{id:"控制项-17",text:"控制项",depth:4},{id:"二进制传感器实体-4",text:"二进制传感器实体",depth:4},{id:"数字实体",text:"数字实体",depth:4},{id:"选择实体-5",text:"选择实体",depth:4},{id:"传感器实体-17",text:"传感器实体",depth:4},{id:"开关实体-17",text:"开关实体",depth:4},{id:"加湿器-cb1",text:"加湿器 CB1",depth:3},{id:"控制项-18",text:"控制项",depth:4},{id:"二进制传感器实体-5",text:"二进制传感器实体",depth:4},{id:"选择实体-6",text:"选择实体",depth:4},{id:"传感器实体-18",text:"传感器实体",depth:4},{id:"开关实体-18",text:"开关实体",depth:4},{id:"加湿器-jsqjsq1-和-mjjsq",text:"加湿器 JSQ、JSQ1 和 MJJSQ",depth:3},{id:"控制项-19",text:"控制项",depth:4},{id:"二进制传感器实体-6",text:"二进制传感器实体",depth:4},{id:"传感器实体-19",text:"传感器实体",depth:4},{id:"开关实体-19",text:"开关实体",depth:4},{id:"落地扇-1x",text:"落地扇 1X",depth:3},{id:"控制项-20",text:"控制项",depth:4},{id:"数字实体-1",text:"数字实体",depth:4},{id:"开关实体-20",text:"开关实体",depth:4},{id:"落地扇",text:"落地扇",depth:3},{id:"控制项-21",text:"控制项",depth:4},{id:"数字实体-2",text:"数字实体",depth:4},{id:"选择实体-7",text:"选择实体",depth:4},{id:"开关实体-21",text:"开关实体",depth:4},{id:"直流落地扇",text:"直流落地扇",depth:3},{id:"控制项-22",text:"控制项",depth:4},{id:"数字实体-3",text:"数字实体",depth:4},{id:"选择实体-8",text:"选择实体",depth:4},{id:"传感器实体-20",text:"传感器实体",depth:4},{id:"开关实体-22",text:"开关实体",depth:4},{id:"落地扇-1c",text:"落地扇 1C",depth:3},{id:"控制项-23",text:"控制项",depth:4},{id:"数字实体-4",text:"数字实体",depth:4},{id:"开关实体-23",text:"开关实体",depth:4},{id:"塔扇落地扇-2落地扇-2-pro落地扇-pro",text:"塔扇/落地扇 2/落地扇 2 Pro/落地扇 Pro",depth:3},{id:"控制项-24",text:"控制项",depth:4},{id:"数字实体-5",text:"数字实体",depth:4},{id:"开关实体-24",text:"开关实体",depth:4},{id:"落地扇-3",text:"落地扇 3",depth:3},{id:"控制项-25",text:"控制项",depth:4},{id:"二进制传感器实体-7",text:"二进制传感器实体",depth:4},{id:"数字实体-6",text:"数字实体",depth:4},{id:"传感器实体-21",text:"传感器实体",depth:4},{id:"开关实体-25",text:"开关实体",depth:4},{id:"动作",text:"动作",depth:3},{id:"小米空气质量检测仪",text:"小米空气质量检测仪",depth:2},{id:"小米红外遥控器",text:"小米红外遥控器",depth:2},{id:"配置遥控器",text:"配置遥控器",depth:3},{id:"创建可复用的命令",text:"创建可复用的命令",depth:3},{id:"从仪表盘发送命令",text:"从仪表盘发送命令",depth:3},{id:"命令格式",text:"命令格式",depth:3},{id:"raw-命令",text:"Raw 命令",depth:4},{id:"pronto-hex-码",text:"Pronto hex 码",depth:4},{id:"可用动作",text:"可用动作",depth:3},{id:"remotesend_command",text:"`remote.send_command`",depth:4},{id:"小米扫地机器人",text:"小米扫地机器人",depth:2},{id:"动作-1",text:"动作",depth:3},{id:"按钮实体-2",text:"按钮实体",depth:3},{id:"传感器实体-22",text:"传感器实体",depth:3},{id:"二进制传感器实体-8",text:"二进制传感器实体",depth:3},{id:"属性-12",text:"属性",depth:3},{id:"清扫特定房间",text:"清扫特定房间",depth:3},{id:"重置维护时长",text:"重置维护时长",depth:3},{id:"获取区域清扫坐标",text:"获取区域清扫坐标",depth:3},{id:"使用-flolevacandroid",text:"使用 FloleVac（Android）",depth:4},{id:"使用-roborock-control-center需要-valetudo-固件",text:"使用 RoboRock Control Center（需要 Valetudo 固件）",depth:4},{id:"获取房间编号",text:"获取房间编号",depth:3},{id:"小米飞利浦灯具",text:"小米飞利浦灯具",depth:2},{id:"功能",text:"功能",depth:3},{id:"飞利浦-led-球泡灯飞利浦智睿-led-蜡烛灯和飞利浦智睿筒灯",text:"飞利浦 LED 球泡灯、飞利浦智睿 LED 蜡烛灯和飞利浦智睿筒灯",depth:4},{id:"飞利浦-led-吸顶灯",text:"飞利浦 LED 吸顶灯",depth:4},{id:"飞利浦智睿护眼灯-2",text:"飞利浦智睿护眼灯 2",depth:4},{id:"飞利浦智睿台灯",text:"飞利浦智睿台灯",depth:4},{id:"飞利浦月光床头灯",text:"飞利浦月光床头灯",depth:4},{id:"动作-2",text:"动作",depth:3},{id:"小米智能-wi-fi-插座和智能插线板",text:"小米智能 Wi-Fi 插座和智能插线板",depth:2},{id:"功能-1",text:"功能",depth:3},{id:"小米智能-wi-fi-插座",text:"小米智能 Wi-Fi 插座",depth:4},{id:"小米创米插头-v1",text:"小米创米插头 V1",depth:4},{id:"小米智能插线板",text:"小米智能插线板",depth:4},{id:"小米空调伴侣-v3",text:"小米空调伴侣 V3",depth:4},{id:"动作-3",text:"动作",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"获取访问令牌",text:"获取访问令牌",depth:2},{id:"xiaomi-cloud-tokens-extractor",text:"Xiaomi Cloud Tokens Extractor",depth:3},{id:"使用小米家庭获取网关访问令牌",text:"使用小米家庭获取网关访问令牌",depth:3},{id:"使用-get-mi-home-devices-token-应用获取访问令牌",text:"使用 Get Mi Home Devices Token 应用获取访问令牌",depth:3},{id:"其他获取访问令牌的方法",text:"其他获取访问令牌的方法",depth:3},{id:"android未-root",text:"Android（未 root）",depth:4},{id:"linux-和已-root-的-android",text:"Linux 和已 root 的 Android",depth:4},{id:"ios",text:"iOS",depth:4},{id:"bluestacks",text:"Bluestacks",depth:4},{id:"miio-命令行工具",text:"Miio 命令行工具",depth:4}],title:"Xiaomi Home",headingTitle:"Xiaomi Home",frontmatter:{title:"Xiaomi Home",ha_release:.51,ha_domain:"xiaomi_miio",ha_integration_type:"hub",ha_category:["Smart home hubs","Air purifiers & humidifiers","Cleaning"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@rytilahti","@syssi","@starkillerOG"],ha_platforms:["air_quality","alarm_control_panel","binary_sensor","button","device_tracker","diagnostics","fan","humidifier","light","number","remote","select","sensor","switch","vacuum"],description:"有关如何在 Home Assistant 中使用 Xiaomi Home 集成接入小米设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何在 Home Assistant 中使用 Xiaomi Home 集成接入小米设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:h})}}]);