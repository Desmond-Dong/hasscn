"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["qpe"],{KN(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function d(e){let s={a:"a",abbr:"abbr",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"播放-rtttl-音调",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#播放-rtttl-音调",children:"#"}),"播放 RTTTL 音调"]}),`
`,(0,n.jsxs)(s.p,{children:["通过此动作，您可以使用 ",(0,n.jsx)(s.abbr,{title:"Ring Tone Text Transfer Language",children:"RTTTL"}),"（一种用于编码简单曲调的紧凑文本格式）在 SMLIGHT Ultima 设备的内置蜂鸣器上播放旋律。如果您想进一步了解该格式，请参阅",(0,n.jsx)(s.a,{href:"https://en.wikipedia.org/wiki/Ring_Tone_Text_Transfer_Language",rel:"noopener noreferrer",target:"_blank",children:"铃声文本传输语言"}),"。您可以使用 ",(0,n.jsx)(s.a,{href:"https://1j01.github.io/rtttl.js/",rel:"noopener noreferrer",target:"_blank",children:"RTTTL Player"})," 查找并预览示例音调。"]}),`
`,(0,n.jsx)(s.p,{children:"您可以用它为自动化添加声音通知，例如有人到家时的门铃声，或传感器触发时的警报声。"}),`
`,(0,n.jsxs)(s.p,{children:["如果您的源音调是完整的 RTTTL 字符串，例如 ",(0,n.jsx)(s.code,{children:"Doorbell:d=4,o=5,b=100:e,c"}),"，请按如下方式将其拆分到动作的各个字段中：将 ",(0,n.jsx)(s.code,{children:"duration"})," 设置为 ",(0,n.jsx)(s.code,{children:"4"}),"，",(0,n.jsx)(s.code,{children:"octave"})," 设置为 ",(0,n.jsx)(s.code,{children:"5"}),"，",(0,n.jsx)(s.code,{children:"bpm"})," 设置为 ",(0,n.jsx)(s.code,{children:"100"}),"，并将 ",(0,n.jsx)(s.code,{children:"notes"})," 设置为 ",(0,n.jsx)(s.code,{children:'"e,c"'}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"从用户界面使用此动作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,n.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,n.jsx)(s.p,{children:"要从自动化或脚本中播放音调："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["转到 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["打开现有的自动化或脚本，或者选择",(0,n.jsx)(s.strong,{children:"创建自动化"})," > ",(0,n.jsx)(s.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果您正在设置新的自动化，请在",(0,n.jsx)(s.strong,{children:"当"}),"部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,n.jsxs)(s.li,{children:["在",(0,n.jsx)(s.strong,{children:"然后执行"}),"部分，选择",(0,n.jsx)(s.strong,{children:"添加动作"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在搜索框中搜索并选择 ",(0,n.jsx)(s.strong,{children:"SMLIGHT SLZB: Play RTTTL tone"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"选择要在其上播放音调的 SMLIGHT Ultima 设备。"}),`
`,(0,n.jsxs)(s.li,{children:["将",(0,n.jsx)(s.strong,{children:"音符"}),"字段设置为要播放的音符序列，并设置默认的",(0,n.jsx)(s.strong,{children:"八度"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.em,{children:"可选"}),"：设置",(0,n.jsx)(s.strong,{children:"时值"}),"和 ",(0,n.jsx)(s.strong,{children:"BPM"})," 以控制默认音符长度和节奏。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择",(0,n.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"ui-中的选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ui-中的选项",children:"#"}),"UI 中的选项"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Device"})}),"：要在其上播放音调的 SMLIGHT Ultima 设备。支持的型号包括 SLZB-Ultima3 和 SLZB-Ultima4。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Duration"})}),"（可选）：所有未单独指定时值的音符共用的默认音符时值。有效值为 1、2、4、8、16 和 32。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Octave"})}),"：未单独指定八度的音符使用的默认八度。有效值为 4 到 7。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"BPM"})}),"（可选）：音调的节奏，以每分钟节拍数表示。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Notes"})}),"：RTTTL 格式的音符序列，例如 ",(0,n.jsx)(s.code,{children:"8d,8d#,8e,c6"}),"。前导数字为该音符单独设置时值。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"在-yaml-中使用此动作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,n.jsxs)(s.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["在 YAML 中，此动作写作 ",(0,n.jsx)(s.code,{children:"smlight.play_rtttl"}),"。一个基本示例如下："]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: smlight.play_rtttl"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    device_id: 1234567890abcdef1234567890abcdef"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    octave: 5"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    notes: "8e,c"'})})]})})}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"这会在具有给定 ID 的 SMLIGHT Ultima 设备上播放一段简短的双音符音调。"}),`
`,(0,n.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"device_id"})}),"（",(0,n.jsx)(s.code,{children:"string"}),"，必需）：要在其上播放音调的 SMLIGHT Ultima 设备的 ID。支持的型号包括 SLZB-Ultima3 和 SLZB-Ultima4。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"duration"})}),"（",(0,n.jsx)(s.code,{children:"integer"}),"，可选，默认 ",(0,n.jsx)(s.code,{children:"4"}),"）：应用于所有未单独指定时值的音符的默认音符时值。有效值为 ",(0,n.jsx)(s.code,{children:"1"}),"、",(0,n.jsx)(s.code,{children:"2"}),"、",(0,n.jsx)(s.code,{children:"4"}),"、",(0,n.jsx)(s.code,{children:"8"}),"、",(0,n.jsx)(s.code,{children:"16"})," 和 ",(0,n.jsx)(s.code,{children:"32"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"octave"})}),"（",(0,n.jsx)(s.code,{children:"integer"}),"，必需）：未单独指定八度的音符使用的默认八度。有效值为 ",(0,n.jsx)(s.code,{children:"4"})," 到 ",(0,n.jsx)(s.code,{children:"7"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"bpm"})}),"（",(0,n.jsx)(s.code,{children:"integer"}),"，可选，默认 ",(0,n.jsx)(s.code,{children:"63"}),"）：音调的节奏，以每分钟节拍数表示。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"notes"})}),"（",(0,n.jsx)(s.code,{children:"string"}),"，必需）：RTTTL 格式的音符序列，例如 ",(0,n.jsx)(s.code,{children:"8d,8d#,8e,c6"}),"。前导数字为单个音符设置时值，因此 ",(0,n.jsx)(s.code,{children:"8d"})," 表示一个八分音符。没有前导数字的音符使用 ",(0,n.jsx)(s.code,{children:"duration"})," 中设置的值。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"了解更多",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#了解更多",children:"#"}),"了解更多"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"只有 SMLIGHT Ultima 设备（例如 SLZB-Ultima3 和 SLZB-Ultima4）具有内置蜂鸣器。此动作对其他 SLZB 型号无效。"}),`
`,(0,n.jsxs)(s.li,{children:["您可以在自动化中使用 RTTTL 音调之前，通过 ",(0,n.jsx)(s.a,{href:"https://1j01.github.io/rtttl.js/",rel:"noopener noreferrer",target:"_blank",children:"RTTTL Player"})," 进行预览。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"亲自试一试",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自试一试",children:"#"}),"亲自试一试"]}),`
`,(0,n.jsxs)(s.p,{children:["准备好测试了吗？打开 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，搜索此动作，填写各字段，然后选择 ",(0,n.jsx)(s.strong,{children:"执行动作"}),"。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。"]}),`
`,(0,n.jsxs)(s.h2,{id:"更多示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,n.jsx)(s.p,{children:"此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。"}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(s.kbd,{children:"Cmd"}),"+",(0,n.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(s.h3,{id:"自动化前门打开时播放门铃声",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化前门打开时播放门铃声",children:"#"}),"自动化：前门打开时播放门铃声"]}),`
`,(0,n.jsx)(s.p,{children:"当前门传感器检测到门打开时，播放叮咚门铃声。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"触发器"}),"：状态改变：前门传感器变为 ",(0,n.jsx)(s.em,{children:"on"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"动作"}),`：SMLIGHT SLZB: Play RTTTL tone
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"设备"}),"：SLZB-Ultima3"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"八度"}),"：5"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"BPM"}),"：100"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"音符"}),"：",(0,n.jsx)(s.code,{children:"8e,c"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"开门时门铃响铃的 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Play chime when front door opens"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.front_door"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: smlight.play_rtttl"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        device_id: 1234567890abcdef1234567890abcdef"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        duration: 4"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        octave: 5"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        bpm: 100"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        notes: "8e,c"'})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"仍然卡住了",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,n.jsxs)(s.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,n.jsx)(s.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,n.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,n.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,n.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(d,{...e})}):d(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fsmlight.play_rtttl.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"ui-中的选项",text:"UI 中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"了解更多",text:"了解更多",depth:2},{id:"亲自试一试",text:"亲自试一试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化前门打开时播放门铃声",text:"自动化：前门打开时播放门铃声",depth:3},{id:"仍然卡住了",text:"仍然卡住了？",depth:2}],title:"播放 RTTTL 音调",headingTitle:"播放 RTTTL 音调",frontmatter:{title:"播放 RTTTL 音调",action:"smlight.play_rtttl",domain:"smlight",description:"在 SMLIGHT Ultima 设备的内置蜂鸣器上播放铃声文本传输语言（RTTTL）音调。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",since:2026.6,search:!1},description:"在 SMLIGHT Ultima 设备的内置蜂鸣器上播放铃声文本传输语言（RTTTL）音调。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);