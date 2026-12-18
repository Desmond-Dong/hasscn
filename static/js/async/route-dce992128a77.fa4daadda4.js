"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["v"],{VpZ(e,s,r){r.N(s);var i=r.r("X1"),t=r.r("l");function a(e){let s={a:"a",blockquote:"blockquote",code:"code",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",script:"script",span:"span",ul:"ul",...t.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"社区亮点第三期",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#社区亮点第三期",children:"#"}),"社区亮点：第三期"]}),`
`,(0,i.jsx)(s.p,{children:"是我们改版后的社区亮点第三期的时间了。这次又有很多非常棒的内容。"}),`
`,(0,i.jsx)(s.p,{children:"这次由我（Paulus）负责撰写社区亮点。原因是本期的主要内容涉及 Frenck 自己的作品，让他来宣传自己在改版 Visual Studio Code 附加组件上那出色、精彩、美妙、启发性十足的工作，他觉得很别扭。"}),`
`,(0,i.jsxs)(s.h2,{id:"visual-studio-code-附加组件更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#visual-studio-code-附加组件更新",children:"#"}),"Visual Studio Code 附加组件更新"]}),`
`,(0,i.jsx)(s.p,{children:"Visual Studio Code 是 Microsoft 推出的一款免费文本编辑器，可以在浏览器中运行。它让管理你的配置变得非常容易。"}),`
`,(0,i.jsx)(s.p,{children:"该附加组件以前仅适用于 Intel NUC 等 x64 设备。通过这次更新，它现在也可用于 ARM64 设备，包括 Raspberry Pi 3 和 4（64 位版本）。"}),`
`,(0,i.jsx)(s.p,{children:"它预装了编辑 Home Assistant 相关文件所需的所有扩展："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"https://marketplace.visualstudio.com/items?itemName=keesschollaart.vscode-home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Config Helper"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"https://marketplace.visualstudio.com/items?itemName=ESPHome.esphome-vscode",rel:"noopener noreferrer",target:"_blank",children:"ESPHome VSCode"})}),`
`,(0,i.jsx)(s.li,{children:"YAML 检查器"}),`
`,(0,i.jsx)(s.li,{children:"Material Design Icons 支持"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"如果这是你第一次听说 Home Assistant Config Helper，它简直是天才之作。它会在 VS Code 与你的 Home Assistant 实例之间建立实时连接，从而在编辑配置时提供自动补全建议。这一切都已预先配置好，在 VS Code 附加组件中开箱即用。"}),`
`,(0,i.jsx)(s.p,{children:"要安装该附加组件，请在附加组件商店中搜索 Visual Studio Code。"}),`
`,(0,i.jsx)(s.img,{src:"/home-assistant/images/blog/2020-02-19-community-highlights/vscode.png",alt:"Screenshot of Visual Studio Code.",style:{border:"0",boxShadow:"none"}}),`
`,(0,i.jsxs)(s.h2,{id:"vs-code-附加组件第二部分",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#vs-code-附加组件第二部分",children:"#"}),"VS Code 附加组件第二部分"]}),`
`,(0,i.jsx)(s.p,{children:"但这个附加组件里还有更多内容！Home Assistant 包含一个附加组件服务注册表，附加组件可以通过它将自己的服务提供给其他附加组件使用，而无需任何配置。VS Code 附加组件利用这一功能提供了内置终端，其中预配置了连接 MariaDB 附加组件和 MQTT 附加组件的工具。"}),`
`,(0,i.jsx)(s.p,{children:"要试用它，请打开 VS Code，点击左上角的菜单按钮 -> 视图 -> 终端。"}),`
`,(0,i.jsxs)(s.h3,{id:"mqtt-命令行",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mqtt-命令行",children:"#"}),"MQTT 命令行"]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsxs)(s.em,{children:["这需要安装 Mosquitto 附加组件以及一个 MQTT 传感器（",(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/integrations/sensor.mqtt",rel:"noopener noreferrer",target:"_blank",children:"说明"}),"）。"]})}),`
`,(0,i.jsx)(s.p,{children:"向 MQTT 主题发布消息："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(s.code,{children:(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"mosquitto_pub"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -t"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" home/bedroom/temperature"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -m"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 23"})]})})})}),`
`,(0,i.jsx)(s.p,{children:"或者监视所有经过你的 MQTT 代理的消息："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(s.code,{children:(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"mosquitto_sub"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -t"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\#"})]})})})}),`
`,(0,i.jsxs)(s.h3,{id:"sql-命令行",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sql-命令行",children:"#"}),"SQL 命令行"]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsxs)(s.em,{children:["这需要安装 MariaDB 附加组件，并将 recorder 配置为使用它（",(0,i.jsx)(s.a,{href:"https://github.com/home-assistant/hassio-addons/tree/master/mariadb",rel:"noopener noreferrer",target:"_blank",children:"说明"}),"）。"]})}),`
`,(0,i.jsx)(s.p,{children:"查询可用的表："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(s.code,{children:(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"mysql"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -D"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" homeassistant"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -e"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "SELECT entity_id, state, last_updated FROM states LIMIT 0, 10"'})]})})})}),`
`,(0,i.jsxs)(s.h2,{id:"测试版时间",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#测试版时间",children:"#"}),"测试版时间！"]}),`
`,(0,i.jsxs)(s.p,{children:["今天我们发布了 Home Assistant Core 0.106 的第一个测试版。它包含了许多出色的功能。想先睹为快即将推出的内容，请查看",(0,i.jsx)(s.a,{href:"/home-assistant/blog/2020-02-26-release-106/index.html",children:"测试版发布说明"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"我个人最兴奋的是扩展后的安全模式。它将保证前端始终能够加载，无论你的配置损坏到什么程度。"}),`
`,(0,i.jsxs)(s.h2,{id:"导航箭头",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#导航箭头",children:"#"}),"导航箭头"]}),`
`,(0,i.jsx)(s.p,{children:"在 Reddit 上，用户 /u/Jenova70 展示了一个超级炫酷的导航箭头，用于显示他每天通勤路上的交通状况。非常炫酷！说明可以在评论中找到。"}),`
`,(0,i.jsxs)(s.blockquote,{className:"reddit-card","data-card-created":"1582092743",children:[(0,i.jsx)(s.a,{href:"https://www.reddit.com/r/homeassistant/comments/f27dtk/i_built_a_physical_navigation_arrow_that_is/",rel:"noopener noreferrer",target:"_blank",children:'I built a physical "navigation arrow" that is changing color based on the estimated time of arrival at work (Waze commute data :) )'})," from ",(0,i.jsx)(s.a,{href:"http://www.reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"r/homeassistant"})]}),`
`,(0,i.jsx)(s.script,{async:!0,src:"/home-assistant//embed.redditmedia.com/widgets/platform.js",charSet:"UTF-8"}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.em,{children:"感谢 Jean-Loïc Pouffier 和 cogneato 提供本条内容！👍"})}),`
`,(0,i.jsxs)(s.h2,{id:"有下一期的建议吗",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#有下一期的建议吗",children:"#"}),"有下一期的建议吗？"]}),`
`,(0,i.jsx)(s.p,{children:"你是否见过（或制作过）使用 Home Assistant 实现的精彩、有趣、独特、惊艳、鼓舞人心、不寻常或搞笑的作品？"}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/suggest-community-highlight",rel:"noopener noreferrer",target:"_blank",children:"点击这里向我们发送你的社区亮点建议"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"另外，别忘了通过社交媒体与我们分享你的作品："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["在 Twitter 上分享！记得提及 ",(0,i.jsx)(s.a,{href:"https://www.twitter.com/home_assistant",rel:"noopener noreferrer",target:"_blank",children:"@home_assistant"})]}),`
`,(0,i.jsxs)(s.li,{children:["在我们的 ",(0,i.jsx)(s.a,{href:"https://www.facebook.com/groups/HomeAssistant/",rel:"noopener noreferrer",target:"_blank",children:"Facebook 群组"}),"上分享"]}),`
`,(0,i.jsxs)(s.li,{children:["发布到我们的 ",(0,i.jsx)(s.a,{href:"https://www.reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"subreddit"})]}),`
`,(0,i.jsxs)(s.li,{children:["在 Instagram 上标记 ",(0,i.jsx)(s.a,{href:"https://www.instagram.com/homeassistant/",rel:"noopener noreferrer",target:"_blank",children:"@homeassistant"})]}),`
`,(0,i.jsxs)(s.li,{children:["或者通过聊天，在 Discord 的 ",(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/join-chat",rel:"noopener noreferrer",target:"_blank",children:"#lounge"})," 给我们留言"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"下期再见！"})]})}function n(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(a,{...e})}):a(e)}n.__RSPRESS_PAGE_META={},n.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2020-02-19-community-highlights.md"]={toc:[{id:"visual-studio-code-附加组件更新",text:"Visual Studio Code 附加组件更新",depth:2},{id:"vs-code-附加组件第二部分",text:"VS Code 附加组件第二部分",depth:2},{id:"mqtt-命令行",text:"MQTT 命令行",depth:3},{id:"sql-命令行",text:"SQL 命令行",depth:3},{id:"测试版时间",text:"测试版时间！",depth:2},{id:"导航箭头",text:"导航箭头",depth:2},{id:"有下一期的建议吗",text:"有下一期的建议吗？",depth:2}],title:"社区亮点：第三期",headingTitle:"社区亮点：第三期",frontmatter:{title:"社区亮点：第三期",description:"VS Code 附加组件、beta、流量指示器 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"VS Code 附加组件、beta、流量指示器 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},r.d(s,{},{default:n})}}]);