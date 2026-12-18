"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["f9l"],{nQ(s,n,e){e.N(n);var i=e.r("X1"),r=e.r("l"),l=e.r("A");function a(s){let n={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(n.h1,{id:"analytics",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#analytics",children:"#"}),"Analytics"]}),`
`,(0,i.jsxs)(n.p,{children:[(0,i.jsx)(n.strong,{children:"Analytics"})," 集成 允许你自愿将 Home Assistant 安装的使用信息与 Home Assistant 项目共享。汇总结果发布在 ",(0,i.jsx)(n.a,{href:"https://analytics.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"analytics.home-assistant.io"}),"。这些数据有助于项目决定将开发精力集中在哪些方面，并且在倡导产品中的本地控制和注重隐私的功能时，为制造商提供具体的数字。"]}),`
`,(0,i.jsx)(l.P,{type:"important",title:"Important",children:(0,i.jsx)(n.p,{children:`
共享分析数据完全是可选的。除非你明确选择加入，否则不会从你的安装发送任何内容，并且你可以随时更改共享的内容或将其关闭。只有汇总的匿名总计数据会公开发布。你个人的安装永远不会从公开数据中被识别出来。`})}),`
`,(0,i.jsxs)(n.h2,{id:"为什么要共享",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为什么要共享",children:"#"}),"为什么要共享？"]}),`
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsx)(n.li,{children:"塑造路线图：集成使用数量有助于 Home Assistant 团队确定优先改进、重写或扩展哪些集成。"}),`
`,(0,i.jsx)(n.li,{children:"为开放家居发声：当团队与制造商沟通时，像“有 X 千名 Home Assistant 用户拥有设备 Y”这样的具体数字比轶事更有说服力。这直接促成了制造商添加本地 API、本地控制和尊重隐私的功能。"}),`
`,(0,i.jsxs)(n.li,{children:["帮助其他用户发现集成：",(0,i.jsx)(n.a,{href:"https://analytics.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"analytics.home-assistant.io"})," 上的公开仪表盘让任何人都能看到哪些集成和设备受欢迎，这可以帮助新用户决定尝试什么。"]}),`
`]}),`
`,(0,i.jsxs)(n.h2,{id:"启用分析",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#启用分析",children:"#"}),"启用分析"]}),`
`,(0,i.jsxs)(n.p,{children:["你可以在初始设置期间选择加入，也可以在之后随时通过前往 ",(0,i.jsx)(n.a,{href:"https://my.home-assistant.io/redirect/analytics/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(n.img,{src:"https://my.home-assistant.io/badges/analytics.svg",alt:"Open 设置 > 系统 > 分析 in your Home Assistant instance."})})," 来选择加入。"]}),`
`,(0,i.jsx)(n.p,{children:(0,i.jsx)(n.a,{href:"https://my.home-assistant.io/redirect/analytics/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(n.img,{src:"https://my.home-assistant.io/badges/analytics.svg",alt:"Open Analytics in your Home Assistant instance."})})}),`
`,(0,i.jsx)(n.p,{children:"启用后，数据会在 Home Assistant 启动 15 分钟后发送，之后在运行期间每 24 小时发送一次。发送的确切数据也会打印到你的日志中，因此你可以随时查看共享了什么。"}),`
`,(0,i.jsxs)(n.h2,{id:"可以共享的内容",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可以共享的内容",children:"#"}),"可以共享的内容"]}),`
`,(0,i.jsx)(n.p,{children:"分析分为几个独立的选项，以便你可以准确选择你愿意共享的内容。下面描述了每个选项。"}),`
`,(0,i.jsxs)(n.h3,{id:"基本分析",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#基本分析",children:"#"}),"基本分析"]}),`
`,(0,i.jsx)(n.p,{children:"基本分析包括："}),`
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsx)(n.li,{children:"你安装的唯一标识符，以便每个安装只被计数一次。"}),`
`,(0,i.jsx)(n.li,{children:"你正在运行的 Home Assistant 版本。"}),`
`,(0,i.jsx)(n.li,{children:"Home Assistant 安装类型。"}),`
`,(0,i.jsxs)(n.li,{children:["你的国家代码，在服务器端从你的 IP 地址推导得出。例如，挪威为 ",(0,i.jsx)(n.code,{children:'"NO"'}),`。
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:["如果你位于美国，这还会包括地区（州）代码，例如，科罗拉多为 ",(0,i.jsx)(n.code,{children:'"CO"'}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(n.p,{children:"如果你的系统包含 Supervisor，这还会包含："}),`
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsx)(n.li,{children:"你的安装是否受支持"}),`
`,(0,i.jsx)(n.li,{children:"你的安装是否健康"}),`
`,(0,i.jsx)(n.li,{children:"你的安装架构"}),`
`]}),`
`,(0,i.jsx)(n.p,{children:"如果你运行的是 Home Assistant Operating System，这还会包含："}),`
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsx)(n.li,{children:"你正在使用的板卡类型"}),`
`,(0,i.jsx)(n.li,{children:"操作系统的版本"}),`
`]}),`
`,(0,i.jsxs)(n.details,{children:[`
`,(0,i.jsx)(n.summary,{children:"示例负载"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(n.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(n.code,{children:[(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "uuid"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "12a3456bc78d90123ef4567g789012h3"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "version"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2026.12.0"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "installation_type"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Home Assistant OS"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "supervisor"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "healthy"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "supported"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "arch"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "amd64"'})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "operating_system"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "board"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "odroid-n2"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "version"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"{{site.data.version_data.hassos['odroid-n2']}}\""})]}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`]}),`
`,(0,i.jsxs)(n.h3,{id:"使用情况分析",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用情况分析",children:"#"}),"使用情况分析"]}),`
`,(0,i.jsx)(n.p,{children:(0,i.jsx)(n.em,{children:"需要启用基本分析。"})}),`
`,(0,i.jsx)(n.p,{children:"使用情况分析包括："}),`
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsx)(n.li,{children:"你所有核心集成的名称。"}),`
`,(0,i.jsx)(n.li,{children:"你所有自定义集成的名称和版本（如果你有的话）。"}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.a,{href:"/home-assistant/integrations/recorder.html",children:"recorder 集成"}),"使用的数据库引擎的名称和版本。"]}),`
`,(0,i.jsxs)(n.li,{children:["是否配置了",(0,i.jsx)(n.a,{href:"/home-assistant/integrations/energy.html",children:"能源集成"}),"。"]}),`
`,(0,i.jsxs)(n.li,{children:["是否配置了 ",(0,i.jsx)(n.a,{href:"/home-assistant/integrations/http/index.html#ssl_certificate",children:"HTTP 证书"}),"。"]}),`
`]}),`
`,(0,i.jsx)(n.p,{children:"如果你的系统包含 Supervisor，这还会包含："}),`
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[`Home Assistant 中的每个应用（以前称为加载项）
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsx)(n.li,{children:"名称"}),`
`,(0,i.jsx)(n.li,{children:"版本"}),`
`,(0,i.jsx)(n.li,{children:"是否启用了保护模式"}),`
`,(0,i.jsx)(n.li,{children:"是否启用了自动更新"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(n.p,{children:["关于保护模式和自动更新的作用，请参阅",(0,i.jsx)(n.a,{href:"/home-assistant/common-tasks/os/apps/index.html#app-options",children:"应用选项"}),"。"]}),`
`,(0,i.jsxs)(n.details,{children:[`
`,(0,i.jsx)(n.summary,{children:"示例负载"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(n.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(n.code,{children:[(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "uuid"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "12a3456bc78d90123ef4567g789012h3"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "version"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2026.12.0"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "installation_type"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Home Assistant OS"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "supervisor"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "healthy"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "supported"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "arch"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "amd64"'})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "operating_system"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "board"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "odroid-n2"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "version"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"{{site.data.version_data.hassos['odroid-n2']}}\""})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "integrations"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"awesome_integration"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "addons"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ["})]}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"      {"})}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'          "slug"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "awesome_addon"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'          "protected"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'          "version"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "1.0.0"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'          "auto_update"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"      }"})}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  ]"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "energy"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "configured"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "recorder"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "engine"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "sqlite"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "version"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "123"'})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "certificate"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`]}),`
`,(0,i.jsxs)(n.h3,{id:"统计",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#统计",children:"#"}),"统计"]}),`
`,(0,i.jsx)(n.p,{children:(0,i.jsx)(n.em,{children:"需要启用基本分析。"})}),`
`,(0,i.jsx)(n.p,{children:"统计仅包括计数，不包括名称。具体包括："}),`
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsx)(n.li,{children:"集成数量。"}),`
`,(0,i.jsx)(n.li,{children:"用户数量。"}),`
`,(0,i.jsx)(n.li,{children:"实体数量。"}),`
`,(0,i.jsx)(n.li,{children:"自动化数量。"}),`
`]}),`
`,(0,i.jsx)(n.p,{children:"如果你的系统包含 Supervisor，这还会包含："}),`
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsx)(n.li,{children:"Home Assistant 中安装的应用数量。"}),`
`]}),`
`,(0,i.jsxs)(n.details,{children:[`
`,(0,i.jsx)(n.summary,{children:"示例负载"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(n.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(n.code,{children:[(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "uuid"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "12a3456bc78d90123ef4567g789012h3"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "version"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2026.12.0"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "installation_type"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Home Assistant OS"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "supervisor"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "healthy"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "supported"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "arch"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "amd64"'})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "operating_system"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "board"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "odroid-n2"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "version"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"{{site.data.version_data.hassos['odroid-n2']}}\""})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "state_count"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "automation_count"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 2"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "integration_count"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 3"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "addon_count"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 4"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "user_count"'}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 5"})]}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`]}),`
`,(0,i.jsxs)(n.h3,{id:"诊断",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#诊断",children:"#"}),"诊断"]}),`
`,(0,i.jsxs)(n.p,{children:["如果启用，当发生意外错误时会收集崩溃报告并上传到 ",(0,i.jsx)(n.a,{href:"https://sentry.io",rel:"noopener noreferrer",target:"_blank",children:"Sentry"}),"。这些报告有助于开发者修复错误并提高性能和稳定性。"]}),`
`,(0,i.jsxs)(n.p,{children:["崩溃报告仅对 Home Assistant Core 开发者可见。此选项目前仅限于 Home Assistant Supervisor 和 ",(0,i.jsx)(n.a,{href:"https://github.com/home-assistant/os-agent",rel:"noopener noreferrer",target:"_blank",children:"OS-Agent"}),"。"]}),`
`,(0,i.jsxs)(n.h2,{id:"数据存储和处理",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据存储和处理",children:"#"}),"数据存储和处理"]}),`
`,(0,i.jsxs)(n.p,{children:["所有数据由 Home Assistant Analytics Receiver 接收和处理。源代码可在 ",(0,i.jsx)(n.a,{href:"https://github.com/home-assistant/analytics.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"GitHub 上的 analytics.home-assistant.io"})," 获取。"]}),`
`,(0,i.jsx)(n.p,{children:"当你的安装发送负载时，该负载包含一个唯一标识符。此标识符仅用于确保你的安装只被计数一次，并确保重复提交不会使总计数据虚增。"}),`
`,(0,i.jsxs)(n.p,{children:["你的数据存储在 ",(0,i.jsx)(n.a,{href:"https://www.cloudflare.com/products/kv/",rel:"noopener noreferrer",target:"_blank",children:"Cloudflare 的 Key-Value 存储"}),"中，自上次更新起最长保留 60 天。如果你的安装停止发送数据，该条目将在此期限后自动移除。"]}),`
`,(0,i.jsxs)(n.p,{children:["只有汇总和匿名的总计数据会在 ",(0,i.jsx)(n.a,{href:"https://analytics.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"analytics.home-assistant.io"})," 上公开。每个安装的原始负载永远不会被发布。"]}),`
`,(0,i.jsx)(n.p,{children:"以下是一个示例，说明信息在服务器上如何存储："}),`
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:(0,i.jsx)(n.code,{children:'"uuid'})}),"：{'version': '2026.12.0', 'installation_type': 'Home Assistant OS', 'country': 'NO'}"]}),`
`]}),`
`,(0,i.jsxs)(n.h2,{id:"更改或禁用分析",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改或禁用分析",children:"#"}),"更改或禁用分析"]}),`
`,(0,i.jsxs)(n.p,{children:["你可以随时通过前往 ",(0,i.jsx)(n.a,{href:"https://my.home-assistant.io/redirect/analytics/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(n.img,{src:"https://my.home-assistant.io/badges/analytics.svg",alt:"Open 设置 > 系统 > 分析 in your Home Assistant instance."})})," 来更改你要共享的选项。禁用某个选项会立即生效。与你的安装相关的任何数据将在 60 天无更新后从接收器中移除。"]})]})}function o(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:n}={...r.R(),...s.components};return n?(0,i.jsx)(n,{...s,children:(0,i.jsx)(a,{...s})}):a(s)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fanalytics.md"]={toc:[{id:"为什么要共享",text:"为什么要共享？",depth:2},{id:"启用分析",text:"启用分析",depth:2},{id:"可以共享的内容",text:"可以共享的内容",depth:2},{id:"基本分析",text:"基本分析",depth:3},{id:"使用情况分析",text:"使用情况分析",depth:3},{id:"统计",text:"统计",depth:3},{id:"诊断",text:"诊断",depth:3},{id:"数据存储和处理",text:"数据存储和处理",depth:2},{id:"更改或禁用分析",text:"更改或禁用分析",depth:2}],title:"Analytics",headingTitle:"Analytics",frontmatter:{title:"Analytics",ha_release:2021.4,ha_domain:"analytics",ha_integration_type:"system",ha_iot_class:"Cloud Push",ha_quality_scale:"internal",ha_config_flow:!0,ha_codeowners:["@home-assistant/core"],description:"共享系统分析和诊断数据 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"共享系统分析和诊断数据 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},e.d(n,{},{default:o})}}]);