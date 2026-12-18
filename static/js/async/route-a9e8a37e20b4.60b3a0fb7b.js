"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["53y"],{N8Z(e,s,i){i.N(s);var n=i.r("X1"),r=i.r("l"),c=i.r("A");function d(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",h5:"h5",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"unifi-access",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#unifi-access",children:"#"}),"UniFi Access"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"UniFi Access"})," 集成 集成允许您从 Home Assistant 控制和监控 ",(0,n.jsx)(s.a,{href:"https://ui.com/door-access",rel:"noopener noreferrer",target:"_blank",children:"Ubiquiti UniFi Access"})," 设备。"]}),`
`,(0,n.jsxs)(s.p,{children:["UniFi Access 是 ",(0,n.jsx)(s.a,{href:"https://ui.com",rel:"noopener noreferrer",target:"_blank",children:"Ubiquiti"})," 推出的一套现代化的基于 IP 的门禁控制系统。它支持多种门禁读卡器、门锁和集线器，可通过本地 UniFi Access 控制器（例如 UniFi Dream Machine Pro 或专用的 UniFi Access 应用主机）进行管理。"]}),`
`,(0,n.jsx)(s.p,{children:"通过此集成，您可以解锁门、查看门是开还是关、接收门铃通知，并直接在 Home Assistant 仪表盘和自动化中跟踪门禁事件。"}),`
`,(0,n.jsx)(s.p,{children:"此集成通过本地网络使用 REST API 和 WebSocket 接口与 UniFi Access 控制器通信，无需轮询即可提供实时的门状态更新。"}),`
`,(0,n.jsxs)(s.h2,{id:"支持的设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,n.jsx)(s.p,{children:"此集成支持由 UniFi Access 控制器管理的任何门，包括配备以下设备的门："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"UniFi Access Reader（UA Reader、UA Reader Pro、UA Reader Lite）"}),`
`,(0,n.jsx)(s.li,{children:"UniFi Access Lock（UA Lock）"}),`
`,(0,n.jsx)(s.li,{children:"UniFi Access Hub（UA Hub、UA Hub Ultra）"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsx)(s.p,{children:"在设置此集成之前，请确保您具备以下条件："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"一台正在运行的 UniFi Access 控制器（例如，安装在 UniFi Dream Machine Pro 或 Cloud Key Gen2 Plus 上并已安装 Access 应用）。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"在 UniFi Access 控制器的网页界面中生成的 API 令牌："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["在浏览器中打开您主机的 IP 地址，并在顶部选择 ",(0,n.jsx)(s.strong,{children:"Access"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在左侧菜单中，前往 ",(0,n.jsx)(s.strong,{children:"Settings"})," > ",(0,n.jsx)(s.strong,{children:"General"}),"，然后在 ",(0,n.jsx)(s.strong,{children:"API Token"})," 下选择 ",(0,n.jsx)(s.strong,{children:"Create New"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["为令牌取一个描述性名称，例如 ",(0,n.jsx)(s.em,{children:"Home Assistant"}),"，并复制它——您在设置过程中将需要它。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["有关完整详情，请参阅 Ubiquiti 的 ",(0,n.jsx)(s.a,{href:"https://help.ui.com/hc/en-us/articles/30076656117655-Getting-Started-with-the-Official-UniFi-API",rel:"noopener noreferrer",target:"_blank",children:"Getting Started with the Official UniFi API"})," 以及 ",(0,n.jsx)(s.a,{href:"https://assets.identity.ui.com/unifi-access/api_reference.pdf",rel:"noopener noreferrer",target:"_blank",children:"UniFi Access API 参考（PDF）"}),"中的“1.1 Create API Token & Download API Documentation”章节。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"您的 Home Assistant 实例必须能够在本地网络中访问 UniFi Access 控制器。"}),`
`]}),`
`]}),`
`,(0,n.jsx)(c.P,{type:"important",title:"Important",children:(0,n.jsxs)(s.p,{children:[`
请按照上面的说明，在 `,(0,n.jsx)(s.strong,{children:"UniFi Access"})," 控制器的网页界面中创建令牌。不要使用主机的 ",(0,n.jsx)(s.strong,{children:"Integrations"})," 页面（UniFi OS Control Plane），那里创建的是 UniFi Protect API 密钥。在那里创建的密钥属于主机本身，UniFi Access 会拒绝该密钥，并提示该密钥与 UniFi Protect 关联。在较新的主机上，这两个页面看起来很相似，因此很容易选错。"]})}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 UniFi Access hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=unifi_access",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["转到 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[`在右下角，选择
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=unifi_access",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"UniFi Access"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Host"})}),"：UniFi Access 控制器的主机名或 IP 地址。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"API Token"})}),"：在 UniFi Access 控制器设置中生成的 API 令牌。有关如何创建令牌，请参阅",(0,n.jsx)(s.a,{href:"#prerequisites",children:"前提条件"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Verify SSL"})}),"：是否验证控制器的 SSL 证书。如果您使用的是自签名证书，请禁用此选项。默认禁用。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"支持的功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsxs)(s.h3,{id:"实体",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体",children:"#"}),"实体"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"UniFi Access"})," 集成提供以下实体。"]}),`
`,(0,n.jsxs)(s.h4,{id:"按钮",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,n.jsxs)(s.p,{children:["在您的 UniFi Access 控制器中注册的每扇门都会在 Home Assistant 中表示为一个",(0,n.jsx)(s.strong,{children:"解锁按钮"}),"实体。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Unlock"}),"：触发已配置的门锁继电器，在配置的时长内打开门。"]}),`
`]}),`
`,(0,n.jsxs)(s.h4,{id:"事件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件",children:"#"}),"事件"]}),`
`,(0,n.jsxs)(s.p,{children:["每扇门提供两个",(0,n.jsx)(s.strong,{children:"事件"}),"实体："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Doorbell"}),"：当有人按下门上的门铃时，触发 ",(0,n.jsx)(s.code,{children:"ring"})," 事件。"]}),`
`,(0,n.jsx)(c.P,{type:"note",title:"Note",children:(0,n.jsx)(s.p,{children:`
门铃实体是为所有门创建的，因为 UniFi Access API 不提供每扇门的门铃功能信息。并非所有硬件组合都支持门铃响铃事件，目前也没有官方的支持组合列表。如果您没有收到响铃事件，则您的设备可能不支持此功能。`})}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Access"}),"：当有人尝试解锁门时触发事件："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"access_granted"}),"：门已成功解锁（API 结果：",(0,n.jsx)(s.code,{children:"ACCESS"}),"）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"access_denied"}),"：访问尝试被拒绝（API 结果：",(0,n.jsx)(s.code,{children:"BLOCKED"})," 或任何其他非 ",(0,n.jsx)(s.code,{children:"ACCESS"})," 值）。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"该事件在可用时包含以下附加属性："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"actor"}),"：尝试访问的人员姓名。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"authentication"}),"：使用的身份验证方式（例如 NFC、PIN 码、人脸）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"result"}),"：来自 UniFi Access 控制器的原始结果（例如 ",(0,n.jsx)(s.code,{children:"ACCESS"}),"、",(0,n.jsx)(s.code,{children:"BLOCKED"}),"）。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h4,{id:"图像",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#图像",children:"#"}),"图像"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Door thumbnail"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：显示门的摄像头捕获的最新快照。每当 UniFi Access 控制器通过 WebSocket 发送新缩略图时（例如在门禁事件之后），图像都会自动更新。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h4,{id:"二进制传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,n.jsxs)(s.p,{children:["在您的 UniFi Access 控制器中注册的每扇门都由一个报告门位置的",(0,n.jsx)(s.strong,{children:"二进制传感器"}),"实体表示。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Door"}),"：门打开时开启，门关闭时关闭。"]}),`
`]}),`
`,(0,n.jsxs)(s.h4,{id:"开关",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,n.jsx)(s.p,{children:"该集成提供两个开关实体，用于控制 UniFi Access 控制器的紧急模式。"}),`
`,(0,n.jsx)(c.P,{type:"important",title:"Important",children:(0,n.jsx)(s.p,{children:`
这些开关会同时影响控制器管理的_所有_门，并直接关系到物理安全与人身安全。请务必在您的仪表盘中限制对这些开关的访问，并避免在自动化中意外触发它们。`})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Evacuation"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：激活或停用 UniFi Access 控制器上的疏散模式。开启后，控制器管理的所有门都将解锁，以便疏散。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Lockdown"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：激活或停用 UniFi Access 控制器上的封锁模式。开启后，控制器会触发全设施封锁，锁定所有门以限制访问。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h4,{id:"选择器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择器",children:"#"}),"选择器"]}),`
`,(0,n.jsx)(s.p,{children:"对于支持临时锁定规则（temporary lock rules）的控制器，每扇门都提供以下选择器实体："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Door Lock Rule"}),"：设置该门当前生效的临时锁定规则。可用选项为 ",(0,n.jsx)(s.code,{children:"custom"}),"、",(0,n.jsx)(s.code,{children:"keep_lock"}),"、",(0,n.jsx)(s.code,{children:"keep_unlock"}),"、",(0,n.jsx)(s.code,{children:"lock_early"}),"、",(0,n.jsx)(s.code,{children:"lock_now"}),"、",(0,n.jsx)(s.code,{children:"reset"})," 和 ",(0,n.jsx)(s.code,{children:"schedule"}),"。当没有临时规则生效时返回 ",(0,n.jsx)(s.code,{children:"unknown"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h4,{id:"传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsx)(s.p,{children:"对于支持临时锁定规则的控制器，每扇门还提供以下诊断传感器实体："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Rule End Time"}),"：报告当前生效的临时锁定规则的到期日期和时间。当没有临时规则生效或规则没有到期时间时返回 ",(0,n.jsx)(s.code,{children:"unknown"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"数据更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(s.p,{children:"该集成使用基于 WebSocket 的本地推送架构。当门的锁定或位置状态发生变化，或紧急模式（疏散或封锁）被更新时，UniFi Access 控制器会实时向 Home Assistant 推送更新。不执行任何 轮询 轮询。"}),`
`,(0,n.jsxs)(s.h2,{id:"示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,n.jsxs)(s.h3,{id:"门铃响铃时发送通知",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#门铃响铃时发送通知",children:"#"}),"门铃响铃时发送通知"]}),`
`,(0,n.jsx)(s.p,{children:"当有人按响 UniFi Access 门铃时，在手机上收到通知或触发任何动作。"}),`
`,(0,n.jsxs)(s.h3,{id:"响应门禁事件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#响应门禁事件",children:"#"}),"响应门禁事件"]}),`
`,(0,n.jsx)(s.p,{children:"当有人解锁门或访问尝试被拒绝时，发送通知或触发动作。"}),`
`,(0,n.jsxs)(s.h3,{id:"将-unifi-access-解锁按钮用作-homekit-门锁",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将-unifi-access-解锁按钮用作-homekit-门锁",children:"#"}),"将 UniFi Access 解锁按钮用作 HomeKit 门锁"]}),`
`,(0,n.jsxs)(s.p,{children:["HomeKit 原生支持门锁，让您可以通过 Siri 或家庭（Home）应用解锁门。由于电锁口（door strike）仅支持瞬时解锁脉冲——没有可读取的物理锁定状态——UniFi Access 集成将开门器正确地建模为",(0,n.jsx)(s.strong,{children:"按钮"}),"实体。这是有意为之的设计，无法在集成本身内更改。因此，HomeKit Bridge 无法直接将它们作为门锁公开。"]}),`
`,(0,n.jsxs)(s.p,{children:["您可以通过创建一个包装解锁按钮的",(0,n.jsx)(s.strong,{children:"模板锁（Template Lock）"}),"辅助元素来解决此问题。该锁始终报告为_已锁定_（因为门在瞬时脉冲后会重新上锁），而解锁动作则调用该按钮。HomeKit 可以很好地处理这种模式。"]}),`
`,(0,n.jsxs)(s.h4,{id:"步骤-1创建模板锁辅助元素",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#步骤-1创建模板锁辅助元素",children:"#"}),"步骤 1：创建模板锁辅助元素"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/helpers/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/helpers.svg",alt:"Open Settings > Devices & services > Helpers in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"+ Create helper"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Template"}),"，然后选择 ",(0,n.jsx)(s.strong,{children:"Template Lock"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[`填写表单：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Name"}),"：例如 ",(0,n.jsx)(s.code,{children:"Front door"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Value template"}),"：输入 ",(0,n.jsx)(s.code,{children:"true"}),"（这使锁始终报告为_已锁定_，对于每次脉冲后都会重新上锁的门来说是正确的）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Lock action"}),"：留空（无操作）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Unlock action"}),"：使用动作选择器选择 ",(0,n.jsx)(s.code,{children:"button.press"}),"，然后选择您的 UniFi Access 解锁按钮实体，例如 ",(0,n.jsx)(s.code,{children:"button.front_door_unlock"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Open action"}),"：留空。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Submit"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h4,{id:"步骤-2将锁公开给-homekit-bridge",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#步骤-2将锁公开给-homekit-bridge",children:"#"}),"步骤 2：将锁公开给 HomeKit Bridge"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并打开您的 ",(0,n.jsx)(s.strong,{children:"HomeKit Bridge"})," 集成。"]}),`
`,(0,n.jsxs)(s.li,{children:["在您的桥接实例上选择 ",(0,n.jsx)(s.strong,{children:"Configure"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["确认新创建的 ",(0,n.jsx)(s.code,{children:"lock.front_door"})," 实体没有被过滤掉。如有需要，请在实体过滤器下显式添加它。"]}),`
`,(0,n.jsx)(s.li,{children:"重启 Home Assistant，以便 HomeKit Bridge 识别新的锁实体。"}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["重启后，HomeKit Bridge 会自动将该实体作为",(0,n.jsx)(s.strong,{children:"门锁（Door Lock）"}),"配件在家庭应用中公开。"]}),`
`,(0,n.jsxs)(s.h4,{id:"工作原理",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#工作原理",children:"#"}),"工作原理"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["说_“Hey Siri, unlock the front door”_会向 Home Assistant 发送解锁命令，Home Assistant 会对 UniFi Access 解锁按钮调用 ",(0,n.jsx)(s.code,{children:"button.press"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"门会短暂打开，然后自动重新上锁。"}),`
`,(0,n.jsxs)(s.li,{children:["由于值模板始终返回 ",(0,n.jsx)(s.code,{children:"true"}),"（已锁定），HomeKit 会在脉冲后正确地再次将门显示为已锁定——无需额外的自动化。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"已知限制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"无针对单扇门的锁定命令"}),"：UniFi Access API 仅支持解锁单个门实体。控制器范围的封锁紧急模式是一项独立功能，可以同时锁定所有门。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"单一控制器"}),"：每个配置条目连接一台 UniFi Access 控制器。如果您有多台控制器，请为每台控制器添加单独的集成条目。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.h3,{id:"无法连接到控制器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法连接到控制器",children:"#"}),"无法连接到控制器"]}),`
`,(0,n.jsxs)(s.h4,{id:"症状设置过程中出现could-not-connect错误",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设置过程中出现could-not-connect错误",children:"#"}),"症状：设置过程中出现“Could not connect”错误"]}),`
`,(0,n.jsx)(s.p,{children:"在尝试设置集成时，表单显示连接错误。"}),`
`,(0,n.jsxs)(s.h5,{id:"描述",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,n.jsx)(s.p,{children:"这意味着您的 Home Assistant 实例无法在网络中访问 UniFi Access 控制器。"}),`
`,(0,n.jsxs)(s.h5,{id:"解决方法",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,n.jsx)(s.p,{children:"要解决此问题，请尝试以下步骤："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"确认您的 Home Assistant 实例可以访问 UniFi Access 控制器（检查主机名或 IP 地址）。"}),`
`,(0,n.jsx)(s.li,{children:"确保没有防火墙阻止该连接。"}),`
`,(0,n.jsx)(s.li,{children:"确保控制器上的 UniFi Access 应用正在运行。"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"身份验证无效",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#身份验证无效",children:"#"}),"身份验证无效"]}),`
`,(0,n.jsxs)(s.h4,{id:"症状设置过程中出现invalid-authentication错误",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设置过程中出现invalid-authentication错误",children:"#"}),"症状：设置过程中出现“Invalid authentication”错误"]}),`
`,(0,n.jsx)(s.p,{children:"集成在尝试连接时报告身份验证无效。"}),`
`,(0,n.jsxs)(s.h5,{id:"描述-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,n.jsx)(s.p,{children:"API 令牌可能已被撤销、已过期或输入有误。"}),`
`,(0,n.jsxs)(s.h5,{id:"解决方法-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,n.jsx)(s.p,{children:"要解决此问题，请尝试以下步骤："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"确认 API 令牌在 UniFi Access 控制器设置中未被撤销或过期。"}),`
`,(0,n.jsx)(s.li,{children:"重新输入令牌或生成一个新令牌。"}),`
`,(0,n.jsxs)(s.li,{children:["如果集成已经设置完成，请使用集成设置中的 ",(0,n.jsx)(s.strong,{children:"Reconfigure"})," 选项。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。"}),`
`,(0,n.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"设备"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集线器"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"服务"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["要确认，请选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(s.strong,{children:"移除"}),"或",(0,n.jsx)(s.strong,{children:"保留"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"移除后，您可能还需要在 UniFi Access 控制器设置中撤销该 API 令牌。"})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(d,{...e})}):d(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Funifi_access.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"实体",text:"实体",depth:3},{id:"按钮",text:"按钮",depth:4},{id:"事件",text:"事件",depth:4},{id:"图像",text:"图像",depth:4},{id:"二进制传感器",text:"二进制传感器",depth:4},{id:"开关",text:"开关",depth:4},{id:"选择器",text:"选择器",depth:4},{id:"传感器",text:"传感器",depth:4},{id:"动作列表",text:"动作列表",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"示例",text:"示例",depth:2},{id:"门铃响铃时发送通知",text:"门铃响铃时发送通知",depth:3},{id:"响应门禁事件",text:"响应门禁事件",depth:3},{id:"将-unifi-access-解锁按钮用作-homekit-门锁",text:"将 UniFi Access 解锁按钮用作 HomeKit 门锁",depth:3},{id:"步骤-1创建模板锁辅助元素",text:"步骤 1：创建模板锁辅助元素",depth:4},{id:"步骤-2将锁公开给-homekit-bridge",text:"步骤 2：将锁公开给 HomeKit Bridge",depth:4},{id:"工作原理",text:"工作原理",depth:4},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"无法连接到控制器",text:"无法连接到控制器",depth:3},{id:"症状设置过程中出现could-not-connect错误",text:"症状：设置过程中出现“Could not connect”错误",depth:4},{id:"身份验证无效",text:"身份验证无效",depth:3},{id:"症状设置过程中出现invalid-authentication错误",text:"症状：设置过程中出现“Invalid authentication”错误",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"UniFi Access",headingTitle:"UniFi Access",frontmatter:{title:"UniFi Access",ha_release:2026.4,ha_domain:"unifi_access",ha_integration_type:"hub",ha_category:["Locks & access"],ha_iot_class:"Local Push",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@imhotep","@RaHehl"],ha_platforms:["binary_sensor","button","diagnostics","event","image","select","sensor","switch"],description:"将 UniFi Access 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 UniFi Access 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:h})}}]);