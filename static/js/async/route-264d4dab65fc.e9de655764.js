"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["gap"],{jH(s,e,r){r.N(e);var i=r.r("X1"),n=r.r("l"),l=r.r("A");function c(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"roborock",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#roborock",children:"#"}),"Roborock"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Roborock"})," 集成 允许您将 ",(0,i.jsx)(e.a,{href:"https://us.roborock.com/pages/robot-vacuum-cleaner",rel:"noopener noreferrer",target:"_blank",children:"Roborock"})," 扫地机器人连接到 Home Assistant。Roborock 扫地机器人是智能家用清洁机器人，根据具体设备的不同，可能具备拖地功能、激光导航，以及更改清洁性能或家中位置等选项。此集成使您可以直接从 Home Assistant 控制和监控您的 Roborock 扫地机器人。"]}),`
`,(0,i.jsx)(e.p,{children:"该集成还支持自动化以及与其他智能家居设备的集成。例如，您可以在扫地机器人被困时发送通知，或在媒体播放器开始播放音乐时暂停扫地机器人。"}),`
`,(0,i.jsxs)(e.h2,{id:"支持的设备",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(e.p,{children:"此集成与已配对到官方 Roborock 应用的设备通信。虽然它最初是为扫地机器人开发的，但它也支持 Roborock 生态系统中的其他智能家居设备。"}),`
`,(0,i.jsxs)(e.h3,{id:"扫地机器人本地轮询云端回退",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#扫地机器人本地轮询云端回退",children:"#"}),"扫地机器人（本地轮询，云端回退）"]}),`
`,(0,i.jsx)(e.p,{children:"大多数扫地机器人使用混合通信模式。Home Assistant 使用本地通信进行命令和轮询，但在设置和回退控制方面依赖云端。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"S、QV、Qrevo 和 Saros 系列："})," 完全支持。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Q 系列："})," 兼容性不一。虽然许多 Q 系列型号受支持，但较新的型号可能使用不同的协议，可能无法正常连接。如果您的型号不受支持，它可能通过原生 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/matter/index.html",children:"Matter"})," 集成提供部分本地控制。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"非扫地机器人设备依赖云端",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#非扫地机器人设备依赖云端",children:"#"}),"非扫地机器人设备（依赖云端）"]}),`
`,(0,i.jsxs)(e.p,{children:["与 Roborock 应用配对的非扫地机器人产品严格通过出站 MQTT 连接进行通信。这些设备",(0,i.jsx)(e.strong,{children:"不"}),"支持与 Home Assistant 的本地通信，完全依赖云端："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Roborock 洗地机（Dyad 系列）："})," 目前仅公开少量遥测和清洁传感器。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Roborock Zeo One（智能洗衣机/烘干机）："})," 公开洗涤周期状态、剩余时间以及特定的设备实体。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"前提条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:"下载适用于 iOS 或 Android 的 Roborock 应用。"}),`
`,(0,i.jsx)(e.li,{children:"创建账户并登录。"}),`
`,(0,i.jsx)(e.li,{children:"将您的 Roborock 设备添加到 Roborock 应用（例如，通过扫描二维码）。"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 Roborock hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=roborock",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=roborock",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"Roborock"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Email address"})}),"：用于登录 Roborock 应用的电子邮件地址。添加 Roborock 集成时，验证码将发送到此电子邮件地址。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Roborock server Region"})}),"：您的 Roborock 账户创建时所在的区域。除非遇到问题，否则请保持设置为 ",(0,i.jsx)(e.strong,{children:"Auto"}),"。请参阅下方的故障排除步骤。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Verification code"})}),"：添加 Roborock 集成时发送到您电子邮件地址的验证码。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,i.jsx)(e.p,{children:"要为 Roborock 定义选项，请按照以下步骤操作："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["在 Home Assistant 中，前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"如果配置了多个 Roborock 实例，请选择要配置的实例。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"在卡片上，选择齿轮图标 [mdi:cog-outline]。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"如果卡片上没有齿轮图标，则该集成不支持此设备的选项。"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.img,{src:"/home-assistant/images/screenshots/device-options.png",alt:'屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标'})}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["编辑选项，然后选择 ",(0,i.jsx)(e.strong,{children:"提交"})," 以保存更改。"]}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"可以配置此集成，以指定在地图上绘制哪些 Roborock 应用功能。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Charger"})}),"：在地图上显示充电座。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Cleaned area"})}),"：在地图上显示已清洁的区域。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Go-to path"})}),"：在地图上显示前往路径。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Ignored obstacles"})}),"：在地图上显示已忽略的障碍物。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Ignored obstacles with photo"})}),"：在地图上显示带照片的已忽略障碍物。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Mop path"})}),"：在地图上显示拖地路径。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"No carpet zones"})}),"：在地图上显示禁用地毯区域。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"No-go zones"})}),"：在地图上显示禁区"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"No mopping zones"})}),"：在地图上显示禁拖区域。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Obstacles"})}),"：在地图上显示障碍物。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Obstacles with photo"})}),"：在地图上显示带照片的障碍物。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Path"})}),"：在地图上显示路径。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Predicted path"})}),"：在地图上显示预测路径。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Vacuum position"})}),"：在地图上显示扫地机器人位置。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Virtual walls"})}),"：在地图上显示虚拟墙。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Zones"})}),"：在地图上显示区域。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Show background"})}),"：在地图后面显示蓝色背景，而不是透明背景。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Show walls"})}),"：在地图上显示墙壁。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Show rooms"})}),"：在地图上显示房间。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"数据更新",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(e.p,{children:"此集成同时使用本地和云端 轮询，并通过 MQTT 接收云端推送事件。在可能的情况下优先使用本地通信。地图数据和例程始终通过云端获取，Dyad 和 Zeo 设备仅支持云端。"}),`
`,(0,i.jsx)(e.p,{children:"此集成将使用云端 API 自动发现您的 Roborock 设备，并在支持的情况下获取与它们进行本地通信所需的信息。请确保您的 Home Assistant 实例能够与设备的本地 IP 通信。我们建议为您的 Roborock 扫地机器人设置静态 IP，以帮助避免将来出现问题。该设备通过端口 58867 通信。根据您的防火墙设置，您可能需要允许 Home Assistant 在该端口上与您的扫地机器人通信。"}),`
`,(0,i.jsxs)(e.h2,{id:"支持的功能",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsx)(e.p,{children:"Roborock 设备具有多种功能，其中一些功能在某些设备上受支持，而在其他设备上则不受支持。只有您的设备支持的实体才会添加到您的集成中。"}),`
`,(0,i.jsxs)(e.h3,{id:"扫地机器人设备",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#扫地机器人设备",children:"#"}),"扫地机器人设备"]}),`
`,(0,i.jsxs)(e.h4,{id:"vacuum",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#vacuum",children:"#"}),"Vacuum"]}),`
`,(0,i.jsx)(e.p,{children:"Vacuum（吸尘器）实体能够控制扫地机器人可以执行的大多数操作，例如开始清洁、返回充电座或设置风速。"}),`
`,(0,i.jsxs)(e.h4,{id:"image",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#image",children:"#"}),"Image"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Map"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：显示您的 Roborock 扫地机器人清洁区域的实时地图。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h4,{id:"select",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#select",children:"#"}),"Select"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Mop mode"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：描述如何拖地。在某些固件上，它被称为“拖地路线”。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Mop intensity"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：您希望扫地机器人拖地的力度。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Selected map"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：选择加载到扫地机器人上的地图。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Cleaning cycles"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：设置扫地机器人清洁每个区域的次数（1 次或 2 次）。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Availability"}),"：适用于 Q7 系列扫地机器人。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Empty mode"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：您可以设置“集尘模式”设置，包括 Max、Light、Balanced 和 Smart。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Availability"}),"：适用于配备自动集尘充电座的扫地机器人。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h4,{id:"binary-sensor",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#binary-sensor",children:"#"}),"Binary sensor"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Charging"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：指示扫地机器人当前是否正在充电。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Cleaning"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：指示扫地机器人当前是否正在清洁。当机器人正在主动移动时，或当机器人电量低但清洁仍在进行中并将在稍后恢复而返回充电座时，此状态为开启。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Mop attached"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：指示当前是否安装了拖布。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Mop drying status"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：仅在具有烘干功能的充电座上可用。指示拖布当前是否正在烘干。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Water box attached"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：指示当前是否安装了水箱。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Water shortage"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：指示水箱是否缺水 - 如果未检测到缺水，则为“Ok”。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Cleaning fluid"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：仅在具有清洁液功能的充电座上可用 - 指示充电座是否缺少清洁液，或清洁液容器未安装。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Clean water box"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：仅在内置清水箱的充电座上可用。指示充电座是否已无清水，或清水箱未安装。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Dirty water box"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：仅在内置污水箱的充电座上可用。指示污水箱是否已满，或污水箱未安装。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h4,{id:"sensor",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sensor",children:"#"}),"Sensor"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Cleaning area"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：扫地机器人在当前运行中已清洁的面积。如果扫地机器人当前未在清洁，则为上次运行中清洁的面积。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Cleaning time"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：扫地机器人已清洁的时长。如果扫地机器人当前未在清洁，则为上次运行中清洁的时长。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Cleaning progress"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：仅在部分较新的设备上可用 - 当前清洁已完成的百分比。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Dock error"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：仅在非基础充电座上可用 - 扫地机器人或充电座的当前错误，如果没有错误则为“Ok”。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Main brush time left"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：距离 Roborock 建议您更换主刷还剩多少时间。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Mop drying remaining time"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：仅在非基础充电座上可用 - 距离拖布烘干完成并可以继续清洁还剩多少时间。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Side brush time left"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：距离 Roborock 建议您更换边刷还剩多少时间。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Filter time left"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：距离 Roborock 建议您更换扫地机器人的空气滤网还剩多少时间。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Maintenance brush time left"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：距离 Roborock 建议您更换充电座的维护刷还剩多少时间。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Strainer time left"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：距离 Roborock 建议您更换充电座的滤网还剩多少时间。根据您的设备，这可能指水过滤器或清洁托盘。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Status"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：扫地机器人的当前状态。这通常描述当前正在执行的操作。例如，“spot_cleaning”或“docking”。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Last clean begin"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：您的扫地机器人上次开始清洁的时间。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Last clean end"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：您的扫地机器人上次完成清洁的时间。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Total cleaning time"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：您的扫地机器人的累计清洁时长。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Total cleaning area"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：您的扫地机器人的累计清洁面积。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Total cleaning count"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：您的扫地机器人的累计清洁次数。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Vacuum error"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：您的扫地机器人的当前错误（如果存在）。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h4,{id:"time",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#time",children:"#"}),"Time"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Do not disturb begin"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：启用_勿扰模式_后，扫地机器人在此时间点之后不会运行或发出语音。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Do not disturb end"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：启用_勿扰模式_后，扫地机器人在此时间点之前不会运行或发出语音。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h4,{id:"switch",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#switch",children:"#"}),"Switch"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Child lock"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：这将禁用扫地机器人上的按钮。按下按钮时不会发生任何操作。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Status indicator light"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：这是扫地机器人顶部的 LED 灯。颜色会根据扫地机器人的状态而变化。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Do not disturb"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：这将在您在应用或时间实体中设置的时间段内启用_勿扰模式_。启用_勿扰模式_后，扫地机器人不会运行或发出语音。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Dust emptying"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：仅在支持自动集尘的充电座上可用。指示充电座当前是否正在清空扫地机器人的集尘盒，并允许您开始或停止集尘。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Mop washing"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：仅在具有洗拖布功能的充电座上可用。指示拖布当前是否正在清洗，并允许您开始或停止清洗。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Mop drying"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：仅在具有烘干拖布功能的充电座上可用。指示拖布当前是否正在烘干，并允许您开始或停止烘干。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h4,{id:"number",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#number",children:"#"}),"Number"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Volume"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：这允许您控制机器人的语音音量。例如，当它说“开始清洁”时。这允许您将音量设置为 0%，而应用将其限制为 20%。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h4,{id:"button",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#button",children:"#"}),"Button"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Resolve dock error"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Availability"}),"：在提供 ",(0,i.jsx)(e.strong,{children:"Dock error"})," 传感器的受支持充电座上默认启用。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：在解决充电座错误的原因（例如，为空的清水箱加水）后，按下此按钮以确认当前的充电座错误。然后 Home Assistant 会刷新充电座状态。如果没有报告充电座错误，按下该按钮会显示错误且不发送任何命令。中断的清洁任务是否会恢复取决于设备。该按钮仅用于确认充电座错误。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["以下维护按钮允许您重置扫地机器人上的各种维护项目。按下维护按钮后无法撤销。因此，维护按钮",(0,i.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"，以确保不会被意外按下。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Reset sensor consumable"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：扫地机器人上的传感器预计在使用 30 小时后进行清洁。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Reset side brush consumable"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：边刷预计每 200 小时更换一次。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Reset main brush consumable"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：主刷/滚刷预计每 300 小时更换一次。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Reset air filter"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：空气滤网预计每 150 小时更换一次。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"此外，一些扫地机器人允许在应用中设置例程。对于每个这样的例程，都会创建一个按钮实体，允许您触发它。"}),`
`,(0,i.jsxs)(e.h3,{id:"dyad-设备",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#dyad-设备",children:"#"}),"Dyad 设备"]}),`
`,(0,i.jsx)(e.p,{children:"Roborock 洗地机目前通过 MQTT 连接公开一些实体 - 目前依赖云端。"}),`
`,(0,i.jsxs)(e.h4,{id:"sensor-1",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sensor-1",children:"#"}),"Sensor"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Status"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：您的扫地机器人的当前状态。这通常描述当前正在执行的操作。例如，“drying”或“charging”。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Battery"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：您设备的当前电量。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Filter time left"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：距离 Roborock 建议清洁/更换您的滤网还有多长时间。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Brush time left"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：距离 Roborock 建议清洁/更换您的刷子还有多长时间。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Error"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：设备的当前错误（如果存在），否则为“None”。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Total cleaning time"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：您使用洗地机清洁的总时长。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"zeo-实体",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#zeo-实体",children:"#"}),"Zeo 实体"]}),`
`,(0,i.jsx)(e.p,{children:"Roborock Zeo One 目前通过 MQTT 连接公开一些实体 - 目前依赖云端。"}),`
`,(0,i.jsxs)(e.h4,{id:"sensor-2",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sensor-2",children:"#"}),"Sensor"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"State"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：您的洗衣机的当前状态。例如，“washing”或“rinsing”。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Countdown"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：距离机器启动的倒计时。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Washing left"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：距离您的洗衣机完成洗涤的剩余时间。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"Error"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：Zeo 的当前错误（如果存在）。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"动作列表",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"移除集成",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(e.p,{children:"本集成遵循标准的集成移除流程，无需额外步骤。"}),`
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
`]}),`
`,(0,i.jsxs)(e.h2,{id:"常见问题",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常见问题",children:"#"}),"常见问题"]}),`
`,(0,i.jsxs)(e.h3,{id:"我可以在此集成的同时使用-mi-home-应用吗",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我可以在此集成的同时使用-mi-home-应用吗",children:"#"}),"我可以在此集成的同时使用 Mi Home 应用吗？"]}),`
`,(0,i.jsx)(e.p,{children:"不可以。此集成需要来自 Roborock 应用的信息才能完成设置，并使用 Roborock 的协议与您的设备通信。您必须已将扫地机器人同步到 Roborock 应用。"}),`
`,(0,i.jsxs)(e.h3,{id:"我可以屏蔽此设备的互联网访问吗",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我可以屏蔽此设备的互联网访问吗",children:"#"}),"我可以屏蔽此设备的互联网访问吗？"]}),`
`,(0,i.jsx)(e.p,{children:"不可以。当扫地机器人断开互联网连接时，它会阻止其本地 API，直到能够连接到 Roborock 服务器。不过，当通过 Matter 连接时，扫地机器人可以完全离线工作，但控制和传感器功能会受到限制。"}),`
`,(0,i.jsxs)(e.h3,{id:"支持哪些设备",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持哪些设备",children:"#"}),"支持哪些设备？"]}),`
`,(0,i.jsxs)(e.p,{children:["如果您能将设备添加到 Roborock 应用中，那么它就是受支持的。不过，一些较旧的扫地机器人（如 Roborock S5）必须通过 Mi Home 应用连接，并可通过 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/xiaomi_miio/index.html",children:"Xiaomi Miio"})," 集成在 Home Assistant 中设置。"]}),`
`,(0,i.jsxs)(e.h3,{id:"你们将支持哪些功能",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#你们将支持哪些功能",children:"#"}),"你们将支持哪些功能？"]}),`
`,(0,i.jsxs)(e.p,{children:["我们正在努力为核心集成添加大量功能。我们已经逆向工程了超过 ",(0,i.jsx)(e.a,{href:"https://python-roborock.readthedocs.io/en/latest/api_commands.html",rel:"noopener noreferrer",target:"_blank",children:"100 个命令"}),"。目前文档还非常简陋，我们正在寻找用户帮助我们使其更加完善。以下是我们计划添加到 Home Assistant Core 的一些功能。在添加这些功能的过程中，恳请您耐心等待。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"基座控制"}),`
`,(0,i.jsx)(e.li,{children:"手动遥控扫地机器人"}),`
`,(0,i.jsx)(e.li,{children:"查看摄像头画面"}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"如何清洁特定房间",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如何清洁特定房间",children:"#"}),"如何清洁特定房间？"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:"前往您的 Roborock 设备的扫地机器人实体。"}),`
`,(0,i.jsx)(e.li,{children:"选择齿轮图标按钮。"}),`
`,(0,i.jsxs)(e.li,{children:["选择",(0,i.jsx)(e.strong,{children:"将扫地机器人房间映射到区域"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["将 Roborock 房间映射到您的 Home Assistant 区域，并选择",(0,i.jsx)(e.strong,{children:"保存"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["返回扫地机器人实体，选择",(0,i.jsx)(e.strong,{children:"按区域清扫"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择您的区域，然后选择",(0,i.jsx)(e.strong,{children:"清扫"}),"。"]}),`
`]}),`
`,(0,i.jsx)(l.P,{type:"note",title:"Note",children:(0,i.jsx)(e.p,{children:`
Roborock 扫地机器人不支持按特定房间顺序进行清扫。`})}),`
`,(0,i.jsxs)(e.p,{children:["要多次清洁房间，请参阅",(0,i.jsx)(e.a,{href:"#automation-clean-rooms-more-than-once",children:"自动化：多次清洁房间"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"已知限制",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(e.h3,{id:"扫地机器人仅支持轮询",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#扫地机器人仅支持轮询",children:"#"}),"扫地机器人仅支持轮询"]}),`
`,(0,i.jsx)(e.p,{children:"Roborock 集成每 30 秒轮询一次您的扫地机器人，扫地机器人本身不提供基于推送的更新。应用也大约每 2 秒轮询一次扫地机器人。这意味着无法实现基于推送的更新。如果您希望从扫地机器人获得基于推送的更新，可以通过 Matter 连接它，但仅支持少数实体。"}),`
`,(0,i.jsxs)(e.h3,{id:"扫地机器人需要访问云端",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#扫地机器人需要访问云端",children:"#"}),"扫地机器人需要访问云端"]}),`
`,(0,i.jsx)(e.p,{children:"尽管此集成的 IoT 类别为本地轮询，但与其他基于云的集成一样，它需要访问云端才能工作。"}),`
`,(0,i.jsxs)(e.h3,{id:"区域清扫无法设置清扫次数",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#区域清扫无法设置清扫次数",children:"#"}),"区域清扫无法设置清扫次数"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/actions/vacuum.clean_area/index.html",children:"使用扫地机器人清洁区域"}),"动作和",(0,i.jsx)(e.strong,{children:"按区域清扫"}),"无法让您选择扫地机器人清洁每个房间的次数。要多次清洁房间，请改为发送带有 ",(0,i.jsx)(e.code,{children:"repeat"})," 选项的 ",(0,i.jsx)(e.code,{children:"app_segment_clean"})," 命令。请参阅",(0,i.jsx)(e.a,{href:"#automation-clean-rooms-more-than-once",children:"自动化：多次清洁房间"}),"。"]}),`
`,(0,i.jsxs)(e.h3,{id:"云端-api-的速率限制",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#云端-api-的速率限制",children:"#"}),"云端 API 的速率限制"]}),`
`,(0,i.jsx)(e.p,{children:"Roborock 云端允许一定数量的请求，超过后它会决定封禁您的 IP 地址。为了应对这一点，此集成所基于的 Python 包中内置了速率限制。这是为了尽量防止您的实例对 Roborock 服务器造成过大压力，从而导致任何形式的 IP 封禁。"}),`
`,(0,i.jsxs)(e.h4,{id:"原因",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#原因",children:"#"}),"原因"]}),`
`,(0,i.jsx)(e.p,{children:"如果您的扫地机器人电量耗尽、进入休眠或关机，Home Assistant 可能会联系云端 API。如果您有一个脚本在集成不可用时自动重新加载它，那么您会频繁重新加载，这会导致触发速率限制。"}),`
`,(0,i.jsxs)(e.p,{children:["Home Assistant 中诸如 ",(0,i.jsx)(e.a,{href:"#action-get-vacuum-current-position",children:(0,i.jsx)(e.code,{children:"get vacuum current position"})})," 之类的动作会使用云端 API，如果频繁使用可能会触发速率限制。"]}),`
`,(0,i.jsxs)(e.h4,{id:"症状",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状",children:"#"}),"症状"]}),`
`,(0,i.jsxs)(e.p,{children:["除非您选择忽略，否则 Home Assistant 会以",(0,i.jsx)(e.strong,{children:"修复问题"}),"的形式通知您，并在日志中提供有关速率限制的信息。在足够多的轮询之后，速率限制将生效并停止轮询云端，这将导致所有实体变为不可用。"]}),`
`,(0,i.jsxs)(e.p,{children:["有关如何修复",(0,i.jsx)(e.a,{href:"#the-integration-tells-me-it-cannot-reach-my-vacuum-and-is-using-the-cloud-api-and-that-this-is-not-supported-or-i-am-having-any-networking-issues",children:"此问题"}),"的信息"]}),`
`,(0,i.jsxs)(e.h2,{id:"故障排除",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(e.h3,{id:"我收到无效或没有用户协议的错误---但我的应用中什么也没显示",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我收到无效或没有用户协议的错误---但我的应用中什么也没显示",children:"#"}),"我收到无效或没有用户协议的错误 - 但我的应用中什么也没显示"]}),`
`,(0,i.jsx)(e.p,{children:"Roborock 服务器要求在使用 API 之前接受用户协议，这可能会在设置过程中阻止 Home Assistant。此外，即使您之前已经接受过，Roborock 也可能要求您重新输入用户协议。要让 Home Assistant 使用 Roborock API，您需要执行以下步骤："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:"打开您的 Roborock 应用。"}),`
`,(0,i.jsxs)(e.li,{children:["打开",(0,i.jsx)(e.strong,{children:"个人资料"})," > ",(0,i.jsx)(e.strong,{children:"关于我们"})," > ",(0,i.jsx)(e.strong,{children:"用户协议与隐私政策"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["点击",(0,i.jsx)(e.strong,{children:"撤销授权"}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"重新登录并接受该协议。"}),`
`,(0,i.jsx)(e.li,{children:"重新加载 Roborock 集成！"}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"集成告诉我无法连接到我的扫地机器人正在使用云端-api且这不受支持或者我遇到了网络问题",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成告诉我无法连接到我的扫地机器人正在使用云端-api且这不受支持或者我遇到了网络问题",children:"#"}),"集成告诉我无法连接到我的扫地机器人，正在使用云端 API，且这不受支持，或者我遇到了网络问题"]}),`
`,(0,i.jsxs)(e.p,{children:["有关",(0,i.jsx)(e.a,{href:"#rate-limiting-on-the-cloud-api",children:"此问题"}),"的原因和症状的信息"]}),`
`,(0,i.jsx)(e.p,{children:"解决此问题所需的步骤取决于您的网络设置。以下是一些通用的故障排除步骤："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:"确保您的扫地机器人可以通过端口 8883（MQTT）进行出站访问，以便与云端服务器通信。"}),`
`,(0,i.jsx)(e.li,{children:"确保允许您的扫地机器人通过 TCP 58867 和 UDP 58866 直接与 Home Assistant 实例的内部 IP 地址通信。"}),`
`,(0,i.jsx)(e.li,{children:"如果您使用全网范围的广告或 DNS 拦截器（如 Pi-hole、AdGuard Home 或 NextDNS），请确保将 Roborock 扫地机器人的 IP 地址完全排除在过滤之外。过于激进的广告拦截列表可能会无意中破坏本地握手协议，迫使 Home Assistant 通过云端连接到它。"}),`
`,(0,i.jsx)(e.li,{children:"Roborock 扫地机器人非常依赖稳定的本地握手。建议登录路由器的管理界面，为您的扫地机器人分配静态 IP / DHCP 保留，以防止在 DHCP 租约续订时连接中断。"}),`
`,(0,i.jsxs)(e.li,{children:[`检查路由器的网页。如果设备正在失去连接，您需要专注于提高 Wi-Fi 网络的性能。
如果您无法登录路由器的网页，可以在 Roborock 应用中，前往`,(0,i.jsx)(e.strong,{children:"设置"})," > ",(0,i.jsx)(e.strong,{children:"产品信息"})," > ",(0,i.jsx)(e.strong,{children:"Wi-Fi 名称"}),"，您应该能看到其信号强度。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"我的设备会随机短暂地变为不可用---我该如何解决这个问题",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我的设备会随机短暂地变为不可用---我该如何解决这个问题",children:"#"}),"我的设备会随机短暂地变为不可用 - 我该如何解决这个问题？"]}),`
`,(0,i.jsx)(e.p,{children:"扫地机器人会随机断开互联网连接约一分钟，然后自动重新连接。这会导致集成变为不可用，直到扫地机器人重新可访问。这不是集成的问题，而是集成在对设备的状态做出反应。"}),`
`,(0,i.jsxs)(e.h3,{id:"尽管我的账户中有设备但集成告诉我没有找到任何设备",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#尽管我的账户中有设备但集成告诉我没有找到任何设备",children:"#"}),"尽管我的账户中有设备，但集成告诉我没有找到任何设备。"]}),`
`,(0,i.jsx)(e.p,{children:"某些设备尚不受支持，因为它们使用与其他设备不同的协议。请确保您使用的是最新版本的 Home Assistant。"}),`
`,(0,i.jsxs)(e.h3,{id:"当我尝试添加集成时---它说我的地区不正确",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#当我尝试添加集成时---它说我的地区不正确",children:"#"}),"当我尝试添加集成时 - 它说我的地区不正确"]}),`
`,(0,i.jsx)(e.p,{children:'我们建议为您的地区使用"Auto"设置。如果因为您在多个地区拥有账户而无法使用，请尝试以下步骤：'}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:"如果您曾在错误的 Roborock 服务器地区意外创建了 Roborock 账户，请使用 Roborock 应用将其删除。"}),`
`,(0,i.jsx)(e.li,{children:"您账户的 Roborock 服务器地区可能并不总是与您实际所在的国家/地区相关联。在设置集成时，您可以选择要登录的 Roborock 服务器地区，有四个可用选项：US、EU、RU 或 CN，您可能需要尝试与预期不同的地区。大多数位于俄罗斯或中国以外的用户都在 US 和 EU Roborock 服务器地区。"}),`
`,(0,i.jsx)(e.li,{children:'应用中显示的"Region"实际上是您的账户注册所在的国家/地区。它并不总是与集成所寻找的地区相匹配。'}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"roborock-集成自动化",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#roborock-集成自动化",children:"#"}),"Roborock 集成自动化"]}),`
`,(0,i.jsx)(e.p,{children:"Roborock 集成允许直接控制您的扫地机器人，但只有连接到更广泛的 Home Assistant 生态系统时，它的真正潜力才能得到释放。"}),`
`,(0,i.jsxs)(e.h3,{id:"自动化离家时清扫",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化离家时清扫",children:"#"}),"自动化：离家时清扫"]}),`
`,(0,i.jsx)(e.p,{children:'与其将扫地机器人安排在您可能在家或正在开工作会议的固定时间运行，不如在您的警报系统布防为"离家"的那一刻自动触发全面清扫。'}),`
`,(0,i.jsx)(l.P,{type:"warning",title:"Warning",children:(0,i.jsx)(e.p,{children:`
在警报系统布防时运行扫地机器人可能会误触发运动传感器（PIR）并导致意外警报。仅当您的运动传感器对宠物免疫、位于扫地机器人的路径之外，或者您能够可靠地远程验证家庭安全（例如，通过安防摄像头）以在紧急服务出动之前确认是否真的发生入室盗窃时，才使用此自动化。`})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),"：",(0,i.jsx)(e.code,{children:"alarm_control_panel.home_alarm"})," 被设置为 ",(0,i.jsx)(e.code,{children:'"armed_away"'}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"条件"}),"：",(0,i.jsx)(e.code,{children:"vacuum.roborock_s8"})," 为 ",(0,i.jsx)(e.code,{children:'"docked"'}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),"：",(0,i.jsx)(e.code,{children:"vacuum.start"})," 启动扫地机器人，在所有人离家时清扫房屋。"]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"报警设为 armed away 后打扫房屋的 YAML 示例"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Vacuum: Clean when house is empty"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Triggers a full clean when the house alarm is armed to away."'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" alarm_control_panel.home_alarm"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    to"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "armed_away"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" vacuum.roborock_s8"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    state"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "docked"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" vacuum.start"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" vacuum.roborock_s8"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"mode"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" single"})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化烹饪后的厨房清洁",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化烹饪后的厨房清洁",children:"#"}),"自动化：烹饪后的厨房清洁"]}),`
`,(0,i.jsx)(e.p,{children:"烹饪常常会在炉灶附近留下碎屑或溢出物。您可以自动化您的 Roborock，当您的智能炉灶或烤箱关闭时，让它直接前往厨房进行清理。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),"：",(0,i.jsx)(e.code,{children:"switch.smart_hob_power"})," 切换到 ",(0,i.jsx)(e.code,{children:'"off"'})," 并持续一分钟。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"条件"}),"：",(0,i.jsx)(e.code,{children:"vacuum.roborock_s8"})," 为 ",(0,i.jsx)(e.code,{children:'"docked"'}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),"：",(0,i.jsx)(e.code,{children:"vacuum.clean_area"})," 并设置 ",(0,i.jsx)(e.code,{children:"cleaning_area_id: kitchen"}),"，在烹饪完成后启动扫地机器人清洁厨房。"]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"灶台关闭一分钟后打扫厨房的 YAML 示例"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Vacuum: Clean kitchen after cooking"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Sends the vacuum to the kitchen zone 1 minute after the stovetop turns off."'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"mode"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" single"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" switch.smart_hob_power"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    from"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    to"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "off"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    for"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      minutes"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 1 minute"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" vacuum.roborock_s8"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    state"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "docked"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" vacuum.clean_area"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" vacuum.roborock_s8"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      cleaning_area_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" kitchen"})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化多次清洁房间",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化多次清洁房间",children:"#"}),"自动化：多次清洁房间"]}),`
`,(0,i.jsxs)(e.p,{children:["让扫地机器人每天 10:00 清洁某些房间三次。要查找房间的 ID 编号，请使用",(0,i.jsx)(e.a,{href:"/home-assistant/actions/roborock.get_maps/index.html",children:"获取地图"}),"动作。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：时间
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"时间"}),"：",(0,i.jsx)(e.code,{children:"10:00:00"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：向扫地机器人发送命令
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：您的 Roborock 扫地机器人"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"命令"}),"：",(0,i.jsx)(e.code,{children:"app_segment_clean"})]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"参数"}),`：包含一个条目的列表。以 YAML 模式输入，如示例所示。该条目有两个键：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"segments"}),"：要清洁的房间的 ID 编号。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"repeat"}),"：清扫次数，从 1 到 3。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"打扫两个房间三次的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Vacuum: Clean rooms three times"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "10:00:00"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: vacuum.send_command"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: vacuum.roborock_s8"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        command: app_segment_clean"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        params:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        # Replace these IDs with the room IDs from the Get maps action"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          - segments:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"              - 16"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"              - 17"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            repeat: 3"})})]})})}),`
`]}),`
`]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(c,{...s})}):c(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Froborock.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"扫地机器人本地轮询云端回退",text:"扫地机器人（本地轮询，云端回退）",depth:3},{id:"非扫地机器人设备依赖云端",text:"非扫地机器人设备（依赖云端）",depth:3},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"选项",text:"选项",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"扫地机器人设备",text:"扫地机器人设备",depth:3},{id:"vacuum",text:"Vacuum",depth:4},{id:"image",text:"Image",depth:4},{id:"select",text:"Select",depth:4},{id:"binary-sensor",text:"Binary sensor",depth:4},{id:"sensor",text:"Sensor",depth:4},{id:"time",text:"Time",depth:4},{id:"switch",text:"Switch",depth:4},{id:"number",text:"Number",depth:4},{id:"button",text:"Button",depth:4},{id:"dyad-设备",text:"Dyad 设备",depth:3},{id:"sensor-1",text:"Sensor",depth:4},{id:"zeo-实体",text:"Zeo 实体",depth:3},{id:"sensor-2",text:"Sensor",depth:4},{id:"动作列表",text:"动作列表",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3},{id:"常见问题",text:"常见问题",depth:2},{id:"我可以在此集成的同时使用-mi-home-应用吗",text:"我可以在此集成的同时使用 Mi Home 应用吗？",depth:3},{id:"我可以屏蔽此设备的互联网访问吗",text:"我可以屏蔽此设备的互联网访问吗？",depth:3},{id:"支持哪些设备",text:"支持哪些设备？",depth:3},{id:"你们将支持哪些功能",text:"你们将支持哪些功能？",depth:3},{id:"如何清洁特定房间",text:"如何清洁特定房间？",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"扫地机器人仅支持轮询",text:"扫地机器人仅支持轮询",depth:3},{id:"扫地机器人需要访问云端",text:"扫地机器人需要访问云端",depth:3},{id:"区域清扫无法设置清扫次数",text:"区域清扫无法设置清扫次数",depth:3},{id:"云端-api-的速率限制",text:"云端 API 的速率限制",depth:3},{id:"原因",text:"原因",depth:4},{id:"症状",text:"症状",depth:4},{id:"故障排除",text:"故障排除",depth:2},{id:"我收到无效或没有用户协议的错误---但我的应用中什么也没显示",text:"我收到无效或没有用户协议的错误 - 但我的应用中什么也没显示",depth:3},{id:"集成告诉我无法连接到我的扫地机器人正在使用云端-api且这不受支持或者我遇到了网络问题",text:"集成告诉我无法连接到我的扫地机器人，正在使用云端 API，且这不受支持，或者我遇到了网络问题",depth:3},{id:"我的设备会随机短暂地变为不可用---我该如何解决这个问题",text:"我的设备会随机短暂地变为不可用 - 我该如何解决这个问题？",depth:3},{id:"尽管我的账户中有设备但集成告诉我没有找到任何设备",text:"尽管我的账户中有设备，但集成告诉我没有找到任何设备。",depth:3},{id:"当我尝试添加集成时---它说我的地区不正确",text:"当我尝试添加集成时 - 它说我的地区不正确",depth:3},{id:"roborock-集成自动化",text:"Roborock 集成自动化",depth:2},{id:"自动化离家时清扫",text:"自动化：离家时清扫",depth:3},{id:"自动化烹饪后的厨房清洁",text:"自动化：烹饪后的厨房清洁",depth:3},{id:"自动化多次清洁房间",text:"自动化：多次清洁房间",depth:3}],title:"Roborock",headingTitle:"Roborock",frontmatter:{title:"Roborock",ha_release:2023.5,ha_domain:"roborock",ha_integration_type:"hub",ha_category:["Cleaning","Laundry"],ha_iot_class:"Local Polling",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@Lash-L","@allenporter"],ha_platforms:["binary_sensor","button","diagnostics","image","number","select","sensor","switch","time","vacuum"],description:"如何将 Roborock 扫地机器人集成到 Home Assistant 的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何将 Roborock 扫地机器人集成到 Home Assistant 的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:d})}}]);