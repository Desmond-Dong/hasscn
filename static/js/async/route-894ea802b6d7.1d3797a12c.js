"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["rrt"],{HO(e,r,n){n.N(r);var l=n.r("X1"),t=n.r("l");function i(e){let r={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",ul:"ul",...t.R(),...e.components};return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)(r.h1,{id:"home-assistant-040把任何-android-手机变成-ip-网络摄像头",children:[(0,l.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-040把任何-android-手机变成-ip-网络摄像头",children:"#"}),"Home Assistant 0.40：把任何 Android 手机变成 IP 网络摄像头"]}),`
`,(0,l.jsx)(r.p,{children:(0,l.jsx)(r.a,{href:"/home-assistant/integrations/#added_in_current_version",children:(0,l.jsx)(r.img,{src:"/home-assistant/images/blog/2017-03-0.40/social.png",style:{border:"0",boxShadow:"none"}})})}),`
`,(0,l.jsxs)(r.p,{children:["0.40 版本已经到来了！这个版本的主要重点是性能和 bug 修复。非常感谢 ",(0,l.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"})," 推动了这项工作。现在启动速度非常快。我们还继续为拖慢 Home Assistant 的组件（component）和平台添加警告。"]}),`
`,(0,l.jsx)(r.p,{children:"有些人把我们最近添加的警告理解为 0.39 引发了导致警告的问题。事实并非如此，这些平台和组件已经表现异常一段时间了，只是现在我们添加了警告，以便能够追踪到问题根源。"}),`
`,(0,l.jsxs)(r.p,{children:["在继续讨论这个版本的所有改进之前，我想花一点时间感谢 Home Assistant 社区中对 Home Assistant 的成功至关重要的几位成员。非常感谢 ",(0,l.jsx)(r.a,{href:"https://github.com/dale3h",rel:"noopener noreferrer",target:"_blank",children:"@dale3h"}),"、",(0,l.jsx)(r.a,{href:"https://github.com/CCOSTAN",rel:"noopener noreferrer",target:"_blank",children:"@CCOSTAN"}),"、",(0,l.jsx)(r.a,{href:"https://github.com/skalavala",rel:"noopener noreferrer",target:"_blank",children:"@skalavala"}),"、",(0,l.jsx)(r.a,{href:"https://github.com/rrubin0",rel:"noopener noreferrer",target:"_blank",children:"@rrubin0"}),"、",(0,l.jsx)(r.a,{href:"https://github.com/brahmafear",rel:"noopener noreferrer",target:"_blank",children:"@brahmafear"}),"、",(0,l.jsx)(r.a,{href:"https://github.com/bassclarinetl2",rel:"noopener noreferrer",target:"_blank",children:"@bassclarinetl2"})," 和 ",(0,l.jsx)(r.a,{href:"https://github.com/torn8o",rel:"noopener noreferrer",target:"_blank",children:"@torn8o"}),"！这些人都在我们的",(0,l.jsx)(r.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"主聊天频道"}),"里活跃，帮助新用户入门，并在老用户遇到问题时提供帮助。没有你们付出的努力，就没有 Home Assistant！🙇"]}),`
`,(0,l.jsxs)(r.p,{children:["我们社区的强大也体现在数字上。通过销售",(0,l.jsx)(r.a,{href:"/blog/2017/02/22/home-assistant-tshirts-have-arrived/",children:"我们的 T 恤"}),"，我们已经共同为 ",(0,l.jsx)(r.a,{href:"https://www.eff.org",rel:"noopener noreferrer",target:"_blank",children:"EFF"})," 募集了超过 700 美元！你们所有人都太棒了！另一个值得一提的数字是，这个版本使 Home Assistant 的集成（integration）数量突破了 600 个。再次感谢你们所有人！"]}),`
`,(0,l.jsxs)(r.h2,{id:"z-wave-现在是线程安全的",children:[(0,l.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#z-wave-现在是线程安全的",children:"#"}),"Z-Wave 现在是线程安全的"]}),`
`,(0,l.jsxs)(r.p,{children:[(0,l.jsx)(r.a,{href:"https://github.com/andrey-git",rel:"noopener noreferrer",target:"_blank",children:"@andrey-git"})," 花了大量时间来提升 Z-Wave 的性能。它应该不再会导致 Home Assistant 运行变慢，或引发计时器失去同步的警告。"]}),`
`,(0,l.jsxs)(r.h2,{id:"关于-039-中-mqtt-内存溢出错误的更新",children:[(0,l.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于-039-中-mqtt-内存溢出错误的更新",children:"#"}),"关于 0.39 中 MQTT 内存溢出错误的更新"]}),`
`,(0,l.jsxs)(r.p,{children:['MQTT 开始在某些人的 Raspberry Pi 上引发"内存溢出（Out of Memory）"错误。我们已经追踪到这是使用旧固件的 Raspberry Pi 导致的。如果您遇到此问题，请',(0,l.jsxs)(r.a,{href:"https://github.com/Hexxeh/rpi-update#installing",rel:"noopener noreferrer",target:"_blank",children:["使用 ",(0,l.jsx)(r.code,{children:"rpi-update"})," 升级您的固件"]}),"。"]}),`
`,(0,l.jsxs)(r.h2,{id:"把任何-android-手机变成-ip-摄像头",children:[(0,l.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#把任何-android-手机变成-ip-摄像头",children:"#"}),"把任何 Android 手机变成 IP 摄像头"]}),`
`,(0,l.jsxs)(r.p,{children:["借助 ",(0,l.jsx)(r.a,{href:"https://github.com/robbiet480",rel:"noopener noreferrer",target:"_blank",children:"@robbiet480"})," 和 ",(0,l.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"})," 添加的对 ",(0,l.jsx)(r.a,{href:"/home-assistant/integrations/android_ip_webcam/index.html",children:"IP Webcam"})," 的新支持，您现在可以将任何 Android 手机改造成多功能 IP 网络摄像头。您可以做一些很酷的事情："]}),`
`,(0,l.jsxs)(r.ul,{children:[`
`,(0,l.jsx)(r.li,{children:"集成 Android 设备的摄像头"}),`
`,(0,l.jsx)(r.li,{children:"检测到运动时的二进制传感器（binary sensor）"}),`
`,(0,l.jsx)(r.li,{children:"公开设备传感器的传感器，包括气压、声音、电池、光线"}),`
`,(0,l.jsx)(r.li,{children:"控制设备功能，如 GPS、夜视和摄像头闪光灯"}),`
`]}),`
`,(0,l.jsxs)(r.p,{className:"img",children:[`
`,(0,l.jsx)(r.img,{src:"/home-assistant/images/blog/2017-03-0.40/ipwebcam.png"}),`
IP 网络摄像头集成提供的所有不同功能截图。
`]}),`
`,(0,l.jsxs)(r.h2,{id:"其他亮点",children:[(0,l.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他亮点",children:"#"}),"其他亮点"]}),`
`,(0,l.jsxs)(r.ul,{children:[`
`,(0,l.jsxs)(r.li,{children:["新增对使用 Zamg 天气数据的奥地利天气支持（",(0,l.jsx)(r.a,{href:"https://github.com/Zac-HD",rel:"noopener noreferrer",target:"_blank",children:"@Zac-HD"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["新增 Ring.com 可视门铃集成（",(0,l.jsx)(r.a,{href:"https://github.com/tchellomello",rel:"noopener noreferrer",target:"_blank",children:"@tchellomello"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["新增 Blink 家庭安防摄像头支持（",(0,l.jsx)(r.a,{href:"https://github.com/fronzbot",rel:"noopener noreferrer",target:"_blank",children:"@fronzbot"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["AppleTV 已改为向 Home Assistant 推送数据，而不再需要我们轮询（",(0,l.jsx)(r.a,{href:"https://github.com/postlund",rel:"noopener noreferrer",target:"_blank",children:"@postlund"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.h2,{id:"不向后兼容的变更",children:[(0,l.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不向后兼容的变更",children:"#"}),"不向后兼容的变更"]}),`
`,(0,l.jsxs)(r.ul,{children:[`
`,(0,l.jsx)(r.li,{children:"Vera 实体 ID 已更改。这是一次性的变更，用于迁移到可防止未来冲突的模型。"}),`
`,(0,l.jsx)(r.li,{children:"Twilio 通知平台现在必须通过 twilio 组件进行配置。"}),`
`]}),`
`,(0,l.jsx)(l.Fragment,{children:(0,l.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,l.jsxs)(r.code,{children:[(0,l.jsxs)(r.span,{className:"line",children:[(0,l.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"twilio"}),(0,l.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,l.jsxs)(r.span,{className:"line",children:[(0,l.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"  account_sid"}),(0,l.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,l.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "abc"'})]}),`
`,(0,l.jsxs)(r.span,{className:"line",children:[(0,l.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"  auth_token"}),(0,l.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,l.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "xyz"'})]})]})})}),`
`,(0,l.jsxs)(r.ul,{children:[`
`,(0,l.jsxs)(r.li,{children:["如果您使用异步自定义组件，传入的 ",(0,l.jsx)(r.code,{children:"async_add_devices"})," 方法现在是回调（callback）而不是协程函数。"]}),`
`]}),`
`,(0,l.jsxs)(r.h3,{id:"如果您需要帮助",children:[(0,l.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如果您需要帮助",children:"#"}),"如果您需要帮助..."]}),`
`,(0,l.jsxs)(r.p,{children:["...请随时使用我们非常活跃的",(0,l.jsx)(r.a,{href:"https://community.home-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"论坛"}),"，或加入我们的",(0,l.jsx)(r.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"聊天"}),"。发布说明已启用评论，但更建议您使用前述沟通渠道。谢谢。"]}),`
`,(0,l.jsxs)(r.h3,{id:"报告问题",children:[(0,l.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#报告问题",children:"#"}),"报告问题"]}),`
`,(0,l.jsxs)(r.p,{children:["遇到此版本引入的问题？请在我们的",(0,l.jsx)(r.a,{href:"https://github.com/home-assistant/home-assistant/issues",rel:"noopener noreferrer",target:"_blank",children:"问题追踪器"}),"中报告。请确保填写问题模板的所有字段。"]}),`
`,(0,l.jsxs)(r.h3,{id:"0401-版本---3-月-16-日",children:[(0,l.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#0401-版本---3-月-16-日",children:"#"}),"0.40.1 版本 - 3 月 16 日"]}),`
`,(0,l.jsxs)(r.ul,{children:[`
`,(0,l.jsxs)(r.li,{children:["修复 wake_on_lan 以 None 作为主机时的 ping（",(0,l.jsx)(r.a,{href:"https://github.com/iamtpage",rel:"noopener noreferrer",target:"_blank",children:"@iamtpage"})," - ",(0,l.jsx)(r.a,{href:"https://github.com/home-assistant/home-assistant/pull/6532",rel:"noopener noreferrer",target:"_blank",children:"#6532"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:['当 Apple TV 处于"关闭"状态时不启动推送更新器（',(0,l.jsx)(r.a,{href:"https://github.com/jnewland",rel:"noopener noreferrer",target:"_blank",children:"@jnewland"})," - ",(0,l.jsx)(r.a,{href:"https://github.com/home-assistant/home-assistant/pull/6552",rel:"noopener noreferrer",target:"_blank",children:"#6552"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复 zwave 值被多个设备使用的情况。（",(0,l.jsx)(r.a,{href:"https://github.com/andrey-git",rel:"noopener noreferrer",target:"_blank",children:"@andrey-git"})," - ",(0,l.jsx)(r.a,{href:"https://github.com/home-assistant/home-assistant/pull/6577",rel:"noopener noreferrer",target:"_blank",children:"#6577"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复 hydroquebec（",(0,l.jsx)(r.a,{href:"https://github.com/titilambert",rel:"noopener noreferrer",target:"_blank",children:"@titilambert"})," - ",(0,l.jsx)(r.a,{href:"https://github.com/home-assistant/home-assistant/pull/6574",rel:"noopener noreferrer",target:"_blank",children:"#6574"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["将 pyecobee 版本更新到 0.0.7（",(0,l.jsx)(r.a,{href:"https://github.com/dale3h",rel:"noopener noreferrer",target:"_blank",children:"@dale3h"})," - ",(0,l.jsx)(r.a,{href:"https://github.com/home-assistant/home-assistant/pull/6593",rel:"noopener noreferrer",target:"_blank",children:"#6593"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["更新 SMA 太阳能传感器以适配新的 add_devices 回调（",(0,l.jsx)(r.a,{href:"https://github.com/kellerza",rel:"noopener noreferrer",target:"_blank",children:"@kellerza"})," - ",(0,l.jsx)(r.a,{href:"https://github.com/home-assistant/home-assistant/pull/6602",rel:"noopener noreferrer",target:"_blank",children:"#6602"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["由于 knx_2_float 无法处理 0，跳过将 0 值从 knx 转换为 float（",(0,l.jsx)(r.a,{href:"https://github.com/goofz",rel:"noopener noreferrer",target:"_blank",children:"@goofz"})," - ",(0,l.jsx)(r.a,{href:"https://github.com/home-assistant/home-assistant/pull/6626",rel:"noopener noreferrer",target:"_blank",children:"#6626"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复 Osram Lightify 颜色（",(0,l.jsx)(r.a,{href:"https://github.com/deisi",rel:"noopener noreferrer",target:"_blank",children:"@deisi"})," - ",(0,l.jsx)(r.a,{href:"https://github.com/home-assistant/home-assistant/pull/6598",rel:"noopener noreferrer",target:"_blank",children:"#6598"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["Bugfix RFLINK 移除分组（",(0,l.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"})," - ",(0,l.jsx)(r.a,{href:"https://github.com/home-assistant/home-assistant/pull/6580",rel:"noopener noreferrer",target:"_blank",children:"#6580"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.h3,{id:"0402-版本---3-月-22-日",children:[(0,l.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#0402-版本---3-月-22-日",children:"#"}),"0.40.2 版本 - 3 月 22 日"]}),`
`,(0,l.jsxs)(r.p,{children:["用于修复依赖问题的热修复版本。有关该问题的更多详细信息，请参阅",(0,l.jsx)(r.a,{href:"/home-assistant/blog/2017-03-22-broken-dependencies/index.html",children:"这篇博客文章"}),"。"]}),`
`,(0,l.jsxs)(r.ul,{children:[`
`,(0,l.jsxs)(r.li,{children:["防止按需安装的依赖安装不同版本的核心依赖（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,l.jsx)(r.a,{href:"https://github.com/home-assistant/home-assistant/pull/6738",rel:"noopener noreferrer",target:"_blank",children:"#6738"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["升级 PyChromecast 以消除一些无害的错误（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,l.jsx)(r.a,{href:"https://github.com/home-assistant/home-assistant/pull/6702",rel:"noopener noreferrer",target:"_blank",children:"#6702"}),"）"]}),`
`]}),`
`,`
`,(0,l.jsxs)(r.h2,{id:"所有变更",children:[(0,l.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#所有变更",children:"#"}),"所有变更"]}),`
`,(0,l.jsxs)(r.ul,{children:[`
`,(0,l.jsxs)(r.li,{children:["清理 run_callback_threadsafe（",(0,l.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["使用 H2 标题拆分不同章节（",(0,l.jsx)(r.a,{href:"https://github.com/colinodell",rel:"noopener noreferrer",target:"_blank",children:"@colinodell"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["重构 envisalink（",(0,l.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["在 OZW 线程上创建 zwave 设备，并仅在发现期间添加它们（",(0,l.jsx)(r.a,{href:"https://github.com/andrey-git",rel:"noopener noreferrer",target:"_blank",children:"@andrey-git"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["Bugfix 恢复启动状态（",(0,l.jsx)(r.a,{href:"https://github.com/kellerza",rel:"noopener noreferrer",target:"_blank",children:"@kellerza"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["随机测试修复（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["移除自动重新加载分组配置（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["默认配置以设置分组编辑器（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["minor broadlink 修复（",(0,l.jsx)(r.a,{href:"https://github.com/danielhiversen",rel:"noopener noreferrer",target:"_blank",children:"@danielhiversen"}),"）"]}),`
`,(0,l.jsx)(r.li,{children:"将 Yeelight Sunflower 灯光平台更新到 0.0.6（@lindsaymarkwawrd）"}),`
`,(0,l.jsxs)(r.li,{children:["一些 zwave 清理（",(0,l.jsx)(r.a,{href:"https://github.com/andrey-git",rel:"noopener noreferrer",target:"_blank",children:"@andrey-git"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["sensor.speedtest：提供默认图标（",(0,l.jsx)(r.a,{href:"https://github.com/molobrakos",rel:"noopener noreferrer",target:"_blank",children:"@molobrakos"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["测试 RM2 返回的温度（",(0,l.jsx)(r.a,{href:"https://github.com/aronsky",rel:"noopener noreferrer",target:"_blank",children:"@aronsky"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["Zamg 天气（",(0,l.jsx)(r.a,{href:"https://github.com/Zac-HD",rel:"noopener noreferrer",target:"_blank",children:"@Zac-HD"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复错误登录的报告（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["将 mqtt 从 eventbus 迁移到 dispatcher / 为 dispatcher 添加 unsub（",(0,l.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["将 flake8 和 pylint 更新到最新版本（",(0,l.jsx)(r.a,{href:"https://github.com/andrey-git",rel:"noopener noreferrer",target:"_blank",children:"@andrey-git"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复链接（",(0,l.jsx)(r.a,{href:"https://github.com/fabaff",rel:"noopener noreferrer",target:"_blank",children:"@fabaff"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["让 glob 保持顺序（",(0,l.jsx)(r.a,{href:"https://github.com/andrey-git",rel:"noopener noreferrer",target:"_blank",children:"@andrey-git"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["更新正则表达式（",(0,l.jsx)(r.a,{href:"https://github.com/fabaff",rel:"noopener noreferrer",target:"_blank",children:"@fabaff"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复 recorder 异步（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复 Python < 3.6 下 livebox-play 的交互（",(0,l.jsx)(r.a,{href:"https://github.com/pschmitt",rel:"noopener noreferrer",target:"_blank",children:"@pschmitt"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["确保我们正确关闭 HASS 实例。（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["添加更改日志级别的服务（",(0,l.jsx)(r.a,{href:"https://github.com/postlund",rel:"noopener noreferrer",target:"_blank",children:"@postlund"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["将 ffmpeg 从 hass.data 实体存储迁移到 dispatcher。（",(0,l.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["Feature/reorg recorder（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["Bugfix mqtt socket 错误（",(0,l.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["Notify ciscospark（",(0,l.jsx)(r.a,{href:"https://github.com/shenning00",rel:"noopener noreferrer",target:"_blank",children:"@shenning00"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["配置修复（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["Bugfix mqtt paho 客户端节省时间（",(0,l.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["正确报告每种 hue 灯泡类型的功能（",(0,l.jsx)(r.a,{href:"https://github.com/jawilson",rel:"noopener noreferrer",target:"_blank",children:"@jawilson"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["本地文件摄像头现在支持尚不存在的文件。（",(0,l.jsx)(r.a,{href:"https://github.com/jjmontesl",rel:"noopener noreferrer",target:"_blank",children:"@jjmontesl"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["light.transition 现在支持 float 而不是 int，以便能够执行更快的过渡（",(0,l.jsx)(r.a,{href:"https://github.com/BillyNate",rel:"noopener noreferrer",target:"_blank",children:"@BillyNate"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复连接到 hue 桥接器的 OSRAM 灯（",(0,l.jsx)(r.a,{href:"https://github.com/groth-its",rel:"noopener noreferrer",target:"_blank",children:"@groth-its"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["添加对 MAX!Cube 恒温器和窗户传感器（window shutter sensor）的支持（",(0,l.jsx)(r.a,{href:"https://github.com/BastianPoe",rel:"noopener noreferrer",target:"_blank",children:"@BastianPoe"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["模拟调制解调器来电显示支持（",(0,l.jsx)(r.a,{href:"https://github.com/vroomfonde1",rel:"noopener noreferrer",target:"_blank",children:"@vroomfonde1"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["[sensor.dnsip] 新传感器：DNS IP（",(0,l.jsx)(r.a,{href:"https://github.com/danielperna84",rel:"noopener noreferrer",target:"_blank",children:"@danielperna84"}),"）"]}),`
`,(0,l.jsx)(r.li,{children:"更新 Yeelight Sunflower 灯光平台的库版本（修复 0.0.7 的打包问题）（@lindsaymarkwawrd）"}),`
`,(0,l.jsxs)(r.li,{children:["通过附加设备 ID 防止 Vera 设备名称重复（",(0,l.jsx)(r.a,{href:"https://github.com/arjenfvellinga",rel:"noopener noreferrer",target:"_blank",children:"@arjenfvellinga"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["为 MH-Z19 CO2 传感器添加温度支持。（",(0,l.jsx)(r.a,{href:"https://github.com/andrey-git",rel:"noopener noreferrer",target:"_blank",children:"@andrey-git"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["提高 history_stats 精度（",(0,l.jsx)(r.a,{href:"https://github.com/bokub",rel:"noopener noreferrer",target:"_blank",children:"@bokub"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["更新 pyitachip2ir（",(0,l.jsx)(r.a,{href:"https://github.com/alanfischer",rel:"noopener noreferrer",target:"_blank",children:"@alanfischer"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["Influx 修复（",(0,l.jsx)(r.a,{href:"https://github.com/open-homeautomation",rel:"noopener noreferrer",target:"_blank",children:"@open-homeautomation"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复 toggle 和 media_play_pause 的 post async（",(0,l.jsx)(r.a,{href:"https://github.com/armills",rel:"noopener noreferrer",target:"_blank",children:"@armills"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["将日历设置迁移到异步。（",(0,l.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["Frontier silicon（",(0,l.jsx)(r.a,{href:"https://github.com/zhelev",rel:"noopener noreferrer",target:"_blank",children:"@zhelev"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["Bootstrap / 组件异步设置（",(0,l.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"}),"）"]}),`
`,(0,l.jsx)(r.li,{children:"将 kpH 和 mpH 转换为 kph 和 mph（[@ericgingras]）"}),`
`,(0,l.jsxs)(r.li,{children:["将 netdisco 回滚到 0.8.2 以解决 #6165（",(0,l.jsx)(r.a,{href:"https://github.com/deftdawg",rel:"noopener noreferrer",target:"_blank",children:"@deftdawg"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["加载 yaml 时记录错误（",(0,l.jsx)(r.a,{href:"https://github.com/kellerza",rel:"noopener noreferrer",target:"_blank",children:"@kellerza"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["Bootstrap 微调测试（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["Telegram webhooks 新文本事件（",(0,l.jsx)(r.a,{href:"https://github.com/scipioni",rel:"noopener noreferrer",target:"_blank",children:"@scipioni"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["清理 component track_point_in_utc_time 的使用（",(0,l.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["发现修复（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["针对 3.6-dev 进行测试（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["Bugfix Zigbee / 从 eventbus 迁移到 dispatcher（",(0,l.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["将 netdisco 升级到 0.9.1（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["sensor.dovado：在 update 中计算状态（",(0,l.jsx)(r.a,{href:"https://github.com/molobrakos",rel:"noopener noreferrer",target:"_blank",children:"@molobrakos"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复 mysensors 回调竞态（",(0,l.jsx)(r.a,{href:"https://github.com/MartinHjelmare",rel:"noopener noreferrer",target:"_blank",children:"@MartinHjelmare"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["将 TwitterAPI 升级到 2.4.5（",(0,l.jsx)(r.a,{href:"https://github.com/fabaff",rel:"noopener noreferrer",target:"_blank",children:"@fabaff"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["将 py-cpuinfo 升级到 0.2.6（",(0,l.jsx)(r.a,{href:"https://github.com/fabaff",rel:"noopener noreferrer",target:"_blank",children:"@fabaff"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["模板传感器更改流程 / 添加恢复（",(0,l.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["Zwave 优化 value_added（",(0,l.jsx)(r.a,{href:"https://github.com/andrey-git",rel:"noopener noreferrer",target:"_blank",children:"@andrey-git"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["更新 Vagrant provision.sh（",(0,l.jsx)(r.a,{href:"https://github.com/shaftoe",rel:"noopener noreferrer",target:"_blank",children:"@shaftoe"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["更新 Adafruit_Python_DHT 以支持新的 Raspberry 内核（",(0,l.jsx)(r.a,{href:"https://github.com/masarliev",rel:"noopener noreferrer",target:"_blank",children:"@masarliev"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["当未设置 userdevicename 时，使用旧的序列号逻辑为名称添加回退（",(0,l.jsx)(r.a,{href:"https://github.com/reedriley",rel:"noopener noreferrer",target:"_blank",children:"@reedriley"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["改进 Honeywell US 气候组件（",(0,l.jsx)(r.a,{href:"https://github.com/titilambert",rel:"noopener noreferrer",target:"_blank",children:"@titilambert"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["模板二进制传感器更改流程 / 添加恢复（",(0,l.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["额外支持 ecobee 保持模式（hold mode）（",(0,l.jsx)(r.a,{href:"https://github.com/Duoxilian",rel:"noopener noreferrer",target:"_blank",children:"@Duoxilian"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["更新将 XY 转换为 RGB 的公式（",(0,l.jsx)(r.a,{href:"https://github.com/dramamoose",rel:"noopener noreferrer",target:"_blank",children:"@dramamoose"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["为测试实例使用动态端口（",(0,l.jsx)(r.a,{href:"https://github.com/armills",rel:"noopener noreferrer",target:"_blank",children:"@armills"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["添加对连续执行多个代码的支持（",(0,l.jsx)(r.a,{href:"https://github.com/martinfrancois",rel:"noopener noreferrer",target:"_blank",children:"@martinfrancois"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["在 Apple TV 中使用推送更新（",(0,l.jsx)(r.a,{href:"https://github.com/postlund",rel:"noopener noreferrer",target:"_blank",children:"@postlund"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复开发 Dockerfile 中 sudo 命令未找到的错误（",(0,l.jsx)(r.a,{href:"https://github.com/jawilson",rel:"noopener noreferrer",target:"_blank",children:"@jawilson"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复日历认证文本，并处理没有摘要的日历事件。（",(0,l.jsx)(r.a,{href:"https://github.com/alanfischer",rel:"noopener noreferrer",target:"_blank",children:"@alanfischer"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["将 dispatcher 移出 init。（",(0,l.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["Zwave：添加移除/替换失败节点的服务。（",(0,l.jsx)(r.a,{href:"https://github.com/andrey-git",rel:"noopener noreferrer",target:"_blank",children:"@andrey-git"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["模板开关更改流程 / 添加恢复（",(0,l.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["将 limitlessled 依赖升级到 1.0.5。（",(0,l.jsx)(r.a,{href:"https://github.com/janLo",rel:"noopener noreferrer",target:"_blank",children:"@janLo"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["snmp：将 pysnmp 升级到 4.3.4（",(0,l.jsx)(r.a,{href:"https://github.com/milaq",rel:"noopener noreferrer",target:"_blank",children:"@milaq"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["Bugfix 新的 async_add_devices 函数（",(0,l.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["input_slider 的恢复（",(0,l.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["添加 IPv4 数据收集器（",(0,l.jsx)(r.a,{href:"https://github.com/open-homeautomation",rel:"noopener noreferrer",target:"_blank",children:"@open-homeautomation"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["从 as_timestamp 模板函数返回 None 而不是抛出 ValueException。（",(0,l.jsx)(r.a,{href:"https://github.com/jjmontesl",rel:"noopener noreferrer",target:"_blank",children:"@jjmontesl"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["[recorder] 捕获更多启动错误 #6179（",(0,l.jsx)(r.a,{href:"https://github.com/kellerza",rel:"noopener noreferrer",target:"_blank",children:"@kellerza"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["twilio 组件（",(0,l.jsx)(r.a,{href:"https://github.com/happyleavesaoc",rel:"noopener noreferrer",target:"_blank",children:"@happyleavesaoc"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["添加 Z-Wave 电池电量作为传感器。（",(0,l.jsx)(r.a,{href:"https://github.com/andrey-git",rel:"noopener noreferrer",target:"_blank",children:"@andrey-git"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["OwnTrack 异步（",(0,l.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复 mqtt 可能订阅多个主题的问题（",(0,l.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["将 mqtt 追踪器和 arwn 传感器迁移到异步 / 清理 owntrack（",(0,l.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["Z-Wave 防止 I/O 事件循环（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["将 pwaqi 更新到 3.0 以使用公共 API（",(0,l.jsx)(r.a,{href:"https://github.com/valentinalexeev",rel:"noopener noreferrer",target:"_blank",children:"@valentinalexeev"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["将 Hikvision 二进制传感器更新到最新库，移除 pyDispatcher（",(0,l.jsx)(r.a,{href:"https://github.com/mezz64",rel:"noopener noreferrer",target:"_blank",children:"@mezz64"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["不初始化已被发现的组件（",(0,l.jsx)(r.a,{href:"https://github.com/colinodell",rel:"noopener noreferrer",target:"_blank",children:"@colinodell"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["Comed 每小时定价传感器（",(0,l.jsx)(r.a,{href:"https://github.com/joe248",rel:"noopener noreferrer",target:"_blank",children:"@joe248"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["为 Hydroquebec 添加多合同支持（",(0,l.jsx)(r.a,{href:"https://github.com/titilambert",rel:"noopener noreferrer",target:"_blank",children:"@titilambert"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["添加 Zwave 刷新服务（",(0,l.jsx)(r.a,{href:"https://github.com/andrey-git",rel:"noopener noreferrer",target:"_blank",children:"@andrey-git"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["为通用恒温器添加 keep-alive 功能（",(0,l.jsx)(r.a,{href:"https://github.com/aronsky",rel:"noopener noreferrer",target:"_blank",children:"@aronsky"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复德语版 Windows 10 的 wake_on_lan（#6397）（",(0,l.jsx)(r.a,{href:"https://github.com/siebert",rel:"noopener noreferrer",target:"_blank",children:"@siebert"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["flux led 库（",(0,l.jsx)(r.a,{href:"https://github.com/danielhiversen",rel:"noopener noreferrer",target:"_blank",children:"@danielhiversen"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["清理异步处理（",(0,l.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["自动化实体的恢复（",(0,l.jsx)(r.a,{href:"https://github.com/kellerza",rel:"noopener noreferrer",target:"_blank",children:"@kellerza"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复无互联网的测试（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["防止 apns 中更多 I/O（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["device_tracker 平台上的恢复流程（",(0,l.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["switch.tplink：捕获来自 pyHS100 的异常，以避免在插座不可用时刷屏日志（",(0,l.jsx)(r.a,{href:"https://github.com/rytilahti",rel:"noopener noreferrer",target:"_blank",children:"@rytilahti"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["添加支持 Ring.com 设备的传感器（",(0,l.jsx)(r.a,{href:"https://github.com/tchellomello",rel:"noopener noreferrer",target:"_blank",children:"@tchellomello"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["将 bootstrap 拆分为 bs + setup（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["微调 recorder/restore_state（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复 ip bans.yaml 不必要的警告（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["更好的 restore_state 警告（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["在打开 LIFX 灯泡之前设置新颜色（",(0,l.jsx)(r.a,{href:"https://github.com/amelchio",rel:"noopener noreferrer",target:"_blank",children:"@amelchio"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["不在摄像头 URL 中记录用户名和密码（",(0,l.jsx)(r.a,{href:"https://github.com/ishults",rel:"noopener noreferrer",target:"_blank",children:"@ishults"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["在 IMAP 未读计数中忽略已删除的邮件（#6394）（",(0,l.jsx)(r.a,{href:"https://github.com/amelchio",rel:"noopener noreferrer",target:"_blank",children:"@amelchio"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["将 zwave 更新延迟 100ms 以进行分组。（",(0,l.jsx)(r.a,{href:"https://github.com/andrey-git",rel:"noopener noreferrer",target:"_blank",children:"@andrey-git"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["将 _scheduled_update 重命名为 _update_scheduled（",(0,l.jsx)(r.a,{href:"https://github.com/andrey-git",rel:"noopener noreferrer",target:"_blank",children:"@andrey-git"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:['回退"为测试使用动态端口分配"（',(0,l.jsx)(r.a,{href:"https://github.com/armills",rel:"noopener noreferrer",target:"_blank",children:"@armills"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复 Tado device_tracker 在移动设备启用了地理围栏（geofencing）但当前位置未知时的异常。（",(0,l.jsx)(r.a,{href:"https://github.com/jmvermeulen",rel:"noopener noreferrer",target:"_blank",children:"@jmvermeulen"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["添加 Z-Wave 变通方法以在更新时进行完整刷新（",(0,l.jsx)(r.a,{href:"https://github.com/andrey-git",rel:"noopener noreferrer",target:"_blank",children:"@andrey-git"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["当端口匹配 mqtts 时使用捆绑的证书（",(0,l.jsx)(r.a,{href:"https://github.com/dennisdegreef",rel:"noopener noreferrer",target:"_blank",children:"@dennisdegreef"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["Bugfix samsungtv 发现（",(0,l.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["为 Ring 传感器添加单元测试（",(0,l.jsx)(r.a,{href:"https://github.com/tchellomello",rel:"noopener noreferrer",target:"_blank",children:"@tchellomello"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["缩短 recorder 连接初始化（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["KWB Easyfire 支持（",(0,l.jsx)(r.a,{href:"https://github.com/bimbar",rel:"noopener noreferrer",target:"_blank",children:"@bimbar"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["提升支持库的版本号（",(0,l.jsx)(r.a,{href:"https://github.com/bazwilliams",rel:"noopener noreferrer",target:"_blank",children:"@bazwilliams"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["在 webostv 通知中发送 logo（",(0,l.jsx)(r.a,{href:"https://github.com/andersonshatch",rel:"noopener noreferrer",target:"_blank",children:"@andersonshatch"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["将 netdisco 升级到 0.9.2（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["允许针对 uvloop 进行测试（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复问题（",(0,l.jsx)(r.a,{href:"https://github.com/appzer",rel:"noopener noreferrer",target:"_blank",children:"@appzer"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["移除连接状态。（",(0,l.jsx)(r.a,{href:"https://github.com/aequitas",rel:"noopener noreferrer",target:"_blank",children:"@aequitas"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["支持 Blink 摄像头系统（",(0,l.jsx)(r.a,{href:"https://github.com/fronzbot",rel:"noopener noreferrer",target:"_blank",children:"@fronzbot"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["为缓慢的平台/组件添加警告（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复 Linux 上的 wake_on_lan ping。（",(0,l.jsx)(r.a,{href:"https://github.com/siebert",rel:"noopener noreferrer",target:"_blank",children:"@siebert"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["添加移除服务支持 / 重新加载脚本支持（",(0,l.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["扩展 MQTT 灯光（",(0,l.jsx)(r.a,{href:"https://github.com/robbiet480",rel:"noopener noreferrer",target:"_blank",children:"@robbiet480"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["允许为 Pi-Hole 传感器配置条件（",(0,l.jsx)(r.a,{href:"https://github.com/colinodell",rel:"noopener noreferrer",target:"_blank",children:"@colinodell"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["改进 iCloud 双因素认证（2FA）支持。（",(0,l.jsx)(r.a,{href:"https://github.com/reedriley",rel:"noopener noreferrer",target:"_blank",children:"@reedriley"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["更新 pymyq 依赖（",(0,l.jsx)(r.a,{href:"https://github.com/arraylabs",rel:"noopener noreferrer",target:"_blank",children:"@arraylabs"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["不再总是假定 manufacturername 存在（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["添加 Z-Wave 灯光测试的第一版（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["Bugfix mqtt socket 内存错误（",(0,l.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["提高灯光过渡的上限（",(0,l.jsx)(r.a,{href:"https://github.com/amelchio",rel:"noopener noreferrer",target:"_blank",children:"@amelchio"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["Bugfix Android 摄像头自动发现设置（",(0,l.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["更新到 Pyunifi 2.0（",(0,l.jsx)(r.a,{href:"https://github.com/finish06",rel:"noopener noreferrer",target:"_blank",children:"@finish06"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["Insteon 库（",(0,l.jsx)(r.a,{href:"https://github.com/craigjmidwinter",rel:"noopener noreferrer",target:"_blank",children:"@craigjmidwinter"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["Bugfix rpi_rf 清理（",(0,l.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["Android 网络摄像头更好的错误处理 / 升级库到 0.4（",(0,l.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"}),"）"]}),`
`]})]})}function s(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...t.R(),...e.components};return r?(0,l.jsx)(r,{...e,children:(0,l.jsx)(i,{...e})}):i(e)}s.__RSPRESS_PAGE_META={},s.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2017-03-11-repurpose-any-android-phone-as-ip-camera.md"]={toc:[{id:"z-wave-现在是线程安全的",text:"Z-Wave 现在是线程安全的",depth:2},{id:"关于-039-中-mqtt-内存溢出错误的更新",text:"关于 0.39 中 MQTT 内存溢出错误的更新",depth:2},{id:"把任何-android-手机变成-ip-摄像头",text:"把任何 Android 手机变成 IP 摄像头",depth:2},{id:"其他亮点",text:"其他亮点",depth:2},{id:"不向后兼容的变更",text:"不向后兼容的变更",depth:2},{id:"如果您需要帮助",text:"如果您需要帮助...",depth:3},{id:"报告问题",text:"报告问题",depth:3},{id:"0401-版本---3-月-16-日",text:"0.40.1 版本 - 3 月 16 日",depth:3},{id:"0402-版本---3-月-22-日",text:"0.40.2 版本 - 3 月 22 日",depth:3},{id:"所有变更",text:"所有变更",depth:2}],title:"Home Assistant 0.40：把任何 Android 手机变成 IP 网络摄像头",headingTitle:"Home Assistant 0.40：把任何 Android 手机变成 IP 网络摄像头",frontmatter:{title:"Home Assistant 0.40：把任何 Android 手机变成 IP 网络摄像头",description:"启动性能大幅提升，并为 MQTT、Z-Wave 修复了大量 bug。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"启动性能大幅提升，并为 MQTT、Z-Wave 修复了大量 bug。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},n.d(r,{},{default:s})}}]);