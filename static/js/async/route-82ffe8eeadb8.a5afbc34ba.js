"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["fp"],{h0w(s,e,r){r.N(e);var i=r.r("X1"),n=r.r("l"),l=r.r("A");function d(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"imou",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#imou",children:"#"}),"Imou"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Imou"})," 集成 集成使用您的 App ID 和 App secret 连接到 ",(0,i.jsx)(e.a,{href:"https://open.imoulife.com",rel:"noopener noreferrer",target:"_blank",children:"Imou 开放平台"}),"。与您的平台账户关联的设备会被自动发现。"]}),`
`,(0,i.jsxs)(e.p,{children:["通道设备会提供 ",(0,i.jsx)(e.strong,{children:"Live view SD"})," 和 ",(0,i.jsx)(e.strong,{children:"Live view HD"})," 摄像头实体。根据云 API 对每个设备的报告，该集成还会创建警报控制面板、按钮、开关、警报器、选择、二进制传感器和传感器实体。完整列表请参见",(0,i.jsx)(e.a,{href:"#supported-functionality",children:"支持的功能"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"使用场景",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"观看在线摄像头的实时视频流或静态图像。"}),`
`,(0,i.jsx)(e.li,{children:"查看摄像头、网关或插座是在线、休眠还是升级中。"}),`
`,(0,i.jsx)(e.li,{children:"布防或撤防受支持的网关。"}),`
`,(0,i.jsx)(e.li,{children:"打开或关闭受支持的插座，并读取其用电量。"}),`
`,(0,i.jsx)(e.li,{children:"当受支持的门窗传感器打开时收到通知。"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"支持的设备",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(e.p,{children:"该集成支持已添加到您的 Imou 开放平台账户并被云 API 报告的 Imou 摄像头、网关、插座和传感器。它不会添加 Home Assistant 仅在本地网络上看到的设备。"}),`
`,(0,i.jsx)(e.p,{children:"出现哪些实体取决于设备。例如，只有当设备支持云台控制时才会创建上下左右按钮，只有当设备报告电池电量时才会出现电池传感器。"}),`
`,(0,i.jsxs)(e.p,{children:["您可以在 Imou 开放平台或 Imou 应用中添加或移除设备。Home Assistant 会在下次刷新时获取更改。请参见",(0,i.jsx)(e.a,{href:"#data-updates",children:"数据更新"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"前提条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsx)(e.p,{children:"在使用 Imou 集成之前，请先创建一个 Imou 开放平台应用："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["访问 ",(0,i.jsx)(e.a,{href:"https://open.imoulife.com",rel:"noopener noreferrer",target:"_blank",children:"Imou 开放平台"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["注册或登录您的 Imou 账户，然后打开",(0,i.jsx)(e.strong,{children:"控制台"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["前往",(0,i.jsx)(e.strong,{children:"应用信息"}),"以获取 ",(0,i.jsx)(e.strong,{children:"App ID"})," 和 ",(0,i.jsx)(e.strong,{children:"App secret"}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"在 Imou 开放平台或 Imou 手机应用中添加您的 Imou 设备，使其显示在您的账户中。"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 Imou hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=imou",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=imou",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"Imou"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"Home Assistant 可以通过 MAC 地址在本地网络上发现 Imou 和 Lechange 设备。打开已发现的 Imou 集成会显示与手动添加相同的设置表单：输入您的 Imou 开放平台 App ID、App secret 和服务器区域。已发现的设备不会自动添加到您的账户中。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"App ID"})}),"：您的 Imou 开放平台应用中的 App ID。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"App secret"})}),"：您的 Imou 开放平台应用中的 App secret。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Server region"})}),"：您账户的 API 区域。请选择距离您账户注册地最近的区域。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["添加集成时，请选择与您的开放平台账户匹配的",(0,i.jsx)(e.strong,{children:"服务器区域"}),"："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"新加坡（亚太）"}),"（",(0,i.jsx)(e.code,{children:"sg"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"欧洲"}),"（",(0,i.jsx)(e.code,{children:"eu"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"北美"}),"（",(0,i.jsx)(e.code,{children:"na"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"中国"}),"（",(0,i.jsx)(e.code,{children:"cn"}),"）"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"这些区域对应集成所使用的 API 端点。"}),`
`,(0,i.jsxs)(e.p,{children:["现有条目会保留其已使用的服务器。如果它之前保存为",(0,i.jsx)(e.strong,{children:"欧洲"}),"或",(0,i.jsx)(e.strong,{children:"北美"}),"，Home Assistant 会将保存的",(0,i.jsx)(e.strong,{children:"服务器区域"}),"更改为该服务器的名称。如果名称与您的账户不匹配，请按照下文说明更新",(0,i.jsx)(e.strong,{children:"服务器区域"}),"。"]}),`
`,(0,i.jsxs)(e.h3,{id:"更新凭据和服务器区域",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新凭据和服务器区域",children:"#"}),"更新凭据和服务器区域"]}),`
`,(0,i.jsxs)(e.p,{children:["设置完成后，您可以在不移除集成的情况下更改 ",(0,i.jsx)(e.strong,{children:"App secret"})," 和",(0,i.jsx)(e.strong,{children:"服务器区域"}),"："]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"Imou"})," 集成，然后选择",(0,i.jsx)(e.strong,{children:"配置"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["输入更新后的 ",(0,i.jsx)(e.strong,{children:"App secret"})," 并选择正确的",(0,i.jsx)(e.strong,{children:"服务器区域"}),"。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"Home Assistant 在保存更改之前会向 Imou 开放平台验证凭据。"}),`
`,(0,i.jsxs)(e.p,{children:["如果在正常运行期间平台拒绝了您的 App ID 或 App secret，Home Assistant 会提示您",(0,i.jsx)(e.strong,{children:"重新认证"}),"。当只有 App secret 发生变化且您正在修复认证错误时，请使用该流程。"]}),`
`,(0,i.jsxs)(e.h2,{id:"api-使用",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#api-使用",children:"#"}),"API 使用"]}),`
`,(0,i.jsx)(e.p,{children:"Imou 开放平台的 API 使用限制适用于您的 App ID："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["每个 App ID 每月包含 30,000 次免费 API 请求。超出后的请求将被拒绝，直到您添加配额（按",(0,i.jsx)(e.a,{href:"https://open.imoulife.com/price",rel:"noopener noreferrer",target:"_blank",children:"公布的单价"}),"计费）或当月重置。"]}),`
`,(0,i.jsxs)(e.li,{children:["API 端点按区域划分。请在设置期间选择匹配的",(0,i.jsx)(e.strong,{children:"服务器区域"}),"。详情请参见",(0,i.jsx)(e.a,{href:"https://open.imoulife.com/book/http/develop.html",rel:"noopener noreferrer",target:"_blank",children:"开发规范"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["更多 API 文档，请参见",(0,i.jsx)(e.a,{href:"https://open.imoulife.com/book/en",rel:"noopener noreferrer",target:"_blank",children:"开发文档"}),"中的 HTTP 接口部分。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"支持的功能",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(e.h3,{id:"摄像头",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#摄像头",children:"#"}),"摄像头"]}),`
`,(0,i.jsx)(e.p,{children:"每个带有摄像头画面的设备通道会提供两个摄像头实体："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Live view SD"}),"：标清云端实时视频流（默认启用）。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Live view HD"}),"：高清云端实时视频流（默认禁用；如需高清，请在实体设置中启用）。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"当设备在线时，您可以查看静态图像或启动实时视频流。"}),`
`,(0,i.jsxs)(e.h3,{id:"按钮",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,i.jsx)(e.p,{children:"当云 API 报告设备支持某项操作时，集成会提供按钮实体："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"PTZ up"}),"、",(0,i.jsx)(e.strong,{children:"PTZ down"}),"、",(0,i.jsx)(e.strong,{children:"PTZ left"}),"、",(0,i.jsx)(e.strong,{children:"PTZ right"}),"：将摄像头镜头朝相应方向移动。每次按下会使镜头移动一小段时间。设备必须支持 PTZ。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Mute"}),"：使受支持的网关设备静音警报音频。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Restart"}),"：远程重启设备（受支持时显示重启设备类别）。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"开关",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,i.jsx)(e.p,{children:"当云 API 报告设备支持某项切换功能时，集成会提供开关实体。"}),`
`,(0,i.jsx)(e.p,{children:"主要控制："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Abnormal sound alarm"}),"：切换异常声音检测警报。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Audio recording"}),"：在受支持的摄像头上切换录音功能。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Human detection"}),"：在受支持的摄像头上切换人形检测。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Indicator light"}),"：在受支持的型号上切换设备状态指示灯 LED。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Motion detection"}),"：在受支持的摄像头上切换移动侦测。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Plug switch"}),"：控制受支持的 IoT 插座设备的主电源继电器。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Privacy mode"}),"：在受支持的型号上启用隐私模式，关闭或禁用摄像头镜头。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"White light"}),"：在受支持的型号上手动切换摄像头白光 LED 补光灯。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["设备设置（",(0,i.jsx)(e.strong,{children:"Configuration"})," 类别）："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Alarm-linked siren"}),"：在受支持的型号上将设备警报器与警报事件关联。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Alarm-linked white light"}),"：在受支持的型号上将白光与警报事件关联。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Flip image"}),"：在受支持的型号上将摄像头图像垂直翻转。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Pet detection"}),"：在受支持的摄像头上切换宠物检测。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Prompt sound"}),"：在受支持的型号上切换提示音。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Smart tracking"}),"：在受支持的摄像头上切换智能追踪。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Wide dynamic range"}),"：在受支持的摄像头上切换宽动态范围。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"警报器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#警报器",children:"#"}),"警报器"]}),`
`,(0,i.jsxs)(e.p,{children:["在受支持的摄像头和网关上，当云 API 报告警报器可以启动或停止时，集成会提供一个",(0,i.jsx)(e.strong,{children:"警报器"}),"实体。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"打开"}),"会鸣响警报器。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"关闭"}),"会停止警报器。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["云 API 不会报告警报器是否正在鸣响。在您打开或关闭警报器之前，状态为",(0,i.jsx)(e.strong,{children:"未知"}),"。如果设备支持这两种命令，状态随后会显示您发送的最后一条命令。这可能与设备实际状态不符，例如警报器自行停止时。由于 Home Assistant 无法读取真实状态，仪表盘会显示单独的打开和关闭按钮，而不是切换开关。"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Alarm-linked siren"})," 是一个独立的开关。它仅将警报器与警报事件关联。"]}),`
`,(0,i.jsxs)(e.h3,{id:"警报控制面板",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#警报控制面板",children:"#"}),"警报控制面板"]}),`
`,(0,i.jsxs)(e.p,{children:["在受支持的网关和集线器上，集成会提供一个以设备命名的警报控制面板实体。在用户界面中，当云 API 报告设备支持这些操作时，可以使用",(0,i.jsx)(e.strong,{children:"在家布防"}),"、",(0,i.jsx)(e.strong,{children:"外出布防"}),"和",(0,i.jsx)(e.strong,{children:"撤防"}),"。实体状态会相应显示在家布防、外出布防或已撤防。"]}),`
`,(0,i.jsxs)(e.h3,{id:"选择",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择",children:"#"}),"选择"]}),`
`,(0,i.jsx)(e.p,{children:"当云 API 报告设备支持某项选项时，集成会提供以下选择实体："}),`
`,(0,i.jsxs)(e.p,{children:["设备设置（",(0,i.jsx)(e.strong,{children:"Configuration"})," 类别）："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Night vision mode"}),"：在受支持的摄像头上选择夜视模式。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Volume"}),"：在受支持的设备上选择静音、低、中或高音量。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"在带有已保存预置位的受支持 PTZ 摄像头上："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Go to collection point"}),"：选择一个预置位以将摄像头移动到该位置。移动完成后，选择会返回其提示选项，以便您选择另一个预置位。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"二进制传感器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,i.jsx)(e.p,{children:"当云 API 报告设备支持接触状态时，集成会提供以下二进制传感器实体："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Door"}),"：受支持设备上门或窗接触传感器的打开或关闭状态。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"传感器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsx)(e.p,{children:"当云 API 报告设备支持某项测量时，集成会提供传感器实体。每个设备只会创建受支持的传感器类型。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Battery"}),"：受支持的电池供电设备上的电池电量百分比。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Temperature"}),"：受支持的型号上的当前环境温度（摄氏度）。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Humidity"}),"：受支持的型号上的当前相对湿度（百分比）。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Power"}),"、",(0,i.jsx)(e.strong,{children:"Voltage"}),"、",(0,i.jsx)(e.strong,{children:"Current"}),"：受支持的 IoT 插座和用电监测设备上的实时电气测量值。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Energy consumption"}),"：受支持的插座设备上消耗的总电能（千瓦时）。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Usage duration"}),"：受支持的插座设备上的总运行时间（分钟）。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Cycles today"}),"：受支持的插座设备当天的开关循环次数。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Storage used"}),"：存储使用率（百分比）。当存储介质不可用或报告异常情况时，实体状态为 ",(0,i.jsx)(e.code,{children:"unknown"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Status"}),"：设备连接状态（",(0,i.jsx)(e.code,{children:"online"}),"、",(0,i.jsx)(e.code,{children:"offline"}),"、",(0,i.jsx)(e.code,{children:"sleep"})," 或 ",(0,i.jsx)(e.code,{children:"upgrading"}),"）。当设备离线时，该传感器仍然可用，因此您仍可以看到其最后报告的状态。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["电池、存储使用和状态传感器显示在设备页面的",(0,i.jsx)(e.strong,{children:"诊断"}),"下。其他传感器显示在",(0,i.jsx)(e.strong,{children:"传感器"}),"下。"]}),`
`,(0,i.jsxs)(e.h2,{id:"数据更新",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(e.p,{children:"该集成每 2 分钟轮询一次 Imou 云端。每次轮询都会刷新设备列表以及账户中已有设备的状态。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"您在 Imou 应用或开放平台中添加的设备会在下次轮询时被添加，包括其实体。"}),`
`,(0,i.jsx)(e.li,{children:"您从账户中移除的设备会从 Home Assistant 中移除，包括其实体。"}),`
`,(0,i.jsx)(e.li,{children:"命令（例如开关、按钮、选择、警报器或警报控制面板操作）会立即发送。电池、电量、在线状态等测量值会在下次轮询时更新。"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(e.kbd,{children:"Cmd"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(e.p,{children:["将 ",(0,i.jsx)(e.code,{children:"notify.my_device"})," 替换为您自己的通知实体，例如您的手机。"]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化摄像头离线时通知",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化摄像头离线时通知",children:"#"}),"自动化：摄像头离线时通知"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：状态
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"实体"}),"：客厅 Status"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"到"}),"：Disconnected"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：My device（",(0,i.jsx)(e.code,{children:"notify.my_device"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"消息"}),"：客厅摄像头已离线。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"摄像头离线的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify when the living room camera is offline"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.living_room_status"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "offline"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "The living room camera is offline."'})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化门打开时通知",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化门打开时通知",children:"#"}),"自动化：门打开时通知"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：状态
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"实体"}),"：前门"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"到"}),"：Open"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：My device（",(0,i.jsx)(e.code,{children:"notify.my_device"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"消息"}),"：前门已打开。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"门打开的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify when the front door opens"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.front_door"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "The front door opened."'})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"安全与隐私注意事项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安全与隐私注意事项",children:"#"}),"安全与隐私注意事项"]}),`
`,(0,i.jsxs)(e.p,{children:["该集成与 Imou 云服务通信。设备控制命令通过 Imou 服务器发送。在继续之前，请查阅 Imou 的",(0,i.jsx)(e.a,{href:"https://open.imoulife.com/book/http/privacy.html",rel:"noopener noreferrer",target:"_blank",children:"隐私政策"}),"和服务条款。"]}),`
`,(0,i.jsxs)(e.h2,{id:"故障排除",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(e.h3,{id:"app-id-或-app-secret-无效",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#app-id-或-app-secret-无效",children:"#"}),"App ID 或 App secret 无效"]}),`
`,(0,i.jsxs)(e.p,{children:["请验证 ",(0,i.jsx)(e.strong,{children:"App ID"}),"、",(0,i.jsx)(e.strong,{children:"App secret"})," 和",(0,i.jsx)(e.strong,{children:"服务器区域"}),"是否与您的 Imou 开放平台应用和账户区域匹配。"]}),`
`,(0,i.jsxs)(e.p,{children:["如果您更改了 ",(0,i.jsx)(e.strong,{children:"App secret"}),"，Home Assistant 可能会要求您重新认证 Imou 集成。输入新的 ",(0,i.jsx)(e.strong,{children:"App secret"})," 即可；您无需移除集成。您也可以随时通过",(0,i.jsx)(e.strong,{children:"配置"}),"更新 ",(0,i.jsx)(e.strong,{children:"App secret"})," 和",(0,i.jsx)(e.strong,{children:"服务器区域"}),"（请参见",(0,i.jsx)(e.a,{href:"#updating-credentials-and-server-region",children:"更新凭据和服务器区域"}),"）。"]}),`
`,(0,i.jsxs)(e.h3,{id:"api-配额消耗过快",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#api-配额消耗过快",children:"#"}),"API 配额消耗过快"]}),`
`,(0,i.jsx)(e.p,{children:"该集成每 2 分钟轮询一次平台。对于一台设备，每次轮询至少发送两个请求：设备列表和设备状态。30 天内约为 43,000 个请求，超过了 30,000 个免费请求。设备越多，以及传感器等额外读数，消耗越多。当配额用尽时，在您添加配额或当月重置之前，设备列表、实时画面和控制都无法连接云端。"}),`
`,(0,i.jsxs)(e.p,{children:["在开放平台控制台中打开",(0,i.jsx)(e.strong,{children:"我的资源"}),"以查看或添加配额，然后重新加载 Imou 集成。"]}),`
`,(0,i.jsxs)(e.h3,{id:"设备未出现",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备未出现",children:"#"}),"设备未出现"]}),`
`,(0,i.jsxs)(e.p,{children:["请确认设备与 App ID 位于同一个开放平台账户中，并且",(0,i.jsx)(e.strong,{children:"服务器区域"}),"与该账户匹配。仅通过网络上的 MAC 地址发现的设备不会被自动添加。在 Imou 应用中添加设备后，请等待下次轮询（最多 2 分钟）或重新加载集成。"]}),`
`,(0,i.jsxs)(e.h3,{id:"实时画面无法启动",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实时画面无法启动",children:"#"}),"实时画面无法启动"]}),`
`,(0,i.jsxs)(e.p,{children:["实时画面需要设备在线，并且 Home Assistant 能够访问 Imou 云端。",(0,i.jsx)(e.strong,{children:"Live view HD"})," 默认是禁用的。如果您需要高清视频流，请启用该实体。如果标清也失败，请在 Imou 应用中检查设备以及您的月度配额。"]}),`
`,(0,i.jsxs)(e.h3,{id:"按钮不可用",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮不可用",children:"#"}),"按钮不可用"]}),`
`,(0,i.jsx)(e.p,{children:"当设备离线或不再位于您的账户中时，按钮不可用。请确保设备有电源和网络连接，并在 Imou 应用中显示为在线。"}),`
`,(0,i.jsxs)(e.h3,{id:"开关不可用",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关不可用",children:"#"}),"开关不可用"]}),`
`,(0,i.jsx)(e.p,{children:"当设备离线或不再位于您的账户中时，开关不可用。请确保设备有电源和网络连接，并在 Imou 应用中显示为在线。"}),`
`,(0,i.jsxs)(e.h3,{id:"选择不可用",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择不可用",children:"#"}),"选择不可用"]}),`
`,(0,i.jsx)(e.p,{children:"当设备离线或不再位于您的账户中时，选择不可用。请确保设备有电源和网络连接，并在 Imou 应用中显示为在线。"}),`
`,(0,i.jsxs)(e.h3,{id:"二进制传感器不可用",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器不可用",children:"#"}),"二进制传感器不可用"]}),`
`,(0,i.jsx)(e.p,{children:"当设备离线或不再位于您的账户中时，二进制传感器不可用。请确保设备有电源和网络连接，并在 Imou 应用中显示为在线。"}),`
`,(0,i.jsxs)(e.h3,{id:"传感器不可用",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器不可用",children:"#"}),"传感器不可用"]}),`
`,(0,i.jsx)(e.p,{children:"当设备离线或不再位于您的账户中时，大多数传感器不可用。请确保设备有电源和网络连接，并在 Imou 应用中显示为在线。"}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Status"})," 传感器是个例外：当设备离线时它仍然可用，并报告 ",(0,i.jsx)(e.code,{children:"offline"}),"，而不是变为不可用。"]}),`
`,(0,i.jsxs)(e.h3,{id:"警报器不可用",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#警报器不可用",children:"#"}),"警报器不可用"]}),`
`,(0,i.jsx)(e.p,{children:"当设备离线或不再位于您的账户中时，警报器不可用。请确保设备在 Imou 应用中显示为在线。"}),`
`,(0,i.jsxs)(e.h3,{id:"警报控制面板不可用",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#警报控制面板不可用",children:"#"}),"警报控制面板不可用"]}),`
`,(0,i.jsx)(e.p,{children:"当设备离线或不再位于您的账户中时，警报控制面板不可用。请确保网关或集线器在 Imou 应用中显示为在线。"}),`
`,(0,i.jsxs)(e.h2,{id:"已知限制",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"该集成仅与 Imou 云端通信。当 Home Assistant 无法访问云端时，实时画面和控制将停止，即使设备在您的本地网络上。"}),`
`,(0,i.jsxs)(e.li,{children:["每个 App ID 每月包含 30,000 次免费 API 请求。仅一台设备的 2 分钟轮询就会超过该数量。配额用尽后，在您添加配额或当月重置之前，云端调用将失败。请参见 ",(0,i.jsx)(e.a,{href:"#api-usage",children:"API 使用"}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"在线状态、电池、电量和门窗接触状态等信息可能延迟最多 2 分钟。系统无法检测到在两次轮询之间打开又关闭的门。"}),`
`,(0,i.jsx)(e.li,{children:"只有当云 API 报告设备支持某项功能时，才会创建相应实体。"}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Live view HD"})," 默认是禁用的。"]}),`
`,(0,i.jsxs)(e.li,{children:["云 API 不会报告警报器是否正在鸣响。在您打开或关闭它之前，状态为",(0,i.jsx)(e.strong,{children:"未知"}),"。如果设备支持这两种命令，状态随后会显示您发送的最后一条命令，如果警报器自行停止，这可能与设备实际状态不符。请参见",(0,i.jsx)(e.a,{href:"#siren",children:"警报器"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"移除集成",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(e.p,{children:"该集成遵循标准的集成移除流程。"}),`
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
`]})]})}function h(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(d,{...s})}):d(s)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fimou.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"更新凭据和服务器区域",text:"更新凭据和服务器区域",depth:3},{id:"api-使用",text:"API 使用",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"摄像头",text:"摄像头",depth:3},{id:"按钮",text:"按钮",depth:3},{id:"开关",text:"开关",depth:3},{id:"警报器",text:"警报器",depth:3},{id:"警报控制面板",text:"警报控制面板",depth:3},{id:"选择",text:"选择",depth:3},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"示例",text:"示例",depth:2},{id:"自动化摄像头离线时通知",text:"自动化：摄像头离线时通知",depth:3},{id:"自动化门打开时通知",text:"自动化：门打开时通知",depth:3},{id:"安全与隐私注意事项",text:"安全与隐私注意事项",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"app-id-或-app-secret-无效",text:"App ID 或 App secret 无效",depth:3},{id:"api-配额消耗过快",text:"API 配额消耗过快",depth:3},{id:"设备未出现",text:"设备未出现",depth:3},{id:"实时画面无法启动",text:"实时画面无法启动",depth:3},{id:"按钮不可用",text:"按钮不可用",depth:3},{id:"开关不可用",text:"开关不可用",depth:3},{id:"选择不可用",text:"选择不可用",depth:3},{id:"二进制传感器不可用",text:"二进制传感器不可用",depth:3},{id:"传感器不可用",text:"传感器不可用",depth:3},{id:"警报器不可用",text:"警报器不可用",depth:3},{id:"警报控制面板不可用",text:"警报控制面板不可用",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Imou",headingTitle:"Imou",frontmatter:{title:"Imou",ha_release:2026.7,ha_domain:"imou",ha_integration_type:"hub",ha_category:["Cameras","Alarm systems","Plugs & switches"],ha_iot_class:"Cloud Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@Imou-OpenPlatform"],ha_platforms:["alarm_control_panel","binary_sensor","button","camera","diagnostics","select","sensor","siren","switch"],description:"将 Imou 智能设备集成到 Home Assistant。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Imou 智能设备集成到 Home Assistant。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:h})}}]);