"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["1cq"],{v8D(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"microsoft-text-to-speech-tts",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#microsoft-text-to-speech-tts",children:"#"}),"Microsoft Text-to-Speech (TTS)"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Microsoft 文字转语音"}),"（Text-to-speech）集成 使用 ",(0,i.jsx)(s.a,{href:"https://learn.microsoft.com/azure/ai-services/speech-service/text-to-speech",rel:"noopener noreferrer",target:"_blank",children:"Azure AI 语音的文字转语音服务"})," 将文本转换为自然流畅的语音。"]}),`
`,(0,i.jsxs)(s.p,{children:["您可以用它让 Home Assistant 在您的媒体播放器上播报通知和提醒，或将其作为",(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/index.html",children:"语音助手"}),"的文字转语音引擎。"]}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.p,{children:["要使用此集成，您需要一个 Azure 语音（Speech）资源的 API 密钥。语音资源的",(0,i.jsx)(s.strong,{children:"免费（F0）"}),"定价层每月免费提供 500,000 个字符的文字转语音额度。有关当前的限额和价格，请参阅 ",(0,i.jsx)(s.a,{href:"https://azure.microsoft.com/pricing/details/cognitive-services/speech-services/",rel:"noopener noreferrer",target:"_blank",children:"Azure AI 语音定价"}),"。"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["使用您的 Microsoft 账户登录 ",(0,i.jsx)(s.a,{href:"https://portal.azure.com",rel:"noopener noreferrer",target:"_blank",children:"Azure 门户"}),"。如果您还没有 Azure 订阅，请",(0,i.jsx)(s.a,{href:"https://azure.microsoft.com",rel:"noopener noreferrer",target:"_blank",children:"创建一个"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"https://portal.azure.com/#create/Microsoft.CognitiveServicesSpeechServices",rel:"noopener noreferrer",target:"_blank",children:"创建 Azure 语音资源"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["要使用免费层，请将",(0,i.jsx)(s.strong,{children:"定价层"}),"选择为 ",(0,i.jsx)(s.strong,{children:"Free F0"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["记下您为该资源选择的",(0,i.jsx)(s.strong,{children:"区域"}),"。设置过程中需要用到它。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["资源创建完成后，打开它并前往",(0,i.jsx)(s.strong,{children:"资源管理"})," > ",(0,i.jsx)(s.strong,{children:"密钥和终结点"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"复制其中一个密钥。这就是您的 API 密钥。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Microsoft Text-to-Speech (TTS) service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=microsoft",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["转到 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[`在右下角，选择
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=microsoft",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Microsoft Text-to-Speech (TTS)"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"API key"})}),"：您的 Azure 语音资源的密钥。详情请参阅",(0,i.jsx)(s.a,{href:"#prerequisites",children:"前提条件"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Region"})}),"：您的 Azure 语音资源的区域，例如 ",(0,i.jsx)(s.strong,{children:"East US"}),"。它必须与您创建资源时选择的区域一致。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Language"})}),"：语音的默认语言，例如 ",(0,i.jsx)(s.strong,{children:"English (United States)"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Gender"})}),"：语音的性别。选择 ",(0,i.jsx)(s.strong,{children:"Female"})," 或 ",(0,i.jsx)(s.strong,{children:"Male"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Voice"})}),"：不带语言前缀的语音名称，例如 ",(0,i.jsx)(s.code,{children:"JennyNeural"})," 或 ",(0,i.jsx)(s.code,{children:"RyanNeural"}),"。该语音必须适用于所选语言。语音列表请参阅 ",(0,i.jsx)(s.a,{href:"https://learn.microsoft.com/azure/ai-services/speech-service/language-support?tabs=tts",rel:"noopener noreferrer",target:"_blank",children:"Microsoft 语言和语音支持文档"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,i.jsx)(s.p,{children:"要为 Microsoft Text-to-Speech (TTS) 定义选项，请按照以下步骤操作："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["在 Home Assistant 中，前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"如果配置了多个 Microsoft Text-to-Speech (TTS) 实例，请选择要配置的实例。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"在卡片上，选择齿轮图标 [mdi:cog-outline]。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"如果卡片上没有齿轮图标，则该集成不支持此服务的选项。"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.img,{src:"/home-assistant/images/screenshots/service-options.png",alt:'屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标'})}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["编辑选项，然后选择 ",(0,i.jsx)(s.strong,{children:"提交"})," 以保存更改。"]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"这些选项可让您调整语音的音色。更改后，集成会重新加载，并将新设置用于所有新消息。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Speaking rate"})}),"：加快或减慢语速，以百分比表示。范围为 -100 到 100。默认值为 0。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Volume"})}),"：提高或降低语音音量，以百分比表示。范围为 -100 到 100。默认值为 0。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Pitch"})}),"：语音的音调，例如 ",(0,i.jsx)(s.code,{children:"default"}),"、",(0,i.jsx)(s.code,{children:"high"})," 或 ",(0,i.jsx)(s.code,{children:"+10%"}),"。默认值为 ",(0,i.jsx)(s.code,{children:"default"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Pitch contour"})}),"：语音过程中音调的变化，采用 SSML ",(0,i.jsx)(s.code,{children:"contour"})," 格式，例如 ",(0,i.jsx)(s.code,{children:"(0%, -1st) (100%, +10st)"}),"。此设置会覆盖",(0,i.jsx)(s.strong,{children:"音调"}),"设置。详情请参阅 ",(0,i.jsx)(s.a,{href:"https://www.w3.org/TR/speech-synthesis/#pitch_contour",rel:"noopener noreferrer",target:"_blank",children:"W3C SSML 规范"}),"。留空则不更改音调轮廓。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Microsoft 文字转语音"}),"集成提供以下实体。"]}),`
`,(0,i.jsxs)(s.h3,{id:"文字转语音",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#文字转语音",children:"#"}),"文字转语音"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"文字转语音"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：使用您配置中的语言、性别和语音将文本转换为语音。您可以在 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/voice_assistants/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/voice_assistants.svg",alt:"Open Settings > Voice assistants in your Home Assistant instance."})})," 下将其选为语音助手的文字转语音引擎。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"实体 ID"}),"：默认为 ",(0,i.jsx)(s.code,{children:"tts.microsoft_text_to_speech"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"在自动化中使用-microsoft-文字转语音",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在自动化中使用-microsoft-文字转语音",children:"#"}),"在自动化中使用 Microsoft 文字转语音"]}),`
`,(0,i.jsxs)(s.p,{children:["要从自动化或脚本中播放消息，请使用",(0,i.jsxs)(s.a,{href:"/home-assistant/actions/tts.speak/index.html",children:[(0,i.jsx)(s.strong,{children:"朗读"}),"（Speak）"]}),"动作，并选择您的 Microsoft 文字转语音实体作为目标。"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["打开现有的自动化或脚本，或选择",(0,i.jsx)(s.strong,{children:"创建自动化"})," > ",(0,i.jsx)(s.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果您正在设置新的自动化，请在",(0,i.jsx)(s.strong,{children:"当"}),"（When）部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,i.jsxs)(s.li,{children:["在",(0,i.jsx)(s.strong,{children:"那么做"}),"（Then do）部分，选择",(0,i.jsx)(s.strong,{children:"添加动作"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择您要控制的对象。在",(0,i.jsx)(s.strong,{children:"按目标"}),"（By target）下，选择您的 Microsoft 文字转语音实体。"]}),`
`,(0,i.jsxs)(s.li,{children:["在该目标显示的动作中，选择",(0,i.jsx)(s.strong,{children:"朗读"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择要播放消息的",(0,i.jsx)(s.strong,{children:"媒体播放器实体"}),"，并输入",(0,i.jsx)(s.strong,{children:"消息"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["可选：为此消息设置",(0,i.jsx)(s.strong,{children:"语言"}),"和",(0,i.jsx)(s.strong,{children:"选项"}),"。支持的选项请参阅",(0,i.jsx)(s.a,{href:"#options-of-the-speak-action",children:"朗读动作的选项"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择",(0,i.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"朗读动作的 YAML 示例"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: tts.speak"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: tts.microsoft_text_to_speech"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    media_player_entity_id: media_player.living_room"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    message: "There is a person at the front door."'})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"朗读动作的选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#朗读动作的选项",children:"#"}),"朗读动作的选项"]}),`
`,(0,i.jsxs)(s.p,{children:["要为单条消息使用不同的语音，请在",(0,i.jsx)(s.strong,{children:"朗读"}),"动作的",(0,i.jsx)(s.strong,{children:"选项"}),"字段中设置这些选项。如果不设置，集成将使用您配置中的值。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"gender"}),"：语音的性别，",(0,i.jsx)(s.code,{children:"female"})," 或 ",(0,i.jsx)(s.code,{children:"male"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"type"}),"：不带语言前缀的语音名称，例如 ",(0,i.jsx)(s.code,{children:"RyanNeural"}),"。该语音必须适用于消息的语言。"]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"使用不同语言和语音的 YAML 示例"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: tts.speak"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: tts.microsoft_text_to_speech"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    media_player_entity_id: media_player.living_room"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    message: "There is a person at the front door."'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    language: en-gb"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    options:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      gender: male"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      type: RyanNeural"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"您选择的语音必须适用于消息的语言。如果更改了语言，也请选择匹配的语音。"}),`
`,(0,i.jsx)(s.li,{children:"如果您的 API 密钥发生更改，请移除该集成，然后使用新密钥重新添加。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"设置时 API 密钥被拒绝"}),`
`,(0,i.jsxs)(s.h3,{id:"症状api-密钥被拒绝",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状api-密钥被拒绝",children:"#"}),"症状：“API 密钥被拒绝”"]}),`
`,(0,i.jsx)(s.p,{children:"设置集成时，表单显示 API 密钥被拒绝。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["确保您从 Azure 语音资源的",(0,i.jsx)(s.strong,{children:"资源管理"})," > ",(0,i.jsx)(s.strong,{children:"密钥和终结点"}),"中复制了完整的密钥。"]}),`
`,(0,i.jsxs)(s.li,{children:["确保您选择的",(0,i.jsx)(s.strong,{children:"区域"}),"与 Azure 语音资源的区域一致。密钥只能在其资源所在区域使用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"语音合成失败并报错 400"}),`
`,(0,i.jsxs)(s.h3,{id:"症状消息未被朗读日志显示错误-400",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状消息未被朗读日志显示错误-400",children:"#"}),"症状：消息未被朗读，日志显示错误 400"]}),`
`,(0,i.jsx)(s.p,{children:"当 Home Assistant 向 Microsoft 文字转语音服务发送消息时，没有任何播放。日志显示 HTTP 状态码 400（Bad Request）的错误。"}),`
`,(0,i.jsxs)(s.h4,{id:"描述",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,i.jsxs)(s.p,{children:["语音必须适用于消息的语言。如果语音与语言不匹配，服务将无法合成语音并拒绝请求。当您在",(0,i.jsx)(s.strong,{children:"朗读"}),"动作中设置了不同的",(0,i.jsx)(s.strong,{children:"语言"}),"，或通过 ",(0,i.jsx)(s.code,{children:"type"})," 选项设置了不同的语音，而没有同时更改另一个时，就可能出现这种情况。"]}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.a,{href:"https://learn.microsoft.com/azure/ai-services/speech-service/language-support?tabs=tts",rel:"noopener noreferrer",target:"_blank",children:"Microsoft 语言和语音支持文档"}),"中查看您的语言有哪些可用语音。"]}),`
`,(0,i.jsxs)(s.li,{children:[`确保语音与语言匹配：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["如果所有消息都出现此错误，请检查集成的",(0,i.jsx)(s.strong,{children:"语言"}),"和",(0,i.jsx)(s.strong,{children:"语音"}),"。要更改它们，请移除集成并重新添加。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果错误仅出现在某个特定的",(0,i.jsx)(s.strong,{children:"朗读"}),"动作中，请检查该动作的",(0,i.jsx)(s.strong,{children:"语言"}),"和 ",(0,i.jsx)(s.code,{children:"type"})," 选项。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。"}),`
`,(0,i.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(s.strong,{children:"删除"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"设备"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"集线器"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"服务"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["要确认，请选择",(0,i.jsx)(s.strong,{children:"删除"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(s.strong,{children:"移除"}),"或",(0,i.jsx)(s.strong,{children:"保留"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"移除集成后，如果不再需要，您还可以在 Azure 门户中删除该 Azure 语音资源。"})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fmicrosoft.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"选项",text:"选项",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"文字转语音",text:"文字转语音",depth:3},{id:"在自动化中使用-microsoft-文字转语音",text:"在自动化中使用 Microsoft 文字转语音",depth:2},{id:"朗读动作的选项",text:"朗读动作的选项",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"症状api-密钥被拒绝",text:"症状：“API 密钥被拒绝”",depth:3},{id:"解决方法",text:"解决方法",depth:4},{id:"症状消息未被朗读日志显示错误-400",text:"症状：消息未被朗读，日志显示错误 400",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Microsoft Text-to-Speech (TTS)",headingTitle:"Microsoft Text-to-Speech (TTS)",frontmatter:{title:"Microsoft Text-to-Speech (TTS)",ha_release:.57,ha_domain:"microsoft",related:[{docs:"/actions/tts.speak/"},{title:"朗读动作"},{docs:"/voice_control/"},{title:"语音助手"},{url:"https://learn.microsoft.com/azure/ai-services/speech-service/text-to-speech"},{title:"Microsoft Azure 文字转语音文档"}],ha_integration_type:"service",ha_category:["Speech"],ha_iot_class:"Cloud Push",ha_quality_scale:"legacy",ha_config_flow:!0,ha_codeowners:["@mib1185"],ha_platforms:["tts"],description:"有关如何在 Home Assistant 中设置 Microsoft 文字转语音的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何在 Home Assistant 中设置 Microsoft 文字转语音的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:l})}}]);