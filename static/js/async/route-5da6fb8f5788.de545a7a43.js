"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["oyo"],{ygG(e,s,t){t.N(s);var i=t.r("X1"),n=t.r("l"),r=t.r("A");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"croma-红外",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#croma-红外",children:"#"}),"Croma 红外"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Croma Infrared"})," integration lets you control a Croma Google TV using any infrared emitter previously configured in Home Assistant. Croma TVs are sold in India by Croma, the Tata Group electronics retailer."]}),`
`,(0,i.jsx)(s.p,{children:"Use case: Home Assistant can turn the TV off at bedtime, pause it when someone rings the doorbell, or open YouTube, Netflix, or Prime Video as part of a scene, without needing the TV on your network."}),`
`,(0,i.jsx)(s.p,{children:"Because infrared is one-way, the integration cannot read the TV's state. It uses assumed states: it remembers the last command it sent and restores that state after a restart."}),`
`,(0,i.jsxs)(s.h2,{id:"supported-devices",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#supported-devices",children:"#"}),"Supported devices"]}),`
`,(0,i.jsx)(s.p,{children:"The integration was verified with the following TV, using the Google TV remote shipped with it:"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Croma 43-inch 4K UHD QLED Google TV, 2026 model (CREL043UGQ024652)"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"Croma ships the same remote with its other 2026 Google TV models, so they are likely to work too."}),`
`,(0,i.jsxs)(s.p,{children:["If your TV does not respond, or you want another Croma remote supported, ",(0,i.jsx)(s.a,{href:"https://github.com/home-assistant/core/issues",rel:"noopener noreferrer",target:"_blank",children:"open an issue"})," and include IR signals captured from your remote."]}),`
`,(0,i.jsxs)(s.h2,{id:"prerequisites",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#prerequisites",children:"#"}),"Prerequisites"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成需要一个已在 Home Assistant 中设置完成、并提供 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/infrared/index.html",children:"红外"})," 实体 的红外遥控适配器（代理）。有关可以使用的遥控适配器，请参阅 ",(0,i.jsx)(s.a,{href:"/home-assistant/connectivity/infrared/index.html#infrared-remote-adapters",children:"红外遥控适配器"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"For example, you can use an ESPHome device with an IR LED pointed at your TV."}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Croma 红外 device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=croma_infrared",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=croma_infrared",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Croma 红外"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Infrared emitter"})}),"：The infrared emitter entity used to send commands to the TV. This must be an entity provided by a hardware integration, such as ESPHome, that has already been set up with an infrared emitter."]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"reconfiguring-the-integration",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#reconfiguring-the-integration",children:"#"}),"Reconfiguring the integration"]}),`
`,(0,i.jsx)(s.p,{children:"If you replace your infrared emitter, you can switch the TV to the new one without removing and re-adding the integration."}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["Go to ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"."]}),`
`,(0,i.jsxs)(s.li,{children:["Find the ",(0,i.jsx)(s.strong,{children:"Croma Infrared"})," integration and select it."]}),`
`,(0,i.jsxs)(s.li,{children:["Next to the TV, select the three dots [mdi:dots-vertical] menu and choose ",(0,i.jsx)(s.strong,{children:"Reconfigure"}),"."]}),`
`,(0,i.jsxs)(s.li,{children:["Select the infrared emitter you want to use, then select ",(0,i.jsx)(s.strong,{children:"Submit"}),"."]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"As during setup, an infrared emitter can only be used for one Croma TV."}),`
`,(0,i.jsxs)(s.h2,{id:"supported-functionality",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#supported-functionality",children:"#"}),"Supported functionality"]}),`
`,(0,i.jsxs)(s.p,{children:["The ",(0,i.jsx)(s.strong,{children:"Croma Infrared"})," integration provides the following entity."]}),`
`,(0,i.jsxs)(s.h3,{id:"media-player",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#media-player",children:"#"}),"Media player"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Croma TV"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Description"}),": Represents the TV and lets you control it over infrared."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Supported features"}),": Turn on, turn off, volume up, volume down, mute, play, pause, stop, and select source."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Sources"}),": YouTube, Netflix, Prime Video, and Live TV. Selecting a source sends the matching app key from the remote, which opens that app on the TV."]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"croma-infrared-automation-examples",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#croma-infrared-automation-examples",children:"#"}),"Croma Infrared automation examples"]}),`
`,(0,i.jsx)(s.p,{children:`You can use the TV in automations like any other media player.
Here are a few ideas to get you started.`}),`
`,(0,i.jsx)(r.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(s.kbd,{children:"Cmd"}),"+",(0,i.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(s.h3,{id:"automation-turning-off-the-tv-at-bedtime",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#automation-turning-off-the-tv-at-bedtime",children:"#"}),"Automation: Turning off the TV at bedtime"]}),`
`,(0,i.jsx)(s.p,{children:"If the TV is still on late at night, turn it off."}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Trigger"}),": Time: 23:30"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Condition"}),": State: Croma TV is on"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Action"}),`: Turn off media player
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Target"}),": Croma TV (",(0,i.jsx)(s.code,{children:"media_player.croma_tv"}),")"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"睡前关闭电视的 YAML 示例"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Turn off the TV at bedtime"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "23:30:00"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: state"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: media_player.croma_tv"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      state: "on"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: media_player.turn_off"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: media_player.croma_tv"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"automation-pausing-the-tv-when-the-doorbell-rings",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#automation-pausing-the-tv-when-the-doorbell-rings",children:"#"}),"Automation: Pausing the TV when the doorbell rings"]}),`
`,(0,i.jsx)(s.p,{children:"When someone presses the doorbell, pause what is playing so you don't miss anything."}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Trigger"}),": State: Doorbell (",(0,i.jsx)(s.code,{children:"binary_sensor.doorbell"}),") changes to on"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Action"}),`: Pause media
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Target"}),": Croma TV (",(0,i.jsx)(s.code,{children:"media_player.croma_tv"}),")"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"门铃响时暂停电视的 YAML 示例"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Pause the TV when the doorbell rings"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.doorbell"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: media_player.media_pause"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: media_player.croma_tv"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"data-updates",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#data-updates",children:"#"}),"Data updates"]}),`
`,(0,i.jsx)(s.p,{children:"The integration does not poll the TV. After sending a command, it updates the media player entity to reflect the expected result."}),`
`,(0,i.jsxs)(s.h2,{id:"known-limitations",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#known-limitations",children:"#"}),"Known limitations"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Home Assistant cannot read the actual state of the TV, such as whether it is on or what the current volume is."}),`
`,(0,i.jsx)(s.li,{children:"The TV has a single power key that switches between on and off. Turning the TV on and turning it off both send that key, so if the TV and Home Assistant disagree, the command does the opposite of what you asked for."}),`
`,(0,i.jsx)(s.li,{children:"The mute key also switches between muted and unmuted, with the same effect when the states disagree."}),`
`,(0,i.jsx)(s.li,{children:"Presses on the physical remote are not tracked. Using the remote directly leaves the media player showing whatever state Home Assistant last set."}),`
`,(0,i.jsx)(s.li,{children:"Volume control is step-based only. You cannot set an absolute volume level."}),`
`,(0,i.jsx)(s.li,{children:"Sources are apps opened by the remote's app keys. The TV's HDMI inputs cannot be selected directly, because the remote only has a key that opens the input menu."}),`
`,(0,i.jsx)(s.li,{children:"Mute and the current source are not restored after a restart."}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"troubleshooting",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#troubleshooting",children:"#"}),"Troubleshooting"]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"电视不响应命令"}),`
`,(0,i.jsxs)(s.h3,{id:"symptom-commands-from-home-assistant-have-no-effect-on-the-tv",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#symptom-commands-from-home-assistant-have-no-effect-on-the-tv",children:"#"}),"Symptom: Commands from Home Assistant have no effect on the TV"]}),`
`,(0,i.jsx)(s.p,{children:"You use the media player in Home Assistant, but the TV does not react."}),`
`,(0,i.jsxs)(s.h4,{id:"description",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#description",children:"#"}),"Description"]}),`
`,(0,i.jsx)(s.p,{children:"The infrared signal does not reach the TV. Infrared needs a clear line of sight between the emitter and the TV's IR window, which is usually at the bottom edge of the screen."}),`
`,(0,i.jsxs)(s.h4,{id:"resolution",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#resolution",children:"#"}),"Resolution"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"Make sure the emitter points at the TV and nothing blocks the path."}),`
`,(0,i.jsx)(s.li,{children:"Move the emitter closer to the TV and try again."}),`
`,(0,i.jsx)(s.li,{children:"Check that the infrared emitter entity is available in Home Assistant."}),`
`,(0,i.jsx)(s.li,{children:"Press a key on the physical remote to check that the TV accepts infrared commands. The standby light on the TV usually blinks when it receives a command."}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"Home Assistant 中的电视状态不正确"}),`
`,(0,i.jsxs)(s.h3,{id:"symptom-home-assistant-shows-the-tv-as-on-while-it-is-off-or-the-other-way-around",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#symptom-home-assistant-shows-the-tv-as-on-while-it-is-off-or-the-other-way-around",children:"#"}),"Symptom: Home Assistant shows the TV as on while it is off, or the other way around"]}),`
`,(0,i.jsxs)(s.h4,{id:"description-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#description-1",children:"#"}),"Description"]}),`
`,(0,i.jsx)(s.p,{children:"The integration uses assumed state. Using the physical remote, or a command that did not reach the TV, makes the TV and Home Assistant disagree."}),`
`,(0,i.jsxs)(s.h4,{id:"resolution-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#resolution-1",children:"#"}),"Resolution"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"Repeat the command that matches what Home Assistant shows. For example, if Home Assistant shows the TV as on but the TV is off, turn the media player on. The power key turns the TV on, and both agree again."}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"removing-the-integration",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#removing-the-integration",children:"#"}),"Removing the integration"]}),`
`,(0,i.jsx)(s.p,{children:"This integration follows standard integration removal."}),`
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
`]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(a,{...e})}):a(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fcroma_infrared.md"]={toc:[{id:"supported-devices",text:"Supported devices",depth:2},{id:"prerequisites",text:"Prerequisites",depth:2},{id:"配置",text:"配置",depth:2},{id:"reconfiguring-the-integration",text:"Reconfiguring the integration",depth:2},{id:"supported-functionality",text:"Supported functionality",depth:2},{id:"media-player",text:"Media player",depth:3},{id:"croma-infrared-automation-examples",text:"Croma Infrared automation examples",depth:2},{id:"automation-turning-off-the-tv-at-bedtime",text:"Automation: Turning off the TV at bedtime",depth:3},{id:"automation-pausing-the-tv-when-the-doorbell-rings",text:"Automation: Pausing the TV when the doorbell rings",depth:3},{id:"data-updates",text:"Data updates",depth:2},{id:"known-limitations",text:"Known limitations",depth:2},{id:"troubleshooting",text:"Troubleshooting",depth:2},{id:"symptom-commands-from-home-assistant-have-no-effect-on-the-tv",text:"Symptom: Commands from Home Assistant have no effect on the TV",depth:3},{id:"description",text:"Description",depth:4},{id:"resolution",text:"Resolution",depth:4},{id:"symptom-home-assistant-shows-the-tv-as-on-while-it-is-off-or-the-other-way-around",text:"Symptom: Home Assistant shows the TV as on while it is off, or the other way around",depth:3},{id:"description-1",text:"Description",depth:4},{id:"resolution-1",text:"Resolution",depth:4},{id:"removing-the-integration",text:"Removing the integration",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Croma 红外",headingTitle:"Croma 红外",frontmatter:{title:"Croma 红外",ha_categories:["media_entertainment.tv_streaming"],ha_release:2026.12,ha_iot_class:"Assumed State",ha_codeowners:["@Dr-Blank"],ha_domain:"croma_infrared",ha_config_flow:!0,ha_platforms:["diagnostics","media_player"],ha_integration_type:"device",ha_quality_scale:"platinum",ha_category:["TV & streaming"],description:"使用红外发射器控制 Croma 电视的集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"使用红外发射器控制 Croma 电视的集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},t.d(s,{},{default:o})}}]);