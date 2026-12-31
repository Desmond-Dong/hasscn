"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["jnq"],{iX(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l");function t(s){let e={a:"a",em:"em",h1:"h1",h2:"h2",img:"img",li:"li","lite-youtube":"lite-youtube",ol:"ol",p:"p",strong:"strong",ul:"ul",...r.R(),...s.components},i=e["lite-youtube"];return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"esp32-s3-box-语音助手",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#esp32-s3-box-语音助手",children:"#"}),"ESP32-S3-BOX 语音助手"]}),`
`,(0,n.jsx)(e.p,{children:"本教程将指导您把 ESP32-S3-BOX、ESP32-S3-BOX-3(B) 或 ESP32-S3-BOX-Lite 变成 Home Assistant 语音助手。注意，术语 ESP32-S3-BOX 可能用于指代这 3 种产品变体中的任意一种。"}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(i,{videoid:"erf7HqTwCGs",videotitle:`Okay Nabu! Open-source voice assistant running on an Espressif ESP32-S3-Box
`})}),`
`,(0,n.jsxs)(e.h2,{id:"前提条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["Home Assistant 2023.12 或更高版本，通过 Home Assistant Operating System 安装。如果您尚未安装 Home Assistant，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/installation/index.html",children:"安装页面"}),"获取说明。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/voice_remote_cloud_assistant/index.html",children:"Home Assistant Link"})," 或手动配置的 ",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/voice_remote_local_assistant.html",children:"Assist 流水线（pipeline）"})]}),`
`,(0,n.jsx)(e.li,{children:"您的 2.4 GHz Wi-Fi 网络的密码"}),`
`,(0,n.jsx)(e.li,{children:"桌面端（非 Android/iOS）的 Chrome 或 Edge 浏览器"}),`
`,(0,n.jsxs)(e.li,{children:[`以下 Espressif ESP32-S3-BOX 变体之一：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"ESP32-S3-BOX-3B"}),`
`,(0,n.jsx)(e.li,{children:"ESP32-S3-BOX-3、ESP32-S3-BOX 或 ESP32-S3-BOX-Lite（目前已不在市场上销售）"}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.li,{children:"用于连接 ESP32-S3-BOX 的 USB-C 数据线"}),`
`,(0,n.jsxs)(e.li,{children:["本流程假设这是您首次在该设备上安装 ESPHome 固件。如果您之前已完成本教程，现在想安装最新软件版本，请按照",(0,n.jsx)(e.a,{href:"#updating-the-software-on-the-s3-box",children:"更新 S3-BOX 上的软件"}),"中的步骤操作。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"将软件安装到-esp32-s3-box-上",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将软件安装到-esp32-s3-box-上",children:"#"}),"将软件安装到 ESP32-S3-BOX 上"]}),`
`,(0,n.jsx)(e.p,{children:"在将此设备与 Home Assistant 一起使用之前，您需要在其上安装一些软件。"}),`
`,(0,n.jsxs)(e.h2,{id:"检查唤醒词设置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#检查唤醒词设置",children:"#"}),"检查唤醒词设置"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["确保您的助手已",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/install_wake_word_add_on/index.html",children:"启用唤醒词"}),"，使用“OK Nabu”。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在 ",(0,n.jsx)(e.strong,{children:"Devices"})," 下，在 ESP32-S3-BOX* 条目上选择 ",(0,n.jsx)(e.strong,{children:"Device"})," 以打开设备页面。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"检查设备设置："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果您愿意，可以在 ESP32-S3 设备上处理唤醒词，而不是在您的 Home Assistant 服务器上。（服务器是安装了 Home Assistant 的设备，例如 Home Assistant Green）："}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"Wake word engine location"})," 下，如果您希望唤醒词在设备本身上处理而不是在 Home Assistant 中处理，请选择 ",(0,n.jsx)(e.strong,{children:"On device"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"本地处理速度更快。"}),`
`,(0,n.jsxs)(e.li,{children:["此时唤醒词为 ",(0,n.jsx)(e.em,{children:"Okay Nabu"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["如果您选择了设备端唤醒词，但不想使用 ",(0,n.jsx)(e.em,{children:"Okay Nabu"}),"，您可以更改设备端唤醒词。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["目前支持的替代选项为 ",(0,n.jsx)(e.em,{children:"Hey Jarvis"})," 或 ",(0,n.jsx)(e.em,{children:"Alexa"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["要更改您的唤醒词，请按照",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/s3-box-customize/index.html#customizing-on-device-wake-words-microwakeword",children:"使用设备端唤醒词自定义 S3-BOX-3"})," 中的步骤操作。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"恭喜！您现在可以通过带有显示屏的 ESP32 设备语音控制 Home Assistant 了。现在试着说几个命令吧。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"控制-home-assistant",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制-home-assistant",children:"#"}),"控制 Home Assistant"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsx)(e.li,{children:"说出您的唤醒词。在本教程中，请使用“OK Nabu”。"}),`
`,(0,n.jsxs)(e.li,{children:["说出一个",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/builtin_sentences/index.html",children:"受支持的语音命令"}),"。例如，",(0,n.jsx)(e.em,{children:"打开灯"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`意图（intent）处理完成后，LED 会亮起绿灯，Home Assistant 会确认该操作。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"请确保您使用的区域名称与您在 Home Assistant 中定义的完全一致。"}),`
`,(0,n.jsxs)(e.li,{children:[`您也可以提问，例如：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.em,{children:"前门锁上了吗？"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.em,{children:"客厅里哪些灯开着？"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["您的命令不受支持？使用",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/custom_sentences/index.html",children:"句子触发器（sentence trigger）"}),"添加您自己的命令。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"关闭麦克风或屏幕",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关闭麦克风或屏幕",children:"#"}),"关闭麦克风或屏幕"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`如果您不想让 Assist 在一段时间内监听您，可以关闭麦克风。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择 ",(0,n.jsx)(e.strong,{children:"ESPHome"})," 集成。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"ESP32-S3-BOX-3"})," 下，选择 ",(0,n.jsx)(e.strong,{children:"1 device"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["启用 ",(0,n.jsx)(e.strong,{children:"Mute"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"ESP32-S3-BOX-3 的屏幕也会随之关闭。"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/assist/wake_word_disable.png",alt:"Toggle to enable/disable Mute"})}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`如果您只想使用唤醒词，但不想使用屏幕，可以将其关闭。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择 ",(0,n.jsx)(e.strong,{children:"ESPHome"})," 集成。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"ESP32-S3-BOX-3"})," 下，选择 ",(0,n.jsx)(e.strong,{children:"1 device"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["禁用 ",(0,n.jsx)(e.strong,{children:"Screen"}),"。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/assist/s3-box-disable-screen.png",alt:"Toggle to enable/disable wake word"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"更新-s3-box-上的软件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新-s3-box-上的软件",children:"#"}),"更新 S3-BOX 上的软件"]}),`
`,(0,n.jsx)(e.p,{children:"要更新 S3-BOX 上的软件，请按照以下与您的设置相符的步骤操作。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"选项 1"}),`：您使用的是 Home Assistant 2024.7 或更高版本，且未手动修改过 S3-BOX 的 ESPHome 配置：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"一旦有可用更新，您将收到更新通知，与其他任何更新一样。"}),`
`,(0,n.jsxs)(e.li,{children:["要直接在您的盒子上安装预编译的新固件，请确保 S3-BOX 已连接到您的网络，然后在 ",(0,n.jsx)(e.strong,{children:"ESP32 S3 BOX...Firmware"})," 下选择 ",(0,n.jsx)(e.strong,{children:"Install"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"选项 2"}),`：您使用的是 Home Assistant 2024.6 或更早版本，且未手动修改过 S3-BOX 的 ESPHome 配置：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["按照",(0,n.jsx)(e.a,{href:"#installing-the-software-onto-the-esp32-s3-box",children:"将软件安装到 S3-BOX 上"}),`流程中的第 1-3 步操作。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"这将为您的 S3-BOX 安装最新的预编译固件。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"选项 3"}),`：您已手动修改了 S3-BOX 的配置文件：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`您需要编译自己的固件。为此，您可以：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"使用 Home Assistant 中的 ESPHome 仪表盘附加组件。这是最简单的选项，但往往速度最慢，并且可能会失败，尤其是在较旧的系统或内存/CPU 资源有限的系统上。"}),`
`,(0,n.jsxs)(e.li,{children:["按照 ",(0,n.jsx)(e.a,{href:"https://esphome.io/guides/getting_started_command_line/",rel:"noopener noreferrer",target:"_blank",children:"ESPHome 文档"}),"中的步骤操作，并使用桌面级系统来编译和安装固件。初始设置较为复杂，但过程明显更快、更可靠。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(t,{...s})}):t(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fvoice_control%2Fs3_box_voice_assistant.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"将软件安装到-esp32-s3-box-上",text:"将软件安装到 ESP32-S3-BOX 上",depth:2},{id:"检查唤醒词设置",text:"检查唤醒词设置",depth:2},{id:"控制-home-assistant",text:"控制 Home Assistant",depth:2},{id:"关闭麦克风或屏幕",text:"关闭麦克风或屏幕",depth:2},{id:"更新-s3-box-上的软件",text:"更新 S3-BOX 上的软件",depth:2}],title:"ESP32-S3-BOX 语音助手",headingTitle:"ESP32-S3-BOX 语音助手",frontmatter:{title:"ESP32-S3-BOX 语音助手",product_name:"ESP32-S3-BOX",device_name_entry:"ESP32-S3-BOX",config_link:"/voice_control/s3_box_voice_assistant/#to-delete-the-configuration-from-esphome",related:[{docs:"/voice_control/troubleshooting/"},{title:"Assist 通用故障排除章节"},{docs:"/voice_control/troubleshooting_the_s3_box/"},{title:"ESP32-S3-BOX-3 故障排除"},{docs:"/common-tasks/os/#configuring-access-to-files"},{title:"访问您的配置文件"},{docs:"/voice_control/about_wake_word/"},{title:"启用唤醒词"},{docs:"/voice_control/s3-box-customize/#customizing-on-device-wake-words-microwakeword"},{title:"使用设备端唤醒词自定义 S3-BOX"},{url:"https://esphome.io/projects/"},{title:"ESPHome 项目页面"}],description:"本教程将指导您把 ESP32-S3-BOX、ESP32-S3-BOX-3(B) 或 ESP32-S3-BOX-Lite 变成 Home Assistant 语音助手。注意，术语 ESP32-S3-BOX 可能用于指代这 3 种产品变体中的任 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"本教程将指导您把 ESP32-S3-BOX、ESP32-S3-BOX-3(B) 或 ESP32-S3-BOX-Lite 变成 Home Assistant 语音助手。注意，术语 ESP32-S3-BOX 可能用于指代这 3 种产品变体中的任 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:l})}}]);