"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([[4],{pH9(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l");function l(s){let e={a:"a",code:"code",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",h5:"h5",img:"img",li:"li","lite-youtube":"lite-youtube",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...n.R(),...s.components},i=e["lite-youtube"];return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"自定义-s3-box-3",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自定义-s3-box-3",children:"#"}),"自定义 S3-BOX-3"]}),`
`,(0,r.jsxs)(e.h2,{id:"使用您自己的插图自定义-s3-box-3",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用您自己的插图自定义-s3-box-3",children:"#"}),"使用您自己的插图自定义 S3-BOX-3"]}),`
`,(0,r.jsxs)(e.p,{children:["本教程将向您展示如何将 Espressif ",(0,r.jsx)(e.a,{href:"https://www.espressif.com/en/news/ESP32-S3-BOX-3",rel:"noopener noreferrer",target:"_blank",children:"ESP32-S3-BOX-3"})," 上的 Home Assistant 状态插图替换为您自己的图片。"]}),`
`,(0,r.jsx)(e.p,{children:"您可以准备自己的插图，也可以从社区仓库导入一些插图。"}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(i,{videoid:"HQQfaXTbhvc",videotitle:`Okay Frenck! Open-source voice assistant running on an Espressif ESP32-S3-Box
`})}),`
`,(0,r.jsxs)(e.h3,{id:"esp32-s3-box-3-语音助手状态插图",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#esp32-s3-box-3-语音助手状态插图",children:"#"}),"ESP32-S3-BOX-3 语音助手状态插图"]}),`
`,(0,r.jsx)(e.p,{children:"ESP32-S3-BOX-3 语音助手有 6 幅插图用于指示其状态："}),`
`,(0,r.jsxs)(e.p,{className:"img",children:[`
  `,(0,r.jsx)(e.img,{src:"/home-assistant/images/assist/s3-box-status-images.png",alt:"Screenshot showing energy price graph."}),`
  ESP32-S3-BOX-3 的状态：加载中、空闲、聆听中、思考中、回复中、错误。
`]}),`
`,(0,r.jsx)(e.p,{children:"图表中显示的是默认插图。接下来的步骤将向您展示如何更改它们。"}),`
`,(0,r.jsxs)(e.h3,{id:"前提条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"安装了 Home Assistant Operating System 的最新版本 Home Assistant"}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/voice_control/voice_remote_cloud_assistant/index.html",children:"Home Assistant Link"})," 或手动配置的 ",(0,r.jsx)(e.a,{href:"/home-assistant/voice_control/voice_remote_local_assistant.html",children:"Assist 流水线"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.a,{href:"https://www.aliexpress.us/item/1005005920207976.html",rel:"noopener noreferrer",target:"_blank",children:"ESP32-S3-BOX-3"}),"。ESP32-S3-BOX-Lite 或 ESP32-S3-BOX 也可以使用，但它们目前已不在市场上销售。"]}),`
`,(0,r.jsxs)(e.li,{children:["已成功完成 ",(0,r.jsx)(e.a,{href:"/home-assistant/voice_control/s3_box_voice_assistant/index.html",children:"ESP32-S3-BOX-3 语音助手"}),"教程"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"在-esphome-应用中采用设备",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-esphome-应用中采用设备",children:"#"}),"在 ESPHome 应用中采用设备"]}),`
`,(0,r.jsx)(e.p,{children:"在导入新插图之前，您需要安装 ESPHome 应用（以前称为附加组件（add-on））并在应用中采用设备。"}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"确保 ESP32-S3-BOX-3 已启动并运行，且已连接到您的 Wi-Fi。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["前往 ",(0,r.jsx)(e.strong,{children:"设置"})," > ",(0,r.jsx)(e.strong,{children:"应用"}),"，检查您是否已安装 ",(0,r.jsx)(e.strong,{children:"ESPHome"})," 应用。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["如果尚未安装，请前往 ",(0,r.jsxs)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/?addon=5c53de3b_esphome",rel:"noopener noreferrer",target:"_blank",children:[(0,r.jsx)(e.strong,{children:"设置"})," > ",(0,r.jsx)(e.strong,{children:"应用"})," > ",(0,r.jsx)(e.strong,{children:"ESPHome"})]})," 安装该应用。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["启动该应用并选择 ",(0,r.jsx)(e.strong,{children:"打开 Web UI"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["在 ESPHome 应用仪表盘中，在 ",(0,r.jsx)(e.strong,{children:"ESP32-S3-BOX-3"})," 卡片上，选择 ",(0,r.jsx)(e.strong,{children:"采用"}),"。"]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.img,{src:"/home-assistant/images/assist/esp32-adopt-s3.png",alt:"在 ESPHome 应用中采用 ESP32-S3-BOX-3"})}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["如果愿意，可以给它起一个新名称。然后，选择 ",(0,r.jsx)(e.strong,{children:"采用"}),"。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"采用 ESPHome 设备后，我们就可以自定义现有的软件。"}),`
`,(0,r.jsxs)(e.li,{children:["结果：状态将变为 ",(0,r.jsx)(e.strong,{children:"在线"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"现在您已经设置好了 ESPHome 应用，请继续使用以下 2 种不同方法之一添加自定义图片："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.a,{href:"#option-1-using-images-from-a-community-repository",children:"选项 1：使用社区仓库中的图片"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.a,{href:"#option-2-using-your-own-illustrations",children:"选项 2：使用您自己的图片"})}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"选项-1使用社区仓库中的图片",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项-1使用社区仓库中的图片",children:"#"}),"选项 1：使用社区仓库中的图片"]}),`
`,(0,r.jsxs)(e.p,{children:[`如果您想要新图片但不想自己创建，可以使用社区提供的图片。
如果您想使用自己的图片，请跳过此步骤，转至`,(0,r.jsx)(e.a,{href:"#option-2-using-your-own-illustrations",children:"选项 2：使用您自己的图片"}),"。"]}),`
`,(0,r.jsxs)(e.h4,{id:"使用社区图片",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用社区图片",children:"#"}),"使用社区图片"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["在 ",(0,r.jsx)(e.strong,{children:"ESP32-S3-BOX-3"})," 应用上，选择编辑。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`结果：将打开一个编辑器，显示配置文件。
`,(0,r.jsx)(e.img,{src:"/home-assistant/images/assist/esp32-adopt-s3-01.png",alt:"ESP32-S3-BOX-3 配置文件"})]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"为了给您提供灵感，我们准备了一些图片。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["请查看此",(0,r.jsx)(e.a,{href:"https://github.com/jlpouffier/home-assistant-s3-box-community-illustrations/tree/main/frenck/illustrations",rel:"noopener noreferrer",target:"_blank",children:"仓库"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"在本教程中，我们将使用 Frenck 的一些图片。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["将以下几行添加到 ",(0,r.jsx)(e.code,{children:"substitutions"})," 块中。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"substitutions"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  loading_illustration_file"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" https://github.com/jlpouffier/home-assistant-s3-box-community-illustrations/raw/main/frenck/illustrations/loading.png"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  idle_illustration_file"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" https://github.com/jlpouffier/home-assistant-s3-box-community-illustrations/raw/main/frenck/illustrations/idle.png"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  listening_illustration_file"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" https://github.com/jlpouffier/home-assistant-s3-box-community-illustrations/raw/main/frenck/illustrations/listening.png"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  thinking_illustration_file"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" https://github.com/jlpouffier/home-assistant-s3-box-community-illustrations/raw/main/frenck/illustrations/thinking.png"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  replying_illustration_file"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" https://github.com/jlpouffier/home-assistant-s3-box-community-illustrations/raw/main/frenck/illustrations/replying.png"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  error_illustration_file"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" https://github.com/jlpouffier/home-assistant-s3-box-community-illustrations/raw/main/frenck/illustrations/error.png"})]})]})})}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["保存更改并选择 ",(0,r.jsx)(e.strong,{children:"安装"}),"："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`根据您的环境，安装过程可能需要一些时间。
`,(0,r.jsx)(e.img,{src:"/home-assistant/images/assist/esp32-s3-config-05.png",alt:"ESP32-S3-BOX-3 配置文件"})]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"安装完成后，您就可以在 ESP32-S3-BOX-3 上看到新图片了。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["现在，说一个命令来测试新设置。例如，",(0,r.jsx)(e.em,{children:"OK Nabu, turn off the living room lights"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"选项-2使用您自己的插图",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项-2使用您自己的插图",children:"#"}),"选项 2：使用您自己的插图"]}),`
`,(0,r.jsx)(e.p,{children:"这分为两个部分："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.a,{href:"#to-prepare-your-own-images",children:"准备您自己的插图"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.a,{href:"#to-add-your-images-to-the-configuration",children:"将您的插图添加到配置中"})}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"关于图片规格",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于图片规格",children:"#"}),"关于图片规格"]}),`
`,(0,r.jsx)(e.p,{children:"以下是在 ESP32-S3-BOX-3 屏幕上获得最佳效果所需了解的内容。"}),`
`,(0,r.jsxs)(e.h5,{id:"使用浅色和深色图片背景",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用浅色和深色图片背景",children:"#"}),"使用浅色和深色图片背景"]}),`
`,(0,r.jsxs)(e.p,{children:["在",(0,r.jsx)(e.a,{href:"#esp32-s3-box-3-voice-assistant-status-illustrations",children:"概览图"}),"中，您可以看到默认图片使用了不同的背景颜色。这是为了让您在查看屏幕时更容易识别状态变化。"]}),`
`,(0,r.jsx)(e.p,{children:"在您的图片中，可以使用 2 种不同的背景颜色："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"加载中和空闲：使用深色背景"}),`
`,(0,r.jsx)(e.li,{children:"聆听中、思考中和回复中：使用浅色背景"}),`
`,(0,r.jsx)(e.li,{children:"错误：随您喜欢"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"如果您的图片具有透明度，您可以在配置中定义背景颜色。以下步骤展示了如何更改背景。"}),`
`,(0,r.jsxs)(e.h5,{id:"图片尺寸和文件格式",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#图片尺寸和文件格式",children:"#"}),"图片尺寸和文件格式"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"尺寸"}),"：屏幕为 320 x 240 像素。如果您提供的图片不是 4:3 的比例，剩余区域将用背景颜色填充。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"文件格式"}),"：PNG、JPEG 或 SVG"]}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"准备您自己的图片",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#准备您自己的图片",children:"#"}),"准备您自己的图片"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["按照",(0,r.jsx)(e.a,{href:"#about-the-image-specifications",children:"关于图片规格"}),`章节中定义的规格创建您自己的图片。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"您甚至可以自己绘制！"}),`
`,(0,r.jsxs)(e.li,{children:["这里有一个",(0,r.jsx)(e.a,{href:"#to-draw-your-own-images",children:"模板"}),"可供使用。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["将全部 6 张图片复制到一个文件夹中。例如：",(0,r.jsx)(e.code,{children:"voice_assistant_gfx"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["确保您可以",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#configuring-access-to-files",children:"访问您的配置文件"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#installing-and-using-the-samba-share-app",children:"安装 Samba 应用"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"这使您可以一次复制多个文件。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`将您的图片文件夹复制到配置文件夹中：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["打开 ",(0,r.jsx)(e.code,{children:"config"})," 文件夹，然后打开 ",(0,r.jsx)(e.code,{children:"ESPHome"})," 文件夹。"]}),`
`,(0,r.jsxs)(e.li,{children:[`将您的图片文件夹复制到其中。
`,(0,r.jsx)(e.img,{src:"/home-assistant/images/assist/s32-s3-add-image-folder.png",alt:"ESP32-S3-BOX-3 配置文件"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"将您的图片添加到配置中",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将您的图片添加到配置中",children:"#"}),"将您的图片添加到配置中"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["在 Home Assistant 中，前往 ",(0,r.jsxs)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/?addon=5c53de3b_esphome",rel:"noopener noreferrer",target:"_blank",children:[(0,r.jsx)(e.strong,{children:"设置"})," > ",(0,r.jsx)(e.strong,{children:"应用"})," > ",(0,r.jsx)(e.strong,{children:"ESPHome"})]}),"，然后 ",(0,r.jsx)(e.strong,{children:"打开 Web UI"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["在 ",(0,r.jsx)(e.strong,{children:"ESP32-S3-BOX-3"})," 应用上，选择编辑。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`结果：将打开一个编辑器，显示配置文件。
`,(0,r.jsx)(e.img,{src:"/home-assistant/images/assist/esp32-adopt-s3-01.png",alt:"ESP32-S3-BOX-3 配置文件"})]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["要添加您的图片，请将以下几行添加到 ",(0,r.jsx)(e.code,{children:"substitutions"})," 块中。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"substitutions"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  loading_illustration_file"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" voice_assistant_gfx/loading.png"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  idle_illustration_file"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" voice_assistant_gfx/idle.png"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  listening_illustration_file"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" voice_assistant_gfx/listening.png"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  thinking_illustration_file"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" voice_assistant_gfx/thinking.png"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  replying_illustration_file"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" voice_assistant_gfx/replying.png"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  error_illustration_file"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" voice_assistant_gfx/error.png"})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["如果您在图片中使用了透明度，并且想要更改背景颜色，请将以下几行添加到 ",(0,r.jsx)(e.code,{children:"substitutions"})," 块中："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["在",(0,r.jsx)(e.a,{href:"https://www.w3schools.com/html/html_colors_hex.asp",rel:"noopener noreferrer",target:"_blank",children:"十六进制颜色代码"}),"中，",(0,r.jsx)(e.code,{children:"000000"})," 代表黑色，",(0,r.jsx)(e.code,{children:"FFFFFF"})," 代表白色。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"如果您想使用其他颜色，请替换相应的颜色代码。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"要查找颜色代码，您可以使用 Google 取色器等工具。"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"substitutions"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"  ..."})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  loading_illustration_background_color"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '000000'"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  idle_illustration_background_color"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '000000'"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  listening_illustration_background_color"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'FFFFFF'"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  thinking_illustration_background_color"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'FFFFFF'"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  replying_illustration_background_color"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'FFFFFF'"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  error_illustration_background_color"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '000000'"})]})]})})}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["保存更改并选择 ",(0,r.jsx)(e.strong,{children:"安装"}),`。
`,(0,r.jsx)(e.img,{src:"/home-assistant/images/assist/s32-s3-add-image-config-02.png",alt:"ESP32-S3-BOX-3 配置文件"})]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"保存更改。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"根据您的环境，安装过程可能需要一些时间。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"安装完成后，您就可以在 S3-BOX 上看到新图片了。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["现在，说一个命令来测试新设置。例如，",(0,r.jsx)(e.em,{children:"OK Nabu, turn on the light"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"绘制您自己的图片",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#绘制您自己的图片",children:"#"}),"绘制您自己的图片"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[`我们为您准备了一个模板，供您绘制自己的状态图片。
`,(0,r.jsx)(e.img,{src:"/home-assistant/images/assist/draw_assist.png",alt:"ESP32-S3-BOX-3 配置文件"})]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"下载文件并开始绘制吧！"}),`
   `,(0,r.jsxs)(e.a,{href:"/home-assistant/images/assist/draw_assist.pdf",download:!0,children:[`
   `,(0,r.jsx)(e.img,{width:"60",src:"/home-assistant/images/assist/download-file.png",alt:"Draw Assist"}),`
   `]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"完成后："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"为每张图片拍照。"}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.a,{href:"#to-prepare-your-own-images",children:"按照这些步骤"}),"将它们添加到您的语音助手中。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"自定义设备端唤醒词microwakeword",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自定义设备端唤醒词microwakeword",children:"#"}),"自定义设备端唤醒词（microWakeWord）"]}),`
`,(0,r.jsx)(e.p,{children:"您可以更改 S3-BOX-3 上使用的设备端唤醒词（microWakeWord）。"}),`
`,(0,r.jsxs)(e.h3,{id:"前提条件-1",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-1",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["安装了 Home Assistant Operating System 的 Home Assistant 2024.2。如果您尚未安装 Home Assistant，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/installation/index.html",children:"安装页面"}),"获取说明。"]}),`
`,(0,r.jsxs)(e.li,{children:["已成功",(0,r.jsx)(e.a,{href:"/home-assistant/voice_control/s3_box_voice_assistant/index.html",children:"在 S3-BOX-3 上安装 ESPHome"})]}),`
`,(0,r.jsx)(e.li,{children:"ESPHome 2024.2 或更高版本"}),`
`,(0,r.jsxs)(e.li,{children:[`具有至少 2\xa0GB 可用内存的 Home Assistant 服务器
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"固件需要先在服务器上编译，然后才能安装到 S3-BOX-3 上。"}),`
`,(0,r.jsx)(e.li,{children:"编译需要一些内存。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["您的 S3-BOX-3 上已",(0,r.jsx)(e.a,{href:"#installing-on-device-wake-words-microwakeword",children:"安装设备端唤醒词"}),"。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.em,{children:"（它也适用于（现已停产的）S3-BOX 和 S3-BOX-Lite）"})}),`
`,(0,r.jsxs)(e.h3,{id:"使用设备端唤醒词自定义-s3-box-3",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用设备端唤醒词自定义-s3-box-3",children:"#"}),"使用设备端唤醒词自定义 S3-BOX-3"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["如果尚未执行，请",(0,r.jsx)(e.a,{href:"#adopting-the-device-in-the-esphome-app",children:"在 ESPHome 应用中采用设备"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["在 Home Assistant 中，前往 ",(0,r.jsxs)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/?addon=5c53de3b_esphome",rel:"noopener noreferrer",target:"_blank",children:[(0,r.jsx)(e.strong,{children:"设置"})," > ",(0,r.jsx)(e.strong,{children:"应用"})," > ",(0,r.jsx)(e.strong,{children:"ESPHome"})]}),"，然后 ",(0,r.jsx)(e.strong,{children:"打开 Web UI"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["在 ",(0,r.jsx)(e.strong,{children:"ESP32-S3-BOX-3"})," 条目上，选择编辑。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`结果：将打开一个编辑器，显示配置文件。
`,(0,r.jsx)(e.img,{src:"/home-assistant/images/assist/esp32-adopt-s3-01.png",alt:"ESP32-S3-BOX-3 配置文件"})]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["要更改唤醒词，请将以下行添加到 ",(0,r.jsx)(e.code,{children:"substitutions"})," 块中。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["除了 ",(0,r.jsx)(e.code,{children:"okay_nabu"}),"，您还可以使用 ",(0,r.jsx)(e.code,{children:"alexa"})," 或 ",(0,r.jsx)(e.code,{children:"hey_jarvis"}),"。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"substitutions"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"  ..."})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  micro_wake_word_model"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" hey_jarvis"})]})]})})}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["保存更改，然后在右上角选择 ",(0,r.jsx)(e.strong,{children:"安装"}),"。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"根据您的环境，安装过程可能需要一些时间。"}),`
`,(0,r.jsx)(e.li,{children:"例如，在 Home Assistant Green 上，大约需要 45 分钟。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["选择 ",(0,r.jsx)(e.strong,{children:"ESPHome"})," 集成。在 ",(0,r.jsx)(e.strong,{children:"设备"})," 下，您应该能看到列出的 ",(0,r.jsx)(e.strong,{children:"ESP32-S3-BOX"}),"。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["在 ESP32-S3-BOX-3 条目上，选择 ",(0,r.jsx)(e.strong,{children:"设备"})," 以打开设备页面。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"唤醒词引擎位置"})," 下，选择 ",(0,r.jsx)(e.strong,{children:"设备端"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["现在，说一个命令来测试新设置。例如，",(0,r.jsx)(e.em,{children:"Hey Jarvis, turn on the light"}),"。"]}),`
`]}),`
`]})]})}function o(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(l,{...s})}):l(s)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fvoice_control%2Fs3-box-customize.md"]={toc:[{id:"使用您自己的插图自定义-s3-box-3",text:"使用您自己的插图自定义 S3-BOX-3",depth:2},{id:"esp32-s3-box-3-语音助手状态插图",text:"ESP32-S3-BOX-3 语音助手状态插图",depth:3},{id:"前提条件",text:"前提条件",depth:3},{id:"在-esphome-应用中采用设备",text:"在 ESPHome 应用中采用设备",depth:3},{id:"选项-1使用社区仓库中的图片",text:"选项 1：使用社区仓库中的图片",depth:3},{id:"使用社区图片",text:"使用社区图片",depth:4},{id:"选项-2使用您自己的插图",text:"选项 2：使用您自己的插图",depth:3},{id:"关于图片规格",text:"关于图片规格",depth:4},{id:"准备您自己的图片",text:"准备您自己的图片",depth:4},{id:"将您的图片添加到配置中",text:"将您的图片添加到配置中",depth:4},{id:"绘制您自己的图片",text:"绘制您自己的图片",depth:2},{id:"自定义设备端唤醒词microwakeword",text:"自定义设备端唤醒词（microWakeWord）",depth:2},{id:"前提条件-1",text:"前提条件",depth:3},{id:"使用设备端唤醒词自定义-s3-box-3",text:"使用设备端唤醒词自定义 S3-BOX-3",depth:3}],title:"自定义 S3-BOX-3",headingTitle:"自定义 S3-BOX-3",frontmatter:{title:"自定义 S3-BOX-3",product_name:"ESP32-S3-BOX-3",device_name_entry:"ESP32-S3-BOX-3",related:[{docs:"/voice_control/voice_remote_cloud_assistant/"},{title:"Home Assistant Link"},{docs:"/voice_control/voice_remote_local_assistant"},{title:"Assist 流水线"},{docs:"/voice_control/s3_box_voice_assistant/"},{title:"ESP32-S3-BOX-3 语音助手"},{docs:"/voice_control/troubleshooting/"},{title:"Assist 常规故障排除章节"},{docs:"/voice_control/troubleshooting_the_s3_box/"},{title:"ESP32-S3-BOX-3 故障排除"},{docs:"/common-tasks/os/#configuring-access-to-files"},{title:"访问您的配置文件"},{url:"https://github.com/jlpouffier/home-assistant-s3-box-community-illustrations/tree/main"},{title:"社区图片仓库"},{url:"https://github.com/kahrendt/microWakeWord"},{title:"microWakeWord"}],description:"本教程将向您展示如何将 Espressif [ESP32-S3-BOX-3](https://www.espressif.com/en/news/ESP32-S3-BOX-3) 上的 Home Assistant 状态插图替换为您自己的图片 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"本教程将向您展示如何将 Espressif [ESP32-S3-BOX-3](https://www.espressif.com/en/news/ESP32-S3-BOX-3) 上的 Home Assistant 状态插图替换为您自己的图片 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:o})}}]);