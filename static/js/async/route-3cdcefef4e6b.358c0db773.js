"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["nbe"],{QJ(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),t=r.r("A");function d(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"synology-dsm",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#synology-dsm",children:"#"}),"Synology DSM"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Synology DSM"})," 集成 集成提供来自 ",(0,n.jsx)(s.a,{href:"https://www.synology.com",rel:"noopener noreferrer",target:"_blank",children:"Synology NAS"}),"（",(0,n.jsx)(s.em,{children:"DSM 5.x 及更高版本"}),"）的各种统计数据访问，以及来自 ",(0,n.jsx)(s.a,{href:"https://www.synology.com/surveillance",rel:"noopener noreferrer",target:"_blank",children:"Surveillance Station"})," 的摄像头，并允许您将 ",(0,n.jsx)(s.a,{href:"https://www.synology.com/en-us/dsm/feature/file_sharing",rel:"noopener noreferrer",target:"_blank",children:"File Station"})," 用作 backup 备份位置。"]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Synology DSM device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=synology_dsm",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=synology_dsm",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Synology DSM"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(t.P,{type:"warning",title:"Warning",children:[(0,n.jsx)(s.p,{children:`
此传感器会在您的 Synology NAS 处于休眠模式时将其唤醒。`}),(0,n.jsxs)(s.p,{children:["默认轮询间隔为 15 分钟。如有需要，您也可以",(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/general/index.html#defining-a-custom-polling-interval",children:"定义自定义轮询间隔"}),"。"]}),(0,n.jsxs)(s.p,{children:["来自 ",(0,n.jsx)(s.a,{href:"https://www.synology.com/en-us/surveillance",rel:"noopener noreferrer",target:"_blank",children:"Surveillance Station"})," 的摄像头或家庭模式开关将每 30 秒获取一次。如果您不希望 NAS 被如此频繁地获取，请禁用这些实体。"]})]}),`
`,(0,n.jsx)(t.P,{type:"important",title:"Important",children:(0,n.jsxs)(s.p,{children:[`
当 SSDP 在同一子网上拥有两个或更多不同 IP 地址网卡的 NAS 上启用时，会发生采用循环。NAS 将被多次检测到并带有不同的 IP 地址，集成会采用“新”检测到的 IP，从而导致重新加载。要解决此问题，可以`,(0,n.jsx)(s.a,{href:"https://kb.synology.com/en-id/DSM/help/DSM/AdminCenter/file_service_advanced_introduction?version=7",target:"_blank",rel:"noopener noreferrer",children:"在 NAS 上停用 SSDP"}),"，或使用网卡绑定，使只有一个 IP 地址存在。"]})}),`
`,(0,n.jsxs)(s.h2,{id:"单独的用户配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#单独的用户配置",children:"#"}),"单独的用户配置"]}),`
`,(0,n.jsx)(t.P,{type:"note",title:"Note",children:(0,n.jsx)(s.p,{children:`
您必须授予该用户管理员权限，因为由于 Synology DSM API 的结构，此集成的基本功能需要这些权限。`})}),`
`,(0,n.jsx)(s.p,{children:"在创建用户时，可以拒绝其访问所有位置和应用程序。这样，该用户将无法登录 Web 界面或查看 Synology NAS 上的任何文件。它仍然可以通过 API 读取利用率和存储信息。"}),`
`,(0,n.jsxs)(s.p,{children:["如果您想添加来自 ",(0,n.jsx)(s.a,{href:"https://www.synology.com/surveillance",rel:"noopener noreferrer",target:"_blank",children:"Surveillance Station"})," 的摄像头，该用户需要 ",(0,n.jsx)(s.a,{href:"https://www.synology.com/surveillance",rel:"noopener noreferrer",target:"_blank",children:"Surveillance Station"})," 的应用程序权限。"]}),`
`,(0,n.jsxs)(s.p,{children:["如果您想使用来自 ",(0,n.jsx)(s.a,{href:"https://www.synology.com/en-us/dsm/feature/file_sharing",rel:"noopener noreferrer",target:"_blank",children:"File Station"})," 的共享文件夹作为 backup 备份位置，该用户需要 ",(0,n.jsx)(s.a,{href:"https://www.synology.com/en-us/dsm/feature/file_sharing",rel:"noopener noreferrer",target:"_blank",children:"File Station"})," 的应用程序权限，以及对特定",(0,n.jsx)(s.a,{href:"https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_share_desc",rel:"noopener noreferrer",target:"_blank",children:"共享文件夹"}),"的读/写权限。"]}),`
`,(0,n.jsxs)(s.h3,{id:"两步验证或双因素认证",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#两步验证或双因素认证",children:"#"}),"两步验证或双因素认证"]}),`
`,(0,n.jsxs)(s.p,{children:["如果您在 ",(0,n.jsx)(s.strong,{children:"Control Panel > Security > Account > 2-Factor Authentication"})," 下勾选了“Enforce 2-step verification for the following users”选项，则需要先为刚创建的用户配置两步验证/一次性密码（OTP），然后该用户的凭据才能在 Home Assistant 中使用。"]}),`
`,(0,n.jsx)(s.p,{children:"请确保先退出您的“普通”用户账户，然后使用专门为 Home Assistant 创建的单独用户登录。DSM 将引导您完成为该用户设置一次性密码的过程，之后您就可以在 Home Assistant 的前端配置界面中使用它。"}),`
`,(0,n.jsx)(t.P,{type:"note",title:"Note",children:(0,n.jsx)(s.p,{children:`
如果您拒绝了该用户访问所有位置和应用程序，那么在使用此单独用户登录时收到一条提示您无权访问 DSM 的消息是正常的。如上所述，您不需要访问 DSM，Home Assistant 仍然能够从您的 NAS 读取统计数据。`})}),`
`,(0,n.jsxs)(s.h2,{id:"备份位置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#备份位置",children:"#"}),"备份位置"]}),`
`,(0,n.jsxs)(s.p,{children:["NAS 也可以用作 backup 备份位置，而无需将 NAS 作为网络驱动器添加到 Home Assistant（",(0,n.jsx)(s.em,{children:"这需要 DSM 6.0 及更高版本"}),"）。为此，您需要为该用户设置正确的权限（",(0,n.jsxs)(s.em,{children:["参见上文",(0,n.jsx)(s.a,{href:"#separate-user-configuration",children:"单独的用户配置"})]}),"），之后，您就可以在集成选项中选择共享文件夹并定义一个相对路径作为备份位置（",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," > ",(0,n.jsx)(s.strong,{children:"Synology DSM"})," > ",(0,n.jsx)(s.em,{children:"选择实例"})," > ",(0,n.jsx)(s.strong,{children:"Configure"}),"）"]}),`
`,(0,n.jsxs)(s.p,{children:["配置备份位置后，如果您希望自动备份存储在 NAS 上，请",(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/general/backups/index.html#to-define-the-backup-location-for-automatic-backups",children:"将其启用为自动备份的位置"}),"。"]}),`
`,(0,n.jsx)(t.P,{type:"important",title:"Important",children:(0,n.jsx)(s.p,{children:`
不要手动删除或重命名 NAS 上备份路径中的文件。这可能导致备份无法再被读取或恢复。`})}),`
`,(0,n.jsxs)(s.h3,{id:"示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,n.jsxs)(s.p,{children:["假设有一个名为 ",(0,n.jsx)(s.code,{children:"HA Backup"})," 的共享文件夹，其中包含两个目录：",(0,n.jsx)(s.code,{children:"production_instance"})," 和 ",(0,n.jsx)(s.code,{children:"test_instance"}),"。"]}),`
`,(0,n.jsxs)(s.h4,{id:"使用已存在的路径",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用已存在的路径",children:"#"}),"使用已存在的路径"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.code,{children:"HA Backup"})," 作为共享文件夹。"]}),`
`,(0,n.jsxs)(s.li,{children:["将 ",(0,n.jsx)(s.code,{children:"production_instance"})," 定义为备份路径（",(0,n.jsx)(s.em,{children:"不带末尾斜杠"}),`）。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"结果"}),"：现有的 ",(0,n.jsx)(s.code,{children:"production_instance"})," 将被用作备份位置。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h4,{id:"使用不存在的路径",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用不存在的路径",children:"#"}),"使用不存在的路径"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.code,{children:"HA Backup"})," 作为共享文件夹。"]}),`
`,(0,n.jsxs)(s.li,{children:["将 ",(0,n.jsx)(s.code,{children:"cottage_instance"})," 定义为备份路径（",(0,n.jsx)(s.em,{children:"不带末尾斜杠"}),`）。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"结果"}),"：在第一次备份期间，将在共享文件夹 ",(0,n.jsx)(s.code,{children:"HA Backup"})," 中创建一个新目录 ",(0,n.jsx)(s.code,{children:"cottage_instance"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(t.P,{type:"important",title:"Important",children:(0,n.jsxs)(s.p,{children:[`
备份路径中的子目录需要用常规斜杠 `,(0,n.jsx)(s.code,{children:"/"})," 分隔。例如：",(0,n.jsx)(s.code,{children:"home-assistant/prod_instance"}),"。"]})}),`
`,(0,n.jsxs)(s.h2,{id:"传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsxs)(s.h3,{id:"cpu-利用率传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#cpu-利用率传感器",children:"#"}),"CPU 利用率传感器"]}),`
`,(0,n.jsx)(s.p,{children:"报告 NAS 当前和综合 CPU 利用率的实体。有一些传感器报告按用户、系统和其他分类的当前 CPU 负载。默认情况下仅启用用户传感器。"}),`
`,(0,n.jsx)(s.p,{children:"还有综合 CPU 负载传感器。这些传感器报告整个 NAS 的总 CPU 负载。可用作当前、1 分钟、5 分钟和 15 分钟负载传感器。默认情况下，1 分钟负载传感器被禁用。"}),`
`,(0,n.jsxs)(s.h3,{id:"内存利用率传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#内存利用率传感器",children:"#"}),"内存利用率传感器"]}),`
`,(0,n.jsx)(s.p,{children:"报告 NAS 当前和综合内存及交换分区利用率的实体。这些传感器包括已安装的总量、当前空闲量以及内存使用百分比。"}),`
`,(0,n.jsxs)(s.h3,{id:"网络传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#网络传感器",children:"#"}),"网络传感器"]}),`
`,(0,n.jsx)(s.p,{children:"报告 NAS 当前网络传输速率的实体。上传和下载传感器均可用。"}),`
`,(0,n.jsxs)(s.h3,{id:"常规传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常规传感器",children:"#"}),"常规传感器"]}),`
`,(0,n.jsxs)(s.p,{children:["报告 NAS 内部温度和运行时间的实体。运行时间传感器",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"。"]}),`
`,(0,n.jsxs)(s.h3,{id:"磁盘传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#磁盘传感器",children:"#"}),"磁盘传感器"]}),`
`,(0,n.jsx)(s.p,{children:"报告 NAS 内每个驱动器的内部温度、状态（如 Synology DSM 中所示）和 SMART 状态的实体。SMART 状态传感器默认禁用。"}),`
`,(0,n.jsxs)(s.h3,{id:"存储空间传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#存储空间传感器",children:"#"}),"存储空间传感器"]}),`
`,(0,n.jsx)(s.p,{children:"报告 NAS 内每个存储空间的状态、总大小（TB）、已用大小（TB）、存储空间使用百分比、平均磁盘温度和最高磁盘温度的实体。默认情况下，总大小和最高磁盘温度传感器被禁用。"}),`
`,(0,n.jsxs)(s.h2,{id:"二进制传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,n.jsxs)(s.h3,{id:"常规传感器-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常规传感器-1",children:"#"}),"常规传感器"]}),`
`,(0,n.jsx)(s.p,{children:"报告 NAS 安全状态的实体。"}),`
`,(0,n.jsx)(t.P,{type:"note",title:"Note",children:(0,n.jsxs)(s.p,{children:[`
安全状态对应于 DSM Security Advisor 的分析结果。例如，`,(0,n.jsx)(s.code,{children:"Update"})," 属性的 ",(0,n.jsx)(s.code,{children:"outOfDate"})," 状态不仅反映已安装 DSM 版本的更新状态，还反映已安装 DSM 套件的状态。"]})}),`
`,(0,n.jsxs)(s.h3,{id:"磁盘传感器-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#磁盘传感器-1",children:"#"}),"磁盘传感器"]}),`
`,(0,n.jsxs)(s.p,{children:["与",(0,n.jsx)(s.a,{href:"#disk-sensors",children:"普通磁盘传感器"}),"类似，有一些二进制传感器报告每个驱动器的状态。这些传感器报告驱动器是否超过了检测到的坏扇区的最大阈值，以及驱动器的剩余寿命是否低于阈值。"]}),`
`,(0,n.jsxs)(s.h2,{id:"开关",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,n.jsxs)(s.p,{children:["有一个开关可用于启用/禁用 ",(0,n.jsx)(s.a,{href:"https://www.synology.com/surveillance",rel:"noopener noreferrer",target:"_blank",children:"Surveillance Station"})," 的家庭模式。"]}),`
`,(0,n.jsxs)(s.h2,{id:"摄像头",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#摄像头",children:"#"}),"摄像头"]}),`
`,(0,n.jsxs)(s.p,{children:["对于在 ",(0,n.jsx)(s.a,{href:"https://www.synology.com/surveillance",rel:"noopener noreferrer",target:"_blank",children:"Surveillance Station"})," 中添加的每个摄像头，都会在 Home Assistant 中创建一个摄像头。"]}),`
`,(0,n.jsxs)(s.h2,{id:"按钮",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,n.jsxs)(s.h3,{id:"重启",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重启",children:"#"}),"重启"]}),`
`,(0,n.jsx)(s.p,{children:"重启 NAS。"}),`
`,(0,n.jsxs)(s.h3,{id:"关机",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关机",children:"#"}),"关机"]}),`
`,(0,n.jsx)(s.p,{children:"关闭 NAS。"}),`
`,(0,n.jsxs)(s.p,{children:["要通过自动化或脚本重启或关闭 NAS，请使用",(0,n.jsx)(s.a,{href:"/home-assistant/actions/button.press/index.html",children:(0,n.jsx)(s.strong,{children:"按下按钮"})}),"动作来定位按钮实体。"]}),`
`,(0,n.jsxs)(s.h2,{id:"选择器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择器",children:"#"}),"选择器"]}),`
`,(0,n.jsxs)(s.h3,{id:"风扇速度模式",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#风扇速度模式",children:"#"}),"风扇速度模式"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"风扇速度模式"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：系统风扇速度的模式（如果您的 NAS 支持此功能）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"选项"}),"：低功耗模式（",(0,n.jsx)(s.em,{children:"仅部分设备支持"}),"）、静音模式、凉爽模式、全速模式。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新",children:"#"}),"更新"]}),`
`,(0,n.jsxs)(s.h3,{id:"dsm-更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#dsm-更新",children:"#"}),"DSM 更新"]}),`
`,(0,n.jsx)(s.p,{children:"显示已安装的 DSM 版本以及适用于您的 NAS 的最新可用版本的实体，并带有指向发行说明的链接。"}),`
`,(0,n.jsxs)(s.h3,{id:"套件更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#套件更新",children:"#"}),"套件更新"]}),`
`,(0,n.jsxs)(s.p,{children:["为 NAS 上安装的每个套件创建一个实体，并以该套件命名，例如 ",(0,n.jsx)(s.strong,{children:"Audio Station update"}),"。它显示已安装的版本以及套件中心中可用的最新版本。在可用的情况下，它包括发行说明以及指向 Synology 网站上完整发行说明的链接。套件中心未列出的套件不包含在内。对于您稍后安装的套件，会自动添加实体，而您卸载的套件的实体会变为不可用。"]}),`
`,(0,n.jsx)(s.p,{children:"如果 NAS 无法加载套件中心目录（例如没有互联网访问），或者该套件不在其中（例如来自其他来源的套件），则最新版本为未知。"}),`
`,(0,n.jsx)(t.P,{type:"note",title:"Note",children:(0,n.jsxs)(s.p,{children:[`
更新实体是只读的。不支持从 Home Assistant 安装更新，因此它们不会出现在 `,(0,n.jsx)(s.strong,{children:"Settings"})," > ",(0,n.jsx)(s.strong,{children:"Updates"})," 下。您仍然可以在设备页面上看到它们，并在自动化中使用它们。"]})}),`
`,(0,n.jsxs)(s.h2,{id:"媒体来源",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体来源",children:"#"}),"媒体来源"]}),`
`,(0,n.jsxs)(s.p,{children:["为您的 ",(0,n.jsx)(s.a,{href:"https://www.synology.com/en-global/dsm/feature/photos",rel:"noopener noreferrer",target:"_blank",children:"Synology Photos"})," 提供了一个媒体来源。"]}),`
`,(0,n.jsxs)(s.p,{children:["媒体来源 URI 的形式为 ",(0,n.jsx)(s.code,{children:"media-source://synology_dsm/<unique_id>/<album_id>/<image>"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["此媒体浏览器支持多个 Synology Photos 实例。",(0,n.jsx)(s.code,{children:"<unique_id>"})," 是 NAS 的 Home Assistant ID（",(0,n.jsx)(s.em,{children:"通常是 NAS 的序列号"}),"）。使用媒体浏览器时，将鼠标悬停在 NAS 名称上即可找到此 ID。它会显示简单名称后跟唯一 ID，例如：",(0,n.jsx)(s.code,{children:"192.168.0.100:5001 - 18C0PEN253705"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["要找到 ",(0,n.jsx)(s.code,{children:"<album_id>"}),"，您需要进入照片实例中的相册，该 ID 将显示在 URL 中，例如：",(0,n.jsx)(s.code,{children:"https://192.168.0.100:5001/#/album/19"}),"，其中 19 就是相册 ID。",(0,n.jsx)(s.code,{children:"<album_id>"})," 为 0 时将包含所有图片。"]}),`
`,(0,n.jsx)(s.p,{children:"出于性能原因，媒体浏览器中最多显示 1000 张图片。"}),`
`,(0,n.jsxs)(s.h2,{id:"ups-支持",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ups-支持",children:"#"}),"UPS 支持"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成不直接支持连接到 NAS 的 UPS 系统，但可以通过 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/nut.html",children:"Network UPS Tools (NUT)"})," 集成来实现。您需要在 NAS 设置中启用 UPS 支持，如 Synology 官方 ",(0,n.jsx)(s.a,{href:"https://kb.synology.com/en-me/DSM/help/DSM/AdminCenter/system_hardware_ups",rel:"noopener noreferrer",target:"_blank",children:"UPS"})," 文档中所述，然后通过 NUT 集成将 NAS 作为 UPS 服务器进行集成。以下是一个大致的分步指南："]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["在 NAS 设置中的 ",(0,n.jsx)(s.strong,{children:"Control Panel"})," > ",(0,n.jsx)(s.strong,{children:"Hardware & Power"})," > ",(0,n.jsx)(s.strong,{children:"UPS"})," 下激活 ",(0,n.jsx)(s.strong,{children:"Enable UPS support"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["激活 ",(0,n.jsx)(s.strong,{children:"Enable network UPS server"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Permitted Synology NAS Devices"})," 并添加您的 Home Assistant 实例的 IP 地址。"]}),`
`,(0,n.jsxs)(s.li,{children:["设置 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/nut.html",children:"Network UPS Tools (NUT)"}),` 集成。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Host"}),"：您的 NAS 的 IP 地址或主机名。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Port"}),"：保持默认值（",(0,n.jsx)(s.em,{children:"3493"}),"）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Username"})," 和 ",(0,n.jsx)(s.strong,{children:"Password"}),"：保持为空，因为 NAS 不支持 NUT 服务器的凭据。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.p,{children:["无论如何，在报告问题时，请启用",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#debug-logs-and-diagnostics",children:"调试日志"}),"，重启集成，一旦问题再次出现，就停止调试日志（",(0,n.jsx)(s.em,{children:"调试日志文件将自动开始下载"}),"）。此外，",(0,n.jsx)(s.em,{children:"如果仍然可能"}),"，请同时下载",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/diagnostics.html",children:"诊断"}),"数据。如果您已收集了调试日志和诊断数据，请在问题报告中一并提供。"]}),`
`,(0,n.jsxs)(s.h3,{id:"transmission-failed错误",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#transmission-failed错误",children:"#"}),"“Transmission failed”错误"]}),`
`,(0,n.jsx)(s.p,{children:"NAS 上可能会出现意外情况，导致“Transmission failed”错误。在大多数情况下，可以通过重启 NAS 来解决此错误。"}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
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
`,(0,n.jsxs)(s.p,{children:["如果您不再使用单独创建的用户（",(0,n.jsxs)(s.em,{children:["参见上文",(0,n.jsx)(s.a,{href:"#separate-user-configuration",children:"单独的用户配置"})]}),"），请在 NAS 上的 ",(0,n.jsx)(s.strong,{children:"Control Panel"})," > ",(0,n.jsx)(s.strong,{children:"User & Group"})," > ",(0,n.jsx)(s.strong,{children:"User"})," 下将其删除。如果您想保留该用户主目录中的任何数据（",(0,n.jsx)(s.em,{children:"例如 Home Assistant 备份"}),"），请不要忘记先进行备份。"]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(d,{...e})}):d(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fsynology_dsm.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"单独的用户配置",text:"单独的用户配置",depth:2},{id:"两步验证或双因素认证",text:"两步验证或双因素认证",depth:3},{id:"备份位置",text:"备份位置",depth:2},{id:"示例",text:"示例",depth:3},{id:"使用已存在的路径",text:"使用已存在的路径",depth:4},{id:"使用不存在的路径",text:"使用不存在的路径",depth:4},{id:"传感器",text:"传感器",depth:2},{id:"cpu-利用率传感器",text:"CPU 利用率传感器",depth:3},{id:"内存利用率传感器",text:"内存利用率传感器",depth:3},{id:"网络传感器",text:"网络传感器",depth:3},{id:"常规传感器",text:"常规传感器",depth:3},{id:"磁盘传感器",text:"磁盘传感器",depth:3},{id:"存储空间传感器",text:"存储空间传感器",depth:3},{id:"二进制传感器",text:"二进制传感器",depth:2},{id:"常规传感器-1",text:"常规传感器",depth:3},{id:"磁盘传感器-1",text:"磁盘传感器",depth:3},{id:"开关",text:"开关",depth:2},{id:"摄像头",text:"摄像头",depth:2},{id:"按钮",text:"按钮",depth:2},{id:"重启",text:"重启",depth:3},{id:"关机",text:"关机",depth:3},{id:"选择器",text:"选择器",depth:2},{id:"风扇速度模式",text:"风扇速度模式",depth:3},{id:"更新",text:"更新",depth:2},{id:"dsm-更新",text:"DSM 更新",depth:3},{id:"套件更新",text:"套件更新",depth:3},{id:"媒体来源",text:"媒体来源",depth:2},{id:"ups-支持",text:"UPS 支持",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"transmission-failed错误",text:"“Transmission failed”错误",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Synology DSM",headingTitle:"Synology DSM",frontmatter:{title:"Synology DSM",ha_release:.32,ha_domain:"synology_dsm",ha_integration_type:"device",ha_category:["NAS & servers","Cameras"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@Quentame","@mib1185"],ha_platforms:["binary_sensor","button","camera","diagnostics","select","sensor","switch","update"],description:"在 Home Assistant 中集成 Synology DSM 传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中集成 Synology DSM 传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);