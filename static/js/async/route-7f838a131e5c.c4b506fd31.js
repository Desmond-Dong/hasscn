"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["tz"],{AqT(e,i,s){s.N(i);var r=s.r("X1"),n=s.r("l"),d=s.r("A");function t(e){let i={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(i.h1,{id:"unifi-network",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#unifi-network",children:"#"}),"UniFi Network"]}),`
`,(0,r.jsxs)(i.p,{children:[(0,r.jsx)(i.a,{href:"https://www.ui.com/download-software/",rel:"noopener noreferrer",target:"_blank",children:"UniFi Network"})," 是由 ",(0,r.jsx)(i.a,{href:"https://www.ui.com/",rel:"noopener noreferrer",target:"_blank",children:"Ubiquiti Networks, inc."})," 开发的软件，它通过一个图形化前端将网关、交换机和无线接入点整合在一起。"]}),`
`,(0,r.jsx)(i.p,{children:"借助此 集成，您可以将 UniFi Network 接入 Home Assistant，实现网络的自动化和监控。常见用例包括："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"将已连接的客户端用作在线检测，在家庭成员到家或离开时触发自动化。"}),`
`,(0,r.jsx)(i.li,{children:"按时间表控制 Wi-Fi 的可用性，例如在夜间禁用访客网络，或在孩子写作业期间暂停其 Wi-Fi。"}),`
`,(0,r.jsx)(i.li,{children:"监控客户端和网络设备的带宽使用情况及在线时长。"}),`
`,(0,r.jsx)(i.li,{children:"控制单个交换机端口的 PoE 供电，以远程重启摄像头或接入点等已连接设备。"}),`
`,(0,r.jsx)(i.li,{children:"作为更广泛的家庭自动化的一部分，切换防火墙规则、端口转发或流量规则。"}),`
`,(0,r.jsx)(i.li,{children:"收到固件更新通知，并直接从 Home Assistant 安装更新。"}),`
`,(0,r.jsx)(i.li,{children:"查看网关的入侵防御系统（IPS）引擎是否有待安装的升级。"}),`
`]}),`
`,(0,r.jsxs)(i.h2,{id:"前提条件",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(i.h3,{id:"硬件支持",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#硬件支持",children:"#"}),"硬件支持"]}),`
`,(0,r.jsx)(i.p,{children:"此集成支持所有运行 UniFi Network 的 UniFi OS 主机。它也支持自托管版本的 UniFi Network。"}),`
`,(0,r.jsxs)(i.h3,{id:"软件支持",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#软件支持",children:"#"}),"软件支持"]}),`
`,(0,r.jsx)(i.p,{children:"建议运行 UniFi Network 和 UniFi OS 的最新稳定版本。"}),`
`,(0,r.jsxs)(d.P,{type:"important",title:"Important",children:[(0,r.jsxs)(i.p,{children:[`
`,(0,r.jsx)(i.strong,{children:"Home Assistant 不支持 Early Access 和 Release Candidate 版本。"})]}),(0,r.jsx)(i.p,{children:"使用 UniFi Network 或 UniFi OS 的 Early Access 或 Release Candidate 版本可能会带来意外的变更。如果您选择加入 Early Access 或 Release Candidate 发布渠道，而 Home Assistant 中出现任何问题，则需要等待该版本进入官方 Stable Release 渠道后才能正常工作。"})]}),`
`,(0,r.jsxs)(i.h3,{id:"本地用户",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#本地用户",children:"#"}),"本地用户"]}),`
`,(0,r.jsxs)(i.p,{children:["您需要在 UniFi OS 主机中创建一个本地用户。Ubiquiti SSO 云端用户将",(0,r.jsx)(i.strong,{children:"无法"}),"使用。建议使用管理员或拥有完全读写权限的用户，以充分发挥集成的功能，但这并非必需。自动创建的实体会根据您所用用户的权限自动调整。"]}),`
`,(0,r.jsxs)(i.ol,{children:[`
`,(0,r.jsx)(i.li,{children:"登录您的 UniFi OS 设备。"}),`
`,(0,r.jsxs)(i.li,{children:["从左侧菜单进入 ",(0,r.jsx)(i.strong,{children:"People"}),"。"]}),`
`,(0,r.jsxs)(i.li,{children:["选择 ",(0,r.jsx)(i.strong,{children:"Add New Person"}),"（在较旧版本的 UniFi OS 上为 ",(0,r.jsx)(i.strong,{children:"Create New"}),"）。"]}),`
`,(0,r.jsxs)(i.li,{children:[`填写用户详细信息：
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["添加一个",(0,r.jsx)(i.strong,{children:"名称"}),"。"]}),`
`,(0,r.jsxs)(i.li,{children:["选择 ",(0,r.jsx)(i.strong,{children:"Admin"}),"。"]}),`
`,(0,r.jsx)(i.li,{children:"设置用户名和密码。"}),`
`,(0,r.jsxs)(i.li,{children:["选择 ",(0,r.jsx)(i.strong,{children:"Local Account Only"}),"（在较旧版本的 UniFi OS 上为 ",(0,r.jsx)(i.strong,{children:"Restrict to local access only"}),"）。"]}),`
`,(0,r.jsxs)(i.li,{children:["选择 ",(0,r.jsx)(i.strong,{children:"Admin Custom"}),"（或取消勾选 ",(0,r.jsx)(i.strong,{children:"Use a pre-defined role"}),"）。"]}),`
`,(0,r.jsxs)(i.li,{children:["将 ",(0,r.jsx)(i.strong,{children:"Network"})," 权限级别设置为 ",(0,r.jsx)(i.strong,{children:"Full Admin"}),"（或 ",(0,r.jsx)(i.strong,{children:"Full Management"}),"）。"]}),`
`,(0,r.jsxs)(i.li,{children:["将 ",(0,r.jsx)(i.strong,{children:"Control Plane"}),"（或 ",(0,r.jsx)(i.strong,{children:"OS Settings"}),"）权限级别设置为 ",(0,r.jsx)(i.strong,{children:"None"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:["在右下角选择 ",(0,r.jsx)(i.strong,{children:"Save"}),"（或 ",(0,r.jsx)(i.strong,{children:"Create"}),"）。"]}),`
`]}),`
`,(0,r.jsx)(i.p,{children:"Home Assistant 目前支持以下设备类型："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"#button",children:"按钮"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"#image",children:"图像"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"#light",children:"灯"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"#presence-detection",children:"在线检测"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"#actions",children:"动作"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"#switch",children:"开关"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"#sensor",children:"传感器"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"#firewall-policy-schedules",children:"防火墙策略计划"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"#firmware-updates",children:"固件更新"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"#ips-engine-updates",children:"IPS 引擎更新"})}),`
`]}),`
`,(0,r.jsxs)(i.h2,{id:"配置",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(i.p,{children:"要将 UniFi Network hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=unifi",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(i.details,{children:[`
`,(0,r.jsx)(i.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(i.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsx)(i.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsxs)(i.p,{children:["转到 ",(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsxs)(i.p,{children:[`在右下角，选择
`,(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=unifi",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsxs)(i.p,{children:["搜索 ",(0,r.jsx)(i.strong,{children:"UniFi Network"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsx)(i.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:(0,r.jsx)(i.code,{children:"Host"})}),"：UniFi Network 应用程序的主机名或 IP 地址。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:(0,r.jsx)(i.code,{children:"Username"})}),"：本地 UniFi Network 用户的用户名。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:(0,r.jsx)(i.code,{children:"Password"})}),"：本地 UniFi Network 用户的密码。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:(0,r.jsx)(i.code,{children:"Port"})}),"：UniFi Network 应用程序运行的端口。默认为 ",(0,r.jsx)(i.code,{children:"443"}),"。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:(0,r.jsx)(i.code,{children:"Verify SSL"})}),"：是否验证 UniFi Network 应用程序的 SSL 证书。除非您在可信环境中使用自签名证书并了解禁用证书验证的安全风险，否则请保持启用。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:(0,r.jsx)(i.code,{children:"Site ID"})}),"：要管理的 UniFi Network 站点的站点 ID。仅当您的 UniFi Network 应用程序拥有多个站点时才会显示。"]}),`
`]}),`
`,(0,r.jsx)(d.P,{type:"note",title:"Note",children:(0,r.jsxs)(i.p,{children:[`
`,(0,r.jsx)(i.strong,{children:"权限"}),"：以下各节介绍的 Home Assistant 实例可用功能，均假设您对每台设备拥有完全的写权限。如果您使用的用户对某些设备的访问权限受限，您将获得更少的实体，并且在很多情况下，会得到只读传感器而非可编辑的开关 实体。"]})}),`
`,(0,r.jsxs)(i.h2,{id:"配置选项",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置选项",children:"#"}),"配置选项"]}),`
`,(0,r.jsxs)(i.p,{children:["所有配置选项均可在前端进行设置。前往 ",(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，选择 ",(0,r.jsx)(i.strong,{children:"UniFi Network"})," 集成，然后选择 ",(0,r.jsx)(i.strong,{children:"配置"})," [mdi:cog-outline]。"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:(0,r.jsx)(i.code,{children:"Track network clients"})}),"：为网络客户端创建设备追踪器实体，用于在线检测。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:(0,r.jsx)(i.code,{children:"Include wired network clients"})}),"：同时追踪有线客户端，而不仅仅是无线客户端。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:(0,r.jsx)(i.code,{children:"Track network devices"})}),"：为接入点和交换机等 Ubiquiti 网络设备创建设备追踪器实体。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:(0,r.jsx)(i.code,{children:"Select SSIDs to track wireless clients on"})}),"：仅追踪连接到所选 SSID 的无线客户端。留空则追踪所有 SSID 上的客户端。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:(0,r.jsx)(i.code,{children:"Time in seconds from last seen until considered away"})}),"：客户端在多少秒未被检测到后视为离开。默认为 ",(0,r.jsx)(i.code,{children:"300"})," 秒。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:(0,r.jsx)(i.code,{children:"Disable UniFi Network wired bug logic"})}),"：禁用针对 UniFi Network 有时会将有线客户端误报为无线客户端这一缺陷的变通方案。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:(0,r.jsx)(i.code,{children:"Ignore Wi-Fi clients with private (randomized) MAC addresses"})}),"：跳过使用本地管理 MAC 地址（如私有或随机化 Wi-Fi 地址）连接的 Wi-Fi 客户端，因此不会为其创建实体。有线客户端不受影响，您在 ",(0,r.jsx)(i.strong,{children:"Create entities from network clients"})," 下选择的客户端仍会被包含。默认禁用。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:(0,r.jsx)(i.code,{children:"Network access controlled clients"})}),"：通过添加 MAC 地址，选择您希望通过开关控制其网络访问的客户端。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:(0,r.jsx)(i.code,{children:"Allow control of DPI restriction groups"})}),"：启用用于控制 DPI（深度包检测）限制组的开关。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:(0,r.jsx)(i.code,{children:"Bandwidth usage sensors for network clients"})}),"：为网络客户端创建带宽使用传感器。默认禁用。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:(0,r.jsx)(i.code,{children:"Uptime sensors for network clients"})}),"：为网络客户端创建在线时长传感器。默认禁用。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:(0,r.jsx)(i.code,{children:"Create entities from network clients"})}),"：选择要为其创建实体的网络客户端。"]}),`
`]}),`
`,(0,r.jsxs)(i.h2,{id:"child-devices-for-switch-ports-and-power-outlets",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#child-devices-for-switch-ports-and-power-outlets",children:"#"}),"Child devices for switch ports and power outlets"]}),`
`,(0,r.jsxs)(i.p,{children:["Each switch port with entities in Home Assistant has its own ",(0,r.jsx)(i.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#parent-and-child-devices",children:"child device"}),` under the UniFi switch it belongs to.
Depending on the port, its child device can include port and PoE controls, a PoE power cycle button, and sensors for bandwidth, link speed, and PoE power.`]}),`
`,(0,r.jsx)(i.p,{children:`Each outlet with entities in Home Assistant has its own child device under the UniFi device it belongs to, such as a power distribution unit or smart plug.
The child device groups the outlet's switch and power sensor when those features are available.`}),`
`,(0,r.jsx)(i.p,{children:`You can give each child device its own name and area.
By default, the full entity name starts with the parent device's name.
If you assign the child device directly to an area, Home Assistant leaves out the parent device's name.`}),`
`,(0,r.jsxs)(i.h2,{id:"button",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#button",children:"#"}),"Button"]}),`
`,(0,r.jsx)(i.p,{children:"只有当集成使用拥有管理员权限的 UniFi Network 账户时，按钮实体才可用。"}),`
`,(0,r.jsxs)(i.h3,{id:"poe-断电重启",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#poe-断电重启",children:"#"}),"PoE 断电重启"]}),`
`,(0,r.jsxs)(i.p,{children:["使用 ",(0,r.jsx)(i.strong,{children:"Power cycle PoE"})," 按钮实体对特定的 PoE 端口执行断电重启，使已连接的设备重新启动。"]}),`
`,(0,r.jsxs)(i.h3,{id:"重启-unifi-设备",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重启-unifi-设备",children:"#"}),"重启 UniFi 设备"]}),`
`,(0,r.jsxs)(i.p,{children:["使用 ",(0,r.jsx)(i.strong,{children:"Restart UniFi device"})," 按钮实体重启整个 UniFi 设备。如果该设备是 PoE 交换机，PoE 供电不受影响。"]}),`
`,(0,r.jsxs)(i.h3,{id:"wlan-重新生成密码",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#wlan-重新生成密码",children:"#"}),"WLAN 重新生成密码"]}),`
`,(0,r.jsxs)(i.p,{children:["使用 ",(0,r.jsx)(i.strong,{children:"WLAN regenerate password"})," 按钮实体为指定的 WLAN（无线局域网）生成并应用新密码。",(0,r.jsx)(i.strong,{children:"新密码将随机生成，包含 20 个字符，由小写字母、大写字母和数字组成。"})]}),`
`,(0,r.jsxs)(i.h2,{id:"图像",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#图像",children:"#"}),"图像"]}),`
`,(0,r.jsx)(i.p,{children:"提供可扫描的二维码图像，方便加入特定的 WLAN。实体默认禁用。此功能需要管理员权限。"}),`
`,(0,r.jsxs)(i.h2,{id:"在线检测",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在线检测",children:"#"}),"在线检测"]}),`
`,(0,r.jsxs)(i.p,{children:["此平台通过查看连接到 ",(0,r.jsx)(i.a,{href:"https://ui.com/",rel:"noopener noreferrer",target:"_blank",children:"Ubiquiti"})," ",(0,r.jsx)(i.a,{href:"https://ui.com/cloud-gateways",rel:"noopener noreferrer",target:"_blank",children:"UniFi Network"})," 应用程序的设备来检测在线状态。默认情况下，设备在最后一次被检测到 300 秒后会被标记为离开。"]}),`
`,(0,r.jsxs)(i.h3,{id:"故障排除与时间同步",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除与时间同步",children:"#"}),"故障排除与时间同步"]}),`
`,(0,r.jsx)(i.p,{children:'如果被追踪的设备在未连接/不在线时仍显示"在家"，但在 UniFi 控制器中显示已连接，请禁用 802.11r 快速漫游。据观察，启用该功能后，多个 UniFi 控制器版本都无法正确声明客户端已断开连接。'}),`
`,(0,r.jsxs)(i.p,{children:["在线检测与客户端 MAC 地址随机化不兼容，而大多数现代智能手机默认启用此功能。需要在客户端设备的设置中禁用此功能，通常位于特定网络的设置中。如果您完全不想追踪这些设备，可以在集成选项中开启 ",(0,r.jsx)(i.strong,{children:"Ignore Wi-Fi clients with private (randomized) MAC addresses"}),"。这样 Home Assistant 会跳过这些客户端，而不是创建永远不会恢复的设备追踪器。"]}),`
`,(0,r.jsx)(i.p,{children:"在线检测依赖于 Home Assistant 与 UniFi Network 应用程序之间准确的时间配置。"}),`
`,(0,r.jsx)(i.p,{children:"如果 Home Assistant 和 UniFi Network 应用程序运行在不同的机器或虚拟机上，请确保所有时钟已同步。时钟不同步将导致 Home Assistant 无法将设备标记为在家。"}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsx)(i.a,{href:"https://github.com/home-assistant/home-assistant/issues/10507",rel:"noopener noreferrer",target:"_blank",children:"相关问题"})}),`
`,(0,r.jsxs)(i.h2,{id:"动作列表",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(i.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(i.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsxs)(i.h2,{id:"开关",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,r.jsxs)(i.h3,{id:"阻止客户端的网络访问",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#阻止客户端的网络访问",children:"#"}),"阻止客户端的网络访问"]}),`
`,(0,r.jsx)(i.p,{children:"通过添加 MAC 地址，可以控制 集成 选项中所配置客户端的网络访问。此列表中的项目将使用 UniFi 设备名称在 Home Assistant 中创建一个开关，用于阻止和解除阻止。"}),`
`,(0,r.jsxs)(i.h3,{id:"poe-端口控制",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#poe-端口控制",children:"#"}),"PoE 端口控制"]}),`
`,(0,r.jsx)(i.p,{children:"提供按端口的 PoE 控制。实体默认禁用。此功能需要管理员权限。"}),`
`,(0,r.jsxs)(i.h3,{id:"端口控制",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#端口控制",children:"#"}),"端口控制"]}),`
`,(0,r.jsxs)(i.p,{children:[`Provides individual control to enable or disable switch ports.
Entities are disabled by default.
This feature requires admin privileges.
These controls appear on the `,(0,r.jsx)(i.a,{href:"#child-devices-for-switch-ports-and-power-outlets",children:"port's child device"}),"."]}),`
`,(0,r.jsxs)(i.h3,{id:"控制-dpi-流量限制",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制-dpi-流量限制",children:"#"}),"控制 DPI 流量限制"]}),`
`,(0,r.jsx)(i.p,{children:"每个限制组都会自动出现实体。如果某个组中没有任何限制，则不会显示 实体。在 Home Assistant 中切换该开关将启用或禁用组内的所有限制。"}),`
`,(0,r.jsxs)(i.h3,{id:"控制-wlan-可用性",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制-wlan-可用性",children:"#"}),"控制 WLAN 可用性"]}),`
`,(0,r.jsx)(i.p,{children:"每个 WLAN 都会出现实体。更改 WLAN 的状态将触发受影响接入点的重新配置，从而限制对该接入点所暴露的所有 WLAN 的访问。"}),`
`,(0,r.jsxs)(i.h3,{id:"控制端口转发规则",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制端口转发规则",children:"#"}),"控制端口转发规则"]}),`
`,(0,r.jsx)(i.p,{children:"每个端口转发规则都会出现实体。这些开关可通过图标 [mdi:upload-network] 识别。"}),`
`,(0,r.jsxs)(i.h3,{id:"控制流量规则",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制流量规则",children:"#"}),"控制流量规则"]}),`
`,(0,r.jsx)(i.p,{children:"每个流量规则都会出现实体。这些开关可通过图标 [mdi:security-network] 识别。"}),`
`,(0,r.jsxs)(i.h3,{id:"控制-policy-engine-规则",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制-policy-engine-规则",children:"#"}),"控制 Policy Engine 规则"]}),`
`,(0,r.jsx)(i.p,{children:"对于阻止互联网访问的 Policy Engine 规则，会自动出现实体。打开开关将在 UniFi Network 应用程序中启用相应规则，关闭开关则禁用该规则。仅定义路由或服务质量（QoS）的 Policy Engine 配置不会显示为开关。"}),`
`,(0,r.jsxs)(i.h3,{id:"控制基于策略的路由规则",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制基于策略的路由规则",children:"#"}),"控制基于策略的路由规则"]}),`
`,(0,r.jsx)(i.p,{children:"每个基于策略的路由规则都会出现实体。这些开关可通过图标 [mdi:routes] 识别。"}),`
`,(0,r.jsxs)(i.h3,{id:"控制基于区域的防火墙策略",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制基于区域的防火墙策略",children:"#"}),"控制基于区域的防火墙策略"]}),`
`,(0,r.jsxs)(i.p,{children:["每个基于区域的防火墙策略都会出现实体。这些开关可通过图标 [mdi:security-network] 识别。每个策略都会在 ",(0,r.jsx)(i.strong,{children:"UniFi Network"})," 设备下拥有以其命名的独立",(0,r.jsx)(i.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#parent-and-child-devices",children:"子设备"}),"。"]}),`
`,(0,r.jsxs)(i.h2,{id:"传感器",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsxs)(i.h3,{id:"带宽传感器",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#带宽传感器",children:"#"}),"带宽传感器"]}),`
`,(0,r.jsxs)(i.p,{children:["获取报告每个网络客户端接收和发送带宽的实体。这些传感器默认禁用。要启用它们，请参考",(0,r.jsx)(i.a,{href:"#configuration-options",children:"配置选项"}),"中的步骤，展开 ",(0,r.jsx)(i.strong,{children:"更多选项"}),"，并启用 ",(0,r.jsx)(i.strong,{children:"Bandwidth usage sensors for network clients"}),"。"]}),`
`,(0,r.jsxs)(i.h3,{id:"有线客户端链路速度传感器",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#有线客户端链路速度传感器",children:"#"}),"有线客户端链路速度传感器"]}),`
`,(0,r.jsx)(i.p,{children:"获取报告有线网络客户端链路速度的实体。此传感器显示有线客户端与网络交换机或网关之间以兆比特每秒（Mbit/s）为单位的连接速度。这些传感器默认禁用，且仅适用于有活动连接的有线客户端。"}),`
`,(0,r.jsxs)(i.h3,{id:"wlan-客户端传感器",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#wlan-客户端传感器",children:"#"}),"WLAN 客户端传感器"]}),`
`,(0,r.jsx)(i.p,{children:"报告连接到某个 WLAN 的客户端数量的实体。"}),`
`,(0,r.jsxs)(i.h3,{id:"在线时长传感器",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在线时长传感器",children:"#"}),"在线时长传感器"]}),`
`,(0,r.jsx)(i.p,{children:"获取报告每个网络客户端或 UniFi Network 设备在线时长的实体。"}),`
`,(0,r.jsxs)(i.h3,{id:"电源插座传感器",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电源插座传感器",children:"#"}),"电源插座传感器"]}),`
`,(0,r.jsxs)(i.p,{children:[`Get entities reporting the power utilization for outlets that support metrics (such as the AC outlets on the USP-PDU-Pro).
The sensor appears on the `,(0,r.jsx)(i.a,{href:"#child-devices-for-switch-ports-and-power-outlets",children:"outlet's child device"}),"."]}),`
`,(0,r.jsxs)(i.h3,{id:"ups-传感器",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ups-传感器",children:"#"}),"UPS 传感器"]}),`
`,(0,r.jsx)(i.p,{children:"兼容的 UniFi UPS 设备提供电池电量、剩余电池续航时间、输出功率、输出电流、输出电压和输出功率因数等传感器。"}),`
`,(0,r.jsx)(i.p,{children:"Home Assistant 还会根据您的 UPS 型号提供额外的电压传感器："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"UniFi UPS 2U"}),"：旁路电压传感器。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"UniFi UPS 2U Pro"}),"：输入电压传感器。"]}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"设备温度传感器",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备温度传感器",children:"#"}),"设备温度传感器"]}),`
`,(0,r.jsx)(i.p,{children:"获取报告 UniFi Network 设备整体温度的实体。"}),`
`,(0,r.jsxs)(i.h3,{id:"设备状态",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备状态",children:"#"}),"设备状态"]}),`
`,(0,r.jsx)(i.p,{children:"获取报告 UniFi Network 设备当前状态的实体。"}),`
`,(0,r.jsxs)(i.h3,{id:"设备-cpu",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备-cpu",children:"#"}),"设备 CPU"]}),`
`,(0,r.jsx)(i.p,{children:"获取报告 UniFi Network 设备当前 CPU 使用率的实体。"}),`
`,(0,r.jsxs)(i.h3,{id:"设备内存",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备内存",children:"#"}),"设备内存"]}),`
`,(0,r.jsx)(i.p,{children:"获取报告 UniFi Network 设备当前内存使用率的实体。"}),`
`,(0,r.jsxs)(i.h3,{id:"端口带宽传感器",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#端口带宽传感器",children:"#"}),"端口带宽传感器"]}),`
`,(0,r.jsxs)(i.p,{children:["获取报告每个端口接收和发送带宽的实体。这些传感器默认禁用。要启用它们，请参考",(0,r.jsx)(i.a,{href:"#configuration-options",children:"配置选项"}),"中的步骤，展开 ",(0,r.jsx)(i.strong,{children:"更多选项"}),"，并启用 ",(0,r.jsx)(i.strong,{children:"Bandwidth usage sensors for network clients"}),"。"]}),`
`,(0,r.jsxs)(i.h3,{id:"端口链路速度传感器",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#端口链路速度传感器",children:"#"}),"端口链路速度传感器"]}),`
`,(0,r.jsx)(i.p,{children:"获取报告网络设备端口链路协商速度的实体。这些传感器显示每个端口以兆比特每秒（Mbit/s）为单位协商的连接速度。实体默认禁用。"}),`
`,(0,r.jsxs)(i.h3,{id:"防火墙策略计划状态传感器",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#防火墙策略计划状态传感器",children:"#"}),"防火墙策略计划状态传感器"]}),`
`,(0,r.jsx)(i.p,{children:"获取报告基于区域的防火墙策略当前是否生效的实体。您创建的每个策略都会出现一个传感器；预定义的策略会被跳过。该传感器具有以下状态之一："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"Disabled"}),"：策略已关闭。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"Inactive"}),"：策略已开启，但当前时间不在其计划时间内。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"Active"}),"：策略已开启且当前正在生效。"]}),`
`]}),`
`,(0,r.jsx)(i.p,{children:"计划在 UniFi Network 应用程序的时区中进行评估。如果应用程序未报告 Home Assistant 可用的时区，则改用 Home Assistant 的时区。已开启但没有计划，或计划无法被 Home Assistant 识别的策略，将报告未知状态。这些传感器默认禁用。"}),`
`,(0,r.jsxs)(i.h2,{id:"防火墙策略计划",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#防火墙策略计划",children:"#"}),"防火墙策略计划"]}),`
`,(0,r.jsxs)(i.p,{children:["您可以更改所创建的每个基于区域的防火墙策略的计划，例如让某个策略仅在今天生效。每个策略的实体都属于 ",(0,r.jsx)(i.strong,{children:"UniFi Network"})," 设备下以其命名的独立",(0,r.jsx)(i.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#parent-and-child-devices",children:"子设备"}),"。这些实体默认禁用且需要管理员权限，因此请先",(0,r.jsx)(i.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"启用"}),"您需要的实体。更改会立即发送到 UniFi Network 应用程序。"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"Schedule"}),"（选择）：计划模式：",(0,r.jsx)(i.strong,{children:"Always"}),"、",(0,r.jsx)(i.strong,{children:"Every day"}),"、",(0,r.jsx)(i.strong,{children:"Every week"}),"、",(0,r.jsx)(i.strong,{children:"One time"})," 或 ",(0,r.jsx)(i.strong,{children:"Custom"}),"。",(0,r.jsx)(i.strong,{children:"Every week"})," 和 ",(0,r.jsx)(i.strong,{children:"Custom"})," 只能在 UniFi Network 应用程序中选择。"]}),`
`]}),`
`,(0,r.jsxs)(i.p,{children:["更改模式时，策略会保留其时间窗口。如果原本没有时间窗口，则会设置为 09:00 至 12:00，与 UniFi Network 应用程序中的行为一致。选择 ",(0,r.jsx)(i.strong,{children:"One time"})," 会将计划日期设为今天，即使该选项已被选中。今天的日期取自 UniFi Network 应用程序的时区。"]}),`
`,(0,r.jsxs)(i.h2,{id:"灯",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯",children:"#"}),"灯"]}),`
`,(0,r.jsx)(i.p,{children:"灯实体仅适用于支持 LED 灯环自定义的 UniFi 接入点。并非所有接入点都具备此功能。"}),`
`,(0,r.jsxs)(i.h3,{id:"led-控制",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#led-控制",children:"#"}),"LED 控制"]}),`
`,(0,r.jsx)(i.p,{children:"提供对兼容 UniFi 接入点上 LED 灯环的控制。支持 LED 自定义的设备会自动出现实体。可以控制 LED 的状态、亮度和颜色。此功能需要管理员权限。"}),`
`,(0,r.jsx)(d.P,{type:"note",title:"Note",children:(0,r.jsx)(i.p,{children:`
由于设备必须采用新配置，更改可能需要超过 5 秒才能生效。界面会以乐观方式更新。`})}),`
`,(0,r.jsxs)(i.h2,{id:"固件更新",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#固件更新",children:"#"}),"固件更新"]}),`
`,(0,r.jsx)(i.p,{children:"此功能将显示连接到控制器的 UniFi 网络设备是否有可用的固件更新。如果所配置的用户拥有管理员权限，还可以直接从 Home Assistant 安装固件升级。"}),`
`,(0,r.jsxs)(i.h2,{id:"ips-引擎更新",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ips-引擎更新",children:"#"}),"IPS 引擎更新"]}),`
`,(0,r.jsxs)(i.p,{children:["报告其 Suricata 入侵防御系统（IPS）引擎版本的 UniFi 网关会获得一个诊断性的 ",(0,r.jsx)(i.strong,{children:"IPS engine"})," 更新实体。此实体默认禁用。它显示正在运行的引擎版本，以及当网关有引擎升级排队时将要升级到的版本。当排队的引擎升级尚未应用时，它会显示有可用更新。"]}),`
`,(0,r.jsx)(i.p,{children:"此实体仅用于信息展示：无法从 Home Assistant 安装引擎升级。但该实体在自动化中仍然有用，例如在引擎升级等待安装时收到通知。"}),`
`,(0,r.jsxs)(i.h2,{id:"示例",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,r.jsxs)(i.h3,{id:"社区蓝图",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#社区蓝图",children:"#"}),"社区蓝图"]}),`
`,(0,r.jsxs)(i.p,{children:["Home Assistant 社区创建了使用 UniFi Network 集成的蓝图，用于基于在线状态的自动化或 Wi-Fi 定时等常见用例。您可以在",(0,r.jsx)(i.a,{href:"https://community.home-assistant.io/c/blueprints-exchange/53?tags=unifi",rel:"noopener noreferrer",target:"_blank",children:"社区论坛的蓝图交流区"}),"中浏览它们。"]}),`
`,(0,r.jsxs)(i.h2,{id:"数据更新",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(i.p,{children:"UniFi Network 集成 使用与 UniFi Network 应用程序的本地推送连接（WebSocket）。这意味着客户端、设备和网络配置的状态更改会在控制器上发生时以近乎实时的方式接收，无需 轮询。UniFi Network 应用程序不会推送的数据（如基于区域的防火墙策略）则每 10 秒轮询一次。当某类数据没有任何项目时（例如不存在防火墙策略），则会改为每 10 分钟轮询一次，因此第一个新项目可能需要长达 10 分钟才会出现。"}),`
`,(0,r.jsx)(i.p,{children:"如果 WebSocket 连接丢失，集成会自动尝试重新连接。断开连接期间，实体会被标记为不可用，直到连接恢复。"}),`
`,(0,r.jsxs)(i.h2,{id:"已知限制",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"不支持 Ubiquiti SSO 云端用户。"})," 您必须在 UniFi OS 主机中创建本地用户。请参阅",(0,r.jsx)(i.a,{href:"#local-user",children:"本地用户"}),"部分了解操作说明。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"不支持 UniFi Network 和 UniFi OS 的 Early Access 和 Release Candidate 版本。"})," 只有官方 Stable Release 渠道才能与此集成正常配合使用。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"在线检测与 MAC 地址随机化不兼容"}),"，而大多数现代智能手机默认启用此功能。必须在客户端设备上按网络禁用此功能。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"IPS 引擎实体需要网关报告其引擎版本。"})," 例如，运行 UniFi Network 11 的 UniFi Cloud Gateway Fiber 会报告该版本。"]}),`
`,(0,r.jsxs)(i.li,{children:["接入点上 ",(0,r.jsx)(i.strong,{children:"LED 控制的更改"}),"可能需要超过 5 秒才能生效，因为设备必须先采用新配置。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"防火墙策略计划状态可能滞后"}),"于计划的开始或结束最多 10 秒，因为防火墙策略是通过轮询获取的。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"UniFi Network 应用程序的时区仅在集成启动时读取。"})," 如果您更改了时区，请重新加载集成，以便正确评估防火墙策略计划。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"残留实体"}),"：在某些边缘情况下，已从 UniFi Network 中移除的客户端或设备可能仍保留在 Home Assistant 设备注册表中，需要",(0,r.jsx)(i.a,{href:"#removing-a-device-in-home-assistant",children:"手动移除"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(i.h2,{id:"在-home-assistant-中移除设备",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-home-assistant-中移除设备",children:"#"}),"在 Home Assistant 中移除设备"]}),`
`,(0,r.jsx)(i.p,{children:"集成会将 UniFi 设备和网络客户端都填充到 Home Assistant 中。在某些边缘情况下，即使实体已不再存在于 UniFi 网络中，它们仍会残留。这可能导致设备注册表中的条目不断累积。"}),`
`,(0,r.jsx)(i.p,{children:'要手动移除设备条目，请前往设备信息页面，并从设备信息菜单中选择"删除"。'}),`
`,(0,r.jsx)(i.p,{children:"只有自 UniFi 集成启动或重新加载以来不再被 UniFi 识别的客户端/设备才能被移除。"}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsx)(i.img,{src:"https://github.com/home-assistant/home-assistant.io/assets/21991867/c926f5c7-18af-47b5-b888-30cc8511d76a",alt:"4d4ca937-17bb-4902-9949-2ea83e3c2c0c"})}),`
`,(0,r.jsxs)(i.h2,{id:"调试集成",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#调试集成",children:"#"}),"调试集成"]}),`
`,(0,r.jsx)(i.p,{children:"如果您在使用 UniFi Network 应用程序或 集成 时遇到问题，可以在日志中添加调试输出。"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(i.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(i.code,{children:[(0,r.jsxs)(i.span,{className:"line",children:[(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:"logger"}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(i.span,{className:"line",children:[(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-string-expression)"},children:" info"})]}),`
`,(0,r.jsxs)(i.span,{className:"line",children:[(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:"  logs"}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(i.span,{className:"line",children:[(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:"    aiounifi"}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-string-expression)"},children:" debug"})]}),`
`,(0,r.jsxs)(i.span,{className:"line",children:[(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:"    homeassistant.components.unifi"}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-string-expression)"},children:" debug"})]})]})})})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:i}={...n.R(),...e.components};return i?(0,r.jsx)(i,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Funifi.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"硬件支持",text:"硬件支持",depth:3},{id:"软件支持",text:"软件支持",depth:3},{id:"本地用户",text:"本地用户",depth:3},{id:"配置",text:"配置",depth:2},{id:"配置选项",text:"配置选项",depth:2},{id:"child-devices-for-switch-ports-and-power-outlets",text:"Child devices for switch ports and power outlets",depth:2},{id:"button",text:"Button",depth:2},{id:"poe-断电重启",text:"PoE 断电重启",depth:3},{id:"重启-unifi-设备",text:"重启 UniFi 设备",depth:3},{id:"wlan-重新生成密码",text:"WLAN 重新生成密码",depth:3},{id:"图像",text:"图像",depth:2},{id:"在线检测",text:"在线检测",depth:2},{id:"故障排除与时间同步",text:"故障排除与时间同步",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"开关",text:"开关",depth:2},{id:"阻止客户端的网络访问",text:"阻止客户端的网络访问",depth:3},{id:"poe-端口控制",text:"PoE 端口控制",depth:3},{id:"端口控制",text:"端口控制",depth:3},{id:"控制-dpi-流量限制",text:"控制 DPI 流量限制",depth:3},{id:"控制-wlan-可用性",text:"控制 WLAN 可用性",depth:3},{id:"控制端口转发规则",text:"控制端口转发规则",depth:3},{id:"控制流量规则",text:"控制流量规则",depth:3},{id:"控制-policy-engine-规则",text:"控制 Policy Engine 规则",depth:3},{id:"控制基于策略的路由规则",text:"控制基于策略的路由规则",depth:3},{id:"控制基于区域的防火墙策略",text:"控制基于区域的防火墙策略",depth:3},{id:"传感器",text:"传感器",depth:2},{id:"带宽传感器",text:"带宽传感器",depth:3},{id:"有线客户端链路速度传感器",text:"有线客户端链路速度传感器",depth:3},{id:"wlan-客户端传感器",text:"WLAN 客户端传感器",depth:3},{id:"在线时长传感器",text:"在线时长传感器",depth:3},{id:"电源插座传感器",text:"电源插座传感器",depth:3},{id:"ups-传感器",text:"UPS 传感器",depth:3},{id:"设备温度传感器",text:"设备温度传感器",depth:3},{id:"设备状态",text:"设备状态",depth:3},{id:"设备-cpu",text:"设备 CPU",depth:3},{id:"设备内存",text:"设备内存",depth:3},{id:"端口带宽传感器",text:"端口带宽传感器",depth:3},{id:"端口链路速度传感器",text:"端口链路速度传感器",depth:3},{id:"防火墙策略计划状态传感器",text:"防火墙策略计划状态传感器",depth:3},{id:"防火墙策略计划",text:"防火墙策略计划",depth:2},{id:"灯",text:"灯",depth:2},{id:"led-控制",text:"LED 控制",depth:3},{id:"固件更新",text:"固件更新",depth:2},{id:"ips-引擎更新",text:"IPS 引擎更新",depth:2},{id:"示例",text:"示例",depth:2},{id:"社区蓝图",text:"社区蓝图",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"在-home-assistant-中移除设备",text:"在 Home Assistant 中移除设备",depth:2},{id:"调试集成",text:"调试集成",depth:2}],title:"UniFi Network",headingTitle:"UniFi Network",frontmatter:{title:"UniFi Network",ha_release:.81,ha_domain:"unifi",ha_integration_type:"hub",ha_category:["Routers & network","Network presence"],ha_iot_class:"Local Push",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@Kane610"],ha_platforms:["button","device_tracker","diagnostics","image","light","select","sensor","switch","update"],description:"如何配置 UniFi Network 集成以与 Ubiquiti 的 UniFi Network 应用程序配合使用的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何配置 UniFi Network 集成以与 Ubiquiti 的 UniFi Network 应用程序配合使用的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(i,{},{default:h})}}]);