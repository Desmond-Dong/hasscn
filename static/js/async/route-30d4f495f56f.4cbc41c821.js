"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ioh"],{TEc(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l");function d(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"private-ble-device",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#private-ble-device",children:"#"}),"Private BLE Device"]}),`
`,(0,r.jsxs)(s.p,{children:["一些 BLE 设备使用一种称为可解析私有地址（Resolvable Private Addresses）的隐私功能，以防止商家在你外出携带智能设备时追踪你。它不再使用单一的静态地址（该地址可用于追踪你），而是频繁更改其蓝牙地址。如果你已启用并正常运行 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/bluetooth.html",children:"Bluetooth"}),"，并且知道设备的身份解析密钥（Identity Resolving Key），就可以将其作为私有 BLE 设备添加到 Home Assistant 中。然后我们就能找出哪些随机 MAC 地址与该 IRK 相关，并对它们进行追踪。"]}),`
`,(0,r.jsx)(s.p,{children:"除了告诉你设备在家还是离开之外，它还可以告诉你到最近的蓝牙适配器或代理的估计距离及其信号强度。"}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Private BLE Device device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=private_ble_device",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["转到 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[`在右下角，选择
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=private_ble_device",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Private BLE Device"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"在将设备添加到 Home Assistant 之前，设备必须已开机并在范围内进行广播——我们会检查它是否可见，以验证你的 IRK 是否正确。"}),`
`,(0,r.jsx)(s.p,{children:"编码 IRK 有两种常见表示方式——base64 编码或十六进制编码。本集成两种都支持。"}),`
`,(0,r.jsxs)(s.h2,{id:"获取你的身份解析密钥irk",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取你的身份解析密钥irk",children:"#"}),"获取你的身份解析密钥（IRK）"]}),`
`,(0,r.jsxs)(s.h3,{id:"在-macos-上",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-macos-上",children:"#"}),"在 macOS 上"]}),`
`,(0,r.jsx)(s.p,{children:"如果你想获取 iPhone 或 Apple Watch 的 IRK，必须在 Mac 上使用与这些设备相同的 iCloud 账户登录。此过程也适用于与 macOS 配对的设备。"}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["启动",(0,r.jsx)(s.strong,{children:"钥匙串访问"}),"（Keychain Access）应用程序。"]}),`
`,(0,r.jsxs)(s.li,{children:["根据你的 macOS 版本，钥匙串访问的界面可能有所不同。在 macOS 26 上，在左侧边栏中选择",(0,r.jsx)(s.strong,{children:"本地项目"}),"（Local Items）。在较旧的 macOS 版本上，在侧边栏中选择 ",(0,r.jsx)(s.strong,{children:"iCloud"}),"。"]}),`
`,(0,r.jsx)(s.li,{children:"在右上角的搜索栏中，输入 Bluetooth。"}),`
`,(0,r.jsx)(s.li,{children:"将显示一个 GUID 列表。"}),`
`,(0,r.jsxs)(s.li,{children:["点击列表中的第一条记录。在顶部的",(0,r.jsx)(s.strong,{children:"账户"}),"（Account）字段中，你应该会看到 ",(0,r.jsx)(s.code,{children:"Public: XX:XX:XX:XX:XX:XX"}),"（或 Random——以 random 开头的记录可以忽略）。"]}),`
`,(0,r.jsxs)(s.li,{children:["向下滚动浏览记录，找到与你的 iPhone/Watch 匹配的 MAC 地址（你可以在手机/手表的",(0,r.jsx)(s.strong,{children:"设置"})," > ",(0,r.jsx)(s.strong,{children:"通用"})," > ",(0,r.jsx)(s.strong,{children:"关于本机"}),"中找到它）。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择",(0,r.jsx)(s.strong,{children:"显示密码"}),"。"]}),`
`,(0,r.jsx)(s.li,{children:"你需要输入你的密码，然后输入你的用户名和密码。"}),`
`,(0,r.jsxs)(s.li,{children:["macOS 将显示一些 XML。你要找的是 ",(0,r.jsx)(s.strong,{children:"Remote IRK"})," 字段。之后有一个数据字段，其中包含你的身份解析密钥的 base64 编码版本。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"在-windows-上--针对-android",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-windows-上--针对-android",children:"#"}),"在 Windows 上 / 针对 Android"]}),`
`,(0,r.jsxs)(s.p,{children:["如果你的 Android 手机已获取 root 权限，可以在文件 ",(0,r.jsx)(s.code,{children:"/data/misc/bluedroid/bt_config.conf"})," 中查看 IRK（以及 LTK）。LE_LOCAL_KEY_IRK 指定 Android 设备自身的 IRK，而文件中每个已配对设备的 LE_KEY_PID 的前 16 个字节表示该配对设备的 IRK。请注意，存储在此文件中的密钥为小端序（little-endian），因此需要反转此文件中密钥的字节顺序。例如，小端序的 IRK 22BC0E3F2EACF08EE36B865553EA0B4E 需要更改为 4E0BEA5355866BE38EF0AC2E3F0EBC22。"]}),`
`,(0,r.jsx)(s.p,{children:"或者，可以使用 Wireshark 获取 Android 手机和/或辅助设备的 IRK："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:'在 Android 手机的开发者设置中，启用"USB 调试"和"启用蓝牙 HCI 信息收集日志"选项。'}),`
`,(0,r.jsx)(s.li,{children:"确保第二个蓝牙设备（例如智能手表或耳机）处于未配对状态。"}),`
`,(0,r.jsx)(s.li,{children:"在手机上禁用并重新启用蓝牙，然后重新配对辅助设备。"}),`
`,(0,r.jsxs)(s.li,{children:["将 Android 手机连接到安装了 ",(0,r.jsx)(s.a,{href:"https://developer.android.com/tools/adb",rel:"noopener noreferrer",target:"_blank",children:"adb"})," 的电脑。"]}),`
`,(0,r.jsxs)(s.li,{children:["建立 adb 连接（",(0,r.jsx)(s.code,{children:"adb connect..."}),"），然后运行命令：",(0,r.jsx)(s.code,{children:"adb bugreport scanwatch"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在生成的 ",(0,r.jsx)(s.code,{children:"scanwatch.zip"})," 文件中，找到并解压 ",(0,r.jsx)(s.code,{children:"FS\\data\\misc\\bluetooth\\logs\\btsnoop_hci.log"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.a,{href:"https://www.wireshark.org/download.html",rel:"noopener noreferrer",target:"_blank",children:"Wireshark"})," 中打开 ",(0,r.jsx)(s.code,{children:"btsnoop_hci.log"}),"，并搜索 ",(0,r.jsx)(s.code,{children:"btsmp.id_resolving_key"}),"。"]}),`
`,(0,r.jsx)(s.li,{children:'选择其中一个数据帧，并展开"Bluetooth Security Manager Protocol"。十六进制转储将显示发送或接收设备的 IRK。'}),`
`,(0,r.jsxs)(s.li,{children:["反转显示的值。例如，如果它是 ",(0,r.jsx)(s.code,{children:"763af6c7f7d94ad6c262158e2320544e"}),"，则要使用的 IRK 为：",(0,r.jsx)(s.code,{children:"4e5420238e1562c2d64ad9f7c7f63a76"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"在-windows-上---针对任何将连接到电脑的设备",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-windows-上---针对任何将连接到电脑的设备",children:"#"}),"在 Windows 上 - 针对任何将连接到电脑的设备"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["从 Microsoft 获取 PsExec 工具。它包含在 ",(0,r.jsx)(s.a,{href:"https://learn.microsoft.com/en-us/sysinternals/downloads/psexec",rel:"noopener noreferrer",target:"_blank",children:"Sysinternals Suite"})," 中。下载并解压 ",(0,r.jsx)(s.code,{children:"PsExec.exe"})," 或 ",(0,r.jsx)(s.code,{children:"PsExec64.exe"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["以管理员身份打开命令提示符：按下 Windows 键，输入 ",(0,r.jsx)(s.code,{children:"cmd"}),"，右键点击",(0,r.jsx)(s.strong,{children:"命令提示符"}),"，然后选择",(0,r.jsx)(s.strong,{children:"以管理员身份运行"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["运行 PsExec：导航到 PsExec 所在的文件夹，并运行 ",(0,r.jsx)(s.code,{children:"psexec -i -s cmd"})," 或 ",(0,r.jsx)(s.code,{children:"psexec64 -i -s cmd"}),"。此命令将打开一个具有 SYSTEM 权限的新命令提示符窗口。"]}),`
`,(0,r.jsxs)(s.li,{children:["验证 SYSTEM 权限：在新的命令提示符窗口中，输入 ",(0,r.jsx)(s.code,{children:"whoami"})," 以确认你拥有 SYSTEM 权限。"]}),`
`,(0,r.jsxs)(s.li,{children:["以 SYSTEM 权限打开注册表编辑器：在新的命令提示符窗口中，输入 ",(0,r.jsx)(s.code,{children:"regedit"})," 以 SYSTEM 权限打开注册表编辑器。"]}),`
`,(0,r.jsxs)(s.li,{children:["定位 IRK：导航到 ",(0,r.jsx)(s.code,{children:"HKLM\\SYSTEM\\CurrentControlSet\\Services\\BTHPORT\\Parameters\\Keys"}),"。有一个子文件夹可能保存着电脑蓝牙适配器的 MAC 地址，在其中查找与你的蓝牙设备 MAC 地址对应的文件夹。"]}),`
`,(0,r.jsxs)(s.li,{children:["右键点击该密钥（文件夹）并选择导出。将 ",(0,r.jsx)(s.code,{children:".reg"})," 文件保存到某个位置。"]}),`
`,(0,r.jsxs)(s.li,{children:["在记事本中打开 ",(0,r.jsx)(s.code,{children:".reg"})," 文件。要打开",(0,r.jsx)(s.strong,{children:"替换"}),"窗口，请按 Ctrl+H。",(0,r.jsx)(s.strong,{children:"查找内容："}),'","，',(0,r.jsx)(s.strong,{children:"替换为："}),'""。选择',(0,r.jsx)(s.strong,{children:"全部替换"}),"。这将删除十六进制值中的所有逗号。"]}),`
`,(0,r.jsxs)(s.li,{children:["复制 IRK 值（仅 ",(0,r.jsx)(s.code,{children:"hex:"})," 之后的部分），即可直接使用。无需反转字节顺序。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"espresense",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#espresense",children:"#"}),"ESPresense"]}),`
`,(0,r.jsx)(s.p,{children:"如果你已经在使用 ESPresense 进行身份解析密钥追踪，那么你已经拥有十六进制编码版本的身份解析密钥。Home Assistant 可以直接使用此格式的密钥。"})]})}function c(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(d,{...e})}):d(e)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fprivate_ble_device.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"获取你的身份解析密钥irk",text:"获取你的身份解析密钥（IRK）",depth:2},{id:"在-macos-上",text:"在 macOS 上",depth:3},{id:"在-windows-上--针对-android",text:"在 Windows 上 / 针对 Android",depth:3},{id:"在-windows-上---针对任何将连接到电脑的设备",text:"在 Windows 上 - 针对任何将连接到电脑的设备",depth:3},{id:"espresense",text:"ESPresense",depth:2}],title:"Private BLE Device",headingTitle:"Private BLE Device",frontmatter:{title:"Private BLE Device",ha_release:2023.1,ha_domain:"private_ble_device",ha_integration_type:"device",ha_category:["Trackers"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@Jc2k"],ha_platforms:["device_tracker","sensor"],description:"将私有 BLE 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将私有 BLE 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:c})}}]);