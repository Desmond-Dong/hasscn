"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["03e"],{iEm(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),d=r.r("A");function l(e){let s={a:"a",br:"br",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"lcn",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#lcn",children:"#"}),"LCN"]}),`
`,(0,n.jsxs)(s.p,{children:["Home Assistant 的 ",(0,n.jsx)(s.strong,{children:"LCN"})," 集成允许您连接到 ",(0,n.jsx)(s.a,{href:"https://www.lcn.eu/",rel:"noopener noreferrer",target:"_blank",children:"LCN"})," 硬件设备。"]}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"该集成需要一个未使用的 LCN-PCHK 耦合软件许可证（版本 >2.8）以及一个 LCN 硬件耦合器。"}),`
`,(0,n.jsx)(s.li,{children:`或者，也可以使用提供至少两个 PCHK 许可证的 LCN-VISU 或 LCN-PKE 耦合器。
通过这种设置，可以向 LCN 模块发送命令以及从 LCN 模块接收命令。`}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"lcn"})," 集成允许连接到多个硬件耦合器。对于每个耦合器，都需要创建一个新的集成条目。"]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 LCN hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=lcn",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=lcn",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"LCN"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"要设置该集成，您需要提供以下信息："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Name"})}),"：用于标识集成条目的名称"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"IP address"})}),"：PCHK 服务器的 IP 地址或主机名"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Port"})}),"：PCHK 服务器使用的端口"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Username"})}),"：在 PCHK 服务器上进行授权的用户名"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Password"})}),"：在 PCHK 服务器上进行授权的密码"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Segment coupler scan attempts"})}),"：在您的安装中查找段耦合器的尝试次数。如果并非所有段耦合器都能被正确识别，请增加此数字。如果您的安装中没有段耦合器，请将此数字保持为 0。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Dimming mode"})}),"：用于所有 LCN 模块输出调光的步数。此设置取决于系统，并取决于所安装 LCN 模块的功能。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Request acknowledgement from modules"})}),"：LCN 模块可以为接收到的命令发送确认消息。如果未收到此确认，命令将被重新发送。但是，启用确认会增加总线流量，如果安装中有许多模块，可能会导致消息丢失。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"支持的设备类型",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备类型",children:"#"}),"支持的设备类型"]}),`
`,(0,n.jsx)(s.p,{children:"目前 Home Assistant 中支持以下设备类型："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#binary-sensor",children:"二进制传感器"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#climate",children:"气候"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#cover",children:"卷帘"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#light",children:"灯"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#scene",children:"场景"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#sensor",children:"传感器"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#switch",children:"开关"})}),`
`]}),`
`,(0,n.jsx)(d.P,{type:"note",title:"Note",children:(0,n.jsxs)(s.p,{children:[`
已实现的平台并未涵盖 LCN 系统的全部功能。
因此，`,(0,n.jsx)(s.code,{children:"lcn"})," 集成提供了多种",(0,n.jsx)(s.a,{href:"#events",children:"事件"}),"、",(0,n.jsx)(s.a,{href:"#device-triggers",children:"设备触发器"}),"和",(0,n.jsx)(s.a,{href:"#actions",children:"动作"}),`。
它们非常适合在自动化脚本中使用，或用于 `,(0,n.jsx)(s.code,{children:"template"})," 平台。"]})}),`
`,(0,n.jsxs)(s.h2,{id:"设置设备和实体",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置设备和实体",children:"#"}),"设置设备和实体"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"lcn"})," 硬件模块和组由 Home Assistant ",(0,n.jsx)(s.em,{children:"设备"}),"表示。每个 ",(0,n.jsx)(s.code,{children:"lcn"})," 模块的外围设备由 Home Assistant ",(0,n.jsx)(s.em,{children:"实体"}),"表示。外围设备例如是模块的输出端口、继电器和变量。请参阅每个",(0,n.jsx)(s.a,{href:"#platforms",children:"平台"}),"的说明，以了解哪个外围设备应使用哪个实体。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"lcn"})," 设备和实体的配置完全通过 Web 用户界面（配置面板）完成。"]}),`
`,(0,n.jsxs)(s.p,{children:["将该集成添加到 Home Assistant 后，您可以在 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integration/?domain=lcn",rel:"noopener noreferrer",target:"_blank",children:"LCN 集成页面"}),"上选择相应集成条目旁边的",(0,n.jsx)(s.strong,{children:"配置"}),"按钮来访问 ",(0,n.jsx)(s.code,{children:"lcn"})," 配置面板。"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/lcn/lcn_integration_configuration.png",alt:"集成配置"})}),`
`,(0,n.jsxs)(s.h2,{id:"配置面板",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置面板",children:"#"}),"配置面板"]}),`
`,(0,n.jsx)(s.p,{children:"在 LCN 配置面板中，您可以在 Home Assistant 内配置您的 LCN 模块、组和实体。"}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/lcn/lcn_device_page.png",alt:"LCN 配置面板"})}),`
`,(0,n.jsxs)(s.h3,{id:"配置设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置设备",children:"#"}),"配置设备"]}),`
`,(0,n.jsxs)(s.p,{children:["您可以直接从配置面板添加和删除模块和组。添加后，它们将作为设备出现在 Home Assistant 中，可用于在脚本或自动化中触发",(0,n.jsx)(s.a,{href:"#actions",children:"特定动作"}),"。有关示例，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/action/index.html",children:"自动化和脚本中的动作"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"模块 / 组"}),"选项卡提供已配置的 LCN 模块和组的概览，显示它们的名称、ID 和段 ID。LCN 配置面板会尝试从 LCN 模块派生名称；如果模块没有名称或属于某个组，则会分配一个标准名称。"]}),`
`,(0,n.jsxs)(s.h4,{id:"扫描模块",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#扫描模块",children:"#"}),"扫描模块"]}),`
`,(0,n.jsxs)(s.p,{children:["要启动对总线上 LCN 模块的扫描，请在右上角选择三个点 [mdi:dots-vertical] 菜单，然后选择",(0,n.jsx)(s.strong,{children:"扫描模块"}),"。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"结果"}),"：此过程会轮询每个模块的名称和序列号。"]}),`
`,(0,n.jsx)(s.li,{children:"当收到所有模块的响应后，它们将列在设备列表中。"}),`
`,(0,n.jsx)(s.li,{children:"扫描模块可能需要几秒钟。过程完成后，弹出对话框将自动关闭。"}),`
`]}),`
`,(0,n.jsxs)(s.h4,{id:"添加设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加设备",children:"#"}),"添加设备"]}),`
`,(0,n.jsx)(s.p,{children:"如果模块扫描失败或模块在总线上不可用，您可以手动添加它。组也可以手动创建。"}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["要手动添加模块或组，请选择",(0,n.jsx)(s.strong,{children:"创建模块/组"}),"按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["选择您要添加模块还是组，并输入所需的 ",(0,n.jsx)(s.code,{children:"segment id"})," 和模块/组 ",(0,n.jsx)(s.code,{children:"id"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/lcn/lcn_create_device.png",alt:"创建模块/组对话框"})}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["要添加新设备，请选择",(0,n.jsx)(s.strong,{children:"创建"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h4,{id:"删除设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#删除设备",children:"#"}),"删除设备"]}),`
`,(0,n.jsx)(s.p,{children:"要删除单个设备，请选择其旁边的垃圾桶图标。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"结果"}),"：这将从设备列表和 Home Assistant 中删除该设备，包括所有关联的实体。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["要一次删除多个设备，请启用选择模式。选择所需的条目，然后在右上角选择",(0,n.jsx)(s.strong,{children:"删除所选"}),"。"]}),`
`,(0,n.jsxs)(s.h3,{id:"配置实体",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置实体",children:"#"}),"配置实体"]}),`
`,(0,n.jsxs)(s.p,{children:["为所有设备配置的实体列在",(0,n.jsx)(s.strong,{children:"实体"}),"选项卡中。"]}),`
`,(0,n.jsxs)(s.p,{children:["要查看特定设备（模块或组）的实体，请在",(0,n.jsx)(s.strong,{children:"模块 / 组"}),"选项卡中选择该设备条目。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"结果"}),"：将打开",(0,n.jsx)(s.strong,{children:"实体"}),"选项卡，显示所选设备的实体。"]}),`
`,(0,n.jsx)(s.li,{children:"要应用自定义过滤器，请启用过滤选项。"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/lcn/lcn_entities_page.png",alt:"创建模块/组对话框"})}),`
`,(0,n.jsxs)(s.h4,{id:"添加实体",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加实体",children:"#"}),"添加实体"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["要创建新实体，请选择",(0,n.jsx)(s.strong,{children:"创建实体"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[`从下拉菜单中，选择要为其创建实体的模块或组。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"如果应用了单个模块或组过滤器，它将被预先选中。"}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/lcn/lcn_create_entity.png",alt:"创建实体对话框"})}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`为实体选择域（平台）并输入名称。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"您稍后可以在 Home Assistant 实体设置中更改此名称。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["根据所选的域，将显示其他选项。要将实体添加到列表和 Home Assistant，请输入所需信息并选择",(0,n.jsx)(s.strong,{children:"创建"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h4,{id:"删除实体",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#删除实体",children:"#"}),"删除实体"]}),`
`,(0,n.jsx)(s.p,{children:"要删除单个实体，请选择其旁边的垃圾桶图标。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"结果"}),"：这将从列表和 Home Assistant 中删除该实体。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["要删除多个实体，请启用选择模式，选择所需的条目，然后在右上角选择",(0,n.jsx)(s.strong,{children:"删除所选"}),"。"]}),`
`,(0,n.jsxs)(s.h4,{id:"显示实体属性",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#显示实体属性",children:"#"}),"显示实体属性"]}),`
`,(0,n.jsx)(s.p,{children:"创建实体后，您可以查看和配置其属性。"}),`
`,(0,n.jsx)(s.p,{children:"在实体列表中选择该实体。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"这将打开 Home Assistant 实体属性对话框，允许您像在通用 Home Assistant 实体配置面板中那样配置实体。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"平台",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#平台",children:"#"}),"平台"]}),`
`,(0,n.jsxs)(s.h3,{id:"二进制传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"lcn"})," 二进制传感器平台允许监控以下 ",(0,n.jsx)(s.a,{href:"https://www.lcn.eu/",rel:"noopener noreferrer",target:"_blank",children:"LCN"})," 二进制数据源："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"二进制硬件传感器"}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["二进制传感器可用于自动化脚本中，或与 ",(0,n.jsx)(s.code,{children:"template"})," 平台结合使用。"]}),`
`,(0,n.jsxs)(s.h3,{id:"气候",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#气候",children:"#"}),"气候"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"lcn"})," 气候平台允许控制 ",(0,n.jsx)(s.a,{href:"https://www.lcn.eu/",rel:"noopener noreferrer",target:"_blank",children:"LCN"}),` 气候调节器。
此平台依赖于模块调节器的正确配置，这必须在 LCN-PRO 编程软件中完成。
您至少需要指定当前温度的变量和目标温度的设定点变量。
如果控制设置为可锁定，则可以打开/关闭调节器。`]}),`
`,(0,n.jsx)(d.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(s.p,{children:[`
如果您打算将调节工作交给 Home Assistant，您应该考虑将`,(0,n.jsx)(s.a,{href:"/home-assistant/integrations/generic_thermostat/index.html",children:"通用恒温器"}),"与 ",(0,n.jsx)(s.a,{href:"#sensor",children:"LCN 传感器"}),"和 ",(0,n.jsx)(s.a,{href:"#switch",children:"LCN 开关"}),"结合使用。"]})}),`
`,(0,n.jsxs)(s.h3,{id:"卷帘",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#卷帘",children:"#"}),"卷帘"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"lcn"})," 卷帘平台允许控制已配置为电机控制器的 ",(0,n.jsx)(s.a,{href:"https://www.lcn.eu/",rel:"noopener noreferrer",target:"_blank",children:"LCN"}),` 继电器和输出端口。
请参阅`,(0,n.jsx)(s.a,{href:"#motors",children:"电机表"}),"以了解哪个电机使用哪个模块外围设备。"]}),`
`,(0,n.jsxs)(s.p,{children:["仅适用于固件版本早于 190C 的模块：",(0,n.jsx)(s.br,{}),`
配置允许可选地定义反向时间。这是在切换电机电流期间等待的时间。
仅在使用模块的输出端口驱动卷帘时才应定义反向时间。对于所有其他配置，反向时间必须在 LCN Pro 软件中定义。
对于反向时间，您可以选择以下常量之一：`,(0,n.jsx)(s.code,{children:"RT70"}),"（70ms）、",(0,n.jsx)(s.code,{children:"RT600"}),"（600ms）、",(0,n.jsx)(s.code,{children:"RT1200"}),"（1.2s）。"]}),`
`,(0,n.jsx)(d.P,{type:"important",title:"Important",children:(0,n.jsx)(s.p,{children:`
如果您使用模块的输出端口进行电机控制，请确保您已在 LCN Pro 软件中将输出端口配置为电机控制器！
否则，输出端口之间不会相互联锁，您将面临损坏电机的风险。`})}),`
`,(0,n.jsxs)(s.h3,{id:"灯",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯",children:"#"}),"灯"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"lcn"})," 灯平台允许控制以下 ",(0,n.jsx)(s.a,{href:"https://www.lcn.eu/",rel:"noopener noreferrer",target:"_blank",children:"LCN"})," 端口："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"（可调光的）输出端口"}),`
`,(0,n.jsx)(s.li,{children:"继电器"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"场景",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#场景",children:"#"}),"场景"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"lcn"})," 场景平台允许激活之前编程的 ",(0,n.jsx)(s.a,{href:"https://www.lcn.eu/",rel:"noopener noreferrer",target:"_blank",children:"LCN"})," 场景。"]}),`
`,(0,n.jsxs)(s.h3,{id:"传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"lcn"})," 传感器平台允许监控以下 ",(0,n.jsx)(s.a,{href:"https://www.lcn.eu/",rel:"noopener noreferrer",target:"_blank",children:"LCN"})," 数据源："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"变量"}),`
`,(0,n.jsx)(s.li,{children:"调节器设定点"}),`
`,(0,n.jsx)(s.li,{children:"阈值"}),`
`,(0,n.jsx)(s.li,{children:"S0 输入"}),`
`,(0,n.jsx)(s.li,{children:"LED 状态"}),`
`,(0,n.jsx)(s.li,{children:"逻辑运算状态"}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["传感器可用于自动化脚本中，或与 ",(0,n.jsx)(s.code,{children:"template"})," 平台结合使用。"]}),`
`,(0,n.jsx)(d.P,{type:"important",title:"Important",children:(0,n.jsx)(s.p,{children:`
请确保 LCN 模块已正确配置以提供所请求的值。
否则，模块可能会表现出意外行为或返回错误消息。`})}),`
`,(0,n.jsxs)(s.h3,{id:"开关",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"lcn"})," 开关平台允许控制以下 ",(0,n.jsx)(s.a,{href:"https://www.lcn.eu/",rel:"noopener noreferrer",target:"_blank",children:"LCN"})," 端口："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"输出端口"}),`
`,(0,n.jsx)(s.li,{children:"继电器"}),`
`,(0,n.jsx)(s.li,{children:"调节器的锁定状态"}),`
`,(0,n.jsx)(s.li,{children:"按键的锁定状态"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"附加功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#附加功能",children:"#"}),"附加功能"]}),`
`,(0,n.jsxs)(s.h3,{id:"应答器指纹传感器和密码锁",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#应答器指纹传感器和密码锁",children:"#"}),"应答器、指纹传感器和密码锁"]}),`
`,(0,n.jsxs)(s.p,{children:[`要使用 LCN 应答器、指纹传感器或密码锁，请确保在 LCN-PRO 软件中启用并正确配置相应模块的 I-port 属性。
LCN 应答器、指纹和密码锁由一个六位十六进制代码标识（例如 `,(0,n.jsx)(s.em,{children:"123abc"}),`）。
如果接收到代码，将触发相应的事件（`,(0,n.jsx)(s.a,{href:"#event-lcn_transponder",children:"应答器事件"}),"、",(0,n.jsx)(s.a,{href:"#event-lcn_fingerprint",children:"指纹事件"}),"、",(0,n.jsx)(s.a,{href:"#event-lcn_codelock",children:"密码锁事件"}),`），
并可用于触发自动化。
或者，您可以使用相应的`,(0,n.jsx)(s.a,{href:"#device-triggers",children:"设备触发器"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:"示例："}),`
`,(0,n.jsxs)(s.p,{children:["此示例展示了如何使用 Home Assistant 的模板引擎提取 ",(0,n.jsx)(s.code,{children:"event_data"}),` 并在条件中使用。
在应答器事件上触发，并确保接收到的代码在给定列表中：`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" lcn_transponder"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  conditions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"{{ trigger.event.data.code in ['aabbcc', 'ddeeff', '112233'] }}\""})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"    ..."})})]})})}),`
`,(0,n.jsxs)(s.p,{children:["更多示例可以在",(0,n.jsx)(s.a,{href:"#events",children:"事件部分"}),"中找到。"]}),`
`,(0,n.jsxs)(s.h3,{id:"遥控器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#遥控器",children:"#"}),"遥控器"]}),`
`,(0,n.jsxs)(s.p,{children:[`要使用 LCN 遥控器（例如 LCN-RT 或 LCN-RT16），请确保在 LCN-PRO 软件中启用相应模块的 I-port 属性，并将其行为正确配置为“IR access control”（红外访问控制）。
在此配置下，每个遥控器都由一个六位十六进制代码标识（例如 `,(0,n.jsx)(s.em,{children:"123abc"}),`）。
如果接收到来自遥控器的命令，将触发相应的事件（`,(0,n.jsx)(s.a,{href:"#event-lcn_transponder",children:"应答器事件"}),`），
并可用于触发自动化。除了发送的代码外，还会传输按下的按键和按键动作。
或者，您可以使用相应的`,(0,n.jsx)(s.a,{href:"#device-triggers",children:"设备触发器"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["示例可以在",(0,n.jsx)(s.a,{href:"#events",children:"事件部分"}),"中找到。"]}),`
`,(0,n.jsxs)(s.h3,{id:"发送给-pchk-主机home-assistant的-lcn-命令",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#发送给-pchk-主机home-assistant的-lcn-命令",children:"#"}),"发送给 PCHK 主机（Home Assistant）的 LCN 命令"]}),`
`,(0,n.jsxs)(s.p,{children:["LCN 模块不仅可以被编程为向其他模块/组发送命令，还可以向 LCN 集成中配置的 PCHK 主机发送命令。这些命令会直接传递给 Home Assistant 并可以进行评估。仅支持 ",(0,n.jsx)(s.em,{children:"send keys"}),"（旧版）命令。"]}),`
`,(0,n.jsxs)(s.p,{children:["在 LCN-PRO 中，将 ",(0,n.jsx)(s.em,{children:"send keys"}),` 命令（仅支持“A-C former command”）编程到某个按键上。对于目标地址，
手动输入 PCHK 主机 id（默认：4）。根据需要选择按键和按键动作。`]}),`
`,(0,n.jsxs)(s.p,{children:["当接收到 ",(0,n.jsx)(s.em,{children:"send keys"})," 命令时，LCN 集成将为每个配置的按键触发一个 ",(0,n.jsx)(s.a,{href:"#event-lcn_send_keys",children:"send keys 事件"}),`。
这些事件可用于触发自动化。
或者，您可以使用相应的`,(0,n.jsx)(s.a,{href:"#device-triggers",children:"设备触发器"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["示例可以在",(0,n.jsx)(s.a,{href:"#events",children:"事件部分"}),"中找到。"]}),`
`,(0,n.jsx)(d.P,{type:"note",title:"Note",children:(0,n.jsx)(s.p,{children:`
仅评估从模块的物理按键发送的命令。LCN-PRO 软件中的“Test command”按钮不会被评估，因此不能用于测试目的。`})}),`
`,(0,n.jsxs)(s.h2,{id:"事件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件",children:"#"}),"事件"]}),`
`,(0,n.jsxs)(s.p,{children:[`LCN 系统中有一些功能并未由该集成为常规实体公开，而是作为事件公开。
例如遥控器（发射器）的按键按下、应答器检测、指纹传感器以及所谓的 `,(0,n.jsx)(s.em,{children:"send keys"})," 事件。"]}),`
`,(0,n.jsx)(d.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(s.p,{children:[`
如果您觉得在脚本化自动化中处理事件很困难，您也可以使用`,(0,n.jsx)(s.a,{href:"#device-triggers",children:"设备触发器"}),`，
它可以通过 UI 进行自动化设计。`]})}),`
`,(0,n.jsxs)(s.p,{children:["所有事件在其 ",(0,n.jsx)(s.code,{children:"event_data"})," 中都有一些共同的属性，用于标识发送的 LCN 硬件模块（例如，应答器所连接的模块）："]}),`

























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"事件负载"}),(0,n.jsx)(s.th,{children:"描述"}),(0,n.jsx)(s.th,{children:"值"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"device_id"})}),(0,n.jsx)(s.td,{children:"LCN 模块的内部设备 id"}),(0,n.jsx)(s.td,{children:"string"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"segment_id"})}),(0,n.jsx)(s.td,{children:"模块的段 id"}),(0,n.jsx)(s.td,{children:"5..128"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"module_id"})}),(0,n.jsx)(s.td,{children:"模块 id"}),(0,n.jsx)(s.td,{children:"5..254"})]})]})]}),`
`,(0,n.jsx)(s.p,{children:`此外，每个事件都有其自己的特殊属性，如下所述。
所有特殊属性都是可选的，可以用作补充过滤器。`}),`
`,(0,n.jsxs)(s.h3,{id:"事件lcn_transmitter",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件lcn_transmitter",children:"#"}),"事件：",(0,n.jsx)(s.code,{children:"lcn_transmitter"})]}),`
`,(0,n.jsxs)(s.p,{children:["如果接收到 LCN 遥控器命令，将触发 ",(0,n.jsx)(s.code,{children:"lcn_transmitter"})," 事件。"]}),`






























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"特殊负载"}),(0,n.jsx)(s.th,{children:"描述"}),(0,n.jsx)(s.th,{children:"值"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"code"})}),(0,n.jsx)(s.td,{children:"发射器代码"}),(0,n.jsx)(s.td,{children:"string（6 个十六进制值）"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"level"})}),(0,n.jsx)(s.td,{children:"按键层级"}),(0,n.jsx)(s.td,{children:"0..4"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"key"})}),(0,n.jsx)(s.td,{children:"按键"}),(0,n.jsx)(s.td,{children:"0..4"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"action"})}),(0,n.jsx)(s.td,{children:"按键动作"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"hit"}),"、",(0,n.jsx)(s.code,{children:"make"}),"、",(0,n.jsx)(s.code,{children:"break"})]})]})]})]}),`
`,(0,n.jsx)(s.p,{children:"示例："}),`
`,(0,n.jsxs)(s.p,{children:["只要接收硬件连接到段 0 中的模块 7，当代码为 ",(0,n.jsx)(s.em,{children:"123abc"})," 的遥控器上的任何按键被 ",(0,n.jsx)(s.code,{children:"hit"})," 时，触发器就会触发。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" lcn_transmitter"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        segment_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        module_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 7"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        code"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 123abc"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" hit"})]})]})})}),`
`,(0,n.jsxs)(s.h3,{id:"事件lcn_transponder",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件lcn_transponder",children:"#"}),"事件：",(0,n.jsx)(s.code,{children:"lcn_transponder"})]}),`
`,(0,n.jsxs)(s.p,{children:["如果接收到 LCN 应答器命令，将触发 ",(0,n.jsx)(s.code,{children:"lcn_transponder"})," 事件。"]}),`















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"特殊负载"}),(0,n.jsx)(s.th,{children:"描述"}),(0,n.jsx)(s.th,{children:"值"})]})}),(0,n.jsx)(s.tbody,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"code"})}),(0,n.jsx)(s.td,{children:"应答器代码"}),(0,n.jsx)(s.td,{children:"string（6 个十六进制值）"})]})})]}),`
`,(0,n.jsx)(s.p,{children:"示例："}),`
`,(0,n.jsxs)(s.p,{children:["只要在任何硬件模块上检测到代码为 ",(0,n.jsx)(s.em,{children:"123abc"})," 的应答器，触发器就会触发。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" lcn_transponder"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        code"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 123abc"})]})]})})}),`
`,(0,n.jsxs)(s.h3,{id:"事件lcn_fingerprint",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件lcn_fingerprint",children:"#"}),"事件：",(0,n.jsx)(s.code,{children:"lcn_fingerprint"})]}),`
`,(0,n.jsxs)(s.p,{children:["如果接收到 LCN 指纹命令，将触发 ",(0,n.jsx)(s.code,{children:"lcn_fingerprint"})," 事件。"]}),`















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"特殊负载"}),(0,n.jsx)(s.th,{children:"描述"}),(0,n.jsx)(s.th,{children:"值"})]})}),(0,n.jsx)(s.tbody,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"code"})}),(0,n.jsx)(s.td,{children:"指纹代码"}),(0,n.jsx)(s.td,{children:"string（6 个十六进制值）"})]})})]}),`
`,(0,n.jsx)(s.p,{children:"示例："}),`
`,(0,n.jsxs)(s.p,{children:["只要在任何硬件模块上检测到代码为 ",(0,n.jsx)(s.em,{children:"123abc"})," 的指纹，触发器就会触发。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" lcn_fingerprint"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        code"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 123abc"})]})]})})}),`
`,(0,n.jsxs)(s.h3,{id:"事件lcn_codelock",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件lcn_codelock",children:"#"}),"事件：",(0,n.jsx)(s.code,{children:"lcn_codelock"})]}),`
`,(0,n.jsxs)(s.p,{children:["如果接收到 LCN 密码锁命令，将触发 ",(0,n.jsx)(s.code,{children:"lcn_codelock"})," 事件。"]}),`















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"特殊负载"}),(0,n.jsx)(s.th,{children:"描述"}),(0,n.jsx)(s.th,{children:"值"})]})}),(0,n.jsx)(s.tbody,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"code"})}),(0,n.jsx)(s.td,{children:"密码锁代码"}),(0,n.jsx)(s.td,{children:"string（6 个十六进制值）"})]})})]}),`
`,(0,n.jsx)(s.p,{children:"示例："}),`
`,(0,n.jsxs)(s.p,{children:["只要在任何硬件模块上激活了代码为 ",(0,n.jsx)(s.em,{children:"123abc"})," 的密码锁，触发器就会触发。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" lcn_codelock"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        code"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 123abc"})]})]})})}),`
`,(0,n.jsxs)(s.h3,{id:"事件lcn_send_keys",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件lcn_send_keys",children:"#"}),"事件：",(0,n.jsx)(s.code,{children:"lcn_send_keys"})]}),`
`,(0,n.jsxs)(s.p,{children:["如果 PCHK 主机接收到 ",(0,n.jsx)(s.em,{children:"send keys"})," 命令，将触发 ",(0,n.jsx)(s.code,{children:"lcn_send_keys"})," 事件。"]}),`




















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"特殊负载"}),(0,n.jsx)(s.th,{children:"描述"}),(0,n.jsx)(s.th,{children:"值"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"key"})}),(0,n.jsx)(s.td,{children:"LCN 按键"}),(0,n.jsx)(s.td,{children:"a1..c8"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"action"})}),(0,n.jsx)(s.td,{children:"按键动作"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"hit"}),"、",(0,n.jsx)(s.code,{children:"make"}),"、",(0,n.jsx)(s.code,{children:"break"})]})]})]})]}),`
`,(0,n.jsx)(s.p,{children:"示例："}),`
`,(0,n.jsxs)(s.p,{children:["只要 PCHK 主机接收到对按键 ",(0,n.jsx)(s.code,{children:"a1"})," 发出 ",(0,n.jsx)(s.code,{children:"hit"})," 的命令，触发器就会触发。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" lcn_send_keys"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        key"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" a1"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" hit"})]})]})})}),`
`,(0,n.jsxs)(s.h2,{id:"设备触发器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备触发器",children:"#"}),"设备触发器"]}),`
`,(0,n.jsx)(s.p,{children:`为了简化在自动化中使用事件，LCN 集成将它们公开为设备触发器。
这些设备触发器可以在 Home Assistant 的自动化编辑器中选择。`}),`
`,(0,n.jsxs)(s.p,{children:["创建新自动化后，选择",(0,n.jsx)(s.em,{children:"设备"}),`作为触发器类型，并在设备列表中搜索预计会引发该事件的模块。您可以选择触发器类型并配置其
属性。如果某个属性是可选的，它将被视为触发器的补充过滤器。
有关属性的说明，请参阅相应的`,(0,n.jsx)(s.a,{href:"#events",children:"事件"}),"。"]}),`
`,(0,n.jsxs)(d.P,{type:"tip",title:"Tip",children:[(0,n.jsxs)(s.p,{children:[`
LCN 动作通过其 `,(0,n.jsx)(s.code,{children:"device_id"})," 寻址到设备。在自动化和脚本中获取 LCN 模块 ",(0,n.jsx)(s.code,{children:"device_id"})," 的一种简单方法是使用带有 ",(0,n.jsxs)(s.a,{href:"/home-assistant/template-functions/index.html#device",children:[(0,n.jsx)(s.code,{children:"device_id()"})," 函数"]}),"的模板。这使您可以从在前端显示或在 LCN-PRO 软件中配置的模块名称中找到 ",(0,n.jsx)(s.code,{children:"device_id"}),"。"]}),(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" lcn.pck"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  device_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"{{ device_id('Module name') }}\""})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  pck"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" PIN4"})]})]})})})]}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"lcn-常量",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#lcn-常量",children:"#"}),"LCN 常量"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"#list-of-actions",children:"动作"}),"使用多个预定义常量作为参数。"]}),`
`,(0,n.jsxs)(s.h3,{id:"端口",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#端口",children:"#"}),"端口"]}),`













`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"常量"}),(0,n.jsx)(s.th,{children:"值"})]})}),(0,n.jsx)(s.tbody,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"OUTPUT_PORT"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"output1"}),"、",(0,n.jsx)(s.code,{children:"output2"}),"、",(0,n.jsx)(s.code,{children:"output3"}),"、",(0,n.jsx)(s.code,{children:"output4"})]})]})})]}),`
`,(0,n.jsxs)(s.h3,{id:"电机",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电机",children:"#"}),"电机"]}),`
`,(0,n.jsx)(s.p,{children:"电机值指定将使用哪种硬件继电器或输出配置："}),`






























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{style:{textAlign:"center"},children:"电机"}),(0,n.jsx)(s.th,{style:{textAlign:"center"},children:"继电器开/关"}),(0,n.jsx)(s.th,{style:{textAlign:"center"},children:"继电器上/下"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{style:{textAlign:"center"},children:(0,n.jsx)(s.code,{children:"motor1"})}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:(0,n.jsx)(s.code,{children:"relay1"})}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:(0,n.jsx)(s.code,{children:"relay2"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{style:{textAlign:"center"},children:(0,n.jsx)(s.code,{children:"motor2"})}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:(0,n.jsx)(s.code,{children:"relay3"})}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:(0,n.jsx)(s.code,{children:"relay4"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{style:{textAlign:"center"},children:(0,n.jsx)(s.code,{children:"motor3"})}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:(0,n.jsx)(s.code,{children:"relay5"})}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:(0,n.jsx)(s.code,{children:"relay6"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{style:{textAlign:"center"},children:(0,n.jsx)(s.code,{children:"motor4"})}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:(0,n.jsx)(s.code,{children:"relay7"})}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:(0,n.jsx)(s.code,{children:"relay8"})})]})]})]}),`















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{style:{textAlign:"center"},children:"电机"}),(0,n.jsx)(s.th,{style:{textAlign:"center"},children:"输出上"}),(0,n.jsx)(s.th,{style:{textAlign:"center"},children:"输出下"})]})}),(0,n.jsx)(s.tbody,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{style:{textAlign:"center"},children:(0,n.jsx)(s.code,{children:"outputs"})}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:(0,n.jsx)(s.code,{children:"output1"})}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:(0,n.jsx)(s.code,{children:"output2"})})]})})]}),`
`,(0,n.jsxs)(s.h3,{id:"变量和单位",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#变量和单位",children:"#"}),"变量和单位"]}),`





























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"常量"}),(0,n.jsx)(s.th,{children:"值"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"VARIABLE"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"var1"}),"、",(0,n.jsx)(s.code,{children:"var2"}),"、",(0,n.jsx)(s.code,{children:"var3"}),"、",(0,n.jsx)(s.code,{children:"var4"}),"、",(0,n.jsx)(s.code,{children:"var5"}),"、",(0,n.jsx)(s.code,{children:"var6"}),"、",(0,n.jsx)(s.code,{children:"var7"}),"、",(0,n.jsx)(s.code,{children:"var8"}),"、",(0,n.jsx)(s.code,{children:"var9"}),"、",(0,n.jsx)(s.code,{children:"var10"}),"、",(0,n.jsx)(s.code,{children:"var11"}),"、",(0,n.jsx)(s.code,{children:"var12"}),"、",(0,n.jsx)(s.code,{children:"tvar"}),"、",(0,n.jsx)(s.code,{children:"r1var"}),"、",(0,n.jsx)(s.code,{children:"r2var"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"SETPOINT"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"r1varsetpoint"}),"、",(0,n.jsx)(s.code,{children:"r2varsetpoint"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"THRESHOLD"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"thrs1"}),"、",(0,n.jsx)(s.code,{children:"thrs2"}),"、",(0,n.jsx)(s.code,{children:"thrs3"}),"、",(0,n.jsx)(s.code,{children:"thrs4"}),"、",(0,n.jsx)(s.code,{children:"thrs5"}),"、",(0,n.jsx)(s.code,{children:"thrs2_1"}),"、",(0,n.jsx)(s.code,{children:"thrs2_2"}),"、",(0,n.jsx)(s.code,{children:"thrs2_3"}),"、",(0,n.jsx)(s.code,{children:"thrs2_4"}),"、",(0,n.jsx)(s.code,{children:"thrs3_1"}),"、",(0,n.jsx)(s.code,{children:"thrs3_2"}),"、",(0,n.jsx)(s.code,{children:"thrs3_3"}),"、",(0,n.jsx)(s.code,{children:"thrs3_4"}),"、",(0,n.jsx)(s.code,{children:"thrs4_1"}),"、",(0,n.jsx)(s.code,{children:"thrs4_2"}),"、",(0,n.jsx)(s.code,{children:"thrs4_3"}),"、",(0,n.jsx)(s.code,{children:"thrs4_4"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"VAR_UNIT"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"native"}),"、",(0,n.jsx)(s.code,{children:"°C"}),"、",(0,n.jsx)(s.code,{children:"°K"}),"、",(0,n.jsx)(s.code,{children:"°F"}),"、",(0,n.jsx)(s.code,{children:"lux_t"}),"、",(0,n.jsx)(s.code,{children:"lux_i"}),"、",(0,n.jsx)(s.code,{children:"m/s"}),"、",(0,n.jsx)(s.code,{children:"%"}),"、",(0,n.jsx)(s.code,{children:"ppm"}),"、",(0,n.jsx)(s.code,{children:"volt"}),"、",(0,n.jsx)(s.code,{children:"ampere"}),"、",(0,n.jsx)(s.code,{children:"degree"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"TIME_UNIT"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"seconds"}),"、",(0,n.jsx)(s.code,{children:"minutes"}),"、",(0,n.jsx)(s.code,{children:"hours"}),"、",(0,n.jsx)(s.code,{children:"days"})]})]})]})]}),`
`,(0,n.jsxs)(s.h3,{id:"状态",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#状态",children:"#"}),"状态"]}),`

















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"常量"}),(0,n.jsx)(s.th,{children:"值"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"LED_STATE"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"on"}),"、",(0,n.jsx)(s.code,{children:"off"}),"、",(0,n.jsx)(s.code,{children:"blink"}),"、",(0,n.jsx)(s.code,{children:"flicker"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"KEY_STATE"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"hit"}),"、",(0,n.jsx)(s.code,{children:"make"}),"、",(0,n.jsx)(s.code,{children:"break"}),"、",(0,n.jsx)(s.code,{children:"dontsend"})]})]})]})]}),`
`,(0,n.jsxs)(s.h3,{id:"按键",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按键",children:"#"}),"按键"]}),`
`,(0,n.jsxs)(s.p,{children:["每当需要提供按键时，它由一个由表标识符（",(0,n.jsx)(s.code,{children:"a"}),"、",(0,n.jsx)(s.code,{children:"b"}),"、",(0,n.jsx)(s.code,{children:"c"}),"、",(0,n.jsx)(s.code,{children:"d"}),`）和相应按键编号组成的联合字符串定义。
示例：`,(0,n.jsx)(s.code,{children:"a1"}),"、",(0,n.jsx)(s.code,{children:"a5"}),"、",(0,n.jsx)(s.code,{children:"d8"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外的步骤。"}),`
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
`,(0,n.jsx)(d.P,{type:"warning",title:"Warning",children:(0,n.jsx)(s.p,{children:`
移除集成将删除通过 UI 面板完成的所有设备和实体配置。`})})]})}function c(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(l,{...e})}):l(e)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Flcn.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的设备类型",text:"支持的设备类型",depth:2},{id:"设置设备和实体",text:"设置设备和实体",depth:2},{id:"配置面板",text:"配置面板",depth:2},{id:"配置设备",text:"配置设备",depth:3},{id:"扫描模块",text:"扫描模块",depth:4},{id:"添加设备",text:"添加设备",depth:4},{id:"删除设备",text:"删除设备",depth:4},{id:"配置实体",text:"配置实体",depth:3},{id:"添加实体",text:"添加实体",depth:4},{id:"删除实体",text:"删除实体",depth:4},{id:"显示实体属性",text:"显示实体属性",depth:4},{id:"平台",text:"平台",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"气候",text:"气候",depth:3},{id:"卷帘",text:"卷帘",depth:3},{id:"灯",text:"灯",depth:3},{id:"场景",text:"场景",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"开关",text:"开关",depth:3},{id:"附加功能",text:"附加功能",depth:2},{id:"应答器指纹传感器和密码锁",text:"应答器、指纹传感器和密码锁",depth:3},{id:"遥控器",text:"遥控器",depth:3},{id:"发送给-pchk-主机home-assistant的-lcn-命令",text:"发送给 PCHK 主机（Home Assistant）的 LCN 命令",depth:3},{id:"事件",text:"事件",depth:2},{id:"事件lcn_transmitter",text:"事件：`lcn_transmitter`",depth:3},{id:"事件lcn_transponder",text:"事件：`lcn_transponder`",depth:3},{id:"事件lcn_fingerprint",text:"事件：`lcn_fingerprint`",depth:3},{id:"事件lcn_codelock",text:"事件：`lcn_codelock`",depth:3},{id:"事件lcn_send_keys",text:"事件：`lcn_send_keys`",depth:3},{id:"设备触发器",text:"设备触发器",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"lcn-常量",text:"LCN 常量",depth:2},{id:"端口",text:"端口",depth:3},{id:"电机",text:"电机",depth:3},{id:"变量和单位",text:"变量和单位",depth:3},{id:"状态",text:"状态",depth:3},{id:"按键",text:"按键",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"LCN",headingTitle:"LCN",frontmatter:{title:"LCN",ha_release:.85,ha_domain:"lcn",ha_integration_type:"hub",ha_category:["Building automation"],ha_iot_class:"Local Polling",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@alengwenus"],ha_platforms:["binary_sensor","climate","cover","light","scene","sensor","switch"],description:"将 LCN 组件与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 LCN 组件与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:c})}}]);