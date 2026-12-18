"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["qnh"],{ssX(s,e,i){i.N(e);var n=i.r("X1"),t=i.r("l");function r(s){let e={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...t.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"常规故障排除",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常规故障排除",children:"#"}),"常规故障排除"]}),`
`,(0,n.jsx)(e.p,{children:"本页面介绍了几种 Home Assistant 运行不符合预期的常见情况，以及如何恢复正常：恢复模式、安全模式和更新缺失。"}),`
`,(0,n.jsxs)(e.h2,{id:"home-assistant-进入了恢复模式",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-进入了恢复模式",children:"#"}),"Home Assistant 进入了恢复模式"]}),`
`,(0,n.jsxs)(e.h3,{id:"症状",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状",children:"#"}),"症状"]}),`
`,(0,n.jsxs)(e.p,{children:["您的仪表盘显示一张 ",(0,n.jsx)(e.strong,{children:"恢复模式已激活"})," 卡片，而不是您平常看到的卡片。"]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/docs/troubleshooting/recovery_mode_active.png",alt:"仪表盘上恢复模式已激活卡片的截图"})}),`
`,(0,n.jsxs)(e.h3,{id:"说明",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明",children:"#"}),"说明"]}),`
`,(0,n.jsx)(e.p,{children:"当某个问题导致 Home Assistant 无法正常启动时，它会以恢复模式启动。常见原因是 YAML 文件（例如 configuration.yaml）中存在错误。"}),`
`,(0,n.jsx)(e.p,{children:"在恢复模式下，Home Assistant 会忽略您的配置，仅加载最少的一组集成。您的设备和自动化不会运行，但您仍然可以打开用户界面、查看日志、使用应用编辑文件以及恢复备份。"}),`
`,(0,n.jsxs)(e.h3,{id:"解决方法",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/logs/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/logs.svg",alt:"Open 设置 > 系统 > 日志 in your Home Assistant instance."})}),"，查找能说明问题原因的错误信息。它通常会指出导致问题的文件和行号。"]}),`
`,(0,n.jsxs)(e.li,{children:["修复配置文件中的错误。如果您运行的是 Home Assistant Operating System，可以使用 Studio Code Server 等应用来",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/index.html#editing-configurationyaml",children:"编辑您的配置"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"重启 Home Assistant。"}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["如果您找不到或无法修复错误，也可以在 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/backup/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/backup.svg",alt:"Open 设置 > 系统 > 备份 in your Home Assistant instance."})})," 下恢复问题出现之前的备份。"]}),`
`,(0,n.jsxs)(e.p,{children:["如果您因为忘记密码而被锁在门外，无法通过用户界面编辑配置，请按照",(0,n.jsx)(e.a,{href:"/home-assistant/docs/locked_out/index.html",children:"重置密码"}),"的步骤操作。"]}),`
`,(0,n.jsxs)(e.h2,{id:"以安全模式重启-home-assistant",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#以安全模式重启-home-assistant",children:"#"}),"以安全模式重启 Home Assistant"]}),`
`,(0,n.jsx)(e.p,{children:"如果 Home Assistant 运行异常而您找不到原因，可以以安全模式重启它来缩小排查范围。"}),`
`,(0,n.jsx)(e.p,{children:"安全模式会在不加载任何自定义集成、自定义卡片或主题的情况下启动 Home Assistant。如果问题在安全模式下消失，那么原因很可能是其中之一，而不是 Home Assistant 本身。在报告问题之前，请先检查该问题在安全模式下是否仍然出现。"}),`
`,(0,n.jsx)(e.p,{children:"安全模式只持续到下一次重启为止。要退出安全模式，请再次重启 Home Assistant。"}),`
`,(0,n.jsx)(e.p,{children:"您可以通过以下几种方式以安全模式重启："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"从用户界面："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/system_dashboard/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/system_dashboard.svg",alt:"Open 设置 > 系统 in your Home Assistant instance."})}),"，在右上角选择电源 [mdi:power] 图标。选择 ",(0,n.jsx)(e.strong,{children:"更多选项"}),"，选择 ",(0,n.jsx)(e.strong,{children:"以安全模式重启 Home Assistant"}),"，然后选择 ",(0,n.jsx)(e.strong,{children:"重启"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["其他重启选项，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html",children:"重新加载、重启、重新启动和关闭"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["从",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#home-assistant-via-the-command-line",children:"命令行"}),"："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`运行：
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ha"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" core"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" restart"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --safe-mode"})]})})})}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"通过在配置目录中创建文件："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["在您的 Home Assistant 配置目录中创建一个名为 ",(0,n.jsx)(e.code,{children:"safe-mode"})," 的空文件，然后重启 Home Assistant。Home Assistant 会在启动时检测到该文件，以安全模式启动，并删除该文件。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"我看不到任何更新",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我看不到任何更新",children:"#"}),"我看不到任何更新"]}),`
`,(0,n.jsxs)(e.p,{children:["通常，更新会显示在 ",(0,n.jsx)(e.strong,{children:"设置"})," 页面的顶部。如果您在那里看不到更新，可能是 ",(0,n.jsx)(e.strong,{children:"可见性"})," 选项被禁用了。"]}),`
`,(0,n.jsxs)(e.h3,{id:"解决方法-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"设置"})," 页面，在右上角选择三个点 [mdi:dots-vertical] 菜单，然后选择 ",(0,n.jsx)(e.strong,{children:"检查更新"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/updates/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/updates.svg",alt:"Open 设置 > 系统 > 更新 in your Home Assistant instance."})}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"选择更新通知。"}),`
`,(0,n.jsxs)(e.li,{children:["选择齿轮 [mdi:cog-outline] 图标，然后将 ",(0,n.jsx)(e.strong,{children:"可见"})," 设置为启用。"]}),`
`]}),`
`]}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...t.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(r,{...s})}):r(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Ftroubleshooting_general.md"]={toc:[{id:"home-assistant-进入了恢复模式",text:"Home Assistant 进入了恢复模式",depth:2},{id:"症状",text:"症状",depth:3},{id:"说明",text:"说明",depth:3},{id:"解决方法",text:"解决方法",depth:3},{id:"以安全模式重启-home-assistant",text:"以安全模式重启 Home Assistant",depth:2},{id:"我看不到任何更新",text:"我看不到任何更新",depth:2},{id:"解决方法-1",text:"解决方法",depth:3}],title:"常规故障排除",headingTitle:"常规故障排除",frontmatter:{title:"常规故障排除",description:"常规故障排除信息 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/docs/configuration/#editing-configurationyaml"},{title:"编辑您的配置"},{docs:"/integrations/recovery_mode/"},{title:"恢复模式集成"},{docs:"/docs/locked_out/"},{title:"重置您的密码"},{docs:"/common-tasks/os/#home-assistant-via-the-command-line"},{title:"通过命令行使用 Home Assistant"}],search:!1},description:"常规故障排除信息 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:a})}}]);