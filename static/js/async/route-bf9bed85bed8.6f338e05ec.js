"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["c4i"],{rwF(e,t,s){s.N(t);var r=s.r("X1"),n=s.r("l");function o(e){let t={a:"a",blockquote:"blockquote",br:"br",code:"code",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.h1,{id:"0101airlyapprisesinchsolar-logmicrosoft-teams",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#0101airlyapprisesinchsolar-logmicrosoft-teams",children:"#"}),"0.101：Airly，Apprise，Sinch，Solar-Log，Microsoft Teams"]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.a,{href:"/home-assistant/integrations/#version/0.101",children:(0,r.jsx)(t.img,{src:"/home-assistant/images/blog/2019-10-0.101/components.png",style:{border:"0",boxShadow:"none"}})})}),`
`,(0,r.jsxs)(t.h2,{id:"hacktoberfest",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#hacktoberfest",children:"#"}),"Hacktoberfest"]}),`
`,(0,r.jsx)(t.p,{children:"Hacktoberfest 即将结束，而且这次活动非常成功。上个月我们共合并了 1318 个 PR。其中大部分都包含在本次发布中！"}),`
`,(0,r.jsx)(t.p,{children:`我们有：
home-assistant 上的 154 位作者
home-assistant.io 上的 184 位作者
home-assistant-polymer 上的 30 位作者`}),`
`,(0,r.jsx)(t.p,{children:"非常感谢所有贡献者！"}),`
`,(0,r.jsxs)(t.h2,{id:"api-密码与受信任网络",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#api-密码与受信任网络",children:"#"}),"API 密码与受信任网络"]}),`
`,(0,r.jsxs)(t.p,{children:["现在已无法再通过受信任网络或在 URL 后附加 ",(0,r.jsx)(t.code,{children:"?api_password=X"})," 来进行经过身份验证的请求。你现在需要先获取一个身份验证令牌，然后使用该令牌来发起请求。"]}),`
`,(0,r.jsx)(t.p,{children:"这些功能在 Home Assistant 0.90 和 0.91（2019 年 4 月左右发布）中已被弃用。原计划在 Home Assistant 0.96（2019 年 7 月 17 日发布）中移除。"}),`
`,(0,r.jsxs)(t.p,{children:["通过 HTTP 配置来配置 API 密码和受信任网络的身份验证提供程序的支持也已被移除。现在需要在身份验证提供程序部分进行配置（",(0,r.jsx)(t.a,{href:"https://www.home-assistant.io/docs/authentication/providers/",rel:"noopener noreferrer",target:"_blank",children:"文档"}),"）。"]}),`
`,(0,r.jsxs)(t.p,{children:["直接身份验证意味着你可以从受信任网络发起请求，或在 URL 后附加 ",(0,r.jsx)(t.code,{children:"?api_password=X"}),"，从而无需持有者令牌即可进行经过身份验证的请求。"]}),`
`,(0,r.jsxs)(t.p,{children:["这些功能仍然可以作为身份验证提供程序使用（",(0,r.jsx)(t.a,{href:"https://www.home-assistant.io/docs/authentication/providers/",rel:"noopener noreferrer",target:"_blank",children:"文档"}),"）。"]}),`
`,(0,r.jsx)(t.p,{children:"你可以使用长期访问令牌，它可以在前端个人资料页面中创建。这些令牌不会过期，可以添加到请求的头部。更多信息请参阅开发者文档。"}),`
`,(0,r.jsxs)(t.p,{className:"img",children:[`
`,(0,r.jsx)(t.img,{src:"/home-assistant/images/blog/2019-10-0.101/long-lived-access-tokens.png",alt:"Screenshot of the Long-Lived Access Tokens interface in the profile page."}),`
个人资料页面中长期访问令牌界面的截图。
`]}),`
`,(0,r.jsx)(t.p,{children:`或者你可以使用基于 webhook 的集成。Webhook 是一个唯一且难以猜测的 URL，可用于向 Home Assistant 发送数据。对 webhook 的请求无需身份验证。
你的 webhook 应该可以从互联网访问；如果你有云订阅，云服务会处理好这一点。你可以在云配置页面找到云 webhook 的 URL。`}),`
`,(0,r.jsxs)(t.h2,{id:"hassbian",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#hassbian",children:"#"}),"Hassbian"]}),`
`,(0,r.jsx)(t.p,{children:"正如你可能已经读到的，我们将逐步停止 Hassbian。"}),`
`,(0,r.jsxs)(t.p,{children:["Hassbian 是一个为 Home Assistant 优化的 Raspbian 超集。由于开发者的时间有限，而且有了像 ",(0,r.jsx)(t.a,{href:"https://www.home-assistant.io/hassio/",rel:"noopener noreferrer",target:"_blank",children:"Hass.io"})," 这样更简单的替代方案，是时候让 Hassbian 退役了。"]}),`
`,(0,r.jsxs)(t.p,{children:["非常感谢所有为 Hassbian 做出贡献的人——特别是长期作为主要推动者的 ",(0,r.jsx)(t.a,{href:"https://github.com/landrash",rel:"noopener noreferrer",target:"_blank",children:"@landrash"}),"，以及 ",(0,r.jsx)(t.a,{href:"https://github.com/ludeeus",rel:"noopener noreferrer",target:"_blank",children:"@ludeeus"}),"。"]}),`
`,(0,r.jsxs)(t.p,{children:["更多信息请阅读",(0,r.jsx)(t.a,{href:"https://www.home-assistant.io/blog/2019/10/26/rip-hassbian/",rel:"noopener noreferrer",target:"_blank",children:"博客文章"})]}),`
`,(0,r.jsxs)(t.h2,{id:"设备自动化",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备自动化",children:"#"}),"设备自动化"]}),`
`,(0,r.jsx)(t.p,{children:`本次发布改进了对警报器、卷帘、锁和传感器的支持。
0.100 版本中添加了"for"选项，允许你为设备在某个状态下持续一段时间的情况指定触发器，本次发布我们在自动化编辑器中添加了对它的支持。`}),`
`,(0,r.jsxs)(t.p,{className:"img",children:[`
`,(0,r.jsx)(t.img,{src:"/home-assistant/images/blog/2019-10-0.101/device_automation_duration.png",alt:"Screenshot of a device trigger with duration."}),`
带持续时间的设备触发器截图。
`]}),`
`,(0,r.jsxs)(t.h2,{id:"前端",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前端",children:"#"}),"前端"]}),`
`,(0,r.jsxs)(t.p,{children:[`前端发生了许多变化；我们收到了大量 Hacktoberfest 的 PR，为前端添加了本地化支持，并改善了用户体验。
特别感谢 `,(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"@springstan"}),"，她做了大量本地化工作，现在我们 UI 的绝大部分都可以翻译了！"]}),`
`,(0,r.jsx)(t.p,{children:"非常感谢所有贡献者！"}),`
`,(0,r.jsxs)(t.p,{children:["感谢 ",(0,r.jsx)(t.a,{href:"https://github.com/timmo001",rel:"noopener noreferrer",target:"_blank",children:"@timmo001"}),"，我们现在有了自己的确认对话框！再也不用难看的浏览器弹窗了。"]}),`
`,(0,r.jsxs)(t.p,{className:"img",children:[`
`,(0,r.jsx)(t.img,{src:"/home-assistant/images/blog/2019-10-0.101/confirm_dialog.png",alt:"Screenshot of a confirm dialog when restarting Home Assistant."}),`
重启 Home Assistant 时确认对话框的截图。
`]}),`
`,(0,r.jsx)(t.p,{children:"在上一个版本中，我们将所有 JSON 输入改为了 YAML 输入；本次发布我们为所有 YAML 和 Jinja2 输入添加了代码编辑器。这使得阅读和编写 YAML 变得容易得多。"}),`
`,(0,r.jsxs)(t.p,{className:"img",children:[`
`,(0,r.jsx)(t.img,{src:"/home-assistant/images/blog/2019-10-0.101/yaml_editor.png",alt:"Screenshot of the service dev tools with YAML editor."}),`
带 YAML 编辑器的服务开发工具截图。
`]}),`
`,(0,r.jsx)(t.p,{children:"实体注册表现在也迁移到了数据表格，你可以轻松搜索和排序实体，更容易找到你要找的那个。"}),`
`,(0,r.jsxs)(t.p,{className:"img",children:[`
`,(0,r.jsx)(t.img,{src:"/home-assistant/images/blog/2019-10-0.101/entity_registry_data_table.png",alt:"Screenshot of the entity registry data table."}),`
实体注册表数据表格的截图。
`]}),`
`,(0,r.jsx)(t.p,{children:"我们改进了自动化中的设备选择器，现在你可以搜索设备并查看设备所在的区域。"}),`
`,(0,r.jsxs)(t.p,{className:"img",children:[`
`,(0,r.jsx)(t.img,{src:"/home-assistant/images/blog/2019-10-0.101/device_automation_device_picker.png",alt:"Screenshot of the device picker."}),`
设备选择器的截图。
`]}),`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.a,{href:"https://github.com/mdonoughe",rel:"noopener noreferrer",target:"_blank",children:"mdonoughe"})," 在自动化编辑器中添加了对激活场景动作的支持。"]}),`
`,(0,r.jsxs)(t.h2,{id:"lovelace",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#lovelace",children:"#"}),"Lovelace"]}),`
`,(0,r.jsxs)(t.p,{children:["所有变更请查看 ",(0,r.jsx)(t.a,{href:"https://www.home-assistant.io/lovelace/changelog/",rel:"noopener noreferrer",target:"_blank",children:"Lovelace 更新日志"}),"。"]}),`
`,(0,r.jsxs)(t.h2,{id:"其他新闻",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他新闻",children:"#"}),"其他新闻"]}),`
`,(0,r.jsxs)(t.blockquote,{className:"twitter-tweet",children:[(0,r.jsxs)(t.p,{lang:"en",dir:"ltr",children:["Proud to announce that the Visual Studio Code add-on for ",(0,r.jsx)(t.a,{href:"https://twitter.com/home_assistant?ref_src=twsrc%5Etfw",rel:"noopener noreferrer",target:"_blank",children:"@home_assistant"})," reached v1.0.0! 🎉",(0,r.jsx)(t.br,{}),(0,r.jsx)(t.br,{}),"This version ships the second generation code-server, VSCode 1.39, HA extension 1.3, updates MDI ext and adds a rainbow indent function ❤️",(0,r.jsx)(t.br,{}),(0,r.jsx)(t.br,{}),"Oh, and it is FAST 🚀 ",(0,r.jsx)(t.a,{href:"https://t.co/eBe8CirZ4B",rel:"noopener noreferrer",target:"_blank",children:"pic.twitter.com/eBe8CirZ4B"})]}),"— Franck Nijhof (@Frenck) ",(0,r.jsx)(t.a,{href:"https://twitter.com/Frenck/status/1188044714571907072?ref_src=twsrc%5Etfw",rel:"noopener noreferrer",target:"_blank",children:"October 26, 2019"})]}),`
`,(0,r.jsxs)(t.blockquote,{className:"twitter-tweet",children:[(0,r.jsxs)(t.p,{lang:"en",dir:"ltr",children:["It is done! Making magic with ",(0,r.jsx)(t.a,{href:"https://twitter.com/hashtag/python?src=hash&ref_src=twsrc%5Etfw",rel:"noopener noreferrer",target:"_blank",children:"#python"})," ",(0,r.jsx)(t.a,{href:"https://twitter.com/hashtag/opencv?src=hash&ref_src=twsrc%5Etfw",rel:"noopener noreferrer",target:"_blank",children:"#opencv"})," ",(0,r.jsx)(t.a,{href:"https://twitter.com/hashtag/tensorflow?src=hash&ref_src=twsrc%5Etfw",rel:"noopener noreferrer",target:"_blank",children:"#tensorflow"})," ",(0,r.jsx)(t.a,{href:"https://twitter.com/hashtag/homeassistant?src=hash&ref_src=twsrc%5Etfw",rel:"noopener noreferrer",target:"_blank",children:"#homeassistant"}),". ",(0,r.jsx)(t.a,{href:"https://t.co/ZiN5AE7ixt",rel:"noopener noreferrer",target:"_blank",children:"https://t.co/ZiN5AE7ixt"})]}),"— Esther Makes Tech (@esthermakestech) ",(0,r.jsx)(t.a,{href:"https://twitter.com/esthermakestech/status/1185696326710808576?ref_src=twsrc%5Etfw",rel:"noopener noreferrer",target:"_blank",children:"October 19, 2019"}),`
`]}),`
`,(0,r.jsxs)(t.blockquote,{className:"twitter-tweet",children:[(0,r.jsxs)(t.p,{lang:"en",dir:"ltr",children:["Weekend IOT project: Weather info from the Cloud, literally. Details on github here:",(0,r.jsx)(t.a,{href:"https://t.co/V9xpxqyRAv",rel:"noopener noreferrer",target:"_blank",children:"https://t.co/V9xpxqyRAv"}),(0,r.jsx)(t.a,{href:"https://twitter.com/hashtag/homeassistant?src=hash&ref_src=twsrc%5Etfw",rel:"noopener noreferrer",target:"_blank",children:"#homeassistant"})," ",(0,r.jsx)(t.a,{href:"https://twitter.com/hashtag/arduino?src=hash&ref_src=twsrc%5Etfw",rel:"noopener noreferrer",target:"_blank",children:"#arduino"})," ",(0,r.jsx)(t.a,{href:"https://twitter.com/hashtag/mqtt?src=hash&ref_src=twsrc%5Etfw",rel:"noopener noreferrer",target:"_blank",children:"#mqtt"})," ",(0,r.jsx)(t.a,{href:"https://twitter.com/hashtag/smarthome?src=hash&ref_src=twsrc%5Etfw",rel:"noopener noreferrer",target:"_blank",children:"#smarthome"})," ",(0,r.jsx)(t.a,{href:"https://t.co/YrkEBpa9Rw",rel:"noopener noreferrer",target:"_blank",children:"pic.twitter.com/YrkEBpa9Rw"})]}),"— Gabe Scelta (@sfgabe) ",(0,r.jsx)(t.a,{href:"https://twitter.com/sfgabe/status/1183871117972430848?ref_src=twsrc%5Etfw",rel:"noopener noreferrer",target:"_blank",children:"October 14, 2019"}),`
`]}),`
`,(0,r.jsxs)(t.blockquote,{className:"twitter-tweet",children:[(0,r.jsxs)(t.p,{lang:"en",dir:"ltr",children:["🎉Restriction Card for ",(0,r.jsx)(t.a,{href:"https://twitter.com/home_assistant?ref_src=twsrc%5Etfw",rel:"noopener noreferrer",target:"_blank",children:"@home_assistant"})," released 🎉",(0,r.jsx)(t.br,{}),"Client-side security for your Lovelace cards",(0,r.jsx)(t.br,{}),"* Options to hide/block/lock/password-protect/confirm interactions with cards",(0,r.jsx)(t.br,{}),"* Set conditions for when to apply",(0,r.jsx)(t.br,{}),"* Set exemptions based on users",(0,r.jsx)(t.a,{href:"https://t.co/psiVBf9U7N",rel:"noopener noreferrer",target:"_blank",children:"https://t.co/psiVBf9U7N"})]}),"— Ian Richardson (@iantrich) ",(0,r.jsx)(t.a,{href:"https://twitter.com/iantrich/status/1184849711527874561?ref_src=twsrc%5Etfw",rel:"noopener noreferrer",target:"_blank",children:"October 17, 2019"}),`
`]}),`
`,(0,r.jsxs)(t.h2,{id:"新集成",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#新集成",children:"#"}),"新集成"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:["添加 Airly 集成（",(0,r.jsx)(t.a,{href:"https://github.com/bieniu",rel:"noopener noreferrer",target:"_blank",children:"@bieniu"})," - [#26375]）（",(0,r.jsx)(t.a,{href:"/integrations/airly/",children:"airly docs"}),"）（new-integration）"]}),`
`,(0,r.jsx)(t.li,{children:"添加 Apprise 通知集成（[@caronc] - [#26868]）（[apprise docs]）（new-integration）"}),`
`,(0,r.jsx)(t.li,{children:"为 Orange and Rockland Utility 智能电表添加新的传感器平台集成（[@bvlaicu] - [#27571]）（[oru docs]）（new-integration）"}),`
`,(0,r.jsx)(t.li,{children:"添加 sinch 集成（notify 组件）（[@bendikrb] - [#26502]）（[sinch docs]）（new-integration）"}),`
`,(0,r.jsx)(t.li,{children:"添加 Solar-Log 平台（[@Ernst79] - [#27036]）（[solarlog docs]）（new-integration）"}),`
`,(0,r.jsx)(t.li,{children:"为 Microsoft Teams 添加新平台（[@peroyvind] - [#27981]）（[msteams docs]）（new-integration）"}),`
`]}),`
`,(0,r.jsxs)(t.h2,{id:"新平台",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#新平台",children:"#"}),"新平台"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:"UniFi - 带宽传感器（[@Kane610] - [#27229]）（[unifi docs]）（breaking change）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"Neato 电池传感器（[@dshokouhi] - [#27286]）（[neato docs]）（new-platform）"}),`
`,(0,r.jsxs)(t.li,{children:["为 Airly 集成添加传感器平台（",(0,r.jsx)(t.a,{href:"https://github.com/bieniu",rel:"noopener noreferrer",target:"_blank",children:"@bieniu"})," - [#27717]）（",(0,r.jsx)(t.a,{href:"/integrations/airly/",children:"airly docs"}),"）（new-platform）"]}),`
`,(0,r.jsx)(t.li,{children:"移动 mqtt 组件中的导入（[@exxamalte] - [#27835]）（[mqtt docs]）（new-platform）"}),`
`]}),`
`,(0,r.jsxs)(t.h2,{id:"release-01011---10-月-31-日",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#release-01011---10-月-31-日",children:"#"}),"Release 0.101.1 - 10 月 31 日"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:["升级 songpal 以修复一个回归问题（",(0,r.jsx)(t.a,{href:"https://github.com/rytilahti",rel:"noopener noreferrer",target:"_blank",children:"@rytilahti"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28115",rel:"noopener noreferrer",target:"_blank",children:"#28115"}),"）（",(0,r.jsx)(t.a,{href:"/integrations/songpal/",children:"songpal docs"}),"）"]}),`
`,(0,r.jsxs)(t.li,{children:["将 pymyq 升级到 2.0.1（",(0,r.jsx)(t.a,{href:"https://github.com/bachya",rel:"noopener noreferrer",target:"_blank",children:"@bachya"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28348",rel:"noopener noreferrer",target:"_blank",children:"#28348"}),"）（",(0,r.jsx)(t.a,{href:"/integrations/myq/",children:"myq docs"}),"）"]}),`
`,(0,r.jsxs)(t.li,{children:["将 pysaj 升级到 v0.0.13（修复传感器日期问题）（",(0,r.jsx)(t.a,{href:"https://github.com/fredericvl",rel:"noopener noreferrer",target:"_blank",children:"@fredericvl"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28351",rel:"noopener noreferrer",target:"_blank",children:"#28351"}),"）（",(0,r.jsx)(t.a,{href:"/integrations/saj/",children:"saj docs"}),"）"]}),`
`,(0,r.jsxs)(t.li,{children:["将 env_canada 固定到 0.0.29 版本（",(0,r.jsx)(t.a,{href:"https://github.com/shmick",rel:"noopener noreferrer",target:"_blank",children:"@shmick"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28360",rel:"noopener noreferrer",target:"_blank",children:"#28360"}),"）（",(0,r.jsx)(t.a,{href:"/integrations/environment_canada/",children:"environment_canada docs"}),"）"]}),`
`,(0,r.jsxs)(t.li,{children:["修复 Airly asyncio 超时错误（",(0,r.jsx)(t.a,{href:"https://github.com/bieniu",rel:"noopener noreferrer",target:"_blank",children:"@bieniu"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28387",rel:"noopener noreferrer",target:"_blank",children:"#28387"}),"）（",(0,r.jsx)(t.a,{href:"/integrations/airly/",children:"airly docs"}),"）"]}),`
`,(0,r.jsxs)(t.li,{children:["修复 hdate 刷屏 homeassistant 日志的问题（",(0,r.jsx)(t.a,{href:"https://github.com/tsvi",rel:"noopener noreferrer",target:"_blank",children:"@tsvi"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28392",rel:"noopener noreferrer",target:"_blank",children:"#28392"}),"）（",(0,r.jsx)(t.a,{href:"/integrations/jewish_calendar/",children:"jewish_calendar docs"}),"）"]}),`
`,(0,r.jsxs)(t.li,{children:["修复配置检查（",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28393",rel:"noopener noreferrer",target:"_blank",children:"#28393"}),"）"]}),`
`,(0,r.jsxs)(t.li,{children:["在验证配置之前检查导入错误（",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28395",rel:"noopener noreferrer",target:"_blank",children:"#28395"}),"）"]}),`
`]}),`
`,(0,r.jsxs)(t.h2,{id:"release-01012---11-月-1-日",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#release-01012---11-月-1-日",children:"#"}),"Release 0.101.2 - 11 月 1 日"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:["防止 KNX RGB(W) 灯光值包含 None 时出现 TypeError（",(0,r.jsx)(t.a,{href:"https://github.com/phispi",rel:"noopener noreferrer",target:"_blank",children:"@phispi"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28358",rel:"noopener noreferrer",target:"_blank",children:"#28358"}),"）（",(0,r.jsx)(t.a,{href:"/integrations/knx/",children:"knx docs"}),"）"]}),`
`,(0,r.jsxs)(t.li,{children:["更改 Abode 缓存文件路径，在配置流程中添加缓存路径（",(0,r.jsx)(t.a,{href:"https://github.com/MisterWil",rel:"noopener noreferrer",target:"_blank",children:"@MisterWil"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28389",rel:"noopener noreferrer",target:"_blank",children:"#28389"}),"）（",(0,r.jsx)(t.a,{href:"/integrations/abode/",children:"abode docs"}),"）"]}),`
`,(0,r.jsxs)(t.li,{children:["SNMP 开关修复整数支持（",(0,r.jsx)(t.a,{href:"https://github.com/rfpronk",rel:"noopener noreferrer",target:"_blank",children:"@rfpronk"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28425",rel:"noopener noreferrer",target:"_blank",children:"#28425"}),"）（",(0,r.jsx)(t.a,{href:"/integrations/snmp/",children:"snmp docs"}),"）"]}),`
`,(0,r.jsxs)(t.li,{children:["为 Plex media_players 使用服务器特定的 unique_ids（",(0,r.jsx)(t.a,{href:"https://github.com/jjlawren",rel:"noopener noreferrer",target:"_blank",children:"@jjlawren"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28447",rel:"noopener noreferrer",target:"_blank",children:"#28447"}),"）（",(0,r.jsx)(t.a,{href:"/integrations/plex/",children:"plex docs"}),"）"]}),`
`,(0,r.jsxs)(t.li,{children:["同时安装 after_deps（",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28453",rel:"noopener noreferrer",target:"_blank",children:"#28453"}),"）"]}),`
`]}),`
`,(0,r.jsxs)(t.h2,{id:"release-01013---11-月-5-日",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#release-01013---11-月-5-日",children:"#"}),"Release 0.101.3 - 11 月 5 日"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:["修复缺失的导入（",(0,r.jsx)(t.a,{href:"https://github.com/timmccor",rel:"noopener noreferrer",target:"_blank",children:"@timmccor"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28460",rel:"noopener noreferrer",target:"_blank",children:"#28460"}),"）（",(0,r.jsx)(t.a,{href:"/integrations/sonos/",children:"sonos docs"}),"）"]}),`
`,(0,r.jsxs)(t.li,{children:["修复存在多个配置条目时的 Airly 问题（",(0,r.jsx)(t.a,{href:"https://github.com/bieniu",rel:"noopener noreferrer",target:"_blank",children:"@bieniu"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28498",rel:"noopener noreferrer",target:"_blank",children:"#28498"}),"）（",(0,r.jsx)(t.a,{href:"/integrations/airly/",children:"airly docs"}),"）"]}),`
`,(0,r.jsxs)(t.li,{children:["为 light.reproduce_state 添加已弃用的属性（",(0,r.jsx)(t.a,{href:"https://github.com/Santobert",rel:"noopener noreferrer",target:"_blank",children:"@Santobert"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28557",rel:"noopener noreferrer",target:"_blank",children:"#28557"}),"）（",(0,r.jsx)(t.a,{href:"/integrations/light/",children:"light docs"}),"）"]}),`
`]}),`
`,(0,r.jsxs)(t.h2,{id:"如果你需要帮助",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如果你需要帮助",children:"#"}),"如果你需要帮助……"]}),`
`,(0,r.jsxs)(t.p,{children:["……请随时使用我们非常活跃的",(0,r.jsx)(t.a,{href:"https://community.home-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"论坛"}),"，或加入我们的",(0,r.jsx)(t.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"聊天"}),"。"]}),`
`,(0,r.jsxs)(t.h2,{id:"报告问题",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#报告问题",children:"#"}),"报告问题"]}),`
`,(0,r.jsxs)(t.p,{children:["遇到本次发布引入的问题？请在我们的",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/issues",rel:"noopener noreferrer",target:"_blank",children:"问题跟踪器"}),"中报告。请确保填写问题模板中的所有字段。"]}),`
`,`
`,(0,r.jsxs)(t.h2,{id:"向后不兼容的变更",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#向后不兼容的变更",children:"#"}),"向后不兼容的变更"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"已移除"})," - 以下集成已被移除："]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"通过受信任网络或 API 密码的直接身份验证"})," - 现在已无法再通过受信任网络或在 URL 后附加 ?api_password=X 来进行经过身份验证的请求。你现在需要先获取一个身份验证令牌，然后使用该令牌来发起请求。受信任网络和 API 密码的身份验证提供程序仍然可用。-（",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - [#27656]）（[auth docs]）（[http docs]）（[websocket_api docs]）"]}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Stride"})," - 由于被 Slack 收购，Stride 通知集成已于 2019 年 2 月停止服务。-（[@hmmbob] - [#27934]）"]}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Hipchat"})," - 同样由于被 Slack 收购，Hipchat 通知集成已于 2019 年 2 月停止服务。-（[@fabaff] - [#27399]）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"已弃用"})," - Python 3.6 支持已被弃用（将于 2019 年 12 月前完全移除），因为 3.8.0 版本现已发布 -（[@scop] - [#27680]）"]}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"场景"})," - 从现在起，场景的配置必须更加严格。每个实体都必须配置一个有效的状态。此外，可以使用的属性必须是 ",(0,r.jsx)(t.code,{children:"device state attributes"}),"。这意味着它们应该列在_开发者工具 -> 状态_下。-（[scene docs]）"]}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Ecobee"})," - 为 ecobee 气候平台添加了 ",(0,r.jsx)(t.code,{children:"turn_on"})," 方法。此前，调用 ",(0,r.jsx)(t.code,{children:"climate.turn_on"}),' 会导致 ecobee 温控器以制热模式开启，而不管温控器关闭时处于什么模式。现在，温控器将以上一次"活动"的 HVAC 模式（即"制热"、"制冷"或"自动"）开启（或者，如果 Home Assistant 启动时温控器处于"关闭"状态，则以"自动"模式开启）。-（[@marthoc] - [#27103]）（[ecobee docs]）']}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Genius Hub"})," - 此变更要求更改 ",(0,r.jsx)(t.strong,{children:"climate"})," 和 ",(0,r.jsx)(t.strong,{children:"water_heater"})," 实体的 ",(0,r.jsx)(t.code,{children:"unique_id"}),"。在升级包含此变更的 HA 后，用户在实体注册表中可能会有过时的实体，可能需要清理。-（[@zxdavb] - [#27916]）（[geniushub docs]）"]}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Abode"})," - 移除了配置变量：",(0,r.jsx)(t.code,{children:"name"}),"、",(0,r.jsx)(t.code,{children:"exclude"})," 和 ",(0,r.jsx)(t.code,{children:"lights"}),"，它们此前都是可选的。使用这些配置变量的 abode 集成现有用户必须从 ",(0,r.jsx)(t.code,{children:"configuration.yaml"})," 文件中移除它们。用户希望禁用的实体可以在配置界面的实体注册表中完成。-（[@shred86] - [#26699]）（",(0,r.jsx)(t.a,{href:"/integrations/abode/",children:"abode docs"}),"）"]}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"AdGuard Home"})," - AdGuard Home 集成已兼容 AdGuard Home v0.99.0。但是，对更低版本的支持现在受到限制。建议升级到 AdGuard Home v0.99.0 或更新版本。-（[@frenck] - [#27926]）（[adguard docs]）"]}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"UniFi"})," - 此前，UniFi POE 控制开关具有显示该实体接收和发送数据网络使用情况的属性。这已被独立的传感器取代，每个网络客户端一对；一个用于接收数据，一个用于发送数据。默认配置是保持禁用，因此如果你想使用此功能，可以在实体注册表中启用选定的实体，或者前往你的 UniFi 集成选项并为所有客户端启用它（参见 HASS 0.98 博客文章了解指导）。-（[@Kane610] - [#27229]）（[unifi docs]）"]}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"IKEA Tradfri"})," - Tradfri 传感器（例如按钮遥控器和运动探测器）现在以电池实体的形式呈现，不再以属性的形式显示剩余电量。请改用传感器的状态来监控剩余电量。-（[@ggravlingen] - [#27245]）（[tradfri docs]）"]}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.strong,{children:"犹太历"})}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`时间戳传感器的输出已进行精简，以便在自动化中更易于使用。所有时间戳传感器都将返回 ISO 8601 格式的 UTC 时间。
添加了用于获取 UNIX 时间戳的属性。-（`,(0,r.jsx)(t.a,{href:"https://github.com/tsvi",rel:"noopener noreferrer",target:"_blank",children:"@tsvi"})," - [#26940]）（",(0,r.jsx)(t.a,{href:"/integrations/jewish_calendar/",children:"jewish_calendar docs"}),"）"]}),`
`,(0,r.jsxs)(t.li,{children:[`节日类型传感器已被移除，并作为属性添加到节日传感器中。
`,(0,r.jsx)(t.strong,{children:"节日名称"}),"传感器已重命名为",(0,r.jsx)(t.strong,{children:"节日"}),"。（",(0,r.jsx)(t.a,{href:"https://github.com/tsvi",rel:"noopener noreferrer",target:"_blank",children:"@tsvi"})," - [#27654]）（",(0,r.jsx)(t.a,{href:"/integrations/jewish_calendar/",children:"jewish_calendar docs"}),"）（breaking change）"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Onkyo"})," - 添加了 ",(0,r.jsx)(t.code,{children:"max_receiver_volume"}),"，用于设置接收器的最大音量——默认值为 80，这适用于较旧的 Onkyo 型号。有关如何查找接收器最大音量的详细信息，请参阅文档。"]}),`
`,(0,r.jsxs)(t.p,{children:["max_volume 现在是百分比，而不是 0 到 80 之间的数字。如果你的 ",(0,r.jsx)(t.code,{children:"max_volume"})," 设置为 80，则需要将其更改为 100；如果设置为 40，则需要更改为 50。要计算新的最大音量设置，请使用以下公式：",(0,r.jsx)(t.code,{children:"( / 80) * 100"})," -（[@foxy82] - [#27218]）（[onkyo docs]）"]}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"MQTT"})," - 允许 MQTT JSON 灯光浮点过渡。使用 JSON 模式的 MQTT 灯光现在将通过 ",(0,r.jsx)(t.code,{children:"transition"}),' 键发送浮点数而不是整数。这样，如果 MQTT 灯光支持，就可以使用短于 1 秒的过渡（例如 0.5 秒）。基于"ArduinoJson"模块的灯光不应因从整数到浮点数的变更而出现问题（浮点值将被截断为整数）。-（[@starkillerOG] - [#27253]）（[mqtt docs]）']}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Somfy"})," - 已经在 Somfy 开发者控制台创建过应用的用户需要更新重定向 URI 才能授权新账户。你需要将应用的重定向 URI 从 ",(0,r.jsx)(t.code,{children:"https://developers.somfy.com"})," to ",(0,r.jsx)(t.code,{children:"/auth/external/callback"})," instead of ",(0,r.jsx)(t.code,{children:"/auth/somfy/callback"}),"。-（",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - [#27727]）（[somfy docs]）"]}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Glances"})," - Glances 现在是一个独立的集成，通过配置流程进行配置。以 glances 平台类型配置的传感器应按如下所示进行编辑。- @engrbm87] - [#27221]）（[glances docs]）（breaking change）"]}),`
`,(0,r.jsx)(t.p,{children:"YAML 配置示例："}),`
`,(0,r.jsx)(t.p,{children:"之前："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(t.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(t.code,{children:[(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:"sensors"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:"platform"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-string-expression)"},children:" glances"})]}),`
`,(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:"    host"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-constant)"},children:" 192.168.1.1"})]}),`
`,(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:"    resources"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'cpu_use_percent'"})]})]})})}),`
`,(0,r.jsx)(t.p,{children:"之后："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(t.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(t.code,{children:[(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:"glances"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:"host"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-constant)"},children:" 192.168.1.1"})]})]})})}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Tesla"})," - Tesla ",(0,r.jsx)(t.code,{children:"entity_id"})," 和 ",(0,r.jsx)(t.code,{children:"unique_id"})," 已更改。这是必要的，以便多车辆家庭能够根据应用中的名称来区分车辆。用户应在升级后从实体注册表中移除旧的 tesla 条目，并更新使用 tesla entity_ids 的自动化。-（[@alandtse] - [#27957]）（[tesla docs]）"]}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Roku"}),' - Roku 电视关闭时现在将报告"standby"而不是"off"。Roku 电视可以通过从源列表中选择直接开启到某个源。当 ',(0,r.jsx)(t.code,{children:"media_player"})," 返回 ",(0,r.jsx)(t.code,{children:"STATE_OFF it"})," 时会失去对源列表的访问。改为返回 ",(0,r.jsx)(t.code,{children:"STATE_STANDBY"})," 后，状态可以更准确地反映，并且 ",(0,r.jsx)(t.code,{children:"source_list"})," 属性在电视屏幕关闭时也可访问。-（[@Villhellm] - [#28148]）（[roku docs]）"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(t.h2,{id:"所有变更",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#所有变更",children:"#"}),"所有变更"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:["为 cert_expiry 添加 unique_id（",(0,r.jsx)(t.a,{href:"https://github.com/jjlawren",rel:"noopener noreferrer",target:"_blank",children:"@jjlawren"})," - [#27140]）（[cert_expiry docs]）"]}),`
`,(0,r.jsx)(t.li,{children:"改进设备追踪器测试（[@Kane610] - [#27159]）"}),`
`,(0,r.jsx)(t.li,{children:"为 alexa 的风扇添加 PowerLevelController（[@ochlocracy] - [#27158]）（[alexa docs]）"}),`
`,(0,r.jsx)(t.li,{children:"更新 broadlink 库（[@Danielhiversen] - [#27157]）（[broadlink docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 light.toggle 服务描述添加字段（[@frenck] - [#27155]）"}),`
`,(0,r.jsxs)(t.li,{children:["为 binary_sensor、light 和 switch 的设备条件添加对 ",(0,r.jsx)(t.code,{children:"for"})," 的支持（[@emontnemery] - [#27153]）（[binary_sensor docs]）（[device_automation docs]）（",(0,r.jsx)(t.a,{href:"/integrations/light/",children:"light docs"}),"）（[switch docs]）"]}),`
`,(0,r.jsxs)(t.li,{children:["卸载 cert_expiry 配置条目（",(0,r.jsx)(t.a,{href:"https://github.com/jjlawren",rel:"noopener noreferrer",target:"_blank",children:"@jjlawren"})," - [#27150]）（[cert_expiry docs]）"]}),`
`,(0,r.jsx)(t.li,{children:"Envisalink 启动时重新连接（[@Cinntax] - [#27063]）（[envisalink docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复 homekit 温度传感器的四舍五入问题（[@gonzalezcalleja] - [#27047]）（[homekit docs]）"}),`
`,(0,r.jsx)(t.li,{children:"在 alarmdecoder 中支持防区扩展器（[@hugheaves] - [#27167]）（[alarmdecoder docs]）"}),`
`,(0,r.jsx)(t.li,{children:"处理所有单防区恒温器（[@zxdavb] - [#27168]）（[evohome docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 ecobee 集成添加设备注册表支持（[@marthoc] - [#27109]）（[ecobee docs]）"}),`
`,(0,r.jsx)(t.li,{children:"WAQI 添加唯一 ID 和可用性（[@dshokouhi] - [#27086]）（[waqi docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["添加 Airly 集成（",(0,r.jsx)(t.a,{href:"https://github.com/bieniu",rel:"noopener noreferrer",target:"_blank",children:"@bieniu"})," - [#26375]）（",(0,r.jsx)(t.a,{href:"/integrations/airly/",children:"airly docs"}),"）（new-integration）"]}),`
`,(0,r.jsx)(t.li,{children:"为 alexa 的 alarm_control_panel 添加 SecurityPanelController（[@ochlocracy] - [#27081]）（[alexa docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["为灯光服务添加示例（",(0,r.jsx)(t.a,{href:"https://github.com/Santobert",rel:"noopener noreferrer",target:"_blank",children:"@Santobert"})," - [#27192]）"]}),`
`,(0,r.jsx)(t.li,{children:"改进 evohome 调试日志（[@zxdavb] - [#27178]）（[evohome docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为传感器实体添加设备条件支持（[@emontnemery] - [#27163]）（[sensor docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复模板风扇的 turn_on 动作（[@sermayoral] - [#27181]）（[template docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["修复在 hass.io 镜像中运行的测试（",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - [#27169]）"]}),`
`,(0,r.jsxs)(t.li,{children:["lock open 服务数据（",(0,r.jsx)(t.a,{href:"https://github.com/Santobert",rel:"noopener noreferrer",target:"_blank",children:"@Santobert"})," - [#27204]）"]}),`
`,(0,r.jsx)(t.li,{children:"为 Homematic IP Cloud 添加加速度传感器（[@SukramJ] - [#27199]）（[homematicip_cloud docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["lock_reproduce_state（",(0,r.jsx)(t.a,{href:"https://github.com/Santobert",rel:"noopener noreferrer",target:"_blank",children:"@Santobert"})," - [#27203]）（[lock docs]）"]}),`
`,(0,r.jsxs)(t.li,{children:["switch 状态重现（",(0,r.jsx)(t.a,{href:"https://github.com/Santobert",rel:"noopener noreferrer",target:"_blank",children:"@Santobert"})," - [#27202]）（[switch docs]）"]}),`
`,(0,r.jsx)(t.li,{children:"为 ecobee 气候平台添加 turn_on 方法（[@marthoc] - [#27103]）（[ecobee docs]）（breaking change）"}),`
`,(0,r.jsx)(t.li,{children:"添加 opentherm_gw 配置流程（[@mvn23] - [#27148]）（[opentherm_gw docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 doods 添加区域包含标志以允许指定重叠（[@snowzach] - [#27035]）（[doods docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 Dark Sky 防范网络错误（[@space-pope] - [#27141]）（[darksky docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为调用栈帧中缺失的信息添加防护（[@frenck] - [#27217]）"}),`
`,(0,r.jsx)(t.li,{children:"添加 hive TRV 支持（[@MagicalTrev89] - [#27033]）（[hive docs]）"}),`
`,(0,r.jsx)(t.li,{children:"UniFi - 改进交换机测试（[@Kane610] - [#27200]）"}),`
`,(0,r.jsx)(t.li,{children:"要求 Python >= 3.6.1（[@scop] - [#27226]）"}),`
`,(0,r.jsxs)(t.li,{children:["automation_reproduce_state（",(0,r.jsx)(t.a,{href:"https://github.com/Santobert",rel:"noopener noreferrer",target:"_blank",children:"@Santobert"})," - [#27222]）（[automation docs]）"]}),`
`,(0,r.jsx)(t.li,{children:"添加 set_location 服务文档（[@oncleben31] - [#27216]）"}),`
`,(0,r.jsxs)(t.li,{children:["fan_reproduce_state（",(0,r.jsx)(t.a,{href:"https://github.com/Santobert",rel:"noopener noreferrer",target:"_blank",children:"@Santobert"})," - [#27227]）（[fan docs]）"]}),`
`,(0,r.jsxs)(t.li,{children:["为 light 集成添加改进的场景支持（",(0,r.jsx)(t.a,{href:"https://github.com/Santobert",rel:"noopener noreferrer",target:"_blank",children:"@Santobert"})," - [#27182]）（",(0,r.jsx)(t.a,{href:"/integrations/light/",children:"light docs"}),"）"]}),`
`,(0,r.jsx)(t.li,{children:"改进 influxdb 错误处理（[@definitio] - [#27225]）（[influxdb docs]）"}),`
`,(0,r.jsx)(t.li,{children:"重构 Tradfri 开关设备（[@ggravlingen] - [#26864]）（[tradfri docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["为 Flux Switch 添加初始状态（",(0,r.jsx)(t.a,{href:"https://github.com/Santobert",rel:"noopener noreferrer",target:"_blank",children:"@Santobert"})," - [#27089]）（[flux docs]）"]}),`
`,(0,r.jsx)(t.li,{children:"修复 SolarEdge_local 逆变器的华氏温度（[@scheric] - [#27096]）（[solaredge_local docs]）"}),`
`,(0,r.jsx)(t.li,{children:"添加激活场景的脚本快捷方式（[@mdonoughe] - [#27223]）"}),`
`,(0,r.jsx)(t.li,{children:"将 python-miio 版本升级至 0.4.6（[@syssi] - [#27231]）（[xiaomi_miio docs]）"}),`
`,(0,r.jsx)(t.li,{children:"添加小米空气加湿器 CB1（zhimi.humidifier.cb1）支持（[@syssi] - [#27232]）（[xiaomi_miio docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 io:SomfyBasicContactIOSystemSensor 添加到 TaHoma 组件（[@jensihnow] - [#27234]）（[tahoma docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 Homematic IP Cloud 添加基础测试支持（[@SukramJ] - [#27228]）（[homematicip_cloud docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["Neato 配置流程（",(0,r.jsx)(t.a,{href:"https://github.com/Santobert",rel:"noopener noreferrer",target:"_blank",children:"@Santobert"})," - [#26579]）（[neato docs]）"]}),`
`,(0,r.jsx)(t.li,{children:"PS4 升级到已重命名的依赖（[@ktnrg45] - [#27144]）（[ps4 docs]）"}),`
`,(0,r.jsx)(t.li,{children:"UniFi - 带宽传感器（[@Kane610] - [#27229]）（[unifi docs]）（breaking change）（new-platform）"}),`
`,(0,r.jsxs)(t.li,{children:["打开/关闭所有灯光，并等待结果（[@mjrider] - [#27078]）（",(0,r.jsx)(t.a,{href:"/integrations/light/",children:"light docs"}),"）"]}),`
`,(0,r.jsx)(t.li,{children:"重构 IKEA Tradfri，第二部分（[@ggravlingen] - [#27245]）（[tradfri docs]）（breaking change）"}),`
`,(0,r.jsxs)(t.li,{children:["升级 pybotvac 并使用新的异常（",(0,r.jsx)(t.a,{href:"https://github.com/Santobert",rel:"noopener noreferrer",target:"_blank",children:"@Santobert"})," - [#27249]）（[neato docs]）"]}),`
`,(0,r.jsx)(t.li,{children:"为 esphome 灯光的 async_turn_off 添加 'flash_length'（[@CQoute] - [#27214]）（[esphome docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为部分 Hassio 服务补充缺失的文档（[@oncleben31] - [#27215]）"}),`
`,(0,r.jsxs)(t.li,{children:["校验生成的条件（[@emontnemery] - [#27263]）（[binary_sensor docs]）（[device_automation docs]）（",(0,r.jsx)(t.a,{href:"/integrations/light/",children:"light docs"}),"）（[sensor docs]）（[switch docs]）"]}),`
`,(0,r.jsxs)(t.li,{children:["为 neato 集成添加属性（",(0,r.jsx)(t.a,{href:"https://github.com/Santobert",rel:"noopener noreferrer",target:"_blank",children:"@Santobert"})," - [#27260]）（[neato docs]）"]}),`
`,(0,r.jsx)(t.li,{children:"为 Foscam 摄像头组件添加 PTZ 支持（[@skgsergio] - [#27238]）（[foscam docs]）"}),`
`,(0,r.jsx)(t.li,{children:"在实体文档中说明 snake_case 状态属性命名约定（[@scop] - [#27287]）"}),`
`,(0,r.jsx)(t.li,{children:"升级 pylint（[@scop] - [#27279]）"}),`
`,(0,r.jsx)(t.li,{children:"修复 docs/source/api/helpers.rst 中的小拼写错误（[@bhageena] - [#27282]）"}),`
`,(0,r.jsx)(t.li,{children:"修复：拼写错误（[@SoldierCorp] - [#27267]）"}),`
`,(0,r.jsx)(t.li,{children:"重构 tradfri 灯光（[@ggravlingen] - [#27259]）（[tradfri docs]）"}),`
`,(0,r.jsx)(t.li,{children:"Neato 电池传感器（[@dshokouhi] - [#27286]）（[neato docs]）（new-platform）"}),`
`,(0,r.jsxs)(t.li,{children:["Neato 清理（",(0,r.jsx)(t.a,{href:"https://github.com/Santobert",rel:"noopener noreferrer",target:"_blank",children:"@Santobert"})," - [#27294]）（[neato docs]）"]}),`
`,(0,r.jsx)(t.li,{children:"UniFi - 改进控制器测试（[@Kane610] - [#27261]）（[unifi docs]）"}),`
`,(0,r.jsx)(t.li,{children:"校验生成的设备触发器（[@emontnemery] - [#27264]）（[binary_sensor docs]）（[deconz docs]）（[device_automation docs]）（[sensor docs]）（[zha docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复设备条件脚手架（[@emontnemery] - [#27300]）"}),`
`,(0,r.jsx)(t.li,{children:"降低 withings 日志的噪音（[@vangorra] - [#27311]）（[withings docs]）"}),`
`,(0,r.jsx)(t.li,{children:"连接错误时不要使 smtp 通知服务失败（[@bbrendon] - [#27240]）（[smtp docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 import 移至顶层（[@exxamalte] - [#27314]）（[transport_nsw docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 geo_rss_events 组件中的 import（[@exxamalte] - [#27313]）（[geo_rss_events docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 import 移至顶层（[@exxamalte] - [#27320]）（[feedreader docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 certifi 升级至 >=2019.9.11（[@fabaff] - [#27323]）"}),`
`,(0,r.jsx)(t.li,{children:"统一 user name 与 username（[@ottersen] - [#27328]）（[transmission docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 beautifulsoup4 升级至 4.8.1（[@fabaff] - [#27325]）（[scrape docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 sqlalchemy 升级至 1.3.9（[@fabaff] - [#27322]）（[recorder docs]）（[sql docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复 Logi Circle 摄像头不响应打开/关闭命令的问题（[@evanjd] - [#27317]）（[logi_circle docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["添加 scene.apply 服务（",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - [#27298]）"]}),`
`,(0,r.jsxs)(t.li,{children:["改进 Neato 登录流程（",(0,r.jsx)(t.a,{href:"https://github.com/Santobert",rel:"noopener noreferrer",target:"_blank",children:"@Santobert"})," - [#27327]）（[neato docs]）"]}),`
`,(0,r.jsx)(t.li,{children:"校验生成的设备动作（[@emontnemery] - [#27262]）（[device_automation docs]）（[zha docs]）"}),`
`,(0,r.jsx)(t.li,{children:"清理 HomematicIP Cloud 的属性处理（[@SukramJ] - [#27331]）（[homematicip_cloud docs]）"}),`
`,(0,r.jsx)(t.li,{children:"在传感器设备触发器能力中包含 unit_of_measurement（[@emontnemery] - [#27265]）（[sensor docs]）"}),`
`,(0,r.jsx)(t.li,{children:"改进 UniFi 配置流程测试并添加选项流程测试（[@Kane610] - [#27340]）（[unifi docs]）"}),`
`,(0,r.jsx)(t.li,{children:"在 pre-commit 中运行 mypy（[@scop] - [#27339]）"}),`
`,(0,r.jsx)(t.li,{children:"将 import 移至顶层（[@exxamalte] - [#27348]）（[workday docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 caldav 组件中的 import（[@exxamalte] - [#27349]）（[caldav docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 logger.set_level 服务添加文档（[@oncleben31] - [#27211]）"}),`
`,(0,r.jsx)(t.li,{children:"支持设备触发器的异步校验（[@emontnemery] - [#27333]）（[automation docs]）（[deconz docs]）（[zha docs]）"}),`
`,(0,r.jsx)(t.li,{children:"deCONZ - 更新发现地址（[@Kane610] - [#27365]）（[deconz docs]）"}),`
`,(0,r.jsx)(t.li,{children:"重构 Tradfri 常量（[@ggravlingen] - [#27334]）（[tradfri docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["为所有带测试的依赖安装 requirements（",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - [#27362]）（[epsonworkforce docs]）（[ign_sismologia docs]）（[supla docs]）"]}),`
`,(0,r.jsxs)(t.li,{children:["将 Neato 迁移为使用顶层 import（",(0,r.jsx)(t.a,{href:"https://github.com/Santobert",rel:"noopener noreferrer",target:"_blank",children:"@Santobert"})," - [#27363]）（[neato docs]）"]}),`
`,(0,r.jsx)(t.li,{children:"修复 ecobee 天气平台（[@marthoc] - [#27369]）（[ecobee docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 vlc 组件中的 import（[@mnigbur] - [#27361]）（[vlc docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 season 组件中的 import（[@Quentame] - [#27358]）（[season docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 nissan_leaf 组件中的 import（[@Quentame] - [#27359]）（[nissan_leaf docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 netatmo 组件中的 import（[@Quentame] - [#27360]）（[netatmo docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 import 移至顶层（[@exxamalte] - [#27353]）（[onkyo docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 import 移至顶层（[@exxamalte] - [#27352]）（[systemmonitor docs]）"}),`
`,(0,r.jsx)(t.li,{children:"允许 Google Assistant 相对音量控制（[@RyanEwen] - [#26585]）（[google_assistant docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移除 hipchat（[@fabaff] - [#27399]）（breaking change）"}),`
`,(0,r.jsx)(t.li,{children:"移动 waze_travel_time 组件中的 import（[@eifinger] - [#27384]）（[waze_travel_time docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 wemo 组件中的 import（[@Quentame] - [#27393]）（[wemo docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 wink 组件中的 import（[@Quentame] - [#27392]）（[wink docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 wunderlist 组件中的 import（[@Quentame] - [#27391]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 xmpp 组件中的 import（[@Quentame] - [#27390]）（[xmpp docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 yamaha + yamaha_musiccast 组件中的 import（[@Quentame] - [#27389]）（[yamaha docs]）（[yamaha_musiccast docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 zengge 组件中的 import（[@Quentame] - [#27387]）（[zengge docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 zestimate 组件中的 import（[@Quentame] - [#27386]）（[zestimate docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 zigbee 组件中的 import（[@Quentame] - [#27383]）（[zigbee docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 yr 组件中的 import（[@Quentame] - [#27382]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 google_travel_time 组件中的 import（[@eifinger] - [#27381]）（[google_travel_time docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 github 组件中的 import（[@mnigbur] - [#27406]）（[github docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 eufy 组件中的 import（[@mnigbur] - [#27405]）（[eufy docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 apple_tv 组件中的 import（[@Quentame] - [#27356]）（[apple_tv docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移除 hydroquebec 集成（ADR-0004）（[@frenck] - [#27407]）"}),`
`,(0,r.jsxs)(t.li,{children:["标准化犹太历时间传感器中的时间（",(0,r.jsx)(t.a,{href:"https://github.com/tsvi",rel:"noopener noreferrer",target:"_blank",children:"@tsvi"})," - [#26940]）（",(0,r.jsx)(t.a,{href:"/integrations/jewish_calendar/",children:"jewish_calendar docs"}),"）（breaking change）"]}),`
`,(0,r.jsxs)(t.li,{children:['回退"允许 Google Assistant 相对音量控制（#26585）"（',(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - [#27416]）（[google_assistant docs]）"]}),`
`,(0,r.jsx)(t.li,{children:"将 aiohttp 升级至 3.6.2（[@frenck] - [#27409]）"}),`
`,(0,r.jsx)(t.li,{children:"将 sqlalchemy 升级至 1.3.10（[@frenck] - [#27408]）（[recorder docs]）（[sql docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["将 songpal import 移至顶部（",(0,r.jsx)(t.a,{href:"https://github.com/rytilahti",rel:"noopener noreferrer",target:"_blank",children:"@rytilahti"})," - [#27402]）（",(0,r.jsx)(t.a,{href:"/integrations/songpal/",children:"songpal docs"}),"）"]}),`
`,(0,r.jsx)(t.li,{children:"将 python-slugify 升级至 3.0.6（[@quthla] - [#27430]）"}),`
`,(0,r.jsx)(t.li,{children:"为 Homematic IP Cloud 重构 home --\x3e hap（[@SukramJ] - [#27368]）（[homematicip_cloud docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 Arduino import（[@tulindo] - [#27438]）（[arduino docs]）"}),`
`,(0,r.jsx)(t.li,{children:"更新上游（[@cgtobi] - [#27440]）（[rmvtransport docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 waterfurnace 组件中的 import（[@Quentame] - [#27449]）（[waterfurnace docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 pyhik 升级至 0.2.4（[@mezz64] - [#27523]）（[hikvision docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 import 移至顶层（[@Bouni] - [#27511]）（[browser docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 updater 组件中的 import（[@Quentame] - [#27485]）（[updater docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 rmvtransport 中的 import（[@cgtobi] - [#27420]）（[rmvtransport docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["SNMP 开关的负载不保证为整数（[@cyberjacob] - [#27422]）（",(0,r.jsx)(t.a,{href:"/integrations/snmp/",children:"snmp docs"}),"）"]}),`
`,(0,r.jsx)(t.li,{children:"将 trend import 移至顶层（[@thaohtp] - [#27507]）（[trend docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 waqi 组件中的 import（[@Quentame] - [#27450]）（[waqi docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 acer_projector 组件中的 import（[@Bouni] - [#27456]）（[acer_projector docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 vizio 组件中的 import（[@Quentame] - [#27452]）（[vizio docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 pygatt 升级至 4.0.5（[@foreign-sub] - [#27526]）（[bluetooth_le_tracker docs]）（[skybeacon docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复设备条件脚手架的类型标注（[@emontnemery] - [#27487]）"}),`
`,(0,r.jsx)(t.li,{children:"将 upcloud 组件中的 import 移至顶层（[@thaohtp] - [#27514]）（[upcloud docs]）"}),`
`,(0,r.jsx)(t.li,{children:"重构 Tradfri 窗帘（[@ggravlingen] - [#27413]）（[tradfri docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 input number 集成添加改进的场景支持（[@abstrakct] - [#27530]）（[input_number docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 http 组件中的 import（[@Quentame] - [#27474]）（[http docs]）"}),`
`,(0,r.jsx)(t.li,{children:"优雅地处理脚本动作中的空服务（[@emontnemery] - [#27467]）"}),`
`,(0,r.jsx)(t.li,{children:"将 import 移至顶层（[@Bouni] - [#27494]）（[auth docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 rfxtrx 组件中的 import（[@javicalle] - [#27549]）（[rfxtrx docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 downloader 填充 services.yaml（[@Mofeywalker] - [#27553]）"}),`
`,(0,r.jsx)(t.li,{children:"为 Homematic IP Cloud 天气添加测试（[@SukramJ] - [#27536]）"}),`
`,(0,r.jsx)(t.li,{children:"为 Homematic IP Cloud 防盗报警面板添加测试（[@SukramJ] - [#27534]）"}),`
`,(0,r.jsx)(t.li,{children:"为 Homematic IP Cloud 窗帘添加测试（[@SukramJ] - [#27535]）"}),`
`,(0,r.jsx)(t.li,{children:"为 Homematic IP Cloud 传感器添加测试（[@SukramJ] - [#27533]）"}),`
`,(0,r.jsx)(t.li,{children:"将 import 移至顶层（[@Bouni] - [#27512]）（[bt_home_hub_5 docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 Homematic IP Cloud 气候添加测试（[@SukramJ] - [#27472]）（[homematicip_cloud docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 import 移至顶层（[@Bouni] - [#27508]）（[broadlink docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 import 移至顶层（[@Bouni] - [#27509]）（[brottsplatskartan docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 startca 中的 import 移至顶层（[@thaohtp] - [#27510]）（[startca docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 import 移至顶层（[@Bouni] - [#27503]）（[bluetooth_le_tracker docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 import 移至顶层（[@Bouni] - [#27501]）（[bh1750 docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 import 移至顶层（[@Bouni] - [#27498]）（[axis docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 blink 版本更新至 0.14.2（[@fronzbot] - [#27555]）（[blink docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 import 移至顶层（[@Bouni] - [#27500]）（[bbox docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 aruba 组件中的 import 移至顶层（[@thaohtp] - [#27497]）（[aruba docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 import 移至顶层（[@Bouni] - [#27496]）（[aws docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 import 移至顶层（[@Bouni] - [#27495]）"}),`
`,(0,r.jsx)(t.li,{children:"为 lock 集成添加设备条件支持（[@emontnemery] - [#27488]）（[lock docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 import 移至顶层（[@Bouni] - [#27483]）（[aquostv docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 uscis 组件中的 import（[@Quentame] - [#27481]）（[uscis docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 vasttrafik 组件中的 import（[@Quentame] - [#27480]）（[vasttrafik docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 venstar 组件中的 import（[@Quentame] - [#27478]）（[venstar docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 verisure 组件中的 import（[@Quentame] - [#27476]）（[verisure docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 vera 组件中的 import（[@Quentame] - [#27477]）（[vera docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["修复网络错误后的更新（",(0,r.jsx)(t.a,{href:"https://github.com/bieniu",rel:"noopener noreferrer",target:"_blank",children:"@bieniu"})," - [#27444]）（",(0,r.jsx)(t.a,{href:"/integrations/airly/",children:"airly docs"}),"）"]}),`
`,(0,r.jsx)(t.li,{children:"移动 AmazonPolly import（[@tulindo] - [#27443]）（[amazon_polly docs]）"}),`
`,(0,r.jsx)(t.li,{children:"更改关于 dev-info 面板的持久通知（[@fredrike] - [#27441]）（[hassio docs]）（[homeassistant docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 pysyncthru 升级至 0.5.0（[@foreign-sub] - [#27439]）（[syncthru docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 RtmAPI 升级至 0.7.2（[@quthla] - [#27433]）（[remember_the_milk docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 watson_iot 组件中的 import（[@Quentame] - [#27448]）（[watson_iot docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["将 import 移至顶层（[@Bouni] - [#27454]）（",(0,r.jsx)(t.a,{href:"/integrations/abode/",children:"abode docs"}),"）"]}),`
`,(0,r.jsx)(t.li,{children:"将 PyGithub 升级至 1.43.8（[@quthla] - [#27432]）（[github docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 w800rf32 组件中的 import（[@Quentame] - [#27451]）（[w800rf32 docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 import 移至顶层（[@Bouni] - [#27458]）（[ads docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 dht 组件中的 import（[@doudz] - [#27459]）（[dht docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 Epson import（[@tulindo] - [#27457]）（[epson docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 import 移至顶层（[@Bouni] - [#27468]）（[anthemav docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 import 移至顶层（[@Bouni] - [#27469]）（[aprs docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 pushbullet 组件的 import（[@doudz] - [#27460]）（[pushbullet docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 Homematic IP Cloud 开关添加测试（[@SukramJ] - [#27532]）"}),`
`,(0,r.jsx)(t.li,{children:"为 cover 平台添加设备条件（[@Mofeywalker] - [#27544]）（[cover docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["为脚手架添加设备自动化字符串（",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - [#27556]）"]}),`
`,(0,r.jsx)(t.li,{children:"移动 tts 组件中的 import（[@Michsior14] - [#27565]）（[tts docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 browser 集成填充 services.yaml（[@springstan] - [#27563]）"}),`
`,(0,r.jsx)(t.li,{children:"为 logbook 集成填充 services.yaml（[@springstan] - [#27560]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 tikteck 组件中的 import（[@Michsior14] - [#27568]）（[tikteck docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复使用 onkyo 组件时 pioneer 的音量问题（[@foxy82] - [#27218]）（[onkyo docs]）（breaking change）"}),`
`,(0,r.jsx)(t.li,{children:"将 alpha_vantage 升级至 2.1.1（[@fabaff] - [#27580]）（[alpha_vantage docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 thermoworks_smoke 组件中的 import（[@Michsior14] - [#27586]）（[thermoworks_smoke docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 pillow 升级至 6.2.0（[@fabaff] - [#27581]）（[image_processing docs]）（[proxy docs]）（[qrcode docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 deutsche_bahn 集成中的 import（[@springstan] - [#27579]）（[deutsche_bahn docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 thingspeak 组件中的 import（[@Michsior14] - [#27585]）（[thingspeak docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 tplink_lte 组件中的 import（[@Michsior14] - [#27583]）（[tplink_lte docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 bme280 组件中的 import（[@Bouni] - [#27505]）（[bme280 docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 tplink 组件中的 import（[@Michsior14] - [#27567]）（[tplink docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["为 abode 添加配置条目和设备注册表（[@shred86] - [#26699]）（",(0,r.jsx)(t.a,{href:"/integrations/abode/",children:"abode docs"}),"）（breaking change）"]}),`
`,(0,r.jsx)(t.li,{children:"允许 MQTT json 灯光浮点数过渡（[@starkillerOG] - [#27253]）（[mqtt docs]）（breaking change）"}),`
`,(0,r.jsx)(t.li,{children:"移动 rflink 组件中的 import（[@javicalle] - [#27367]）（[rflink docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 tibber 组件中的 import（[@Michsior14] - [#27584]）（[tibber docs]）"}),`
`,(0,r.jsx)(t.li,{children:"升级至 flake8-docstrings 1.5.0、pytest 5.2.1 和 pytest-cov 2.8.1（[@scop] - [#27588]）"}),`
`,(0,r.jsx)(t.li,{children:"将 Mastodon.py 升级至 1.5.0（[@fabaff] - [#27598]）（[mastodon docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 syslog 中的 import（[@Michsior14] - [#27602]）（[syslog docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 media_extractor 组件的 services.yaml 添加内容（[@Mofeywalker] - [#27608]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 ted5000 组件中的 import（[@Michsior14] - [#27601]）（[ted5000 docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 tellstick 组件中的 import（[@Michsior14] - [#27600]）（[tellstick docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动顶层 import（[@ggravlingen] - [#27597]）（[tradfri docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["改进 neato 测试（",(0,r.jsx)(t.a,{href:"https://github.com/Santobert",rel:"noopener noreferrer",target:"_blank",children:"@Santobert"})," - [#27578]）（[neato docs]）"]}),`
`,(0,r.jsx)(t.li,{children:"重构 Tradfri 基类（[@ggravlingen] - [#27589]）（[tradfri docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["Google Assistant 本地 SDK（",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - [#27428]）（[cloud docs]）（[google_assistant docs]）（[http docs]）（[webhook docs]）（[zeroconf docs]）"]}),`
`,(0,r.jsx)(t.li,{children:"将 pyhomematic 更新至 0.1.61（[@danielperna84] - [#27620]）（[homematic docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复：kaiterra API 调用超时后的异常（[@Michsior14] - [#27622]）（[kaiterra docs]）"}),`
`,(0,r.jsx)(t.li,{children:"Issue #27288 将 tesla 组件的 import 移至顶部（[@stevendlander] - [#27618]）（[tesla docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 stream 组件的 services.yaml 添加内容（[@Mofeywalker] - [#27610]）"}),`
`,(0,r.jsx)(t.li,{children:"在 API 变更后更新 yandex transport（[@rishatik92] - [#27591]）（[yandex_transport docs]）"}),`
`,(0,r.jsx)(t.li,{children:"Issue #27288 将 FFMPEG 的 import 移至顶部（[@stevendlander] - [#27613]）（[ffmpeg docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 import 移至顶层（[@exxamalte] - [#27630]）（[pushover docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 synology_srm 组件中的 import（[@Michsior14] - [#27603]）（[synology_srm docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 import 移至顶层（[@Bouni] - [#27632]）（[bt_smarthub docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 import 移至顶层（[@Bouni] - [#27634]）（[cisco_ios docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 darksky 组件中的 import（[@exxamalte] - [#27633]）（[darksky docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复温度和供暖模式（[@crazyfx1] - [#27604]）（[vicare docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 import 移至顶层（[@Bouni] - [#27640]）（[co2signal docs]）"}),`
`,(0,r.jsx)(t.li,{children:"ESPHome 修复发布的中间状态（[@OttoWinter] - [#27638]）（[esphome docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 import 移至顶层（[@Bouni] - [#27641]）（[config docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复 html5 通知文档 URL（[@delphiki] - [#27636]）（[html5 docs]）"}),`
`,(0,r.jsx)(t.li,{children:"对 rfxtrx 类应用 isort（[@javicalle] - [#27615]）（[rfxtrx docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复 ESPHome 气候预设模式重构（[@OttoWinter] - [#27637]）（[esphome docs]）"}),`
`,(0,r.jsx)(t.li,{children:"重构 tensorflow 的 import（[@stevendlander] - [#27617]）（[tensorflow docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 bluesound 组件中的 import（[@Bouni] - [#27502]）（[bluesound docs]）"}),`
`,(0,r.jsx)(t.li,{children:'修复"支持设备触发器的异步校验"导致的 ZHA 回归（[@emontnemery] - [#27401]）（[automation docs]）（[deconz docs]）（[zha docs]）'}),`
`,(0,r.jsx)(t.li,{children:"移动 squeezebox 组件中的 import（[@Michsior14] - [#27650]）（[squeezebox docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["类型标注杂项修复（[@scop] - [#27543]）（[binary_sensor docs]）（[device_automation docs]）（",(0,r.jsx)(t.a,{href:"/integrations/light/",children:"light docs"}),"）（[sensor docs]）（[switch docs]）"]}),`
`,(0,r.jsx)(t.li,{children:"将前端更新至 20191014.0（[@bramkragten] - [#27661]）（[frontend docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 panasonic_viera 组件中的 import（[@javicalle] - [#27665]）（[panasonic_viera docs]）"}),`
`,(0,r.jsx)(t.li,{children:"改进发现标题（[@Kane610] - [#27664]）（[deconz docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 panasonic_bluray 组件中的 import（[@javicalle] - [#27658]）（[panasonic_bluray docs]）"}),`
`,(0,r.jsx)(t.li,{children:"更新 Alexa LockController 的解锁指令（[@ochlocracy] - [#27653]）（[alexa docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 statsd 组件中的 import（[@Michsior14] - [#27649]）（[statsd docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 steam_online 组件中的 import（[@Michsior14] - [#27648]）（[steam_online docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 stream 组件中的 import（[@Michsior14] - [#27647]）（[stream docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 switchmate 组件中的 import（[@Michsior14] - [#27646]）（[switchmate docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["移除通过受信任网络或 API 密码的直接认证（",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - [#27656]）（[auth docs]）（[http docs]）（[websocket_api docs]）（breaking change）"]}),`
`,(0,r.jsx)(t.li,{children:"添加 Apprise 通知集成（[@caronc] - [#26868]）（[apprise docs]）（new-integration）"}),`
`,(0,r.jsx)(t.li,{children:"弃用 Python 3.6 支持，3.8.0 已发布（[@scop] - [#27680]）（breaking change）"}),`
`,(0,r.jsx)(t.li,{children:"将 import 移至顶层（[@Bouni] - [#27682]）（[discord docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 import 移至顶层（[@Bouni] - [#27678]）（[digitalloggers docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 import 移至顶层（[@Bouni] - [#27675]）（[denonavr docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 import 移至顶层（[@Bouni] - [#27677]）（[digital_ocean docs]）"}),`
`,(0,r.jsx)(t.li,{children:"处理可能不存在的标记属性（[@bwarden] - [#27519]）（[cups docs]）"}),`
`,(0,r.jsx)(t.li,{children:"改进 HomematicIP Cloud 的代码覆盖率（[@SukramJ] - [#27606]）（[homematicip_cloud docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 decora 组件中的 import（[@Bouni] - [#27645]）（[decora docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 import 移至顶层（[@Bouni] - [#27683]）（[dlib_face_detect docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 yeelight + yeelightsunflower 组件中的 import（[@Quentame] - [#27388]）（[yeelight docs]）（[yeelightsunflower docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 bme680 组件中的 import（[@Bouni] - [#27506]）（[bme680 docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复 soma 配置流程中缺失的字符串（[@ratsept] - [#27689]）（[soma docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 import 移至顶层（[@Bouni] - [#27695]）（[dnsip docs]）"}),`
`,(0,r.jsx)(t.li,{children:"在 owntracks 中添加电池状态（[@luca-angemi] - [#27686]）（[owntracks docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 import 移至顶层（[@Bouni] - [#27693]）（[dlib_face_identify docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 fritzconnection 依赖更新至 0.8.4（[@AaronDavidSchneider] - [#27698]）（[fritz docs]）（[fritzbox_netmonitor docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 spotify 集成中的 import 移至顶层（[@springstan] - [#27703]）（[spotify docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 import 移至顶层（[@Bouni] - [#27679]）（[discogs docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 PyMata 升级至 2.20（[@quthla] - [#27431]）（[arduino docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 input_text 添加改进的场景支持（[@abstrakct] - [#27687]）（[input_text docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["修复配置 import（",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - [#27669]）（[config docs]）"]}),`
`,(0,r.jsx)(t.li,{children:"为 input_select 添加改进的场景支持（[@abstrakct] - [#27697]）（[input_select docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 sony_projector 组件中的 import（[@Michsior14] - [#27718]）（[sony_projector docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 speedtestdotnet 组件中的 import（[@Michsior14] - [#27716]）（[speedtestdotnet docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 spotcrime 组件中的 import（[@Michsior14] - [#27715]）（[spotcrime docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 fritzbox_callmonitor 组件中的 import 移至顶层（[@springstan] - [#27705]）（[fritzbox_callmonitor docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 import 移至顶层（[@Bouni] - [#27696]）（[dovado docs]）"}),`
`,(0,r.jsx)(t.li,{children:"用于 Orange and Rockland Utility 智能电表的新传感器平台集成（[@bvlaicu] - [#27571]）（[oru docs]）（new-integration）"}),`
`,(0,r.jsx)(t.li,{children:"移动 device_tracker 组件中的 import（[@Bouni] - [#27676]）（[device_tracker docs]）"}),`
`,(0,r.jsx)(t.li,{children:"添加 evohome high_precision 温度（[@zxdavb] - [#27513]）（[evohome docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 Kodi 组件中的 import（[@tulindo] - [#27728]）（[kodi docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["为 Airly 集成添加传感器平台（",(0,r.jsx)(t.a,{href:"https://github.com/bieniu",rel:"noopener noreferrer",target:"_blank",children:"@bieniu"})," - [#27717]）（",(0,r.jsx)(t.a,{href:"/integrations/airly/",children:"airly docs"}),"）（new-platform）"]}),`
`,(0,r.jsx)(t.li,{children:"将 pyatmo 版本升级至 2.3.2（[@cgtobi] - [#27731]）（[netatmo docs]）"}),`
`,(0,r.jsx)(t.li,{children:"Azure 上的新缓存（[@pvizeli] - [#27739]）"}),`
`,(0,r.jsx)(t.li,{children:"为 mypy 添加缓存（[@pvizeli] - [#27745]）"}),`
`,(0,r.jsx)(t.li,{children:"将 ndms2-client 升级至 0.0.10（[@foxel] - [#27734]）（[keenetic_ndms2 docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 youtube_dl 升级至 2019.10.16（[@BKPepe] - [#27737]）（[media_extractor docs]）"}),`
`,(0,r.jsx)(t.li,{children:"Axis - 通过添加占位符支持改进发现标题（[@Kane610] - [#27663]）（[axis docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 alarm_control_panel 集成添加设备动作支持（[@emontnemery] - [#27616]）（[alarm_control_panel docs]）（[device_automation docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 slack 和 socialblade 中的 import（[@springstan] - [#27747]）（[samsungtv docs]）（[slack docs]）（[socialblade docs]）"}),`
`,(0,r.jsx)(t.li,{children:"在 pre-commit 中不带参数运行 mypy 以与 CI 一致（[@scop] - [#27741]）"}),`
`,(0,r.jsx)(t.li,{children:"修复 melissa 的开/关（[@kennedyshead] - [#27733]）（[melissa docs]）"}),`
`,(0,r.jsx)(t.li,{children:"离线时忘记认证令牌以便重新连接（[@antlarr] - [#26630]）（[amcrest docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 rpi.gpio 升级到 0.7.0（[@Misiu] - [#27753]）（[mcp23017 docs]）（[rpi_gpio docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 rpi_gpio 中的导入（[@Misiu] - [#27752]）（[rpi_gpio docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 ifttt 组件中的导入（[@Quentame] - [#27792]）（[ifttt docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 keyboard 组件中的导入（[@Quentame] - [#27791]）（[keyboard docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 linux_battery 组件中的导入（[@Quentame] - [#27789]）（[linux_battery docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 ampio 组件中的导入（[@Bouni] - [#27788]）（[ampio docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 liveboxplaytv 组件中的导入（[@Quentame] - [#27790]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 amcrest 组件中的导入（[@Bouni] - [#27787]）（[amcrest docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 imap + imap_email_content 组件中的导入（[@Quentame] - [#27793]）（[imap docs]）（[imap_email_content docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 netgear_lte 组件中的导入（[@Quentame] - [#27777]）（[netgear_lte docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 nest 组件中的导入（[@Quentame] - [#27778]）（[nest docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将导入移至顶层（[@Bouni] - [#27781]）（[airvisual docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 netgear 组件中的导入（[@Quentame] - [#27776]）（[netgear docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将导入移至顶层（[@Bouni] - [#27784]）"}),`
`,(0,r.jsx)(t.li,{children:"为 Android TV 集成生成 ADB 密钥（[@JeffLIrion] - [#27344]）（[androidtv docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将导入移至顶层（[@Bouni] - [#27782]）（[aladdin_connect docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 android_ip_webcam 组件中的导入（[@Bouni] - [#27797]）（[android_ip_webcam docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["为 KNX 空调添加 on_off_inverted（[@tombbo] - [#25900]）（",(0,r.jsx)(t.a,{href:"/integrations/knx/",children:"knx docs"}),"）"]}),`
`,(0,r.jsx)(t.li,{children:"移动 html5 组件中的导入（[@Quentame] - [#27473]）（[html5 docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 mqtt 组件中的导入（[@exxamalte] - [#27835]）（[mqtt docs]）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"移动 august 组件中的导入（[@Bouni] - [#27810]）（[august docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 asterisk_mbox 组件中的导入（[@Bouni] - [#27807]）（[asterisk_mbox docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 arlo 组件中的导入（[@Bouni] - [#27806]）（[arlo docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 aqualogic 组件中的导入（[@Bouni] - [#27805]）（[aqualogic docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 apcupsd 组件中的导入（[@Bouni] - [#27803]）（[apcupsd docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 awair 组件中的导入（[@Bouni] - [#27811]）（[awair docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 baidu 组件中的导入（[@Bouni] - [#27812]）（[baidu docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 gitlab_ci 组件中的导入（[@Quentame] - [#27827]）（[gitlab_ci docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 google 组件中的导入（[@Quentame] - [#27826]）（[google docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复 Mypy 设置（[@scop] - [#27825]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 flic 组件中的导入（[@Quentame] - [#27821]）（[flic docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 fitbit 组件中的导入（[@Quentame] - [#27820]）（[fitbit docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 flux_led 组件中的导入（[@Quentame] - [#27822]）（[flux_led docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 fritz + fritzbox_netmonitor 组件中的导入（[@Quentame] - [#27823]）（[fritz docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 MCP23017 组件中的导入（[@Misiu] - [#27769]）（[mcp23017 docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 anel_pwrctrl 组件中的导入（[@Bouni] - [#27798]）（[anel_pwrctrl docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 bbb_gpio 组件中的导入（[@Bouni] - [#27813]）（[bbb_gpio docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 bitcoin 组件中的导入（[@Bouni] - [#27814]）（[bitcoin docs]）"}),`
`,(0,r.jsx)(t.li,{children:"升级客户端（[@zxdavb] - [#27799]）（[geniushub docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 telegram_bot 组件中的导入（[@Quentame] - [#27785]）（[telegram_bot docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为锁集成添加设备动作支持（[@emontnemery] - [#27499]）（[lock docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 SolarEdge_local 添加电网传感器（[@scheric] - [#27247]）（[solaredge_local docs]）"}),`
`,(0,r.jsx)(t.li,{children:"卸载 linky 配置条目（[@Quentame] - [#27831]）"}),`
`,(0,r.jsxs)(t.li,{children:["修复数据来源标注（",(0,r.jsx)(t.a,{href:"https://github.com/bieniu",rel:"noopener noreferrer",target:"_blank",children:"@bieniu"})," - [#27815]）（",(0,r.jsx)(t.a,{href:"/integrations/airly/",children:"airly docs"}),"）"]}),`
`,(0,r.jsx)(t.li,{children:"在状态更新中添加对连接错误的处理，添加 available 属性（[@ratsept] - [#27794]）（[soma docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 HomematicIP 空调和 acp 添加 device_info（[@SukramJ] - [#27771]）（[homematicip_cloud docs]）"}),`
`,(0,r.jsx)(t.li,{children:"添加 opentherm_gw 选项流程。（[@mvn23] - [#27316]）（[opentherm_gw docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 MQTT 设备追踪器添加将非默认主题负载映射到地理位置区域/状态的功能（[@raman325] - [#27143]）（[mqtt docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["将节日信息合并到带有多个属性的单一传感器中（",(0,r.jsx)(t.a,{href:"https://github.com/tsvi",rel:"noopener noreferrer",target:"_blank",children:"@tsvi"})," - [#27654]）（",(0,r.jsx)(t.a,{href:"/integrations/jewish_calendar/",children:"jewish_calendar docs"}),"）（breaking change）"]}),`
`,(0,r.jsx)(t.li,{children:"添加 sinch 集成（notify 组件）（[@bendikrb] - [#26502]）（[sinch docs]）（new-integration）"}),`
`,(0,r.jsx)(t.li,{children:"为 route53 集成添加服务描述（[@tefinger] - [#27774]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 openweathermap 组件中的导入（[@Quentame] - [#27779]）（[openweathermap docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 apns 组件中的导入（[@Bouni] - [#27804]）（[apns docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 yweather 中的导入（[@Misiu] - [#27842]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 brunt 组件中的导入（[@Bouni] - [#27856]）（[brunt docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 blockchain 组件中的导入（[@Bouni] - [#27852]）（[blockchain docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 blackbird 导入（[@Bouni] - [#27849]）（[blackbird docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 Python 3.8 添加 cryptography + numpy（[@pvizeli] - [#27861]）（[iqvia docs]）（[opencv docs]）（[tensorflow docs]）（[trend docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 bom 组件中的导入（[@Bouni] - [#27854]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 bmw_connected_drive 组件中的导入（[@Bouni] - [#27853]）（[bmw_connected_drive docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 blink 组件中的导入（[@Bouni] - [#27850]）（[blink docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 blinksticklight 组件中的导入（[@Bouni] - [#27851]）（[blinksticklight docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 recorder 组件中的导入（[@exxamalte] - [#27859]）（[recorder docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["重构 conversation 集成（",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - [#27839]）（[conversation docs]）（[shopping_list docs]）"]}),`
`,(0,r.jsx)(t.li,{children:"在 CI 和 tox 中使用 pre-commit（[@scop] - [#27743]）"}),`
`,(0,r.jsxs)(t.li,{children:["引入新的 OAuth2 配置流程辅助工具（",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - [#27727]）（[somfy docs]）（breaking change）"]}),`
`,(0,r.jsx)(t.li,{children:"移动 fritz、fritz 设备追踪器、fritzdect、fritzbox netmonitor 中的导入（[@springstan] - [#27746]）（[fritz docs]）（[fritzbox docs]）（[fritzbox_netmonitor docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 cppm_tracker 组件中的导入（[@Bouni] - [#27889]）（[cppm_tracker docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 concord232 组件中的导入（[@Bouni] - [#27887]）（[concord232 docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 comfoconnect 组件中的导入（[@Bouni] - [#27886]）（[comfoconnect docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 coinmarketcap 组件中的导入（[@Bouni] - [#27885]）（[coinmarketcap docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 coinbase 组件中的导入（[@Bouni] - [#27884]）（[coinbase docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 ciscospark 组件中的导入（[@Bouni] - [#27879]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 cisco_webex_teams 组件中的导入（[@Bouni] - [#27878]）（[cisco_webex_teams docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 cmus 组件中的导入（[@Bouni] - [#27883]）（[cmus docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 cloud 组件中的导入（[@Bouni] - [#27881]）（[cloud docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 Hue 传感器添加移除功能（[@bramkragten] - [#27652]）（[hue docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 hikvisioncam 的导入移至顶层（[@briglx] - [#27895]）（[hikvisioncam docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 coolmaster 组件中的导入（[@Bouni] - [#27888]）（[coolmaster docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 cisco_mobility_express 组件中的导入（[@Bouni] - [#27877]）（[cisco_mobility_express docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 cast 组件中的导入（[@Bouni] - [#27875]）（[cast docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 canary 组件中的导入（[@Bouni] - [#27874]）（[canary docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 buienradar 组件中的导入（[@Bouni] - [#27873]）（[buienradar docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 channels 组件中的导入（[@Bouni] - [#27876]）（[channels docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 nilu 组件中的导入（[@hfurubotten] - [#27896]）（[nilu docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["为云端检查添加保护（",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - [#27901]）（[owntracks docs]）（[smartthings docs]）"]}),`
`,(0,r.jsx)(t.li,{children:"将 keyring 升级到 19.2.0（[@foreign-sub] - [#27899]）"}),`
`,(0,r.jsxs)(t.li,{children:["改进 OAuth2 辅助工具的头部检查（",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - [#27897]）"]}),`
`,(0,r.jsxs)(t.li,{children:["吸尘器状态重现（",(0,r.jsx)(t.a,{href:"https://github.com/Santobert",rel:"noopener noreferrer",target:"_blank",children:"@Santobert"})," - [#27868]）（[vacuum docs]）"]}),`
`,(0,r.jsx)(t.li,{children:"Azure pytest 并行化（[@pvizeli] - [#27864]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 htu21d 组件的导入（[@briglx] - [#27908]）（[htu21d docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 hp_ilo 组件的导入（[@briglx] - [#27906]）（[hp_ilo docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["修复不稳定的集成测试（",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - [#27905]）"]}),`
`,(0,r.jsx)(t.li,{children:"移动 harmony 组件中的导入（[@briglx] - [#27904]）（[harmony docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 harman_kardon_avr 的导入移至顶层（[@briglx] - [#27903]）（[harman_kardon_avr docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["在操作协程之前才创建它（",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - [#27907]）（[google_assistant docs]）"]}),`
`,(0,r.jsx)(t.li,{children:"报告状态（[@elupus] - [#27759]）（[google_assistant docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 pylint 升级到 2.4.3，astroid 升级到 2.3.2（[@scop] - [#27912]）"}),`
`,(0,r.jsx)(t.li,{children:"并行运行 pylint（[@pvizeli] - [#27919]）"}),`
`,(0,r.jsx)(t.li,{children:"拆分 Homematic 的颜色和效果支持（[@guillempages] - [#27299]）（[homematic docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 Homematic IP Cloud 添加空调配置文件（[@SukramJ] - [#27772]）（[homematicip_cloud docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 luftdaten 组件中的导入（[@Quentame] - [#27929]）（[luftdaten docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 homematicip 版本升级到 0.10.13（[@SukramJ] - [#27928]）（[homematicip_cloud docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 Envisalink 组件添加夜间布防模式支持（[@gdrapp] - [#27087]）（[envisalink docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 cpuspeed 组件中的导入（[@Bouni] - [#27890]）（[cpuspeed docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["移除依赖已安装依赖包的辅助工具导入（",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - [#27898]）"]}),`
`,(0,r.jsx)(t.li,{children:"将 mypy 升级到 0.740（[@scop] - [#27913]）（[cover docs]）（[group docs]）（[sun docs]）（[switch docs]）（[websocket_api docs]）（[zone docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["为窗帘（cover）集成添加改进的场景支持（",(0,r.jsx)(t.a,{href:"https://github.com/Santobert",rel:"noopener noreferrer",target:"_blank",children:"@Santobert"})," - [#27914]）（[cover docs]）"]}),`
`,(0,r.jsxs)(t.li,{children:["升级 abodepy 版本（[@shred86] - [#27931]）（",(0,r.jsx)(t.a,{href:"/integrations/abode/",children:"abode docs"}),"）"]}),`
`,(0,r.jsx)(t.li,{children:"添加对 AdGuard Home v0.99.0 的支持（[@frenck] - [#27926]）（[adguard docs]）（breaking change）"}),`
`,(0,r.jsx)(t.li,{children:"移除重复的 unique_id，为 issues 添加 unique_id（[@zxdavb] - [#27916]）（[geniushub docs]）（breaking change）"}),`
`,(0,r.jsx)(t.li,{children:"移除 stride（[@hmmbob] - [#27934]）（breaking change）"}),`
`,(0,r.jsxs)(t.li,{children:["导入 shuffle（",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - [#27935]）（[http docs]）（[persistent_notification docs]）（[stream docs]）"]}),`
`,(0,r.jsxs)(t.li,{children:["将 pysonos 更新到 0.0.24（",(0,r.jsx)(t.a,{href:"https://github.com/timmccor",rel:"noopener noreferrer",target:"_blank",children:"@timmccor"})," - [#27937]）（",(0,r.jsx)(t.a,{href:"/integrations/sonos/",children:"sonos docs"}),"）"]}),`
`,(0,r.jsxs)(t.li,{children:["升级 pybotvac（",(0,r.jsx)(t.a,{href:"https://github.com/Santobert",rel:"noopener noreferrer",target:"_blank",children:"@Santobert"})," - [#27933]）（[neato docs]）"]}),`
`,(0,r.jsxs)(t.li,{children:["Plex 平台的集中更新（",(0,r.jsx)(t.a,{href:"https://github.com/jjlawren",rel:"noopener noreferrer",target:"_blank",children:"@jjlawren"})," - [#27764]）（",(0,r.jsx)(t.a,{href:"/integrations/plex/",children:"plex docs"}),"）"]}),`
`,(0,r.jsxs)(t.li,{children:["移动 sonos 组件中的导入（[@Michsior14] - [#27938]）（",(0,r.jsx)(t.a,{href:"/integrations/sonos/",children:"sonos docs"}),"）"]}),`
`,(0,r.jsx)(t.li,{children:"移动 smappee 组件中的导入（[@Michsior14] - [#27943]）（[smappee docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 snapcast 组件中的导入（[@Michsior14] - [#27940]）（[snapcast docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["移动 snmp 组件中的导入（[@Michsior14] - [#27939]）（",(0,r.jsx)(t.a,{href:"/integrations/snmp/",children:"snmp docs"}),"）"]}),`
`,(0,r.jsx)(t.li,{children:"修复 whois 错误，检查 expiration_date 是否为列表并取第一个值（[@cyberjacob] - [#27930]）（[whois docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 sql 组件中的导入（[@Michsior14] - [#27713]）（[sql docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 smarthab 组件中的导入（[@Michsior14] - [#27942]）（[smarthab docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复 config_entries.async_forward_entry_unload 调用（第 1 步）（[@Quentame] - [#27857]）（[cert_expiry docs]）（[locative docs]）（[luftdaten docs]）（[withings docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 sma 组件中的导入（[@Michsior14] - [#27945]）（[sma docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["移除 tplink 设备追踪器（",(0,r.jsx)(t.a,{href:"https://github.com/rytilahti",rel:"noopener noreferrer",target:"_blank",children:"@rytilahti"})," - [#27936]）（[tplink docs]）"]}),`
`,(0,r.jsx)(t.li,{children:"在 Luci 组件中添加禁用 HTTPS 验证的选项（[@mzdrale] - [#27946]）（[luci docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复 evohome 缺陷并升级客户端（[@zxdavb] - [#27968]）（[evohome docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 dte_energy_bridge 组件中的导入（[@djpremier] - [#27975]）（[dte_energy_bridge docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 crimereports 组件中的导入（[@djpremier] - [#27973]）（[crimereports docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 serial 组件中的导入（[@zxdavb] - [#27971]）（[serial docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 onvif 组件中的导入（[@djpremier] - [#27969]）（[onvif docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 dweet 组件中的导入（[@djpremier] - [#27976]）（[dweet docs]）"}),`
`,(0,r.jsx)(t.li,{children:"重构 entity_ids、调整名称并合并类（[@zxdavb] - [#27921]）（[incomfort docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 ebusd 组件的导入（[@djpremier] - [#27979]）（[ebusd docs]）"}),`
`,(0,r.jsx)(t.li,{children:"对 geniushub 代码进行 isort（[@zxdavb] - [#27978]）（[geniushub docs]）"}),`
`,(0,r.jsx)(t.li,{children:"对 evohome 代码进行 isort（[@zxdavb] - [#27977]）（[evohome docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 futurenow 组件中的导入（[@djpremier] - [#27991]）（[futurenow docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 frontier_silicon 组件中的导入（[@djpremier] - [#27990]）（[frontier_silicon docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 gc100 组件中的导入（[@djpremier] - [#27993]）（[gc100 docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 gntp 组件中的导入（[@djpremier] - [#27994]）（[gntp docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 goalfeed 组件中的导入（[@djpremier] - [#27995]）（[goalfeed docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 everlights 组件中的导入（[@djpremier] - [#27983]）（[everlights docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 elkm1 组件中的导入（[@djpremier] - [#27982]）（[elkm1 docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 osramlightify 组件中的导入（[@javicalle] - [#27985]）（[osramlightify docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 eliqonline 组件中的导入（[@djpremier] - [#27980]）（[eliqonline docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 frontend 组件中的导入（[@djpremier] - [#27988]）（[frontend docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 message_bird 组件中的导入（[@djpremier] - [#28022]）（[message_bird docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 mopar 组件中的导入（[@djpremier] - [#28028]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 mvglive 组件中的导入（[@djpremier] - [#28031]）（[mvglive docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 mpd 组件中的导入（[@djpremier] - [#28030]）（[mpd docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 namecheapdns 组件中的导入（[@djpremier] - [#28034]）（[namecheapdns docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 neurio_energy 组件中的导入（[@djpremier] - [#28035]）（[neurio_energy docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 openevse 组件中的导入（[@djpremier] - [#28043]）（[openevse docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 magicseaweed 组件中的导入（[@djpremier] - [#28020]）（[magicseaweed docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 lw12wifi 组件中的导入（[@djpremier] - [#28019]）（[lw12wifi docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 logbook 组件中的导入（[@djpremier] - [#28016]）（[logbook docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 lirc 组件中的导入（[@djpremier] - [#28015]）（[lirc docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 linode 组件中的导入（[@djpremier] - [#28014]）（[linode docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 oasa_telematics 组件中的导入（[@djpremier] - [#28039]）（[oasa_telematics docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 iss 组件中的导入（[@djpremier] - [#28003]）（[iss docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 iperf3 组件中的导入（[@djpremier] - [#28002]）（[iperf3 docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 pandora 组件中的导入（[@djpremier] - [#28045]）（[pandora docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 otp 组件中的导入（[@djpremier] - [#28044]）（[otp docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 ohmconnect 组件中的导入（[@djpremier] - [#28041]）（[ohmconnect docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 norway_air 组件中的导入（[@djpremier] - [#28037]）（[norway_air docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 niko_home_control 组件中的导入（[@djpremier] - [#28036]）（[niko_home_control docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 mythicbeastsdns 组件中的导入（[@djpremier] - [#28033]）（[mythicbeastsdns docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 mychevy 组件中的导入（[@djpremier] - [#28032]）（[mychevy docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 mobile_app 组件中的导入（[@djpremier] - [#28027]）（[mobile_app docs]）"}),`
`,(0,r.jsx)(t.li,{children:"添加 Vivotek 摄像头组件代码所有者（[@HarlemSquirrel] - [#28024]）（[vivotek docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 metoffice 组件中的导入（[@djpremier] - [#28023]）（[metoffice docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 lupusec 组件中的导入（[@djpremier] - [#28018]）（[lupusec docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 loopenergy 组件中的导入（[@djpremier] - [#28017]）（[loopenergy docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 lifx_legacy 组件中的导入（[@djpremier] - [#28013]）（[lifx_legacy docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 lifx 组件中的导入（[@djpremier] - [#28012]）（[lifx docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 lg_soundbar 组件中的导入（[@djpremier] - [#28011]）（[lg_soundbar docs]）"}),`
`,(0,r.jsx)(t.li,{children:"Glances 配置流程（[@engrbm87] - [#27221]）（[glances docs]）（breaking change）"}),`
`,(0,r.jsx)(t.li,{children:"移动 konnected 组件中的导入（[@djpremier] - [#28009]）（[konnected docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 juicenet 组件中的导入（[@djpremier] - [#28006]）（[juicenet docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 insteon 组件中的导入（[@djpremier] - [#28001]）（[insteon docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 greenwave 组件中的导入（[@djpremier] - [#27998]）（[greenwave docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 kira 组件中的导入（[@djpremier] - [#28007]）（[kira docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 itach 组件中的导入（[@djpremier] - [#28005]）（[itach docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 gpsd 组件中的导入（[@djpremier] - [#27997]）（[gpsd docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["使每个服务器的分发信号唯一（",(0,r.jsx)(t.a,{href:"https://github.com/jjlawren",rel:"noopener noreferrer",target:"_blank",children:"@jjlawren"})," - [#28029]）（",(0,r.jsx)(t.a,{href:"/integrations/plex/",children:"plex docs"}),"）"]}),`
`,(0,r.jsx)(t.li,{children:"升级 teslajsonpy 并添加更新开关（[@alandtse] - [#27957]）（[tesla docs]）（breaking change）"}),`
`,(0,r.jsx)(t.li,{children:"rest_command 组件应支持 PATCH 方法（[@pho3nixf1re] - [#27989]）（[rest_command docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 discord.py 升级到 1.2.4（[@fabaff] - [#28054]）（[discord docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复 buienradar 组件并添加冒烟测试（[@ties] - [#27965]）（[buienradar docs]）"}),`
`,(0,r.jsx)(t.li,{children:"清理 orangepi_gpio 代码（[@pascallj] - [#27958]）（[orangepi_gpio docs]）"}),`
`,(0,r.jsx)(t.li,{children:"不对 cert_expiry 名称进行 slugify（[@Quentame] - [#28055]）（[cert_expiry docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 geniushub 添加 hvac_action（[@zxdavb] - [#28056]）（[geniushub docs]）"}),`
`,(0,r.jsx)(t.li,{children:"添加 ESPHome 传感器 force_update 选项（[@OttoWinter] - [#28059]）（[esphome docs]）"}),`
`,(0,r.jsx)(t.li,{children:"辅助工具类型提示的添加与改进（[@scop] - [#27986]）"}),`
`,(0,r.jsx)(t.li,{children:"当 MQTT 消息无法解码时包含订阅者信息（[@emontnemery] - [#28062]）（[mqtt docs]）"}),`
`,(0,r.jsx)(t.li,{children:"利用 zigpy 进行 IEEE 地址转换（[@Adminiuga] - [#27972]）（[zha docs]）"}),`
`,(0,r.jsx)(t.li,{children:"重构 Tradfri 灯组（[@ggravlingen] - [#27714]）（[tradfri docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复开发环境安装脚本中缺失的 mypy（[@OttoWinter] - [#28060]）"}),`
`,(0,r.jsx)(t.li,{children:"将 youtube_dl 升级到 2019.10.22 版本（[@BKPepe] - [#28070]）（[media_extractor docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 piglow 组件中的导入（[@djpremier] - [#28046]）（[piglow docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["计数器带值配置（",(0,r.jsx)(t.a,{href:"https://github.com/Santobert",rel:"noopener noreferrer",target:"_blank",children:"@Santobert"})," - [#28066]）（[counter docs]）"]}),`
`,(0,r.jsxs)(t.li,{children:["修复 Plex 测试超时（",(0,r.jsx)(t.a,{href:"https://github.com/jjlawren",rel:"noopener noreferrer",target:"_blank",children:"@jjlawren"})," - [#28077]）"]}),`
`,(0,r.jsx)(t.li,{children:"将 ZHA 其余的导入移至顶层。（[@Adminiuga] - [#28071]）（[zha docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 shodan 组件中的导入（[@djpremier] - [#28098]）（[shodan docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 skybeacon 组件中的导入（[@djpremier] - [#28099]）（[skybeacon docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 shiftr 组件中的导入（[@djpremier] - [#28097]）（[shiftr docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 seven_segments 组件中的导入（[@djpremier] - [#28096]）（[seven_segments docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 sesame 组件中的导入（[@djpremier] - [#28095]）（[sesame docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 rpi_pfio 组件中的导入（[@djpremier] - [#28094]）（[rpi_pfio docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 repetier 组件中的导入（[@djpremier] - [#28093]）（[repetier docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 remember_the_milk 组件中的导入（[@djpremier] - [#28092]）（[remember_the_milk docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 rejseplanen 组件中的导入（[@djpremier] - [#28091]）（[rejseplanen docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 recollect_waste 组件中的导入（[@djpremier] - [#28089]）（[recollect_waste docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 prometheus 组件中的导入（[@djpremier] - [#28086]）（[prometheus docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 proliphix 组件中的导入（[@djpremier] - [#28085]）（[proliphix docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 pocketcasts 组件中的导入（[@djpremier] - [#28084]）（[pocketcasts docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 opencv 组件中的导入（[@djpremier] - [#28042]）（[opencv docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 mitemp_bt 组件中的导入（[@djpremier] - [#28026]）（[mitemp_bt docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 miflora 组件中的导入（[@djpremier] - [#28025]）（[miflora docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 lastfm 组件中的导入（[@djpremier] - [#28010]）（[lastfm docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["移动 knx 组件中的导入（[@djpremier] - [#28008]）（",(0,r.jsx)(t.a,{href:"/integrations/knx/",children:"knx docs"}),"）"]}),`
`,(0,r.jsx)(t.li,{children:"移动 gtfs 组件中的导入（[@djpremier] - [#27999]）（[gtfs docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 ptvsd 组件中的导入（[@djpremier] - [#28087]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 isy994 组件中的导入（[@djpremier] - [#28004]）（[isy994 docs]）"}),`
`,(0,r.jsx)(t.li,{children:"支持使用 Whatsapp 号码（修复 ##28065）（[@fabaff] - [#28078]）（[twilio docs]）（[twilio_call docs]）（[twilio_sms docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 ecobee4 添加型号编号（[@marthoc] - [#28107]）（[ecobee docs]）"}),`
`,(0,r.jsx)(t.li,{children:"添加对更多 Orange Pi 设备的支持（[@pascallj] - [#28109]）（[orangepi_gpio docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["为计数器集成添加改进的场景支持（",(0,r.jsx)(t.a,{href:"https://github.com/Santobert",rel:"noopener noreferrer",target:"_blank",children:"@Santobert"})," - [#28103]）（[counter docs]）"]}),`
`,(0,r.jsx)(t.li,{children:"为 PostgreSQL 添加 SQL VACUUM 支持（[@bastshoes] - [#28106]）（[recorder docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 dsmr 组件中的导入（[@djpremier] - [#27974]）（[dsmr docs]）"}),`
`,(0,r.jsx)(t.li,{children:"传感器设备自动化的细微调整（[@emontnemery] - [#27829]）（[sensor docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复测试覆盖率，回退 ptvsd 的顶层导入（[@frenck] - [#28118]）"}),`
`,(0,r.jsx)(t.li,{children:"在 alexa 中实现 ToggleController、RangeController 和 ModeController（[@ochlocracy] - [#27302]）（[alexa docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 HomeKit Bridge 添加指定 mDNS 广播 IP 地址的选项（[@mback2k] - [#26791]）（[homekit docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 MQTT 设备追踪器支持自定义来源类型（[@raman325] - [#27838]）（[mqtt docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 rest 传感器添加 resource_template 支持（[@fredrike] - [#27869]）（[rest docs]）"}),`
`,(0,r.jsx)(t.li,{children:"在 tplink 组件中支持 SmartStrip 类型设备（HS300、HS107）（[@mattkasa] - [#26220]）（[tplink docs]）"}),`
`,(0,r.jsx)(t.li,{children:"添加在对象与 JSON 字符串之间相互转换的模板过滤器（[@SteveDinn] - [#27909]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 hue 组件中的导入（[@javicalle] - [#28121]）（[hue docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["为 input_datetime 集成添加改进的场景支持（",(0,r.jsx)(t.a,{href:"https://github.com/Santobert",rel:"noopener noreferrer",target:"_blank",children:"@Santobert"})," - [#28105]）（[input_datetime docs]）"]}),`
`,(0,r.jsx)(t.li,{children:"修复 #28104 - CalDav 对无时区日期时间的支持（[@lukas-hetzenecker] - [#28123]）（[caldav docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复服务描述（[@schmittx] - [#28122]）"}),`
`,(0,r.jsxs)(t.li,{children:["定时器状态重现（",(0,r.jsx)(t.a,{href:"https://github.com/Santobert",rel:"noopener noreferrer",target:"_blank",children:"@Santobert"})," - [#28117]）（[timer docs]）"]}),`
`,(0,r.jsx)(t.li,{children:"修复引导开发依赖消息（[@scop] - [#28114]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 wake_on_lan 组件中的导入（[@djpremier] - [#28100]）（[wake_on_lan docs]）"}),`
`,(0,r.jsx)(t.li,{children:"Open Hardware Monitor 传感器重连（[@Anonym-tsk] - [#28052]）（[openhardwaremonitor docs]）"}),`
`,(0,r.jsx)(t.li,{children:"Squeezebox LMS 重连（[@Anonym-tsk] - [#27378]）（[squeezebox docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 melissa 组件中的导入（[@djpremier] - [#28021]）（[melissa docs]）"}),`
`,(0,r.jsx)(t.li,{children:"添加 Solar-Log 平台（[@Ernst79] - [#27036]）（[solarlog docs]）（new-integration）"}),`
`,(0,r.jsxs)(t.li,{children:["保存来自 Plex 认证的客户端标识符以备后用（",(0,r.jsx)(t.a,{href:"https://github.com/jjlawren",rel:"noopener noreferrer",target:"_blank",children:"@jjlawren"})," - [#27951]）（",(0,r.jsx)(t.a,{href:"/integrations/plex/",children:"plex docs"}),"）"]}),`
`,(0,r.jsxs)(t.li,{children:["为 cert_expiry 添加额外的 SSL 验证检查（",(0,r.jsx)(t.a,{href:"https://github.com/jjlawren",rel:"noopener noreferrer",target:"_blank",children:"@jjlawren"})," - [#28047]）（[cert_expiry docs]）"]}),`
`,(0,r.jsx)(t.li,{children:"Microsoft Teams 的新平台（[@peroyvind] - [#27981]）（[msteams docs]）（new-integration）"}),`
`,(0,r.jsx)(t.li,{children:"修复新版 Tile 2020 设备的问题（[@rolfberkenbosch] - [#28133]）（[tile docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为媒体播放器添加 Alexa.ChannelController 功能（[@Dilbert66] - [#27671]）（[alexa docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 nuheat 组件中的导入（[@djpremier] - [#28038]）（[nuheat docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移动 raspihats 组件中的导入（[@djpremier] - [#28088]）（[raspihats docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将系统监控负载平均值四舍五入到小数点后 2 位（[@scop] - [#27558]）（[systemmonitor docs]）"}),`
`,(0,r.jsx)(t.li,{children:"清理 HomematicIP Cloud 的类型标注和断言（[@SukramJ] - [#28144]）（[homematicip_cloud docs]）"}),`
`,(0,r.jsx)(t.li,{children:"避免对已关机的 pjlink 投影仪执行查询操作（[@mflage] - [#28132]）（[pjlink docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复 Lutron Pico（[@JonGilmore] - [#27059]）（[lutron docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["支持更多 Abode 时间线事件（[@libots] - [#28124]）（",(0,r.jsx)(t.a,{href:"/integrations/abode/",children:"abode docs"}),"）"]}),`
`,(0,r.jsx)(t.li,{children:"修复 mqtt 窗帘中的 supported_features（[@Tofandel] - [#28120]）（[mqtt docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 aioHTTP 从 3.6.2 降级到 3.6.1（[@pvizeli] - [#28143]）"}),`
`,(0,r.jsx)(t.li,{children:"变基实现 Alexa.DoorbellEventSource 接口控制器（[@ochlocracy] - [#27726]）（[alexa docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["添加对通过 WiFi 连接的 SAJ 逆变器的支持（",(0,r.jsx)(t.a,{href:"https://github.com/fredericvl",rel:"noopener noreferrer",target:"_blank",children:"@fredericvl"})," - [#27742]）（",(0,r.jsx)(t.a,{href:"/integrations/saj/",children:"saj docs"}),"）"]}),`
`,(0,r.jsx)(t.li,{children:"Coolmaster 集成的配置条目和设备（[@OnFreund] - [#27925]）（[coolmaster docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 STATE_OFF 更改为 STATE_STANDBY（[@Villhellm] - [#28148]）（[roku docs]）（breaking change）"}),`
`,(0,r.jsx)(t.li,{children:"允许多个 Transmission 客户端并为实体添加 unique_id（[@engrbm87] - [#28136]）（[transmission docs]）"}),`
`,(0,r.jsx)(t.li,{children:"在所有地方并行化 pylint（[@scop] - [#28149]）"}),`
`,(0,r.jsxs)(t.li,{children:[`将前端更新到 20191023.0（[@bramkragten] - [#28150]）（[frontend docs]）
[#25900]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/25900",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/25900"}),`
[#26220]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/26220",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/26220"}),`
[#26375]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/26375",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/26375"}),`
[#26502]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/26502",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/26502"}),`
[#26579]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/26579",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/26579"}),`
[#26585]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/26585",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/26585"}),`
[#26630]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/26630",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/26630"}),`
[#26699]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/26699",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/26699"}),`
[#26791]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/26791",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/26791"}),`
[#26864]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/26864",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/26864"}),`
[#26868]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/26868",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/26868"}),`
[#26940]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/26940",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/26940"}),`
[#27033]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27033",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27033"}),`
[#27035]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27035",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27035"}),`
[#27036]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27036",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27036"}),`
[#27047]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27047",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27047"}),`
[#27059]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27059",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27059"}),`
[#27063]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27063",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27063"}),`
[#27078]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27078",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27078"}),`
[#27081]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27081",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27081"}),`
[#27086]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27086",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27086"}),`
[#27087]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27087",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27087"}),`
[#27089]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27089",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27089"}),`
[#27096]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27096",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27096"}),`
[#27103]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27103",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27103"}),`
[#27109]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27109",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27109"}),`
[#27140]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27140",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27140"}),`
[#27141]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27141",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27141"}),`
[#27143]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27143",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27143"}),`
[#27144]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27144",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27144"}),`
[#27148]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27148",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27148"}),`
[#27150]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27150",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27150"}),`
[#27153]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27153",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27153"}),`
[#27155]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27155",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27155"}),`
[#27157]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27157",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27157"}),`
[#27158]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27158",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27158"}),`
[#27159]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27159",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27159"}),`
[#27163]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27163",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27163"}),`
[#27167]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27167",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27167"}),`
[#27168]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27168",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27168"}),`
[#27169]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27169",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27169"}),`
[#27178]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27178",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27178"}),`
[#27181]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27181",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27181"}),`
[#27182]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27182",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27182"}),`
[#27192]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27192",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27192"}),`
[#27199]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27199",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27199"}),`
[#27200]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27200",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27200"}),`
[#27202]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27202",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27202"}),`
[#27203]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27203",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27203"}),`
[#27204]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27204",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27204"}),`
[#27211]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27211",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27211"}),`
[#27214]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27214",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27214"}),`
[#27215]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27215",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27215"}),`
[#27216]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27216",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27216"}),`
[#27217]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27217",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27217"}),`
[#27218]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27218",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27218"}),`
[#27221]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27221",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27221"}),`
[#27222]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27222",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27222"}),`
[#27223]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27223",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27223"}),`
[#27225]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27225",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27225"}),`
[#27226]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27226",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27226"}),`
[#27227]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27227",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27227"}),`
[#27228]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27228",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27228"}),`
[#27229]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27229",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27229"}),`
[#27231]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27231",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27231"}),`
[#27232]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27232",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27232"}),`
[#27234]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27234",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27234"}),`
[#27238]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27238",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27238"}),`
[#27240]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27240",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27240"}),`
[#27245]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27245",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27245"}),`
[#27247]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27247",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27247"}),`
[#27249]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27249",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27249"}),`
[#27253]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27253",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27253"}),`
[#27259]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27259",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27259"}),`
[#27260]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27260",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27260"}),`
[#27261]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27261",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27261"}),`
[#27262]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27262",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27262"}),`
[#27263]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27263",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27263"}),`
[#27264]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27264",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27264"}),`
[#27265]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27265",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27265"}),`
[#27267]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27267",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27267"}),`
[#27279]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27279",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27279"}),`
[#27282]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27282",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27282"}),`
[#27286]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27286",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27286"}),`
[#27287]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27287",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27287"}),`
[#27294]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27294",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27294"}),`
[#27298]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27298",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27298"}),`
[#27299]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27299",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27299"}),`
[#27300]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27300",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27300"}),`
[#27302]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27302",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27302"}),`
[#27311]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27311",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27311"}),`
[#27313]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27313",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27313"}),`
[#27314]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27314",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27314"}),`
[#27316]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27316",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27316"}),`
[#27317]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27317",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27317"}),`
[#27320]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27320",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27320"}),`
[#27322]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27322",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27322"}),`
[#27323]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27323",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27323"}),`
[#27325]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27325",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27325"}),`
[#27327]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27327",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27327"}),`
[#27328]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27328",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27328"}),`
[#27331]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27331",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27331"}),`
[#27333]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27333",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27333"}),`
[#27334]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27334",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27334"}),`
[#27339]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27339",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27339"}),`
[#27340]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27340",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27340"}),`
[#27344]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27344",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27344"}),`
[#27348]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27348",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27348"}),`
[#27349]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27349",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27349"}),`
[#27352]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27352",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27352"}),`
[#27353]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27353",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27353"}),`
[#27356]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27356",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27356"}),`
[#27358]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27358",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27358"}),`
[#27359]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27359",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27359"}),`
[#27360]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27360",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27360"}),`
[#27361]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27361",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27361"}),`
[#27362]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27362",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27362"}),`
[#27363]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27363",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27363"}),`
[#27365]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27365",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27365"}),`
[#27367]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27367",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27367"}),`
[#27368]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27368",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27368"}),`
[#27369]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27369",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27369"}),`
[#27378]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27378",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27378"}),`
[#27381]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27381",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27381"}),`
[#27382]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27382",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27382"}),`
[#27383]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27383",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27383"}),`
[#27384]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27384",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27384"}),`
[#27386]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27386",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27386"}),`
[#27387]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27387",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27387"}),`
[#27388]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27388",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27388"}),`
[#27389]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27389",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27389"}),`
[#27390]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27390",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27390"}),`
[#27391]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27391",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27391"}),`
[#27392]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27392",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27392"}),`
[#27393]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27393",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27393"}),`
[#27399]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27399",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27399"}),`
[#27401]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27401",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27401"}),`
[#27402]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27402",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27402"}),`
[#27405]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27405",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27405"}),`
[#27406]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27406",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27406"}),`
[#27407]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27407",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27407"}),`
[#27408]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27408",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27408"}),`
[#27409]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27409",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27409"}),`
[#27413]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27413",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27413"}),`
[#27416]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27416",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27416"}),`
[#27420]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27420",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27420"}),`
[#27422]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27422",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27422"}),`
[#27428]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27428",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27428"}),`
[#27430]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27430",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27430"}),`
[#27431]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27431",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27431"}),`
[#27432]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27432",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27432"}),`
[#27433]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27433",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27433"}),`
[#27438]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27438",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27438"}),`
[#27439]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27439",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27439"}),`
[#27440]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27440",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27440"}),`
[#27441]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27441",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27441"}),`
[#27443]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27443",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27443"}),`
[#27444]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27444",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27444"}),`
[#27448]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27448",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27448"}),`
[#27449]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27449",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27449"}),`
[#27450]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27450",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27450"}),`
[#27451]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27451",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27451"}),`
[#27452]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27452",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27452"}),`
[#27454]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27454",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27454"}),`
[#27456]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27456",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27456"}),`
[#27457]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27457",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27457"}),`
[#27458]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27458",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27458"}),`
[#27459]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27459",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27459"}),`
[#27460]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27460",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27460"}),`
[#27467]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27467",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27467"}),`
[#27468]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27468",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27468"}),`
[#27469]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27469",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27469"}),`
[#27472]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27472",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27472"}),`
[#27473]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27473",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27473"}),`
[#27474]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27474",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27474"}),`
[#27476]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27476",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27476"}),`
[#27477]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27477",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27477"}),`
[#27478]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27478",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27478"}),`
[#27480]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27480",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27480"}),`
[#27481]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27481",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27481"}),`
[#27483]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27483",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27483"}),`
[#27485]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27485",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27485"}),`
[#27487]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27487",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27487"}),`
[#27488]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27488",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27488"}),`
[#27494]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27494",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27494"}),`
[#27495]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27495",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27495"}),`
[#27496]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27496",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27496"}),`
[#27497]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27497",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27497"}),`
[#27498]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27498",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27498"}),`
[#27499]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27499",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27499"}),`
[#27500]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27500",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27500"}),`
[#27501]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27501",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27501"}),`
[#27502]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27502",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27502"}),`
[#27503]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27503",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27503"}),`
[#27505]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27505",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27505"}),`
[#27506]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27506",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27506"}),`
[#27507]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27507",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27507"}),`
[#27508]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27508",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27508"}),`
[#27509]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27509",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27509"}),`
[#27510]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27510",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27510"}),`
[#27511]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27511",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27511"}),`
[#27512]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27512",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27512"}),`
[#27513]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27513",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27513"}),`
[#27514]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27514",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27514"}),`
[#27519]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27519",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27519"}),`
[#27523]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27523",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27523"}),`
[#27526]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27526",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27526"}),`
[#27530]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27530",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27530"}),`
[#27532]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27532",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27532"}),`
[#27533]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27533",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27533"}),`
[#27534]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27534",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27534"}),`
[#27535]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27535",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27535"}),`
[#27536]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27536",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27536"}),`
[#27543]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27543",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27543"}),`
[#27544]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27544",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27544"}),`
[#27549]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27549",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27549"}),`
[#27553]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27553",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27553"}),`
[#27555]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27555",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27555"}),`
[#27556]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27556",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27556"}),`
[#27558]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27558",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27558"}),`
[#27560]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27560",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27560"}),`
[#27563]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27563",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27563"}),`
[#27565]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27565",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27565"}),`
[#27567]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27567",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27567"}),`
[#27568]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27568",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27568"}),`
[#27571]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27571",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27571"}),`
[#27578]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27578",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27578"}),`
[#27579]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27579",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27579"}),`
[#27580]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27580",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27580"}),`
[#27581]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27581",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27581"}),`
[#27583]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27583",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27583"}),`
[#27584]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27584",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27584"}),`
[#27585]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27585",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27585"}),`
[#27586]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27586",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27586"}),`
[#27588]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27588",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27588"}),`
[#27589]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27589",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27589"}),`
[#27591]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27591",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27591"}),`
[#27597]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27597",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27597"}),`
[#27598]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27598",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27598"}),`
[#27600]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27600",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27600"}),`
[#27601]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27601",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27601"}),`
[#27602]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27602",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27602"}),`
[#27603]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27603",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27603"}),`
[#27604]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27604",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27604"}),`
[#27606]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27606",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27606"}),`
[#27608]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27608",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27608"}),`
[#27610]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27610",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27610"}),`
[#27613]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27613",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27613"}),`
[#27615]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27615",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27615"}),`
[#27616]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27616",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27616"}),`
[#27617]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27617",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27617"}),`
[#27618]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27618",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27618"}),`
[#27620]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27620",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27620"}),`
[#27622]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27622",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27622"}),`
[#27630]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27630",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27630"}),`
[#27632]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27632",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27632"}),`
[#27633]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27633",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27633"}),`
[#27634]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27634",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27634"}),`
[#27636]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27636",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27636"}),`
[#27637]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27637",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27637"}),`
[#27638]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27638",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27638"}),`
[#27640]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27640",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27640"}),`
[#27641]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27641",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27641"}),`
[#27645]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27645",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27645"}),`
[#27646]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27646",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27646"}),`
[#27647]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27647",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27647"}),`
[#27648]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27648",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27648"}),`
[#27649]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27649",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27649"}),`
[#27650]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27650",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27650"}),`
[#27652]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27652",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27652"}),`
[#27653]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27653",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27653"}),`
[#27654]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27654",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27654"}),`
[#27656]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27656",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27656"}),`
[#27658]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27658",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27658"}),`
[#27661]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27661",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27661"}),`
[#27663]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27663",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27663"}),`
[#27664]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27664",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27664"}),`
[#27665]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27665",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27665"}),`
[#27669]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27669",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27669"}),`
[#27671]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27671",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27671"}),`
[#27675]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27675",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27675"}),`
[#27676]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27676",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27676"}),`
[#27677]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27677",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27677"}),`
[#27678]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27678",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27678"}),`
[#27679]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27679",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27679"}),`
[#27680]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27680",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27680"}),`
[#27682]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27682",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27682"}),`
[#27683]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27683",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27683"}),`
[#27686]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27686",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27686"}),`
[#27687]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27687",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27687"}),`
[#27689]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27689",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27689"}),`
[#27693]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27693",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27693"}),`
[#27695]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27695",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27695"}),`
[#27696]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27696",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27696"}),`
[#27697]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27697",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27697"}),`
[#27698]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27698",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27698"}),`
[#27703]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27703",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27703"}),`
[#27705]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27705",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27705"}),`
[#27713]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27713",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27713"}),`
[#27714]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27714",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27714"}),`
[#27715]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27715",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27715"}),`
[#27716]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27716",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27716"}),`
[#27717]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27717",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27717"}),`
[#27718]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27718",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27718"}),`
[#27726]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27726",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27726"}),`
[#27727]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27727",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27727"}),`
[#27728]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27728",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27728"}),`
[#27731]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27731",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27731"}),`
[#27733]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27733",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27733"}),`
[#27734]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27734",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27734"}),`
[#27737]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27737",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27737"}),`
[#27739]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27739",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27739"}),`
[#27741]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27741",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27741"}),`
[#27742]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27742",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27742"}),`
[#27743]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27743",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27743"}),`
[#27745]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27745",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27745"}),`
[#27746]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27746",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27746"}),`
[#27747]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27747",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27747"}),`
[#27752]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27752",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27752"}),`
[#27753]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27753",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27753"}),`
[#27759]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27759",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27759"}),`
[#27764]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27764",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27764"}),`
[#27769]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27769",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27769"}),`
[#27771]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27771",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27771"}),`
[#27772]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27772",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27772"}),`
[#27774]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27774",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27774"}),`
[#27776]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27776",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27776"}),`
[#27777]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27777",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27777"}),`
[#27778]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27778",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27778"}),`
[#27779]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27779",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27779"}),`
[#27781]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27781",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27781"}),`
[#27782]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27782",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27782"}),`
[#27784]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27784",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27784"}),`
[#27785]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27785",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27785"}),`
[#27787]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27787",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27787"}),`
[#27788]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27788",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27788"}),`
[#27789]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27789",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27789"}),`
[#27790]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27790",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27790"}),`
[#27791]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27791",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27791"}),`
[#27792]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27792",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27792"}),`
[#27793]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27793",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27793"}),`
[#27794]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27794",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27794"}),`
[#27797]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27797",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27797"}),`
[#27798]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27798",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27798"}),`
[#27799]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27799",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27799"}),`
[#27803]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27803",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27803"}),`
[#27804]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27804",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27804"}),`
[#27805]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27805",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27805"}),`
[#27806]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27806",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27806"}),`
[#27807]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27807",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27807"}),`
[#27810]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27810",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27810"}),`
[#27811]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27811",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27811"}),`
[#27812]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27812",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27812"}),`
[#27813]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27813",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27813"}),`
[#27814]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27814",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27814"}),`
[#27815]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27815",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27815"}),`
[#27820]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27820",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27820"}),`
[#27821]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27821",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27821"}),`
[#27822]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27822",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27822"}),`
[#27823]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27823",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27823"}),`
[#27825]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27825",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27825"}),`
[#27826]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27826",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27826"}),`
[#27827]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27827",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27827"}),`
[#27829]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27829",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27829"}),`
[#27831]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27831",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27831"}),`
[#27835]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27835",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27835"}),`
[#27838]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27838",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27838"}),`
[#27839]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27839",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27839"}),`
[#27842]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27842",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27842"}),`
[#27849]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27849",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27849"}),`
[#27850]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27850",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27850"}),`
[#27851]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27851",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27851"}),`
[#27852]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27852",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27852"}),`
[#27853]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27853",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27853"}),`
[#27854]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27854",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27854"}),`
[#27856]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27856",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27856"}),`
[#27857]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27857",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27857"}),`
[#27859]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27859",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27859"}),`
[#27861]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27861",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27861"}),`
[#27864]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27864",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27864"}),`
[#27868]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27868",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27868"}),`
[#27869]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27869",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27869"}),`
[#27873]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27873",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27873"}),`
[#27874]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27874",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27874"}),`
[#27875]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27875",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27875"}),`
[#27876]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27876",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27876"}),`
[#27877]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27877",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27877"}),`
[#27878]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27878",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27878"}),`
[#27879]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27879",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27879"}),`
[#27881]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27881",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27881"}),`
[#27883]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27883",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27883"}),`
[#27884]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27884",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27884"}),`
[#27885]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27885",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27885"}),`
[#27886]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27886",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27886"}),`
[#27887]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27887",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27887"}),`
[#27888]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27888",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27888"}),`
[#27889]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27889",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27889"}),`
[#27890]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27890",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27890"}),`
[#27895]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27895",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27895"}),`
[#27896]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27896",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27896"}),`
[#27897]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27897",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27897"}),`
[#27898]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27898",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27898"}),`
[#27899]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27899",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27899"}),`
[#27901]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27901",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27901"}),`
[#27903]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27903",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27903"}),`
[#27904]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27904",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27904"}),`
[#27905]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27905",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27905"}),`
[#27906]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27906",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27906"}),`
[#27907]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27907",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27907"}),`
[#27908]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27908",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27908"}),`
[#27909]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27909",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27909"}),`
[#27912]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27912",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27912"}),`
[#27913]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27913",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27913"}),`
[#27914]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27914",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27914"}),`
[#27916]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27916",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27916"}),`
[#27919]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27919",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27919"}),`
[#27921]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27921",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27921"}),`
[#27925]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27925",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27925"}),`
[#27926]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27926",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27926"}),`
[#27928]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27928",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27928"}),`
[#27929]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27929",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27929"}),`
[#27930]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27930",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27930"}),`
[#27931]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27931",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27931"}),`
[#27933]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27933",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27933"}),`
[#27934]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27934",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27934"}),`
[#27935]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27935",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27935"}),`
[#27936]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27936",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27936"}),`
[#27937]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27937",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27937"}),`
[#27938]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27938",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27938"}),`
[#27939]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27939",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27939"}),`
[#27940]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27940",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27940"}),`
[#27942]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27942",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27942"}),`
[#27943]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27943",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27943"}),`
[#27945]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27945",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27945"}),`
[#27946]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27946",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27946"}),`
[#27951]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27951",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27951"}),`
[#27957]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27957",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27957"}),`
[#27958]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27958",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27958"}),`
[#27965]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27965",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27965"}),`
[#27968]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27968",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27968"}),`
[#27969]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27969",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27969"}),`
[#27971]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27971",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27971"}),`
[#27972]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27972",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27972"}),`
[#27973]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27973",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27973"}),`
[#27974]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27974",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27974"}),`
[#27975]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27975",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27975"}),`
[#27976]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27976",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27976"}),`
[#27977]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27977",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27977"}),`
[#27978]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27978",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27978"}),`
[#27979]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27979",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27979"}),`
[#27980]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27980",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27980"}),`
[#27981]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27981",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27981"}),`
[#27982]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27982",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27982"}),`
[#27983]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27983",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27983"}),`
[#27985]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27985",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27985"}),`
[#27986]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27986",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27986"}),`
[#27988]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27988",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27988"}),`
[#27989]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27989",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27989"}),`
[#27990]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27990",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27990"}),`
[#27991]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27991",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27991"}),`
[#27993]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27993",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27993"}),`
[#27994]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27994",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27994"}),`
[#27995]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27995",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27995"}),`
[#27997]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27997",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27997"}),`
[#27998]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27998",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27998"}),`
[#27999]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/27999",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/27999"}),`
[#28001]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28001",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28001"}),`
[#28002]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28002",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28002"}),`
[#28003]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28003",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28003"}),`
[#28004]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28004",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28004"}),`
[#28005]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28005",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28005"}),`
[#28006]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28006",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28006"}),`
[#28007]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28007",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28007"}),`
[#28008]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28008",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28008"}),`
[#28009]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28009",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28009"}),`
[#28010]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28010",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28010"}),`
[#28011]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28011",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28011"}),`
[#28012]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28012",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28012"}),`
[#28013]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28013",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28013"}),`
[#28014]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28014",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28014"}),`
[#28015]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28015",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28015"}),`
[#28016]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28016",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28016"}),`
[#28017]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28017",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28017"}),`
[#28018]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28018",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28018"}),`
[#28019]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28019",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28019"}),`
[#28020]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28020",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28020"}),`
[#28021]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28021",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28021"}),`
[#28022]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28022",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28022"}),`
[#28023]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28023",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28023"}),`
[#28024]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28024",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28024"}),`
[#28025]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28025",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28025"}),`
[#28026]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28026",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28026"}),`
[#28027]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28027",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28027"}),`
[#28028]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28028",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28028"}),`
[#28029]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28029",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28029"}),`
[#28030]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28030",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28030"}),`
[#28031]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28031",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28031"}),`
[#28032]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28032",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28032"}),`
[#28033]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28033",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28033"}),`
[#28034]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28034",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28034"}),`
[#28035]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28035",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28035"}),`
[#28036]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28036",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28036"}),`
[#28037]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28037",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28037"}),`
[#28038]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28038",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28038"}),`
[#28039]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28039",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28039"}),`
[#28041]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28041",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28041"}),`
[#28042]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28042",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28042"}),`
[#28043]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28043",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28043"}),`
[#28044]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28044",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28044"}),`
[#28045]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28045",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28045"}),`
[#28046]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28046",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28046"}),`
[#28047]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28047",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28047"}),`
[#28052]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28052",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28052"}),`
[#28054]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28054",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28054"}),`
[#28055]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28055",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28055"}),`
[#28056]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28056",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28056"}),`
[#28059]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28059",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28059"}),`
[#28060]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28060",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28060"}),`
[#28062]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28062",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28062"}),`
[#28066]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28066",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28066"}),`
[#28070]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28070",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28070"}),`
[#28071]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28071",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28071"}),`
[#28077]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28077",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28077"}),`
[#28078]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28078",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28078"}),`
[#28084]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28084",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28084"}),`
[#28085]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28085",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28085"}),`
[#28086]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28086",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28086"}),`
[#28087]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28087",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28087"}),`
[#28088]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28088",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28088"}),`
[#28089]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28089",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28089"}),`
[#28091]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28091",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28091"}),`
[#28092]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28092",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28092"}),`
[#28093]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28093",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28093"}),`
[#28094]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28094",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28094"}),`
[#28095]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28095",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28095"}),`
[#28096]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28096",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28096"}),`
[#28097]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28097",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28097"}),`
[#28098]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28098",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28098"}),`
[#28099]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28099",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28099"}),`
[#28100]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28100",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28100"}),`
[#28103]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28103",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28103"}),`
[#28105]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28105",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28105"}),`
[#28106]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28106",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28106"}),`
[#28107]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28107",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28107"}),`
[#28109]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28109",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28109"}),`
[#28114]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28114",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28114"}),`
[#28117]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28117",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28117"}),`
[#28118]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28118",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28118"}),`
[#28120]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28120",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28120"}),`
[#28121]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28121",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28121"}),`
[#28122]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28122",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28122"}),`
[#28123]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28123",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28123"}),`
[#28124]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28124",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28124"}),`
[#28132]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28132",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28132"}),`
[#28133]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28133",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28133"}),`
[#28136]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28136",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28136"}),`
[#28143]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28143",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28143"}),`
[#28144]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28144",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28144"}),`
[#28148]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28148",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28148"}),`
[#28149]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28149",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28149"}),`
[#28150]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/28150",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/28150"}),`
[@aarondavidschneider]: `,(0,r.jsx)(t.a,{href:"https://github.com/AaronDavidSchneider",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/AaronDavidSchneider"}),`
[@adminiuga]: `,(0,r.jsx)(t.a,{href:"https://github.com/Adminiuga",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Adminiuga"}),`
[@anonym-tsk]: `,(0,r.jsx)(t.a,{href:"https://github.com/Anonym-tsk",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Anonym-tsk"}),`
[@bkpepe]: `,(0,r.jsx)(t.a,{href:"https://github.com/BKPepe",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/BKPepe"}),`
[@bouni]: `,(0,r.jsx)(t.a,{href:"https://github.com/Bouni",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Bouni"}),`
[@cqoute]: `,(0,r.jsx)(t.a,{href:"https://github.com/CQoute",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/CQoute"}),`
[@cinntax]: `,(0,r.jsx)(t.a,{href:"https://github.com/Cinntax",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Cinntax"}),`
[@danielhiversen]: `,(0,r.jsx)(t.a,{href:"https://github.com/Danielhiversen",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Danielhiversen"}),`
[@dilbert66]: `,(0,r.jsx)(t.a,{href:"https://github.com/Dilbert66",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Dilbert66"}),`
[@ernst79]: `,(0,r.jsx)(t.a,{href:"https://github.com/Ernst79",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Ernst79"}),`
[@harlemsquirrel]: `,(0,r.jsx)(t.a,{href:"https://github.com/HarlemSquirrel",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/HarlemSquirrel"}),`
[@jefflirion]: `,(0,r.jsx)(t.a,{href:"https://github.com/JeffLIrion",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/JeffLIrion"}),`
[@jongilmore]: `,(0,r.jsx)(t.a,{href:"https://github.com/JonGilmore",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/JonGilmore"}),`
[@kane610]: `,(0,r.jsx)(t.a,{href:"https://github.com/Kane610",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Kane610"}),`
[@magicaltrev89]: `,(0,r.jsx)(t.a,{href:"https://github.com/MagicalTrev89",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/MagicalTrev89"}),`
[@michsior14]: `,(0,r.jsx)(t.a,{href:"https://github.com/Michsior14",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Michsior14"}),`
[@misiu]: `,(0,r.jsx)(t.a,{href:"https://github.com/Misiu",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Misiu"}),`
[@mofeywalker]: `,(0,r.jsx)(t.a,{href:"https://github.com/Mofeywalker",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Mofeywalker"}),`
[@onfreund]: `,(0,r.jsx)(t.a,{href:"https://github.com/OnFreund",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/OnFreund"}),`
[@ottowinter]: `,(0,r.jsx)(t.a,{href:"https://github.com/OttoWinter",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/OttoWinter"}),`
[@quentame]: `,(0,r.jsx)(t.a,{href:"https://github.com/Quentame",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Quentame"}),`
[@ryanewen]: `,(0,r.jsx)(t.a,{href:"https://github.com/RyanEwen",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/RyanEwen"}),`
`,(0,r.jsx)(t.a,{href:"https://github.com/Santobert",rel:"noopener noreferrer",target:"_blank",children:"@santobert"}),": ",(0,r.jsx)(t.a,{href:"https://github.com/Santobert",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Santobert"}),`
[@soldiercorp]: `,(0,r.jsx)(t.a,{href:"https://github.com/SoldierCorp",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/SoldierCorp"}),`
[@stevedinn]: `,(0,r.jsx)(t.a,{href:"https://github.com/SteveDinn",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/SteveDinn"}),`
[@sukramj]: `,(0,r.jsx)(t.a,{href:"https://github.com/SukramJ",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/SukramJ"}),`
[@tofandel]: `,(0,r.jsx)(t.a,{href:"https://github.com/Tofandel",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Tofandel"}),`
[@villhellm]: `,(0,r.jsx)(t.a,{href:"https://github.com/Villhellm",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Villhellm"}),`
[@abstrakct]: `,(0,r.jsx)(t.a,{href:"https://github.com/abstrakct",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/abstrakct"}),`
[@alandtse]: `,(0,r.jsx)(t.a,{href:"https://github.com/alandtse",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/alandtse"}),`
[@antlarr]: `,(0,r.jsx)(t.a,{href:"https://github.com/antlarr",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/antlarr"}),`
`,(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),": ",(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/balloob"}),`
[@bastshoes]: `,(0,r.jsx)(t.a,{href:"https://github.com/bastshoes",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/bastshoes"}),`
[@bbrendon]: `,(0,r.jsx)(t.a,{href:"https://github.com/bbrendon",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/bbrendon"}),`
[@bendikrb]: `,(0,r.jsx)(t.a,{href:"https://github.com/bendikrb",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/bendikrb"}),`
[@bhageena]: `,(0,r.jsx)(t.a,{href:"https://github.com/bhageena",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/bhageena"}),`
`,(0,r.jsx)(t.a,{href:"https://github.com/bieniu",rel:"noopener noreferrer",target:"_blank",children:"@bieniu"}),": ",(0,r.jsx)(t.a,{href:"https://github.com/bieniu",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/bieniu"}),`
[@bramkragten]: `,(0,r.jsx)(t.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/bramkragten"}),`
[@briglx]: `,(0,r.jsx)(t.a,{href:"https://github.com/briglx",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/briglx"}),`
[@bvlaicu]: `,(0,r.jsx)(t.a,{href:"https://github.com/bvlaicu",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/bvlaicu"}),`
[@bwarden]: `,(0,r.jsx)(t.a,{href:"https://github.com/bwarden",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/bwarden"}),`
[@caronc]: `,(0,r.jsx)(t.a,{href:"https://github.com/caronc",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/caronc"}),`
[@cgtobi]: `,(0,r.jsx)(t.a,{href:"https://github.com/cgtobi",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/cgtobi"}),`
[@crazyfx1]: `,(0,r.jsx)(t.a,{href:"https://github.com/crazyfx1",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/crazyfx1"}),`
[@cyberjacob]: `,(0,r.jsx)(t.a,{href:"https://github.com/cyberjacob",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/cyberjacob"}),`
[@danielperna84]: `,(0,r.jsx)(t.a,{href:"https://github.com/danielperna84",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/danielperna84"}),`
[@definitio]: `,(0,r.jsx)(t.a,{href:"https://github.com/definitio",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/definitio"}),`
[@delphiki]: `,(0,r.jsx)(t.a,{href:"https://github.com/delphiki",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/delphiki"}),`
[@djpremier]: `,(0,r.jsx)(t.a,{href:"https://github.com/djpremier",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/djpremier"}),`
[@doudz]: `,(0,r.jsx)(t.a,{href:"https://github.com/doudz",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/doudz"}),`
[@dshokouhi]: `,(0,r.jsx)(t.a,{href:"https://github.com/dshokouhi",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/dshokouhi"}),`
[@eifinger]: `,(0,r.jsx)(t.a,{href:"https://github.com/eifinger",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/eifinger"}),`
[@elupus]: `,(0,r.jsx)(t.a,{href:"https://github.com/elupus",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/elupus"}),`
[@emontnemery]: `,(0,r.jsx)(t.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/emontnemery"}),`
[@engrbm87]: `,(0,r.jsx)(t.a,{href:"https://github.com/engrbm87",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/engrbm87"}),`
[@evanjd]: `,(0,r.jsx)(t.a,{href:"https://github.com/evanjd",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/evanjd"}),`
[@exxamalte]: `,(0,r.jsx)(t.a,{href:"https://github.com/exxamalte",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/exxamalte"}),`
[@fabaff]: `,(0,r.jsx)(t.a,{href:"https://github.com/fabaff",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/fabaff"}),`
[@foreign-sub]: `,(0,r.jsx)(t.a,{href:"https://github.com/foreign-sub",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/foreign-sub"}),`
[@foxel]: `,(0,r.jsx)(t.a,{href:"https://github.com/foxel",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/foxel"}),`
[@foxy82]: `,(0,r.jsx)(t.a,{href:"https://github.com/foxy82",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/foxy82"}),`
`,(0,r.jsx)(t.a,{href:"https://github.com/fredericvl",rel:"noopener noreferrer",target:"_blank",children:"@fredericvl"}),": ",(0,r.jsx)(t.a,{href:"https://github.com/fredericvl",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/fredericvl"}),`
[@fredrike]: `,(0,r.jsx)(t.a,{href:"https://github.com/fredrike",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/fredrike"}),`
[@frenck]: `,(0,r.jsx)(t.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/frenck"}),`
[@fronzbot]: `,(0,r.jsx)(t.a,{href:"https://github.com/fronzbot",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/fronzbot"}),`
[@gdrapp]: `,(0,r.jsx)(t.a,{href:"https://github.com/gdrapp",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/gdrapp"}),`
[@ggravlingen]: `,(0,r.jsx)(t.a,{href:"https://github.com/ggravlingen",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/ggravlingen"}),`
[@gonzalezcalleja]: `,(0,r.jsx)(t.a,{href:"https://github.com/gonzalezcalleja",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/gonzalezcalleja"}),`
[@guillempages]: `,(0,r.jsx)(t.a,{href:"https://github.com/guillempages",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/guillempages"}),`
[@hfurubotten]: `,(0,r.jsx)(t.a,{href:"https://github.com/hfurubotten",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/hfurubotten"}),`
[@hmmbob]: `,(0,r.jsx)(t.a,{href:"https://github.com/hmmbob",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/hmmbob"}),`
[@hugheaves]: `,(0,r.jsx)(t.a,{href:"https://github.com/hugheaves",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/hugheaves"}),`
[@javicalle]: `,(0,r.jsx)(t.a,{href:"https://github.com/javicalle",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/javicalle"}),`
[@jensihnow]: `,(0,r.jsx)(t.a,{href:"https://github.com/jensihnow",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/jensihnow"}),`
`,(0,r.jsx)(t.a,{href:"https://github.com/jjlawren",rel:"noopener noreferrer",target:"_blank",children:"@jjlawren"}),": ",(0,r.jsx)(t.a,{href:"https://github.com/jjlawren",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/jjlawren"}),`
[@kennedyshead]: `,(0,r.jsx)(t.a,{href:"https://github.com/kennedyshead",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/kennedyshead"}),`
[@ktnrg45]: `,(0,r.jsx)(t.a,{href:"https://github.com/ktnrg45",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/ktnrg45"}),`
[@libots]: `,(0,r.jsx)(t.a,{href:"https://github.com/libots",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/libots"}),`
[@luca-angemi]: `,(0,r.jsx)(t.a,{href:"https://github.com/luca-angemi",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/luca-angemi"}),`
[@lukas-hetzenecker]: `,(0,r.jsx)(t.a,{href:"https://github.com/lukas-hetzenecker",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/lukas-hetzenecker"}),`
[@marthoc]: `,(0,r.jsx)(t.a,{href:"https://github.com/marthoc",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/marthoc"}),`
[@mattkasa]: `,(0,r.jsx)(t.a,{href:"https://github.com/mattkasa",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/mattkasa"}),`
[@mback2k]: `,(0,r.jsx)(t.a,{href:"https://github.com/mback2k",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/mback2k"}),`
[@mdonoughe]: `,(0,r.jsx)(t.a,{href:"https://github.com/mdonoughe",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/mdonoughe"}),`
[@mezz64]: `,(0,r.jsx)(t.a,{href:"https://github.com/mezz64",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/mezz64"}),`
[@mflage]: `,(0,r.jsx)(t.a,{href:"https://github.com/mflage",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/mflage"}),`
[@mjrider]: `,(0,r.jsx)(t.a,{href:"https://github.com/mjrider",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/mjrider"}),`
[@mnigbur]: `,(0,r.jsx)(t.a,{href:"https://github.com/mnigbur",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/mnigbur"}),`
[@mvn23]: `,(0,r.jsx)(t.a,{href:"https://github.com/mvn23",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/mvn23"}),`
[@mzdrale]: `,(0,r.jsx)(t.a,{href:"https://github.com/mzdrale",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/mzdrale"}),`
[@ochlocracy]: `,(0,r.jsx)(t.a,{href:"https://github.com/ochlocracy",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/ochlocracy"}),`
[@oncleben31]: `,(0,r.jsx)(t.a,{href:"https://github.com/oncleben31",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/oncleben31"}),`
[@ottersen]: `,(0,r.jsx)(t.a,{href:"https://github.com/ottersen",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/ottersen"}),`
[@pascallj]: `,(0,r.jsx)(t.a,{href:"https://github.com/pascallj",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/pascallj"}),`
[@peroyvind]: `,(0,r.jsx)(t.a,{href:"https://github.com/peroyvind",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/peroyvind"}),`
[@pho3nixf1re]: `,(0,r.jsx)(t.a,{href:"https://github.com/pho3nixf1re",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/pho3nixf1re"}),`
[@pvizeli]: `,(0,r.jsx)(t.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/pvizeli"}),`
[@quthla]: `,(0,r.jsx)(t.a,{href:"https://github.com/quthla",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/quthla"}),`
[@raman325]: `,(0,r.jsx)(t.a,{href:"https://github.com/raman325",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/raman325"}),`
[@ratsept]: `,(0,r.jsx)(t.a,{href:"https://github.com/ratsept",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/ratsept"}),`
[@rishatik92]: `,(0,r.jsx)(t.a,{href:"https://github.com/rishatik92",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/rishatik92"}),`
[@rolfberkenbosch]: `,(0,r.jsx)(t.a,{href:"https://github.com/rolfberkenbosch",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/rolfberkenbosch"}),`
`,(0,r.jsx)(t.a,{href:"https://github.com/rytilahti",rel:"noopener noreferrer",target:"_blank",children:"@rytilahti"}),": ",(0,r.jsx)(t.a,{href:"https://github.com/rytilahti",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/rytilahti"}),`
[@scheric]: `,(0,r.jsx)(t.a,{href:"https://github.com/scheric",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/scheric"}),`
[@schmittx]: `,(0,r.jsx)(t.a,{href:"https://github.com/schmittx",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/schmittx"}),`
[@scop]: `,(0,r.jsx)(t.a,{href:"https://github.com/scop",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/scop"}),`
[@sermayoral]: `,(0,r.jsx)(t.a,{href:"https://github.com/sermayoral",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/sermayoral"}),`
[@shred86]: `,(0,r.jsx)(t.a,{href:"https://github.com/shred86",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/shred86"}),`
[@skgsergio]: `,(0,r.jsx)(t.a,{href:"https://github.com/skgsergio",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/skgsergio"}),`
[@snowzach]: `,(0,r.jsx)(t.a,{href:"https://github.com/snowzach",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/snowzach"}),`
[@space-pope]: `,(0,r.jsx)(t.a,{href:"https://github.com/space-pope",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/space-pope"}),`
[@springstan]: `,(0,r.jsx)(t.a,{href:"https://github.com/springstan",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/springstan"}),`
[@starkillerog]: `,(0,r.jsx)(t.a,{href:"https://github.com/starkillerOG",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/starkillerOG"}),`
[@stevendlander]: `,(0,r.jsx)(t.a,{href:"https://github.com/stevendlander",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/stevendlander"}),`
[@syssi]: `,(0,r.jsx)(t.a,{href:"https://github.com/syssi",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/syssi"}),`
[@tefinger]: `,(0,r.jsx)(t.a,{href:"https://github.com/tefinger",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/tefinger"}),`
[@thaohtp]: `,(0,r.jsx)(t.a,{href:"https://github.com/thaohtp",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/thaohtp"}),`
[@ties]: `,(0,r.jsx)(t.a,{href:"https://github.com/ties",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/ties"}),`
`,(0,r.jsx)(t.a,{href:"https://github.com/timmccor",rel:"noopener noreferrer",target:"_blank",children:"@timmccor"}),": ",(0,r.jsx)(t.a,{href:"https://github.com/timmccor",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/timmccor"}),`
[@tombbo]: `,(0,r.jsx)(t.a,{href:"https://github.com/tombbo",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/tombbo"}),`
`,(0,r.jsx)(t.a,{href:"https://github.com/tsvi",rel:"noopener noreferrer",target:"_blank",children:"@tsvi"}),": ",(0,r.jsx)(t.a,{href:"https://github.com/tsvi",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/tsvi"}),`
[@tulindo]: `,(0,r.jsx)(t.a,{href:"https://github.com/tulindo",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/tulindo"}),`
[@vangorra]: `,(0,r.jsx)(t.a,{href:"https://github.com/vangorra",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/vangorra"}),`
[@zxdavb]: `,(0,r.jsx)(t.a,{href:"https://github.com/zxdavb",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/zxdavb"}),`
`,(0,r.jsx)(t.a,{href:"/integrations/abode/",children:"abode docs"}),`: /integrations/abode/
[acer_projector docs]: /integrations/acer_projector/
[adguard docs]: /integrations/adguard/
[ads docs]: /integrations/ads/
`,(0,r.jsx)(t.a,{href:"/integrations/airly/",children:"airly docs"}),`: /integrations/airly/
[airvisual docs]: /integrations/airvisual/
[aladdin_connect docs]: /integrations/aladdin_connect/
[alarm_control_panel docs]: /integrations/alarm_control_panel/
[alarmdecoder docs]: /integrations/alarmdecoder/
[alexa docs]: /integrations/alexa/
[alpha_vantage docs]: /integrations/alpha_vantage/
[amazon_polly docs]: /integrations/amazon_polly/
[amcrest docs]: /integrations/amcrest/
[ampio docs]: /integrations/ampio/
[android_ip_webcam docs]: /integrations/android_ip_webcam/
[androidtv docs]: /integrations/androidtv/
[anel_pwrctrl docs]: /integrations/anel_pwrctrl/
[anthemav docs]: /integrations/anthemav/
[apcupsd docs]: /integrations/apcupsd/
[apns docs]: /integrations/apns/
[apple_tv docs]: /integrations/apple_tv/
[apprise docs]: /integrations/apprise/
[aprs docs]: /integrations/aprs/
[aqualogic docs]: /integrations/aqualogic/
[aquostv docs]: /integrations/aquostv/
[arduino docs]: /integrations/arduino/
[arlo docs]: /integrations/arlo/
[aruba docs]: /integrations/aruba/
[asterisk_mbox docs]: /integrations/asterisk_mbox/
[august docs]: /integrations/august/
[auth docs]: /integrations/auth/
[automation docs]: /integrations/automation/
[awair docs]: /integrations/awair/
[aws docs]: /integrations/aws/
[axis docs]: /integrations/axis/
[baidu docs]: /integrations/baidu/
[bbb_gpio docs]: /integrations/bbb_gpio/
[bbox docs]: /integrations/bbox/
[bh1750 docs]: /integrations/bh1750/
[binary_sensor docs]: /integrations/binary_sensor/
[bitcoin docs]: /integrations/bitcoin/
[blackbird docs]: /integrations/blackbird/
[blink docs]: /integrations/blink/
[blinksticklight docs]: /integrations/blinksticklight/
[blockchain docs]: /integrations/blockchain/
[bluesound docs]: /integrations/bluesound/
[bluetooth_le_tracker docs]: /integrations/bluetooth_le_tracker/
[bme280 docs]: /integrations/bme280/
[bme680 docs]: /integrations/bme680/
[bmw_connected_drive docs]: /integrations/bmw_connected_drive/
[broadlink docs]: /integrations/broadlink/
[brottsplatskartan docs]: /integrations/brottsplatskartan/
[browser docs]: /integrations/browser/
[brunt docs]: /integrations/brunt/
[bt_home_hub_5 docs]: /integrations/bt_home_hub_5/
[bt_smarthub docs]: /integrations/bt_smarthub/
[buienradar docs]: /integrations/buienradar/
[caldav docs]: /integrations/caldav/
[canary docs]: /integrations/canary/
[cast docs]: /integrations/cast/
[cert_expiry docs]: /integrations/cert_expiry/
[channels docs]: /integrations/channels/
[cisco_ios docs]: /integrations/cisco_ios/
[cisco_mobility_express docs]: /integrations/cisco_mobility_express/
[cisco_webex_teams docs]: /integrations/cisco_webex_teams/
[cloud docs]: /integrations/cloud/
[cmus docs]: /integrations/cmus/
[co2signal docs]: /integrations/co2signal/
[coinbase docs]: /integrations/coinbase/
[coinmarketcap docs]: /integrations/coinmarketcap/
[comfoconnect docs]: /integrations/comfoconnect/
[concord232 docs]: /integrations/concord232/
[config docs]: /integrations/config/
[conversation docs]: /integrations/conversation/
[coolmaster docs]: /integrations/coolmaster/
[counter docs]: /integrations/counter/
[cover docs]: /integrations/cover/
[cppm_tracker docs]: /integrations/cppm_tracker/
[cpuspeed docs]: /integrations/cpuspeed/
[crimereports docs]: /integrations/crimereports/
[cups docs]: /integrations/cups/
[darksky docs]: /integrations/darksky/
[deconz docs]: /integrations/deconz/
[decora docs]: /integrations/decora/
[denonavr docs]: /integrations/denonavr/
[deutsche_bahn docs]: /integrations/deutsche_bahn/
[device_automation docs]: /integrations/device_automation/
[device_tracker docs]: /integrations/device_tracker/
[dht docs]: /integrations/dht/
[digital_ocean docs]: /integrations/digital_ocean/
[digitalloggers docs]: /integrations/digitalloggers/
[discogs docs]: /integrations/discogs/
[discord docs]: /integrations/discord/
[dlib_face_detect docs]: /integrations/dlib_face_detect/
[dlib_face_identify docs]: /integrations/dlib_face_identify/
[dnsip docs]: /integrations/dnsip/
[doods docs]: /integrations/doods/
[dovado docs]: /integrations/dovado/
[dsmr docs]: /integrations/dsmr/
[dte_energy_bridge docs]: /integrations/dte_energy_bridge/
[dweet docs]: /integrations/dweet/
[ebusd docs]: /integrations/ebusd/
[ecobee docs]: /integrations/ecobee/
[eliqonline docs]: /integrations/eliqonline/
[elkm1 docs]: /integrations/elkm1/
[envisalink docs]: /integrations/envisalink/
[epson docs]: /integrations/epson/
[epsonworkforce docs]: /integrations/epsonworkforce/
[esphome docs]: /integrations/esphome/
[eufy docs]: /integrations/eufy/
[everlights docs]: /integrations/everlights/
[evohome docs]: /integrations/evohome/
[fan docs]: /integrations/fan/
[feedreader docs]: /integrations/feedreader/
[ffmpeg docs]: /integrations/ffmpeg/
[fitbit docs]: /integrations/fitbit/
[flic docs]: /integrations/flic/
[flux docs]: /integrations/flux/
[flux_led docs]: /integrations/flux_led/
[foscam docs]: /integrations/foscam/
[fritz docs]: /integrations/fritz/
[fritzbox docs]: /integrations/fritzbox/
[fritzbox_callmonitor docs]: /integrations/fritzbox_callmonitor/
[fritzbox_netmonitor docs]: /integrations/fritzbox_netmonitor/
[frontend docs]: /integrations/frontend/
[frontier_silicon docs]: /integrations/frontier_silicon/
[futurenow docs]: /integrations/futurenow/
[gc100 docs]: /integrations/gc100/
[geniushub docs]: /integrations/geniushub/
[geo_rss_events docs]: /integrations/geo_rss_events/
[github docs]: /integrations/github/
[gitlab_ci docs]: /integrations/gitlab_ci/
[glances docs]: /integrations/glances/
[gntp docs]: /integrations/gntp/
[goalfeed docs]: /integrations/goalfeed/
[google docs]: /integrations/calendar.google/
[google_assistant docs]: /integrations/google_assistant/
[google_travel_time docs]: /integrations/google_travel_time/
[gpsd docs]: /integrations/gpsd/
[greenwave docs]: /integrations/greenwave/
[group docs]: /integrations/group/
[gtfs docs]: /integrations/gtfs/
[harman_kardon_avr docs]: /integrations/harman_kardon_avr/
[harmony docs]: /integrations/harmony/
[hassio docs]: /integrations/hassio/
[hikvision docs]: /integrations/hikvision/
[hikvisioncam docs]: /integrations/hikvisioncam/
[hive docs]: /integrations/hive/
[homeassistant docs]: /integrations/homeassistant/
[homekit docs]: /integrations/homekit/
[homematic docs]: /integrations/homematic/
[homematicip_cloud docs]: /integrations/homematicip_cloud/
[hp_ilo docs]: /integrations/hp_ilo/
[html5 docs]: /integrations/html5/
[http docs]: /integrations/http/
[htu21d docs]: /integrations/htu21d/
[hue docs]: /integrations/hue/
[ifttt docs]: /integrations/ifttt/
[ign_sismologia docs]: /integrations/ign_sismologia/
[image_processing docs]: /integrations/image_processing/
[imap docs]: /integrations/imap/
[imap_email_content docs]: /integrations/imap_email_content/
[incomfort docs]: /integrations/incomfort/
[influxdb docs]: /integrations/influxdb/
[input_datetime docs]: /integrations/input_datetime/
[input_number docs]: /integrations/input_number/
[input_select docs]: /integrations/input_select/
[input_text docs]: /integrations/input_text/
[insteon docs]: /integrations/insteon/
[iperf3 docs]: /integrations/iperf3/
[iqvia docs]: /integrations/iqvia/
[iss docs]: /integrations/iss/
[isy994 docs]: /integrations/isy994/
[itach docs]: /integrations/itach/
`,(0,r.jsx)(t.a,{href:"/integrations/jewish_calendar/",children:"jewish_calendar docs"}),`: /integrations/jewish_calendar/
[juicenet docs]: /integrations/juicenet/
[kaiterra docs]: /integrations/kaiterra/
[keenetic_ndms2 docs]: /integrations/keenetic_ndms2/
[keyboard docs]: /integrations/keyboard/
[kira docs]: /integrations/kira/
`,(0,r.jsx)(t.a,{href:"/integrations/knx/",children:"knx docs"}),`: /integrations/knx/
[kodi docs]: /integrations/kodi/
[konnected docs]: /integrations/konnected/
[lastfm docs]: /integrations/lastfm/
[lg_soundbar docs]: /integrations/lg_soundbar/
[lifx docs]: /integrations/lifx/
[lifx_legacy docs]: /integrations/lifx_legacy/
`,(0,r.jsx)(t.a,{href:"/integrations/light/",children:"light docs"}),`: /integrations/light/
[linky docs]: /integrations/linky/
[linode docs]: /integrations/linode/
[linux_battery docs]: /integrations/linux_battery/
[lirc docs]: /integrations/lirc/
[locative docs]: /integrations/locative/
[lock docs]: /integrations/lock/
[logbook docs]: /integrations/logbook/
[logi_circle docs]: /integrations/logi_circle/
[loopenergy docs]: /integrations/loopenergy/
[luci docs]: /integrations/luci/
[luftdaten docs]: /integrations/luftdaten/
[lupusec docs]: /integrations/lupusec/
[lutron docs]: /integrations/lutron/
[lw12wifi docs]: /integrations/lw12wifi/
[magicseaweed docs]: /integrations/magicseaweed/
[mastodon docs]: /integrations/mastodon/
[mcp23017 docs]: /integrations/mcp23017/
[media_extractor docs]: /integrations/media_extractor/
[melissa docs]: /integrations/melissa/
[message_bird docs]: /integrations/message_bird/
[metoffice docs]: /integrations/metoffice/
[miflora docs]: /integrations/miflora/
[mitemp_bt docs]: /integrations/mitemp_bt/
[mobile_app docs]: /integrations/mobile_app/
[mpd docs]: /integrations/mpd/
[mqtt docs]: /integrations/mqtt/
[msteams docs]: /integrations/msteams/
[mvglive docs]: /integrations/mvglive/
[mychevy docs]: /integrations/mychevy/
[mythicbeastsdns docs]: /integrations/mythicbeastsdns/
[namecheapdns docs]: /integrations/namecheapdns/
[neato docs]: /integrations/neato/
[nest docs]: /integrations/nest/
[netatmo docs]: /integrations/netatmo/
[netgear docs]: /integrations/netgear/
[netgear_lte docs]: /integrations/netgear_lte/
[neurio_energy docs]: /integrations/neurio_energy/
[niko_home_control docs]: /integrations/niko_home_control/
[nilu docs]: /integrations/nilu/
[nissan_leaf docs]: /integrations/nissan_leaf/
[norway_air docs]: /integrations/norway_air/
[nuheat docs]: /integrations/nuheat/
[oasa_telematics docs]: /integrations/oasa_telematics/
[ohmconnect docs]: /integrations/ohmconnect/
[onkyo docs]: /integrations/onkyo/
[onvif docs]: /integrations/onvif/
[opencv docs]: /integrations/opencv/
[openevse docs]: /integrations/openevse/
[openhardwaremonitor docs]: /integrations/openhardwaremonitor/
[opentherm_gw docs]: /integrations/opentherm_gw/
[openweathermap docs]: /integrations/openweathermap/
[orangepi_gpio docs]: /integrations/orangepi_gpio/
[oru docs]: /integrations/oru/
[osramlightify docs]: /integrations/osramlightify/
[otp docs]: /integrations/otp/
[owntracks docs]: /integrations/owntracks/
[panasonic_bluray docs]: /integrations/panasonic_bluray/
[panasonic_viera docs]: /integrations/panasonic_viera/
[pandora docs]: /integrations/pandora/
[persistent_notification docs]: /integrations/persistent_notification/
[piglow docs]: /integrations/piglow/
[pjlink docs]: /integrations/pjlink/
`,(0,r.jsx)(t.a,{href:"/integrations/plex/",children:"plex docs"}),`: /integrations/plex/
[pocketcasts docs]: /integrations/pocketcasts/
[proliphix docs]: /integrations/proliphix/
[prometheus docs]: /integrations/prometheus/
[proxy docs]: /integrations/proxy/
[ps4 docs]: /integrations/ps4/
[pushbullet docs]: /integrations/pushbullet/
[pushover docs]: /integrations/pushover/
[qrcode docs]: /integrations/qrcode/
[raspihats docs]: /integrations/raspihats/
[recollect_waste docs]: /integrations/recollect_waste/
[recorder docs]: /integrations/recorder/
[rejseplanen docs]: /integrations/rejseplanen/
[remember_the_milk docs]: /integrations/remember_the_milk/
[repetier docs]: /integrations/repetier/
[rest docs]: /integrations/rest/
[rest_command docs]: /integrations/rest_command/
[rflink docs]: /integrations/rflink/
[rfxtrx docs]: /integrations/rfxtrx/
[rmvtransport docs]: /integrations/rmvtransport/
[roku docs]: /integrations/roku/
[rpi_gpio docs]: /integrations/rpi_gpio/
[rpi_pfio docs]: /integrations/rpi_pfio/
`,(0,r.jsx)(t.a,{href:"/integrations/saj/",children:"saj docs"}),`: /integrations/saj/
[samsungtv docs]: /integrations/samsungtv/
[scrape docs]: /integrations/scrape/
[season docs]: /integrations/season/
[sensor docs]: /integrations/sensor/
[serial docs]: /integrations/serial/
[sesame docs]: /integrations/sesame/
[seven_segments docs]: /integrations/seven_segments/
[shiftr docs]: /integrations/shiftr/
[shodan docs]: /integrations/shodan/
[shopping_list docs]: /integrations/shopping_list/
[sinch docs]: /integrations/sinch/
[skybeacon docs]: /integrations/skybeacon/
[slack docs]: /integrations/slack/
[sma docs]: /integrations/sma/
[smappee docs]: /integrations/smappee/
[smarthab docs]: /integrations/smarthab/
[smartthings docs]: /integrations/smartthings/
[smtp docs]: /integrations/smtp/
[snapcast docs]: /integrations/snapcast/
`,(0,r.jsx)(t.a,{href:"/integrations/snmp/",children:"snmp docs"}),`: /integrations/snmp/
[socialblade docs]: /integrations/socialblade/
[solaredge_local docs]: /integrations/solaredge_local/
[solarlog docs]: /integrations/solarlog/
[soma docs]: /integrations/soma/
[somfy docs]: /integrations/somfy/
`,(0,r.jsx)(t.a,{href:"/integrations/songpal/",children:"songpal docs"}),`: /integrations/songpal/
`,(0,r.jsx)(t.a,{href:"/integrations/sonos/",children:"sonos docs"}),`: /integrations/sonos/
[sony_projector docs]: /integrations/sony_projector/
[speedtestdotnet docs]: /integrations/speedtestdotnet/
[spotcrime docs]: /integrations/spotcrime/
[spotify docs]: /integrations/spotify/
[sql docs]: /integrations/sql/
[squeezebox docs]: /integrations/squeezebox/
[startca docs]: /integrations/startca/
[statsd docs]: /integrations/statsd/
[steam_online docs]: /integrations/steam_online/
[stream docs]: /integrations/stream/
[sun docs]: /integrations/sun/
[supla docs]: /integrations/supla/
[switch docs]: /integrations/switch/
[switchmate docs]: /integrations/switchmate/
[syncthru docs]: /integrations/syncthru/
[synology_srm docs]: /integrations/synology_srm/
[syslog docs]: /integrations/syslog/
[systemmonitor docs]: /integrations/systemmonitor/
[tahoma docs]: /integrations/tahoma/
[ted5000 docs]: /integrations/ted5000/
[telegram_bot docs]: /integrations/telegram_bot/
[tellstick docs]: /integrations/tellstick/
[template docs]: /integrations/template/
[tensorflow docs]: /integrations/tensorflow/
[tesla docs]: /integrations/tesla/
[thermoworks_smoke docs]: /integrations/thermoworks_smoke/
[thingspeak docs]: /integrations/thingspeak/
[tibber docs]: /integrations/tibber/
[tikteck docs]: /integrations/tikteck/
[tile docs]: /integrations/tile/
[timer docs]: /integrations/timer/
[tplink docs]: /integrations/tplink/
[tplink_lte docs]: /integrations/tplink_lte/
[tradfri docs]: /integrations/tradfri/
[transmission docs]: /integrations/transmission/
[transport_nsw docs]: /integrations/transport_nsw/
[trend docs]: /integrations/trend/
[tts docs]: /integrations/tts/
[twilio docs]: /integrations/twilio/
[twilio_call docs]: /integrations/twilio_call/
[twilio_sms docs]: /integrations/twilio_sms/
[unifi docs]: /integrations/unifi/
[upcloud docs]: /integrations/upcloud/
[updater docs]: /integrations/updater/
[uscis docs]: /integrations/uscis/
[vacuum docs]: /integrations/vacuum/
[vasttrafik docs]: /integrations/vasttrafik/
[venstar docs]: /integrations/venstar/
[vera docs]: /integrations/vera/
[verisure docs]: /integrations/verisure/
[vicare docs]: /integrations/vicare/
[vivotek docs]: /integrations/vivotek/
[vizio docs]: /integrations/vizio/
[vlc docs]: /integrations/vlc/
[w800rf32 docs]: /integrations/w800rf32/
[wake_on_lan docs]: /integrations/wake_on_lan/
[waqi docs]: /integrations/waqi/
[waterfurnace docs]: /integrations/waterfurnace/
[watson_iot docs]: /integrations/watson_iot/
[waze_travel_time docs]: /integrations/waze_travel_time/
[webhook docs]: /integrations/webhook/
[websocket_api docs]: /integrations/websocket_api/
[wemo docs]: /integrations/wemo/
[whois docs]: /integrations/whois/
[wink docs]: /integrations/wink/
[withings docs]: /integrations/withings/
[workday docs]: /integrations/workday/
[xiaomi_miio docs]: /integrations/xiaomi_miio/
[xmpp docs]: /integrations/xmpp/
[yamaha docs]: /integrations/yamaha/
[yamaha_musiccast docs]: /integrations/yamaha_musiccast/
[yandex_transport docs]: /integrations/yandex_transport/
[yeelight docs]: /integrations/yeelight/
[yeelightsunflower docs]: /integrations/yeelightsunflower/
[zengge docs]: /integrations/zengge/
[zeroconf docs]: /integrations/zeroconf/
[zestimate docs]: /integrations/zestimate/
[zha docs]: /integrations/zha/
[zigbee docs]: /integrations/zigbee/
[zone docs]: /integrations/zone/`]}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:t}={...n.R(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(o,{...e})}):o(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2019-10-30-release-101.md"]={toc:[{id:"hacktoberfest",text:"Hacktoberfest",depth:2},{id:"api-密码与受信任网络",text:"API 密码与受信任网络",depth:2},{id:"hassbian",text:"Hassbian",depth:2},{id:"设备自动化",text:"设备自动化",depth:2},{id:"前端",text:"前端",depth:2},{id:"lovelace",text:"Lovelace",depth:2},{id:"其他新闻",text:"其他新闻",depth:2},{id:"新集成",text:"新集成",depth:2},{id:"新平台",text:"新平台",depth:2},{id:"release-01011---10-月-31-日",text:"Release 0.101.1 - 10 月 31 日",depth:2},{id:"release-01012---11-月-1-日",text:"Release 0.101.2 - 11 月 1 日",depth:2},{id:"release-01013---11-月-5-日",text:"Release 0.101.3 - 11 月 5 日",depth:2},{id:"如果你需要帮助",text:"如果你需要帮助……",depth:2},{id:"报告问题",text:"报告问题",depth:2},{id:"向后不兼容的变更",text:"向后不兼容的变更",depth:2},{id:"所有变更",text:"所有变更",depth:2}],title:"0.101：Airly，Apprise，Sinch，Solar-Log，Microsoft Teams",headingTitle:"0.101：Airly，Apprise，Sinch，Solar-Log，Microsoft Teams",frontmatter:{title:"0.101：Airly，Apprise，Sinch，Solar-Log，Microsoft Teams",description:"TBD 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"TBD 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},s.d(t,{},{default:a})}}]);