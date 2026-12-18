"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ck"],{eCK(s,e,i){i.N(e);var n=i.r("X1"),t=i.r("l");function l(s){let e={a:"a",code:"code",em:"em","esp-web-install-button":"esp-web-install-button",h1:"h1",h2:"h2",img:"img",li:"li","lite-youtube":"lite-youtube",ol:"ol",p:"p",script:"script",strong:"strong",ul:"ul",...t.R(),...s.components},i=e["esp-web-install-button"],l=e["lite-youtube"];return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"13-美元的-home-assistant-语音助手",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#13-美元的-home-assistant-语音助手",children:"#"}),"13 美元的 Home Assistant 语音助手"]}),`
`,(0,n.jsx)(e.p,{children:"本教程将指导你把 ATOM Echo 变成一个语音助手。拿起这个小巧的设备，与你的智能家居对话。发出指令并获得回应！"}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(l,{videoid:"ziebKt4XLZQ",videotitle:`Wake word demo on $13 ATOM Echo in Home Assistant
`})}),`
`,(0,n.jsxs)(e.h2,{id:"前提条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["Home Assistant 2023.10 或更高版本，并使用 Home Assistant Operating System 安装。如果你尚未安装 Home Assistant，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/installation/index.html",children:"安装页面"}),"获取说明。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/voice_remote_cloud_assistant/index.html",children:"Home Assistant Link"})," 或手动配置的 ",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/voice_remote_local_assistant.html",children:"Assist 流水线（pipeline）"})]}),`
`,(0,n.jsxs)(e.li,{children:["已为你的语音助手",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/install_wake_word_add_on/index.html",children:"启用唤醒词"})]}),`
`,(0,n.jsx)(e.li,{children:"你的 2.4 GHz Wi-Fi 网络的密码"}),`
`,(0,n.jsx)(e.li,{children:"桌面端 Chrome（或基于 Chromium 的浏览器，如 Edge）（不支持 Android/iOS）"}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"https://shop.m5stack.com/products/atom-echo-smart-speaker-dev-kit",rel:"noopener noreferrer",target:"_blank",children:"M5Stack ATOM Echo 开发套件"})}),`
`,(0,n.jsx)(e.li,{children:"用于连接 ATOM Echo 的 USB-C 数据线"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"将软件安装到-atom-echo",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将软件安装到-atom-echo",children:"#"}),"将软件安装到 ATOM Echo"]}),`
`,(0,n.jsx)(e.p,{children:"在将此设备与 Home Assistant 一起使用之前，你需要在其上安装一些软件。"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"确保此页面在桌面端基于 Chromium 的浏览器中打开。它在平板电脑或手机上无法使用。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["选择下方的 ",(0,n.jsx)(e.strong,{children:"Connect"})," 按钮。如果你的浏览器不支持 web serial，你将看到警告而不是按钮。"]}),`
 `,(0,n.jsx)(e.script,{type:"module",src:"https://unpkg.com/esp-web-tools@10.2.1/dist/web/install-button.js?module",integrity:"sha384-2Ea4WL8tjFb0qQKUqBoX45KlPVoUgL+Z3zUqsD0MHmtJ3faDbfNyZulLg/LfYDUZ",crossOrigin:"anonymous"}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(i,{manifest:"https://firmware.esphome.io/wake-word-voice-assistant/m5stack-atom-echo/manifest.json"})}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"自定义配置"}),"：配置文件可在 ",(0,n.jsx)(e.a,{href:"https://github.com/esphome/wake-word-voice-assistants/blob/main/m5stack-atom-echo/m5stack-atom-echo.yaml",rel:"noopener noreferrer",target:"_blank",children:"GitHub"})," 上获取。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"要将 ATOM Echo 连接到你的电脑，请按照以下步骤操作："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"在弹出的窗口中，查看可用端口。"}),`
`,(0,n.jsx)(e.li,{children:"将 USB-C 数据线插入 ATOM Echo，并连接到你的电脑。"}),`
`,(0,n.jsxs)(e.li,{children:["在弹出的窗口中，现在应该会出现一个新条目。选择此 USB 串口，然后选择 ",(0,n.jsx)(e.strong,{children:"Connect"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[`故障排除：如果没有显示新端口，你的系统可能缺少驱动程序。关闭弹出窗口。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["在对话框中，选择 CH342 驱动程序，安装它，然后选择 ",(0,n.jsx)(e.strong,{children:"Try again"}),`。
`,(0,n.jsx)(e.img,{src:"/home-assistant/images/assist/esp32-atom-flash-no-port.png",alt:"Open My link"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["选择 ",(0,n.jsx)(e.strong,{children:"Install Voice Assistant"}),"，然后选择 ",(0,n.jsx)(e.strong,{children:"Install"}),"。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["安装完成后，选择 ",(0,n.jsx)(e.strong,{children:"Next"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[`将 ATOM Echo 添加到你的 Wi-Fi：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"出现提示时，从列表中选择你的网络，并输入你的 2.4 GHz Wi-Fi 网络的凭据。"}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"Connect"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["ATOM Echo 现在已加入你的网络。选择 ",(0,n.jsx)(e.strong,{children:"Add to Home Assistant"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["这将打开指向 Home Assistant 的 ",(0,n.jsx)(e.strong,{children:"My"})," 链接。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["如果你之前没有使用过 My Home Assistant，你需要先进行配置。如果你的 Home Assistant URL 无法通过 ",(0,n.jsx)(e.code,{children:"http://homeassistant.local:8123"})," 访问，请将其替换为你的 Home Assistant 实例的 URL。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"打开该链接。"}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/assist/esp32-atom-flash-06.png",alt:"Open My link"})}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["选择 ",(0,n.jsx)(e.strong,{children:"OK"}),"。"]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/assist/esp32-atom-flash-07.png",alt:"Set up ESPHome"})}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"这将启动一个向导，用于自定义你的语音助手。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"按照向导步骤定义唤醒词并选择语音。"}),`
`,(0,n.jsxs)(e.li,{children:["完成后，选择 ",(0,n.jsx)(e.strong,{children:"Done"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"你的 ATOM Echo 已通过 Wi-Fi 连接到 Home Assistant。现在你可以将它移动到家中任何有 USB 电源的地方。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"恭喜！你现在可以通过语音控制 Home Assistant 了。试着发出一些指令吧。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"通过-atom-echo-控制-home-assistant",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通过-atom-echo-控制-home-assistant",children:"#"}),"通过 ATOM Echo 控制 Home Assistant"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`说出你配置的唤醒词。例如，使用 "OK, Nabu"。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"等待 LED 开始闪烁蓝光。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["说出一个",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/builtin_sentences/index.html",children:"受支持的语音命令"}),"。例如，",(0,n.jsx)(e.em,{children:"关闭厨房的灯"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"在你说话时，蓝色 LED 会持续脉动。"}),`
`,(0,n.jsxs)(e.li,{children:[`意图处理完成后，LED 会亮起绿光，Home Assistant 会确认该操作。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"确保你使用的区域名称与你在 Home Assistant 中定义的完全一致。"}),`
`,(0,n.jsxs)(e.li,{children:[`你也可以提问，例如：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.em,{children:"前门锁上了吗？"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.em,{children:"客厅里哪些灯开着？"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["你的命令不受支持？使用",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/custom_sentences/index.html",children:"句子触发器（sentence trigger）"}),"添加你自己的命令。"]}),`
`,(0,n.jsxs)(e.li,{children:[`你觉得 ATOM Echo 开始处理你的命令耗时太长？
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"调整静音检测设置。"}),`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择 ",(0,n.jsx)(e.strong,{children:"ESPHome"})," 集成。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"M5Stack ATOM Echo"})," 下，选择 ",(0,n.jsx)(e.strong,{children:"1 device"}),"。在 ",(0,n.jsx)(e.strong,{children:"Configuration"})," 下，更改 ",(0,n.jsx)(e.strong,{children:"Finished speaking detection"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"此设置定义了需要多少静音时间，Assist 才会判定你已说完并开始处理你的命令。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"故障排除",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsx)(e.p,{children:"事情没有按预期进行？"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["查看 ",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/troubleshooting/index.html",children:"Assist 通用故障排除章节"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"从-atom-echo-中移除-wi-fi-凭据",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-atom-echo-中移除-wi-fi-凭据",children:"#"}),"从 ATOM Echo 中移除 Wi-Fi 凭据"]}),`
`,(0,n.jsx)(e.p,{children:"如果你不再使用该设备，或想将其转交给他人，你可以删除存储在设备上的 Wi-Fi 凭据。"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"确保此页面在桌面端基于 Chromium 的浏览器中打开。它在平板电脑或手机上无法使用。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["选择下方的 ",(0,n.jsx)(e.strong,{children:"Connect"})," 按钮。如果你的浏览器不支持 web serial，你将看到警告而不是按钮。"]}),`
 `,(0,n.jsx)(e.script,{type:"module",src:"https://unpkg.com/esp-web-tools@10.2.1/dist/web/install-button.js?module",integrity:"sha384-2Ea4WL8tjFb0qQKUqBoX45KlPVoUgL+Z3zUqsD0MHmtJ3faDbfNyZulLg/LfYDUZ",crossOrigin:"anonymous"}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(i,{manifest:"https://firmware.esphome.io/wake-word-voice-assistant/m5stack-atom-echo/manifest.json"})}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"要将 ATOM Echo 连接到你的电脑，请按照以下步骤操作："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"在弹出的窗口中，查看可用端口。"}),`
`,(0,n.jsx)(e.li,{children:"将 USB-C 数据线插入 ATOM Echo，并连接到你的电脑。"}),`
`,(0,n.jsxs)(e.li,{children:["在弹出的窗口中，现在应该会出现一个新条目。选择此 USB 串口，然后选择 ",(0,n.jsx)(e.strong,{children:"Connect"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在对话框中，选择 ",(0,n.jsx)(e.strong,{children:"Erase user data"}),"。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：你的 Wi-Fi 凭据已从设备中删除。"}),`
`,(0,n.jsx)(e.li,{children:"固件仍保留在设备上。"}),`
`]}),`
`]}),`
`]})]})}function r(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...t.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(l,{...s})}):l(s)}r.__RSPRESS_PAGE_META={},r.__RSPRESS_PAGE_META["home-assistant%2Fvoice_control%2Fthirteen-usd-voice-remote.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"将软件安装到-atom-echo",text:"将软件安装到 ATOM Echo",depth:2},{id:"通过-atom-echo-控制-home-assistant",text:"通过 ATOM Echo 控制 Home Assistant",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"从-atom-echo-中移除-wi-fi-凭据",text:"从 ATOM Echo 中移除 Wi-Fi 凭据",depth:2}],title:"13 美元的 Home Assistant 语音助手",headingTitle:"13 美元的 Home Assistant 语音助手",frontmatter:{title:"13 美元的 Home Assistant 语音助手",product_name:"ATOM Echo",device_name_entry:"M5Stack Atom Echo a61920",config_link:"/voice_control/thirteen-usd-voice-remote/#to-delete-the-atom-echo-configuration-from-esphome",related:[{docs:"/voice_control/install_wake_word_add_on/"},{title:"启用唤醒词"},{docs:"/voice_control/create_wake_word/"},{title:"创建你自己的唤醒词"},{docs:"/voice_control/voice_remote_cloud_assistant/"},{title:"使用 Home Assistant Link 创建助手"},{docs:"/voice_control/troubleshooting/"},{title:"Assist 通用故障排除章节"},{docs:"/voice_control/voice_remote_local_assistant"},{title:"手动配置的 Assist 流水线"},{docs:"/voice_control/custom_sentences/"},{title:"使用句子触发器"},{docs:"/common-tasks/os/#configuring-access-to-files"},{title:"访问你的配置文件"}],description:"本教程将指导你把 ATOM Echo 变成一个语音助手。拿起这个小巧的设备，与你的智能家居对话。发出指令并获得回应！ 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"本教程将指导你把 ATOM Echo 变成一个语音助手。拿起这个小巧的设备，与你的智能家居对话。发出指令并获得回应！ 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:r})}}]);