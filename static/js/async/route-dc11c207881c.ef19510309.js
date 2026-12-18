"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["fl9"],{JQ2(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l");function t(s){let e={a:"a",code:"code",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li","lite-youtube":"lite-youtube",ol:"ol",p:"p",strong:"strong",ul:"ul",...r.R(),...s.components},i=e["lite-youtube"];return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"全球最私密的语音助手",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#全球最私密的语音助手",children:"#"}),"全球最私密的语音助手"]}),`
`,(0,n.jsx)(e.p,{children:"本教程将指导您把旧的有线电话变成全球最私密的语音助手。拿起电话即可与您的智能家居对话，发出指令并获得响应。"}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(i,{videoid:"0YJzLIMrnGk",videotitle:"Using an analog phone to control Home Assistant"})}),`
`,(0,n.jsxs)(e.h2,{id:"所需材料",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#所需材料",children:"#"}),"所需材料"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["Home Assistant 2023.5 或更高版本，通过 Home Assistant Operating System 安装。如果您尚未安装 Home Assistant，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/installation/index.html",children:"安装页面"}),"获取说明。"]}),`
`,(0,n.jsxs)(e.li,{children:["一部带 RJ11 插口的",(0,n.jsx)(e.a,{href:"#about-the-analog-phone",children:"模拟电话"})]}),`
`,(0,n.jsxs)(e.li,{children:[`一个模拟电话适配器
`,(0,n.jsx)(e.a,{href:"https://www.amazon.com/dp/B06XW1BQHC",rel:"noopener noreferrer",target:"_blank",children:"Grandstream HT801"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"附带 5 V 电源适配器和一根以太网线"}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.li,{children:"用于连接电话和 Grandstream 的 RJ11 电话线"}),`
`,(0,n.jsxs)(e.li,{children:["一个助手，例如使用 ",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/voice_remote_cloud_assistant/index.html",children:"Home Assistant Link"})," 或手动配置的",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/voice_remote_local_assistant/index.html",children:"本地助手"})]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"设置-grandstream",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置-grandstream",children:"#"}),"设置 Grandstream"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`将电话的 RJ11 线连接到 Grandstream 上的绿色插口。
`,(0,n.jsx)(e.img,{src:"/home-assistant/images/assist/grandstream-ht801-interfaces.png",alt:"Grandstream HT801 ports"})]}),`
`,(0,n.jsxs)(e.li,{children:[`将 Grandstream 连接到您的网络：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"将以太网线插入蓝色插口，并连接到您的路由器。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`启动 Grandstream。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"连接电源。"}),`
`,(0,n.jsx)(e.li,{children:"Grandstream 启动后，电源和以太网的两个 LED 指示灯会常亮蓝色。电话 LED 指示灯不会亮起。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`查明 Grandstream 的 IP 地址。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`如果您的电话有星号 * 键，您可以让电话告诉您它的 IP 地址：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["按 ***（连按三次星号键），然后等待听到 ",(0,n.jsx)(e.em,{children:"Enter the menu option"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"按 02，电话将播报它的 IP 地址。"}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.li,{children:"如果您的电话没有星号 * 键，请登录路由器查找 IP 地址。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["在浏览器窗口中输入该 IP 地址，登录 Grandstream 的 ",(0,n.jsx)(e.em,{children:"Device Configuration"}),` 软件。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`默认凭据为：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"用户名"}),"：",(0,n.jsx)(e.code,{children:"admin"})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"密码"}),"：",(0,n.jsx)(e.code,{children:"admin"}),`
`,(0,n.jsx)(e.img,{src:"/home-assistant/images/assist/grandstream_login.png",alt:"Login to Grandstream"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["打开 ",(0,n.jsx)(e.strong,{children:"FXS Port"})," 标签页，在 ",(0,n.jsx)(e.strong,{children:"Offhook Auto-Dial"}),` 字段中，按以下格式输入 Home Assistant 的 IP 地址：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`*47192*168*1*100*5060
`,(0,n.jsx)(e.img,{src:"/home-assistant/images/assist/grandstream_autodial.png",alt:"Define IP for autodial"})]}),`
`,(0,n.jsx)(e.li,{children:"注意：请将 192*168*1*100* 替换为您的 Home Assistant 实例的 IP 地址。"}),`
`,(0,n.jsxs)(e.li,{children:["在页面底部，选择 ",(0,n.jsx)(e.strong,{children:"Apply"}),`。
`,(0,n.jsx)(e.img,{src:"/home-assistant/images/assist/grandstream_apply.png",alt:"Define IP for autodial"})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.em,{children:"Offhook Auto-Dial"})," 的意思是，当您拿起电话时，它会直接呼叫 Home Assistant，无需拨号。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"在-home-assistant-中设置电话",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-home-assistant-中设置电话",children:"#"}),"在 Home Assistant 中设置电话"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["在 Home Assistant 中，前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=voip",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Settings > Devices & services > Add integration in your Home Assistant instance."})})," 并添加 ",(0,n.jsx)(e.strong,{children:"Voice over IP"}),` 集成。
`,(0,n.jsx)(e.img,{src:"/home-assistant/images/assist/voip_install.png",alt:"Voice over IP integration"})]}),`
`,(0,n.jsxs)(e.li,{children:[`看到该集成后，拿起电话。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["您现在应该听到消息 ",(0,n.jsx)(e.em,{children:"This is your smart home speaking. Your phone is connected, but you must configure it within Home Assistant."})]}),`
`,(0,n.jsxs)(e.li,{children:[`该集成现在应包含一个设备和若干实体。
`,(0,n.jsx)(e.img,{src:"/home-assistant/images/assist/voip_device_available.png",alt:"Voice over IP integration with device and entities"})]}),`
`,(0,n.jsxs)(e.li,{children:["没有听到语音？请尝试这些",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/worlds-most-private-voice-assistant/index.html#troubleshoot-grandstream",children:"故障排除步骤"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`允许呼叫。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"默认情况下，来自新设备的呼叫会被阻止，因为语音指令可能被用于控制敏感设备，例如门锁和车库门。"}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"Voice over IP"})," 集成中，选择 ",(0,n.jsx)(e.strong,{children:"device"})," 链接。"]}),`
`,(0,n.jsxs)(e.li,{children:["要允许这部电话控制您的智能家居，请在 ",(0,n.jsx)(e.strong,{children:"Configuration"})," 下启用 ",(0,n.jsx)(e.strong,{children:"Allow calls"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`恭喜！您已设置好模拟电话与 Home Assistant 配合使用。现在拿起电话控制您的设备吧。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["说一个",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/builtin_sentences/index.html",children:"受支持的语音指令"}),"。例如，",(0,n.jsx)(e.em,{children:"Turn off the light in the kitchen"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[`您也可以提问，例如：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.em,{children:"Is the front door locked?"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.em,{children:"Which lights are on in the living room?"})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["请确保使用您在 Home Assistant 中定义的区域名称。如果您有一个名为 ",(0,n.jsx)(e.em,{children:"bathroom"})," 的房间，那么短语 ",(0,n.jsx)(e.em,{children:"Turn on the lights in the bath"})," 将不起作用。"]}),`
`,(0,n.jsxs)(e.li,{children:["您的指令不受支持？",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/conversation/index.html",children:"添加您自己的指令"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"使用-openai-集成为您的语音助手赋予个性",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-openai-集成为您的语音助手赋予个性",children:"#"}),"使用 OpenAI 集成为您的语音助手赋予个性"]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(i,{videoid:"eLx8_NAqptk",videotitle:"Give your voice assistant personality using the OpenAI integration"})}),`
`,(0,n.jsx)(e.p,{children:"要重现此示例，请按照以下步骤操作："}),`
`,(0,n.jsx)(e.p,{children:"注意：此过程需要一个 OpenAI 账户。仅运行该示例的话，免费试用选项就足够了，无需提供您的信用卡信息。"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/assist_create_open_ai_personality/index.html",children:"创建一个 Mario 个性"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"Voice over IP"})," 集成的 ",(0,n.jsx)(e.strong,{children:"Configuration"})," 下，选择您刚创建的 Mario 助手。"]}),`
`,(0,n.jsx)(e.li,{children:"就这样！拿起电话向 Mario 提问吧。"}),`
`,(0,n.jsxs)(e.li,{children:[`您可以用其他 OpenAI 个性重复此操作。您可以根据需要添加任意多个 OpenAI Conversation 集成。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"要添加新个性，您需要创建一个新的 API 密钥。然后，使用该 API 密钥添加一个新的 OpenAI Conversation 集成。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"grandstream-故障排除",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#grandstream-故障排除",children:"#"}),"Grandstream 故障排除"]}),`
`,(0,n.jsxs)(e.h3,{id:"测试呼叫不起作用",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#测试呼叫不起作用",children:"#"}),"测试呼叫不起作用"]}),`
`,(0,n.jsx)(e.p,{children:"如果您无法呼叫 Home Assistant，请在 Grandstream 设备的网页界面中确认以下设置。"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"FXS Port"})," 标签页上，检查 ",(0,n.jsx)(e.strong,{children:"Preferred Vocoder"}),` 列表。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["确保其中一个选项选择了 ",(0,n.jsx)(e.strong,{children:"OPUS"}),`：
`,(0,n.jsx)(e.img,{src:"/home-assistant/images/assist/grandstream_vocoder.png",alt:"Vocoder OPUS option"})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"OPUS Payload type"})," 下，确保值为 ",(0,n.jsx)(e.code,{children:"123"}),`。这是默认选项。
`,(0,n.jsx)(e.img,{src:"/home-assistant/images/assist/grandstream_opus_payload.png",alt:"Vocoder OPUS payload type"})]}),`
`,(0,n.jsxs)(e.li,{children:["在页面底部，选择 ",(0,n.jsx)(e.strong,{children:"Apply"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"再次拿起电话，检查是否能听到语音。"}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"voice-over-ip-集成不再工作",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#voice-over-ip-集成不再工作",children:"#"}),"Voice over IP 集成不再工作"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"症状"}),`
您之前可以通过电话控制 Home Assistant，但现在不起作用了。拿起电话时没有播放任何声音。
`,(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/troubleshooting/index.html#viewing-debug-information",children:"调试信息"}),"显示没有任何运行记录。"]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"可能的解决方法"})}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["登录 Grandstream 的 ",(0,n.jsx)(e.em,{children:"Device Configuration"})," 软件。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"Status"})," 页面上，检查拿起电话后 ",(0,n.jsx)(e.strong,{children:"Hook"})," 状态是否从 ",(0,n.jsx)(e.strong,{children:"On Hook"})," 变为 ",(0,n.jsx)(e.strong,{children:"In Use"}),`。
`,(0,n.jsx)(e.img,{src:"/home-assistant/images/assist/grandstream-troubleshoot-10.png",alt:"Check the Grandstream status"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"该软件响应较慢。请刷新页面并等待一段时间，然后再挂断电话。"}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.li,{children:"如果状态没有变化，请重启 Grandstream 并再次尝试呼叫 Home Assistant。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"其他故障排除步骤",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他故障排除步骤",children:"#"}),"其他故障排除步骤"]}),`
`,(0,n.jsx)(e.p,{children:"仍然无法按预期工作？"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["查看 ",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/troubleshooting.html",children:"Assist 的常规故障排除部分"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"关于模拟电话",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于模拟电话",children:"#"}),"关于模拟电话"]}),`
`,(0,n.jsx)(e.p,{children:"您可以使用任何带 RJ11 插口的模拟有线电话。"}),`
`,(0,n.jsxs)(e.p,{children:["视频中 TheFes 展示的电话是一部 ",(0,n.jsx)(e.em,{children:"Heemaf type 1955"}),"，当时由荷兰电话公司 PTT 使用。"]}),`
`,(0,n.jsxs)(e.p,{children:["本教程制作过程中使用的电话是 1953 年的 ",(0,n.jsxs)(e.a,{href:"https://www.radiomuseum.org/r/autophon_tischstation_mod29_hf_tr.html",rel:"noopener noreferrer",target:"_blank",children:["Autophon AG 出品的 ",(0,n.jsx)(e.em,{children:"Tischstation Mod.29 HF-TR"})]}),`。
`,(0,n.jsx)(e.img,{src:"/home-assistant/images/assist/autophon-mod-29.jpg",alt:"Analog phone Tischstation Mod.29 by Autophon AG"})]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(t,{...s})}):t(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fvoice_control%2Fworlds-most-private-voice-assistant.md"]={toc:[{id:"所需材料",text:"所需材料",depth:2},{id:"设置-grandstream",text:"设置 Grandstream",depth:2},{id:"在-home-assistant-中设置电话",text:"在 Home Assistant 中设置电话",depth:2},{id:"使用-openai-集成为您的语音助手赋予个性",text:"使用 OpenAI 集成为您的语音助手赋予个性",depth:2},{id:"grandstream-故障排除",text:"Grandstream 故障排除",depth:2},{id:"测试呼叫不起作用",text:"测试呼叫不起作用",depth:3},{id:"voice-over-ip-集成不再工作",text:"Voice over IP 集成不再工作",depth:3},{id:"其他故障排除步骤",text:"其他故障排除步骤",depth:2},{id:"关于模拟电话",text:"关于模拟电话",depth:2}],title:"全球最私密的语音助手",headingTitle:"全球最私密的语音助手",frontmatter:{title:"全球最私密的语音助手",related:[{docs:"/voice_control/voice_remote_cloud_assistant/"},{title:"使用 Home Assistant Link 创建助手"},{docs:"/voice_control/voice_remote_local_assistant/"},{title:"创建本地助手"},{docs:"/voice_control/assist_create_open_ai_personality/"},{title:"使用 AI 创建助手个性"},{url:"https://www.amazon.com/dp/B06XW1BQHC"},{title:"Grandstream HT801"},{url:"https://www.nabucasa.com"},{title:"Home Assistant Link"}],description:"本教程将指导您把旧的有线电话变成全球最私密的语音助手。拿起电话即可与您的智能家居对话，发出指令并获得响应。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"本教程将指导您把旧的有线电话变成全球最私密的语音助手。拿起电话即可与您的智能家居对话，发出指令并获得响应。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:a})}}]);