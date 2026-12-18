"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["r2"],{ql(e,r,n){n.N(r);var t=n.r("X1"),s=n.r("l"),i=n.r("A");function h(e){let r={a:"a",code:"code",details:"details",div:"div",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li","lite-youtube":"lite-youtube",p:"p",strong:"strong",summary:"summary",ul:"ul",...s.R(),...e.components},n=r["lite-youtube"];return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(r.h1,{id:"20268-approachable-by-design",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#20268-approachable-by-design",children:"#"}),"2026.8: Approachable by design"]}),`
`,(0,t.jsx)(r.p,{children:(0,t.jsx)(n,{videoid:"Pu7JLCxZmaI",videotitle:"Home Assistant 2026.8 Release Party"})}),`
`,(0,t.jsx)(i.P,{type:"tip",title:"Tip",children:(0,t.jsxs)(r.p,{children:[`
别忘了参加 2026 年 8 月 5 日 20:00 GMT / 12:00 PT / 21:00 CET 在 YouTube 上举行的`,(0,t.jsx)(r.a,{href:"https://www.youtube.com/watch?v=Pu7JLCxZmaI",rel:"noopener noreferrer",target:"_blank",children:"版本发布派对直播"}),"！"]})}),`
`,(0,t.jsx)(i.P,{type:"tip",title:"Tip",children:(0,t.jsxs)(r.p,{children:[`
`,(0,t.jsx)(r.a,{href:"https://youtube.com/live/aK2HMY9-Tzo",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(r.img,{src:"/home-assistant/images/blog/2026-08/ESPH-2607-starterkit-livestream-thumbnail.png",alt:"ESPHome Starter Kit launch party livestream on August 12",className:"no-shadow",style:{float:"right",width:"40%",maxWidth:"340px",margin:"0 0 8px 16px"}})}),`
下周还有更多值得期待的内容：`,(0,t.jsx)(r.strong,{children:"ESPHome Starter Kit"})," 即将发布，诚邀您参加官方发布会！🚀 8 月 12 日 21:00 CEST，欢迎在 ",(0,t.jsx)(r.a,{href:"https://youtube.com/live/aK2HMY9-Tzo",rel:"noopener noreferrer",target:"_blank",children:"ESPHome YouTube 频道"}),"与 ESPHome 团队及其合作伙伴 Apollo Automation 相聚。一些熟悉的面孔也会前来共同庆祝发布：Smart Home Solver 的 ",(0,t.jsx)(r.a,{href:"https://www.youtube.com/c/SmartHomeSolver",rel:"noopener noreferrer",target:"_blank",children:"Reed"}),"、Simon Says Home Assistant 的 ",(0,t.jsx)(r.a,{href:"https://www.youtube.com/@simonsayshomeassistant",rel:"noopener noreferrer",target:"_blank",children:"Simon"}),"，以及 HomeTech.fm 的 ",(0,t.jsx)(r.a,{href:"https://www.hometech.fm/",rel:"noopener noreferrer",target:"_blank",children:"Gavin"}),"。"]})}),`
`,(0,t.jsx)(r.p,{children:"Home Assistant 2026.8！🎉"}),`
`,(0,t.jsxs)(r.p,{children:["大家好，我是 Open Home Foundation 的技术项目经理 ",(0,t.jsx)(r.a,{href:"https://github.com/abb848",rel:"noopener noreferrer",target:"_blank",children:"Ashley"}),"。趁着 ",(0,t.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"Frenck"})," 休一个当之无愧的假期，这次由我和 ",(0,t.jsx)(r.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"Bram"})," 搭档来处理各项事务。"]}),`
`,(0,t.jsx)(r.p,{children:"过去几周我们做了大量工作，很高兴能在本次版本中与大家分享其中的一部分！"}),`
`,(0,t.jsx)(r.p,{children:"如果说有什么主线贯穿了整个版本，那就是我们一直关注的方向：让 Home Assistant 成为无需技术背景也能使用的产品。本次版本正是沿着这条道路迈出的又一步。"}),`
`,(0,t.jsx)(r.p,{children:"祝您使用愉快！"}),`
`,(0,t.jsx)(r.p,{children:"- Ashley"}),`
`,`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#making-home-assistant-more-approachable",children:"让 Home Assistant 更平易近人"})}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"#the-same-home-assistant-minus-the-magic-number",children:"同样的 Home Assistant，去掉那个神奇的数字"}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#your-current-setup-keeps-working",children:"您现有的设置不受影响"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#want-to-change-the-port-weve-got-you-covered",children:"想更改端口？我们为您准备好了"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#what-this-means-for-yaml",children:"这对 YAML 意味着什么"})}),`
`]}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"#less-advanced-more-approachable",children:'少一些"高级"，多一些平易近人'}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#describing-the-feature-not-the-user",children:"描述功能本身，而非使用者"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#just-tools-no-developer-required",children:"就叫工具，无需开发者身份"})}),`
`]}),`
`]}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#home-assistant-link-now-easier-to-explore",children:"Home Assistant Link，探索更轻松"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#your-entity-ids-your-choice",children:"您的实体 ID，由您做主"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#a-cleaner-way-to-handle-your-devices",children:"更整洁的设备管理方式"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#we-cant-stop-adding-triggers-and-conditions",children:"我们停不下来，又加了触发器和条件"})}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"#integrations",children:"集成"}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#new-integrations",children:"新增集成"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#noteworthy-improvements-to-existing-integrations",children:"现有集成的显著改进"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#integration-quality-scale-achievements",children:"集成质量等级成就"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#now-available-to-set-up-from-the-ui",children:"现已支持从 UI 设置"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#farewell-to-the-following",children:"告别以下集成"})}),`
`]}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"#other-noteworthy-changes",children:"其他值得关注的变更"}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#tell-us-how-setup-went",children:"告诉我们设置过程是否顺利"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#a-roomier-template-editor",children:"更宽敞的模板编辑器"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#taps-that-land-where-you-mean-them",children:"点击落点，如你所愿"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#a-combined-battery-level-you-can-trust",children:"值得信赖的合并电量"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#search-your-media",children:"搜索您的媒体"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#find-your-favorite-cards-faster",children:"更快找到您喜欢的卡片"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#z-wave-lock-credentials-properly-managed",children:"Z-Wave 门锁凭证，妥善管理"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#and-a-few-more",children:"还有更多"})}),`
`]}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"#patch-releases",children:"补丁版本"}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#202681---august-7",children:"2026.8.1 - 8 月 7 日"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#202682---august-14",children:"2026.8.2 - 8 月 14 日"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#202683---august-21",children:"2026.8.3 - 8 月 21 日"})}),`
`]}),`
`]}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#need-help-join-the-community",children:"需要帮助？加入社区"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#backward-incompatible-changes",children:"向后不兼容的变更"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"#all-changes",children:"所有变更"})}),`
`]}),`
`,(0,t.jsx)(r.p,{children:(0,t.jsxs)(r.em,{children:["非常感谢所有让这个版本得以发布的贡献者！特别感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"})," 和 ",(0,t.jsx)(r.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"@bramkragten"})," 帮助撰写了本版本的发布说明。也感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/piitaya",rel:"noopener noreferrer",target:"_blank",children:"@piitaya"}),"、",(0,t.jsx)(r.a,{href:"https://github.com/RaHehl",rel:"noopener noreferrer",target:"_blank",children:"@RaHehl"})," 和 ",(0,t.jsx)(r.a,{href:"https://github.com/farmio",rel:"noopener noreferrer",target:"_blank",children:"@farmio"})," 为完善其内容付出的努力。多亏了他们，这些发布说明才如此出色。❤️"]})}),`
`,(0,t.jsxs)(r.h2,{id:"让-home-assistant-更平易近人",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#让-home-assistant-更平易近人",children:"#"}),"让 Home Assistant 更平易近人"]}),`
`,(0,t.jsxs)(r.p,{children:["我们对 Home Assistant 最重视的方向之一，就是让它更容易上手和使用，同时不牺牲功能。这是我们长期努力的目标，也贯穿了我们今年的",(0,t.jsx)(r.a,{href:"https://github.com/OpenHomeFoundation/roadmap",rel:"noopener noreferrer",target:"_blank",children:"路线图"}),"和",(0,t.jsx)(r.a,{href:"https://github.com/OpenHomeFoundation/goals",rel:"noopener noreferrer",target:"_blank",children:"目标"}),"。不过这无法一蹴而就，所以我们会持续倾听您的反馈，确保解决的是真正给您造成困扰的问题。如果您有什么希望看到的功能，欢迎提出宝贵意见。每一条评论都有助于塑造未来的方向。"]}),`
`,(0,t.jsx)(r.p,{children:"本次版本汇集了其中一部分工作。它也许永远无法真正完成，但这没关系，因为这是我们珍视的信念：无论技术水平如何，能够使用 Home Assistant 的人越多越好。"}),`
`,(0,t.jsxs)(r.h2,{id:"同样的-home-assistant去掉那个神奇的数字",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#同样的-home-assistant去掉那个神奇的数字",children:"#"}),"同样的 Home Assistant，去掉那个神奇的数字"]}),`
`,(0,t.jsxs)(r.p,{children:["有没有想过，为什么自己家的地址末尾会带一个随机的数字？我们也有同样的疑问。多年来，访问 Home Assistant 都意味着要记住在地址后面加上 ",(0,t.jsx)(r.code,{children:":8123"}),"，这是一个人人都不得不学的技术小知识。本次版本开始纠正这一点。"]}),`
`,(0,t.jsx)(r.p,{children:'"Home Assistant Operating System" "Home Assistant OS" 的新安装现在默认使用普通的网址，末尾无需再加任何数字。您访问自己的家，就像访问任何网站一样。无需额外记忆，无需额外输入。'}),`
`,(0,t.jsxs)(r.h3,{id:"您现有的设置不受影响",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#您现有的设置不受影响",children:"#"}),"您现有的设置不受影响"]}),`
`,(0,t.jsx)(r.p,{children:"如果您已经在运行 Home Assistant，一切都不会改变，您也无需做任何事情。这只影响 Home Assistant OS 的新安装。您现有的安装完全不变，继续使用它一直使用的端口，并像以前一样正常工作。如果现在一切正常，最简单的做法就是保持原样。"}),`
`,(0,t.jsxs)(r.h3,{id:"想更改端口我们为您准备好了",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#想更改端口我们为您准备好了",children:"#"}),"想更改端口？我们为您准备好了"]}),`
`,(0,t.jsx)(r.p,{children:"您不必更改任何东西，但如果您想要更简洁的地址，或者出于其他原因需要更改端口，现在可以直接在界面中自行操作。同一界面还提供了一些其他选项，例如选择 Home Assistant 监听哪个网络连接，以及为有需要的设置配置受信任的代理。"}),`
`,(0,t.jsx)(r.img,{src:"/home-assistant/images/blog/2026-08/web-server-settings.png",alt:"Screenshot of the web server settings in the Home Assistant interface, showing options for the port, the network connection to listen on, and trusted proxies.",className:"no-shadow"}),`
`,(0,t.jsx)(r.p,{children:"更改像家所在端口这样基础的东西可能会让人紧张，所以我们让它很难陷入困境。当您更改 Web 服务器设置时，Home Assistant 会应用新配置，然后等待您确认一切仍然正常。如果您在五分钟内没有确认，它会假定出了问题，恢复您之前的设置并重启。而如果新设置根本无法应用，它会立即回退。所以即使您因设置错误把自己锁在外面，也无需做任何事情：等几分钟，Home Assistant 就会把您带回原来的状态。"}),`
`,(0,t.jsx)(i.P,{type:"note",title:"Note",children:(0,t.jsx)(r.p,{children:`
有一点需要记住：任何使用旧地址访问 Home Assistant 的内容可能都需要更新以匹配新端口，例如您的书签，或您已连接的其他服务和工具，包括移动应用。如果您的设置目前运行正常，那正是保持原样的好理由。`})}),`
`,(0,t.jsx)(r.img,{src:"/home-assistant/images/blog/2026-08/web-server-revert.png",alt:"Screenshot of the confirmation prompt shown after changing the web server settings, asking you to confirm everything still works before the new settings are kept.",className:"no-shadow"}),`
`,(0,t.jsxs)(r.h3,{id:"这对-yaml-意味着什么",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#这对-yaml-意味着什么",children:"#"}),"这对 YAML 意味着什么"]}),`
`,(0,t.jsxs)(r.p,{children:["如果您目前在 YAML 中设置 Web 服务器，则无需更改任何内容。更新后首次启动 Home Assistant 时，您的设置会自动迁移到界面中，之后您就在那里管理它们。您可能还会看到一条",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/repairs/index.html",children:"修复"}),"提示，只是告知您设置已被导入；如果您愿意，它可以引导您清理旧的 YAML，但无论如何都不会出问题。"]}),`
`,(0,t.jsxs)(r.h2,{id:"少一些高级多一些平易近人",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#少一些高级多一些平易近人",children:"#"}),'少一些"高级"，多一些平易近人']}),`
`,(0,t.jsx)(r.p,{children:'在 Home Assistant 周围经常出现一个词：高级。但它究竟是什么意思，又是谁来决定什么算高级、什么不算？太多时候，它是一个悄悄告诉人们"这个功能不适合你"的标签。我们希望 Home Assistant 对每个人都平易近人，所以本次版本移除了一些这样的措辞。'}),`
`,(0,t.jsxs)(r.h3,{id:"描述功能本身而非使用者",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述功能本身而非使用者",children:"#"}),"描述功能本身，而非使用者"]}),`
`,(0,t.jsxs)(r.p,{children:["最直接的切入点就是措辞本身。",(0,t.jsx)(r.em,{children:"高级"})," 和 ",(0,t.jsx)(r.em,{children:"专家"})," 之类的标签散布在 Home Assistant 的各处。这样的词汇可能令人气馁：它们暗示某个功能不适合您，让您不敢尝试，即使它其实非常容易上手。本次版本在整个应用、其文档以及配套应用中，在大约 43 处移除了这类措辞。这些功能本身都没有改变。现在的措辞不再评判您的技能水平，而是简单地描述每个功能的作用。"]}),`
`,(0,t.jsx)(r.p,{children:"非常感谢所有帮助梳理和清理这些内容的人！👏"}),`
`,(0,t.jsxs)(r.h3,{id:"就叫工具无需开发者身份",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#就叫工具无需开发者身份",children:"#"}),"就叫工具，无需开发者身份"]}),`
`,(0,t.jsxs)(r.p,{children:["本着同样的精神，",(0,t.jsx)(r.strong,{children:"开发者工具"})," 现在就叫做 ",(0,t.jsx)(r.strong,{children:"工具"}),'。它一直是人人都能用得上的地方，无论您是在检查 "device" "devices" 的 状态、测试 模板，还是重新加载设置的一部分，您从来都不需要是开发者才能使用它。更简短的名称符合人们实际使用它的方式，打开时也更亲切一些。']}),`
`,(0,t.jsxs)(r.h2,{id:"home-assistant-link探索更轻松",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-link探索更轻松",children:"#"}),"Home Assistant Link，探索更轻松"]}),`
`,(0,t.jsxs)(r.p,{children:[(0,t.jsx)(r.a,{href:"https://www.nabucasa.com/",rel:"noopener noreferrer",target:"_blank",children:"Nabu Casa"})," 推出的 ",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/cloud/index.html",children:"Home Assistant Link"}),"（前身为 Home Assistant Cloud）是许多人为自己的家添加远程访问、快速且私密的语音、加密的 backups 等功能的方式，同时还能支持这个项目。到目前为止，它提供的所有功能都挤在一个由开关和设置组成的长页面上。本次版本对这个页面进行了彻底的重新设计。"]}),`
`,(0,t.jsx)(r.p,{children:"主页面现在是一个简洁的概览。每个功能（远程访问、备份、语音助手、配套应用等）都有自己的空间，让您可以一目了然地看到自己开启了哪些功能。每个功能的设置移到了各自的页面上，这样既保持了概览的整洁，也让每个功能更容易单独理解。"}),`
`,(0,t.jsx)(r.p,{children:"更大的变化是针对刚入门的用户。现在有一个引导式设置，会一步一步地带您了解 Home Assistant Link，而不是让您在一堆选项中自己摸索。如果时机不合适，您可以推迟，稍后再继续。"}),`
`,(0,t.jsxs)(r.div,{children:[`
  `,(0,t.jsx)(r.img,{src:"/home-assistant/images/blog/2026-08/cloud_page_top.png",alt:"Screenshot of the top of the redesigned Home Assistant Link page, showing the overview with each cloud feature in its own space.",className:"no-shadow",style:{display:"block",margin:"0"}}),`
  `,(0,t.jsx)(r.img,{src:"/home-assistant/images/blog/2026-08/cloud_page_bottom.png",alt:"Screenshot of the lower part of the redesigned Home Assistant Link page, showing more cloud features and their settings.",className:"no-shadow",style:{display:"block",margin:"0"}}),`
`]}),`
`,(0,t.jsxs)(r.p,{children:["非常感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/klejejs",rel:"noopener noreferrer",target:"_blank",children:"@klejejs"})," 完成这次重新设计！"]}),`
`,(0,t.jsxs)(r.h2,{id:"您的实体-id由您做主",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#您的实体-id由您做主",children:"#"}),"您的实体 ID，由您做主"]}),`
`,(0,t.jsxs)(r.p,{children:["每个 设备 和 传感器 背后都有一个实体 ID，例如 ",(0,t.jsx)(r.code,{children:"light.kitchen_ceiling"})," 这样的短名称，您的 自动化、脚本 和仪表盘通过它来引用实体。大多数时候它们会自己打理好。但当您确实想让它们整洁一致时，应该由您来决定它们如何命名。"]}),`
`,(0,t.jsx)(r.p,{children:"之前的一些工作尝试根据设备所属的 区域 自动构建实体 ID。您的反馈告诉我们，这适合一部分人，但并不适合所有人。因此本次版本采取了更灵活的方式，把决定权交给您：您可以自行重命名实体 ID，并控制它的排序方式，让您的 实体 遵循任何对您有意义的命名模式。"}),`
`,(0,t.jsx)(r.img,{src:"/home-assistant/images/blog/2026-08/entity-id-rename.gif",alt:"Screen recording showing how to rename an entity ID and change how it is ordered in the Home Assistant interface.",className:"no-shadow"}),`
`,(0,t.jsxs)(r.p,{children:["感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/arturpragacz",rel:"noopener noreferrer",target:"_blank",children:"@arturpragacz"})," 和 ",(0,t.jsx)(r.a,{href:"https://github.com/piitaya",rel:"noopener noreferrer",target:"_blank",children:"@piitaya"})," 的这项工作。"]}),`
`,(0,t.jsxs)(r.h2,{id:"更整洁的设备管理方式",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更整洁的设备管理方式",children:"#"}),"更整洁的设备管理方式"]}),`
`,(0,t.jsx)(r.p,{children:"Home Assistant 正在改变它在后台跟踪设备的方式。到目前为止，如果同一个物理 设备 通过两个不同的 集成 设置，Home Assistant 会将它们合并为一个设备。这样一来，只能保存一个值的详细信息（例如型号或序列号）就可能发生冲突。从本版本开始，每个集成都保留自己的设备条目，不再合并在一起。"}),`
`,(0,t.jsxs)(r.p,{children:["更新时，任何以这种方式合并的设备都会自动分离，它们的 实体 会由 Home Assistant 移到正确的设备上。大多数人不会察觉到任何变化。在较少见的情况下，如果一台设备通过多个集成设置，您可能会看到它出现两次，每个集成一次，并且 Home Assistant 可能会发出一条",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/repairs/index.html",children:"修复"}),"提示来告知您。"]}),`
`,(0,t.jsx)(r.p,{children:"您无需做任何事情。您的 自动化 和 脚本 会继续正常工作，因为拆分后 Home Assistant 仍会将动作发送到正确的设备。唯一可能需要再看一眼的，是直接通过 ID 指向设备的自动化，或者偶尔出现的不常见设置。如果出现修复提示，照着做即可。"}),`
`,(0,t.jsx)(r.p,{children:"这是我们在未来几个月里要构建的更灵活设备处理方式的 groundwork，所以请把它看作前进路上的一步，而非最终成品。"}),`
`,(0,t.jsxs)(r.p,{children:["如果您构建 custom integration，大多数都完全无需更改。如果您的集成直接处理设备详细信息，",(0,t.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2026/07/21/device-registry-single-config-entry",rel:"noopener noreferrer",target:"_blank",children:"开发者博客"}),"详细介绍了变化所在。不用着急：之前的方式目前仍然有效，您有充足的时间。"]}),`
`,(0,t.jsxs)(r.p,{children:["感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," 的这项工作。"]}),`
`,(0,t.jsxs)(r.h2,{id:"我们停不下来又加了触发器和条件",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我们停不下来又加了触发器和条件",children:"#"}),"我们停不下来，又加了触发器和条件"]}),`
`,(0,t.jsxs)(r.p,{children:["上个版本中，针对特定用途的",(0,t.jsx)(r.a,{href:"/home-assistant/triggers/index.html",children:"触发器"}),"和",(0,t.jsx)(r.a,{href:"/home-assistant/conditions/index.html",children:"条件"}),"成为构建 自动化 更友好的方式：您描述自己关心的时刻，例如_当前门打开时_，而不是从底层的技术部件拼凑出来。本次版本又新增了两个。"]}),`
`,(0,t.jsxs)(r.p,{children:[(0,t.jsx)(r.strong,{children:"振动"}),' 现在有了与触发器匹配的条件。除了在振动开始或停止的瞬间做出反应之外，您还可以在更大的自动化中检查某物是否正在振动，例如，只有当洗衣机真正停止晃动后才发送"洗衣完成"的消息。']}),`
`,(0,t.jsxs)(r.p,{children:[(0,t.jsx)(r.strong,{children:"月亮"})," 新增了一个触发器和匹配的条件。您可以在月亮进入新相位的瞬间启动自动化，或者在更大的自动化中检查当前相位。将它指向满月、新月或任何相位变化，然后让您的家接手后续，无论是氛围灯光、提醒，还是单纯的一点乐趣。🌙"]}),`
`,(0,t.jsxs)(r.p,{children:["谢谢，",(0,t.jsx)(r.a,{href:"https://github.com/nielsrowinbik",rel:"noopener noreferrer",target:"_blank",children:"@nielsrowinbik"}),"！"]}),`
`,(0,t.jsxs)(r.h2,{id:"集成",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成",children:"#"}),"集成"]}),`
`,(0,t.jsx)(r.p,{children:"感谢我们的社区紧跟新的 集成 以及对现有集成的改进！你们都太棒了 🥰"}),`
`,(0,t.jsxs)(r.h3,{id:"新增集成",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#新增集成",children:"#"}),"新增集成"]}),`
`,(0,t.jsx)(r.p,{children:"欢迎本版本中的以下新集成："}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsxs)(r.p,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/dyson_infrared",children:"Dyson Infrared"})}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/elax46",rel:"noopener noreferrer",target:"_blank",children:"@elax46"}),` 添加
通过您已在 Home Assistant 中设置好的任意红外发射器控制您的 Dyson 风扇。由于连接是单向的，Home Assistant 显示的是您发送的最后一条命令，而不是风扇的实时状态。`]}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsxs)(r.p,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/fuelprices_dk",children:"Fuelprices.dk"})}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/MTrab",rel:"noopener noreferrer",target:"_blank",children:"@MTrab"}),` 添加
在 Home Assistant 中跟踪丹麦燃油公司的当前燃油价格。该集成从 `,(0,t.jsx)(r.a,{href:"https://fuelprices.dk",rel:"noopener noreferrer",target:"_blank",children:"Fuelprices.dk"})," 服务获取价格，并为您在加油站选择的每种产品创建一个传感器，让您可以关注价格并围绕它们构建自动化。"]}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsxs)(r.p,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/gatus",children:"Gatus"})}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/TN-1",rel:"noopener noreferrer",target:"_blank",children:"@TN-1"}),` 添加，以 🥈 银级质量发布
将服务的健康状况从您的 `,(0,t.jsx)(r.a,{href:"https://gatus.io",rel:"noopener noreferrer",target:"_blank",children:"Gatus"})," 监控实例引入 Home Assistant。每个被监控的端点都会显示为一个 二进制传感器，您可以将服务状态放在仪表盘上，或在服务宕机或恢复时触发自动化。"]}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsxs)(r.p,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/geosphere_austria_warnings",children:"GeoSphere Austria Warnings"})}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/tklecka",rel:"noopener noreferrer",target:"_blank",children:"@tklecka"}),` 添加
将奥地利的官方天气预警从国家气象服务机构 `,(0,t.jsx)(r.a,{href:"https://www.geosphere.at",rel:"noopener noreferrer",target:"_blank",children:"GeoSphere Austria"}),"（前身为 ZAMG）引入 Home Assistant。预警按市镇发布，涵盖风暴、强降雨、降雪、道路结冰、雷暴、高温和严寒等事件，您可以在预警级别升高时收到通知或触发自动化。"]}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsxs)(r.p,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/google_health",children:"Google Health"})}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"}),` 添加
将您的健康和健身数据从 Google Health 和 Fitbit Web API 引入 Home Assistant。连接您的 Google 账户后，您将获得步数、距离、体重和静息心率等传感器，并且它可以与现有的 Fitbit 集成并行运行。`]}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsxs)(r.p,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/harbor",children:"Harbor Sleep"})}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/Lash-L",rel:"noopener noreferrer",target:"_blank",children:"@Lash-L"}),` 添加
在 Home Assistant 中关注您的 `,(0,t.jsx)(r.a,{href:"https://harbor.co/",rel:"noopener noreferrer",target:"_blank",children:"Harbor Sleep"})," 婴儿监视器。该集成连接到本地网络上的设备，并公开温度、Wi-Fi 强度和视频流质量等传感器。"]}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsxs)(r.p,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/harman_luxury",children:"Harman Luxury Audio"})}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/sbesh91",rel:"noopener noreferrer",target:"_blank",children:"@sbesh91"}),` 添加
控制基于 Harman Luxury Audio 平台构建的网络流媒体播放器，例如 Arcam Radia ST5 和 ST60，以及同类的 JBL 和 Mark Levinson 流媒体播放器。该集成直接在本地网络上与设备通信，因此无需云账户。`]}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsxs)(r.p,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/karakeep",children:"Karakeep"})}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/sli-cka",rel:"noopener noreferrer",target:"_blank",children:"@sli-cka"}),` 添加
将您自托管的 `,(0,t.jsx)(r.a,{href:"https://karakeep.app/",rel:"noopener noreferrer",target:"_blank",children:"Karakeep"})," 书签服务连接到 Home Assistant，跟踪您的书签统计信息。Karakeep 帮助您保存、整理和标记链接、笔记和图片，该集成将这些数字以传感器的形式呈现出来。"]}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsxs)(r.p,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/led_infrared",children:"LED Infrared"})}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/tr4nt0r",rel:"noopener noreferrer",target:"_blank",children:"@tr4nt0r"}),` 添加
通过您已在 Home Assistant 中设置好的任意红外发射器控制 LED 灯。它支持许多使用通用红外遥控器的品牌和无品牌灯泡及灯带控制器。通信是单向的，因此该集成使用假定状态。`]}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsxs)(r.p,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/litellm",children:"LiteLLM"})}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/luismalves",rel:"noopener noreferrer",target:"_blank",children:"@luismalves"}),` 添加
在 Home Assistant 中使用 `,(0,t.jsx)(r.a,{href:"https://www.litellm.ai/",rel:"noopener noreferrer",target:"_blank",children:"LiteLLM"})," 代理作为对话代理。LiteLLM 在众多模型提供商前面提供单一的 OpenAI 兼容 API，因此您可以通过一个端点访问几乎任何模型，无论是托管还是自托管。Home Assistant 会为您配置的每个模型创建一个对话代理。"]}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsxs)(r.p,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/llama_cpp",children:"llama.cpp"})}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"}),` 添加
在 Home Assistant 中使用本地 `,(0,t.jsx)(r.a,{href:"https://github.com/ggml-org/llama.cpp",rel:"noopener noreferrer",target:"_blank",children:"llama.cpp"})," 服务器或任何 OpenAI 兼容端点作为对话代理。您可以设置多个代理，每个代理都有自己的模型和指令，并让一切都在自己的硬件上运行。"]}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsxs)(r.p,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/lyngdorf",children:"Lyngdorf"})}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/fishloa",rel:"noopener noreferrer",target:"_blank",children:"@fishloa"}),` 添加，以 🥈 银级质量发布
从 Home Assistant 控制 `,(0,t.jsx)(r.a,{href:"https://lyngdorf.steinwaylyngdorf.com/",rel:"noopener noreferrer",target:"_blank",children:"Lyngdorf"})," 音频处理器和功放，包括电源、音量、音源选择和声音模式。该集成通过本地网络与设备保持同步。"]}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsxs)(r.p,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/midea",children:"Midea"})}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/chemelli74",rel:"noopener noreferrer",target:"_blank",children:"@chemelli74"}),` 添加
将使用 Midea 协议的设备（如空调和空气净化器）引入 Home Assistant。该集成提供已连接设备的信息，并允许您控制它们的主要功能。`]}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsxs)(r.p,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/neopool",children:"NeoPool"})}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/svasek",rel:"noopener noreferrer",target:"_blank",children:"@svasek"}),` 添加，以 🥈 银级质量发布
监控和管理基于 NeoPool 系统构建的泳池控制器，该系统最初来自 Sugar Valley，以 Hidrolife、Aquarite 和 Oxilife 等众多品牌销售。它通过 Modbus TCP 在本地与您的控制器通信，无需云端即可公开水质化学、过滤和水解数据。`]}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsxs)(r.p,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/scorpiontrack",children:"ScorpionTrack"})}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/Herbertmt978",rel:"noopener noreferrer",target:"_blank",children:"@Herbertmt978"}),` 添加，以 🥈 银级质量发布
在您的 Home Assistant 地图上跟踪通过公开的 ScorpionTrack 位置共享链接共享的车辆。该集成读取共享的车辆数据流，并为每辆车创建一个 设备跟踪器，无需您的私人账户凭证。`]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(r.h3,{id:"现有集成的显著改进",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#现有集成的显著改进",children:"#"}),"现有集成的显著改进"]}),`
`,(0,t.jsx)(r.p,{children:"这不仅仅是新增了 集成，现有的也在不断改进。以下是本次发布中一些值得关注的改进："}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/shelly",children:"Shelly"})})," 现在支持增强安全（Enhanced Security，即固件 2.0 上针对 gen2 及更新设备的仅 HTTPS 模式），并新增了对 Shelly 断路器的支持，包括开/关控制以及输出状态和安全开关传感器。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/bieniu",rel:"noopener noreferrer",target:"_blank",children:"@bieniu"})," 和 ",(0,t.jsx)(r.a,{href:"https://github.com/thecode",rel:"noopener noreferrer",target:"_blank",children:"@thecode"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/reolink",children:"Reolink"})})," 新增了警报前实体，并在其 AI 检测二进制传感器上增加了运动设备类别。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/starkillerOG",rel:"noopener noreferrer",target:"_blank",children:"@starkillerOG"})," 和 ",(0,t.jsx)(r.a,{href:"https://github.com/abmantis",rel:"noopener noreferrer",target:"_blank",children:"@abmantis"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/overkiz",children:"Overkiz"})})," 为接触传感器新增了窗户和倾斜二进制传感器，为 Atlantic 电热毛巾架新增了增压和烘干时长数值，并支持 Somfy Thermostat PRO。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/iMicknl",rel:"noopener noreferrer",target:"_blank",children:"@iMicknl"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/switchbot",children:"SwitchBot"})})," 新增了对香薰蜡烛加热灯和 RGBIC 霓虹灯带的支持，并为立式风扇增加了风扇和选择控制。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/Onero-testdev",rel:"noopener noreferrer",target:"_blank",children:"@Onero-testdev"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/roborock",children:"Roborock"})})," 为 Q10 带来了大量改进，包括勿扰开关、开关实体、地图图像和音量控制。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/lboue",rel:"noopener noreferrer",target:"_blank",children:"@lboue"})," 和 ",(0,t.jsx)(r.a,{href:"https://github.com/tubededentifrice",rel:"noopener noreferrer",target:"_blank",children:"@tubededentifrice"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/whirlpool",children:"Whirlpool"})})," 新增了烤箱灯、烤箱烹饪模式选择和烤箱目标温度数值。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/matthewdias",rel:"noopener noreferrer",target:"_blank",children:"@matthewdias"})," 和 ",(0,t.jsx)(r.a,{href:"https://github.com/bdlcalvin",rel:"noopener noreferrer",target:"_blank",children:"@bdlcalvin"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/mqtt",children:"MQTT"})})," 新增了红外平台，您可以通过 MQTT 发送红外命令。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/jbouwh",rel:"noopener noreferrer",target:"_blank",children:"@jbouwh"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/knx",children:"KNX"})})," 获得了一整套改进。按钮和通知实体现在可以从界面进行配置，KNX 面板新增了",(0,t.jsx)(r.strong,{children:"发送报文"}),"对话框（键盘快捷键 ",(0,t.jsx)(r.kbd,{children:"s"}),"），此外还为您的项目数据提供了数据点类型（DPT）参考和设备视图。除此之外，所有 KNX 实体现在在重新加载或重启后会恢复其状态。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/farmio",rel:"noopener noreferrer",target:"_blank",children:"@farmio"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/enphase_envoy",children:"Enphase Envoy"})})," 新增了 ACB 电池传感器，以及休眠和唤醒控制。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/genestealer",rel:"noopener noreferrer",target:"_blank",children:"@genestealer"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/melcloud",children:"MELCloud"})})," 为空气源热泵区域新增了开/关控制、运行模式选择和出水温度数值。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/imilchev",rel:"noopener noreferrer",target:"_blank",children:"@imilchev"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/melcloud_home",children:"MELCloud Home"})})," 新增了能耗报告和数值平台。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/erwindouna",rel:"noopener noreferrer",target:"_blank",children:"@erwindouna"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/portainer",children:"Portainer"})})," 新增了更新平台和容器健康状态。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/erwindouna",rel:"noopener noreferrer",target:"_blank",children:"@erwindouna"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/mikrotik",children:"Mikrotik"})})," 新增了传感器、按钮和更新平台。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/chemelli74",rel:"noopener noreferrer",target:"_blank",children:"@chemelli74"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/imou",children:"Imou"})})," 新增了开关和传感器平台。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/Imou-OpenPlatform",rel:"noopener noreferrer",target:"_blank",children:"@Imou-OpenPlatform"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/fronius",children:"Fronius"})})," 新增了备用模式的二进制传感器。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/farmio",rel:"noopener noreferrer",target:"_blank",children:"@farmio"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/openai_conversation",children:"OpenAI Conversation"})})," 现在支持 GPT-5.6。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/Shulyaka",rel:"noopener noreferrer",target:"_blank",children:"@Shulyaka"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/wiim",children:"WiiM"})})," 新增了多房间分组和元数据同步。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/Linkplay2020",rel:"noopener noreferrer",target:"_blank",children:"@Linkplay2020"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/smlight",children:"SMLIGHT"})})," 为 SMLIGHT Ultima 设备新增了蓝牙代理支持和红外接收器。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/tl-sl",rel:"noopener noreferrer",target:"_blank",children:"@tl-sl"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/vizio",children:"Vizio"})})," 为其遥控器新增了命令别名。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/raman325",rel:"noopener noreferrer",target:"_blank",children:"@raman325"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/tesla_wall_connector",children:"Tesla Wall Connector"})})," 新增了在单相/分相和三相供电之间切换总功率计算的选项，并增加了车辆电流和 Wi-Fi 信号传感器。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/sarabveer",rel:"noopener noreferrer",target:"_blank",children:"@sarabveer"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/teslemetry",children:"Teslemetry"})})," 新增了座椅制冷控制。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/Bre77",rel:"noopener noreferrer",target:"_blank",children:"@Bre77"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/tessie",children:"Tessie"})})," 新增了导航目的地文本实体。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/Mattheinrichs",rel:"noopener noreferrer",target:"_blank",children:"@Mattheinrichs"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/gardena_bluetooth",children:"Gardena Bluetooth"})})," 新增了水箱压力和水温传感器。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/icereed",rel:"noopener noreferrer",target:"_blank",children:"@icereed"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/duco",children:"Duco"})})," 新增了通风温度传感器。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/ronaldvdmeer",rel:"noopener noreferrer",target:"_blank",children:"@ronaldvdmeer"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/victron_ble",children:"Victron BLE"})})," 新增了对 Orion XS 和逆变器设备的支持。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/rajlaud",rel:"noopener noreferrer",target:"_blank",children:"@rajlaud"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/omie",children:"OMIE"})})," 新增了获取特定日期价格的动作。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/abmantis",rel:"noopener noreferrer",target:"_blank",children:"@abmantis"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/ecowitt",children:"Ecowitt"})})," 新增了土壤电导率传感器支持。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/GSzabados",rel:"noopener noreferrer",target:"_blank",children:"@GSzabados"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/steam_online",children:"Steam"})}),' 新增了图像平台，以及新的"最后在线"、"等级"和"正在玩"传感器。感谢 ',(0,t.jsx)(r.a,{href:"https://github.com/tr4nt0r",rel:"noopener noreferrer",target:"_blank",children:"@tr4nt0r"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/lg_infrared",children:"LG Infrared"})})," 新增了对 LG 空调的支持。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/Dr-Blank",rel:"noopener noreferrer",target:"_blank",children:"@Dr-Blank"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/unifiprotect",children:"UniFi Protect"})})," 现在在 UniFi Protect 7.2 及更新版本上支持 USL 智能传感器（USL Entry、USL Environmental 和 USL GlassBreak），并且摄像头新增了",(0,t.jsx)(r.strong,{children:"运动检测"}),"、",(0,t.jsx)(r.strong,{children:"智能检测"}),"和",(0,t.jsx)(r.strong,{children:"声音检测"}),"事件实体，这些实体会针对摄像头报告的任何检测（例如人员、包裹或狗叫声）触发，并以检测到的类型作为属性。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/RaHehl",rel:"noopener noreferrer",target:"_blank",children:"@RaHehl"}),"！"]}),`
`]}),`
`,(0,t.jsxs)(r.h3,{id:"集成质量等级成就",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成质量等级成就",children:"#"}),"集成质量等级成就"]}),`
`,(0,t.jsx)(r.p,{children:"在 Home Assistant 中，让我们无比自豪的一件事就是我们的[集成质量等级]。这一等级帮助我们和贡献者确保集成具有高质量、可维护性，并提供最佳的用户体验。"}),`
`,(0,t.jsx)(r.p,{children:"本次发布，我们庆祝多个 集成 提升了其质量等级："}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsxs)(r.p,{children:[(0,t.jsx)(r.strong,{children:"2 个集成达到白金级"})," 🏆"]}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"/integrations/anthropic",children:"Anthropic"}),"，感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/Shulyaka",rel:"noopener noreferrer",target:"_blank",children:"@Shulyaka"})]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"/integrations/smlight",children:"SMLIGHT SLZB"}),"，感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/tl-sl",rel:"noopener noreferrer",target:"_blank",children:"@tl-sl"})]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsxs)(r.p,{children:[(0,t.jsx)(r.strong,{children:"1 个集成达到黄金级"})," 🥇"]}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"/integrations/nobo_hub",children:"Nobø Ecohub"}),"，感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/oyvindwe",rel:"noopener noreferrer",target:"_blank",children:"@oyvindwe"})]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsxs)(r.p,{children:[(0,t.jsx)(r.strong,{children:"5 个集成达到白银级"})," 🥈"]}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"/integrations/dropbox",children:"Dropbox"}),"，感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/bdr99",rel:"noopener noreferrer",target:"_blank",children:"@bdr99"})]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"/integrations/kiosker",children:"Kiosker"}),"，感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/Claeysson",rel:"noopener noreferrer",target:"_blank",children:"@Claeysson"})]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"/integrations/luci",children:"OpenWrt (luci)"}),"，感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/kristbaum",rel:"noopener noreferrer",target:"_blank",children:"@kristbaum"})]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"/integrations/stiebel_eltron",children:"STIEBEL ELTRON"}),"，感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/ThyMYthOS",rel:"noopener noreferrer",target:"_blank",children:"@ThyMYthOS"})]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"/integrations/wattwaechter",children:"WattWächter Plus"}),"，感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/smartcircuits",rel:"noopener noreferrer",target:"_blank",children:"@smartcircuits"})]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsxs)(r.p,{children:[(0,t.jsx)(r.strong,{children:"2 个集成达到青铜级"})," 🥉"]}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"/integrations/ccm15",children:"Midea ccm15 AC Controller"}),"，感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/ocalvo",rel:"noopener noreferrer",target:"_blank",children:"@ocalvo"})]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.a,{href:"/integrations/netatmo",children:"Netatmo"}),"，感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/cgtobi",rel:"noopener noreferrer",target:"_blank",children:"@cgtobi"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsx)(r.p,{children:"对于这些集成及其维护者来说，这是一项巨大的成就。达到这些质量水平需要付出大量的努力和奉献，因为它涉及大量的测试、文档编写、错误处理，甚至经常需要对集成的部分内容进行完全重写。"}),`
`,(0,t.jsx)(r.p,{children:"向所有参与的贡献者致以衷心的感谢！👏"}),`
`,(0,t.jsxs)(r.h3,{id:"现在可以从-ui-进行设置",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#现在可以从-ui-进行设置",children:"#"}),"现在可以从 UI 进行设置"]}),`
`,(0,t.jsx)(r.p,{children:"虽然大多数 集成 可以直接从 Home Assistant 用户界面进行设置，但有些此前只能通过 YAML 配置使用。我们会继续将更多集成迁移到 UI，让每个人都能更轻松地进行设置和使用。"}),`
`,(0,t.jsx)(r.p,{children:"以下集成现在可以通过 Home Assistant UI 使用："}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/aqualogic",children:"AquaLogic"})}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/j-mutter",rel:"noopener noreferrer",target:"_blank",children:"@j-mutter"})," 完成"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.a,{href:"/integrations/luci",children:"OpenWrt (luci)"})}),"，由 ",(0,t.jsx)(r.a,{href:"https://github.com/kristbaum",rel:"noopener noreferrer",target:"_blank",children:"@kristbaum"})," 完成"]}),`
`]}),`
`,(0,t.jsxs)(r.h3,{id:"告别以下集成",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#告别以下集成",children:"#"}),"告别以下集成"]}),`
`,(0,t.jsx)(r.p,{children:'是时候做一点清理了，不，我们没有等到春天！以下 "integration" "integrations" 自本次发布起不再可用：'}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:"Permobil"})," 已被移除。Permobil 弃用了其所依赖的 API，因此该集成无法再获取任何数据，也没有可用的替代方案。"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:"Volvo On Call"})," 已被移除。如果您拥有受支持的 Volvo，请改为设置较新的 ",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/volvo/index.html",children:"Volvo"})," 集成。"]}),`
`]}),`
`,(0,t.jsxs)(r.h2,{id:"其他值得关注的变更",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他值得关注的变更",children:"#"}),"其他值得关注的变更"]}),`
`,(0,t.jsx)(r.p,{children:"本次发布还有更多改进；以下是其他一些值得关注的变更："}),`
`,(0,t.jsxs)(r.h3,{id:"告诉我们设置体验如何",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#告诉我们设置体验如何",children:"#"}),"告诉我们设置体验如何"]}),`
`,(0,t.jsx)(r.p,{children:"如果您最近设置过 Home Assistant，您可能会注意到一个简短的、可选的调查问卷，询问您的初次体验如何。这完全取决于您自己，而每一份反馈都能帮助我们让下一个人更顺利地入门。感谢每一位分享想法的人！💛"}),`
`,(0,t.jsxs)(r.h3,{id:"更宽敞的模板编辑器",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更宽敞的模板编辑器",children:"#"}),"更宽敞的模板编辑器"]}),`
`,(0,t.jsxs)(r.p,{children:[(0,t.jsx)(r.strong,{children:"工具"}),'中的模板工具是您试用 "template" "templates" 并观察结果随输入实时更新的地方。本次发布为它带来了更舒适的布局：编辑器和结果现在位于一个可拖动调整大小的分屏视图中，您可以在并排和堆叠之间切换，选择最适合您工作方式的布局。您的选择会被记住，以便下次使用。']}),`
`,(0,t.jsxs)(r.p,{children:["感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/maartenla",rel:"noopener noreferrer",target:"_blank",children:"@maartenla"}),"！"]}),`
`,(0,t.jsxs)(r.h3,{id:"点击精准落在您想要的位置",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#点击精准落在您想要的位置",children:"#"}),"点击精准落在您想要的位置"]}),`
`,(0,t.jsxs)(r.p,{children:["在图片元素卡片上，点击可能会触发您想要的元素旁边的元素，或者什么都没点到，而且有些元素无法被点击。现在点击会作用于最近的图标或标签，因此每个元素都可以被触达，并且点击标签的文本总是会触发该标签。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/RaHehl",rel:"noopener noreferrer",target:"_blank",children:"@RaHehl"}),"！"]}),`
`,(0,t.jsxs)(r.h3,{id:"值得信赖的组合电量",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#值得信赖的组合电量",children:"#"}),"值得信赖的组合电量"]}),`
`,(0,t.jsxs)(r.p,{children:["如果您在能源仪表盘中跟踪多个电池，现在可以为每个电池设置容量。组合后的荷电状态将按容量加权，因此一个小电池满电、一个大电池空电的情况不会再平均出一个误导性的数字。未设置容量的电池仍使用简单平均值，因此除非您愿意，否则不会有任何变化。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/MindFreeze",rel:"noopener noreferrer",target:"_blank",children:"@MindFreeze"}),"！"]}),`
`,(0,t.jsxs)(r.h3,{id:"搜索您的媒体",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#搜索您的媒体",children:"#"}),"搜索您的媒体"]}),`
`,(0,t.jsx)(r.p,{children:"以前，浏览想要的歌曲、照片或电影意味着一个文件夹接一个文件夹地点击。现在，提供媒体的 集成 可以直接在媒体浏览器中提供搜索功能，您只需输入要查找的内容，即可直接跳转过去。"}),`
`,(0,t.jsxs)(r.p,{children:["您可以搜索的内容取决于媒体来源。例如，",(0,t.jsx)(r.a,{href:"/integrations/immich",children:"Immich"})," 获得了智能搜索功能，可以根据照片的实际内容（而非文件名）查找照片，而 ",(0,t.jsx)(r.a,{href:"/integrations/overseerr",children:"Overseerr"})," 让您无需离开 Home Assistant 即可搜索并请求电影和剧集。"]}),`
`,(0,t.jsxs)(r.p,{children:["感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/zweckj",rel:"noopener noreferrer",target:"_blank",children:"@zweckj"}),"、",(0,t.jsx)(r.a,{href:"https://github.com/mib1185",rel:"noopener noreferrer",target:"_blank",children:"@mib1185"})," 和 ",(0,t.jsx)(r.a,{href:"https://github.com/felixschndr",rel:"noopener noreferrer",target:"_blank",children:"@felixschndr"}),"！"]}),`
`,(0,t.jsxs)(r.h3,{id:"更快找到您喜欢的卡片",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更快找到您喜欢的卡片",children:"#"}),"更快找到您喜欢的卡片"]}),`
`,(0,t.jsx)(r.p,{children:'您最常用的卡片现在更容易找到了。在卡片选择器的"按卡片"标签页中，您可以使用每张卡片角落的图标将最常用的卡片标记为收藏。收藏的卡片会浮动到该区域的顶部，因此当您在构建类似仪表盘时反复使用同一张卡片，它总是就在那里等着您。再次点击图标即可将卡片从收藏中移除。'}),`
`,(0,t.jsx)(r.img,{src:"/home-assistant/images/blog/2026-08/favorite-cards.png",alt:"Screenshot of the card picker's By Card tab, with the Tile, Area, and Entities cards marked as favorites with a star icon.",className:"no-shadow"}),`
`,(0,t.jsxs)(r.p,{children:["感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/piitaya",rel:"noopener noreferrer",target:"_blank",children:"@piitaya"}),"、",(0,t.jsx)(r.a,{href:"https://github.com/laupalombi",rel:"noopener noreferrer",target:"_blank",children:"@laupalombi"}),"，以及所有在 Release Party 上提出此建议的人！"]}),`
`,(0,t.jsxs)(r.h3,{id:"z-wave-门锁凭据妥善管理",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#z-wave-门锁凭据妥善管理",children:"#"}),"Z-Wave 门锁凭据，妥善管理"]}),`
`,(0,t.jsxs)(r.p,{children:["管理谁可以解锁您的 Z-Wave 门锁现在功能强大得多。借助 Z-Wave JS 全新的访问控制 API，Z-Wave JS 应用 1.6.0 带来了大幅改进的界面：每个受支持的门锁现在都有一个专门的",(0,t.jsx)(r.strong,{children:"访问控制"}),"标签页。目前，它位于 Z-Wave JS UI 中，而不是 Home Assistant 的 Z-Wave 面板中。"]}),`
`,(0,t.jsxs)(r.p,{className:"img",children:[`
  `,(0,t.jsx)(r.img,{className:"no-shadow",src:"/home-assistant/images/blog/2026-08/zwave-access-control.png",alt:"The new Access Control tab in Z-Wave JS UI, showing users and their credentials"}),`
  用户、他们的凭据以及完整的审计记录，尽在一处。
`]}),`
`,(0,t.jsx)(r.p,{children:"根据您的门锁所支持的功能，您现在可以为每个用户分配多种不同类型的凭据，因此同一个人可以同时拥有 PIN 码和指纹，或者两者的多个组合。新凭据可以在门锁本身上学习：从界面开始注册，然后呈现指纹或输入 PIN 码。此外还有记录每次更改的审计日志、针对使用管理员码的门锁的管理员码管理，以及在用户之间移动凭据或批量删除凭据的功能。"}),`
`,(0,t.jsxs)(r.p,{children:["将 Z-Wave JS 应用更新到 1.6.0 或更高版本，然后打开 Z-Wave JS UI 即可找到新标签页。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/AlCalzone",rel:"noopener noreferrer",target:"_blank",children:"@AlCalzone"}),"！"]}),`
`,(0,t.jsxs)(r.h3,{id:"还有更多",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#还有更多",children:"#"}),"还有更多"]}),`
`,(0,t.jsx)(r.p,{children:"本次发布还包含更多内容。以下是其他一些值得一提的变更："}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:"模板持续提速。"}),' 又一轮 "template" "templates" 性能优化已完成：结果为数字的模板速度提升高达 40%，并且仪表盘上使用的模板现在可以被缓存。感谢 ',(0,t.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:"模板实体会记住其状态。"})," 风扇、cover 和 设备跟踪器 模板实体现在会在重启后恢复其之前的状态，因此它们会从上次中断的地方继续。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/Petro31",rel:"noopener noreferrer",target:"_blank",children:"@Petro31"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:"搜索能找到更多关联内容。"})," 当您搜索或打开设备或实体时，Home Assistant 现在会更深入地挖掘相关内容，因此场景、脚本、分组、人员实体背后的人，以及共享标签或区域的所有内容都会显示在您期望的位置。这是一个小小的改动，却能让您更容易看清整个系统的组织方式。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"@frenck"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:"Home Assistant OS 上的重启提醒。"})," 系统 更新 实体现在会在更新需要重启才能完成时通知您。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/mdegat01",rel:"noopener noreferrer",target:"_blank",children:"@mdegat01"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:"新的氡设备类别。"})," 传感器和数值现在可以被归类为氡，因此氡测量值会获得正确的单位和显示。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/abmantis",rel:"noopener noreferrer",target:"_blank",children:"@abmantis"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:"按制造商和型号筛选实体。"})," 实体筛选器现在可以按制造商、型号和型号 ID 缩小实体范围。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/Skaronator",rel:"noopener noreferrer",target:"_blank",children:"@Skaronator"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:"从快速搜索发起 Assist。"})," 您现在可以直接从快速搜索启动 Assist 命令。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/timmo001",rel:"noopener noreferrer",target:"_blank",children:"@timmo001"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:"时钟卡片上的日期。"})," 时钟卡片现在可以在时间旁边显示日期。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/timmo001",rel:"noopener noreferrer",target:"_blank",children:"@timmo001"}),"！"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:"活动面板的更多功能。"})," 活动面板新增了 CSV 下载以及清除并重置操作。感谢 ",(0,t.jsx)(r.a,{href:"https://github.com/karwosts",rel:"noopener noreferrer",target:"_blank",children:"@karwosts"})," 和 ",(0,t.jsx)(r.a,{href:"https://github.com/timmo001",rel:"noopener noreferrer",target:"_blank",children:"@timmo001"}),"！"]}),`
`]}),`
`,(0,t.jsxs)(r.h2,{id:"补丁版本",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#补丁版本",children:"#"}),"补丁版本"]}),`
`,(0,t.jsx)(r.p,{children:"我们还将在 8 月为 Home Assistant 2026.8 发布补丁版本。这些补丁版本仅包含错误修复。我们的目标是每周发布一个补丁版本，通常在周五。"}),`
`,(0,t.jsxs)(r.h3,{id:"202681---8-月-7-日",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#202681---8-月-7-日",children:"#"}),"2026.8.1 - 8 月 7 日"]}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:["Fixes #173399 Seerr webhook registration (",(0,t.jsx)(r.a,{href:"https://github.com/shtefko",rel:"noopener noreferrer",target:"_blank",children:"@shtefko"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/177201",rel:"noopener noreferrer",target:"_blank",children:"#177201"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Debounce Matter cover state writes to coalesce split attribute updates (",(0,t.jsx)(r.a,{href:"https://github.com/agners",rel:"noopener noreferrer",target:"_blank",children:"@agners"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/177540",rel:"noopener noreferrer",target:"_blank",children:"#177540"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Bump pydaikin to 2.18.4 (",(0,t.jsx)(r.a,{href:"https://github.com/fredrike",rel:"noopener noreferrer",target:"_blank",children:"@fredrike"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178001",rel:"noopener noreferrer",target:"_blank",children:"#178001"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Adapt vicare to set via_device_id in DeviceInfo (",(0,t.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178229",rel:"noopener noreferrer",target:"_blank",children:"#178229"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Adapt mqtt to set via_device_id in DeviceInfo (",(0,t.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178234",rel:"noopener noreferrer",target:"_blank",children:"#178234"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["bump pyenphase to 3.2.1 (",(0,t.jsx)(r.a,{href:"https://github.com/catsmanac",rel:"noopener noreferrer",target:"_blank",children:"@catsmanac"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178273",rel:"noopener noreferrer",target:"_blank",children:"#178273"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Bump lyngdorf to 1.4.3 (",(0,t.jsx)(r.a,{href:"https://github.com/fishloa",rel:"noopener noreferrer",target:"_blank",children:"@fishloa"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178323",rel:"noopener noreferrer",target:"_blank",children:"#178323"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Track shielded service call task in REST API (",(0,t.jsx)(r.a,{href:"https://github.com/arturpragacz",rel:"noopener noreferrer",target:"_blank",children:"@arturpragacz"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178377",rel:"noopener noreferrer",target:"_blank",children:"#178377"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Bump aiowebostv to v0.9.1 (",(0,t.jsx)(r.a,{href:"https://github.com/thecode",rel:"noopener noreferrer",target:"_blank",children:"@thecode"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178384",rel:"noopener noreferrer",target:"_blank",children:"#178384"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["chore: update python-picnic-api2 to v2.0.1 (",(0,t.jsx)(r.a,{href:"https://github.com/codesalatdev",rel:"noopener noreferrer",target:"_blank",children:"@codesalatdev"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178395",rel:"noopener noreferrer",target:"_blank",children:"#178395"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Bump lyngdorf to 1.4.4 (",(0,t.jsx)(r.a,{href:"https://github.com/fishloa",rel:"noopener noreferrer",target:"_blank",children:"@fishloa"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178401",rel:"noopener noreferrer",target:"_blank",children:"#178401"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Use SmartThings cooling setpoint range for air conditioners (",(0,t.jsx)(r.a,{href:"https://github.com/StellarSea",rel:"noopener noreferrer",target:"_blank",children:"@StellarSea"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178430",rel:"noopener noreferrer",target:"_blank",children:"#178430"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Bump solaredge-web to 0.3.1 (",(0,t.jsx)(r.a,{href:"https://github.com/tronikos",rel:"noopener noreferrer",target:"_blank",children:"@tronikos"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178437",rel:"noopener noreferrer",target:"_blank",children:"#178437"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Bump pytrydan to 1.0.5 (",(0,t.jsx)(r.a,{href:"https://github.com/dgomes",rel:"noopener noreferrer",target:"_blank",children:"@dgomes"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178447",rel:"noopener noreferrer",target:"_blank",children:"#178447"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["mikrotik: Don't reuse a string from Vodafone Station (",(0,t.jsx)(r.a,{href:"https://github.com/reedy",rel:"noopener noreferrer",target:"_blank",children:"@reedy"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178455",rel:"noopener noreferrer",target:"_blank",children:"#178455"}),")"]}),`
`,(0,t.jsxs)(r.li,{children:["Update frontend to 20260729.6 (",(0,t.jsx)(r.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"@bramkragten"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178470",rel:"noopener noreferrer",target:"_blank",children:"#178470"}),")"]}),`
`]}),`
`,(0,t.jsxs)(r.h3,{id:"202682---8-月-14-日",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#202682---8-月-14-日",children:"#"}),"2026.8.2 - 8 月 14 日"]}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:["Teslemetry：将流式传输的胎压和绝缘电阻转换为声明的单位（",(0,t.jsx)(r.a,{href:"https://github.com/Bre77",rel:"noopener noreferrer",target:"_blank",children:"@Bre77"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/177541",rel:"noopener noreferrer",target:"_blank",children:"#177541"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["处理 Husqvarna Automower 中不一致的 API 响应（",(0,t.jsx)(r.a,{href:"https://github.com/Thomas55555",rel:"noopener noreferrer",target:"_blank",children:"@Thomas55555"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178200",rel:"noopener noreferrer",target:"_blank",children:"#178200"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 hassfest Docker manifest.json 发现范围限定为已记录的位置（",(0,t.jsx)(r.a,{href:"https://github.com/jabone",rel:"noopener noreferrer",target:"_blank",children:"@jabone"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178265",rel:"noopener noreferrer",target:"_blank",children:"#178265"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 TP-Link Omada 交换机端口刷新（",(0,t.jsx)(r.a,{href:"https://github.com/rubempoli",rel:"noopener noreferrer",target:"_blank",children:"@rubempoli"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178270",rel:"noopener noreferrer",target:"_blank",children:"#178270"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["在 SMTP 集成中卸载旧版 notify 动作（",(0,t.jsx)(r.a,{href:"https://github.com/tr4nt0r",rel:"noopener noreferrer",target:"_blank",children:"@tr4nt0r"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/176747",rel:"noopener noreferrer",target:"_blank",children:"#176747"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 SMTP 集成中潜在的竞态条件（",(0,t.jsx)(r.a,{href:"https://github.com/tr4nt0r",rel:"noopener noreferrer",target:"_blank",children:"@tr4nt0r"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178416",rel:"noopener noreferrer",target:"_blank",children:"#178416"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 Tado 自适应更新间隔（",(0,t.jsx)(r.a,{href:"https://github.com/erwindouna",rel:"noopener noreferrer",target:"_blank",children:"@erwindouna"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178515",rel:"noopener noreferrer",target:"_blank",children:"#178515"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 midea-local 升级至 7.0.0（",(0,t.jsx)(r.a,{href:"https://github.com/chemelli74",rel:"noopener noreferrer",target:"_blank",children:"@chemelli74"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178535",rel:"noopener noreferrer",target:"_blank",children:"#178535"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 python-bsblan 升级至 6.1.8（",(0,t.jsx)(r.a,{href:"https://github.com/liudger",rel:"noopener noreferrer",target:"_blank",children:"@liudger"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178561",rel:"noopener noreferrer",target:"_blank",children:"#178561"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["Victron GX：修复主机缺失时 SSDP 重新发现的回归问题（",(0,t.jsx)(r.a,{href:"https://github.com/tomer-w",rel:"noopener noreferrer",target:"_blank",children:"@tomer-w"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178585",rel:"noopener noreferrer",target:"_blank",children:"#178585"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 evohome-async 升级至 v2.1.0（",(0,t.jsx)(r.a,{href:"https://github.com/zxdavb",rel:"noopener noreferrer",target:"_blank",children:"@zxdavb"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178588",rel:"noopener noreferrer",target:"_blank",children:"#178588"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 Reolink 时间导入（",(0,t.jsx)(r.a,{href:"https://github.com/starkillerOG",rel:"noopener noreferrer",target:"_blank",children:"@starkillerOG"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178597",rel:"noopener noreferrer",target:"_blank",children:"#178597"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["为 ",(0,t.jsx)(r.code,{children:"panel_custom"})," 添加 ",(0,t.jsx)(r.code,{children:"handle_safe_area"})," 退出选项并修复 KNX 面板（",(0,t.jsx)(r.a,{href:"https://github.com/farmio",rel:"noopener noreferrer",target:"_blank",children:"@farmio"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178598",rel:"noopener noreferrer",target:"_blank",children:"#178598"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["在 Mikrotik 中使用通用日志记录器（",(0,t.jsx)(r.a,{href:"https://github.com/chemelli74",rel:"noopener noreferrer",target:"_blank",children:"@chemelli74"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178602",rel:"noopener noreferrer",target:"_blank",children:"#178602"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 Mikrotik 的传感器（",(0,t.jsx)(r.a,{href:"https://github.com/chemelli74",rel:"noopener noreferrer",target:"_blank",children:"@chemelli74"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178604",rel:"noopener noreferrer",target:"_blank",children:"#178604"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 ical 升级至 14.1.0（",(0,t.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178626",rel:"noopener noreferrer",target:"_blank",children:"#178626"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 xknx 更新至 3.19.0（",(0,t.jsx)(r.a,{href:"https://github.com/farmio",rel:"noopener noreferrer",target:"_blank",children:"@farmio"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178652",rel:"noopener noreferrer",target:"_blank",children:"#178652"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 aiolyric 升级至 2.1.2（",(0,t.jsx)(r.a,{href:"https://github.com/timmo001",rel:"noopener noreferrer",target:"_blank",children:"@timmo001"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178670",rel:"noopener noreferrer",target:"_blank",children:"#178670"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["在设置期间创建 hassio 配置条目，而不是推迟到 started（",(0,t.jsx)(r.a,{href:"https://github.com/agners",rel:"noopener noreferrer",target:"_blank",children:"@agners"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178677",rel:"noopener noreferrer",target:"_blank",children:"#178677"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["处理 Wyoming 错误事件（",(0,t.jsx)(r.a,{href:"https://github.com/synesthesiam",rel:"noopener noreferrer",target:"_blank",children:"@synesthesiam"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178696",rel:"noopener noreferrer",target:"_blank",children:"#178696"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 homematicip 升级至 2.14.1（",(0,t.jsx)(r.a,{href:"https://github.com/lackas",rel:"noopener noreferrer",target:"_blank",children:"@lackas"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178701",rel:"noopener noreferrer",target:"_blank",children:"#178701"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["在 homematicip_cloud 中报告被拒绝的警报激活（",(0,t.jsx)(r.a,{href:"https://github.com/lackas",rel:"noopener noreferrer",target:"_blank",children:"@lackas"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/179139",rel:"noopener noreferrer",target:"_blank",children:"#179139"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 Steam Online 数据类中缺少的可选 ",(0,t.jsx)(r.code,{children:"gameserverip"})," 字段（",(0,t.jsx)(r.a,{href:"https://github.com/tr4nt0r",rel:"noopener noreferrer",target:"_blank",children:"@tr4nt0r"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178751",rel:"noopener noreferrer",target:"_blank",children:"#178751"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 Israel Rail 出发信息中延迟列车被丢弃的问题（",(0,t.jsx)(r.a,{href:"https://github.com/mikomgk",rel:"noopener noreferrer",target:"_blank",children:"@mikomgk"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178773",rel:"noopener noreferrer",target:"_blank",children:"#178773"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 lyngdorf 升级至 1.4.9（",(0,t.jsx)(r.a,{href:"https://github.com/fishloa",rel:"noopener noreferrer",target:"_blank",children:"@fishloa"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178784",rel:"noopener noreferrer",target:"_blank",children:"#178784"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["为 hunterdouglas_powerview 将 aiopvapi 升级至 3.4.1（",(0,t.jsx)(r.a,{href:"https://github.com/kingy444",rel:"noopener noreferrer",target:"_blank",children:"@kingy444"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178792",rel:"noopener noreferrer",target:"_blank",children:"#178792"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["在校准和更新期间将 tedee 设为未知（",(0,t.jsx)(r.a,{href:"https://github.com/zweckj",rel:"noopener noreferrer",target:"_blank",children:"@zweckj"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/179048",rel:"noopener noreferrer",target:"_blank",children:"#179048"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 blebox-uniapi 升级至 v2.5.7（",(0,t.jsx)(r.a,{href:"https://github.com/bkobus-bbx",rel:"noopener noreferrer",target:"_blank",children:"@bkobus-bbx"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/179050",rel:"noopener noreferrer",target:"_blank",children:"#179050"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:['修复位于 Matter 网桥后方的组合设备丢失"via device"的问题（',(0,t.jsx)(r.a,{href:"https://github.com/TheJulianJES",rel:"noopener noreferrer",target:"_blank",children:"@TheJulianJES"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/179118",rel:"noopener noreferrer",target:"_blank",children:"#179118"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["Electric Kiwi：修复未检查连接为空的问题（",(0,t.jsx)(r.a,{href:"https://github.com/mikey0000",rel:"noopener noreferrer",target:"_blank",children:"@mikey0000"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/179119",rel:"noopener noreferrer",target:"_blank",children:"#179119"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["分离 MELCloud Home 的能源端点（",(0,t.jsx)(r.a,{href:"https://github.com/erwindouna",rel:"noopener noreferrer",target:"_blank",children:"@erwindouna"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/179124",rel:"noopener noreferrer",target:"_blank",children:"#179124"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将前端更新至 20260729.7（",(0,t.jsx)(r.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"@bramkragten"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/179131",rel:"noopener noreferrer",target:"_blank",children:"#179131"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 incomfort-client 升级至 v0.7.1（",(0,t.jsx)(r.a,{href:"https://github.com/jbouwh",rel:"noopener noreferrer",target:"_blank",children:"@jbouwh"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/179134",rel:"noopener noreferrer",target:"_blank",children:"#179134"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 py-nymta 升级至 0.4.1（",(0,t.jsx)(r.a,{href:"https://github.com/OnFreund",rel:"noopener noreferrer",target:"_blank",children:"@OnFreund"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/179136",rel:"noopener noreferrer",target:"_blank",children:"#179136"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 homematicip 升级至 2.15.0（",(0,t.jsx)(r.a,{href:"https://github.com/lackas",rel:"noopener noreferrer",target:"_blank",children:"@lackas"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/179153",rel:"noopener noreferrer",target:"_blank",children:"#179153"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.h3,{id:"202683---8月21日",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#202683---8月21日",children:"#"}),"2026.8.3 - 8月21日"]}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:["打开 Sonos 音乐库专辑时显示封面和播放按钮（",(0,t.jsx)(r.a,{href:"https://github.com/bharat",rel:"noopener noreferrer",target:"_blank",children:"@bharat"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/177510",rel:"noopener noreferrer",target:"_blank",children:"#177510"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["在 Supla 协调器中显式传递配置条目（",(0,t.jsx)(r.a,{href:"https://github.com/Fistacho",rel:"noopener noreferrer",target:"_blank",children:"@Fistacho"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/178347",rel:"noopener noreferrer",target:"_blank",children:"#178347"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 holidays 升级至 0.102（",(0,t.jsx)(r.a,{href:"https://github.com/gjohansson-ST",rel:"noopener noreferrer",target:"_blank",children:"@gjohansson-ST"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/179170",rel:"noopener noreferrer",target:"_blank",children:"#179170"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["在 Shelly Wall Display 状态中，",(0,t.jsx)(r.code,{children:"errors"})," 可能为 ",(0,t.jsx)(r.code,{children:"None"}),"（",(0,t.jsx)(r.a,{href:"https://github.com/bieniu",rel:"noopener noreferrer",target:"_blank",children:"@bieniu"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/179207",rel:"noopener noreferrer",target:"_blank",children:"#179207"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 google-health-api 升级至 0.9.0（",(0,t.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/179323",rel:"noopener noreferrer",target:"_blank",children:"#179323"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 ical 升级至 14.1.1（",(0,t.jsx)(r.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@allenporter"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/179325",rel:"noopener noreferrer",target:"_blank",children:"#179325"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 Signal Messenger 自身通知（",(0,t.jsx)(r.a,{href:"https://github.com/brozikcz",rel:"noopener noreferrer",target:"_blank",children:"@brozikcz"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/179351",rel:"noopener noreferrer",target:"_blank",children:"#179351"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["在 device_tracker 中移除对 default_ 设备信息的使用（",(0,t.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/179380",rel:"noopener noreferrer",target:"_blank",children:"#179380"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["在 dlna_dmr 中移除对 default_ 设备信息的使用（",(0,t.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/179381",rel:"noopener noreferrer",target:"_blank",children:"#179381"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["在 fritz 中移除对 default_ 设备信息的使用（",(0,t.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/179382",rel:"noopener noreferrer",target:"_blank",children:"#179382"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["在 netgear 中移除对 default_ 设备信息的使用（",(0,t.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/179383",rel:"noopener noreferrer",target:"_blank",children:"#179383"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["在 unifi 中移除对 default_ 设备信息的使用（",(0,t.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/179384",rel:"noopener noreferrer",target:"_blank",children:"#179384"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["在 wake_on_lan 中移除对 default_ 设备信息的使用（",(0,t.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/179385",rel:"noopener noreferrer",target:"_blank",children:"#179385"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["如果它是 Ecovacs 割草机，则在传感器实体上使用专用翻译（",(0,t.jsx)(r.a,{href:"https://github.com/edenhaus",rel:"noopener noreferrer",target:"_blank",children:"@edenhaus"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/179416",rel:"noopener noreferrer",target:"_blank",children:"#179416"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["还原 Overkiz 本地网关重新发现时的主机更新（",(0,t.jsx)(r.a,{href:"https://github.com/iMicknl",rel:"noopener noreferrer",target:"_blank",children:"@iMicknl"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/179422",rel:"noopener noreferrer",target:"_blank",children:"#179422"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复音频设置中缺少音量时 Vizio 媒体播放器崩溃的问题（",(0,t.jsx)(r.a,{href:"https://github.com/raman325",rel:"noopener noreferrer",target:"_blank",children:"@raman325"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/179431",rel:"noopener noreferrer",target:"_blank",children:"#179431"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["修复 Shelly 集成中 LinkedGo ST802 在 ",(0,t.jsx)(r.code,{children:"floor heating"})," 模式下出现 KeyError 的问题（",(0,t.jsx)(r.a,{href:"https://github.com/bieniu",rel:"noopener noreferrer",target:"_blank",children:"@bieniu"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/179435",rel:"noopener noreferrer",target:"_blank",children:"#179435"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["在设备注册表更改时使对话槽列表缓存失效（",(0,t.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/179486",rel:"noopener noreferrer",target:"_blank",children:"#179486"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["当事件触发器在组合设备上过滤时记录警告（",(0,t.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/179490",rel:"noopener noreferrer",target:"_blank",children:"#179490"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 holidays 升级至 0.103（",(0,t.jsx)(r.a,{href:"https://github.com/gjohansson-ST",rel:"noopener noreferrer",target:"_blank",children:"@gjohansson-ST"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/179500",rel:"noopener noreferrer",target:"_blank",children:"#179500"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["仅移除失败摄像头的 go2rtc 会话（",(0,t.jsx)(r.a,{href:"https://github.com/edenhaus",rel:"noopener noreferrer",target:"_blank",children:"@edenhaus"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/179534",rel:"noopener noreferrer",target:"_blank",children:"#179534"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 reolink-aio 升级至 0.21.9（",(0,t.jsx)(r.a,{href:"https://github.com/starkillerOG",rel:"noopener noreferrer",target:"_blank",children:"@starkillerOG"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/179625",rel:"noopener noreferrer",target:"_blank",children:"#179625"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 pyenphase 升级至 4.0，并添加必需的 None 处理和测试（",(0,t.jsx)(r.a,{href:"https://github.com/catsmanac",rel:"noopener noreferrer",target:"_blank",children:"@catsmanac"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/179673",rel:"noopener noreferrer",target:"_blank",children:"#179673"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["为 Volvo 集成将 volvocarsapi 升级至 v0.4.4（",(0,t.jsx)(r.a,{href:"https://github.com/thomasddn",rel:"noopener noreferrer",target:"_blank",children:"@thomasddn"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/179712",rel:"noopener noreferrer",target:"_blank",children:"#179712"}),"）"]}),`
`,(0,t.jsxs)(r.li,{children:["将 aiowebostv 升级至 0.9.2（",(0,t.jsx)(r.a,{href:"https://github.com/thecode",rel:"noopener noreferrer",target:"_blank",children:"@thecode"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/179757",rel:"noopener noreferrer",target:"_blank",children:"#179757"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.h2,{id:"需要帮助加入社区",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#需要帮助加入社区",children:"#"}),"需要帮助？加入社区"]}),`
`,(0,t.jsx)(r.p,{children:"Home Assistant 拥有一个出色的用户社区，大家都非常乐意互相帮助。所以，加入我们吧！"}),`
`,(0,t.jsxs)(r.p,{children:["我们非常活跃的 ",(0,t.jsx)(r.a,{href:"https://www.home-assistant.io/join-chat",rel:"noopener noreferrer",target:"_blank",children:"Discord 聊天服务器"})," 是一个绝佳的去处，别忘了加入我们很棒的 ",(0,t.jsx)(r.a,{href:"https://community.home-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"论坛"}),"。"]}),`
`,(0,t.jsxs)(r.p,{children:["发现错误或问题？请在我们的 ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/issues",rel:"noopener noreferrer",target:"_blank",children:"问题跟踪器"})," 中报告，以便修复！或者查看 ",(0,t.jsx)(r.a,{href:"/home-assistant/help.html",children:"我们的帮助页面"}),"，了解还可以去哪里寻求指导。"]}),`
`,(0,t.jsxs)(r.p,{children:["你更喜欢电子邮件？",(0,t.jsx)(r.a,{href:"https://www.home-assistant.io/newsletter",rel:"noopener noreferrer",target:"_blank",children:"订阅 Open Home Foundation 新闻通讯"}),"，将有关功能、社区动态以及其他支持 Open Home 的项目的最新消息直接发送到你的收件箱。"]}),`
`,(0,t.jsxs)(r.p,{children:["如果你想用穿戴表达支持：Open Home Foundation 商店刚刚上架了新款 T 恤， featuring ESPHome、Music Assistant 以及全新的 Home Assistant 设计，全部为经典黑色（或者，如果你更喜欢，Dark Mode！）。它们百搭、耐穿，最重要的是，每一次购买都有助于资助基金会的工作。",(0,t.jsx)(r.a,{href:"https://store.openhomefoundation.org/shop/t-shirts",rel:"noopener noreferrer",target:"_blank",children:"从商店购买你的 T 恤"}),"。"]}),`
`,(0,t.jsx)(r.p,{children:(0,t.jsx)(r.a,{href:"https://store.openhomefoundation.org/shop/t-shirts",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(r.img,{src:"/home-assistant/images/blog/2026-08/Black-shirts-newsletter.png",alt:"Three black T-shirts from the Open Home Foundation store, featuring the ESPHome, Music Assistant, and Home Assistant designs.",className:"no-shadow"})})}),`
`,(0,t.jsxs)(r.h2,{id:"向后不兼容的更改",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#向后不兼容的更改",children:"#"}),"向后不兼容的更改"]}),`
`,(0,t.jsx)(r.p,{children:"我们会尽力避免对现有功能进行可能意外影响你的 Home Assistant 安装的更改。遗憾的是，有时这是不可避免的。"}),`
`,(0,t.jsx)(r.p,{children:"我们始终确保记录这些更改，以便尽可能让你轻松过渡。此版本包含以下向后不兼容的更改："}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"AirNow"}),`
`,(0,t.jsx)(r.p,{children:"站点半径选项已被移除。2026 AirNow API 不再使用距离参数，因此半径对使用哪个报告站点没有影响。现有条目会自动更新，你设置过的任何半径都会被丢弃。无需采取任何操作。"}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/derekcentrico",rel:"noopener noreferrer",target:"_blank",children:"@derekcentrico"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/176740",rel:"noopener noreferrer",target:"_blank",children:"#176740"}),"）（",(0,t.jsx)(r.a,{href:"/integrations/airnow/",children:"AirNow documentation"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"Gardena Bluetooth"}),`
`,(0,t.jsxs)(r.p,{children:["阀门的 ",(0,t.jsx)(r.code,{children:"activation_reason"}),' 传感器现在报告一组固定值，而不是自由格式文本。如果你有匹配旧文本值的 自动化、脚本 或 "template" "templates"，请更新它们以匹配新值。']}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/elupus",rel:"noopener noreferrer",target:"_blank",children:"@elupus"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/177187",rel:"noopener noreferrer",target:"_blank",children:"#177187"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"Edifier Infrared"}),`
`,(0,t.jsx)(r.p,{children:"如果你为 R2000DB 或 R2730DB 音箱设置了 Edifier Infrared 集成，某些按钮被映射到了错误的红外代码（在 R2730DB 上，电源和静音被交换了）。映射现已更正并自动迁移。如果你围绕旧的、错误的按钮构建了 自动化 或 脚本，请更新它们以匹配。"}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/abmantis",rel:"noopener noreferrer",target:"_blank",children:"@abmantis"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/177472",rel:"noopener noreferrer",target:"_blank",children:"#177472"}),"）（",(0,t.jsx)(r.a,{href:"/integrations/edifier_infrared/",children:"Edifier Infrared documentation"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"Ohme"}),`
`,(0,t.jsx)(r.p,{children:"Ohme 能源传感器已被移除。它报告的是汽车电池中存储能量的估算值，而不是充电器输送的能量，这导致能源仪表盘出现令人困惑的跳变，而且供应商的 API 不再提供有用的值。"}),`
`,(0,t.jsxs)(r.p,{children:["如果你跟踪此传感器，请在功率传感器上使用 ",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/integration/index.html",children:"积分 - 黎曼和"})," 辅助元素 来估算能源。"]}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/dan-r",rel:"noopener noreferrer",target:"_blank",children:"@dan-r"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/174664",rel:"noopener noreferrer",target:"_blank",children:"#174664"}),"）（",(0,t.jsx)(r.a,{href:"/integrations/ohme/",children:"Ohme documentation"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"Paperless-ngx"}),`
`,(0,t.jsx)(r.p,{children:"Paperless-ngx 现在需要更新版本的 Paperless-ngx 服务器。最低支持的服务器版本已提高到 2.19，这也恢复了对 Paperless-ngx 3.0 的兼容性。如果你的 Paperless-ngx 服务器版本为 2.18 或更旧，请在更新 Home Assistant 之前更新它。"}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/IngmarStein",rel:"noopener noreferrer",target:"_blank",children:"@IngmarStein"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/176889",rel:"noopener noreferrer",target:"_blank",children:"#176889"}),"）（",(0,t.jsx)(r.a,{href:"/integrations/paperless_ngx/",children:"Paperless-ngx documentation"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"Robot vacuums"}),`
`,(0,t.jsxs)(r.p,{children:["已弃用的 ",(0,t.jsx)(r.code,{children:"battery_level"})," 属性已从多个集成的 vacuum 实体 中移除。如果你在 自动化、脚本 中或仪表盘上使用机器人吸尘器的电池电量，请改用吸尘器的电池传感器。"]}),`
`,(0,t.jsx)(r.p,{children:"这会影响以下集成："}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"/integrations/lg_thinq/",children:"LG ThinQ"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"/integrations/neato/",children:"Neato"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"/integrations/romy/",children:"Romy"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"/integrations/sharkiq/",children:"Shark IQ"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"/integrations/switchbot_cloud/",children:"SwitchBot Cloud"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"/integrations/template/",children:"Template"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"/integrations/tplink/",children:"TP-Link"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"/integrations/xiaomi_miio/",children:"Xiaomi Miio"})}),`
`]}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/gjohansson-ST",rel:"noopener noreferrer",target:"_blank",children:"@gjohansson-ST"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/175681",rel:"noopener noreferrer",target:"_blank",children:"#175681"}),"、",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/175684",rel:"noopener noreferrer",target:"_blank",children:"#175684"}),"、",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/175685",rel:"noopener noreferrer",target:"_blank",children:"#175685"}),"、",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/175686",rel:"noopener noreferrer",target:"_blank",children:"#175686"}),"、",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/175687",rel:"noopener noreferrer",target:"_blank",children:"#175687"}),"、",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/175688",rel:"noopener noreferrer",target:"_blank",children:"#175688"}),"、",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/175691",rel:"noopener noreferrer",target:"_blank",children:"#175691"}),"、",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/175764",rel:"noopener noreferrer",target:"_blank",children:"#175764"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"ScreenLogic"}),`
`,(0,t.jsxs)(r.p,{children:["用于配置 轮询 间隔的选项已从 ScreenLogic 中移除。Home Assistant 现在以固定间隔轮询该集成。如果你需要不同的更新频率，可以 ",(0,t.jsx)(r.a,{href:"/home-assistant/common-tasks/general/index.html#defining-a-custom-polling-interval",children:"设置自己的轮询间隔"})," 或使用 ",(0,t.jsx)(r.code,{children:"homeassistant.update_entity"})," 动作触发更新。"]}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/Pinball3D",rel:"noopener noreferrer",target:"_blank",children:"@Pinball3D"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/175576",rel:"noopener noreferrer",target:"_blank",children:"#175576"}),"）（",(0,t.jsx)(r.a,{href:"/integrations/screenlogic/",children:"ScreenLogic documentation"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"UniFi Protect"}),`
`,(0,t.jsx)(r.p,{children:"对 UniFi Protect AI Port 设备的支持已被移除。这些设备只暴露诊断传感器，且默认全部禁用，并且不属于该集成正在迁移到的 UniFi Protect 公共 API 的一部分。更新时，AI Port 设备及其传感器会被自动移除。你仍然可以直接在 UniFi Protect 中配置 AI Port。"}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/RaHehl",rel:"noopener noreferrer",target:"_blank",children:"@RaHehl"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/174378",rel:"noopener noreferrer",target:"_blank",children:"#174378"}),"）（",(0,t.jsx)(r.a,{href:"/integrations/unifiprotect/",children:"UniFi Protect documentation"}),"）"]}),`
`,(0,t.jsxs)(r.p,{children:["检测分数不再可用。检测二进制传感器（运动、人员、车辆、动物以及智能音频警报传感器）现在从 UniFi Protect 公共 API 获取状态，该 API 不携带每个事件的分数，因此它们的 ",(0,t.jsx)(r.code,{children:"event_score"})," 属性已消失，依赖它过滤的自动化需要另一个条件。事件 ID 和检测到的类型已移至新的 ",(0,t.jsx)(r.strong,{children:"运动检测"}),"、",(0,t.jsx)(r.strong,{children:"智能检测"})," 和 ",(0,t.jsx)(r.strong,{children:"声音检测"})," 事件实体。"]}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/RaHehl",rel:"noopener noreferrer",target:"_blank",children:"@RaHehl"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/174948",rel:"noopener noreferrer",target:"_blank",children:"#174948"}),"）（",(0,t.jsx)(r.a,{href:"/integrations/unifiprotect/",children:"UniFi Protect documentation"}),"）"]}),`
`,(0,t.jsx)(r.p,{children:"现在需要 UniFi Protect 7.1 或更新版本。在较旧的控制台上，该集成会报告版本过旧，而不是进行设置。将 UniFi Protect 更新到 7.1 或更新版本以继续使用它。"}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/RaHehl",rel:"noopener noreferrer",target:"_blank",children:"@RaHehl"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/177620",rel:"noopener noreferrer",target:"_blank",children:"#177620"}),"）（",(0,t.jsx)(r.a,{href:"/integrations/unifiprotect/",children:"UniFi Protect documentation"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"Volvo On Call"}),`
`,(0,t.jsxs)(r.p,{children:["Volvo On Call 集成已被移除。如果你有受支持的 Volvo，请改为设置更新的 ",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/volvo/index.html",children:"Volvo"})," 集成。"]}),`
`,(0,t.jsxs)(r.p,{children:["（",(0,t.jsx)(r.a,{href:"https://github.com/gjohansson-ST",rel:"noopener noreferrer",target:"_blank",children:"@gjohansson-ST"})," - ",(0,t.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/175677",rel:"noopener noreferrer",target:"_blank",children:"#175677"}),"）"]}),`
`]}),`
`,(0,t.jsxs)(r.p,{children:["如果你是自定义集成开发者，想了解可用于你的集成的更改和新功能：请务必关注我们的 ",(0,t.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/",rel:"noopener noreferrer",target:"_blank",children:"开发者博客"}),"。以下更改是此版本中最值得注意的："]}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2026/07/21/device-registry-single-config-entry",rel:"noopener noreferrer",target:"_blank",children:"设备被限制为单个配置条目且最多一个子条目"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2026/07/20/ai-policy",rel:"noopener noreferrer",target:"_blank",children:"介绍 Open Home Foundation AI 政策"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2026/07/03/media-source-search",rel:"noopener noreferrer",target:"_blank",children:"媒体源现在可以被搜索"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2026/07/05/modernizing-modbus",rel:"noopener noreferrer",target:"_blank",children:"在 Home Assistant 中现代化 Modbus"})}),`
`,(0,t.jsx)(r.li,{children:(0,t.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2026/07/22/button-standard-event-types",rel:"noopener noreferrer",target:"_blank",children:"按钮事件实体的标准事件类型"})}),`
`]}),`
`,(0,t.jsxs)(r.h2,{id:"所有更改",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#所有更改",children:"#"}),"所有更改"]}),`
`,(0,t.jsxs)(r.p,{children:["当然，此版本还有更多内容。你可以在此处找到所有更改的列表：",(0,t.jsx)(r.a,{href:"/home-assistant/changelogs/core-2026.8.html",children:"Home Assistant Core 2026.8 完整变更日志"}),"。"]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...s.R(),...e.components};return r?(0,t.jsx)(r,{...e,children:(0,t.jsx)(h,{...e})}):h(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2026-08-05-release-20268.md"]={toc:[{id:"让-home-assistant-更平易近人",text:"让 Home Assistant 更平易近人",depth:2},{id:"同样的-home-assistant去掉那个神奇的数字",text:"同样的 Home Assistant，去掉那个神奇的数字",depth:2},{id:"您现有的设置不受影响",text:"您现有的设置不受影响",depth:3},{id:"想更改端口我们为您准备好了",text:"想更改端口？我们为您准备好了",depth:3},{id:"这对-yaml-意味着什么",text:"这对 YAML 意味着什么",depth:3},{id:"少一些高级多一些平易近人",text:'少一些"高级"，多一些平易近人',depth:2},{id:"描述功能本身而非使用者",text:"描述功能本身，而非使用者",depth:3},{id:"就叫工具无需开发者身份",text:"就叫工具，无需开发者身份",depth:3},{id:"home-assistant-link探索更轻松",text:"Home Assistant Link，探索更轻松",depth:2},{id:"您的实体-id由您做主",text:"您的实体 ID，由您做主",depth:2},{id:"更整洁的设备管理方式",text:"更整洁的设备管理方式",depth:2},{id:"我们停不下来又加了触发器和条件",text:"我们停不下来，又加了触发器和条件",depth:2},{id:"集成",text:"集成",depth:2},{id:"新增集成",text:"新增集成",depth:3},{id:"现有集成的显著改进",text:"现有集成的显著改进",depth:3},{id:"集成质量等级成就",text:"集成质量等级成就",depth:3},{id:"现在可以从-ui-进行设置",text:"现在可以从 UI 进行设置",depth:3},{id:"告别以下集成",text:"告别以下集成",depth:3},{id:"其他值得关注的变更",text:"其他值得关注的变更",depth:2},{id:"告诉我们设置体验如何",text:"告诉我们设置体验如何",depth:3},{id:"更宽敞的模板编辑器",text:"更宽敞的模板编辑器",depth:3},{id:"点击精准落在您想要的位置",text:"点击精准落在您想要的位置",depth:3},{id:"值得信赖的组合电量",text:"值得信赖的组合电量",depth:3},{id:"搜索您的媒体",text:"搜索您的媒体",depth:3},{id:"更快找到您喜欢的卡片",text:"更快找到您喜欢的卡片",depth:3},{id:"z-wave-门锁凭据妥善管理",text:"Z-Wave 门锁凭据，妥善管理",depth:3},{id:"还有更多",text:"还有更多",depth:3},{id:"补丁版本",text:"补丁版本",depth:2},{id:"202681---8-月-7-日",text:"2026.8.1 - 8 月 7 日",depth:3},{id:"202682---8-月-14-日",text:"2026.8.2 - 8 月 14 日",depth:3},{id:"202683---8月21日",text:"2026.8.3 - 8月21日",depth:3},{id:"需要帮助加入社区",text:"需要帮助？加入社区",depth:2},{id:"向后不兼容的更改",text:"向后不兼容的更改",depth:2},{id:"所有更改",text:"所有更改",depth:2}],title:"2026.8: Approachable by design",headingTitle:"2026.8: Approachable by design",frontmatter:{title:"2026.8: Approachable by design",description:"更平易近人的 Home Assistant：更少的技术术语、更简单的 Web 服务器设置、重新设计的 Home Assistant Link 页面、更简单的实体 ID 重命名、更清爽的设备管理、更多触发器和条件，以及全新集成！ 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"更平易近人的 Home Assistant：更少的技术术语、更简单的 Web 服务器设置、重新设计的 Home Assistant Link 页面、更简单的实体 ID 重命名、更清爽的设备管理、更多触发器和条件，以及全新集成！ 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},n.d(r,{},{default:a})}}]);