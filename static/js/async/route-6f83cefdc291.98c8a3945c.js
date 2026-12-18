"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["45c"],{ng(s,e,t){t.N(e);var i=t.r("X1"),n=t.r("l");function r(s){let e={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...n.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"重新加载重启重新启动和关闭",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新加载重启重新启动和关闭",children:"#"}),"重新加载、重启、重新启动和关闭"]}),`
`,(0,i.jsx)(e.p,{children:"您可以从用户界面、自动化或脚本，或命令行来重新加载、重启、重新启动或关闭 Home Assistant。"}),`
`,(0,i.jsxs)(e.h2,{id:"使用哪种选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用哪种选项",children:"#"}),"使用哪种选项"]}),`
`,(0,i.jsx)(e.p,{children:"这些选项的影响范围不同，Home Assistant 不可用的时间长短也不同："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"#reloading-the-yaml-configuration",children:"快速重新加载"}),"：无需重启即可加载 YAML 文件中的更改。Home Assistant 保持可用。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"#restarting-home-assistant",children:"重启"}),"：停止 Home Assistant 并再次启动。当更改需要重启时使用。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"#restarting-home-assistant-in-safe-mode",children:"以安全模式重启"}),"：在不加载自定义集成和社区前端模块的情况下重启。用于查找问题的原因。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"#rebooting-the-system",children:"重新启动系统"}),"：重新启动整个系统，包括所有应用。仅适用于 Home Assistant Operating System。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"#shutting-down-the-system",children:"关闭系统"}),"：关闭整个系统，包括所有应用。仅适用于 Home Assistant Operating System。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"重新加载-yaml-配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新加载-yaml-配置",children:"#"}),"重新加载 YAML 配置"]}),`
`,(0,i.jsxs)(e.p,{children:["快速重新加载无需重启即可加载 YAML 文件中的更改。它会重新加载所有支持重新加载的集成、核心配置、您的主题以及您的自定义模板。Home Assistant 保持可用。如果您不确定需要哪种选项，请参阅",(0,i.jsx)(e.a,{href:"#which-option-to-use",children:"使用哪种选项"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["编辑 YAML 文件后使用快速重新加载。某些更改则需要",(0,i.jsx)(e.a,{href:"#restarting-home-assistant",children:"重启"}),"。例如，首次在 YAML 中添加集成时。"]}),`
`,(0,i.jsx)(e.p,{children:"在重新加载之前，Home Assistant 会检查您的配置。如果配置无效，Home Assistant 不会重新加载，并显示错误。"}),`
`,(0,i.jsxs)(e.h3,{id:"前提条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"管理员权限。"}),`
`,(0,i.jsxs)(e.li,{children:["有效的配置。要检查配置，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#configuration-check",children:"配置检查"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"从用户界面重新加载-yaml-配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面重新加载-yaml-配置",children:"#"}),"从用户界面重新加载 YAML 配置"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/system_dashboard/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/system_dashboard.svg",alt:"Open Settings > System in your Home Assistant instance."})}),"，在右上角选择电源 [mdi:power] 图标。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"Quick reload"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"结果：Home Assistant 立即重新加载。没有确认步骤。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"重新加载-yaml-配置的其他方式",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新加载-yaml-配置的其他方式",children:"#"}),"重新加载 YAML 配置的其他方式"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["在自动化或脚本中，使用 ",(0,i.jsx)(e.a,{href:"/home-assistant/actions/homeassistant.reload_all/index.html",children:(0,i.jsx)(e.strong,{children:"Reload all Home Assistant configuration"})}),` 动作。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"该动作仅对管理员有效。如果没有管理员权限的人启动它，例如从仪表盘启动，它将失败。由触发器启动的自动化可以使用它。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["要仅重新加载某些部分，例如自动化或脚本，请前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_yaml/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_yaml.svg",alt:"Open Settings > Tools > YAML in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"重启-home-assistant",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重启-home-assistant",children:"#"}),"重启 Home Assistant"]}),`
`,(0,i.jsxs)(e.p,{children:["重启会停止 Home Assistant 并再次启动。所有集成都会重新加载。正在运行的自动化和脚本会被中断，Home Assistant 在再次启动之前不可用。如果您不确定需要哪种选项，请参阅",(0,i.jsx)(e.a,{href:"#which-option-to-use",children:"使用哪种选项"}),"。"]}),`
`,(0,i.jsx)(e.p,{children:"当更改需要重启时，或 Home Assistant 要求您重启时，使用重启。"}),`
`,(0,i.jsx)(e.p,{children:"在重启之前，Home Assistant 会检查您的配置。如果配置无效，Home Assistant 不会重启，并显示一条链接到日志的通知。"}),`
`,(0,i.jsxs)(e.h3,{id:"前提条件-1",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-1",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"管理员权限。"}),`
`,(0,i.jsxs)(e.li,{children:["有效的配置。要检查配置，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#configuration-check",children:"配置检查"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["没有正在进行的数据库升级。在升级期间，Home Assistant 会在侧边栏的 ",(0,i.jsx)(e.strong,{children:"Notifications"})," 下显示 ",(0,i.jsx)(e.strong,{children:"Database upgrade in progress"})," 通知。升级完成后该通知会消失。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"从用户界面重启-home-assistant",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面重启-home-assistant",children:"#"}),"从用户界面重启 Home Assistant"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/system_dashboard/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/system_dashboard.svg",alt:"Open Settings > System in your Home Assistant instance."})}),"，在右上角选择电源 [mdi:power] 图标。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"Restart Home Assistant"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"对话框会列出正在运行且将被中断的自动化和脚本。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"Restart"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["如果正在创建、上传或恢复备份，该按钮将显示为 ",(0,i.jsx)(e.strong,{children:"Wait and restart"}),"。此时 Home Assistant 会等待备份完成。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"重启-home-assistant-的其他方式",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重启-home-assistant-的其他方式",children:"#"}),"重启 Home Assistant 的其他方式"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["在自动化或脚本中，使用 ",(0,i.jsx)(e.a,{href:"/home-assistant/actions/homeassistant.restart/index.html",children:(0,i.jsx)(e.strong,{children:"Restart Home Assistant"})}),` 动作。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"该动作仅对管理员有效。如果没有管理员权限的人启动它，例如从仪表盘启动，它将失败。由触发器启动的自动化可以使用它。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["在 Home Assistant Operating System 上，在",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#home-assistant-via-the-command-line",children:"命令行"}),"中输入 ",(0,i.jsx)(e.code,{children:"ha core restart"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 Home Assistant Container 上，重新启动容器，例如使用 ",(0,i.jsx)(e.code,{children:"docker restart homeassistant"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"以安全模式重启-home-assistant",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#以安全模式重启-home-assistant",children:"#"}),"以安全模式重启 Home Assistant"]}),`
`,(0,i.jsxs)(e.p,{children:["安全模式会在不加载您的自定义集成和社区前端模块的情况下重启 Home Assistant。如果问题在安全模式下消失，那么其中之一很可能是原因。安全模式会持续到下一次重启。如果您不确定需要哪种选项，请参阅",(0,i.jsx)(e.a,{href:"#which-option-to-use",children:"使用哪种选项"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["有关启动安全模式的更多方式，以及如何使用它来查找问题，请参阅故障排除文档中的",(0,i.jsx)(e.a,{href:"/home-assistant/docs/troubleshooting_general/index.html#restarting-home-assistant-in-safe-mode",children:"以安全模式重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(e.h3,{id:"前提条件-2",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-2",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"管理员权限。"}),`
`,(0,i.jsxs)(e.li,{children:["有效的配置。要检查配置，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#configuration-check",children:"配置检查"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["没有正在进行的数据库升级。在升级期间，Home Assistant 会在侧边栏的 ",(0,i.jsx)(e.strong,{children:"Notifications"})," 下显示 ",(0,i.jsx)(e.strong,{children:"Database upgrade in progress"})," 通知。升级完成后该通知会消失。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"从用户界面以安全模式重启-home-assistant",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面以安全模式重启-home-assistant",children:"#"}),"从用户界面以安全模式重启 Home Assistant"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/system_dashboard/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/system_dashboard.svg",alt:"Open Settings > System in your Home Assistant instance."})}),"，在右上角选择电源 [mdi:power] 图标。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"More options"}),"，然后选择 ",(0,i.jsx)(e.strong,{children:"Restart Home Assistant in safe mode"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"Restart"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["要退出安全模式，请再次",(0,i.jsx)(e.a,{href:"#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"以安全模式重启-home-assistant-的其他方式",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#以安全模式重启-home-assistant-的其他方式",children:"#"}),"以安全模式重启 Home Assistant 的其他方式"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["在自动化或脚本中，使用 ",(0,i.jsx)(e.a,{href:"/home-assistant/actions/homeassistant.restart/index.html",children:(0,i.jsx)(e.strong,{children:"Restart Home Assistant"})})," 动作，并打开 ",(0,i.jsx)(e.strong,{children:"Safe mode"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"该动作仅对管理员有效。如果没有管理员权限的人启动它，例如从仪表盘启动，它将失败。由触发器启动的自动化可以使用它。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["在 Home Assistant Operating System 上，在",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#home-assistant-via-the-command-line",children:"命令行"}),"中输入 ",(0,i.jsx)(e.code,{children:"ha core restart --safe-mode"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"重新启动系统",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新启动系统",children:"#"}),"重新启动系统"]}),`
`,(0,i.jsxs)(e.p,{children:["重新启动会重启运行 Home Assistant 的整个系统，包括所有应用。重新启动仅在 Home Assistant Operating System 上可用。如果您不确定需要哪种选项，请参阅",(0,i.jsx)(e.a,{href:"#which-option-to-use",children:"使用哪种选项"}),"。"]}),`
`,(0,i.jsx)(e.p,{children:"当 Home Assistant 要求您重新启动系统时（例如在修复问题中），使用重新启动。"}),`
`,(0,i.jsxs)(e.h3,{id:"前提条件-3",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-3",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"管理员权限。"}),`
`,(0,i.jsx)(e.li,{children:"Home Assistant Operating System。"}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"从用户界面重新启动系统",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面重新启动系统",children:"#"}),"从用户界面重新启动系统"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/system_dashboard/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/system_dashboard.svg",alt:"Open Settings > System in your Home Assistant instance."})}),"，在右上角选择电源 [mdi:power] 图标。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"More options"}),"，然后选择 ",(0,i.jsx)(e.strong,{children:"Reboot system"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"Reboot"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["如果备份正在进行中，该按钮将显示为 ",(0,i.jsx)(e.strong,{children:"Wait and reboot"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"重新启动系统的其他方式",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新启动系统的其他方式",children:"#"}),"重新启动系统的其他方式"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["在自动化或脚本中，使用 ",(0,i.jsx)(e.a,{href:"/home-assistant/actions/hassio.host_reboot/index.html",children:(0,i.jsx)(e.strong,{children:"Reboot the host system"})}),` 动作。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"该动作仅对管理员有效。如果没有管理员权限的人启动它，例如从仪表盘启动，它将失败。由触发器启动的自动化可以使用它。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#home-assistant-via-the-command-line",children:"命令行"}),"中输入 ",(0,i.jsx)(e.code,{children:"ha host reboot"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"关闭系统",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关闭系统",children:"#"}),"关闭系统"]}),`
`,(0,i.jsxs)(e.p,{children:["关闭会关掉运行 Home Assistant 的整个系统，包括所有应用。关闭仅在 Home Assistant Operating System 上可用。如果您不确定需要哪种选项，请参阅",(0,i.jsx)(e.a,{href:"#which-option-to-use",children:"使用哪种选项"}),"。"]}),`
`,(0,i.jsx)(e.p,{children:"在断开电源或移动设备之前使用它。要再次启动系统，您需要自己将其打开。例如，断开电源然后重新连接。"}),`
`,(0,i.jsxs)(e.h3,{id:"前提条件-4",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-4",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"管理员权限。"}),`
`,(0,i.jsx)(e.li,{children:"Home Assistant Operating System。"}),`
`,(0,i.jsx)(e.li,{children:"能够访问设备，以便您可以再次将其打开。"}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"从用户界面关闭系统",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面关闭系统",children:"#"}),"从用户界面关闭系统"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/system_dashboard/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/system_dashboard.svg",alt:"Open Settings > System in your Home Assistant instance."})}),"，在右上角选择电源 [mdi:power] 图标。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"More options"}),"，然后选择 ",(0,i.jsx)(e.strong,{children:"Shut down system"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"Shut down"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["如果备份正在进行中，该按钮将显示为 ",(0,i.jsx)(e.strong,{children:"Wait and shut down"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"关闭系统的其他方式",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关闭系统的其他方式",children:"#"}),"关闭系统的其他方式"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["在自动化或脚本中，使用 ",(0,i.jsx)(e.a,{href:"/home-assistant/actions/hassio.host_shutdown/index.html",children:(0,i.jsx)(e.strong,{children:"Power off the host system"})}),` 动作。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"该动作仅对管理员有效。如果没有管理员权限的人启动它，例如从仪表盘启动，它将失败。由触发器启动的自动化可以使用它。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#home-assistant-via-the-command-line",children:"命令行"}),"中输入 ",(0,i.jsx)(e.code,{children:"ha host shutdown"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["要仅停止 Home Assistant 而不停止系统，请使用 ",(0,i.jsx)(e.a,{href:"/home-assistant/actions/homeassistant.stop/index.html",children:(0,i.jsx)(e.strong,{children:"Stop Home Assistant"})})," 动作。Home Assistant 不会自行再次启动。"]}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(r,{...s})}):r(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fcommon-tasks%2Fgeneral%2Frestarting.md"]={toc:[{id:"使用哪种选项",text:"使用哪种选项",depth:2},{id:"重新加载-yaml-配置",text:"重新加载 YAML 配置",depth:2},{id:"前提条件",text:"前提条件",depth:3},{id:"从用户界面重新加载-yaml-配置",text:"从用户界面重新加载 YAML 配置",depth:3},{id:"重新加载-yaml-配置的其他方式",text:"重新加载 YAML 配置的其他方式",depth:3},{id:"重启-home-assistant",text:"重启 Home Assistant",depth:2},{id:"前提条件-1",text:"前提条件",depth:3},{id:"从用户界面重启-home-assistant",text:"从用户界面重启 Home Assistant",depth:3},{id:"重启-home-assistant-的其他方式",text:"重启 Home Assistant 的其他方式",depth:3},{id:"以安全模式重启-home-assistant",text:"以安全模式重启 Home Assistant",depth:2},{id:"前提条件-2",text:"前提条件",depth:3},{id:"从用户界面以安全模式重启-home-assistant",text:"从用户界面以安全模式重启 Home Assistant",depth:3},{id:"以安全模式重启-home-assistant-的其他方式",text:"以安全模式重启 Home Assistant 的其他方式",depth:3},{id:"重新启动系统",text:"重新启动系统",depth:2},{id:"前提条件-3",text:"前提条件",depth:3},{id:"从用户界面重新启动系统",text:"从用户界面重新启动系统",depth:3},{id:"重新启动系统的其他方式",text:"重新启动系统的其他方式",depth:3},{id:"关闭系统",text:"关闭系统",depth:2},{id:"前提条件-4",text:"前提条件",depth:3},{id:"从用户界面关闭系统",text:"从用户界面关闭系统",depth:3},{id:"关闭系统的其他方式",text:"关闭系统的其他方式",depth:3}],title:"重新加载、重启、重新启动和关闭",headingTitle:"重新加载、重启、重新启动和关闭",frontmatter:{title:"重新加载、重启、重新启动和关闭",description:"如何重新加载 YAML 配置、重启 Home Assistant、以安全模式重启、重新启动或关闭系统，以及何时使用每种选项。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/docs/troubleshooting_general/#restarting-home-assistant-in-safe-mode"},{title:"以安全模式重启 Home Assistant"},{docs:"/common-tasks/os/#configuration-check"},{title:"配置检查"}],search:!1},description:"如何重新加载 YAML 配置、重启 Home Assistant、以安全模式重启、重新启动或关闭系统，以及何时使用每种选项。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},t.d(e,{},{default:a})}}]);