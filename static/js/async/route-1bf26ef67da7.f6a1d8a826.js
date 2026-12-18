"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["1ep"],{aKP(s,e,n){n.N(e);var r=n.r("X1"),i=n.r("l"),l=n.r("A");function d(s){let e={a:"a",abbr:"abbr",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"renault",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#renault",children:"#"}),"Renault"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Renault"})," 集成 集成通过 ",(0,r.jsx)(e.strong,{children:"My Renault"})," 云服务将您的 Renault、Dacia 或 Alpine 车辆连接到 Home Assistant。它使用与您手机上 My Renault 应用相同的账户。"]}),`
`,(0,r.jsx)(e.p,{children:"例如，您可以："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"在仪表盘上查看您车辆的电池电量、续航里程、充电状态和里程数。"}),`
`,(0,r.jsx)(e.li,{children:"在充电完成时收到通知。"}),`
`,(0,r.jsx)(e.li,{children:"在早上出门前预热或预冷车厢。"}),`
`,(0,r.jsx)(e.li,{children:"根据您的能源价格开始或停止充电，或设置电池充电限制。"}),`
`,(0,r.jsx)(e.li,{children:"追踪您车辆的位置。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"支持的设备",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,r.jsx)(e.p,{children:"该集成适用于已关联到 My Renault 账户的车辆。可用功能取决于车辆型号，某些功能需要订阅。以下型号已知可以正常工作："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Renault"}),"：4 E-Tech、5 E-Tech、Arkana E-Tech、Austral、Captur II、Clio V、Espace VI、Master E-Tech、Megane IV、Megane E-Tech、Rafale、Scenic E-Tech、Symbioz、Twingo III Z.E.、Zoe"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Dacia"}),"：Bigster、Duster III、Sandero III、Spring"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Alpine"}),"：A290"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"其他已关联到 My Renault 账户的型号也可能正常工作。在这种情况下，集成会使用一组默认功能，并向日志写入一条消息。"}),`
`,(0,r.jsxs)(e.h2,{id:"前提条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"一个已关联您车辆的 My Renault 账户。如果您能在 My Renault 应用中看到您的车辆，集成就可以访问它。"}),`
`,(0,r.jsx)(e.li,{children:"您用于登录 My Renault 应用的电子邮件地址和密码。"}),`
`,(0,r.jsx)(e.li,{children:"如果您的 My Renault 账户开启了双因素认证，则需要能够访问接收验证码的电子邮箱收件箱。"}),`
`,(0,r.jsxs)(e.li,{children:["对于远程控制功能，例如启动空调或充电，您的车辆可能需要有效的订阅，例如 ",(0,r.jsx)(e.em,{children:"Pack EV Remote Control"})," 或 ",(0,r.jsx)(e.em,{children:"Pack Smart Navigation"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 Renault hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=renault",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=renault",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"Renault"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"如果您的 My Renault 账户开启了双因素认证，Home Assistant 会在您输入密码后要求输入验证码："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsx)(e.li,{children:"如果注册了多个用于双因素认证的电子邮件地址，请选择要发送验证码的地址。"}),`
`,(0,r.jsxs)(e.li,{children:["输入 Renault 发送到该地址的",(0,r.jsx)(e.strong,{children:"验证码"}),"。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"Home Assistant 随后会记住该设备，因此您无需在每次 Home Assistant 启动时都输入新的验证码。"}),`
`,(0,r.jsx)(e.p,{children:"如果您的电子邮件地址关联了多个 Kamereon 账户，Home Assistant 会要求您选择车辆所属的账户。如果只有一个账户，则会自动选择该账户。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Locale"})}),"：您的国家/地区代码，例如 ",(0,r.jsx)(e.code,{children:"fr_FR"})," 或 ",(0,r.jsx)(e.code,{children:"en_GB"}),"。请选择您的 My Renault 账户注册所在的国家/地区。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Email"})}),"：您用于登录 My Renault 应用的电子邮件地址。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Password"})}),"：您用于登录 My Renault 应用的密码。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Verification code"})}),"：发送到您电子邮箱的验证码。仅当您的 My Renault 账户开启了双因素认证时才会要求输入。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Account ID"})}),"：与您的车辆关联的 Kamereon 账户 ID。仅当您的电子邮件地址关联了多个账户时才会要求输入。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["集成条目以您脱敏后的电子邮件地址命名，例如 ",(0,r.jsx)(e.code,{children:"e***@example.com"}),"。关联到该账户的每辆车都会作为一个设备添加，以其车牌号命名。"]}),`
`,(0,r.jsxs)(e.p,{children:["要稍后更改区域设置、电子邮件地址或密码，请转到 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"，选择 ",(0,r.jsx)(e.strong,{children:"Renault"}),"，然后选择条目旁边的三个点 [mdi:dots-vertical] 菜单，并选择 ",(0,r.jsx)(e.strong,{children:"重新配置"}),"。您必须选择相同的 Kamereon 账户。如果开启了双因素认证，Home Assistant 可能会要求输入新的验证码。"]}),`
`,(0,r.jsxs)(e.h2,{id:"支持的功能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Renault"})," 集成提供以下实体。您的车辆可用的实体取决于其型号、是纯电动、混合动力还是燃油车，以及您的订阅。集成只会为您的车辆支持的功能创建实体。"]}),`
`,(0,r.jsxs)(e.p,{children:["在设备页面上，",(0,r.jsx)(e.strong,{children:"最低充电电量"}),"和",(0,r.jsx)(e.strong,{children:"目标充电电量"}),"数字以及",(0,r.jsx)(e.strong,{children:"充电模式"}),"选择器显示在",(0,r.jsx)(e.strong,{children:"配置"}),"下方。",(0,r.jsx)(e.strong,{children:"充电模式"}),"、",(0,r.jsx)(e.strong,{children:"HVAC SoC 阈值"}),"、",(0,r.jsx)(e.strong,{children:"上次电池活动"}),"、",(0,r.jsx)(e.strong,{children:"上次 HVAC 活动"}),"、",(0,r.jsx)(e.strong,{children:"上次位置活动"}),"和",(0,r.jsx)(e.strong,{children:"远程启动发动机代码"}),"传感器显示在",(0,r.jsx)(e.strong,{children:"诊断"}),"下方。"]}),`
`,(0,r.jsxs)(e.h3,{id:"二进制传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"充电中"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：车辆是否正在充电"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用于"}),"：纯电动和插电式混合动力车辆"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"插头"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：充电线缆是否已插入"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用于"}),"：纯电动和插电式混合动力车辆"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"HVAC"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：空调是否正在运行"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"锁"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：车辆是已上锁还是已解锁"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"驾驶员车门"}),"、",(0,r.jsx)(e.strong,{children:"乘客车门"}),"、",(0,r.jsx)(e.strong,{children:"左后车门"}),"、",(0,r.jsx)(e.strong,{children:"右后车门"}),"和",(0,r.jsx)(e.strong,{children:"后备箱"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：每个车门或后备箱是否打开"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"按钮",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"启动空调"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：以 21°C 启动空调"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"备注"}),"：要使用其他温度或启动时间，请使用 ",(0,r.jsx)(e.a,{href:"/home-assistant/actions/renault.ac_start/index.html",children:"Start A/C"})," 动作"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"开始充电"}),"和",(0,r.jsx)(e.strong,{children:"停止充电"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：开始或停止充电"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用于"}),"：纯电动和插电式混合动力车辆"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"闪烁车灯"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：闪烁车辆的车灯，例如用于在停车场找到车辆"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"鸣笛"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：鸣响车辆的喇叭"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"设备追踪器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备追踪器",children:"#"}),"设备追踪器"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"位置"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：车辆最后已知的 GPS 位置"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"数字",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字",children:"#"}),"数字"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"最低充电电量"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：车辆保持的最低电池充电电量，范围为 15% 到 45%，步长为 5%"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用于"}),"：支持充电限制的纯电动和插电式混合动力车辆"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"目标充电电量"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：停止充电时的电池充电电量，范围为 55% 到 100%，步长为 5%"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用于"}),"：支持充电限制的纯电动和插电式混合动力车辆"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"备注"}),"：例如，80% 的目标有助于长期保持电池健康"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"选择器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择器",children:"#"}),"选择器"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"充电模式"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：车辆插入充电线后的充电方式"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"选项"}),"：Always、Always charging、Schedule mode、Scheduled"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用于"}),"：纯电动和插电式混合动力车辆"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"电池"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：电池充电电量"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用于"}),"：纯电动和插电式混合动力车辆"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"电池续航"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：预估的电动续航里程"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用于"}),"：纯电动和插电式混合动力车辆"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"电池可用能量"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：电池中可用的能量"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用于"}),"：纯电动和插电式混合动力车辆"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"电池温度"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：电池的温度"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用于"}),"：纯电动和插电式混合动力车辆"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"充电状态"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：充电状态，例如 ",(0,r.jsx)(e.strong,{children:"Not charging"}),"、",(0,r.jsx)(e.strong,{children:"Waiting for planned charge"}),"、",(0,r.jsx)(e.strong,{children:"Charging"})," 或 ",(0,r.jsx)(e.strong,{children:"Charge ended"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用于"}),"：纯电动和插电式混合动力车辆"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"充电模式"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：车辆中设置的充电模式：",(0,r.jsx)(e.strong,{children:"Always"}),"、",(0,r.jsx)(e.strong,{children:"Delayed"}),"、",(0,r.jsx)(e.strong,{children:"Delegated"})," 或 ",(0,r.jsx)(e.strong,{children:"Scheduled"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用于"}),"：纯电动和插电式混合动力车辆"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"充电功率"}),"或",(0,r.jsx)(e.strong,{children:"允许的充电功率"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：当前充电功率，或车辆接受的最大功率，取决于型号"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用于"}),"：纯电动和插电式混合动力车辆"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"充电剩余时间"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：充电完成前的剩余时间"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用于"}),"：纯电动和插电式混合动力车辆"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"插头状态"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：充电插头的状态，例如 ",(0,r.jsx)(e.strong,{children:"Unplugged"})," 或 ",(0,r.jsx)(e.strong,{children:"Plugged in"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用于"}),"：纯电动和插电式混合动力车辆"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"燃油续航"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：预估的燃油续航里程"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用于"}),"：燃油车和混合动力车辆"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"燃油量"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：油箱中的燃油量"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用于"}),"：燃油车和混合动力车辆"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"里程数"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：车辆行驶的总距离"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"车外温度"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：车辆外部的温度"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"车内温度"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：车辆内部的温度。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"备注"}),"：仅在车辆发送数据时更新，例如行程结束时，因此车辆停放时该值可能已过时。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"HVAC SoC 阈值"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：远程启动空调所需的最低电池 ",(0,r.jsx)(e.abbr,{title:"state of charge",children:"SoC"}),"（百分比）"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"左前胎压"}),"、",(0,r.jsx)(e.strong,{children:"右前胎压"}),"、",(0,r.jsx)(e.strong,{children:"左后胎压"}),"和",(0,r.jsx)(e.strong,{children:"右后胎压"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：每个轮胎的胎压"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"远程启动发动机"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：上次远程启动发动机的状态"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"上次电池活动"}),"、",(0,r.jsx)(e.strong,{children:"上次 HVAC 活动"}),"和",(0,r.jsx)(e.strong,{children:"上次位置活动"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：车辆上次报告电池、空调或位置数据的时间"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"备注"}),"：这些实体",(0,r.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"})]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"远程启动发动机代码"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：上次远程启动发动机的代码"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"备注"}),"：此实体默认禁用"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"动作列表",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"renault-自动化示例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#renault-自动化示例",children:"#"}),"Renault 自动化示例"]}),`
`,(0,r.jsx)(e.p,{children:`Renault 集成让您可以在自动化中对车辆的状态做出反应并控制车辆。
以下是一些帮助您入门的示例。`}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,r.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,r.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,r.jsx)(e.kbd,{children:"Cmd"}),"+",(0,r.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,r.jsxs)(e.h3,{id:"自动化充电完成时收到通知",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化充电完成时收到通知",children:"#"}),"自动化：充电完成时收到通知"]}),`
`,(0,r.jsx)(e.p,{children:"当您的车辆完成充电时，向您的手机发送通知。请将示例中的实体 ID 替换为您车辆和手机的实体 ID。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"触发器"}),`：状态改变
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"目标"}),"：您车辆的",(0,r.jsx)(e.strong,{children:"充电状态"}),"传感器"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"到"}),"：Charge ended"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"目标"}),"：My Device（",(0,r.jsx)(e.code,{children:"notify.my_device"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"充电完成时发送通知的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify when the car has finished charging"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.reg_number_charge_state"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "charge_ended"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "Your car has finished charging."'})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"自动化工作日早晨预热车厢",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化工作日早晨预热车厢",children:"#"}),"自动化：工作日早晨预热车厢"]}),`
`,(0,r.jsx)(e.p,{children:"在工作日早上 7:30 以 19°C 启动空调，以便您离开时车厢保持舒适。要查找 YAML 示例所需的车辆 ID，请先在 UI 编辑器中选择车辆，然后切换到 YAML 模式。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"触发器"}),`：时间
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"在时间"}),"：",(0,r.jsx)(e.code,{children:"07:30:00"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"星期几"}),"：星期一、星期二、星期三、星期四和星期五"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：Renault: Start A/C
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"车辆"}),"：",(0,r.jsx)(e.code,{children:"abcde1234567890abcde1234567890ab"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"温度"}),"：",(0,r.jsx)(e.code,{children:"19"}),"°C"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"工作日早晨预热车厢的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Pre-heat the car on weekday mornings"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "07:30:00"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      weekday:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - mon"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - tue"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - wed"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - thu"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - fri"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: renault.ac_start"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        vehicle: abcde1234567890abcde1234567890ab"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        temperature: 19"})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"数据更新",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Renault"})," 集成通过 轮询 Renault 服务器获取数据。车辆数据分为多个组，例如电池、位置和空调。集成平均每分钟发出一个请求，因此每个值大约每 N 分钟更新一次，其中 N 是您所有车辆的数据组总数。例如，如果您的车辆支持 6 个组，则每个值每 6 分钟更新一次。如果同一账户下有 2 辆这样的车辆，则每个值每 12 分钟更新一次。"]}),`
`,(0,r.jsx)(e.p,{children:"这使集成保持在 Renault 服务器的请求限制之内。如果服务器仍然报告请求过多，集成会暂停更新 15 分钟，并继续显示最后已知的值。"}),`
`,(0,r.jsx)(e.p,{children:"集成还会每小时检查一次 My Renault 账户中的车辆列表。新车辆会自动添加，而您从账户中移除的车辆也会从 Home Assistant 中移除。"}),`
`,(0,r.jsx)(e.p,{children:"当您更改充电限制时，Home Assistant 会在 Renault 服务器确认之前立即显示新值。"}),`
`,(0,r.jsxs)(e.h2,{id:"已知限制",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"该集成依赖于 Renault 服务器和互联网连接。它无法直接连接到车辆。"}),`
`,(0,r.jsxs)(e.li,{children:["某些功能需要订阅，例如 ",(0,r.jsx)(e.em,{children:"Pack EV Remote Control"})," 或 ",(0,r.jsx)(e.em,{children:"Pack Smart Navigation"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"并非所有型号都提供所有功能。例如，许多新车型不提供喇叭、车灯和胎压功能，某些纯电动车辆无法远程停止充电。"}),`
`,(0,r.jsx)(e.li,{children:"双因素认证仅支持通过电子邮件发送的验证码。"}),`
`,(0,r.jsx)(e.li,{children:"添加到 My Renault 账户的车辆可能需要长达一小时才会出现在 Home Assistant 中。"}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"启动空调"}),"按钮始终使用 21°C。要使用其他温度，请使用 ",(0,r.jsx)(e.a,{href:"/home-assistant/actions/renault.ac_start/index.html",children:"Start A/C"})," 动作。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"故障排除",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"Home Assistant 要求您重新登录"}),`
`,(0,r.jsxs)(e.h3,{id:"症状home-assistant-要求您重新认证-renault-集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状home-assistant-要求您重新认证-renault-集成",children:"#"}),"症状：Home Assistant 要求您重新认证 Renault 集成"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Renault"})," 显示在",(0,r.jsx)(e.strong,{children:"设置"})," > ",(0,r.jsx)(e.strong,{children:"设备与服务"}),"中的",(0,r.jsx)(e.strong,{children:"需要注意"}),"下方。某个动作、按钮、数字或选择器也可能显示 ",(0,r.jsx)(e.strong,{children:"The Renault login has expired, re-authenticate the Renault integration"}),"，或者集成可能设置失败并显示 ",(0,r.jsx)(e.strong,{children:"Failed to log in to the Renault servers, re-authenticate the Renault integration"}),"。"]}),`
`,(0,r.jsxs)(e.h4,{id:"描述",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,r.jsx)(e.p,{children:"Renault 服务器不再接受存储的登录信息。例如，登录已过期、您在 My Renault 应用中更改了密码，或者您的账户开启了双因素认证。"}),`
`,(0,r.jsxs)(e.h4,{id:"解决方法",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["转到 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"需要注意"}),"下方，在 ",(0,r.jsx)(e.strong,{children:"Renault"})," 卡片上选择",(0,r.jsx)(e.strong,{children:"重新配置"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"输入您的密码。"}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 要求，请选择要发送验证码的电子邮件地址，然后输入 Renault 发送给您的",(0,r.jsx)(e.strong,{children:"验证码"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"集成不断重试设置"}),`
`,(0,r.jsxs)(e.h3,{id:"症状集成设置失败并重试",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状集成设置失败并重试",children:"#"}),"症状：集成设置失败并重试"]}),`
`,(0,r.jsxs)(e.p,{children:["Renault 集成显示设置失败并自动重试，并显示诸如 ",(0,r.jsx)(e.strong,{children:"Failed to connect to the Renault servers"})," 或 ",(0,r.jsx)(e.strong,{children:"Failed to retrieve vehicle details from the Renault servers"})," 之类的消息。"]}),`
`,(0,r.jsxs)(e.h4,{id:"描述-1",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,r.jsx)(e.p,{children:"Home Assistant 无法访问 Renault 服务器，或者服务器无法返回您车辆的详细信息。这可能发生在 Renault 服务器维护期间。"}),`
`,(0,r.jsxs)(e.h4,{id:"解决方法-1",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsx)(e.li,{children:"检查您的车辆是否显示在官方 My Renault 应用中。"}),`
`,(0,r.jsx)(e.li,{children:"如果应用也有问题，请等待 Renault 服务器恢复可用。集成会自动重试。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"验证码不被接受"}),`
`,(0,r.jsxs)(e.h3,{id:"症状设置或重新认证期间双因素认证失败",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设置或重新认证期间双因素认证失败",children:"#"}),"症状：设置或重新认证期间双因素认证失败"]}),`
`,(0,r.jsxs)(e.p,{children:["在设置或重新认证集成时，Home Assistant 显示 ",(0,r.jsx)(e.strong,{children:"Invalid verification code"}),"，或者设置因错误而停止。"]}),`
`,(0,r.jsxs)(e.h4,{id:"描述-2",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,r.jsx)(e.p,{children:"验证码错误或已过期，或者 Renault 无法向您的账户发送验证码。"}),`
`,(0,r.jsxs)(e.h4,{id:"解决方法-2",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 显示 ",(0,r.jsx)(e.strong,{children:"Invalid verification code"}),"，请检查 Renault 最新一封电子邮件中的验证码并重新输入。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果设置因 ",(0,r.jsx)(e.strong,{children:"Failed to connect"})," 或 ",(0,r.jsx)(e.strong,{children:"Unexpected error"})," 而停止，请重新开始设置或重新认证。Renault 会发送新的验证码。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 显示 ",(0,r.jsx)(e.strong,{children:"No email address is registered for two-factor authentication on your Renault account"}),"，请在您的 My Renault 账户设置中为双因素认证添加一个电子邮件地址。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"设置期间未找到 Kamereon 账户"}),`
`,(0,r.jsxs)(e.h3,{id:"症状设置显示-unable-to-find-kamereon-account",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设置显示-unable-to-find-kamereon-account",children:"#"}),"症状：设置显示 Unable to find Kamereon account"]}),`
`,(0,r.jsxs)(e.p,{children:["在设置集成时，Home Assistant 显示 ",(0,r.jsx)(e.strong,{children:"Unable to find Kamereon account"}),"。"]}),`
`,(0,r.jsxs)(e.h4,{id:"描述-3",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-3",children:"#"}),"描述"]}),`
`,(0,r.jsx)(e.p,{children:"与您的电子邮件地址关联的所有账户中，没有账户拥有详细信息完整的车辆。这可能发生在车辆刚刚添加到您的 My Renault 账户时，或者 Renault 服务器出现问题时。"}),`
`,(0,r.jsxs)(e.h4,{id:"解决方法-3",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-3",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsx)(e.li,{children:"检查您的车辆是否显示在官方 My Renault 应用中。"}),`
`,(0,r.jsx)(e.li,{children:"稍等片刻，然后再次尝试设置。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"账户访问被拒绝"}),`
`,(0,r.jsxs)(e.h3,{id:"症状设置失败因为对-kamereon-账户的访问被拒绝",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设置失败因为对-kamereon-账户的访问被拒绝",children:"#"}),"症状：设置失败，因为对 Kamereon 账户的访问被拒绝"]}),`
`,(0,r.jsx)(e.p,{children:"Renault 集成设置失败，并显示 Renault 服务器拒绝访问 Kamereon 账户的消息。"}),`
`,(0,r.jsxs)(e.h4,{id:"描述-4",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-4",children:"#"}),"描述"]}),`
`,(0,r.jsx)(e.p,{children:"Renault 服务器拒绝访问存储在 Home Assistant 中的 Kamereon 账户。Home Assistant 不会自动重试。"}),`
`,(0,r.jsxs)(e.h4,{id:"解决方法-4",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-4",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsx)(e.li,{children:"检查您的车辆是否显示在官方 My Renault 应用中。"}),`
`,(0,r.jsxs)(e.li,{children:["转到 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"，选择 ",(0,r.jsx)(e.strong,{children:"Renault"}),"，然后选择条目旁边的三个点 [mdi:dots-vertical] 菜单，并选择",(0,r.jsx)(e.strong,{children:"重新配置"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"如果您需要使用另一个 Kamereon 账户，请移除该集成，然后使用该账户重新添加。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"Renault 账户已不存在"}),`
`,(0,r.jsxs)(e.h3,{id:"症状修复提示-renault-账户已不存在",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状修复提示-renault-账户已不存在",children:"#"}),"症状：修复提示 Renault 账户已不存在"]}),`
`,(0,r.jsx)(e.p,{children:"Home Assistant 显示一个修复项，提示您的 Renault 账户已不存在。"}),`
`,(0,r.jsxs)(e.h4,{id:"描述-5",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-5",children:"#"}),"描述"]}),`
`,(0,r.jsx)(e.p,{children:"存储在 Home Assistant 中的 Kamereon 账户不再与您的车辆关联，例如在 Renault 将它们转移到新账户之后。"}),`
`,(0,r.jsxs)(e.h4,{id:"解决方法-5",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-5",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["转到 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/repairs/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/repairs.svg",alt:"Open 设置 > 系统 > 修复 in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"选择 Renault 修复项，并按照步骤选择新账户。"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"如果您已经通过新的 Renault 条目重新添加了车辆，修复项会要求您改为删除旧账户的条目。如果您的登录信息不再有效，Home Assistant 会先要求您重新认证。"}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"某些实体或按钮缺失"}),`
`,(0,r.jsxs)(e.h3,{id:"症状您车辆的实体比本页列出的少",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状您车辆的实体比本页列出的少",children:"#"}),"症状：您车辆的实体比本页列出的少"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"#supported-functionality",children:"支持的功能"}),"下列出的某些实体或按钮没有出现在您的车辆上。"]}),`
`,(0,r.jsxs)(e.h4,{id:"描述-6",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-6",children:"#"}),"描述"]}),`
`,(0,r.jsxs)(e.p,{children:["集成只会为您的车辆型号和订阅所支持的功能创建实体。当 Renault 服务器报告某功能不受支持或访问被拒绝时，集成会跳过该功能并向日志写入一条消息。某些实体也默认禁用，还有一些显示在设备页面的",(0,r.jsx)(e.strong,{children:"配置"}),"或",(0,r.jsx)(e.strong,{children:"诊断"}),"下方，而不是与其他实体一起显示。"]}),`
`,(0,r.jsxs)(e.h4,{id:"解决方法-6",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-6",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsx)(e.li,{children:"检查该功能在 My Renault 应用中是否对您的车辆可用。"}),`
`,(0,r.jsx)(e.li,{children:"在 My Renault 应用中检查您的订阅。"}),`
`,(0,r.jsxs)(e.li,{children:["要启用已禁用的实体，请转到 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"，选择 ",(0,r.jsx)(e.strong,{children:"Renault"}),"，选择您的车辆，然后选择 ",(0,r.jsx)(e.strong,{children:"+N 个已禁用的实体"}),"。选择该实体，选择齿轮图标 [mdi:cog-outline]，开启",(0,r.jsx)(e.strong,{children:"已启用"}),"，然后选择",(0,r.jsx)(e.strong,{children:"更新"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"动作或按钮失败"}),`
`,(0,r.jsxs)(e.h3,{id:"症状动作或按钮显示错误",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状动作或按钮显示错误",children:"#"}),"症状：动作或按钮显示错误"]}),`
`,(0,r.jsxs)(e.p,{children:["当您使用动作、按钮、数字或选择器时，Home Assistant 显示 ",(0,r.jsx)(e.strong,{children:"An unknown error occurred while communicating with the Renault servers"}),"。"]}),`
`,(0,r.jsxs)(e.h4,{id:"描述-7",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-7",children:"#"}),"描述"]}),`
`,(0,r.jsxs)(e.p,{children:["Renault 服务器拒绝了该命令。这通常发生在该功能对您的车辆型号或订阅不可用时，或者无法连接到车辆时。Renault 服务器返回的错误（例如 ",(0,r.jsx)(e.code,{children:"err.func.wired.forbidden"}),"）可在",(0,r.jsx)(e.a,{href:"#reporting-an-issue",children:"调试日志"}),"中查看。"]}),`
`,(0,r.jsxs)(e.p,{children:["如果错误提示 Renault 登录已过期，Home Assistant 会要求您重新认证。请参阅 ",(0,r.jsx)(e.a,{href:"#symptom-home-assistant-asks-you-to-reauthenticate-the-renault-integration",children:"Home Assistant 要求您重新认证 Renault 集成"}),"。"]}),`
`,(0,r.jsx)(e.p,{children:"当您更改充电限制时，也可能会收到电池电量（state of charge）数据当前不可用的错误。请等待下一次数据更新，然后重试。"}),`
`,(0,r.jsxs)(e.h4,{id:"解决方法-7",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-7",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsx)(e.li,{children:"在 My Renault 应用中尝试相同的命令。"}),`
`,(0,r.jsx)(e.li,{children:"如果在应用中有效但在 Home Assistant 中无效，请按照下述方式报告问题。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"新车辆未出现"}),`
`,(0,r.jsxs)(e.h3,{id:"症状您添加到账户的车辆缺失",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状您添加到账户的车辆缺失",children:"#"}),"症状：您添加到账户的车辆缺失"]}),`
`,(0,r.jsx)(e.p,{children:"您已将车辆添加到 My Renault 账户，但它没有出现在 Home Assistant 中。"}),`
`,(0,r.jsxs)(e.h4,{id:"描述-8",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-8",children:"#"}),"描述"]}),`
`,(0,r.jsx)(e.p,{children:"集成每小时检查一次车辆列表。在 Renault 服务器上详细信息不完整的车辆会被跳过，直到其详细信息可用为止。"}),`
`,(0,r.jsxs)(e.h4,{id:"解决方法-8",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-8",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsx)(e.li,{children:"等待最多一小时以进行下一次检查。"}),`
`,(0,r.jsxs)(e.li,{children:["要立即检查，请转到 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})})," 并选择 ",(0,r.jsx)(e.strong,{children:"Renault"}),"。然后选择条目旁边的三个点 [mdi:dots-vertical] 菜单，并选择",(0,r.jsx)(e.strong,{children:"重新加载"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"检查该车辆是否显示在官方 My Renault 应用中。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"报告问题",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#报告问题",children:"#"}),"报告问题"]}),`
`,(0,r.jsx)(e.p,{children:"报告问题时，请包含调试日志和诊断数据："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["为 Renault 集成开启",(0,r.jsx)(e.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#debug-logs-and-diagnostics",children:"调试日志记录"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"重新加载集成，并等待问题再次出现。"}),`
`,(0,r.jsx)(e.li,{children:"关闭调试日志记录。调试日志文件会自动下载。"}),`
`,(0,r.jsxs)(e.li,{children:["下载该集成或车辆的",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/diagnostics/index.html",children:"诊断"}),"数据。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"移除集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。无需额外步骤。"}),`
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
`]}),`
`,(0,r.jsxs)(e.h3,{id:"移除您不再拥有的车辆",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除您不再拥有的车辆",children:"#"}),"移除您不再拥有的车辆"]}),`
`,(0,r.jsx)(e.p,{children:"当您从 My Renault 账户中移除车辆时，Home Assistant 会在下一次每小时检查时或您重新加载集成时自动将其移除。"}),`
`,(0,r.jsx)(e.p,{children:"如果您从账户中移除了所有车辆，Home Assistant 会保留它们，因为空列表通常意味着 Renault 服务器出现问题。在这种情况下，请移除 Renault 集成。"})]})}function h(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(d,{...s})}):d(s)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Frenault.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"按钮",text:"按钮",depth:3},{id:"设备追踪器",text:"设备追踪器",depth:3},{id:"数字",text:"数字",depth:3},{id:"选择器",text:"选择器",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"renault-自动化示例",text:"Renault 自动化示例",depth:2},{id:"自动化充电完成时收到通知",text:"自动化：充电完成时收到通知",depth:3},{id:"自动化工作日早晨预热车厢",text:"自动化：工作日早晨预热车厢",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"症状home-assistant-要求您重新认证-renault-集成",text:"症状：Home Assistant 要求您重新认证 Renault 集成",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"症状集成设置失败并重试",text:"症状：集成设置失败并重试",depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"症状设置或重新认证期间双因素认证失败",text:"症状：设置或重新认证期间双因素认证失败",depth:3},{id:"描述-2",text:"描述",depth:4},{id:"解决方法-2",text:"解决方法",depth:4},{id:"症状设置显示-unable-to-find-kamereon-account",text:"症状：设置显示 Unable to find Kamereon account",depth:3},{id:"描述-3",text:"描述",depth:4},{id:"解决方法-3",text:"解决方法",depth:4},{id:"症状设置失败因为对-kamereon-账户的访问被拒绝",text:"症状：设置失败，因为对 Kamereon 账户的访问被拒绝",depth:3},{id:"描述-4",text:"描述",depth:4},{id:"解决方法-4",text:"解决方法",depth:4},{id:"症状修复提示-renault-账户已不存在",text:"症状：修复提示 Renault 账户已不存在",depth:3},{id:"描述-5",text:"描述",depth:4},{id:"解决方法-5",text:"解决方法",depth:4},{id:"症状您车辆的实体比本页列出的少",text:"症状：您车辆的实体比本页列出的少",depth:3},{id:"描述-6",text:"描述",depth:4},{id:"解决方法-6",text:"解决方法",depth:4},{id:"症状动作或按钮显示错误",text:"症状：动作或按钮显示错误",depth:3},{id:"描述-7",text:"描述",depth:4},{id:"解决方法-7",text:"解决方法",depth:4},{id:"症状您添加到账户的车辆缺失",text:"症状：您添加到账户的车辆缺失",depth:3},{id:"描述-8",text:"描述",depth:4},{id:"解决方法-8",text:"解决方法",depth:4},{id:"报告问题",text:"报告问题",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3},{id:"移除您不再拥有的车辆",text:"移除您不再拥有的车辆",depth:3}],title:"Renault",headingTitle:"Renault",frontmatter:{title:"Renault",ha_release:2021.8,ha_domain:"renault",ha_integration_type:"hub",ha_category:["Cars & EVs"],ha_iot_class:"Cloud Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@epenet"],ha_platforms:["binary_sensor","button","device_tracker","diagnostics","number","select","sensor"],description:"有关如何通过 My Renault 服务将您的 Renault、Dacia 或 Alpine 车辆集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何通过 My Renault 服务将您的 Renault、Dacia 或 Alpine 车辆集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:h})}}]);