"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["t94"],{FTd(s,e,n){n.N(e);var r=n.r("X1"),i=n.r("l"),t=n.r("A");function l(s){let e={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"insteon",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#insteon",children:"#"}),"Insteon"]}),`
`,(0,r.jsx)(t.P,{type:"important",title:"Important",children:(0,r.jsx)(e.p,{children:`
Insteon 应用程序（Director 或 Insteon for Hub）是一项付费服务，使用 Insteon 云来控制 Insteon Hub。Home Assistant 不需要使用 Insteon 应用程序，但如果需要，也可以与该应用程序协同运行。`})}),`
`,(0,r.jsxs)(e.p,{children:["此集成为将您的 Insteon 网络与 Home Assistant 集成提供支持。它已经过所有 USB 和串口 PowerLinc 调制解调器（PLM）的测试，包括 ",(0,r.jsx)(e.a,{href:"https://www.insteon.com/powerlinc-modem-usb",rel:"noopener noreferrer",target:"_blank",children:"2413U"}),"、",(0,r.jsx)(e.a,{href:"https://www.insteon.com/support-knowledgebase/2014/12/10/usb-wireless-adapter-quick-start-guide",rel:"noopener noreferrer",target:"_blank",children:"2448A7"}),"、",(0,r.jsx)(e.a,{href:"https://www.insteon.com/support-knowledgebase/get-started-2413s",rel:"noopener noreferrer",target:"_blank",children:"2413S"})," 和 ",(0,r.jsx)(e.a,{href:"https://www.insteon.com/powerlinc-modem-serial",rel:"noopener noreferrer",target:"_blank",children:"2412S"})," 型号。它也经过测试，可与 ",(0,r.jsx)(e.a,{href:"https://www.insteon.com/support-knowledgebase/2014/9/26/insteon-hub-owners-manual",rel:"noopener noreferrer",target:"_blank",children:"2242"})," 和 ",(0,r.jsx)(e.a,{href:"https://www.insteon.com/insteon-hub/",rel:"noopener noreferrer",target:"_blank",children:"2245"})," Hub 配合使用。"]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsxs)(e.em,{children:["如果您已将设备恢复出厂设置，请参阅",(0,r.jsx)(e.a,{href:"#recovering-after-factory-resetting-the-hub",children:"恢复出厂设置后的 Hub"})," 中的说明以了解后续操作。"]})}),`
`,(0,r.jsxs)(e.h2,{id:"前提条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"PLM（2413U、2412U 或串口 2413S/2412S）"}),"：调制解调器必须插入 Home Assistant 主机。请记下串口路径（例如 Linux 上的 ",(0,r.jsx)(e.code,{children:"/dev/ttyUSB0"}),"；请查看 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/hardware/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/hardware.svg",alt:"Open Settings > System > Hardware in your Home Assistant instance."})})," > ",(0,r.jsx)(e.strong,{children:"系统硬件"}),"）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Hub 版本 1（2242，2014 年之前）或 Hub 版本 2（2245）"}),"：Hub 必须在您的网络中可访问。请在路由器上为其保留一个固定 IP 地址。Hub 版本 1 使用端口 9761；Hub 版本 2 使用端口 25105。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Hub 版本 2 凭据"}),"：用户名和密码印在 Hub 底部的标签上。"]}),`
`,(0,r.jsxs)(e.li,{children:["Insteon 设备必须先与调制解调器配对，才能显示在 Home Assistant 中，可以通过之前的控制器设置完成，也可以在设置完成后使用 Insteon 面板中的",(0,r.jsx)(e.strong,{children:"添加设备"}),"功能进行配对。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 Insteon hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=insteon",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=insteon",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"Insteon"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.p,{className:"img",children:[`
`,(0,r.jsx)(e.img,{src:"/home-assistant/images/integrations/insteon/insteon-products.jpg",alt:"Overview of supported Insteon modems & hubs"}),`
支持的 Insteon 调制解调器和 Hub 概览
`]}),`
`,(0,r.jsxs)(e.h2,{id:"自动发现",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动发现",children:"#"}),"自动发现"]}),`
`,(0,r.jsxs)(e.p,{children:["自动发现首次运行时，",(0,r.jsx)(e.strong,{children:"任何已与调制解调器配对的设备"}),"都会被识别。此过程每个设备可能需要长达 60 秒。后续启动将使用缓存的设备信息，速度会快得多。如果某个设备在自动发现过程中未被识别，请触发该设备——例如按一下按钮——以强制该设备向调制解调器发送消息。之后该设备就会被发现。您可能需要触发该设备几次。如果设备仍未被识别，请按照",(0,r.jsx)(e.a,{href:"#insteon-configuration-panel",children:"Insteon 配置面板"}),"中的配对说明将设备重新与调制解调器配对。"]}),`
`,(0,r.jsxs)(e.h2,{id:"insteon-配置面板",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#insteon-配置面板",children:"#"}),"Insteon 配置面板"]}),`
`,(0,r.jsxs)(e.p,{className:"img",children:[`
`,(0,r.jsx)(e.img,{src:"/home-assistant/images/integrations/insteon/insteon-panel.png",alt:"Insteon configuration panel"}),`
Insteon 配置面板允许对 Insteon 设备和 Insteon 场景进行针对特定产品的配置。
`]}),`
`,(0,r.jsx)(e.p,{children:"要打开 Insteon 配置面板："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"Insteon"})," 集成。然后选择",(0,r.jsx)(e.strong,{children:"配置"}),"以打开 Insteon 配置面板。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"Insteon 配置面板中提供以下功能："}),`
`,(0,r.jsxs)(e.h3,{id:"添加设备",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加设备",children:"#"}),"添加设备"]}),`
`,(0,r.jsx)(e.p,{children:"要让任意两个 Insteon 设备相互通信，它们必须先配对。有关设备配对的概述，请阅读 Insteon 网站上关于[理解配对]的页面。要添加 Insteon 设备："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["打开 ",(0,r.jsx)(e.a,{href:"#insteon-configuration-panel",children:"Insteon 配置面板"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["按屏幕右下角的",(0,r.jsx)(e.strong,{children:"添加设备"}),"按钮。"]}),`
`,(0,r.jsxs)(e.li,{children:["使用以下选项填写",(0,r.jsx)(e.strong,{children:"添加设备"}),"对话框："]}),`
`]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"设备地址"}),"：输入设备的 Insteon 地址，例如 ",(0,r.jsx)(e.code,{children:"1A.2B.3C"}),"，以远程配对特定设备。并非所有设备都支持远程配对。如果设备不支持远程配对，请按设备上的 ",(0,r.jsx)(e.code,{children:"Set"})," 按钮使设备进入配对模式。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"配对多个设备"}),"：要在一次会话中添加多个设备，请勾选",(0,r.jsx)(e.strong,{children:"添加多个"}),"复选框。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"管理-insteon-场景",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#管理-insteon-场景",children:"#"}),"管理 Insteon 场景"]}),`
`,(0,r.jsxs)(e.p,{children:["可以使用 ",(0,r.jsx)(e.a,{href:"#insteon-configuration-panel",children:"Insteon 配置面板"}),"的",(0,r.jsx)(e.strong,{children:"场景"}),"选项卡创建、更改或删除 Insteon 场景。要控制 Insteon 场景，请参阅下方的",(0,r.jsx)(e.a,{href:"#controlling-insteon-scenes",children:"控制 Insteon 场景"}),"。"]}),`
`,(0,r.jsxs)(e.h3,{id:"设备概览",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备概览",children:"#"}),"设备概览"]}),`
`,(0,r.jsxs)(e.p,{children:["在 ",(0,r.jsx)(e.a,{href:"#insteon-configuration-panel",children:"Insteon 配置面板"}),"的设备列表中选择一个设备，即可打开该设备的",(0,r.jsx)(e.strong,{children:"概览"}),"选项卡。"]}),`
`,(0,r.jsxs)(e.p,{children:["该选项卡按设备本身的布局显示设备的按钮。选择一个按钮可以查看存储在设备上与该按钮相关的链接，分别列在",(0,r.jsx)(e.strong,{children:"控制"}),"和",(0,r.jsx)(e.strong,{children:"被控制"}),"之下。未与按钮关联的记录归入",(0,r.jsx)(e.strong,{children:"其他链接"}),"之下。",(0,r.jsx)(e.strong,{children:"All-Link 数据库"}),"选项卡列出所有记录。"]}),`
`,(0,r.jsxs)(e.p,{children:["所选按钮可能会出现两种警告。每种警告都提供",(0,r.jsx)(e.strong,{children:"添加默认链接"}),"操作，可将缺失的链接写入设备和调制解调器："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Home Assistant 没有指向此设备的控制链接"}),"：设备未存储指向调制解调器的响应者记录，因此 Home Assistant 无法控制它。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"使用此按钮时 Home Assistant 不会收到通知"}),"：设备未存储指向调制解调器的此按钮控制器记录，因此调制解调器不会在按钮被使用时收到通知。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"对于调制解调器本身，该选项卡列出其保存的 Insteon 场景以及 Home Assistant 可以控制的设备数量。"}),`
`,(0,r.jsxs)(e.h3,{id:"设备属性",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备属性",children:"#"}),"设备属性"]}),`
`,(0,r.jsxs)(e.p,{children:["Insteon 设备属性（例如 LED 亮度）可以使用 Insteon 配置面板进行管理。要查看设备的可用属性，请在 Insteon 配置面板的设备列表中选择该设备，然后选择",(0,r.jsx)(e.strong,{children:"属性"}),"选项卡。每种设备类型都有不同的属性集，并非所有设备都有属性。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"读取设备属性"}),"：从设备读取属性。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"更改设备属性"}),"：允许您从属性列表中选择特定属性并编辑属性值。这不会将更改写入设备。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"写入属性更改"}),"：使用",(0,r.jsx)(e.strong,{children:"写入设备"}),"菜单选项将属性更改保存到设备。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"撤销更改"}),"：在属性更改写入设备之前将其撤销。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"删除设备"}),"：从 Home Assistant 中删除 Insteon 设备，并移除调制解调器中对该设备的所有引用。可选地，它还可以移除其他 Insteon 设备中对该设备的所有引用。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"设备-all-link-数据库",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备-all-link-数据库",children:"#"}),"设备 All-Link 数据库"]}),`
`,(0,r.jsxs)(e.p,{children:["Insteon All-Link 数据库（ALDB）包含 Insteon 网络中指向其他设备的链接列表。All-Link 数据库可以使用 Insteon 配置面板进行管理。要查看设备的 All-Link 数据库，请在 Insteon 配置面板的设备列表中选择该设备，然后选择 ",(0,r.jsx)(e.strong,{children:"All-Link 数据库"}),"选项卡。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"读取 All-Link 数据库"}),"：使用",(0,r.jsx)(e.strong,{children:"从设备加载"}),"菜单选项从设备读取当前 ALDB 记录。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"添加记录"}),"：使用",(0,r.jsx)(e.strong,{children:"创建 ALDB 记录"}),"菜单选项向 All-Link 数据库添加记录。这不会写入设备。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"修改记录"}),"：要修改现有记录，请选择该记录并使用对话框根据需要更改记录。这不会写入设备。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"添加默认链接"}),"：ALDB 中需要存在一组默认记录，设备才能与调制解调器正确通信。使用",(0,r.jsx)(e.strong,{children:"添加默认链接"}),"菜单选项将这些链接添加到设备。这",(0,r.jsx)(e.strong,{children:"会"}),"写入设备。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"将更改写入设备"}),"：将添加或更改的记录写入设备。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"撤销更改"}),"：在 ALDB 记录更改写入设备之前将其撤销。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"删除设备"}),"：从 Home Assistant 中删除 Insteon 设备，并移除调制解调器中对该设备的所有引用。可选地，它还可以移除其他 Insteon 设备中对该设备的所有引用。"]}),`
`]}),`
`,(0,r.jsx)(t.P,{type:"tip",title:"Tip",children:(0,r.jsx)(e.p,{children:`
如果您选择使用 Insteon 应用程序，建议使用该应用程序添加设备和场景。Home Assistant 也会看到这些设备和场景。但在 Home Assistant 中添加的设备和场景不会出现在 Insteon 应用程序中。`})}),`
`,(0,r.jsx)(t.P,{type:"warning",title:"Warning",children:(0,r.jsxs)(e.p,{children:[`
编辑设备的 All-Link 数据库可能导致设备失去响应。如果发生这种情况，只需使用上方`,(0,r.jsx)(e.a,{href:"#add-device",children:"添加设备"}),"的说明将设备重新与调制解调器配对即可。"]})}),`
`,(0,r.jsxs)(e.h3,{id:"实用工具",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实用工具",children:"#"}),"实用工具"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"更改调制解调器连接"}),"：重新配置调制解调器连接信息，例如 USB 端口或 Hub IP 地址。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"配置设备覆盖"}),"：添加或移除设备覆盖。请参阅下方的",(0,r.jsx)(e.a,{href:"#device-overrides",children:"设备覆盖"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"删除设备"}),"：使用设备的 Insteon 地址从网络中删除 Insteon 设备。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"缺失的调制解调器链接"}),"：读取每个设备的链接数据库，列出 Home Assistant 无法控制的设备，以及使用情况未上报给 Home Assistant 的按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"控制-insteon-场景",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制-insteon-场景",children:"#"}),"控制 Insteon 场景"]}),`
`,(0,r.jsxs)(e.p,{children:["Insteon 场景通过自动化和脚本进行控制。使用 ",(0,r.jsx)(e.a,{href:"/home-assistant/actions/insteon.scene_on/index.html",children:"Scene on"})," 动作打开场景，使用 ",(0,r.jsx)(e.a,{href:"/home-assistant/actions/insteon.scene_off/index.html",children:"Scene off"})," 动作关闭场景。两者都需要 Insteon 组号或场景号。"]}),`
`,(0,r.jsxs)(e.h2,{id:"事件和-mini-remote",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件和-mini-remote",children:"#"}),"事件和 Mini-Remote"]}),`
`,(0,r.jsx)(e.p,{children:"Mini-Remote 设备不会作为 Home Assistant 实体出现，它们会生成事件。以下事件可用："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"insteon.button_on"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"address"}),"：（必需）小写且不带点的 Insteon 设备地址（例如 1a2b3c）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"button"}),"：（可选）小写的按钮 ID。对于 4 按钮遥控器，取值为 ",(0,r.jsx)(e.code,{children:"a"})," 到 ",(0,r.jsx)(e.code,{children:"d"}),"。对于 8 按钮遥控器，取值为 ",(0,r.jsx)(e.code,{children:"a"})," 到 ",(0,r.jsx)(e.code,{children:"h"}),"。对于单按钮遥控器，此字段不使用。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"insteon.button_off"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"address"}),"：（必需）小写且不带点的 Insteon 设备地址（例如 1a2b3c）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"button"}),"：（可选）小写的按钮 ID。对于 4 按钮遥控器，取值为 a 到 d。对于 8 按钮遥控器，取值为 ",(0,r.jsx)(e.code,{children:"a"})," 到 ",(0,r.jsx)(e.code,{children:"h"}),"。对于单按钮遥控器，此字段不使用。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"这使得 mini-remote 可以被配置为自动化的触发器。以下是如何在自动化中使用这些事件的示例："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"  # 4 or 8 button remote with button c pressed"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Turn a light on"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        event_type"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" insteon.button_on"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        event_data"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          address"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 1a2b3c"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          button"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" c"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    conditions"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.some_light"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        state"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "off"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.turn_on"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.some_light"})]}),`
`,(0,r.jsx)(e.span,{className:"line"}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"  # single button remote"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Turn a light off"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        event_type"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" insteon.button_off"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        event_data"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          address"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 1a2b3c"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    conditions"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.some_light"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        state"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.turn_off"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.some_light"})]})]})})}),`
`,(0,r.jsxs)(e.h2,{id:"动作列表",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"设备覆盖",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备覆盖",children:"#"}),"设备覆盖"]}),`
`,(0,r.jsx)(t.P,{type:"warning",title:"Warning",children:(0,r.jsx)(e.p,{children:`
设备覆盖不用于向 Insteon 集成添加设备。它们仅用于已正确与 Insteon 调制解调器配对但未出现在 Home Assistant 中的设备。`})}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"设备覆盖"}),"功能有两个主要用途："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"在自动发现过程中没有响应的设备。这在电池供电的设备中很常见。在使用设备覆盖之前，请先触发该设备几次，它很可能会被 Home Assistant 发现。"}),`
`,(0,r.jsx)(e.li,{children:"尚未完全开发的设备。这允许将未知设备映射到与另一设备运行方式类似的设备。"}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["可以使用 ",(0,r.jsx)(e.a,{href:"#insteon-configuration-panel",children:"Insteon 配置面板"}),"设置设备覆盖。"]}),`
`,(0,r.jsxs)(e.h2,{id:"恢复出厂设置后的-hub",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#恢复出厂设置后的-hub",children:"#"}),"恢复出厂设置后的 Hub"]}),`
`,(0,r.jsx)(e.p,{children:"2022 年 4 月 Insteon 应用程序停止工作时，许多用户尝试将其 Insteon Hub 恢复出厂设置。如果您是其中之一，可以执行以下步骤将其连接到 Home Assistant，并让所有设备重新正常工作。"}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"登录 Home Assistant 并添加 Insteon 集成。如果您使用的是 2245-xxx，请选择 Insteon Hub v2；如果您使用的是 2242-xxx，请选择 Hub V1。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明添加集成。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"您需要 Hub 的 IP 地址，应该可以在网络路由器上找到。具体操作请参阅您的路由器的文档。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"如果您使用的是 Hub v2，您需要默认用户名和密码，它们印在 Hub 底部。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["使用通过 ",(0,r.jsx)(e.a,{href:"#insteon-configuration-panel",children:"Insteon 配置面板"}),"向 Insteon 集成添加设备的说明，将设备添加到 Hub。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"一旦您的设备重新与 Hub 配对，它们将自动出现在 Home Assistant 中。"}),`
`,(0,r.jsxs)(e.h2,{id:"移除集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。"}),`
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
`,(0,r.jsxs)(e.p,{children:["移除集成不会改变 Insteon 网络本身。设备仍与调制解调器保持配对，并继续通过其现有链接工作。如果您要淘汰调制解调器，请先对每个设备使用 Insteon 面板中的",(0,r.jsx)(e.strong,{children:"删除设备"}),"功能。这会移除每个设备中存储的指向调制解调器的链接，并且需要调制解调器仍处于连接状态。将调制解调器恢复出厂设置是不够的：它只会清除调制解调器自身的链接数据库，而存储在您设备中的记录仍会指向它。"]})]})}function o(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(l,{...s})}):l(s)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Finsteon.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"自动发现",text:"自动发现",depth:2},{id:"insteon-配置面板",text:"Insteon 配置面板",depth:2},{id:"添加设备",text:"添加设备",depth:3},{id:"管理-insteon-场景",text:"管理 Insteon 场景",depth:3},{id:"设备概览",text:"设备概览",depth:3},{id:"设备属性",text:"设备属性",depth:3},{id:"设备-all-link-数据库",text:"设备 All-Link 数据库",depth:3},{id:"实用工具",text:"实用工具",depth:3},{id:"控制-insteon-场景",text:"控制 Insteon 场景",depth:2},{id:"事件和-mini-remote",text:"事件和 Mini-Remote",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"设备覆盖",text:"设备覆盖",depth:2},{id:"恢复出厂设置后的-hub",text:"恢复出厂设置后的 Hub",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Insteon",headingTitle:"Insteon",frontmatter:{title:"Insteon",ha_release:.39,ha_domain:"insteon",ha_integration_type:"hub",ha_category:["Wireless protocols"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@teharris1","@ssyrell","@connorgallopo"],ha_platforms:["binary_sensor","climate","cover","fan","light","lock","switch"],description:"有关如何在 Home Assistant 中本地设置 Insteon 调制解调器（PLM 或 Hub）的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何在 Home Assistant 中本地设置 Insteon 调制解调器（PLM 或 Hub）的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:o})}}]);