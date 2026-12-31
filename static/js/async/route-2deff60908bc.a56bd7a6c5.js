"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["j7b"],{oIn(s,e,r){r.N(e);var i=r.r("X1"),n=r.r("l");function t(s){let e={a:"a",code:"code",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...n.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"assist-的唤醒词",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#assist-的唤醒词",children:"#"}),"Assist 的唤醒词"]}),`
`,(0,i.jsx)(e.p,{children:"唤醒词是一些特殊的词语或短语，用于告诉语音助手即将说出一条命令。设备随后会从被动监听切换为主动监听。例如：Hey Google、Hey Siri 或 Alexa。Home Assistant 支持自己的唤醒词，例如 Okay Nabu。"}),`
`,(0,i.jsxs)(e.p,{children:["如果你想进一步了解这个主题，请查看 ",(0,i.jsx)(e.a,{href:"/home-assistant/voice_control/about_wake_word/index.html",children:"Home Assistant 的唤醒词方案"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"启用唤醒词",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#启用唤醒词",children:"#"}),"启用唤醒词"]}),`
`,(0,i.jsxs)(e.p,{children:["本教程介绍如何在 Home Assistant 中",(0,i.jsx)(e.em,{children:"启用"}),"唤醒词，并不介绍如何",(0,i.jsx)(e.em,{children:"使用"}),"它。"]}),`
`,(0,i.jsxs)(e.p,{children:["要",(0,i.jsx)(e.em,{children:"使用"}),"唤醒词，你需要一些额外的硬件。一个低成本的选择是 ",(0,i.jsx)(e.a,{href:"https://shop.m5stack.com/products/atom-echo-smart-speaker-dev-kit",rel:"noopener noreferrer",target:"_blank",children:"M5Stack ATOM Echo Development Kit"}),"。要完成设置，请按照 ",(0,i.jsx)(e.a,{href:"/home-assistant/voice_control/thirteen-usd-voice-remote/index.html",children:"13 美元的 Home Assistant 语音助手"}),"进行操作。"]}),`
`,(0,i.jsx)(e.p,{children:"启用唤醒词包括 2 个步骤："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["安装 ",(0,i.jsx)(e.strong,{children:"openWakeWord"})," 应用。"]}),`
`,(0,i.jsx)(e.li,{children:"为特定的语音助手启用唤醒词。"}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"前提条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"Home Assistant 2023.10 或更高版本，并使用 Home Assistant Operating System 安装"}),`
`,(0,i.jsxs)(e.li,{children:["已配置 Assist，可以使用 ",(0,i.jsx)(e.a,{href:"/home-assistant/voice_control/voice_remote_cloud_assistant/index.html",children:"Home Assistant Link"})," 或手动配置的",(0,i.jsx)(e.a,{href:"/home-assistant/voice_control/voice_remote_local_assistant.html",children:"本地 Assist 管道"})]}),`
`,(0,i.jsxs)(e.li,{children:["完成我们推荐的所有",(0,i.jsx)(e.a,{href:"/home-assistant/voice_control/best_practices.html",children:"最佳实践"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"安装-openwakeword-应用",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装-openwakeword-应用",children:"#"}),"安装 openWakeWord 应用"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor_addon.svg",alt:"Open Settings > Apps > openWakeWord in your Home Assistant instance."})})," 并选择 ",(0,i.jsx)(e.strong,{children:"Install"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Start"})," 该应用。"]}),`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Discovered"})," 下，你现在应该能看到 ",(0,i.jsx)(e.strong,{children:"Wyoming"})," 集成的 ",(0,i.jsx)(e.strong,{children:"openWakeWord"})," 组件。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"Configure"})," 和 ",(0,i.jsx)(e.strong,{children:"Submit"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["结果：你已成功安装 ",(0,i.jsx)(e.strong,{children:"openWakeWord"})," 应用和 ",(0,i.jsx)(e.strong,{children:"Wyoming"})," 集成。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"为你的语音助手启用唤醒词",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为你的语音助手启用唤醒词",children:"#"}),"为你的语音助手启用唤醒词"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/voice_assistants/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/voice_assistants.svg",alt:"Open Settings > Voice assistants in your Home Assistant instance."})})]}),`
`,(0,i.jsxs)(e.li,{children:[`选择助手：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"要为现有助手启用唤醒词，请选择该助手并继续执行第 6 步。"}),`
`,(0,i.jsxs)(e.li,{children:["要创建新的助手：选择 ",(0,i.jsx)(e.strong,{children:"Add assistant"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.li,{children:"为你的助手起一个名字，例如你将要使用的唤醒词。"}),`
`,(0,i.jsxs)(e.li,{children:[`选择你用来与 Home Assistant 对话的语言。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["如果 ",(0,i.jsx)(e.strong,{children:"Text-to-speech"})," 和 ",(0,i.jsx)(e.strong,{children:"Speech-to-text"})," 部分没有提供语言选择器，这意味着你尚未设置 Assist 管道。"]}),`
`,(0,i.jsxs)(e.li,{children:["请设置 ",(0,i.jsx)(e.a,{href:"https://www.nabucasa.com",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Link"})," 或手动配置的 ",(0,i.jsx)(e.a,{href:"/home-assistant/voice_control/voice_remote_local_assistant.html",children:"Assist 管道"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Text-to-speech"})," 下，选择你希望 Home Assistant 与你对话时使用的语言和语音。"]}),`
`,(0,i.jsxs)(e.li,{children:["要定义唤醒词引擎，在对话框右上角选择三个点 [mdi:dots-vertical] 菜单，然后选择 ",(0,i.jsx)(e.strong,{children:"Add streaming wake word"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["故障排除：如果你没有看到三个点 [mdi:dots-vertical] 菜单，请前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，确保已添加 ",(0,i.jsx)(e.strong,{children:"Wyoming"})," 集成的 ",(0,i.jsx)(e.strong,{children:"openWakeWord"})," 组件。"]}),`
`,(0,i.jsxs)(e.li,{children:["结果：在页面底部，你现在会看到一个新部分 ",(0,i.jsx)(e.strong,{children:"Streaming wake word engine"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["故障排除：如果你没有看到三个点 [mdi:dots-vertical] 菜单，请前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，确保已添加 ",(0,i.jsx)(e.strong,{children:"Wyoming"})," 集成的 ",(0,i.jsx)(e.strong,{children:"openWakeWord"})," 组件。"]}),`
`,(0,i.jsxs)(e.li,{children:["结果：在页面底部，你现在会看到一个新部分 ",(0,i.jsx)(e.strong,{children:"Streaming wake word engine"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"openwakeword"}),"，然后选择 ",(0,i.jsx)(e.strong,{children:"ok nabu"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果你创建了新助手，请选择 ",(0,i.jsx)(e.strong,{children:"Create"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果你编辑了现有助手，请选择 ",(0,i.jsx)(e.strong,{children:"Update"}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"结果：你现在拥有一个会监听唤醒词的语音助手。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["首次运行时，建议使用 ",(0,i.jsx)(e.strong,{children:"ok nabu"}),`，仅用于测试设置。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"一切设置完成后，你可以创建自己的唤醒词。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"试试吧",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#试试吧",children:"#"}),"试试吧！"]}),`
`,(0,i.jsx)(e.p,{children:"目前，有两种简单的入门方式可以使用唤醒词："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["按照 ",(0,i.jsx)(e.a,{href:"/home-assistant/voice_control/thirteen-usd-voice-remote/index.html",children:"13 美元语音助手指南"}),"操作。本教程使用小巧的 ATOM Echo，通过 openWakeWord 检测唤醒词。"]}),`
`,(0,i.jsxs)(e.li,{children:["按照 ",(0,i.jsx)(e.a,{href:"/home-assistant/voice_control/s3_box_voice_assistant/index.html",children:"设置 ESP32-S3-BOX-3 语音助手指南"}),"操作。本教程使用更大的、带显示屏的 S3-BOX-3 设备。它可以使用 openWakeWord 检测唤醒词，也可以使用 microWakeWord 在设备上进行唤醒词检测。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"创建你自己的唤醒词",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建你自己的唤醒词",children:"#"}),"创建你自己的唤醒词"]}),`
`,(0,i.jsxs)(e.p,{children:["你现在可以创建自己的唤醒词，供 Home Assistant 使用。下面的步骤将指导你训练一个模型。该模型使用我们本地神经文本转语音系统 ",(0,i.jsx)(e.a,{href:"https://github.com/OHF-Voice/piper1-gpl",rel:"noopener noreferrer",target:"_blank",children:"Piper"})," 生成的语音片段进行训练。"]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsxs)(e.em,{children:["想进一步了解这一切是如何运作的吗？请查看 David Scripka 的 ",(0,i.jsx)(e.a,{href:"https://github.com/dscripka/openWakeWord",rel:"noopener noreferrer",target:"_blank",children:"openWakeWord"})," 项目。"]})}),`
`,(0,i.jsx)(e.p,{children:"根据词语的不同，在你自己的唤醒词上训练模型可能需要多次迭代和一些调整。本指南将带你逐步完成整个过程。"}),`
`,(0,i.jsxs)(e.h3,{id:"前提条件-1",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-1",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"最新版本的 Home Assistant，并使用 Home Assistant Operating System 安装"}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://shop.m5stack.com/products/atom-echo-smart-speaker-dev-kit",rel:"noopener noreferrer",target:"_blank",children:"M5Stack ATOM Echo Development Kit"})}),`
`,(0,i.jsxs)(e.li,{children:["已成功完成 ",(0,i.jsx)(e.a,{href:"/home-assistant/voice_control/thirteen-usd-voice-remote/index.html",children:"13 美元的 Home Assistant 语音助手"}),"教程"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"创建你自己的唤醒词-1",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建你自己的唤醒词-1",children:"#"}),"创建你自己的唤醒词"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"想一个唤醒词。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"一个不常用的单词或短语（3-4 个音节），以免误触发 Assist。"}),`
`,(0,i.jsx)(e.li,{children:"目前仅支持英语唤醒词。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["打开",(0,i.jsx)(e.a,{href:"https://colab.research.google.com/drive/1q1oe2zOyZp7UsB3jJiQ1IFn8z5YfjwEb?usp=sharing#scrollTo=1cbqBebHXjFD",rel:"noopener noreferrer",target:"_blank",children:"唤醒词训练环境"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["在第 1 部分，在 ",(0,i.jsx)(e.strong,{children:"target_word"}),` 字段中输入你的唤醒词。
`,(0,i.jsx)(e.img,{src:"/home-assistant/images/assist/wake_word_enter_target_word.png",alt:"在 target 字段中输入唤醒词"})]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["在 ",(0,i.jsx)(e.strong,{children:"target_word"})," 旁边的代码部分，选择播放按钮。第一次可能需要长达 30 秒。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["如果播放按钮没有出现，请确保你的光标位于 ",(0,i.jsx)(e.strong,{children:"target_word"}),` 字段中。
`,(0,i.jsx)(e.img,{src:"/home-assistant/images/assist/wake_word_press_play_button.png",alt:"选择播放按钮"})]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["如果仍然没有出现，请在文档右上角确保显示 ",(0,i.jsx)(e.strong,{children:"Connected"}),"。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["如果未连接，请选择 ",(0,i.jsx)(e.strong,{children:"Connect to a hosted runtime"}),`。
`,(0,i.jsx)(e.img,{src:"/home-assistant/images/assist/wake_word_connect_to_hosted_runtime.png",alt:"连接到托管运行时"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"结果：正在生成你的唤醒词的发音。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"完成后，在该部分底部你会看到一个音频文件。请试听一下。"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.img,{src:"/home-assistant/images/assist/wake_word_listen_demo.png",alt:"试听你的唤醒词演示"})}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"如果这个词听起来不正确："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"按照文档中的说明调整该词的拼写，然后再次按下播放按钮。"}),`
`,(0,i.jsx)(e.li,{children:"这个词的发音应该与你自己的发音一致。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["对结果满意后，在屏幕顶部的菜单中选择 ",(0,i.jsx)(e.strong,{children:"Runtime"})," > ",(0,i.jsx)(e.strong,{children:"Run all"}),"。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`这大约需要一个小时。你可以去做别的事情，但请确保保持浏览器标签页打开。
`,(0,i.jsx)(e.img,{src:"/home-assistant/images/assist/wake_word_runtime_run_all.png",alt:"Runtime: run all"})]}),`
`,(0,i.jsxs)(e.li,{children:[`结果：此过程完成后，你的下载文件夹中应该有 2 个文件：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:".tflite"})," 和 ",(0,i.jsx)(e.code,{children:".onnx"})," 文件（仅使用 ",(0,i.jsx)(e.code,{children:".tflite"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"恭喜！你刚刚应用机器学习创建了自己的唤醒词模型！"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"下一步是将其添加到 Home Assistant。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"将你的个人唤醒词添加到-home-assistant",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将你的个人唤醒词添加到-home-assistant",children:"#"}),"将你的个人唤醒词添加到 Home Assistant"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["确保你已",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#configuring-access-to-files",children:"安装 Samba 应用"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[`在你的电脑上，通过 Samba 访问你的 Home Assistant 服务器。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["打开 ",(0,i.jsx)(e.code,{children:"share"})," 文件夹并创建一个新文件夹 ",(0,i.jsx)(e.code,{children:"openwakeword"}),"，这样你就有 ",(0,i.jsx)(e.code,{children:"/share/openwakeword"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["将你崭新的唤醒词模型文件（",(0,i.jsx)(e.code,{children:".tflite"}),"）放入该文件夹。"]}),`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/voice_assistants/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/voice_assistants.svg",alt:"Open Settings > Voice assistants in your Home Assistant instance."})}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["可以创建一个新助手并选择 ",(0,i.jsx)(e.strong,{children:"Add assistant"}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"或者，编辑一个现有助手。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Wake word"})," 下，选择 ",(0,i.jsx)(e.strong,{children:"openwakeword"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"然后，选择你自己的个人唤醒词。"}),`
`,(0,i.jsxs)(e.li,{children:["如果没有 ",(0,i.jsx)(e.strong,{children:"Wake word"})," 选项，请确保你已安装该应用并成功完成了 ",(0,i.jsx)(e.a,{href:"/home-assistant/voice_control/thirteen-usd-voice-remote/index.html",children:"13 美元的 Home Assistant 语音助手"}),"教程。"]}),`
`,(0,i.jsxs)(e.li,{children:["添加到 ",(0,i.jsx)(e.code,{children:"/share/openwakeword"})," 的模型文件由流式 openWakeWord 引擎使用。它不会出现在 ESPHome 设备的 ",(0,i.jsx)(e.strong,{children:"Wake word"})," 选择器中，该选择器用于设备端的 microWakeWord 模型。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`在你的 ATOM Echo 设备上启用这个新助手。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择 ",(0,i.jsx)(e.strong,{children:"ESPHome"}),` 集成。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"M5Stack ATOM Echo"})," 下，选择 ",(0,i.jsx)(e.strong,{children:"1 device"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Configuration"})," 下，确保 ",(0,i.jsx)(e.strong,{children:"Use wake word"})," 已启用。"]}),`
`,(0,i.jsx)(e.li,{children:"选择带有你的唤醒词的助手。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`测试你的新唤醒词。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"说出你的唤醒词，然后说一条命令，例如“打开厨房的灯”。"}),`
`,(0,i.jsx)(e.li,{children:"当 ATOM Echo 检测到唤醒词时，它会开始闪烁蓝灯。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"故障排除",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(e.h3,{id:"唤醒词识别故障排除",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#唤醒词识别故障排除",children:"#"}),"唤醒词识别故障排除"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:"如果你说出唤醒词时 ATOM Echo 没有开始闪烁蓝灯，可以尝试以下几种方法。"}),`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择 ",(0,i.jsx)(e.strong,{children:"ESPHome"}),` 集成。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"M5Stack ATOM Echo"})," 下，选择 ",(0,i.jsx)(e.strong,{children:"1 device"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Controls"})," 下，确保 ",(0,i.jsx)(e.strong,{children:"Use wake word"})," 已启用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`如果这不是问题所在，你可能需要调整唤醒词模型。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["返回",(0,i.jsx)(e.a,{href:"https://colab.research.google.com/drive/1q1oe2zOyZp7UsB3jJiQ1IFn8z5YfjwEb?usp=sharing#scrollTo=1cbqBebHXjFD",rel:"noopener noreferrer",target:"_blank",children:"唤醒词训练环境"}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"在文档的第 3 部分，按照说明调整设置并创建一个新模型。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"训练环境性能问题故障排除",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#训练环境性能问题故障排除",children:"#"}),"训练环境性能问题故障排除"]}),`
`,(0,i.jsx)(e.p,{children:`Colab 空间上的环境运行在 Google 提供的资源上。这些资源仅用于小规模、非商业性的个人用途。无法保证资源一定可用。
如果许多人同时使用此环境，或者请求本身占用大量资源，执行可能会非常缓慢，甚至完全无法运行。`}),`
`,(0,i.jsx)(e.p,{children:"运行完成可能需要 30-60 分钟。这是正常现象。"}),`
`,(0,i.jsx)(e.p,{children:"如果执行非常缓慢，可以尝试以下方法："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:"免费方案：此环境在创建和测试本流程所训练的所有唤醒词模型上都运行良好。它很可能也适用于你。如果不适用，请尝试再次训练你的模型。也许现在有很多人正在使用它。"}),`
`,(0,i.jsxs)(e.li,{children:[`你可以付费购买更多计算资源：在右上角，选择 RAM | Disk 图标。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"Upgrade to Colab Pro"})," 链接。"]}),`
`,(0,i.jsxs)(e.li,{children:[`选择你的价格方案并按照屏幕上的说明操作。
`,(0,i.jsx)(e.img,{src:"/home-assistant/images/assist/wake_word_upgrade_to_colab.png",alt:"连接到托管运行时"})]}),`
`]}),`
`]}),`
`]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(t,{...s})}):t(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fvoice_control%2Fcreate_wake_word.md"]={toc:[{id:"启用唤醒词",text:"启用唤醒词",depth:2},{id:"前提条件",text:"前提条件",depth:3},{id:"安装-openwakeword-应用",text:"安装 openWakeWord 应用",depth:3},{id:"为你的语音助手启用唤醒词",text:"为你的语音助手启用唤醒词",depth:3},{id:"试试吧",text:"试试吧！",depth:2},{id:"创建你自己的唤醒词",text:"创建你自己的唤醒词",depth:2},{id:"前提条件-1",text:"前提条件",depth:3},{id:"创建你自己的唤醒词-1",text:"创建你自己的唤醒词",depth:3},{id:"将你的个人唤醒词添加到-home-assistant",text:"将你的个人唤醒词添加到 Home Assistant",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"唤醒词识别故障排除",text:"唤醒词识别故障排除",depth:3},{id:"训练环境性能问题故障排除",text:"训练环境性能问题故障排除",depth:3}],title:"Assist 的唤醒词",headingTitle:"Assist 的唤醒词",frontmatter:{title:"Assist 的唤醒词",related:[{docs:"/voice_control/thirteen-usd-voice-remote/"},{title:"13 美元的 Home Assistant 语音助手"},{docs:"/voice_control/custom_sentences/"},{title:"自定义句子"},{docs:"/common-tasks/os/#configuring-access-to-files"},{title:"安装 Samba 应用"},{docs:"/voice_control/about_wake_word/"},{title:"关于唤醒词"},{url:"https://colab.research.google.com/drive/1q1oe2zOyZp7UsB3jJiQ1IFn8z5YfjwEb?usp=sharing#scrollTo=1cbqBebHXjFD"},{title:"唤醒词训练环境"},{url:"https://github.com/dscripka/openWakeWord"},{title:"openWakeWord"}],description:"唤醒词是一些特殊的词语或短语，用于告诉语音助手即将说出一条命令。设备随后会从被动监听切换为主动监听。例如：Hey Google、Hey Siri 或 Alexa。Home Assistant 支持自己的唤醒词，例如 Okay Nabu。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"唤醒词是一些特殊的词语或短语，用于告诉语音助手即将说出一条命令。设备随后会从被动监听切换为主动监听。例如：Hey Google、Hey Siri 或 Alexa。Home Assistant 支持自己的唤醒词，例如 Okay Nabu。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:l})}}]);