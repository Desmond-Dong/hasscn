"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["6x"],{x6(e,t,s){s.N(t);var r=s.r("X1"),n=s.r("l");function a(e){let t={a:"a",blockquote:"blockquote",br:"br",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.h1,{id:"0103节日快乐服务调用starlinegeonet-nz-和-proxmox",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#0103节日快乐服务调用starlinegeonet-nz-和-proxmox",children:"#"}),"0.103：节日快乐、服务调用、StarLine、GeoNet NZ 和 Proxmox"]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.a,{href:"/home-assistant/integrations/#version/0.103",children:(0,r.jsx)(t.img,{src:"/home-assistant/images/blog/2019-12-0.103/components.png",style:{border:"0",boxShadow:"none"}})})}),`
`,(0,r.jsx)(t.p,{children:"它来了！Home Assistant 0.103 发布了，这是今年的最后一个大版本。在今年的最后阶段，我们专注于清理工作。这个版本包含了许多仍在进行中的内容（例如，由于 Hacktoberfest），以及大量的错误修复；主要是帮助提升 Home Assistant 稳定性和使用体验的内容。"}),`
`,(0,r.jsx)(t.p,{children:`祝大家节日快乐！一如既往，我们在年末会跳过一个发布周期，因此这是 2019 年的最后一个大版本。这让我们所有人都有时间与家人共度假期。
2020 年的第一个版本将于 1 月 15 日发布。`}),`
`,(0,r.jsxs)(t.p,{children:["此外，我们想借此机会感谢所有的贡献者，无论贡献大小；无论是代码、文档、问题报告、测试，还是我们",(0,r.jsx)(t.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"论坛"}),"和",(0,r.jsx)(t.a,{href:"https://www.home-assistant.io/join-chat",rel:"noopener noreferrer",target:"_blank",children:"聊天"}),`中的支持者。
我们向你们致敬并表示感谢，祝愿你们在新的一年里一切顺利，我们即将迈入 2020 年！❤️`]}),`
`,(0,r.jsx)(t.p,{children:"干杯！"}),`
`,(0,r.jsxs)(t.h2,{id:"服务已迁移至各自集成的命名空间",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#服务已迁移至各自集成的命名空间",children:"#"}),"服务已迁移至各自集成的命名空间"]}),`
`,(0,r.jsx)(t.p,{children:`在 0.103 中，我们对服务名称进行了大规模清理。我们意识到这会影响许多用户；因此，我们确保所有这些更改都包含在这个版本中。
这一更改由 [@raman325] 推动，他出色地赶在 0.103 之前完成了这项工作。`}),`
`,(0,r.jsxs)(t.p,{children:[`过去，有些服务被放在其他域中，这并不总是如此，因此造成了不一致。
例如，向 Todoist 添加项目的服务实际上是 `,(0,r.jsx)(t.code,{children:"calendar"})," 域下的一个服务调用：",(0,r.jsx)(t.code,{children:"calendar.todoist_new_task"}),"。"]}),`
`,(0,r.jsxs)(t.p,{children:["在这个版本中，所有放置位置不正确的服务都被移到了各自集成的域中。因此，上面 ",(0,r.jsx)(t.code,{children:"calendar.todoist_new_task"})," 的例子已被重命名为 ",(0,r.jsx)(t.code,{children:"todoist.new_task"}),"。"]}),`
`,(0,r.jsxs)(t.p,{children:["我们希望这能为服务的使用带来更流畅的体验，无论是现在还是将来。有关新旧服务名称的完整列表，发布说明中",(0,r.jsx)(t.a,{href:"#updated-service-names",children:"下方"}),"添加了一个表格。"]}),`
`,(0,r.jsxs)(t.h2,{id:"迁移-python-包的导入",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#迁移-python-包的导入",children:"#"}),"迁移 Python 包的导入"]}),`
`,(0,r.jsx)(t.p,{children:"在内部，Home Assistant 使用了大量 Python 包，我们的集成也在使用它们。在过去几周里，所有这些导入发生的位置发生了变化。这不会直接影响你的系统，主要是内部清理。"}),`
`,(0,r.jsxs)(t.p,{children:["特别感谢以下贡献者，他们在过去几周共同完成了",(0,r.jsx)(t.strong,{children:"数百"}),"次贡献来帮助我们："]}),`
`,(0,r.jsxs)(t.p,{children:["[@Bouni], ",(0,r.jsx)(t.a,{href:"https://github.com/briglx",rel:"noopener noreferrer",target:"_blank",children:"@briglx"}),", ",(0,r.jsx)(t.a,{href:"https://github.com/djpremier",rel:"noopener noreferrer",target:"_blank",children:"@djpremier"}),", [@exxamalte], ",(0,r.jsx)(t.a,{href:"https://github.com/javicalle",rel:"noopener noreferrer",target:"_blank",children:"@javicalle"}),", ",(0,r.jsx)(t.a,{href:"https://github.com/Michsior14",rel:"noopener noreferrer",target:"_blank",children:"@Michsior14"}),`,
[@Misiu], `,(0,r.jsx)(t.a,{href:"https://github.com/mnigbur",rel:"noopener noreferrer",target:"_blank",children:"@mnigbur"}),", [@Quentame], ",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"}),", ",(0,r.jsx)(t.a,{href:"https://github.com/thaohtp",rel:"noopener noreferrer",target:"_blank",children:"@thaohtp"}),", [@tulindo]"]}),`
`,(0,r.jsx)(t.p,{children:"非常感谢！"}),`
`,(0,r.jsxs)(t.h2,{id:"python-36-支持已被弃用",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#python-36-支持已被弃用",children:"#"}),"Python 3.6 支持已被弃用"]}),`
`,(0,r.jsx)(t.p,{children:"自 0.101 版本以来，对 Python 3.6 的支持已被弃用。我们目前正在开发 Python 3.8 支持，预计很快就会推出。"}),`
`,(0,r.jsx)(t.p,{children:"因此，这个版本是最后一个支持 Python 3.6 的版本。"}),`
`,(0,r.jsx)(t.p,{children:"如果你还没有将系统升级到 Python 3.7，建议尽快升级，以确保将来能够继续使用 Home Assistant。"}),`
`,(0,r.jsx)(t.p,{children:"如果你使用的是 Docker 或 Hass.io，则无需担心这一点，因为我们为你提供了匹配且可正常工作的 Python 版本。"}),`
`,(0,r.jsxs)(t.h2,{id:"frenck-加入-nabu-casa",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#frenck-加入-nabu-casa",children:"#"}),"Frenck 加入 Nabu Casa"]}),`
`,(0,r.jsxs)(t.p,{children:["正如在 ",(0,r.jsx)(t.a,{href:"https://www.home-assistant.io/blog/2019/11/22/state-of-the-union/",rel:"noopener noreferrer",target:"_blank",children:"State of the Union 2019"})," 中宣布的那样，Frenck 已加入 Nabu Casa。"]}),`
`,(0,r.jsxs)(t.blockquote,{className:"twitter-tweet",children:[(0,r.jsxs)(t.p,{lang:"en",dir:"ltr",children:["Today marks the first day of my full time open-source adventure! 🥳 Heading into my office this morning, full of energy and lots thankfulness for this opportunity! I feel blessed to be able to work on ",(0,r.jsx)(t.a,{href:"https://twitter.com/home_assistant?ref_src=twsrc%5Etfw",rel:"noopener noreferrer",target:"_blank",children:"@home_assistant"})," for ",(0,r.jsx)(t.a,{href:"https://twitter.com/NabuCasa?ref_src=twsrc%5Etfw",rel:"noopener noreferrer",target:"_blank",children:"@NabuCasa"})," 🙏 ",(0,r.jsx)(t.a,{href:"https://t.co/mjkMYeCNaz",rel:"noopener noreferrer",target:"_blank",children:"pic.twitter.com/mjkMYeCNaz"})]}),"— Franck Nijhof (@Frenck) ",(0,r.jsx)(t.a,{href:"https://twitter.com/Frenck/status/1201411126224998400?ref_src=twsrc%5Etfw",rel:"noopener noreferrer",target:"_blank",children:"December 2, 2019"}),`
`]}),`
`,(0,r.jsxs)(t.h2,{id:"前端",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前端",children:"#"}),"前端"]}),`
`,(0,r.jsx)(t.p,{children:"我们为自动化编辑器投入了一些关爱和关注，修复了一些错误并添加了一些实用的功能。"}),`
`,(0,r.jsxs)(t.h3,{id:"自然语言改进",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自然语言改进",children:"#"}),"自然语言改进"]}),`
`,(0,r.jsx)(t.p,{children:"我们为使用自然语言创建的自动化添加了区域支持，并且当你提到名称时，我们会尝试为你选择正确的区域或设备。"}),`
`,(0,r.jsxs)(t.p,{children:[`所以你现在可以说："打开客厅的灯"，它会把客厅所有的灯具设备添加到自动化中。
点击 `,(0,r.jsx)(t.code,{children:"Choose individual devices"}),"，你可以添加或移除设备。"]}),`
`,(0,r.jsxs)(t.p,{className:"img",children:[`
`,(0,r.jsx)(t.img,{src:"/home-assistant/images/blog/2019-12-0.103/natural-language-area.png",alt:"Screenshot of the result of the above query"}),`
上述查询结果的截图。
`]}),`
`,(0,r.jsxs)(t.h3,{id:"yaml-支持",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-支持",children:"#"}),"YAML 支持"]}),`
`,(0,r.jsx)(t.p,{children:`你现在可以将每个单独的触发器、条件或动作编辑为 YAML。
这使得即使在自动化编辑器中也能创建非常复杂的自动化，并允许你快速复制自动化的一部分。`}),`
`,(0,r.jsxs)(t.p,{className:"img",children:[`
`,(0,r.jsx)(t.img,{src:"/home-assistant/images/blog/2019-12-0.103/automation-yaml.png",alt:"Screenshot of the automation YAML editor"}),`
自动化 YAML 编辑器的截图。
`]}),`
`,(0,r.jsxs)(t.h3,{id:"重新排列动作",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新排列动作",children:"#"}),"重新排列动作"]}),`
`,(0,r.jsx)(t.p,{children:`我们还添加了重新排列动作的功能，这样当你想在 2 个服务调用之间添加延迟时，就不必从头开始。
说到服务调用动作，它现在有一个实体选择器，帮助你搜索正确的实体。`}),`
`,(0,r.jsxs)(t.p,{className:"img",children:[`
`,(0,r.jsx)(t.img,{src:"/home-assistant/images/blog/2019-12-0.103/automation-actions.png",alt:"Screenshot of automation actions"}),`
自动化动作的截图。
`]}),`
`,(0,r.jsxs)(t.h2,{id:"其他新闻",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他新闻",children:"#"}),"其他新闻"]}),`
`,(0,r.jsxs)(t.blockquote,{className:"twitter-tweet",children:[(0,r.jsxs)(t.p,{lang:"en",dir:"ltr",children:["Looking for a present for the holidays? T-shirts with our rainbow logo are now available in our online store. 🌈",(0,r.jsx)(t.br,{}),(0,r.jsx)(t.br,{}),"EU: ",(0,r.jsx)(t.a,{href:"https://t.co/KiTDuOFgG2",rel:"noopener noreferrer",target:"_blank",children:"https://t.co/KiTDuOFgG2"}),(0,r.jsx)(t.br,{}),"US: ",(0,r.jsx)(t.a,{href:"https://t.co/OdtILXBoDh",rel:"noopener noreferrer",target:"_blank",children:"https://t.co/OdtILXBoDh"})," ",(0,r.jsx)(t.a,{href:"https://t.co/BG5mDWhwYN",rel:"noopener noreferrer",target:"_blank",children:"pic.twitter.com/BG5mDWhwYN"})]}),"— Home Assistant (@home_assistant) ",(0,r.jsx)(t.a,{href:"https://twitter.com/home_assistant/status/1202652848703574018?ref_src=twsrc%5Etfw",rel:"noopener noreferrer",target:"_blank",children:"December 5, 2019"}),`
`]}),`
`,(0,r.jsxs)(t.blockquote,{className:"twitter-tweet",children:[(0,r.jsxs)(t.p,{lang:"en",dir:"ltr",children:[".",(0,r.jsx)(t.a,{href:"https://twitter.com/home_assistant?ref_src=twsrc%5Etfw",rel:"noopener noreferrer",target:"_blank",children:"@home_assistant"})," for iOS version 2019.1/2.0 is now (finally) available in an App Store near you! Also releasing today: beautiful new documentation for the app! Check it out at ",(0,r.jsx)(t.a,{href:"https://t.co/4RhY8tOand",rel:"noopener noreferrer",target:"_blank",children:"https://t.co/4RhY8tOand"}),". ",(0,r.jsx)(t.a,{href:"https://t.co/YkuhhdRjwu",rel:"noopener noreferrer",target:"_blank",children:"pic.twitter.com/YkuhhdRjwu"})]}),"— Robbie Trencheny (@Robbie) ",(0,r.jsx)(t.a,{href:"https://twitter.com/Robbie/status/1199350406809305088?ref_src=twsrc%5Etfw",rel:"noopener noreferrer",target:"_blank",children:"November 26, 2019"}),`
`]}),`
`,(0,r.jsxs)(t.blockquote,{className:"twitter-tweet",children:[(0,r.jsxs)(t.p,{lang:"en",dir:"ltr",children:["Home Assistant: Controlling Addressable LEDs like any other light! (WLED integration) ",(0,r.jsx)(t.a,{href:"https://t.co/bJJMkZbdn9",rel:"noopener noreferrer",target:"_blank",children:"https://t.co/bJJMkZbdn9"})," ",(0,r.jsx)(t.a,{href:"https://twitter.com/home_assistant?ref_src=twsrc%5Etfw",rel:"noopener noreferrer",target:"_blank",children:"@home_assistant"})," ",(0,r.jsx)(t.a,{href:"https://twitter.com/Frenck?ref_src=twsrc%5Etfw",rel:"noopener noreferrer",target:"_blank",children:"@Frenck"})," ",(0,r.jsx)(t.a,{href:"https://twitter.com/hashtag/homeassistant?src=hash&ref_src=twsrc%5Etfw",rel:"noopener noreferrer",target:"_blank",children:"#homeassistant"})," ",(0,r.jsx)(t.a,{href:"https://twitter.com/hashtag/wled?src=hash&ref_src=twsrc%5Etfw",rel:"noopener noreferrer",target:"_blank",children:"#wled"})," ",(0,r.jsx)(t.a,{href:"https://twitter.com/hashtag/ws2812b?src=hash&ref_src=twsrc%5Etfw",rel:"noopener noreferrer",target:"_blank",children:"#ws2812b"})," ",(0,r.jsx)(t.a,{href:"https://twitter.com/hashtag/tutorial?src=hash&ref_src=twsrc%5Etfw",rel:"noopener noreferrer",target:"_blank",children:"#tutorial"})," ",(0,r.jsx)(t.a,{href:"https://twitter.com/hashtag/howto?src=hash&ref_src=twsrc%5Etfw",rel:"noopener noreferrer",target:"_blank",children:"#howto"})]}),"— Intermit.Tech (@IntermitTech) ",(0,r.jsx)(t.a,{href:"https://twitter.com/IntermitTech/status/1198936195948011521?ref_src=twsrc%5Etfw",rel:"noopener noreferrer",target:"_blank",children:"November 25, 2019"}),`
`]}),`
`,(0,r.jsxs)(t.h2,{id:"新集成",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#新集成",children:"#"}),"新集成"]}),`
`,(0,r.jsx)(t.p,{children:"此版本添加了以下集成："}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:"Add support for Hisense AEH-W4A1 wifi module (AC remote control) ([@bannhead] - [#28641]) ([hisense_aehw4a1 docs]) (new-integration)"}),`
`,(0,r.jsx)(t.li,{children:"GeoNet NZ Volcanic Alert Level sensor ([@exxamalte] - [#26901]) ([geonetnz_volcano docs]) (new-integration)"}),`
`,(0,r.jsx)(t.li,{children:"Add component VersaSense ([@flamm3blemuff1n] - [#24619]) ([versasense docs]) (new-integration)"}),`
`,(0,r.jsx)(t.li,{children:"Add Proxmox VE integration ([@K4ds3] - [#27315]) ([proxmoxve docs]) (new-integration)"}),`
`,(0,r.jsxs)(t.li,{children:["Add flume support (",(0,r.jsx)(t.a,{href:"https://github.com/ChrisMandich",rel:"noopener noreferrer",target:"_blank",children:"@ChrisMandich"})," - [#27235]) (",(0,r.jsx)(t.a,{href:"/integrations/flume/",children:"flume docs"}),") (new-integration)"]}),`
`,(0,r.jsx)(t.li,{children:"StarLine integration ([@Anonym-tsk] - [#27197]) ([starline docs]) (new-integration)"}),`
`,(0,r.jsxs)(t.li,{children:["Add intent integration to expose intent handle API (",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - [#29124]) ([conversation docs]) (new-integration)"]}),`
`,(0,r.jsxs)(t.li,{children:["Dsmr reader (",(0,r.jsx)(t.a,{href:"https://github.com/depl0y",rel:"noopener noreferrer",target:"_blank",children:"@depl0y"})," - [#28701]) (",(0,r.jsx)(t.a,{href:"/integrations/dsmr_reader/",children:"dsmr_reader docs"}),") ([fleetgo docs]) ([openhardwaremonitor docs]) (new-integration)"]}),`
`,(0,r.jsx)(t.li,{children:"Add ATEN PE component for ATEN eco PDUs ([@mtdcr] - [#27960]) ([aten_pe docs]) (new-integration)"}),`
`]}),`
`,(0,r.jsxs)(t.h2,{id:"新平台",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#新平台",children:"#"}),"新平台"]}),`
`,(0,r.jsx)(t.p,{children:"以下平台已添加到现有集成中："}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:["Add support for SimpliSafe locks (",(0,r.jsx)(t.a,{href:"https://github.com/bachya",rel:"noopener noreferrer",target:"_blank",children:"@bachya"})," - [#28672]) (",(0,r.jsx)(t.a,{href:"/integrations/simplisafe/",children:"simplisafe docs"}),") (new-platform)"]}),`
`,(0,r.jsx)(t.li,{children:"Add fan support to lutron_caseta ([@djj211] - [#29033]) ([lutron_caseta docs]) (new-platform)"}),`
`,(0,r.jsx)(t.li,{children:"Add support for Somfy Camera Shutter ([@tetienne] - [#29057]) ([somfy docs]) (new-platform)"}),`
`,(0,r.jsx)(t.li,{children:"Add Huawei LTE binary sensor support, mobile connection sensor ([@scop] - [#28226]) ([huawei_lte docs]) (new-platform)"}),`
`,(0,r.jsx)(t.li,{children:"Broadlink remote ([@felipediel] - [#26528]) ([broadlink docs]) (new-platform)"}),`
`]}),`
`,(0,r.jsxs)(t.h2,{id:"不向后兼容的更改",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不向后兼容的更改",children:"#"}),"不向后兼容的更改"]}),`
`,(0,r.jsxs)(t.p,{children:["如果你是现有用户，请确保在升级",(0,r.jsx)(t.strong,{children:"之前"}),`阅读本节，
这有助于你了解这些更改，并避免在升级过程中出现问题。`]}),`
`,(0,r.jsxs)(t.h3,{id:"更新的服务名称",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新的服务名称",children:"#"}),"更新的服务名称"]}),`
`,(0,r.jsx)(t.p,{children:"Home Assistant 中使用的所有服务都已迁移到其集成的命名空间。"}),`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"下面的列表显示了已迁移到各自集成的服务调用和平台"})," - [@raman325]"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:"Local File"}),": ",(0,r.jsx)(t.code,{children:"camera.local_file_update_file_path"})," -> ",(0,r.jsx)(t.code,{children:"local_file.update_file_path"})," ([#28890])"]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:"Elk-M1 Controller"}),": ",(0,r.jsx)(t.code,{children:"alarm_control_panel.elkm1_*"})," -> ",(0,r.jsx)(t.code,{children:"elkm1.*"})," ([#29128])"]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:"Neato"}),": ",(0,r.jsx)(t.code,{children:"vacuum.neato_custom_cleaning"})," -> ",(0,r.jsx)(t.code,{children:"neato.custom_cleaning"})," ([#29148])"]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:"Envisalink"}),": ",(0,r.jsx)(t.code,{children:"alarm_control_panel.envisalink_alarm_keypress"})," -> ",(0,r.jsx)(t.code,{children:"envisalink.alarm_keypress"})," ([#29126])"]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:"IFTTT"}),": ",(0,r.jsx)(t.code,{children:"alarm_control_panel.ifttt_push_alarm_state"})," -> ",(0,r.jsx)(t.code,{children:"ifttt.push_alarm_state"})," ([#29129])"]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:"AlarmDecoder Alarm"}),": ",(0,r.jsx)(t.code,{children:"alarm_control_panel.alarmdecoder_alarm_toggle_chime"})," -> ",(0,r.jsx)(t.code,{children:"alarmdecoder.alarm_toggle_chime"})," ([#29127])"]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:"Econet"}),": ",(0,r.jsx)(t.code,{children:"water_heater.econet_*"})," -> ",(0,r.jsx)(t.code,{children:"econet.*"})," ([#29149])"]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:"APNS"}),": ",(0,r.jsx)(t.code,{children:"notify.apns_*"})," -> ",(0,r.jsx)(t.code,{children:"apns.apns_*"})," ([#29165])"]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:"Facebox"}),": ",(0,r.jsx)(t.code,{children:"image_processing.facebox_teach_face"})," -> ",(0,r.jsx)(t.code,{children:"facebox.teach_face"})," ([#29151])"]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:"HTML5"}),": ",(0,r.jsx)(t.code,{children:"notify.html5_dismiss"})," -> ",(0,r.jsx)(t.code,{children:"html5.dismiss"})," ([#29145])"]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:"Lifx"}),": ",(0,r.jsx)(t.code,{children:"light.lifx_*"})," -> ",(0,r.jsx)(t.code,{children:"lifx.*"})," ([#29136])"]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:"Mill"}),": ",(0,r.jsx)(t.code,{children:"climate.mill_set_room_temperature"})," -> ",(0,r.jsx)(t.code,{children:"mill.set_room_temperature"})," ([#29132])"]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:"Todoist"}),": ",(0,r.jsx)(t.code,{children:"calendar.todoist_new_task"})," -> ",(0,r.jsx)(t.code,{children:"todoist.new_task"})," ([#29131])"]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:"Wink"}),": ",(0,r.jsx)(t.code,{children:"lock.wink_*"})," -> ",(0,r.jsx)(t.code,{children:"wink.*"})," ([#29137])"]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:"Wemo"}),": ",(0,r.jsx)(t.code,{children:"fan.wemo_*"})," -> ",(0,r.jsx)(t.code,{children:"wemo.*"})," ([#29135])"]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:"Bluetooth"}),": ",(0,r.jsx)(t.code,{children:"device_tracker.update"})," -> ",(0,r.jsx)(t.code,{children:"bluetooth_tracker.update"})," ([#29161])"]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:"Demo"}),": ",(0,r.jsx)(t.code,{children:"device_tracker.randomize_device_tracker_data"})," -> ",(0,r.jsx)(t.code,{children:"demo.randomize_device_tracker_data"})," ([#29164])"]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:"iCloud"}),": ",(0,r.jsx)(t.code,{children:"device_tracker.icloud_*"})," -> ",(0,r.jsx)(t.code,{children:"icloud.*"})," ([#29144])"]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:"Blackbird"}),": ",(0,r.jsx)(t.code,{children:"media_player.blackbird_set_all_zones"})," -> ",(0,r.jsx)(t.code,{children:"blackbird.set_all_zones"})," ([#29112])"]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:"Bluesound"}),": ",(0,r.jsx)(t.code,{children:"media_player.bluesound_*"})," -> ",(0,r.jsx)(t.code,{children:"bluesound.*"})," ([#29111])"]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:"Channels"}),": ",(0,r.jsx)(t.code,{children:"media_player.channels_*"})," -> ",(0,r.jsx)(t.code,{children:"channels.*"})," ([#29139])"]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:"Epson"}),": ",(0,r.jsx)(t.code,{children:"media_player.epson_select_cmode"})," -> ",(0,r.jsx)(t.code,{children:"epson.select_cmode"})," ([#29113])"]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:"Monoprice"}),": ",(0,r.jsx)(t.code,{children:"media_player.monoprice_*"})," -> ",(0,r.jsx)(t.code,{children:"monoprice.*"})," ([#29099])"]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:"Songpal"}),": ",(0,r.jsx)(t.code,{children:"media_player.songpal_set_sound_setting"})," -> ",(0,r.jsx)(t.code,{children:"songpal.set_sound_setting"})," ([#29143])"]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:"Soundtouch"}),": ",(0,r.jsx)(t.code,{children:"media_player.soundtouch_*"})," -> ",(0,r.jsx)(t.code,{children:"soundtouch.*"})," ([#29140])"]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:"Squeezebox"}),": ",(0,r.jsx)(t.code,{children:"media_player.squeezebox_call_method"})," -> ",(0,r.jsx)(t.code,{children:"squeezebox.call_method"})," ([#29141])"]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:"Xiaomi Miio"}),": ",(0,r.jsx)(t.code,{children:"*.xiaomi_miio_*"})," -> ",(0,r.jsx)(t.code,{children:"xiaomi_miio.*"})," ([#29134])"]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:"Xiaomi Miio"}),": ",(0,r.jsx)(t.code,{children:"*.xiaomi_*"})," -> ",(0,r.jsx)(t.code,{children:"xiaomi_miio.*"})," ([#29134])"]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.strong,{children:"Yamaha"}),": ",(0,r.jsx)(t.code,{children:"media_player.yamaha_*"})," -> ",(0,r.jsx)(t.code,{children:"yamaha.*"})," ([#29142])"]}),`
`]}),`
`,(0,r.jsxs)(t.h3,{id:"其他不向后兼容的更改",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他不向后兼容的更改",children:"#"}),"其他不向后兼容的更改"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Mobile App"})," - 加载 Mobile App 不再导致 Cloud 集成被加载。如果你依赖此行为，请在你的 configuration.yaml 中添加 ",(0,r.jsx)(t.code,{children:"cloud:"}),"。 - (",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - [#29373]) (",(0,r.jsx)(t.a,{href:"/integrations/mobile_app/",children:"mobile_app docs"}),")"]}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Samsung TV"})," - Samsung 电视的下一首和上一曲命令的行为已更改。在更改之前，Samsung TV 集成对上述两个命令的反应是发送 KEY_FF 和 KEY_REWIND 命令。在观看电视节目时，这两个命令不起作用。更改之后，实体改为发送 KEY_CHUP 和 KEY_CHDOWN 命令，从而允许用户使用媒体播放器标准的 Lovelace 界面切换频道。用户无需在配置中更改任何内容。 - ([@tulindo] - [#28213]) ([samsungtv docs])"]}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Wake on LAN"})," - 配置键 ",(0,r.jsx)(t.code,{children:"mac_address:"})," 已重命名为 ",(0,r.jsx)(t.code,{children:"mac:"}),"，以与服务保持一致。([@fabaff] - [#28830]) ([wake_on_lan docs])"]}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"PulseAudio Loopback Switch"})," - 默认端口被错误地设置为 4712，然而官方文档指出默认端口是 4713。因此，端口已更改，所有先前配置的开关现在需要监听端口 4713。 - (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#28857]) ([pulseaudio_loopback docs])"]}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Z-Wave"})," - 这将发现模式中 z-wave 温控器的主命令类从 ",(0,r.jsx)(t.code,{children:"COMMAND_CLASS_THERMOSTAT_SETPOINT"})," 更改为 ",(0,r.jsx)(t.code,{children:"COMMAND_CLASS_THERMOSTAT_MODE"}),"。这将使典型的双设定点温控器被正确地表示为单个实体。 - (",(0,r.jsx)(t.a,{href:"https://github.com/oandrew",rel:"noopener noreferrer",target:"_blank",children:"@oandrew"})," - [#27040]) (",(0,r.jsx)(t.a,{href:"/integrations/zwave/",children:"zwave docs"}),")"]}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Transmission"})," - 在 ",(0,r.jsx)(t.code,{children:"add_torrent"})," 服务中添加了 host 字段，以支持多个 Transmission 实例。([@engrbm87] - [#28653]) ([transmission docs])"]}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Opentherm Gateway"})," - 添加设备支持。此更改会破坏已启用的 ",(0,r.jsx)(t.code,{children:"sensor"})," 和 ",(0,r.jsx)(t.code,{children:"binary_sensor"})," 实体，它们现在默认被禁用，可以通过设备面板重新启用。在某些配置中，它还会破坏气候实体的 ",(0,r.jsx)(t.code,{children:"entity_id"}),"。",(0,r.jsx)(t.code,{children:"entity_id"})," 现在基于 ",(0,r.jsx)(t.code,{children:"gateway_id"})," 而不是配置的 ",(0,r.jsx)(t.code,{children:"name"}),"，以保证唯一性。 - ([@mvn23] - [#28722]) ([opentherm_gw docs])"]}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Intent"})," - 如果你使用购物清单、窗帘或灯的内置意图，你需要在 ",(0,r.jsx)(t.code,{children:"configuration.yaml"})," 中添加 ",(0,r.jsx)(t.code,{children:"intent:"}),"。 - (",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - [#29280]) ([conversation docs]) ([cover docs]) ([light docs]) ([shopping_list docs])"]}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Emulated Hue"})," - 由于之前的 ",(0,r.jsx)(t.code,{children:"entityid"})," 不符合 Hue 规范，",(0,r.jsx)(t.code,{children:"emulated_hue_ids.json"})," 需要被清除，并在 Alexa / Google Home 中重新发现和配置设备。这是以符合 Hue 规范的方式推进该集成的必要成长之痛。 - ([@NobleKangaroo] - [#28317]) ([emulated_hue docs])"]}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Miflora"})," - 无响应设备的值不再被当作有效值上报，因此可以发送警报。 - ([@ferbar] - [#29276]) ([miflora docs])"]}),`
`,(0,r.jsx)(t.p,{children:"配置 YAML 示例："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(t.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(t.code,{children:[(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:"id"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-string-expression)"},children:" plant_unreachable"})]}),`
`,(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:"  alias"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "plant unreachable"'})]}),`
`,(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:"  trigger"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:"entity_id"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.plant_moisture"})]}),`
`,(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:"      for"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 01:00:00"})]}),`
`,(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:"      platform"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:"      to"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-string-expression)"},children:" unavailable"})]}),`
`,(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:"  action"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]})]})})}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Entity ID"})," - 不再可能通过在服务数据中不传递 ",(0,r.jsx)(t.code,{children:"entity_id"})," 和 ",(0,r.jsx)(t.code,{children:"area_id"})," 来定位所有实体。此功能之前已被弃用并一直在打印警告。定位所有实体的正确方法是设置 ",(0,r.jsx)(t.code,{children:"entity_id: all"})," - (",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - [#29178])"]}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Heatmiser Thermostat"})," - Heatmiser 集成已更新到最新版本的 heatmiserV3 库，这意味着 HA 内部的代码更少，更多地利用该库。当前版本的 Heatmiser 集成在引入 voluptuous 后已经过时。现在这个问题已经修复，但它稍微破坏了旧的配置语法。请参阅更新后的文档以了解新的配置格式。 - ([@andylockran] - [#29006]) ([heatmiser docs])"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(t.h2,{id:"release-01031---december-18",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#release-01031---december-18",children:"#"}),"Release 0.103.1 - December 18"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:["Install requirements of after_dependencies when loading integrations (",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29491",rel:"noopener noreferrer",target:"_blank",children:"#29491"}),")"]}),`
`,(0,r.jsxs)(t.li,{children:["Bump aioambient to 1.0.2 (",(0,r.jsx)(t.a,{href:"https://github.com/bachya",rel:"noopener noreferrer",target:"_blank",children:"@bachya"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29850",rel:"noopener noreferrer",target:"_blank",children:"#29850"}),") (",(0,r.jsx)(t.a,{href:"/integrations/ambient_station/",children:"ambient_station docs"}),")"]}),`
`,(0,r.jsxs)(t.li,{children:["Fix setup for tank_utility component (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29902",rel:"noopener noreferrer",target:"_blank",children:"#29902"}),") (",(0,r.jsx)(t.a,{href:"/integrations/tank_utility/",children:"tank_utility docs"}),")"]}),`
`,(0,r.jsxs)(t.li,{children:["Fix setup error for logbook (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29908",rel:"noopener noreferrer",target:"_blank",children:"#29908"}),")"]}),`
`,(0,r.jsxs)(t.li,{children:["Support entity_id: all in lifx.set_state (",(0,r.jsx)(t.a,{href:"https://github.com/amelchio",rel:"noopener noreferrer",target:"_blank",children:"@amelchio"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29919",rel:"noopener noreferrer",target:"_blank",children:"#29919"}),") (",(0,r.jsx)(t.a,{href:"/integrations/lifx/",children:"lifx docs"}),")"]}),`
`,(0,r.jsxs)(t.li,{children:["Fix mobile app device identifiers (",(0,r.jsx)(t.a,{href:"https://github.com/JBassett",rel:"noopener noreferrer",target:"_blank",children:"@JBassett"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29920",rel:"noopener noreferrer",target:"_blank",children:"#29920"}),") (",(0,r.jsx)(t.a,{href:"/integrations/mobile_app/",children:"mobile_app docs"}),")"]}),`
`,(0,r.jsxs)(t.li,{children:["Fix loading flume integration (",(0,r.jsx)(t.a,{href:"https://github.com/ChrisMandich",rel:"noopener noreferrer",target:"_blank",children:"@ChrisMandich"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29926",rel:"noopener noreferrer",target:"_blank",children:"#29926"}),") (",(0,r.jsx)(t.a,{href:"/integrations/flume/",children:"flume docs"}),")"]}),`
`,(0,r.jsxs)(t.li,{children:["Fix support for legacy Z-Wave thermostats (",(0,r.jsx)(t.a,{href:"https://github.com/oandrew",rel:"noopener noreferrer",target:"_blank",children:"@oandrew"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29955",rel:"noopener noreferrer",target:"_blank",children:"#29955"}),") (",(0,r.jsx)(t.a,{href:"/integrations/zwave/",children:"zwave docs"}),")"]}),`
`,(0,r.jsxs)(t.li,{children:["Bump simplisafe-python to 5.3.6 (",(0,r.jsx)(t.a,{href:"https://github.com/bachya",rel:"noopener noreferrer",target:"_blank",children:"@bachya"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/30055",rel:"noopener noreferrer",target:"_blank",children:"#30055"}),") (",(0,r.jsx)(t.a,{href:"/integrations/simplisafe/",children:"simplisafe docs"}),")"]}),`
`]}),`
`,(0,r.jsxs)(t.h2,{id:"release-01032---december-19",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#release-01032---december-19",children:"#"}),"Release 0.103.2 - December 19"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:["修复依赖安装递归问题 (",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),")"]}),`
`]}),`
`,(0,r.jsxs)(t.h2,{id:"release-01033---december-20",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#release-01033---december-20",children:"#"}),"Release 0.103.3 - December 20"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:["修复 deconz 发现配置条目中更新端口和 API 密钥的问题… (",(0,r.jsx)(t.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/30088",rel:"noopener noreferrer",target:"_blank",children:"#30088"}),") (",(0,r.jsx)(t.a,{href:"/integrations/deconz/",children:"deconz docs"}),")"]}),`
`,(0,r.jsxs)(t.li,{children:["修补 rachio (",(0,r.jsx)(t.a,{href:"https://github.com/omriasta",rel:"noopener noreferrer",target:"_blank",children:"@omriasta"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/30031",rel:"noopener noreferrer",target:"_blank",children:"#30031"}),") (",(0,r.jsx)(t.a,{href:"/integrations/rachio/",children:"rachio docs"}),")"]}),`
`,(0,r.jsxs)(t.li,{children:["修复 transform 方法中的错误 (",(0,r.jsx)(t.a,{href:"https://github.com/depl0y",rel:"noopener noreferrer",target:"_blank",children:"@depl0y"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/30023",rel:"noopener noreferrer",target:"_blank",children:"#30023"}),") (",(0,r.jsx)(t.a,{href:"/integrations/dsmr_reader/",children:"dsmr_reader docs"}),")"]}),`
`,(0,r.jsxs)(t.li,{children:["修复 homekit 对灯光亮度为 0 和风扇速度的处理 (",(0,r.jsx)(t.a,{href:"https://github.com/fuzzie360",rel:"noopener noreferrer",target:"_blank",children:"@fuzzie360"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29962",rel:"noopener noreferrer",target:"_blank",children:"#29962"}),") (",(0,r.jsx)(t.a,{href:"/integrations/homekit/",children:"homekit docs"}),")"]}),`
`,(0,r.jsxs)(t.li,{children:["将 starlingbank 升级到 3.2 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/30098",rel:"noopener noreferrer",target:"_blank",children:"#30098"}),") (",(0,r.jsx)(t.a,{href:"/integrations/starlingbank/",children:"starlingbank docs"}),")"]}),`
`,(0,r.jsxs)(t.li,{children:["将 ring 升级到 0.2.5 (",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/30103",rel:"noopener noreferrer",target:"_blank",children:"#30103"}),") (",(0,r.jsx)(t.a,{href:"/integrations/ring/",children:"ring docs"}),")"]}),`
`]}),`
`,(0,r.jsxs)(t.h2,{id:"release-01034---december-22",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#release-01034---december-22",children:"#"}),"Release 0.103.4 - December 22"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:["移除实体集成中的必要条件 (",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/30113",rel:"noopener noreferrer",target:"_blank",children:"#30113"}),") (",(0,r.jsx)(t.a,{href:"/integrations/doods/",children:"doods docs"}),") (",(0,r.jsx)(t.a,{href:"/integrations/image_processing/",children:"image_processing docs"}),") (",(0,r.jsx)(t.a,{href:"/integrations/seven_segments/",children:"seven_segments docs"}),") (",(0,r.jsx)(t.a,{href:"/integrations/tensorflow/",children:"tensorflow docs"}),")"]}),`
`,(0,r.jsxs)(t.li,{children:["将 homekit ",(0,r.jsx)(t.strong,{children:"init"}),".py 中的导入移至 setup 函数 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/30137",rel:"noopener noreferrer",target:"_blank",children:"#30137"}),") (",(0,r.jsx)(t.a,{href:"/integrations/homekit/",children:"homekit docs"}),")"]}),`
`,(0,r.jsxs)(t.li,{children:["修复 deconz SSDP 更新 Hassio 发现的问题 (",(0,r.jsx)(t.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/30153",rel:"noopener noreferrer",target:"_blank",children:"#30153"}),") (",(0,r.jsx)(t.a,{href:"/integrations/deconz/",children:"deconz docs"}),")"]}),`
`,(0,r.jsxs)(t.li,{children:["允许电池值为 0，并确保在已存在电池跟踪器时不重复创建 (",(0,r.jsx)(t.a,{href:"https://github.com/Kane610",rel:"noopener noreferrer",target:"_blank",children:"@Kane610"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/30155",rel:"noopener noreferrer",target:"_blank",children:"#30155"}),") (",(0,r.jsx)(t.a,{href:"/integrations/deconz/",children:"deconz docs"}),")"]}),`
`]}),`
`,(0,r.jsxs)(t.h2,{id:"release-01035---december-28",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#release-01035---december-28",children:"#"}),"Release 0.103.5 - December 28"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:["将 ring 升级到 0.2.8 以修复 Oauth 问题 (",(0,r.jsx)(t.a,{href:"https://github.com/tchellomello",rel:"noopener noreferrer",target:"_blank",children:"@tchellomello"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/30245",rel:"noopener noreferrer",target:"_blank",children:"#30245"}),") (",(0,r.jsx)(t.a,{href:"/integrations/ring/",children:"ring docs"}),")"]}),`
`]}),`
`,(0,r.jsxs)(t.h2,{id:"release-01036---january-6",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#release-01036---january-6",children:"#"}),"Release 0.103.6 - January 6"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:["处理重启时的有线连接错误 (",(0,r.jsx)(t.a,{href:"https://github.com/Kane610",rel:"noopener noreferrer",target:"_blank",children:"@Kane610"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/30276",rel:"noopener noreferrer",target:"_blank",children:"#30276"}),") (",(0,r.jsx)(t.a,{href:"/integrations/unifi/",children:"unifi docs"}),")"]}),`
`,(0,r.jsxs)(t.li,{children:["将 pysmartthings 升级到 0.7.0 (",(0,r.jsx)(t.a,{href:"https://github.com/andrewsayre",rel:"noopener noreferrer",target:"_blank",children:"@andrewsayre"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/30302",rel:"noopener noreferrer",target:"_blank",children:"#30302"}),") (",(0,r.jsx)(t.a,{href:"/integrations/smartthings/",children:"smartthings docs"}),")"]}),`
`,(0,r.jsxs)(t.li,{children:["将 env_canada 升级到 0.0.31 (",(0,r.jsx)(t.a,{href:"https://github.com/michaeldavie",rel:"noopener noreferrer",target:"_blank",children:"@michaeldavie"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/30409",rel:"noopener noreferrer",target:"_blank",children:"#30409"}),") (",(0,r.jsx)(t.a,{href:"/integrations/environment_canada/",children:"environment_canada docs"}),")"]}),`
`,(0,r.jsxs)(t.li,{children:["修复 google 同步 (",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/30524",rel:"noopener noreferrer",target:"_blank",children:"#30524"}),") (",(0,r.jsx)(t.a,{href:"/integrations/cloud/",children:"cloud docs"}),") (",(0,r.jsx)(t.a,{href:"/integrations/google_assistant/",children:"google_assistant docs"}),")"]}),`
`]}),`
`,(0,r.jsxs)(t.h2,{id:"如果您需要帮助",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如果您需要帮助",children:"#"}),"如果您需要帮助……"]}),`
`,(0,r.jsxs)(t.p,{children:["……请随时使用我们非常活跃的",(0,r.jsx)(t.a,{href:"https://community.home-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"论坛"}),"，或加入我们的",(0,r.jsx)(t.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"聊天"}),"。"]}),`
`,(0,r.jsxs)(t.h2,{id:"报告问题",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#报告问题",children:"#"}),"报告问题"]}),`
`,(0,r.jsxs)(t.p,{children:["遇到了此版本引入的问题？请在我们的",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/issues",rel:"noopener noreferrer",target:"_blank",children:"问题跟踪器"}),"中报告。请确保填写问题模板中的所有字段。"]}),`
`,`
`,(0,r.jsxs)(t.h2,{id:"beta-版修复",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#beta-版修复",children:"#"}),"Beta 版修复"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:"延迟 Plex websocket 连接以避免竞态 ([@jjlawren] - [#28934]) ([plex docs])（beta 修复）"}),`
`,(0,r.jsxs)(t.li,{children:["限制 HomeKit 温控器可用的制热/制冷模式 ([@neffs] - [#28586]) (",(0,r.jsx)(t.a,{href:"/integrations/homekit/",children:"homekit docs"}),")（beta 修复）"]}),`
`,(0,r.jsx)(t.li,{children:"增加 somfy 的 SCAN_INTERVAL ([@tetienne] - [#29524]) ([somfy docs])（beta 修复）"}),`
`,(0,r.jsx)(t.li,{children:"将 georss_generic_client 升级到 0.3 ([@exxamalte] - [#29532]) ([geo_rss_events docs])（beta 修复）"}),`
`,(0,r.jsx)(t.li,{children:"Huawei LTE 设备跟踪器修复 ([@scop] - [#29551]) ([huawei_lte docs])（beta 修复）"}),`
`,(0,r.jsx)(t.li,{children:"更改 device_info 的来源 ([@Santobert] - [#29570]) ([neato docs])（beta 修复）"}),`
`,(0,r.jsxs)(t.li,{children:["仅当默认启用状态与实体启用状态不同时才更新 disabled_by (",(0,r.jsx)(t.a,{href:"https://github.com/Kane610",rel:"noopener noreferrer",target:"_blank",children:"@Kane610"})," - [#29643]) (",(0,r.jsx)(t.a,{href:"/integrations/unifi/",children:"unifi docs"}),")（beta 修复）"]}),`
`,(0,r.jsx)(t.li,{children:"修复 Starline 温度传感器的 unit_of_measurement ([@Anonym-tsk] - [#29740]) ([starline docs])（beta 修复）"}),`
`,(0,r.jsxs)(t.li,{children:["HomeAssistant-pyozw 0.1.7 ([@pvizeli] - [#29743]) (",(0,r.jsx)(t.a,{href:"/integrations/zwave/",children:"zwave docs"}),")（beta 修复）"]}),`
`,(0,r.jsx)(t.li,{children:"前端更新至 20191204.1 ([@bramkragten] - [#29787]) ([frontend docs])（beta 修复）"}),`
`,(0,r.jsx)(t.li,{children:"将 Roku 升级到 4.0.0 ([@bwarden] - [#29809]) ([roku docs])（beta 修复）"}),`
`,(0,r.jsxs)(t.li,{children:["添加 user-agent 以修复 dwd_weather_warnings 的设置错误 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29596]) ([dwd_weather_warnings docs])（beta 修复）"]}),`
`,(0,r.jsxs)(t.li,{children:["添加更多日志以帮助未来的调试 (",(0,r.jsx)(t.a,{href:"https://github.com/Kane610",rel:"noopener noreferrer",target:"_blank",children:"@Kane610"})," - [#29800]) (",(0,r.jsx)(t.a,{href:"/integrations/unifi/",children:"unifi docs"}),")（beta 修复）"]}),`
`,(0,r.jsxs)(t.li,{children:["UniFi - 在发生 UniFi 有线连接错误时遵循检测时间 (",(0,r.jsx)(t.a,{href:"https://github.com/Kane610",rel:"noopener noreferrer",target:"_blank",children:"@Kane610"})," - [#29820]) (",(0,r.jsx)(t.a,{href:"/integrations/unifi/",children:"unifi docs"}),")（beta 修复）"]}),`
`,(0,r.jsxs)(t.li,{children:["UniFi - 处理已禁用的交换机 (",(0,r.jsx)(t.a,{href:"https://github.com/Kane610",rel:"noopener noreferrer",target:"_blank",children:"@Kane610"})," - [#29824]) (",(0,r.jsx)(t.a,{href:"/integrations/unifi/",children:"unifi docs"}),")（beta 修复）"]}),`
`,(0,r.jsx)(t.li,{children:"移除 uvloop 事件策略 ([@pvizeli] - [#29835])（beta 修复）"}),`
`]}),`
`,(0,r.jsxs)(t.h2,{id:"所有变更",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#所有变更",children:"#"}),"所有变更"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:"添加 verisure 以太网状态 ([@thomasgermain] - [#28656]) ([verisure docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 pyotgw 升级到 0.5b1 ([@mvn23] - [#28751]) ([opentherm_gw docs])"}),`
`,(0,r.jsx)(t.li,{children:"为 Demo 添加配置条目和设备支持 ([@bramkragten] - [#28702]) ([demo docs])"}),`
`,(0,r.jsxs)(t.li,{children:["添加对 SimpliSafe 锁的支持 (",(0,r.jsx)(t.a,{href:"https://github.com/bachya",rel:"noopener noreferrer",target:"_blank",children:"@bachya"})," - [#28672]) (",(0,r.jsx)(t.a,{href:"/integrations/simplisafe/",children:"simplisafe docs"}),")（新平台）"]}),`
`,(0,r.jsxs)(t.li,{children:["卸载 Ambient PWS 时的小幅速度提升 (",(0,r.jsx)(t.a,{href:"https://github.com/bachya",rel:"noopener noreferrer",target:"_blank",children:"@bachya"})," - [#28756]) (",(0,r.jsx)(t.a,{href:"/integrations/ambient_station/",children:"ambient_station docs"}),")"]}),`
`,(0,r.jsxs)(t.li,{children:["卸载 Notion 时的小幅速度提升 (",(0,r.jsx)(t.a,{href:"https://github.com/bachya",rel:"noopener noreferrer",target:"_blank",children:"@bachya"})," - [#28757]) ([notion docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["卸载 OpenUV 时的小幅速度提升 (",(0,r.jsx)(t.a,{href:"https://github.com/bachya",rel:"noopener noreferrer",target:"_blank",children:"@bachya"})," - [#28758]) ([openuv docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["卸载 RainMachine 时的小幅速度提升 (",(0,r.jsx)(t.a,{href:"https://github.com/bachya",rel:"noopener noreferrer",target:"_blank",children:"@bachya"})," - [#28759]) ([rainmachine docs])"]}),`
`,(0,r.jsx)(t.li,{children:"将 ephem 升级到 3.7.7.0 ([@fabaff] - [#28715]) ([season docs])"}),`
`,(0,r.jsxs)(t.li,{children:["在 urllib.parse.quote 方法中将加号添加到安全字符 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#28763]) ([squeezebox docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["DECONZ - 为 Deconz 添加对 aqara 86sw2 开关的设备触发器支持 ([@bramkragten] - [#28767]) (",(0,r.jsx)(t.a,{href:"/integrations/deconz/",children:"deconz docs"}),")"]}),`
`,(0,r.jsx)(t.li,{children:"将 pytest 升级到 5.2.3 ([@cgtobi] - [#28785])"}),`
`,(0,r.jsx)(t.li,{children:"将 Tesla 转换为异步 ([@alandtse] - [#28748]) ([tesla docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 home mitemp_bt 升级到 0.0.3。它包含一个重要的读取错误修复… ([@herrlado] - [#28765]) ([mitemp_bt docs])"}),`
`,(0,r.jsx)(t.li,{children:"更改 Samsung TV 上一曲和下一曲命令的键 ([@tulindo] - [#28213]) ([samsungtv docs])（重大变更）"}),`
`,(0,r.jsx)(t.li,{children:"添加对 Hisense AEH-W4A1 WiFi 模块（空调遥控）的支持 ([@bannhead] - [#28641]) ([hisense_aehw4a1 docs])（新集成）"}),`
`,(0,r.jsx)(t.li,{children:"将 sqlalchemy 升级到 1.3.11 ([@fabaff] - [#28721]) ([recorder docs]) ([sql docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 pyHik 库升级到 0.2.5 以修复 id 和防拆问题 ([@mezz64] - [#28807]) ([hikvision docs])"}),`
`,(0,r.jsx)(t.li,{children:"升级 pylint，调整配置 ([@scop] - [#28798])"}),`
`,(0,r.jsx)(t.li,{children:"Lint 排除项 ([@scop] - [#28655])"}),`
`,(0,r.jsx)(t.li,{children:"添加 ombi 密码认证选项 ([@larssont] - [#28742]) ([ombi docs])"}),`
`,(0,r.jsx)(t.li,{children:"移动 braviatv 组件中的导入 ([@Bouni] - [#27855]) ([braviatv docs]) ([braviatv docs]) ([braviatv docs])"}),`
`,(0,r.jsxs)(t.li,{children:["截断传感器状态值 (",(0,r.jsx)(t.a,{href:"https://github.com/michaeldavie",rel:"noopener noreferrer",target:"_blank",children:"@michaeldavie"})," - [#28788]) (",(0,r.jsx)(t.a,{href:"/integrations/environment_canada/",children:"environment_canada docs"}),")"]}),`
`,(0,r.jsx)(t.li,{children:"将 alpha_vantage 升级到 2.1.2 ([@fabaff] - [#28810]) ([alpha_vantage docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 shodan 升级到 1.19.1 ([@fabaff] - [#28809]) ([shodan docs])"}),`
`,(0,r.jsx)(t.li,{children:"改进 input_datetime/reproduce_state 的覆盖率 ([@Santobert] - [#28272]) ([input_datetime docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 androidtv 升级到 0.0.34 ([@JeffLIrion] - [#28816]) ([androidtv docs])"}),`
`,(0,r.jsx)(t.li,{children:"为 wake-on-lan 添加 broadcast_address ([@uSpike] - [#28793]) ([panasonic_viera docs])"}),`
`,(0,r.jsx)(t.li,{children:"为 WOL 和 samsungtv 添加广播地址 ([@JayNewstrom] - [#28819]) ([samsungtv docs])"}),`
`,(0,r.jsx)(t.li,{children:"统一命名 ([@fabaff] - [#28830]) ([wake_on_lan docs])（重大变更）"}),`
`,(0,r.jsx)(t.li,{children:"ESPHome 气候功能 ([@glmnet] - [#28786]) ([esphome docs])"}),`
`,(0,r.jsx)(t.li,{children:"实现更多 Comfoconnect 传感器 ([@michaelarnauts] - [#28817]) ([comfoconnect docs])"}),`
`,(0,r.jsx)(t.li,{children:"添加 bandit，用于捕获已知的易受攻击的 XML 解析 ([@scop] - [#28341])"}),`
`,(0,r.jsx)(t.li,{children:"使 intents 在无语音的情况下结束 Snips 会话 ([@Romkabouter] - [#28820]) ([snips docs])"}),`
`,(0,r.jsx)(t.li,{children:"更新 Vivotek 摄像头集成 ([@HarlemSquirrel] - [#28841]) ([vivotek docs])"}),`
`,(0,r.jsx)(t.li,{children:"移动 owntracks 组件中的导入 ([@Quentame] - [#27780]) ([owntracks docs])"}),`
`,(0,r.jsx)(t.li,{children:"更新 roomba 集成 ([@freekode] - [#28560]) ([roomba docs])"}),`
`,(0,r.jsx)(t.li,{children:"GeoNet 新西兰火山警报级别传感器 ([@exxamalte] - [#26901]) ([geonetnz_volcano docs])（新集成）"}),`
`,(0,r.jsx)(t.li,{children:"添加 VersaSense 组件 ([@flamm3blemuff1n] - [#24619]) ([versasense docs])（新集成）"}),`
`,(0,r.jsx)(t.li,{children:"将 pyps4-2ndscreen 升级到 1.0.3 ([@ktnrg45] - [#28874]) ([ps4 docs])"}),`
`,(0,r.jsxs)(t.li,{children:["Pulseaudio：默认端口从 4712 更改为 4713 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#28857]) ([pulseaudio_loopback docs])（重大变更）"]}),`
`,(0,r.jsx)(t.li,{children:"为月亮传感器添加基于状态的图标 ([@Mariusthvdb] - [#28743]) ([moon docs])"}),`
`,(0,r.jsxs)(t.li,{children:["将 alarmdecoder 的导入移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - [#28862]) ([alarmdecoder docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 aftership 的导入移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - [#28860]) ([aftership docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 serial_pm 的导入移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - [#28861]) ([serial_pm docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将重复 YAML 键的日志降级为警告 (",(0,r.jsx)(t.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - [#28851])"]}),`
`,(0,r.jsxs)(t.li,{children:["将实体标记为抽象类 (",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - [#28869]) ([climate docs])"]}),`
`,(0,r.jsx)(t.li,{children:"将 @rohankapoorcom 添加为 speedtestdotnet 和 fastdotcom 的 CODEOWNERS ([@rohankapoorcom] - [#28879]) ([fastdotcom docs]) ([speedtestdotnet docs])"}),`
`,(0,r.jsx)(t.li,{children:"为 conversation 添加 HTTP 视图，以通过 JSON POST 处理意图 ([@synesthesiam] - [#28818]) ([conversation docs])"}),`
`,(0,r.jsx)(t.li,{children:"添加 ZHA 服务以发送组命令 ([@abmantis] - [#28823]) ([zha docs])"}),`
`,(0,r.jsxs)(t.li,{children:["将 pytest 升级到 5.3.0 (",(0,r.jsx)(t.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - [#28883])"]}),`
`,(0,r.jsx)(t.li,{children:"允许通过 tcp 连接 rfxtrx ([@foxy82] - [#28297]) ([rfxtrx docs])"}),`
`,(0,r.jsx)(t.li,{children:"更新 Roku 组件的 services.yaml ([@raman325] - [#28887])"}),`
`,(0,r.jsx)(t.li,{children:"issue_zigbee_cluster_commands 的命令参数。([@Adminiuga] - [#28885]) ([zha docs])"}),`
`,(0,r.jsx)(t.li,{children:"更新 cloudflare 组件的 services.yaml ([@raman325] - [#28888])"}),`
`,(0,r.jsx)(t.li,{children:"更新 keyboard 组件的 services.yaml ([@raman325] - [#28889])"}),`
`,(0,r.jsx)(t.li,{children:"将 herepy 升级到 0.6.3.3 ([@eifinger] - [#28907]) ([here_travel_time docs])"}),`
`,(0,r.jsxs)(t.li,{children:["更新 ",(0,r.jsx)(t.strong,{children:"init"}),".py ([@SNoof85] - [#28911]) ([freebox docs])"]}),`
`,(0,r.jsx)(t.li,{children:"延迟 Plex websocket 连接以避免竞态 ([@jjlawren] - [#28934]) ([plex docs])（beta 修复）"}),`
`,(0,r.jsx)(t.li,{children:"将 verisure 升级到 vsure 1.5.4 和 jsonpath 0.82 ([@persandstrom] - [#28933]) ([verisure docs])"}),`
`,(0,r.jsxs)(t.li,{children:["为 Deconz 添加对 Aqara WXKG11LM 2016 开关的设备触发器支持 ([@kurniawan77] - [#28946]) (",(0,r.jsx)(t.a,{href:"/integrations/deconz/",children:"deconz docs"}),")"]}),`
`,(0,r.jsx)(t.li,{children:"修复 mediumvioletred 的拼写错误 ([@awkwardDuck] - [#28941])"}),`
`,(0,r.jsx)(t.li,{children:"添加四舍五入到 0.5 的模板方法 ([@tofuSCHNITZEL] - [#28948])"}),`
`,(0,r.jsx)(t.li,{children:"修复 preset_mode(s) 属性的返回值 ([@akasma74] - [#27751]) ([generic_thermostat docs])"}),`
`,(0,r.jsx)(t.li,{children:"通过对实体快照创建场景 ([@Santobert] - [#28939]) ([homeassistant docs])"}),`
`,(0,r.jsx)(t.li,{children:"添加 Proxmox VE 集成 ([@K4ds3] - [#27315]) ([proxmoxve docs])（新集成）"}),`
`,(0,r.jsxs)(t.li,{children:["添加 flume 支持 (",(0,r.jsx)(t.a,{href:"https://github.com/ChrisMandich",rel:"noopener noreferrer",target:"_blank",children:"@ChrisMandich"})," - [#27235]) (",(0,r.jsx)(t.a,{href:"/integrations/flume/",children:"flume docs"}),")（新集成）"]}),`
`,(0,r.jsx)(t.li,{children:"将 rest_command 的 request 重命名为 response，为异常添加 exc_info ([@Misiu] - [#28521]) ([rest_command docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 youtube_dl 升级到 2019.11.22 ([@BKPepe] - [#28964]) ([media_extractor docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 pypca 升级到 0.0.7 ([@majuss] - [#28976]) ([elv docs])"}),`
`,(0,r.jsx)(t.li,{children:"捕获 Zeroconf 异常 ([@fabaff] - [#28728]) ([zeroconf docs])"}),`
`,(0,r.jsx)(t.li,{children:"更新 pyjuicenet 依赖 ([@jesserockz] - [#28958]) ([juicenet docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 mutagen 升级到 1.43.0 ([@fabaff] - [#28984]) ([tts docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 keenetic NDMS2 客户端版本升级到 0.0.11 ([@foxel] - [#28990]) ([keenetic_ndms2 docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 zeroconf 升级到 0.24.0 ([@fabaff] - [#28986]) ([zeroconf docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 shodan 升级到 1.20.0 ([@fabaff] - [#28983]) ([shodan docs])"}),`
`,(0,r.jsxs)(t.li,{children:["确保运行 Pylint 时存在 wheel 包 (",(0,r.jsx)(t.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - [#29012])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 volkszaehler 的导入移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29025]) ([volkszaehler docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["放宽 Spotify 播放列表名称验证 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#28684]) ([spotify docs])"]}),`
`,(0,r.jsx)(t.li,{children:"将 Tado 的导入移至顶部。([@michaelarnauts] - [#29016]) ([tado docs])"}),`
`,(0,r.jsx)(t.li,{children:"为供暖区域添加提前启动传感器 ([@andersonshatch] - [#28732]) ([tado docs])"}),`
`,(0,r.jsx)(t.li,{children:"修复 #27028 ([@pschmitt] - [#29042]) ([roomba docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 philips_js 的导入移至顶层 ([@Quentame] - [#29003]) ([philips_js docs])"}),`
`,(0,r.jsxs)(t.li,{children:["将 watson_tts 的导入移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29023]) ([watson_tts docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 todoist 的导入移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29022]) ([todoist docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 geizhals 的导入移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29021]) ([geizhals docs])"]}),`
`,(0,r.jsx)(t.li,{children:"将 discord.py 升级到 1.2.5 ([@fabaff] - [#28998]) ([discord docs])"}),`
`,(0,r.jsx)(t.li,{children:"捕获 samsungtv websocket 异常 ([@escoand] - [#28849]) ([samsungtv docs])"}),`
`,(0,r.jsxs)(t.li,{children:["将 discovery 的导入移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29020]) ([discovery docs])"]}),`
`,(0,r.jsx)(t.li,{children:"通过 Emulated Hue 报告设备不可用状态 ([@challs] - [#29029]) ([emulated_hue docs])"}),`
`,(0,r.jsx)(t.li,{children:"在 tado 气候组件中使用 TADO_MODE 进行温度覆盖。([@michaelarnauts] - [#29014]) ([tado docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 edimax 的导入移至顶层 ([@Quentame] - [#29053]) ([edimax docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 vizio 的导入移至顶层 ([@Quentame] - [#29046]) ([vizio docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 dyson 的导入移至顶层 ([@Quentame] - [#29047]) ([dyson docs])"}),`
`,(0,r.jsx)(t.li,{children:"添加错误检查 ([@kuchel77] - [#29041]) ([synologydsm docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 ebox 的导入移至顶层 ([@Quentame] - [#29048]) ([ebox docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 ecoal_boiler 的导入移至顶层 ([@Quentame] - [#29049]) ([ecoal_boiler docs])"}),`
`,(0,r.jsxs)(t.li,{children:["将 ffmpeg_motion 和 ffmpeg_noise 的导入移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29026]) ([ffmpeg_motion docs]) ([ffmpeg_noise docs])"]}),`
`,(0,r.jsx)(t.li,{children:"将 fibaro 的导入移至顶层 ([@Quentame] - [#28995]) ([fibaro docs])"}),`
`,(0,r.jsx)(t.li,{children:"为 ESPHome 添加 climate hvac_action ([@OttoWinter] - [#28993]) ([esphome docs])"}),`
`,(0,r.jsx)(t.li,{children:"HomematicIP Cloud 代码维护 ([@SukramJ] - [#28980]) ([homematicip_cloud docs])"}),`
`,(0,r.jsx)(t.li,{children:"修复脚手架生成脚本中的拼写错误 ([@cgtobi] - [#29058])"}),`
`,(0,r.jsx)(t.li,{children:"将 hdmi_cec 的导入移至顶层 ([@Quentame] - [#29056]) ([hdmi_cec docs])"}),`
`,(0,r.jsx)(t.li,{children:"处理 SAJ 逆变器的离线状态（修复 #29007）([@fredericvl] - [#29009]) ([saj docs])"}),`
`,(0,r.jsxs)(t.li,{children:["为 Python 3.8 将 numpy 升级到 1.17.4 / opencv 升级到 4.1.2 ([@pvizeli] - [#29061]) ([iqvia docs]) ([opencv docs]) (",(0,r.jsx)(t.a,{href:"/integrations/tensorflow/",children:"tensorflow docs"}),") ([trend docs])"]}),`
`,(0,r.jsx)(t.li,{children:"移除 < 0.97 的 Huawei LTE 传感器唯一 ID 迁移变通方案 ([@scop] - [#29060]) ([huawei_lte docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 econet 的导入移至顶层 ([@Quentame] - [#29050]) ([econet docs])"}),`
`,(0,r.jsx)(t.li,{children:"在 version 集成中跟踪 Raspberry Pi 4 镜像 ([@basnijholt] - [#29059]) ([version docs])"}),`
`,(0,r.jsx)(t.li,{children:"修复气候设备动作 ([@SukramJ] - [#28660]) ([climate docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 lupupy 升级到 0.0.18 ([@majuss] - [#28989]) ([lupusec docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 yi 的导入移至顶层 ([@Quentame] - [#29001]) ([yi docs])"}),`
`,(0,r.jsx)(t.li,{children:"Nilu 集成代码所有者 ([@hfurubotten] - [#29081]) ([nilu docs])"}),`
`,(0,r.jsx)(t.li,{children:"Entur 公共交通代码所有者 ([@hfurubotten] - [#29080]) ([entur_public_transport docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 eddystone_temperature 的导入移至顶层 ([@Quentame] - [#29052]) ([eddystone_temperature docs])"}),`
`,(0,r.jsx)(t.li,{children:"基于开关 device_class 支持默认显示类别。([@ochlocracy] - [#28221]) ([alexa docs])"}),`
`,(0,r.jsx)(t.li,{children:"为窗帘实体添加 Alexa.ModeController，新增打开/关闭语音指令！([@ochlocracy] - [#28309]) ([alexa docs])"}),`
`,(0,r.jsx)(t.li,{children:"修复 opentherm_gw 配置流程迁移 ([@mvn23] - [#28474]) ([opentherm_gw docs])"}),`
`,(0,r.jsx)(t.li,{children:"为 alexa InputController 添加有效输入 ([@ochlocracy] - [#28483]) ([alexa docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 epsonworkforce 的导入移至顶层 ([@Quentame] - [#29086]) ([epsonworkforce docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 velux 的导入移至顶层 ([@Quentame] - [#29085]) ([velux docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 upnp 的导入移至顶层 ([@Quentame] - [#29083]) ([upnp docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 dlna_dmr 的导入移至顶层 ([@Quentame] - [#29082]) ([dlna_dmr docs])"}),`
`,(0,r.jsxs)(t.li,{children:["将 xfinity 的导入移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29077])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 xeoma 的导入移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29076]) ([xeoma docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 version 的导入移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29075]) ([version docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 yale_smart_alarm 的导入移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29074]) ([yale_smart_alarm docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 xiaomi_tv 的导入移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29073]) ([xiaomi_tv docs])"]}),`
`,(0,r.jsx)(t.li,{children:"为警报控制面板添加 supported_features 以限制 device_actions ([@SukramJ] - [#29065])"}),`
`,(0,r.jsx)(t.li,{children:"将 hangouts 的导入移至顶层 ([@Quentame] - [#29055]) ([hangouts docs])"}),`
`,(0,r.jsx)(t.li,{children:"添加 SSL 配置 ([@USA-RedDragon] - [#29038]) ([opengarage docs])"}),`
`,(0,r.jsx)(t.li,{children:"重构模板组件以提取公共例程 ([@grillp] - [#27064]) ([template docs])"}),`
`,(0,r.jsxs)(t.li,{children:["改进 Z-Wave 温控器支持 (",(0,r.jsx)(t.a,{href:"https://github.com/oandrew",rel:"noopener noreferrer",target:"_blank",children:"@oandrew"})," - [#27040]) (",(0,r.jsx)(t.a,{href:"/integrations/zwave/",children:"zwave docs"}),")（重大变更）"]}),`
`,(0,r.jsx)(t.li,{children:"修复 Onvif 设置错误：GetStreamURI 上连接过早结束 ([@olijouve] - [#26781]) ([onvif docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 esphome 的导入移至顶层 ([@Quentame] - [#29064]) ([esphome docs])"}),`
`,(0,r.jsx)(t.li,{children:"将通用 media_player 的 volume_level 转换为浮点数 ([@michaelarnauts] - [#29045]) ([universal docs])"}),`
`,(0,r.jsxs)(t.li,{children:["将 ecovacs 的导入移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29017]) ([ecovacs docs])"]}),`
`,(0,r.jsx)(t.li,{children:"允许在 rest_command 头部使用模板 ([@PedroLamas] - [#26099]) ([rest_command docs])"}),`
`,(0,r.jsxs)(t.li,{children:["修复 CONFIG_SCHEMA 以及从配置中获取数据 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#28985]) ([dovado docs])"]}),`
`,(0,r.jsx)(t.li,{children:"允许更改 MQTT 气候的保持模式 ([@krasnoukhov] - [#28988]) ([mqtt docs])"}),`
`,(0,r.jsx)(t.li,{children:"为 Modbus Climate 的温度值添加比例和偏移 ([@adamchengtkc] - [#27045]) ([modbus docs])"}),`
`,(0,r.jsx)(t.li,{children:"为 bbox 传感器添加运行时间和重启次数 ([@Mryck] - [#28880]) ([bbox docs])"}),`
`,(0,r.jsxs)(t.li,{children:["google_assistant：支持湿度传感器 ([@Shulyaka] - [#28695]) (",(0,r.jsx)(t.a,{href:"/integrations/google_assistant/",children:"google_assistant docs"}),")"]}),`
`,(0,r.jsx)(t.li,{children:"如果音量已禁用则不启用支持 ([@bazwilliams] - [#28635]) ([openhome docs])"}),`
`,(0,r.jsx)(t.li,{children:"清理 Lint 配置 ([@scop] - [#28864])"}),`
`,(0,r.jsx)(t.li,{children:"简化从 tplink smartplug.context 获取别名 ([@basnijholt] - [#28696]) ([tplink docs])"}),`
`,(0,r.jsx)(t.li,{children:'在发现响应中显式包含"Alexa"接口 ([@ochlocracy] - [#28218]) ([alexa docs])'}),`
`,(0,r.jsx)(t.li,{children:"修复摘要认证 rest 传感器 ([@timmccor] - [#28153]) ([rest docs])"}),`
`,(0,r.jsxs)(t.li,{children:["使 conversation 和 intent 具备上下文感知能力 (",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - [#28965]) ([almond docs]) ([conversation docs]) ([http docs]) ([intent_script docs]) ([light docs])"]}),`
`,(0,r.jsx)(t.li,{children:"修复 sinch 服务调用中空的 data 属性 ([@bendikrb] - [#28253]) ([sinch docs])"}),`
`,(0,r.jsx)(t.li,{children:"修复 Alexa 测试 ([@pvizeli] - [#29100])"}),`
`,(0,r.jsxs)(t.li,{children:["修复 HomeKit 关联电池传感器崩溃问题 ([@adrum] - [#28974]) (",(0,r.jsx)(t.a,{href:"/integrations/homekit/",children:"homekit docs"}),")"]}),`
`,(0,r.jsx)(t.li,{children:"将 icloud 的导入移至顶层 ([@Quentame] - [#29089]) ([icloud docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 ee_brightbox 的导入移至顶层 ([@Quentame] - [#29054]) ([ee_brightbox docs])"}),`
`,(0,r.jsx)(t.li,{children:"更新 WazeRouteCalculator，添加配置选项，修复订阅 ([@hmmbob] - [#27963]) ([waze_travel_time docs])"}),`
`,(0,r.jsx)(t.li,{children:"为 caseta 设备添加序列号 ([@mdonoughe] - [#28886]) ([lutron_caseta docs])"}),`
`,(0,r.jsx)(t.li,{children:"为 add_torrent 服务添加 host 字段 ([@engrbm87] - [#28653]) ([transmission docs])（重大变更）"}),`
`,(0,r.jsx)(t.li,{children:"将 local_file 的服务域从'camera'更新为'local_file' ([@raman325] - [#28890]) ([local_file docs])（重大变更）"}),`
`,(0,r.jsxs)(t.li,{children:["将 webostv 的导入移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29102]) ([webostv docs])"]}),`
`,(0,r.jsx)(t.li,{children:"为 HomematicIP Cloud Climate 添加 hvac_action ([@SukramJ] - [#28859]) ([homematicip_cloud docs])"}),`
`,(0,r.jsx)(t.li,{children:"将服务常量移至 const.py，将自定义服务移至 monoprice 域 ([@raman325] - [#29099]) ([monoprice docs])（重大变更）"}),`
`,(0,r.jsxs)(t.li,{children:["将 uptimerobot 的导入移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29103]) ([uptimerobot docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 twilio_call 的导入移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29104]) ([twilio_call docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 ubee 的导入移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29105])"]}),`
`,(0,r.jsx)(t.li,{children:"将 flexit 的导入移至顶层 ([@Quentame] - [#29097]) ([flexit docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 flunearyou 的导入移至顶层 ([@Quentame] - [#29096]) ([flunearyou docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 folder_watcher 的导入移至顶层 ([@Quentame] - [#29095]) ([folder_watcher docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 foobot 的导入移至顶层 ([@Quentame] - [#29094]) ([foobot docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 fortigate 的导入移至顶层 ([@Quentame] - [#29093])"}),`
`,(0,r.jsx)(t.li,{children:"将 free_mobile 的导入移至顶层 ([@Quentame] - [#29092]) ([free_mobile docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 dominos 的导入移至顶层 ([@Quentame] - [#29090]) ([dominos docs])"}),`
`,(0,r.jsxs)(t.li,{children:["将 uvc 的导入移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29072]) ([uvc docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 travisci 的导入移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29107]) ([travisci docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 unifi_direct 的导入移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29106]) ([unifi_direct docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 trackr 的导入移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29109]) ([trackr docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 thinkingcleaner 的导入移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29110]) ([thinkingcleaner docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 trafikverket_weatherstation 的导入移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29108]) ([trafikverket_weatherstation docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["为 V3 SimpliSafe 系统添加新属性和服务 (",(0,r.jsx)(t.a,{href:"https://github.com/bachya",rel:"noopener noreferrer",target:"_blank",children:"@bachya"})," - [#28997]) (",(0,r.jsx)(t.a,{href:"/integrations/simplisafe/",children:"simplisafe docs"}),")"]}),`
`,(0,r.jsx)(t.li,{children:"修复 Vicare 导入 ([@rappenze] - [#29071]) ([vicare docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 bluesound 的服务域从'media_player'更新为'bluesound' ([@raman325] - [#29111]) ([bluesound docs])（重大变更）"}),`
`,(0,r.jsx)(t.li,{children:"将 blackbird 的服务域从'media_player'更新为'blackbird' ([@raman325] - [#29112]) ([blackbird docs])（重大变更）"}),`
`,(0,r.jsx)(t.li,{children:"将 epson 的服务域从'media_player'更新为'epson' ([@raman325] - [#29113]) ([epson docs])（重大变更）"}),`
`,(0,r.jsx)(t.li,{children:"StarLine 集成 ([@Anonym-tsk] - [#27197]) ([starline docs])（新集成）"}),`
`,(0,r.jsx)(t.li,{children:"修复贝叶斯传感器中所有实体触发所有观测的问题 ([@sophof] - [#28979]) ([bayesian docs])"}),`
`,(0,r.jsx)(t.li,{children:"为 NZBGet 组件添加后处理任务 ([@alex3305] - [#29027]) ([nzbget docs])"}),`
`,(0,r.jsx)(t.li,{children:"更新 roomba 垃圾桶状态检查 ([@freekode] - [#29030]) ([roomba docs])"}),`
`,(0,r.jsx)(t.li,{children:"移除 alarm_control_panel 的 CODEOWNER ([@colinodell] - [#29114])"}),`
`,(0,r.jsxs)(t.li,{children:["更新 Workday 传感器支持的国家列表 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29000]) ([workday docs])"]}),`
`,(0,r.jsx)(t.li,{children:"允许 rest 传感器列表响应 ([@gjbadros] - [#28835]) ([rest docs])"}),`
`,(0,r.jsxs)(t.li,{children:["将请求同步逻辑移入 GoogleConfig ([@elupus] - [#28227]) (",(0,r.jsx)(t.a,{href:"/integrations/cloud/",children:"cloud docs"}),") (",(0,r.jsx)(t.a,{href:"/integrations/google_assistant/",children:"google_assistant docs"}),")"]}),`
`,(0,r.jsxs)(t.li,{children:["将 tank_utility 的导入移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29119]) (",(0,r.jsx)(t.a,{href:"/integrations/tank_utility/",children:"tank_utility docs"}),")"]}),`
`,(0,r.jsxs)(t.li,{children:["将 temper 的导入移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29118]) ([temper docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 touchline 的导入移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29117]) ([touchline docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 traccar 的导入移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29116]) ([traccar docs])"]}),`
`,(0,r.jsx)(t.li,{children:"UpCloud 更新 ([@scop] - [#28646]) ([upcloud docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 huawei-lte-api 升级到 1.4.4 ([@scop] - [#29130]) ([huawei_lte docs])"}),`
`,(0,r.jsx)(t.li,{children:"将支持的 apprise 版本升级到 0.8.2 ([@caronc] - [#29125]) ([apprise docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 html5 服务移至 html5 域 ([@raman325] - [#29145]) ([html5 docs])（重大变更）"}),`
`,(0,r.jsx)(t.li,{children:"将 nuki 服务移至 nuki 域的 services.yaml 并移除缺失的服务 ([@raman325] - [#29138])"}),`
`,(0,r.jsx)(t.li,{children:"将 elkm1 的服务域从'alarm_control_panel'更新为'elkm1' ([@raman325] - [#29128]) ([elkm1 docs])（重大变更）"}),`
`,(0,r.jsx)(t.li,{children:"将 neato 服务移至 neato 域 ([@raman325] - [#29148]) ([neato docs])（重大变更）"}),`
`,(0,r.jsx)(t.li,{children:"将 icloud 服务移至 icloud 域 ([@raman325] - [#29144]) ([icloud docs])（重大变更）"}),`
`,(0,r.jsx)(t.li,{children:"将 econet 服务移至 econet 域 ([@raman325] - [#29149]) ([econet docs])（重大变更）"}),`
`,(0,r.jsx)(t.li,{children:"将 songpal 服务移至 songpal 域 ([@raman325] - [#29143]) ([songpal docs])（重大变更）"}),`
`,(0,r.jsx)(t.li,{children:"将 facebox 服务移至 facebox 域 ([@raman325] - [#29151]) ([facebox docs])（重大变更）"}),`
`,(0,r.jsx)(t.li,{children:"将 wink 服务定义从 lock 移至 wink 域 ([@raman325] - [#29137]) ([wink docs])（重大变更）"}),`
`,(0,r.jsxs)(t.li,{children:["将 lifx 的服务域从'light'更新为'lifx' ([@raman325] - [#29136]) (",(0,r.jsx)(t.a,{href:"/integrations/lifx/",children:"lifx docs"}),")（重大变更）"]}),`
`,(0,r.jsx)(t.li,{children:"将服务常量移至 const.py，将频道服务移至 channels 域 ([@raman325] - [#29139]) ([channels docs])（重大变更）"}),`
`,(0,r.jsxs)(t.li,{children:["添加 intent 集成以暴露意图处理 API (",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - [#29124]) ([conversation docs])（新集成）"]}),`
`,(0,r.jsx)(t.li,{children:"将 todoist 的服务域从'calendar'更新为'todoist' ([@raman325] - [#29131]) ([todoist docs])（重大变更）"}),`
`,(0,r.jsx)(t.li,{children:"更新 envisalink 服务域 ([@raman325] - [#29126]) ([envisalink docs])（重大变更）"}),`
`,(0,r.jsx)(t.li,{children:"将 mysensors 的服务域从'switch'更新为'mysensor… ([@raman325] - [#29147]) ([mysensors docs])"}),`
`,(0,r.jsx)(t.li,{children:"移除没有设备订阅 ios.notify 的 iOS 警告 ([@TomBrien] - [#29153]) ([ios docs])"}),`
`,(0,r.jsx)(t.li,{children:'为小米 Roborock 扫地机器人添加"轻柔"模式 ([@abmantis] - [#29004]) ([xiaomi_miio docs])'}),`
`,(0,r.jsx)(t.li,{children:"将 mill 的服务域从'climate'更新为'mill' ([@raman325] - [#29132]) ([mill docs])（重大变更）"}),`
`,(0,r.jsx)(t.li,{children:"将 squeezebox 服务移至 squeezebox 域 ([@raman325] - [#29141]) ([squeezebox docs])（重大变更）"}),`
`,(0,r.jsx)(t.li,{children:"添加 opentherm_gw 设备支持 ([@mvn23] - [#28722]) ([opentherm_gw docs])（重大变更）"}),`
`,(0,r.jsx)(t.li,{children:"更新 nuheat 的 services.yaml ([@raman325] - [#29133]) ([nuheat docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 yamaha 服务移至 yamaha 域 ([@raman325] - [#29142]) ([yamaha docs])（重大变更）"}),`
`,(0,r.jsx)(t.li,{children:"将 harmony 的服务域从 'remote' 更新为 'harmony' ([@raman325] - [#29146]) ([harmony docs])"}),`
`,(0,r.jsx)(t.li,{children:"为 matrix 服务添加 services.yaml 描述 ([@raman325] - [#29159])"}),`
`,(0,r.jsx)(t.li,{children:"将 ifttt 的服务域从 'alarm_control_panel' 更新为 'ifttt' ([@raman325] - [#29129]) ([ifttt docs])（重大变更）"}),`
`,(0,r.jsx)(t.li,{children:"为 media_player.turn_on 使用 roku.poweron 方法 ([@bwarden] - [#29123]) ([roku docs])"}),`
`,(0,r.jsx)(t.li,{children:"恢复犹太历节日类型 id 支持 ([@tsvi] - [#29168]) ([jewish_calendar docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 import 移至顶部并为 pilight 添加服务定义 ([@raman325] - [#29163]) ([pilight docs])"}),`
`,(0,r.jsx)(t.li,{children:"缩短连接超时以避免配置流程超时 ([@jjlawren] - [#29172]) ([plex docs])"}),`
`,(0,r.jsxs)(t.li,{children:["处理设备可能为 None 的情况 (",(0,r.jsx)(t.a,{href:"https://github.com/Kane610",rel:"noopener noreferrer",target:"_blank",children:"@Kane610"})," - [#29171]) (",(0,r.jsx)(t.a,{href:"/integrations/deconz/",children:"deconz docs"}),")"]}),`
`,(0,r.jsx)(t.li,{children:"更改 apns 服务域并移除未使用的变量 ([@raman325] - [#29165]) ([apns docs])（重大变更）"}),`
`,(0,r.jsx)(t.li,{children:"将 bluetooth_tracker 的服务名称和域从 'device_tracker' 更新为 'bluetooth_tracker' ([@raman325] - [#29161]) ([bluetooth_tracker docs])（重大变更）"}),`
`,(0,r.jsx)(t.li,{children:"为服务添加 services.yaml 描述 ([@raman325] - [#29160])"}),`
`,(0,r.jsx)(t.li,{children:"将 soundtouch 服务移至 soundtouch 域 ([@raman325] - [#29140]) ([soundtouch docs])（重大变更）"}),`
`,(0,r.jsx)(t.li,{children:"将 wemo 服务移至 wemo 域 ([@raman325] - [#29135]) ([wemo docs])（重大变更）"}),`
`,(0,r.jsx)(t.li,{children:"将 alarmdecoder 的服务域从 'alarm_control_panel' 更新为 'alarmdecoder' ([@raman325] - [#29127]) ([alarmdecoder docs])（重大变更）"}),`
`,(0,r.jsx)(t.li,{children:"为 lutron_caseta 添加风扇支持 ([@djj211] - [#29033]) ([lutron_caseta docs])（新平台）"}),`
`,(0,r.jsxs)(t.li,{children:["修复 mobile app 设备标识符 (",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - [#29173]) (",(0,r.jsx)(t.a,{href:"/integrations/mobile_app/",children:"mobile_app docs"}),")"]}),`
`,(0,r.jsx)(t.li,{children:"更新 demo 服务域和服务描述 ([@raman325] - [#29164]) ([demo docs])（重大变更）"}),`
`,(0,r.jsxs)(t.li,{children:["将 GoogleConfig 初始化移至组件的设置中 ([@elupus] - [#29170]) (",(0,r.jsx)(t.a,{href:"/integrations/google_assistant/",children:"google_assistant docs"}),")"]}),`
`,(0,r.jsx)(t.li,{children:"将 plexwebsocket 升级到 0.0.6 ([@jjlawren] - [#29175]) ([plex docs])"}),`
`,(0,r.jsx)(t.li,{children:"添加对 Somfy 窗帘电机的支持 ([@tetienne] - [#29057]) ([somfy docs])（新平台）"}),`
`,(0,r.jsxs)(t.li,{children:["仅在正在使用云时才创建云用户 (",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - [#29150]) (",(0,r.jsx)(t.a,{href:"/integrations/cloud/",children:"cloud docs"}),")"]}),`
`,(0,r.jsxs)(t.li,{children:["Dsmr reader (",(0,r.jsx)(t.a,{href:"https://github.com/depl0y",rel:"noopener noreferrer",target:"_blank",children:"@depl0y"})," - [#28701]) (",(0,r.jsx)(t.a,{href:"/integrations/dsmr_reader/",children:"dsmr_reader docs"}),") ([fleetgo docs]) ([openhardwaremonitor docs])（新集成）"]}),`
`,(0,r.jsx)(t.li,{children:"为 fritzbox_callmonitor 解析主机名 ([@guillempages] - [#28761]) ([fritzbox_callmonitor docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 psutil 升级到 5.6.6 ([@fabaff] - [#29192]) ([systemmonitor docs])"}),`
`,(0,r.jsxs)(t.li,{children:["将 usgs_earthquakes_feed 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29202]) ([usgs_earthquakes_feed docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 syncthru 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29206]) ([syncthru docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 tapsaff 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29205]) ([tapsaff docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 tautulli 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29204]) ([tautulli docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 tof 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29203]) ([tof docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 volvooncall 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29201]) ([volvooncall docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 vultr 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29200]) ([vultr docs])"]}),`
`,(0,r.jsx)(t.li,{children:"将 youtube_dl 升级到 2019.11.28 ([@fabaff] - [#29199]) ([media_extractor docs])"}),`
`,(0,r.jsxs)(t.li,{children:["将 wirelesstag 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29198]) ([wirelesstag docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 zabbix 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29195]) ([zabbix docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 zhong_hong 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29194]) ([zhong_hong docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 ziggo_mediabox_xl 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29193]) ([ziggo_mediabox_xl docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["处理 Environment Canada 长状态值截断时的 None (",(0,r.jsx)(t.a,{href:"https://github.com/michaeldavie",rel:"noopener noreferrer",target:"_blank",children:"@michaeldavie"})," - [#29208]) (",(0,r.jsx)(t.a,{href:"/integrations/environment_canada/",children:"environment_canada docs"}),")"]}),`
`,(0,r.jsxs)(t.li,{children:["将 xiaomi_aqara 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29196]) ([xiaomi_aqara docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 xiaomi 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29197]) ([xiaomi docs])"]}),`
`,(0,r.jsx)(t.li,{children:"将 NSW Rural Fire Service 集成迁移到异步库 ([@exxamalte] - [#29181]) ([nsw_rural_fire_service_feed docs])"}),`
`,(0,r.jsx)(t.li,{children:"修复 somfy 开关，使其继承 SwitchDevice 而非 ToggleEntity ([@tetienne] - [#29182]) ([somfy docs])"}),`
`,(0,r.jsxs)(t.li,{children:["允许通过温度控制 Tado 热水设备 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29191]) ([tado docs])"]}),`
`,(0,r.jsx)(t.li,{children:"允许关闭 tado 热水器 ([@michaelarnauts] - [#29221]) ([tado docs])"}),`
`,(0,r.jsxs)(t.li,{children:["将 switchbot 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29229]) ([switchbot docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 starlingbank 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29233]) (",(0,r.jsx)(t.a,{href:"/integrations/starlingbank/",children:"starlingbank docs"}),")"]}),`
`,(0,r.jsxs)(t.li,{children:["将 tahoma 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29232]) ([tahoma docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 synologdsm 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29231]) ([synologydsm docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 synology 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29230]) ([synology docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 supla 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29226]) ([supla docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 streamlabswater 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29225]) ([streamlabswater docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 stiebel_eltron 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29224]) ([stiebel_eltron docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 swiss_hydrological_data 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29227]) ([swiss_hydrological_data docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 swiss_public_transport 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29228]) ([swiss_public_transport docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["处理 DSMR Reader 的评审意见 (",(0,r.jsx)(t.a,{href:"https://github.com/depl0y",rel:"noopener noreferrer",target:"_blank",children:"@depl0y"})," - [#29209]) (",(0,r.jsx)(t.a,{href:"/integrations/dsmr_reader/",children:"dsmr_reader docs"}),")"]}),`
`,(0,r.jsxs)(t.li,{children:["将 simplisafe 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29262]) (",(0,r.jsx)(t.a,{href:"/integrations/simplisafe/",children:"simplisafe docs"}),")"]}),`
`,(0,r.jsxs)(t.li,{children:["将 route53 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29273]) ([route53 docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 roomba 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29272]) ([roomba docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 rpi_rf 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29271]) ([rpi_rf docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 rova 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29269]) ([rova docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 russound_rnet 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29268]) ([russound_rnet docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 russound_rio 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29267]) ([russound_rio docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 rpi_gpio_pwm 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29270]) ([rpi_gpio_pwm docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 sabnzbd 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29266]) ([sabnzbd docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 satel_integra 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29263]) ([satel_integra docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 simplepush 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29261]) ([simplepush docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 sht31 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29260]) ([sht31 docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 sensehat 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29259]) ([sensehat docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 tradfri 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29247]) ([tradfri docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 spider 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29249]) ([spider docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 sochain 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29250]) ([sochain docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 smarty 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29251]) ([smarty docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 sisyphus 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29252]) ([sisyphus docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 scsgate 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29257]) ([scsgate docs])"]}),`
`,(0,r.jsx)(t.li,{children:"Neato 减少 API 调用 ([@Santobert] - [#29156]) ([neato docs])"}),`
`,(0,r.jsxs)(t.li,{children:["修复 Espalexa 被识别为 Hue Bridge 的问题 (",(0,r.jsx)(t.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - [#29237]) ([hue docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["为 alarm_control_panel 添加设备触发器 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29068]) ([alarm_control_panel docs])"]}),`
`,(0,r.jsx)(t.li,{children:"修复位置中包含非 ASCII 字符时 Hue 的连接问题 ([@bramkragten] - [#29213]) ([hue docs])"}),`
`,(0,r.jsxs)(t.li,{children:["将 sense 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29258]) ([sense docs])"]}),`
`,(0,r.jsx)(t.li,{children:"在需要更多用户输入时停止 Plex 配置流程的 import ([@jjlawren] - [#29241]) ([plex docs])"}),`
`,(0,r.jsx)(t.li,{children:"为 Huawei LTE 添加二进制传感器支持和移动连接传感器 ([@scop] - [#28226]) ([huawei_lte docs])（新平台）"}),`
`,(0,r.jsxs)(t.li,{children:["将 roku 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29289]) ([roku docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 raincloud 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29283]) ([raincloud docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 rocketchat 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29288]) ([rocketchat docs])"]}),`
`,(0,r.jsx)(t.li,{children:"升级 Tibber 库 ([@Danielhiversen] - [#29290]) ([tibber docs])"}),`
`,(0,r.jsxs)(t.li,{children:["将 ripple 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29287]) ([ripple docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 remote_rpi_gpio 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29286]) ([remote_rpi_gpio docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 recswitch 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29285]) ([recswitch docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 raspyrfm 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29284]) ([raspyrfm docs])"]}),`
`,(0,r.jsx)(t.li,{children:"为 ATEN 环保 PDU 添加 ATEN PE 组件 ([@mtdcr] - [#27960]) ([aten_pe docs])（新集成）"}),`
`,(0,r.jsx)(t.li,{children:"将 mypy 升级到 0.750 ([@scop] - [#29294])"}),`
`,(0,r.jsxs)(t.li,{children:["将 seventeentrack 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29264]) ([seventeentrack docs])"]}),`
`,(0,r.jsx)(t.li,{children:"改进无主机名 Huawei LTE 设备追踪器实体的命名和属性 ([@scop] - [#29281]) ([huawei_lte docs])"}),`
`,(0,r.jsx)(t.li,{children:"限制对 Philips Hue 的并行请求数量 ([@bramkragten] - [#29189]) ([hue docs])"}),`
`,(0,r.jsxs)(t.li,{children:["将意图注册移至独立的集成 (",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - [#29280]) ([conversation docs]) ([cover docs]) ([light docs]) ([shopping_list docs])（重大变更）"]}),`
`,(0,r.jsx)(t.li,{children:"全面改造 Emulated Hue ([@NobleKangaroo] - [#28317]) ([emulated_hue docs])（重大变更）"}),`
`,(0,r.jsxs)(t.li,{children:["为季节传感器添加 name 选项 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29302]) ([season docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["添加能力属性（capability-attributes）(",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - [#29306]) ([light docs])"]}),`
`,(0,r.jsx)(t.li,{children:"在异常时清除 miflora 传感器状态 ([@ferbar] - [#29276]) ([miflora docs])（重大变更）"}),`
`,(0,r.jsxs)(t.li,{children:["内联 MQTT paho 的 import (",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - [#29177]) ([mqtt docs])"]}),`
`,(0,r.jsx)(t.li,{children:"将 xiaomi_miio 的服务域从基础域更新为 xiaomi_miio 域 ([@raman325] - [#29134]) ([xiaomi_miio docs])（重大变更）"}),`
`,(0,r.jsx)(t.li,{children:"添加 Emulated Hue 代码所有者 ([@NobleKangaroo] - [#29319]) ([emulated_hue docs])"}),`
`,(0,r.jsx)(t.li,{children:"Broadlink 遥控器 ([@felipediel] - [#26528]) ([broadlink docs])（新平台）"}),`
`,(0,r.jsxs)(t.li,{children:["将 python_script 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29331]) ([python_script docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 postnl 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29330])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 prezzibenzina 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29329])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 quantum_gateway 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29327]) ([quantum_gateway docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 qnap 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29326]) ([qnap docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 qbittorrent 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29325]) ([qbittorrent docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 plum_lightpad 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29324]) ([plum_lightpad docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 rachio 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29323]) (",(0,r.jsx)(t.a,{href:"/integrations/rachio/",children:"rachio docs"}),")"]}),`
`,(0,r.jsx)(t.li,{children:"改进二进制传感器的 Alexa 接口选择 ([@abmantis] - [#29120]) ([alexa docs])"}),`
`,(0,r.jsx)(t.li,{children:'为 Alexa 添加对 "name" channelMetadata 属性的检查 ([@Dilbert66] - [#29279]) ([alexa docs])'}),`
`,(0,r.jsxs)(t.li,{children:["将 qwikswitch 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29328]) ([qwikswitch docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 radarr 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29322]) ([radarr docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["改进 WLED 对 RGBW 灯带的白色值支持 (",(0,r.jsx)(t.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," - [#29312]) ([wled docs])"]}),`
`,(0,r.jsx)(t.li,{children:'删除错误的 "mdi:brightness-3" ([@Mariusthvdb] - [#29309]) ([moon docs])'}),`
`,(0,r.jsxs)(t.li,{children:["在服务调用中省略实体 ID 时不再选中所有实体 (",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - [#29178])（重大变更）"]}),`
`,(0,r.jsx)(t.li,{children:"更新 heatmiserv3 集成 ([@andylockran] - [#29006]) ([heatmiser docs])（重大变更）"}),`
`,(0,r.jsxs)(t.li,{children:["Google 助手存储已连接的代理 ([@elupus] - [#29158]) (",(0,r.jsx)(t.a,{href:"/integrations/cloud/",children:"cloud docs"}),") (",(0,r.jsx)(t.a,{href:"/integrations/google_assistant/",children:"google_assistant docs"}),")"]}),`
`,(0,r.jsxs)(t.li,{children:["向 Google 报告不可用的实体 ([@elupus] - [#28501]) (",(0,r.jsx)(t.a,{href:"/integrations/google_assistant/",children:"google_assistant docs"}),")"]}),`
`,(0,r.jsx)(t.li,{children:"为 arcam_fmj 集成添加初始测试套件 ([@elupus] - [#29335])"}),`
`,(0,r.jsx)(t.li,{children:"修复 uvloop 警告 ([@pvizeli] - [#29341]) ([stream docs])"}),`
`,(0,r.jsxs)(t.li,{children:["将 pushetta 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29332])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 pencom 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29348]) ([pencom docs])"]}),`
`,(0,r.jsx)(t.li,{children:"为所有 telegram_bot 消息包含消息 id ([@luca-angemi] - [#29315]) ([telegram_bot docs])"}),`
`,(0,r.jsxs)(t.li,{children:["在 prometheus 中忽略温控实体的状态 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29346]) ([prometheus docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 owlet 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29352])"]}),`
`,(0,r.jsxs)(t.li,{children:["渲染复杂模板对象时保持非模板值不变 (",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - [#29353])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 opple 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29372]) ([opple docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 orvibo 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29371]) ([orvibo docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 nut 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29368]) ([nut docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 mycroft 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29355]) ([mycroft docs])"]}),`
`,(0,r.jsx)(t.li,{children:"将 enturclient 升级到 0.2.1 ([@hfurubotten] - [#29375]) ([entur_public_transport docs])"}),`
`,(0,r.jsxs)(t.li,{children:["移除 mobile_app 对云的依赖 (",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - [#29373]) (",(0,r.jsx)(t.a,{href:"/integrations/mobile_app/",children:"mobile_app docs"}),")（重大变更）"]}),`
`,(0,r.jsxs)(t.li,{children:["将 opensensemap 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29370]) ([opensensemap docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 mystrom 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29356]) ([mystrom docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 nello 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29361]) ([nello docs]) ([nello docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 nederlandse_spoorwegen 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29360]) ([nederlandse_spoorwegen docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 nanoleaf 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29359]) ([nanoleaf docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 nad 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29358]) ([nad docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 n26 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29357]) ([n26 docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 netdata 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29362]) ([netdata docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 netio 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29363]) ([netio docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 nmap_tracker 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29364]) ([nmap_tracker docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 nmbs 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29365]) ([nmbs docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 noaa_tides 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29366]) ([noaa_tides docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 nuimo_controller 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29367])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 openhome 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29369]) ([openhome docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["允许位置更新中的负海拔值 (",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - [#29381]) (",(0,r.jsx)(t.a,{href:"/integrations/mobile_app/",children:"mobile_app docs"}),")"]}),`
`,(0,r.jsxs)(t.li,{children:["将 lametric 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29406]) ([lametric docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 lacrosse 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29405]) ([lacrosse docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 kwb 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29404]) ([kwb docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 kiwi 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29403]) ([kiwi docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 iota 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29399]) ([iota docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 lauch_library 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29383]) ([launch_library docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 lg_netcast 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29384]) ([lg_netcast docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 lightwave 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29385]) ([lightwave docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 limitlessled 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29386]) ([limitlessled docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 london_underground 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29387]) ([london_underground docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 luci 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29388]) ([luci docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 lutron 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29389]) ([lutron docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 lutron_caseta 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29390]) ([lutron_caseta docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 lyft 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29391]) ([lyft docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 matrix 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29392]) ([matrix docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 maxcube 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29393]) ([maxcube docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 meteo_france 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29394]) ([meteo_france docs]) ([meteoalarm docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 microsoft 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29395]) ([microsoft docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 modem_callerid 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29396]) ([modem_callerid docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 keenetic-ndms2 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29400]) ([keenetic_ndms2 docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 irish_rail_transport 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29401]) ([irish_rail_transport docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 joaoapps_join 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29402]) ([joaoapps_join docs])"]}),`
`,(0,r.jsx)(t.li,{children:"将 psutil 升级到 5.6.7 ([@fabaff] - [#29407]) ([systemmonitor docs])"}),`
`,(0,r.jsxs)(t.li,{children:["将 iglo 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29424]) ([iglo docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 idteck_prox 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29423]) ([idteck_prox docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 gogogate2 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29411]) ([gogogate2 docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 hydrawise 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29421]) ([hydrawise docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 ihc 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29425]) ([ihc docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 ialarm 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29422])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 gitter 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29412]) ([gitter docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 homeworks 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29418]) ([homeworks docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 gpmdp 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29413]) ([gpmdp docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 greeneye_monitor 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29414]) ([greeneye_monitor docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 gstreamer 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29415]) ([gstreamer docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 habitica 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29416]) ([habitica docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 hikvision 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29417]) ([hikvision docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 horizon 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29419]) ([horizon docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 hunterdouglas_powerview 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29420]) ([hunterdouglas_powerview docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 gearbest 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29432])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 fleetgo 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29431]) ([fleetgo docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 fints 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29429]) ([fints docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 fastdotcom 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29428]) ([fastdotcom docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 familyhub 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29427]) ([familyhub docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 etherscan 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29426]) ([etherscan docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 fixer 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29430]) ([fixer docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 danfoss_air 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29435]) ([danfoss_air docs])"]}),`
`,(0,r.jsx)(t.li,{children:"将前端更新到 20191204.0 ([@bramkragten] - [#29461]) ([frontend docs])"}),`
`,(0,r.jsxs)(t.li,{children:["将 litejet 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29481]) ([litejet docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 tuya 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29467]) ([tuya docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 zoneminder 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29468]) ([zoneminder docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 point 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29470]) ([point docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 ps4 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29471]) ([ps4 docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 rainmachine 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29472]) ([rainmachine docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 random 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29473]) ([random docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 ring 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29474]) (",(0,r.jsx)(t.a,{href:"/integrations/ring/",children:"ring docs"}),")"]}),`
`,(0,r.jsxs)(t.li,{children:["将 skybell 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29475]) ([skybell docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 mhz19 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29478]) ([mhz19 docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 mfi 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29479]) ([mfi docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 mailgun 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29480]) ([mailgun docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 logi_circle 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29482]) ([logi_circle docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 hlk_sw16 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29483]) ([hlk_sw16 docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 history 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29484]) ([history docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 geo_json_events 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29486]) ([geo_json_events docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 emulated_hue 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29488]) ([emulated_roku docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 deconz 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29489]) (",(0,r.jsx)(t.a,{href:"/integrations/deconz/",children:"deconz docs"}),")"]}),`
`,(0,r.jsxs)(t.li,{children:["将 daikin 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29490]) ([daikin docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 somfy_mylink 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29464]) ([somfy_mylink docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 solaredge 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29463]) ([solaredge docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 entur_public_transport 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29459]) ([entur_public_transport docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 environment_canada 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29458]) (",(0,r.jsx)(t.a,{href:"/integrations/environment_canada/",children:"environment_canada docs"}),")"]}),`
`,(0,r.jsxs)(t.li,{children:["将 sonarr 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29462]) ([sonarr docs])"]}),`
`,(0,r.jsx)(t.li,{children:"修复无法获取 MAC 地址的 Huawei LTE 的设置问题 ([@scop] - [#29455]) ([huawei_lte docs])"}),`
`,(0,r.jsxs)(t.li,{children:["将 emby 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29453]) ([emby docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 eq3btsmart 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29456]) ([eq3btsmart docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 enigma2 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29452]) ([enigma2 docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 enocean 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29451]) ([enocean docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 envisalink 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29457]) ([envisalink docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 enphase_envoy 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29450]) ([enphase_envoy docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 egardia 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29448]) ([egardia docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 eight_sleep 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29447]) ([eight_sleep docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 eternalegypt 更新到 0.0.11 (",(0,r.jsx)(t.a,{href:"https://github.com/amelchio",rel:"noopener noreferrer",target:"_blank",children:"@amelchio"})," - [#29446]) ([netgear_lte docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 duke_energy 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29445])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 dunehd 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29444]) ([dunehd docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 dlink 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29443]) ([dlink docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 doorbird 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29442]) ([doorbird docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 directv 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29441]) ([directv docs]) ([directv docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 datadog 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29440]) ([datadog docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 deluge 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29438]) ([deluge docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 clementine 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29437]) ([clementine docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 asuswrt 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29436]) ([asuswrt docs])"]}),`
`,(0,r.jsxs)(t.li,{children:["将 canary 的 import 移至顶部 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29449]) ([canary docs])"]}),`
`,(0,r.jsx)(t.li,{children:"将 iperf3 改为每次运行测试时生成新的客户端 ([@rohankapoorcom] - [#29495]) ([iperf3 docs])"}),`
`,(0,r.jsx)(t.li,{children:"更新 pyhomematic ([@danielperna84] - [#29477]) ([homematic docs])"}),`
`,(0,r.jsxs)(t.li,{children:["限制 HomeKit 温控器可用的制热/制冷模式 ([@neffs] - [#28586]) (",(0,r.jsx)(t.a,{href:"/integrations/homekit/",children:"homekit docs"}),")（测试版修复）"]}),`
`,(0,r.jsx)(t.li,{children:"增加 somfy 的 SCAN_INTERVAL ([@tetienne] - [#29524]) ([somfy docs])（测试版修复）"}),`
`,(0,r.jsx)(t.li,{children:"将 georss_generic_client 升级到 0.3 ([@exxamalte] - [#29532]) ([geo_rss_events docs])（测试版修复）"}),`
`,(0,r.jsx)(t.li,{children:"Huawei LTE 设备追踪器修复 ([@scop] - [#29551]) ([huawei_lte docs])（测试版修复）"}),`
`,(0,r.jsx)(t.li,{children:"更改 device_info 的来源 ([@Santobert] - [#29570]) ([neato docs])（测试版修复）"}),`
`,(0,r.jsxs)(t.li,{children:["仅在默认启用与实体启用状态不同时才更新 disabled_by (",(0,r.jsx)(t.a,{href:"https://github.com/Kane610",rel:"noopener noreferrer",target:"_blank",children:"@Kane610"})," - [#29643]) (",(0,r.jsx)(t.a,{href:"/integrations/unifi/",children:"unifi docs"}),")（测试版修复）"]}),`
`,(0,r.jsx)(t.li,{children:"修复 Starline 温度传感器的 unit_of_measurement ([@Anonym-tsk] - [#29740]) ([starline docs])（测试版修复）"}),`
`,(0,r.jsxs)(t.li,{children:["HomeAssistant-pyozw 0.1.7 ([@pvizeli] - [#29743]) (",(0,r.jsx)(t.a,{href:"/integrations/zwave/",children:"zwave docs"}),")（测试版修复）"]}),`
`,(0,r.jsx)(t.li,{children:"将前端更新到 20191204.1 ([@bramkragten] - [#29787]) ([frontend docs])（测试版修复）"}),`
`,(0,r.jsx)(t.li,{children:"将 Roku 升级到 4.0.0 ([@bwarden] - [#29809]) ([roku docs])（测试版修复）"}),`
`,(0,r.jsxs)(t.li,{children:["添加 user-agent 以修复 dwd_weather_warnings 的设置错误 (",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"})," - [#29596]) ([dwd_weather_warnings docs])（测试版修复）"]}),`
`,(0,r.jsxs)(t.li,{children:["添加更多日志以帮助未来的调试 (",(0,r.jsx)(t.a,{href:"https://github.com/Kane610",rel:"noopener noreferrer",target:"_blank",children:"@Kane610"})," - [#29800]) (",(0,r.jsx)(t.a,{href:"/integrations/unifi/",children:"unifi docs"}),")（测试版修复）"]}),`
`,(0,r.jsxs)(t.li,{children:["UniFi - 在 UniFi 有线连接出现 bug 时遵循检测时间 (",(0,r.jsx)(t.a,{href:"https://github.com/Kane610",rel:"noopener noreferrer",target:"_blank",children:"@Kane610"})," - [#29820]) (",(0,r.jsx)(t.a,{href:"/integrations/unifi/",children:"unifi docs"}),")（测试版修复）"]}),`
`,(0,r.jsxs)(t.li,{children:["UniFi - 处理已禁用的交换机 (",(0,r.jsx)(t.a,{href:"https://github.com/Kane610",rel:"noopener noreferrer",target:"_blank",children:"@Kane610"})," - [#29824]) (",(0,r.jsx)(t.a,{href:"/integrations/unifi/",children:"unifi docs"}),")（测试版修复）"]}),`
`,(0,r.jsxs)(t.li,{children:[`移除 uvloop 事件策略 ([@pvizeli] - [#29835])（测试版修复）
[#24619]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/24619",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/24619"}),`
[#26099]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/26099",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/26099"}),`
[#26528]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/26528",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/26528"}),`
[#26781]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/26781",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/26781"}),`
[#26901]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/26901",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/26901"}),`
[#27040]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27040",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27040"}),`
[#27045]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27045",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27045"}),`
[#27064]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27064",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27064"}),`
[#27197]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27197",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27197"}),`
[#27235]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27235",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27235"}),`
[#27315]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27315",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27315"}),`
[#27751]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27751",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27751"}),`
[#27780]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27780",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27780"}),`
[#27855]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27855",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27855"}),`
[#27960]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27960",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27960"}),`
[#27963]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27963",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27963"}),`
[#28153]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28153",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28153"}),`
[#28213]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28213",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28213"}),`
[#28218]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28218",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28218"}),`
[#28221]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28221",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28221"}),`
[#28226]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28226",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28226"}),`
[#28227]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28227",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28227"}),`
[#28253]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28253",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28253"}),`
[#28272]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28272",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28272"}),`
[#28297]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28297",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28297"}),`
[#28309]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28309",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28309"}),`
[#28317]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28317",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28317"}),`
[#28341]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28341",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28341"}),`
[#28474]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28474",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28474"}),`
[#28483]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28483",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28483"}),`
[#28501]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28501",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28501"}),`
[#28521]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28521",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28521"}),`
[#28560]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28560",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28560"}),`
[#28586]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28586",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28586"}),`
[#28635]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28635",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28635"}),`
[#28641]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28641",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28641"}),`
[#28646]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28646",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28646"}),`
[#28653]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28653",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28653"}),`
[#28655]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28655",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28655"}),`
[#28656]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28656",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28656"}),`
[#28660]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28660",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28660"}),`
[#28672]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28672",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28672"}),`
[#28684]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28684",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28684"}),`
[#28695]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28695",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28695"}),`
[#28696]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28696",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28696"}),`
[#28701]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28701",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28701"}),`
[#28702]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28702",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28702"}),`
[#28715]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28715",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28715"}),`
[#28721]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28721",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28721"}),`
[#28722]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28722",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28722"}),`
[#28728]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28728",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28728"}),`
[#28732]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28732",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28732"}),`
[#28742]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28742",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28742"}),`
[#28743]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28743",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28743"}),`
[#28748]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28748",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28748"}),`
[#28751]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28751",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28751"}),`
[#28756]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28756",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28756"}),`
[#28757]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28757",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28757"}),`
[#28758]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28758",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28758"}),`
[#28759]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28759",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28759"}),`
[#28761]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28761",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28761"}),`
[#28763]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28763",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28763"}),`
[#28765]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28765",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28765"}),`
[#28767]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28767",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28767"}),`
[#28785]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28785",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28785"}),`
[#28786]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28786",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28786"}),`
[#28788]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28788",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28788"}),`
[#28793]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28793",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28793"}),`
[#28798]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28798",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28798"}),`
[#28807]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28807",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28807"}),`
[#28809]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28809",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28809"}),`
[#28810]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28810",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28810"}),`
[#28816]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28816",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28816"}),`
[#28817]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28817",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28817"}),`
[#28818]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28818",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28818"}),`
[#28819]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28819",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28819"}),`
[#28820]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28820",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28820"}),`
[#28823]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28823",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28823"}),`
[#28830]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28830",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28830"}),`
[#28835]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28835",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28835"}),`
[#28841]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28841",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28841"}),`
[#28849]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28849",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28849"}),`
[#28851]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28851",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28851"}),`
[#28857]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28857",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28857"}),`
[#28859]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28859",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28859"}),`
[#28860]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28860",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28860"}),`
[#28861]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28861",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28861"}),`
[#28862]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28862",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28862"}),`
[#28864]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28864",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28864"}),`
[#28869]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28869",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28869"}),`
[#28874]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28874",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28874"}),`
[#28879]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28879",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28879"}),`
[#28880]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28880",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28880"}),`
[#28883]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28883",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28883"}),`
[#28885]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28885",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28885"}),`
[#28886]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28886",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28886"}),`
[#28887]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28887",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28887"}),`
[#28888]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28888",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28888"}),`
[#28889]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28889",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28889"}),`
[#28890]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28890",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28890"}),`
[#28907]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28907",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28907"}),`
[#28911]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28911",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28911"}),`
[#28933]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28933",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28933"}),`
[#28934]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28934",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28934"}),`
[#28939]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28939",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28939"}),`
[#28941]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28941",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28941"}),`
[#28946]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28946",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28946"}),`
[#28948]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28948",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28948"}),`
[#28958]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28958",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28958"}),`
[#28964]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28964",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28964"}),`
[#28965]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28965",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28965"}),`
[#28974]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28974",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28974"}),`
[#28976]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28976",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28976"}),`
[#28979]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28979",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28979"}),`
[#28980]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28980",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28980"}),`
[#28983]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28983",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28983"}),`
[#28984]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28984",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28984"}),`
[#28985]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28985",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28985"}),`
[#28986]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28986",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28986"}),`
[#28988]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28988",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28988"}),`
[#28989]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28989",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28989"}),`
[#28990]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28990",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28990"}),`
[#28993]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28993",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28993"}),`
[#28995]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28995",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28995"}),`
[#28997]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28997",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28997"}),`
[#28998]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28998",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28998"}),`
[#29000]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29000",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29000"}),`
[#29001]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29001",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29001"}),`
[#29003]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29003",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29003"}),`
[#29004]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29004",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29004"}),`
[#29006]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29006",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29006"}),`
[#29009]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29009",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29009"}),`
[#29012]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29012",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29012"}),`
[#29014]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29014",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29014"}),`
[#29016]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29016",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29016"}),`
[#29017]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29017",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29017"}),`
[#29020]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29020",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29020"}),`
[#29021]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29021",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29021"}),`
[#29022]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29022",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29022"}),`
[#29023]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29023",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29023"}),`
[#29025]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29025",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29025"}),`
[#29026]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29026",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29026"}),`
[#29027]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29027",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29027"}),`
[#29029]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29029",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29029"}),`
[#29030]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29030",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29030"}),`
[#29033]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29033",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29033"}),`
[#29038]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29038",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29038"}),`
[#29041]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29041",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29041"}),`
[#29042]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29042",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29042"}),`
[#29045]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29045",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29045"}),`
[#29046]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29046",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29046"}),`
[#29047]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29047",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29047"}),`
[#29048]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29048",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29048"}),`
[#29049]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29049",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29049"}),`
[#29050]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29050",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29050"}),`
[#29052]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29052",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29052"}),`
[#29053]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29053",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29053"}),`
[#29054]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29054",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29054"}),`
[#29055]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29055",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29055"}),`
[#29056]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29056",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29056"}),`
[#29057]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29057",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29057"}),`
[#29058]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29058",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29058"}),`
[#29059]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29059",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29059"}),`
[#29060]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29060",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29060"}),`
[#29061]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29061",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29061"}),`
[#29064]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29064",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29064"}),`
[#29065]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29065",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29065"}),`
[#29068]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29068",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29068"}),`
[#29071]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29071",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29071"}),`
[#29072]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29072",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29072"}),`
[#29073]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29073",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29073"}),`
[#29074]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29074",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29074"}),`
[#29075]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29075",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29075"}),`
[#29076]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29076",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29076"}),`
[#29077]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29077",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29077"}),`
[#29080]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29080",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29080"}),`
[#29081]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29081",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29081"}),`
[#29082]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29082",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29082"}),`
[#29083]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29083",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29083"}),`
[#29085]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29085",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29085"}),`
[#29086]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29086",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29086"}),`
[#29089]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29089",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29089"}),`
[#29090]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29090",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29090"}),`
[#29092]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29092",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29092"}),`
[#29093]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29093",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29093"}),`
[#29094]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29094",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29094"}),`
[#29095]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29095",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29095"}),`
[#29096]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29096",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29096"}),`
[#29097]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29097",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29097"}),`
[#29099]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29099",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29099"}),`
[#29100]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29100",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29100"}),`
[#29102]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29102",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29102"}),`
[#29103]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29103",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29103"}),`
[#29104]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29104",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29104"}),`
[#29105]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29105",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29105"}),`
[#29106]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29106",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29106"}),`
[#29107]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29107",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29107"}),`
[#29108]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29108",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29108"}),`
[#29109]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29109",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29109"}),`
[#29110]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29110",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29110"}),`
[#29111]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29111",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29111"}),`
[#29112]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29112",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29112"}),`
[#29113]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29113",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29113"}),`
[#29114]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29114",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29114"}),`
[#29116]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29116",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29116"}),`
[#29117]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29117",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29117"}),`
[#29118]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29118",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29118"}),`
[#29119]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29119",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29119"}),`
[#29120]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29120",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29120"}),`
[#29123]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29123",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29123"}),`
[#29124]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29124",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29124"}),`
[#29125]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29125",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29125"}),`
[#29126]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29126",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29126"}),`
[#29127]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29127",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29127"}),`
[#29128]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29128",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29128"}),`
[#29129]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29129",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29129"}),`
[#29130]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29130",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29130"}),`
[#29131]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29131",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29131"}),`
[#29132]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29132",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29132"}),`
[#29133]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29133",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29133"}),`
[#29134]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29134",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29134"}),`
[#29135]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29135",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29135"}),`
[#29136]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29136",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29136"}),`
[#29137]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29137",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29137"}),`
[#29138]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29138",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29138"}),`
[#29139]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29139",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29139"}),`
[#29140]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29140",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29140"}),`
[#29141]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29141",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29141"}),`
[#29142]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29142",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29142"}),`
[#29143]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29143",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29143"}),`
[#29144]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29144",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29144"}),`
[#29145]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29145",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29145"}),`
[#29146]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29146",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29146"}),`
[#29147]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29147",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29147"}),`
[#29148]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29148",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29148"}),`
[#29149]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29149",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29149"}),`
[#29150]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29150",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29150"}),`
[#29151]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29151",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29151"}),`
[#29153]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29153",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29153"}),`
[#29156]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29156",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29156"}),`
[#29158]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29158",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29158"}),`
[#29159]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29159",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29159"}),`
[#29160]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29160",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29160"}),`
[#29161]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29161",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29161"}),`
[#29163]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29163",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29163"}),`
[#29164]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29164",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29164"}),`
[#29165]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29165",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29165"}),`
[#29168]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29168",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29168"}),`
[#29170]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29170",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29170"}),`
[#29171]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29171",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29171"}),`
[#29172]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29172",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29172"}),`
[#29173]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29173",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29173"}),`
[#29175]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29175",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29175"}),`
[#29177]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29177",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29177"}),`
[#29178]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29178",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29178"}),`
[#29181]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29181",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29181"}),`
[#29182]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29182",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29182"}),`
[#29189]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29189",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29189"}),`
[#29191]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29191",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29191"}),`
[#29192]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29192",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29192"}),`
[#29193]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29193",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29193"}),`
[#29194]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29194",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29194"}),`
[#29195]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29195",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29195"}),`
[#29196]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29196",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29196"}),`
[#29197]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29197",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29197"}),`
[#29198]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29198",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29198"}),`
[#29199]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29199",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29199"}),`
[#29200]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29200",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29200"}),`
[#29201]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29201",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29201"}),`
[#29202]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29202",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29202"}),`
[#29203]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29203",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29203"}),`
[#29204]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29204",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29204"}),`
[#29205]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29205",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29205"}),`
[#29206]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29206",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29206"}),`
[#29208]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29208",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29208"}),`
[#29209]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29209",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29209"}),`
[#29213]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29213",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29213"}),`
[#29221]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29221",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29221"}),`
[#29224]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29224",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29224"}),`
[#29225]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29225",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29225"}),`
[#29226]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29226",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29226"}),`
[#29227]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29227",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29227"}),`
[#29228]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29228",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29228"}),`
[#29229]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29229",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29229"}),`
[#29230]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29230",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29230"}),`
[#29231]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29231",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29231"}),`
[#29232]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29232",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29232"}),`
[#29233]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29233",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29233"}),`
[#29237]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29237",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29237"}),`
[#29241]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29241",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29241"}),`
[#29247]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29247",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29247"}),`
[#29249]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29249",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29249"}),`
[#29250]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29250",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29250"}),`
[#29251]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29251",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29251"}),`
[#29252]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29252",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29252"}),`
[#29257]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29257",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29257"}),`
[#29258]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29258",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29258"}),`
[#29259]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29259",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29259"}),`
[#29260]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29260",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29260"}),`
[#29261]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29261",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29261"}),`
[#29262]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29262",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29262"}),`
[#29263]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29263",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29263"}),`
[#29264]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29264",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29264"}),`
[#29266]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29266",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29266"}),`
[#29267]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29267",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29267"}),`
[#29268]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29268",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29268"}),`
[#29269]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29269",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29269"}),`
[#29270]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29270",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29270"}),`
[#29271]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29271",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29271"}),`
[#29272]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29272",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29272"}),`
[#29273]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29273",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29273"}),`
[#29276]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29276",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29276"}),`
[#29279]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29279",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29279"}),`
[#29280]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29280",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29280"}),`
[#29281]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29281",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29281"}),`
[#29283]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29283",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29283"}),`
[#29284]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29284",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29284"}),`
[#29285]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29285",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29285"}),`
[#29286]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29286",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29286"}),`
[#29287]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29287",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29287"}),`
[#29288]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29288",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29288"}),`
[#29289]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29289",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29289"}),`
[#29290]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29290",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29290"}),`
[#29294]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29294",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29294"}),`
[#29302]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29302",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29302"}),`
[#29306]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29306",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29306"}),`
[#29309]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29309",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29309"}),`
[#29312]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29312",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29312"}),`
[#29315]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29315",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29315"}),`
[#29319]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29319",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29319"}),`
[#29322]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29322",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29322"}),`
[#29323]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29323",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29323"}),`
[#29324]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29324",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29324"}),`
[#29325]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29325",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29325"}),`
[#29326]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29326",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29326"}),`
[#29327]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29327",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29327"}),`
[#29328]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29328",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29328"}),`
[#29329]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29329",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29329"}),`
[#29330]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29330",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29330"}),`
[#29331]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29331",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29331"}),`
[#29332]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29332",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29332"}),`
[#29335]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29335",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29335"}),`
[#29341]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29341",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29341"}),`
[#29346]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29346",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29346"}),`
[#29348]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29348",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29348"}),`
[#29352]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29352",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29352"}),`
[#29353]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29353",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29353"}),`
[#29355]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29355",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29355"}),`
[#29356]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29356",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29356"}),`
[#29357]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29357",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29357"}),`
[#29358]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29358",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29358"}),`
[#29359]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29359",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29359"}),`
[#29360]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29360",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29360"}),`
[#29361]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29361",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29361"}),`
[#29362]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29362",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29362"}),`
[#29363]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29363",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29363"}),`
[#29364]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29364",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29364"}),`
[#29365]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29365",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29365"}),`
[#29366]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29366",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29366"}),`
[#29367]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29367",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29367"}),`
[#29368]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29368",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29368"}),`
[#29369]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29369",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29369"}),`
[#29370]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29370",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29370"}),`
[#29371]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29371",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29371"}),`
[#29372]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29372",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29372"}),`
[#29373]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29373",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29373"}),`
[#29375]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29375",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29375"}),`
[#29381]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29381",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29381"}),`
[#29383]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29383",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29383"}),`
[#29384]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29384",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29384"}),`
[#29385]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29385",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29385"}),`
[#29386]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29386",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29386"}),`
[#29387]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29387",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29387"}),`
[#29388]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29388",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29388"}),`
[#29389]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29389",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29389"}),`
[#29390]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29390",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29390"}),`
[#29391]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29391",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29391"}),`
[#29392]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29392",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29392"}),`
[#29393]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29393",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29393"}),`
[#29394]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29394",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29394"}),`
[#29395]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29395",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29395"}),`
[#29396]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29396",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29396"}),`
[#29399]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29399",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29399"}),`
[#29400]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29400",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29400"}),`
[#29401]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29401",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29401"}),`
[#29402]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29402",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29402"}),`
[#29403]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29403",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29403"}),`
[#29404]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29404",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29404"}),`
[#29405]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29405",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29405"}),`
[#29406]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29406",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29406"}),`
[#29407]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29407",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29407"}),`
[#29411]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29411",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29411"}),`
[#29412]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29412",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29412"}),`
[#29413]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29413",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29413"}),`
[#29414]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29414",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29414"}),`
[#29415]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29415",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29415"}),`
[#29416]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29416",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29416"}),`
[#29417]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29417",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29417"}),`
[#29418]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29418",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29418"}),`
[#29419]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29419",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29419"}),`
[#29420]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29420",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29420"}),`
[#29421]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29421",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29421"}),`
[#29422]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29422",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29422"}),`
[#29423]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29423",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29423"}),`
[#29424]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29424",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29424"}),`
[#29425]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29425",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29425"}),`
[#29426]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29426",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29426"}),`
[#29427]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29427",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29427"}),`
[#29428]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29428",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29428"}),`
[#29429]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29429",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29429"}),`
[#29430]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29430",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29430"}),`
[#29431]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29431",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29431"}),`
[#29432]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29432",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29432"}),`
[#29435]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29435",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29435"}),`
[#29436]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29436",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29436"}),`
[#29437]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29437",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29437"}),`
[#29438]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29438",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29438"}),`
[#29440]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29440",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29440"}),`
[#29441]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29441",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29441"}),`
[#29442]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29442",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29442"}),`
[#29443]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29443",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29443"}),`
[#29444]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29444",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29444"}),`
[#29445]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29445",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29445"}),`
[#29446]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29446",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29446"}),`
[#29447]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29447",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29447"}),`
[#29448]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29448",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29448"}),`
[#29449]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29449",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29449"}),`
[#29450]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29450",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29450"}),`
[#29451]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29451",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29451"}),`
[#29452]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29452",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29452"}),`
[#29453]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29453",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29453"}),`
[#29455]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29455",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29455"}),`
[#29456]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29456",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29456"}),`
[#29457]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29457",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29457"}),`
[#29458]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29458",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29458"}),`
[#29459]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29459",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29459"}),`
[#29461]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29461",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29461"}),`
[#29462]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29462",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29462"}),`
[#29463]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29463",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29463"}),`
[#29464]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29464",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29464"}),`
[#29467]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29467",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29467"}),`
[#29468]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29468",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29468"}),`
[#29470]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29470",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29470"}),`
[#29471]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29471",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29471"}),`
[#29472]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29472",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29472"}),`
[#29473]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29473",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29473"}),`
[#29474]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29474",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29474"}),`
[#29475]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29475",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29475"}),`
[#29477]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29477",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29477"}),`
[#29478]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29478",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29478"}),`
[#29479]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29479",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29479"}),`
[#29480]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29480",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29480"}),`
[#29481]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29481",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29481"}),`
[#29482]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29482",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29482"}),`
[#29483]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29483",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29483"}),`
[#29484]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29484",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29484"}),`
[#29486]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29486",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29486"}),`
[#29488]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29488",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29488"}),`
[#29489]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29489",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29489"}),`
[#29490]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29490",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29490"}),`
[#29495]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29495",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29495"}),`
[#29524]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29524",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29524"}),`
[#29532]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29532",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29532"}),`
[#29551]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29551",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29551"}),`
[#29570]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29570",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29570"}),`
[#29596]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29596",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29596"}),`
[#29643]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29643",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29643"}),`
[#29740]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29740",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29740"}),`
[#29743]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29743",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29743"}),`
[#29787]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29787",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29787"}),`
[#29800]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29800",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29800"}),`
[#29809]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29809",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29809"}),`
[#29820]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29820",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29820"}),`
[#29824]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29824",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29824"}),`
[#29835]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/29835",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/29835"}),`
[@adminiuga]: `,(0,r.jsx)(t.a,{href:"https://github.com/Adminiuga",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Adminiuga"}),`
[@anonym-tsk]: `,(0,r.jsx)(t.a,{href:"https://github.com/Anonym-tsk",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Anonym-tsk"}),`
[@bkpepe]: `,(0,r.jsx)(t.a,{href:"https://github.com/BKPepe",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/BKPepe"}),`
[@bouni]: `,(0,r.jsx)(t.a,{href:"https://github.com/Bouni",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Bouni"}),`
`,(0,r.jsx)(t.a,{href:"https://github.com/ChrisMandich",rel:"noopener noreferrer",target:"_blank",children:"@chrismandich"}),": ",(0,r.jsx)(t.a,{href:"https://github.com/ChrisMandich",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/ChrisMandich"}),`
[@danielhiversen]: `,(0,r.jsx)(t.a,{href:"https://github.com/Danielhiversen",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Danielhiversen"}),`
[@dilbert66]: `,(0,r.jsx)(t.a,{href:"https://github.com/Dilbert66",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Dilbert66"}),`
[@harlemsquirrel]: `,(0,r.jsx)(t.a,{href:"https://github.com/HarlemSquirrel",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/HarlemSquirrel"}),`
[@jaynewstrom]: `,(0,r.jsx)(t.a,{href:"https://github.com/JayNewstrom",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/JayNewstrom"}),`
[@jefflirion]: `,(0,r.jsx)(t.a,{href:"https://github.com/JeffLIrion",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/JeffLIrion"}),`
[@k4ds3]: `,(0,r.jsx)(t.a,{href:"https://github.com/K4ds3",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/K4ds3"}),`
`,(0,r.jsx)(t.a,{href:"https://github.com/Kane610",rel:"noopener noreferrer",target:"_blank",children:"@kane610"}),": ",(0,r.jsx)(t.a,{href:"https://github.com/Kane610",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Kane610"}),`
[@mariusthvdb]: `,(0,r.jsx)(t.a,{href:"https://github.com/Mariusthvdb",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Mariusthvdb"}),`
[@misiu]: `,(0,r.jsx)(t.a,{href:"https://github.com/Misiu",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Misiu"}),`
[@mryck]: `,(0,r.jsx)(t.a,{href:"https://github.com/Mryck",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Mryck"}),`
[@noblekangaroo]: `,(0,r.jsx)(t.a,{href:"https://github.com/NobleKangaroo",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/NobleKangaroo"}),`
[@ottowinter]: `,(0,r.jsx)(t.a,{href:"https://github.com/OttoWinter",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/OttoWinter"}),`
[@pedrolamas]: `,(0,r.jsx)(t.a,{href:"https://github.com/PedroLamas",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/PedroLamas"}),`
[@quentame]: `,(0,r.jsx)(t.a,{href:"https://github.com/Quentame",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Quentame"}),`
[@romkabouter]: `,(0,r.jsx)(t.a,{href:"https://github.com/Romkabouter",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Romkabouter"}),`
[@snoof85]: `,(0,r.jsx)(t.a,{href:"https://github.com/SNoof85",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/SNoof85"}),`
[@santobert]: `,(0,r.jsx)(t.a,{href:"https://github.com/Santobert",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Santobert"}),`
[@shulyaka]: `,(0,r.jsx)(t.a,{href:"https://github.com/Shulyaka",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Shulyaka"}),`
[@sukramj]: `,(0,r.jsx)(t.a,{href:"https://github.com/SukramJ",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/SukramJ"}),`
[@tombrien]: `,(0,r.jsx)(t.a,{href:"https://github.com/TomBrien",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/TomBrien"}),`
[@usa-reddragon]: `,(0,r.jsx)(t.a,{href:"https://github.com/USA-RedDragon",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/USA-RedDragon"}),`
[@abmantis]: `,(0,r.jsx)(t.a,{href:"https://github.com/abmantis",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/abmantis"}),`
[@adamchengtkc]: `,(0,r.jsx)(t.a,{href:"https://github.com/adamchengtkc",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/adamchengtkc"}),`
[@adrum]: `,(0,r.jsx)(t.a,{href:"https://github.com/adrum",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/adrum"}),`
[@akasma74]: `,(0,r.jsx)(t.a,{href:"https://github.com/akasma74",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/akasma74"}),`
[@alandtse]: `,(0,r.jsx)(t.a,{href:"https://github.com/alandtse",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/alandtse"}),`
[@alex3305]: `,(0,r.jsx)(t.a,{href:"https://github.com/alex3305",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/alex3305"}),`
`,(0,r.jsx)(t.a,{href:"https://github.com/amelchio",rel:"noopener noreferrer",target:"_blank",children:"@amelchio"}),": ",(0,r.jsx)(t.a,{href:"https://github.com/amelchio",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/amelchio"}),`
[@andersonshatch]: `,(0,r.jsx)(t.a,{href:"https://github.com/andersonshatch",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/andersonshatch"}),`
[@andylockran]: `,(0,r.jsx)(t.a,{href:"https://github.com/andylockran",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/andylockran"}),`
[@awkwardduck]: `,(0,r.jsx)(t.a,{href:"https://github.com/awkwardDuck",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/awkwardDuck"}),`
`,(0,r.jsx)(t.a,{href:"https://github.com/bachya",rel:"noopener noreferrer",target:"_blank",children:"@bachya"}),": ",(0,r.jsx)(t.a,{href:"https://github.com/bachya",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/bachya"}),`
`,(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),": ",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/balloob"}),`
[@bannhead]: `,(0,r.jsx)(t.a,{href:"https://github.com/bannhead",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/bannhead"}),`
[@basnijholt]: `,(0,r.jsx)(t.a,{href:"https://github.com/basnijholt",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/basnijholt"}),`
[@bazwilliams]: `,(0,r.jsx)(t.a,{href:"https://github.com/bazwilliams",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/bazwilliams"}),`
[@bendikrb]: `,(0,r.jsx)(t.a,{href:"https://github.com/bendikrb",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/bendikrb"}),`
[@bramkragten]: `,(0,r.jsx)(t.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/bramkragten"}),`
[@bwarden]: `,(0,r.jsx)(t.a,{href:"https://github.com/bwarden",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/bwarden"}),`
[@caronc]: `,(0,r.jsx)(t.a,{href:"https://github.com/caronc",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/caronc"}),`
[@cgtobi]: `,(0,r.jsx)(t.a,{href:"https://github.com/cgtobi",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/cgtobi"}),`
[@challs]: `,(0,r.jsx)(t.a,{href:"https://github.com/challs",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/challs"}),`
[@colinodell]: `,(0,r.jsx)(t.a,{href:"https://github.com/colinodell",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/colinodell"}),`
[@danielperna84]: `,(0,r.jsx)(t.a,{href:"https://github.com/danielperna84",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/danielperna84"}),`
`,(0,r.jsx)(t.a,{href:"https://github.com/depl0y",rel:"noopener noreferrer",target:"_blank",children:"@depl0y"}),": ",(0,r.jsx)(t.a,{href:"https://github.com/depl0y",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/depl0y"}),`
[@djj211]: `,(0,r.jsx)(t.a,{href:"https://github.com/djj211",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/djj211"}),`
[@eifinger]: `,(0,r.jsx)(t.a,{href:"https://github.com/eifinger",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/eifinger"}),`
[@elupus]: `,(0,r.jsx)(t.a,{href:"https://github.com/elupus",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/elupus"}),`
[@engrbm87]: `,(0,r.jsx)(t.a,{href:"https://github.com/engrbm87",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/engrbm87"}),`
[@escoand]: `,(0,r.jsx)(t.a,{href:"https://github.com/escoand",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/escoand"}),`
[@exxamalte]: `,(0,r.jsx)(t.a,{href:"https://github.com/exxamalte",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/exxamalte"}),`
[@fabaff]: `,(0,r.jsx)(t.a,{href:"https://github.com/fabaff",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/fabaff"}),`
[@felipediel]: `,(0,r.jsx)(t.a,{href:"https://github.com/felipediel",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/felipediel"}),`
[@ferbar]: `,(0,r.jsx)(t.a,{href:"https://github.com/ferbar",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/ferbar"}),`
[@flamm3blemuff1n]: `,(0,r.jsx)(t.a,{href:"https://github.com/flamm3blemuff1n",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/flamm3blemuff1n"}),`
[@foxel]: `,(0,r.jsx)(t.a,{href:"https://github.com/foxel",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/foxel"}),`
[@foxy82]: `,(0,r.jsx)(t.a,{href:"https://github.com/foxy82",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/foxy82"}),`
[@fredericvl]: `,(0,r.jsx)(t.a,{href:"https://github.com/fredericvl",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/fredericvl"}),`
[@freekode]: `,(0,r.jsx)(t.a,{href:"https://github.com/freekode",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/freekode"}),`
`,(0,r.jsx)(t.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"}),": ",(0,r.jsx)(t.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/frenck"}),`
[@gjbadros]: `,(0,r.jsx)(t.a,{href:"https://github.com/gjbadros",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/gjbadros"}),`
[@glmnet]: `,(0,r.jsx)(t.a,{href:"https://github.com/glmnet",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/glmnet"}),`
[@grillp]: `,(0,r.jsx)(t.a,{href:"https://github.com/grillp",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/grillp"}),`
[@guillempages]: `,(0,r.jsx)(t.a,{href:"https://github.com/guillempages",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/guillempages"}),`
[@herrlado]: `,(0,r.jsx)(t.a,{href:"https://github.com/herrlado",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/herrlado"}),`
[@hfurubotten]: `,(0,r.jsx)(t.a,{href:"https://github.com/hfurubotten",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/hfurubotten"}),`
[@hmmbob]: `,(0,r.jsx)(t.a,{href:"https://github.com/hmmbob",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/hmmbob"}),`
[@jesserockz]: `,(0,r.jsx)(t.a,{href:"https://github.com/jesserockz",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/jesserockz"}),`
[@jjlawren]: `,(0,r.jsx)(t.a,{href:"https://github.com/jjlawren",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/jjlawren"}),`
[@krasnoukhov]: `,(0,r.jsx)(t.a,{href:"https://github.com/krasnoukhov",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/krasnoukhov"}),`
[@ktnrg45]: `,(0,r.jsx)(t.a,{href:"https://github.com/ktnrg45",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/ktnrg45"}),`
[@kuchel77]: `,(0,r.jsx)(t.a,{href:"https://github.com/kuchel77",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/kuchel77"}),`
[@kurniawan77]: `,(0,r.jsx)(t.a,{href:"https://github.com/kurniawan77",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/kurniawan77"}),`
[@larssont]: `,(0,r.jsx)(t.a,{href:"https://github.com/larssont",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/larssont"}),`
[@luca-angemi]: `,(0,r.jsx)(t.a,{href:"https://github.com/luca-angemi",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/luca-angemi"}),`
[@majuss]: `,(0,r.jsx)(t.a,{href:"https://github.com/majuss",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/majuss"}),`
[@mdonoughe]: `,(0,r.jsx)(t.a,{href:"https://github.com/mdonoughe",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/mdonoughe"}),`
[@mezz64]: `,(0,r.jsx)(t.a,{href:"https://github.com/mezz64",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/mezz64"}),`
[@michaelarnauts]: `,(0,r.jsx)(t.a,{href:"https://github.com/michaelarnauts",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/michaelarnauts"}),`
`,(0,r.jsx)(t.a,{href:"https://github.com/michaeldavie",rel:"noopener noreferrer",target:"_blank",children:"@michaeldavie"}),": ",(0,r.jsx)(t.a,{href:"https://github.com/michaeldavie",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/michaeldavie"}),`
[@mtdcr]: `,(0,r.jsx)(t.a,{href:"https://github.com/mtdcr",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/mtdcr"}),`
[@mvn23]: `,(0,r.jsx)(t.a,{href:"https://github.com/mvn23",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/mvn23"}),`
[@neffs]: `,(0,r.jsx)(t.a,{href:"https://github.com/neffs",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/neffs"}),`
`,(0,r.jsx)(t.a,{href:"https://github.com/oandrew",rel:"noopener noreferrer",target:"_blank",children:"@oandrew"}),": ",(0,r.jsx)(t.a,{href:"https://github.com/oandrew",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/oandrew"}),`
[@ochlocracy]: `,(0,r.jsx)(t.a,{href:"https://github.com/ochlocracy",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/ochlocracy"}),`
[@olijouve]: `,(0,r.jsx)(t.a,{href:"https://github.com/olijouve",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/olijouve"}),`
[@persandstrom]: `,(0,r.jsx)(t.a,{href:"https://github.com/persandstrom",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/persandstrom"}),`
[@pschmitt]: `,(0,r.jsx)(t.a,{href:"https://github.com/pschmitt",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/pschmitt"}),`
[@pvizeli]: `,(0,r.jsx)(t.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/pvizeli"}),`
[@raman325]: `,(0,r.jsx)(t.a,{href:"https://github.com/raman325",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/raman325"}),`
[@rappenze]: `,(0,r.jsx)(t.a,{href:"https://github.com/rappenze",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/rappenze"}),`
[@rohankapoorcom]: `,(0,r.jsx)(t.a,{href:"https://github.com/rohankapoorcom",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/rohankapoorcom"}),`
[@scop]: `,(0,r.jsx)(t.a,{href:"https://github.com/scop",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/scop"}),`
[@sophof]: `,(0,r.jsx)(t.a,{href:"https://github.com/sophof",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/sophof"}),`
`,(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"}),": ",(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/springstan"}),`
[@synesthesiam]: `,(0,r.jsx)(t.a,{href:"https://github.com/synesthesiam",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/synesthesiam"}),`
[@tetienne]: `,(0,r.jsx)(t.a,{href:"https://github.com/tetienne",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/tetienne"}),`
[@thomasgermain]: `,(0,r.jsx)(t.a,{href:"https://github.com/thomasgermain",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/thomasgermain"}),`
[@timmccor]: `,(0,r.jsx)(t.a,{href:"https://github.com/timmccor",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/timmccor"}),`
[@tofuschnitzel]: `,(0,r.jsx)(t.a,{href:"https://github.com/tofuSCHNITZEL",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/tofuSCHNITZEL"}),`
[@tsvi]: `,(0,r.jsx)(t.a,{href:"https://github.com/tsvi",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/tsvi"}),`
[@tulindo]: `,(0,r.jsx)(t.a,{href:"https://github.com/tulindo",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/tulindo"}),`
[@uspike]: `,(0,r.jsx)(t.a,{href:"https://github.com/uSpike",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/uSpike"}),`
[aftership docs]: /integrations/aftership/
[alarm_control_panel docs]: /integrations/alarm_control_panel/
[alarmdecoder docs]: /integrations/alarmdecoder/
[alexa docs]: /integrations/alexa/
[almond docs]: /integrations/almond/
[alpha_vantage docs]: /integrations/alpha_vantage/
`,(0,r.jsx)(t.a,{href:"/integrations/ambient_station/",children:"ambient_station docs"}),`: /integrations/ambient_station/
[androidtv docs]: /integrations/androidtv/
[apns docs]: /integrations/apns/
[apprise docs]: /integrations/apprise/
[asuswrt docs]: /integrations/asuswrt/
[aten_pe docs]: /integrations/aten_pe/
[bayesian docs]: /integrations/bayesian/
[bbox docs]: /integrations/bbox/
[blackbird docs]: /integrations/blackbird/
[bluesound docs]: /integrations/bluesound/
[bluetooth_tracker docs]: /integrations/bluetooth_tracker/
[braviatv docs]: /integrations/braviatv/
[broadlink docs]: /integrations/broadlink/
[canary docs]: /integrations/canary/
[channels docs]: /integrations/channels/
[clementine docs]: /integrations/clementine/
[climate docs]: /integrations/climate/
`,(0,r.jsx)(t.a,{href:"/integrations/cloud/",children:"cloud docs"}),`: /integrations/cloud/
[comfoconnect docs]: /integrations/comfoconnect/
[conversation docs]: /integrations/conversation/
[cover docs]: /integrations/cover/
[daikin docs]: /integrations/daikin/
[danfoss_air docs]: /integrations/danfoss_air/
[datadog docs]: /integrations/datadog/
`,(0,r.jsx)(t.a,{href:"/integrations/deconz/",children:"deconz docs"}),`: /integrations/deconz/
[deluge docs]: /integrations/deluge/
[demo docs]: /integrations/demo/
[directv docs]: /integrations/directv/
[discord docs]: /integrations/discord/
[discovery docs]: /integrations/discovery/
[dlink docs]: /integrations/dlink/
[dlna_dmr docs]: /integrations/dlna_dmr/
[dominos docs]: /integrations/dominos/
[doorbird docs]: /integrations/doorbird/
[dovado docs]: /integrations/dovado/
`,(0,r.jsx)(t.a,{href:"/integrations/dsmr_reader/",children:"dsmr_reader docs"}),`: /integrations/dsmr_reader/
[dunehd docs]: /integrations/dunehd/
[dwd_weather_warnings docs]: /integrations/dwd_weather_warnings/
[dyson docs]: /integrations/dyson/
[ebox docs]: /integrations/ebox/
[ecoal_boiler docs]: /integrations/ecoal_boiler/
[econet docs]: /integrations/econet/
[ecovacs docs]: /integrations/ecovacs/
[eddystone_temperature docs]: /integrations/eddystone_temperature/
[edimax docs]: /integrations/edimax/
[ee_brightbox docs]: /integrations/ee_brightbox/
[egardia docs]: /integrations/egardia/
[eight_sleep docs]: /integrations/eight_sleep/
[elkm1 docs]: /integrations/elkm1/
[elv docs]: /integrations/elv/
[emby docs]: /integrations/emby/
[emulated_hue docs]: /integrations/emulated_hue/
[emulated_roku docs]: /integrations/emulated_roku/
[enigma2 docs]: /integrations/enigma2/
[enocean docs]: /integrations/enocean/
[enphase_envoy docs]: /integrations/enphase_envoy/
[entur_public_transport docs]: /integrations/entur_public_transport/
`,(0,r.jsx)(t.a,{href:"/integrations/environment_canada/",children:"environment_canada docs"}),`: /integrations/environment_canada/
[envisalink docs]: /integrations/envisalink/
[epson docs]: /integrations/epson/
[epsonworkforce docs]: /integrations/epsonworkforce/
[eq3btsmart docs]: /integrations/eq3btsmart/
[esphome docs]: /integrations/esphome/
[etherscan docs]: /integrations/etherscan/
[facebox docs]: /integrations/facebox/
[familyhub docs]: /integrations/familyhub/
[fastdotcom docs]: /integrations/fastdotcom/
[ffmpeg_motion docs]: /integrations/ffmpeg_motion/
[ffmpeg_noise docs]: /integrations/ffmpeg_noise/
[fibaro docs]: /integrations/fibaro/
[fints docs]: /integrations/fints/
[fixer docs]: /integrations/fixer/
[fleetgo docs]: /integrations/fleetgo/
[flexit docs]: /integrations/flexit/
`,(0,r.jsx)(t.a,{href:"/integrations/flume/",children:"flume docs"}),`: /integrations/flume/
[flunearyou docs]: /integrations/flunearyou/
[folder_watcher docs]: /integrations/folder_watcher/
[foobot docs]: /integrations/foobot/
[free_mobile docs]: /integrations/free_mobile/
[freebox docs]: /integrations/freebox/
[fritzbox_callmonitor docs]: /integrations/fritzbox_callmonitor/
[frontend docs]: /integrations/frontend/
[geizhals docs]: /integrations/geizhals/
[generic_thermostat docs]: /integrations/generic_thermostat/
[geo_json_events docs]: /integrations/geo_json_events/
[geo_rss_events docs]: /integrations/geo_rss_events/
[geonetnz_volcano docs]: /integrations/geonetnz_volcano/
[gitter docs]: /integrations/gitter/
[gogogate2 docs]: /integrations/gogogate2/
`,(0,r.jsx)(t.a,{href:"/integrations/google_assistant/",children:"google_assistant docs"}),`: /integrations/google_assistant/
[gpmdp docs]: /integrations/gpmdp/
[greeneye_monitor docs]: /integrations/greeneye_monitor/
[gstreamer docs]: /integrations/gstreamer/
[habitica docs]: /integrations/habitica/
[hangouts docs]: /integrations/hangouts/
[harmony docs]: /integrations/harmony/
[hdmi_cec docs]: /integrations/hdmi_cec/
[heatmiser docs]: /integrations/heatmiser/
[here_travel_time docs]: /integrations/here_travel_time/
[hikvision docs]: /integrations/hikvision/
[hisense_aehw4a1 docs]: /integrations/hisense_aehw4a1/
[history docs]: /integrations/history/
[hlk_sw16 docs]: /integrations/hlk_sw16/
[homeassistant docs]: /integrations/homeassistant/
`,(0,r.jsx)(t.a,{href:"/integrations/homekit/",children:"homekit docs"}),`: /integrations/homekit/
[homematic docs]: /integrations/homematic/
[homematicip_cloud docs]: /integrations/homematicip_cloud/
[homeworks docs]: /integrations/homeworks/
[horizon docs]: /integrations/horizon/
[html5 docs]: /integrations/html5/
[http docs]: /integrations/http/
[huawei_lte docs]: /integrations/huawei_lte/
[hue docs]: /integrations/hue/
[hunterdouglas_powerview docs]: /integrations/hunterdouglas_powerview/
[hydrawise docs]: /integrations/hydrawise/
[icloud docs]: /integrations/icloud/
[idteck_prox docs]: /integrations/idteck_prox/
[ifttt docs]: /integrations/ifttt/
[iglo docs]: /integrations/iglo/
[ihc docs]: /integrations/ihc/
[input_datetime docs]: /integrations/input_datetime/
[intent_script docs]: /integrations/intent_script/
[ios docs]: /integrations/ios/
[iota docs]: /integrations/iota/
[iperf3 docs]: /integrations/iperf3/
[iqvia docs]: /integrations/iqvia/
[irish_rail_transport docs]: /integrations/irish_rail_transport/
[jewish_calendar docs]: /integrations/jewish_calendar/
[joaoapps_join docs]: /integrations/joaoapps_join/
[juicenet docs]: /integrations/juicenet/
[keenetic_ndms2 docs]: /integrations/keenetic_ndms2/
[kiwi docs]: /integrations/kiwi/
[kwb docs]: /integrations/kwb/
[lacrosse docs]: /integrations/lacrosse/
[lametric docs]: /integrations/lametric/
[launch_library docs]: /integrations/launch_library/
[lg_netcast docs]: /integrations/lg_netcast/
`,(0,r.jsx)(t.a,{href:"/integrations/lifx/",children:"lifx docs"}),`: /integrations/lifx/
[light docs]: /integrations/light/
[lightwave docs]: /integrations/lightwave/
[limitlessled docs]: /integrations/limitlessled/
[litejet docs]: /integrations/litejet/
[local_file docs]: /integrations/local_file/
[logi_circle docs]: /integrations/logi_circle/
[london_underground docs]: /integrations/london_underground/
[luci docs]: /integrations/luci/
[lupusec docs]: /integrations/lupusec/
[lutron docs]: /integrations/lutron/
[lutron_caseta docs]: /integrations/lutron_caseta/
[lyft docs]: /integrations/lyft/
[mailgun docs]: /integrations/mailgun/
[matrix docs]: /integrations/matrix/
[maxcube docs]: /integrations/maxcube/
[media_extractor docs]: /integrations/media_extractor/
[meteo_france docs]: /integrations/meteo_france/
[meteoalarm docs]: /integrations/meteoalarm/
[mfi docs]: /integrations/mfi/
[mhz19 docs]: /integrations/mhz19/
[microsoft docs]: /integrations/microsoft/
[miflora docs]: /integrations/miflora/
[mill docs]: /integrations/mill/
[mitemp_bt docs]: /integrations/mitemp_bt/
`,(0,r.jsx)(t.a,{href:"/integrations/mobile_app/",children:"mobile_app docs"}),`: /integrations/mobile_app/
[modbus docs]: /integrations/modbus/
[modem_callerid docs]: /integrations/modem_callerid/
[monoprice docs]: /integrations/monoprice/
[moon docs]: /integrations/moon/
[mqtt docs]: /integrations/mqtt/
[mycroft docs]: /integrations/mycroft/
[mysensors docs]: /integrations/mysensors/
[mystrom docs]: /integrations/mystrom/
[n26 docs]: /integrations/n26/
[nad docs]: /integrations/nad/
[nanoleaf docs]: /integrations/nanoleaf/
[neato docs]: /integrations/neato/
[nederlandse_spoorwegen docs]: /integrations/nederlandse_spoorwegen/
[nello docs]: /integrations/nello/
[netdata docs]: /integrations/netdata/
[netgear_lte docs]: /integrations/netgear_lte/
[netio docs]: /integrations/netio/
[nilu docs]: /integrations/nilu/
[nmap_tracker docs]: /integrations/nmap_tracker/
[nmbs docs]: /integrations/nmbs/
[noaa_tides docs]: /integrations/noaa_tides/
[notion docs]: /integrations/notion/
[nsw_rural_fire_service_feed docs]: /integrations/nsw_rural_fire_service_feed/
[nuheat docs]: /integrations/nuheat/
[nut docs]: /integrations/nut/
[nzbget docs]: /integrations/nzbget/
[ombi docs]: /integrations/ombi/
[onvif docs]: /integrations/onvif/
[opencv docs]: /integrations/opencv/
[opengarage docs]: /integrations/opengarage/
[openhardwaremonitor docs]: /integrations/openhardwaremonitor/
[openhome docs]: /integrations/openhome/
[opensensemap docs]: /integrations/opensensemap/
[opentherm_gw docs]: /integrations/opentherm_gw/
[openuv docs]: /integrations/openuv/
[opple docs]: /integrations/opple/
[orvibo docs]: /integrations/orvibo/
[owntracks docs]: /integrations/owntracks/
[panasonic_viera docs]: /integrations/panasonic_viera/
[pencom docs]: /integrations/pencom/
[philips_js docs]: /integrations/philips_js/
[pilight docs]: /integrations/pilight/
[plex docs]: /integrations/plex/
[plum_lightpad docs]: /integrations/plum_lightpad/
[point docs]: /integrations/point/
[prometheus docs]: /integrations/prometheus/
[proxmoxve docs]: /integrations/proxmoxve/
[ps4 docs]: /integrations/ps4/
[pulseaudio_loopback docs]: /integrations/pulseaudio_loopback/
[python_script docs]: /integrations/python_script/
[qbittorrent docs]: /integrations/qbittorrent/
[qnap docs]: /integrations/qnap/
[quantum_gateway docs]: /integrations/quantum_gateway/
[qwikswitch docs]: /integrations/qwikswitch/
`,(0,r.jsx)(t.a,{href:"/integrations/rachio/",children:"rachio docs"}),`: /integrations/rachio/
[radarr docs]: /integrations/radarr/
[raincloud docs]: /integrations/raincloud/
[rainmachine docs]: /integrations/rainmachine/
[random docs]: /integrations/random/
[raspyrfm docs]: /integrations/raspyrfm/
[recorder docs]: /integrations/recorder/
[recswitch docs]: /integrations/recswitch/
[remote_rpi_gpio docs]: /integrations/remote_rpi_gpio/
[rest docs]: /integrations/rest/
[rest_command docs]: /integrations/rest_command/
[rfxtrx docs]: /integrations/rfxtrx/
`,(0,r.jsx)(t.a,{href:"/integrations/ring/",children:"ring docs"}),`: /integrations/ring/
[ripple docs]: /integrations/ripple/
[rocketchat docs]: /integrations/rocketchat/
[roku docs]: /integrations/roku/
[roomba docs]: /integrations/roomba/
[route53 docs]: /integrations/route53/
[rova docs]: /integrations/rova/
[rpi_gpio_pwm docs]: /integrations/rpi_gpio_pwm/
[rpi_rf docs]: /integrations/rpi_rf/
[russound_rio docs]: /integrations/russound_rio/
[russound_rnet docs]: /integrations/russound_rnet/
[sabnzbd docs]: /integrations/sabnzbd/
[saj docs]: /integrations/saj/
[samsungtv docs]: /integrations/samsungtv/
[satel_integra docs]: /integrations/satel_integra/
[scsgate docs]: /integrations/scsgate/
[season docs]: /integrations/season/
[sense docs]: /integrations/sense/
[sensehat docs]: /integrations/sensehat/
[serial_pm docs]: /integrations/serial_pm/
[seventeentrack docs]: /integrations/seventeentrack/
[shodan docs]: /integrations/shodan/
[shopping_list docs]: /integrations/shopping_list/
[sht31 docs]: /integrations/sht31/
[simplepush docs]: /integrations/simplepush/
`,(0,r.jsx)(t.a,{href:"/integrations/simplisafe/",children:"simplisafe docs"}),`: /integrations/simplisafe/
[sinch docs]: /integrations/sinch/
[sisyphus docs]: /integrations/sisyphus/
[skybell docs]: /integrations/skybell/
[smarty docs]: /integrations/smarty/
[snips docs]: /integrations/snips/
[sochain docs]: /integrations/sochain/
[solaredge docs]: /integrations/solaredge/
[somfy docs]: /integrations/somfy/
[somfy_mylink docs]: /integrations/somfy_mylink/
[sonarr docs]: /integrations/sonarr/
[songpal docs]: /integrations/songpal/
[soundtouch docs]: /integrations/soundtouch/
[speedtestdotnet docs]: /integrations/speedtestdotnet/
[spider docs]: /integrations/spider/
[spotify docs]: /integrations/spotify/
[sql docs]: /integrations/sql/
[squeezebox docs]: /integrations/squeezebox/
[starline docs]: /integrations/starline/
`,(0,r.jsx)(t.a,{href:"/integrations/starlingbank/",children:"starlingbank docs"}),`: /integrations/starlingbank/
[stiebel_eltron docs]: /integrations/stiebel_eltron/
[stream docs]: /integrations/stream/
[streamlabswater docs]: /integrations/streamlabswater/
[supla docs]: /integrations/supla/
[swiss_hydrological_data docs]: /integrations/swiss_hydrological_data/
[swiss_public_transport docs]: /integrations/swiss_public_transport/
[switchbot docs]: /integrations/switchbot/
[syncthru docs]: /integrations/syncthru/
[synology docs]: /integrations/synology/
[synologydsm docs]: /integrations/synologydsm/
[systemmonitor docs]: /integrations/systemmonitor/
[tado docs]: /integrations/tado/
[tahoma docs]: /integrations/tahoma/
`,(0,r.jsx)(t.a,{href:"/integrations/tank_utility/",children:"tank_utility docs"}),`: /integrations/tank_utility/
[tapsaff docs]: /integrations/tapsaff/
[tautulli docs]: /integrations/tautulli/
[telegram_bot docs]: /integrations/telegram_bot/
[temper docs]: /integrations/temper/
[template docs]: /integrations/template/
`,(0,r.jsx)(t.a,{href:"/integrations/tensorflow/",children:"tensorflow docs"}),`: /integrations/tensorflow/
[tesla docs]: /integrations/tesla/
[thinkingcleaner docs]: /integrations/thinkingcleaner/
[tibber docs]: /integrations/tibber/
[todoist docs]: /integrations/todoist/
[tof docs]: /integrations/tof/
[touchline docs]: /integrations/touchline/
[tplink docs]: /integrations/tplink/
[traccar docs]: /integrations/traccar/
[trackr docs]: /integrations/trackr/
[tradfri docs]: /integrations/tradfri/
[trafikverket_weatherstation docs]: /integrations/trafikverket_weatherstation/
[transmission docs]: /integrations/transmission/
[travisci docs]: /integrations/travisci/
[trend docs]: /integrations/trend/
[tts docs]: /integrations/tts/
[tuya docs]: /integrations/tuya/
[twilio_call docs]: /integrations/twilio_call/
`,(0,r.jsx)(t.a,{href:"/integrations/unifi/",children:"unifi docs"}),`: /integrations/unifi/
[unifi_direct docs]: /integrations/unifi_direct/
[universal docs]: /integrations/universal/
[upcloud docs]: /integrations/upcloud/
[upnp docs]: /integrations/upnp/
[uptimerobot docs]: /integrations/uptimerobot/
[usgs_earthquakes_feed docs]: /integrations/usgs_earthquakes_feed/
[uvc docs]: /integrations/uvc/
[velux docs]: /integrations/velux/
[verisure docs]: /integrations/verisure/
[versasense docs]: /integrations/versasense/
[version docs]: /integrations/version/
[vicare docs]: /integrations/vicare/
[vivotek docs]: /integrations/vivotek/
[vizio docs]: /integrations/vizio/
[volkszaehler docs]: /integrations/volkszaehler/
[volvooncall docs]: /integrations/volvooncall/
[vultr docs]: /integrations/vultr/
[wake_on_lan docs]: /integrations/wake_on_lan/
[watson_tts docs]: /integrations/watson_tts/
[waze_travel_time docs]: /integrations/waze_travel_time/
[webostv docs]: /integrations/webostv/
[wemo docs]: /integrations/wemo/
[wink docs]: /integrations/wink/
[wirelesstag docs]: /integrations/wirelesstag/
[wled docs]: /integrations/wled/
[workday docs]: /integrations/workday/
[xeoma docs]: /integrations/xeoma/
[xiaomi docs]: /integrations/xiaomi/
[xiaomi_aqara docs]: /integrations/xiaomi_aqara/
[xiaomi_miio docs]: /integrations/xiaomi_miio/
[xiaomi_tv docs]: /integrations/xiaomi_tv/
[yale_smart_alarm docs]: /integrations/yale_smart_alarm/
[yamaha docs]: /integrations/yamaha/
[yi docs]: /integrations/yi/
[zabbix docs]: /integrations/zabbix/
[zeroconf docs]: /integrations/zeroconf/
[zha docs]: /integrations/zha/
[zhong_hong docs]: /integrations/zhong_hong/
[ziggo_mediabox_xl docs]: /integrations/ziggo_mediabox_xl/
[zoneminder docs]: /integrations/zoneminder/
`,(0,r.jsx)(t.a,{href:"/integrations/zwave/",children:"zwave docs"}),": /integrations/zwave/"]}),`
`]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:t}={...n.R(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(a,{...e})}):a(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2019-12-11-release-103.md"]={toc:[{id:"服务已迁移至各自集成的命名空间",text:"服务已迁移至各自集成的命名空间",depth:2},{id:"迁移-python-包的导入",text:"迁移 Python 包的导入",depth:2},{id:"python-36-支持已被弃用",text:"Python 3.6 支持已被弃用",depth:2},{id:"frenck-加入-nabu-casa",text:"Frenck 加入 Nabu Casa",depth:2},{id:"前端",text:"前端",depth:2},{id:"自然语言改进",text:"自然语言改进",depth:3},{id:"yaml-支持",text:"YAML 支持",depth:3},{id:"重新排列动作",text:"重新排列动作",depth:3},{id:"其他新闻",text:"其他新闻",depth:2},{id:"新集成",text:"新集成",depth:2},{id:"新平台",text:"新平台",depth:2},{id:"不向后兼容的更改",text:"不向后兼容的更改",depth:2},{id:"更新的服务名称",text:"更新的服务名称",depth:3},{id:"其他不向后兼容的更改",text:"其他不向后兼容的更改",depth:3},{id:"release-01031---december-18",text:"Release 0.103.1 - December 18",depth:2},{id:"release-01032---december-19",text:"Release 0.103.2 - December 19",depth:2},{id:"release-01033---december-20",text:"Release 0.103.3 - December 20",depth:2},{id:"release-01034---december-22",text:"Release 0.103.4 - December 22",depth:2},{id:"release-01035---december-28",text:"Release 0.103.5 - December 28",depth:2},{id:"release-01036---january-6",text:"Release 0.103.6 - January 6",depth:2},{id:"如果您需要帮助",text:"如果您需要帮助……",depth:2},{id:"报告问题",text:"报告问题",depth:2},{id:"beta-版修复",text:"Beta 版修复",depth:2},{id:"所有变更",text:"所有变更",depth:2}],title:"0.103：节日快乐、服务调用、StarLine、GeoNet NZ 和 Proxmox",headingTitle:"0.103：节日快乐、服务调用、StarLine、GeoNet NZ 和 Proxmox",frontmatter:{title:"0.103：节日快乐、服务调用、StarLine、GeoNet NZ 和 Proxmox",description:"今年的最后一个主要版本！节日快乐，2020年见！ 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"今年的最后一个主要版本！节日快乐，2020年见！ 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},s.d(t,{},{default:o})}}]);