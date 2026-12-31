"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["bvn"],{jw0(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function l(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"我被锁在外面了",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我被锁在外面了",children:"#"}),"我被锁在外面了！"]}),`
`,(0,i.jsx)(s.p,{children:"以下章节介绍如何从无法登录或需要恢复数据的情况中恢复。"}),`
`,(0,i.jsxs)(s.h2,{id:"忘记用户名",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#忘记用户名",children:"#"}),"忘记用户名"]}),`
`,(0,i.jsxs)(s.h3,{id:"症状",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状",children:"#"}),"症状"]}),`
`,(0,i.jsxs)(s.p,{children:["您是 Home Assistant 服务器的",(0,i.jsx)(s.strong,{children:"所有者"}),"，但由于忘记了用户名而无法登录。"]}),`
`,(0,i.jsxs)(s.h4,{id:"resolution-if-you-are-still-logged-in-somewhere",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#resolution-if-you-are-still-logged-in-somewhere",children:"#"}),"Resolution if you are still logged in somewhere"]}),`
`,(0,i.jsx)(s.p,{children:"If you are still logged in on another device, for example in the Home Assistant Companion app, you can look up your username there:"}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["Go to ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/people/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/people.svg",alt:"Open Settings > People in your Home Assistant instance."})})," and select your name."]}),`
`,(0,i.jsxs)(s.li,{children:["Your username is shown under ",(0,i.jsx)(s.strong,{children:"Username"}),`.  It can differ from your display name, and uppercase and lowercase letters don't matter when you sign in.
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"To change it, select the pencil [mdi:pencil] icon next to it."}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["To change your username, refer to ",(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/user-configuration/index.html#changing-a-username",children:"Changing a username"}),"."]}),`
`,(0,i.jsxs)(s.h4,{id:"resolution-if-you-are-logged-out-everywhere",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#resolution-if-you-are-logged-out-everywhere",children:"#"}),"Resolution if you are logged out everywhere"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`检查是否满足以下条件：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"您使用的是 Home Assistant Operating System"}),`
`,(0,i.jsx)(s.li,{children:"您可以访问 Home Assistant 服务器。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`打开到 Home Assistant 的终端连接：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["如果您使用的是 Home Assistant Green，请按照以下步骤",(0,i.jsx)(s.a,{href:"https://support.nabucasa.com/hc/articles/25153288092829",rel:"noopener noreferrer",target:"_blank",children:"访问控制台"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[`如果您使用的是 Home Assistant Yellow，请按照以下步骤：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"https://support.nabucasa.com/hc/articles/25454894609693",rel:"noopener noreferrer",target:"_blank",children:"从 Windows 访问控制台"})}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"https://support.nabucasa.com/hc/articles/25454972435357",rel:"noopener noreferrer",target:"_blank",children:"从 Linux 或 macOS 访问控制台"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.li,{children:"如果您使用的是其他系统，请连接键盘和显示器。操作步骤可能与 Green 的方法类似。"}),`
`,(0,i.jsxs)(s.li,{children:[`如果您使用的是 Home Assistant OVA（虚拟化镜像）：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"通过虚拟化平台界面（例如 Proxmox、VMware、VirtualBox）打开终端以访问系统控制台。"}),`
`,(0,i.jsx)(s.li,{children:"按照平台特定的步骤与虚拟机的控制台进行交互。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["在终端中输入 ",(0,i.jsx)(s.code,{children:"auth list"}),` 命令。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"此命令会列出在您的 Home Assistant 上注册的所有用户。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"忘记密码",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#忘记密码",children:"#"}),"忘记密码"]}),`
`,(0,i.jsxs)(s.h3,{id:"症状-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状-1",children:"#"}),"症状"]}),`
`,(0,i.jsx)(s.p,{children:"您是 Home Assistant 的所有者或管理员，忘记了密码。"}),`
`,(0,i.jsxs)(s.h3,{id:"解决方法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsx)(s.p,{children:"如果您是所有者或拥有管理员权限，有多种重置密码的方法，具体取决于您的情况："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#to-reset-a-password-while-still-logged-in",children:"在仍处于登录状态时重置密码"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#to-reset-an-owners-password-via-console",children:"在已注销时重置所有者的密码"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#to-reset-a-users-password-via-the-container-command-line",children:"通过容器命令行重置用户的密码"})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"在仍处于登录状态时重置密码",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在仍处于登录状态时重置密码",children:"#"}),"在仍处于登录状态时重置密码"]}),`
`,(0,i.jsx)(s.p,{children:"重置密码的方法取决于您的用户权限："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["如果您是没有管理员权限的普通用户，请让所有者",(0,i.jsx)(s.a,{href:"/home-assistant/docs/locked_out/index.html#to-reset-a-users-password-as-an-owner-via-the-web-interface",children:"给您一个新密码"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[`如果您是所有者，请选择以下步骤之一来重置密码。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"您无法从 Home Assistant 内部恢复所有者密码。"}),`
`,(0,i.jsx)(s.li,{children:"每个系统只有一个所有者。您无法添加新的所有者。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`如果您是管理员，请添加一个新用户作为管理员，并为该新用户设置一个您能记住的密码。
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"然后注销，并使用这个新用户登录。"}),`
`,(0,i.jsxs)(s.li,{children:["通过这个新的管理员账户重置您的密码（然后",(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/user-configuration/index.html#deleting-a-user-or-person",children:"删除这个新账户"}),`）。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"您的配置将保留，您无需重新进行新的入门引导流程。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"通过控制台重置所有者的密码",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通过控制台重置所有者的密码",children:"#"}),"通过控制台重置所有者的密码"]}),`
`,(0,i.jsx)(s.p,{children:"仅在满足以下条件时才使用此步骤："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["您可以",(0,i.jsx)(s.strong,{children:"在设备本身上"}),"访问 Home Assistant 控制台（而不是通过应用程序的 SSH 终端）。"]}),`
`]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`如果您使用的是 Home Assistant Yellow 或 Green，请参阅它们的文档。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`如果您使用的是 Home Assistant Yellow，请参阅以下步骤：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"https://support.nabucasa.com/hc/articles/25455301907997",rel:"noopener noreferrer",target:"_blank",children:"重置 Home Assistant Yellow 上的所有者密码"})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`如果您使用的是 Home Assistant Green，请参阅以下步骤：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"https://support.nabucasa.com/hc/articles/25142896227357",rel:"noopener noreferrer",target:"_blank",children:"重置 Home Assistant Green 上的所有者密码"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`如果您使用的不是 Yellow 或 Green：连接到 Home Assistant 服务器的控制台：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"如果您使用的是虚拟机，请连接到您的虚拟机控制台。"}),`
`,(0,i.jsx)(s.li,{children:"如果您使用的是其他开发板，请将键盘和显示器连接到您的设备并访问终端。操作步骤很可能与 Home Assistant Green 的方法非常相似。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`打开 Home Assistant 命令行后，输入以下命令：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"命令"}),"：",(0,i.jsx)(s.code,{children:"auth reset --interactive"})]}),`
`,(0,i.jsx)(s.li,{children:"这将显示一个用户列表。选择您的用户，并在提示时输入新密码。"}),`
`,(0,i.jsxs)(s.li,{children:["故障排除：如果您看到消息 ",(0,i.jsx)(s.code,{children:"zsh: command not found: auth"}),"，您可能没有在连接到设备本身的串行控制台中输入命令，而是在 Home Assistant 内的终端中输入了命令。"]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.li,{children:"您现在可以使用这个新密码登录 Home Assistant。"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"通过容器命令行重置用户的密码",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通过容器命令行重置用户的密码",children:"#"}),"通过容器命令行重置用户的密码"]}),`
`,(0,i.jsxs)(s.p,{children:["如果您运行的是 Home Assistant Container，可以在容器中使用 ",(0,i.jsx)(s.code,{children:"hass"})," 命令更改密码。以下步骤以 Docker 中名为 ",(0,i.jsx)(s.code,{children:"homeassistant"})," 的容器为例。容器中的命令可能需要一些时间才能运行。"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["要打开容器命令行，请输入 ",(0,i.jsx)(s.code,{children:"docker exec -it homeassistant bash"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["要更改密码，请输入 ",(0,i.jsx)(s.code,{children:"hass --script auth --config /config change_password USERNAME NEW_PASSWORD"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["将 ",(0,i.jsx)(s.code,{children:"USERNAME"})," 替换为您登录时使用的用户名，将 ",(0,i.jsx)(s.code,{children:"NEW_PASSWORD"})," 替换为新密码。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果您不知道用户名，请输入 ",(0,i.jsx)(s.code,{children:"hass --script auth --config /config list"})," 来列出所有用户。"]}),`
`,(0,i.jsxs)(s.li,{children:["结果：将显示消息 ",(0,i.jsx)(s.code,{children:"Password changed"}),"。如果显示消息 ",(0,i.jsx)(s.code,{children:"User not found"}),"，请检查用户名。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["要退出容器命令行，请输入 ",(0,i.jsx)(s.code,{children:"exit"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["要重启容器，请输入 ",(0,i.jsx)(s.code,{children:"docker restart homeassistant"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"以所有者身份通过网页界面重置用户的密码",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#以所有者身份通过网页界面重置用户的密码",children:"#"}),"以所有者身份通过网页界面重置用户的密码"]}),`
`,(0,i.jsx)(s.p,{children:"只有所有者才能更改其他用户的密码。"}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/people/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/people.svg",alt:"Open Settings > People in your Home Assistant instance."})}),"，并选择您想要更改其密码的用户。"]}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"Password"}),` 旁边，选择铅笔 [mdi:pencil] 图标。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"只有所有者才能看到此选项。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"New password"})," 和 ",(0,i.jsx)(s.strong,{children:"Confirm password"})," 下输入新密码，然后选择 ",(0,i.jsx)(s.strong,{children:"Change"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["结果：将显示消息 ",(0,i.jsx)(s.strong,{children:"The password has been changed successfully."}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"OK"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"准备系统以开始新的入门引导流程",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#准备系统以开始新的入门引导流程",children:"#"}),"准备系统以开始新的入门引导流程"]}),`
`,(0,i.jsx)(s.p,{children:"如果您丢失了与所有者账户关联的密码，并且上述步骤无法重置密码，那么唯一的解决办法就是开始一个新的入门引导流程。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"如果您有一个包含管理员账户的外部备份，并且您仍然知道其登录凭据，则可以恢复该备份。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"如果您没有备份，重置设备将擦除所有数据。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["如果您有 Home Assistant Green，请",(0,i.jsx)(s.a,{href:"https://support.nabucasa.com/hc/articles/25161225495837",rel:"noopener noreferrer",target:"_blank",children:"重置 Green"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["如果您有 Home Assistant Yellow，请",(0,i.jsx)(s.a,{href:"https://support.nabucasa.com/hc/articles/25463622043165",rel:"noopener noreferrer",target:"_blank",children:"重置 Yellow"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"为-home-assistant-恢复数据",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为-home-assistant-恢复数据",children:"#"}),"为 Home Assistant 恢复数据"]}),`
`,(0,i.jsx)(s.p,{children:"除非您的 SD 卡/数据已损坏，否则您仍然可以访问您的文件或进行进一步的故障排除。有几种方法："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"将 USB 键盘和 HDMI 显示器直接连接到 Raspberry Pi。"}),`
`,(0,i.jsx)(s.li,{children:"取出 SD 卡并从另一台机器（最好是运行 Linux 的机器）访问文件。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"直接连接",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#直接连接",children:"#"}),"直接连接"]}),`
`,(0,i.jsx)(s.p,{children:"如果您使用的是 Raspberry Pi，您可能需要在启动时重新插拔电源才能让显示器被识别。断电有损坏 SD 卡的风险，但您可能没有其他选择。大多数标准 USB 键盘应该都能被轻松识别。"}),`
`,(0,i.jsx)(s.p,{children:`连接后，您将看到一个正在运行的 dmesg 日志。按回车键中断日志。
以 "root" 身份登录。没有密码。`}),`
`,(0,i.jsxs)(s.p,{children:["然后您将进入 Home Assistant CLI，可以在其中运行自定义命令。这些命令与您使用 SSH 应用程序时运行的命令相同，只是前面不加 ",(0,i.jsx)(s.code,{children:"ha"}),"。例如："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"core logs"})," 查看 Home Assistant Core 日志"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"supervisor logs"})," 查看 Supervisor 日志"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"host reboot"})," 重启主机"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"dns logs"})," 检查 DNS"]}),`
`,(0,i.jsxs)(s.li,{children:["等等（输入 ",(0,i.jsx)(s.code,{children:"help"})," 将显示更多）"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"从-sdhdd-访问文件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-sdhdd-访问文件",children:"#"}),"从 SD/HDD 访问文件"]}),`
`,(0,i.jsxs)(s.h3,{id:"取出-sd-卡并从另一台计算机访问文件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#取出-sd-卡并从另一台计算机访问文件",children:"#"}),"取出 SD 卡并从另一台计算机访问文件"]}),`
`,(0,i.jsxs)(s.p,{children:["文件位于 EXT4 分区（",(0,i.jsx)(s.code,{children:"hassos-data"}),"）上，路径为 ",(0,i.jsx)(s.code,{children:"/mnt/data/supervisor"}),`。
使用另一台支持 EXT 的 Linux 机器可以轻松访问这些文件。`]}),`
`,(0,i.jsx)(s.p,{children:"对于 Windows 或 macOS，您需要第三方软件。以下是一些选项。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Windows：",(0,i.jsx)(s.a,{href:"https://www.diskinternals.com/linux-reader/",rel:"noopener noreferrer",target:"_blank",children:"https://www.diskinternals.com/linux-reader/"}),"（对 SD 卡的只读访问）"]}),`
`,(0,i.jsxs)(s.li,{children:["macOS：",(0,i.jsx)(s.a,{href:"https://osxfuse.github.io/",rel:"noopener noreferrer",target:"_blank",children:"https://osxfuse.github.io/"})]}),`
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(l,{...e})}):l(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Flocked_out.md"]={toc:[{id:"忘记用户名",text:"忘记用户名",depth:2},{id:"症状",text:"症状",depth:3},{id:"resolution-if-you-are-still-logged-in-somewhere",text:"Resolution if you are still logged in somewhere",depth:4},{id:"resolution-if-you-are-logged-out-everywhere",text:"Resolution if you are logged out everywhere",depth:4},{id:"忘记密码",text:"忘记密码",depth:2},{id:"症状-1",text:"症状",depth:3},{id:"解决方法",text:"解决方法",depth:3},{id:"在仍处于登录状态时重置密码",text:"在仍处于登录状态时重置密码",depth:4},{id:"通过控制台重置所有者的密码",text:"通过控制台重置所有者的密码",depth:4},{id:"通过容器命令行重置用户的密码",text:"通过容器命令行重置用户的密码",depth:4},{id:"以所有者身份通过网页界面重置用户的密码",text:"以所有者身份通过网页界面重置用户的密码",depth:4},{id:"准备系统以开始新的入门引导流程",text:"准备系统以开始新的入门引导流程",depth:2},{id:"为-home-assistant-恢复数据",text:"为 Home Assistant 恢复数据",depth:2},{id:"直接连接",text:"直接连接",depth:2},{id:"从-sdhdd-访问文件",text:"从 SD/HDD 访问文件",depth:2},{id:"取出-sd-卡并从另一台计算机访问文件",text:"取出 SD 卡并从另一台计算机访问文件",depth:3}],title:"我被锁在外面了！",headingTitle:"我被锁在外面了！",frontmatter:{title:"我被锁在外面了！",description:"当您无法登录 Home Assistant 时重新获得访问权限的选项，包括重置所有者密码和恢复您的数据。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/common-tasks/os/#listing-all-users-from-the-command-line"},{title:"通过命令行列出所有用户名"},{url:"https://support.nabucasa.com/hc/articles/25463622043165"},{title:"重置 Yellow"},{url:"https://support.nabucasa.com/hc/articles/25161225495837"},{title:"重置 Green"}],search:!1},description:"当您无法登录 Home Assistant 时重新获得访问权限的选项，包括重置所有者密码和恢复您的数据。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:d})}}]);