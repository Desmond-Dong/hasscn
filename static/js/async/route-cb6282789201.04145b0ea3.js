"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["0d4"],{bct(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l"),l=i.r("A");function a(s){let e={a:"a",abbr:"abbr",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",h5:"h5",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"排查配置问题",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#排查配置问题",children:"#"}),"排查配置问题"]}),`
`,(0,n.jsx)(e.p,{children:"在配置 Home Assistant 时，你可能会遇到问题。例如，某个集成没有显示出来，或者行为异常。本页将讨论一些最常见的问题。"}),`
`,(0,n.jsx)(e.p,{children:"在我们深入常见问题之前，请确保你知道自己的配置目录在哪里。Home Assistant 启动时会打印出它正在使用的配置目录。"}),`
`,(0,n.jsxs)(e.p,{children:["每当集成或配置选项产生警告时，该警告都会存储在",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/logger/index.html#viewing-logs",children:"日志"}),"中。"]}),`
`,(0,n.jsxs)(e.h2,{id:"我的集成没有显示出来",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我的集成没有显示出来",children:"#"}),"我的集成没有显示出来"]}),`
`,(0,n.jsxs)(e.p,{children:["当某个集成没有显示出来时，可能有多种不同情况。在尝试以下任何步骤之前，请务必查看",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/logger/index.html#viewing-logs",children:"日志"}),"，看看是否有与你正在尝试设置的集成相关的错误。"]}),`
`,(0,n.jsx)(e.p,{children:"如果你的配置文件中存在错误条目，可以使用下面的配置检查命令来帮助找出它们。"}),`
`,(0,n.jsxs)(e.h3,{id:"配置问题",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置问题",children:"#"}),"配置问题"]}),`
`,(0,n.jsxs)(e.p,{children:["Home Assistant 最常见的问题之一，是 ",(0,n.jsx)(e.code,{children:"configuration.yaml"})," 或其他配置文件无效。要找出问题，请在 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_yaml/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_yaml.svg",alt:"Open Settings > Tools > YAML in your Home Assistant instance."})})," > ",(0,n.jsx)(e.strong,{children:"检查配置"})," 下检查你的配置。你也可以从命令行运行配置检查："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#running-a-configuration-check-from-the-cli",children:"Home Assistant Operating System"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/container/index.html#configuration-check",children:"Home Assistant Container"})}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"Home Assistant 报告配置无效"}),`
`,(0,n.jsxs)(e.h4,{id:"症状出现invalid-config-for错误",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状出现invalid-config-for错误",children:"#"}),"症状：出现“Invalid config for”错误"]}),`
`,(0,n.jsxs)(e.p,{children:["配置检查或日志会显示以 ",(0,n.jsx)(e.code,{children:"Invalid config for"})," 开头的错误，后面跟着集成名称。例如：",(0,n.jsx)(e.code,{children:"Invalid config for 'example' at configuration.yaml, line 12: required key 'host' not provided"}),"。"]}),`
`,(0,n.jsxs)(e.h5,{id:"描述",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,n.jsx)(e.p,{children:"该集成的配置与集成所期望的不匹配。例如，缺少必需设置、选项拼写错误，或值的类型错误。错误通常会显示问题所在的文件和行号。"}),`
`,(0,n.jsxs)(e.h5,{id:"解决方法",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsx)(e.li,{children:"打开错误中提到的文件，并转到它提到的行。"}),`
`,(0,n.jsxs)(e.li,{children:["将配置与该集成的文档进行比较。你可以在",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/index.html",children:"集成页面"}),`上找到该文档。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果缺少必需设置，请添加它。"}),`
`,(0,n.jsx)(e.li,{children:"如果某个选项无效，请检查其拼写。错误通常会提示你原本想用的选项。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["如果你不确定 YAML 结构是否正确，请使用在线工具检查，例如 ",(0,n.jsx)(e.a,{href:"https://yaml-online-parser.appspot.com/",rel:"noopener noreferrer",target:"_blank",children:"YAML 在线解析器"})," 或 ",(0,n.jsx)(e.a,{href:"https://codebeautify.org/yaml-validator/",rel:"noopener noreferrer",target:"_blank",children:"YAML 验证器"}),"。要了解常见的 YAML 错误，请阅读 SaltStack 编写的 ",(0,n.jsx)(e.a,{href:"https://docs.saltproject.io/en/latest/topics/troubleshooting/yaml_idiosyncrasies.html",rel:"noopener noreferrer",target:"_blank",children:"YAML IDIOSYNCRASIES"}),"。其中的示例专门针对 SaltStack，但它们很好地解释了 YAML 问题。"]}),`
`,(0,n.jsx)(e.li,{children:"再次检查你的配置。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"多个同名部分中只有一个生效"}),`
`,(0,n.jsxs)(e.h4,{id:"症状contains-duplicate-key",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状contains-duplicate-key",children:"#"}),"症状：“contains duplicate key”"]}),`
`,(0,n.jsxs)(e.p,{children:["你多次添加了同一个顶层配置段，例如两次添加 ",(0,n.jsx)(e.code,{children:"sensor:"}),"，而其中只有一个生效。日志会显示类似 ",(0,n.jsx)(e.code,{children:'YAML file configuration.yaml contains duplicate key "sensor". Check lines 10 and 20'})," 的警告。"]}),`
`,(0,n.jsxs)(e.h5,{id:"描述-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,n.jsx)(e.p,{children:"一个 YAML 文件中每个顶层配置段只能出现一次。如果某个配置段出现两次，Home Assistant 只会使用最后一个。"}),`
`,(0,n.jsxs)(e.h5,{id:"解决方法-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,n.jsx)(e.p,{children:"将这些配置段合并为一个，并在其下列出每个平台："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"sensor"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"platform"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" forecast"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"    ..."})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"platform"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" bitcoin"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"    ..."})})]})})}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"Home Assistant 无法读取配置文件"}),`
`,(0,n.jsxs)(e.h4,{id:"症状utf-8-codec-cant-decode-byte",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状utf-8-codec-cant-decode-byte",children:"#"}),"症状：“'utf-8' codec can't decode byte”"]}),`
`,(0,n.jsxs)(e.p,{children:["日志会显示类似 ",(0,n.jsx)(e.code,{children:"Unable to read file configuration.yaml: 'utf-8' codec can't decode byte"})," 的错误。"]}),`
`,(0,n.jsxs)(e.h5,{id:"描述-2",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,n.jsxs)(e.p,{children:["所有配置文件（包括 ",(0,n.jsx)(e.code,{children:"configuration.yaml"}),"）都必须以 UTF-8 编码保存。某些编辑器会以不同的编码保存文件，例如当文件包含特殊字符时。"]}),`
`,(0,n.jsxs)(e.h5,{id:"解决方法-2",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,n.jsx)(e.p,{children:"在文本编辑器中打开错误中提到的文件，并再次以 UTF-8 编码保存。"}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"验证配置时出现意外错误"}),`
`,(0,n.jsxs)(e.h4,{id:"症状unexpected-error-calling-config-validator",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状unexpected-error-calling-config-validator",children:"#"}),"症状：“Unexpected error calling config validator”"]}),`
`,(0,n.jsxs)(e.p,{children:["当你检查配置时，会看到以 ",(0,n.jsx)(e.code,{children:"Unexpected error calling config validator:"})," 开头的错误。随后日志会显示 ",(0,n.jsx)(e.code,{children:"Unexpected error validating config"}),"。"]}),`
`,(0,n.jsxs)(e.h5,{id:"描述-3",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-3",children:"#"}),"描述"]}),`
`,(0,n.jsx)(e.p,{children:"检查你的某个集成配置的代码意外停止了，而不是报告哪里出错。这通常是由集成（往往是自定义集成）中的缺陷，或集成不期望的配置造成的。"}),`
`,(0,n.jsxs)(e.h5,{id:"解决方法-3",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-3",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/logs/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/logs.svg",alt:"Open Settings > System > Logs in your Home Assistant instance."})}),"，并打开 ",(0,n.jsx)(e.code,{children:"Unexpected error validating config"}),` 条目。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["该条目由 ",(0,n.jsx)(e.code,{children:"homeassistant.helpers.check_config"})," 记录，因此它看起来可能像是 Home Assistant 本身的问题。"]}),`
`,(0,n.jsxs)(e.li,{children:["要找出导致该错误的集成，请在完整错误中查找类似 ",(0,n.jsx)(e.code,{children:"custom_components/<name>/"}),"（用于自定义集成）或 ",(0,n.jsx)(e.code,{children:"homeassistant/components/<name>/"}),"（用于内置集成）的路径。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.li,{children:"检查该集成的 YAML 配置是否有错误，例如值放错位置或值类型错误。将其与该集成的文档进行比较。"}),`
`,(0,n.jsx)(e.li,{children:"如果它是自定义集成，请将其更新到最新版本。如果错误仍然存在，请向该自定义集成的作者报告。"}),`
`,(0,n.jsxs)(e.li,{children:["如果它是内置集成，并且你的配置看起来正确，请",(0,n.jsx)(e.a,{href:"/home-assistant/help/reporting_issues/index.html",children:"报告问题"}),"，并附上日志中的错误。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"集成无法安装其依赖项"}),`
`,(0,n.jsxs)(e.h4,{id:"症状出现requirements-for--not-found错误",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状出现requirements-for--not-found错误",children:"#"}),"症状：出现“Requirements for … not found”错误"]}),`
`,(0,n.jsxs)(e.p,{children:["集成无法启动，日志会显示类似 ",(0,n.jsx)(e.code,{children:"Setup failed for 'example': Requirements for example not found"})," 的错误。"]}),`
`,(0,n.jsxs)(e.h5,{id:"描述-4",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-4",children:"#"}),"描述"]}),`
`,(0,n.jsx)(e.p,{children:"几乎所有集成都会使用额外的软件包来与你的设备和服务通信。Home Assistant 在设置集成时会安装这些软件包。有时它无法安装它们，例如因为没有互联网连接。"}),`
`,(0,n.jsxs)(e.h5,{id:"解决方法-4",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-4",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsx)(e.li,{children:"确保 Home Assistant 已连接到互联网。"}),`
`,(0,n.jsx)(e.li,{children:"重启 Home Assistant，并检查问题是否仍然存在。"}),`
`,(0,n.jsxs)(e.li,{children:["如果仍然存在，请查看",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/logger/index.html#viewing-logs",children:"日志"}),"，了解有关该错误的更多详细信息。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果找不到原因，请",(0,n.jsx)(e.a,{href:"/home-assistant/help/reporting_issues/index.html",children:"报告问题"}),"，并附上日志中的错误。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"集成停止工作"}),`
`,(0,n.jsxs)(e.h4,{id:"症状集成无法工作或在一段时间后停止工作",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状集成无法工作或在一段时间后停止工作",children:"#"}),"症状：集成无法工作，或在一段时间后停止工作"]}),`
`,(0,n.jsx)(e.p,{children:"某个集成在你设置好后立即无法工作，或者在 Home Assistant 运行一段时间后停止工作。"}),`
`,(0,n.jsxs)(e.h5,{id:"描述-5",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-5",children:"#"}),"描述"]}),`
`,(0,n.jsx)(e.p,{children:"这可能有许多原因，例如设备或服务的问题、网络问题，或集成中的缺陷。"}),`
`,(0,n.jsxs)(e.h5,{id:"解决方法-5",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-5",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"#checking-the-health-of-an-integration",children:"检查该集成的健康状况"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["查看",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/logger/index.html#viewing-logs",children:"日志"}),`，了解与该集成相关的错误。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["要获取更多详细信息，请为该集成",(0,n.jsx)(e.a,{href:"#enabling-debug-logging",children:"开启调试日志记录"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.li,{children:"查看该集成文档页面上的故障排查部分。"}),`
`,(0,n.jsxs)(e.li,{children:["如果找不到原因，请",(0,n.jsx)(e.a,{href:"/home-assistant/help/reporting_issues/index.html",children:"报告问题"}),"，并附上日志。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h4,{id:"多个文件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#多个文件",children:"#"}),"多个文件"]}),`
`,(0,n.jsxs)(e.p,{children:["如果你的设置使用多个文件，请确保指针正确，并且文件的格式有效。理解不同类型的 ",(0,n.jsx)(e.code,{children:"!include"})," 以及每个文件的内容应如何组织很重要——有关将配置拆分为多个文件的各种方法的更多信息，请参见",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/splitting_configuration.html",children:"此处"}),"。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"light"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" !include"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" devices/lights.yaml"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"sensor"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" !include"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" devices/sensors.yaml"})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"lights.yaml"})," 的内容（注意其中不包含 ",(0,n.jsx)(e.code,{children:"light:"}),"）："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"platform"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" hyperion"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  host"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 192.168.1.98"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"  ..."})})]})})}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"sensors.yaml"})," 的内容："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"platform"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" mqtt"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  name"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Room Humidity"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  state_topic"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "room/humidity"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"platform"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" mqtt"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  name"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Door Motion"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  state_topic"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "door/motion"'})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"  ..."})})]})})}),`
`,(0,n.jsx)(l.P,{type:"note",title:"Note",children:(0,n.jsx)(e.p,{children:`
每当你报告问题时，请注意我们是志愿者，无法接触世界上的每一台设备，也没有无限的时间来修复所有问题。`})}),`
`,(0,n.jsxs)(e.h3,{id:"实体名称",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体名称",children:"#"}),"实体名称"]}),`
`,(0,n.jsx)(e.p,{children:"实体名称中唯一有效的字符是："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"小写字母"}),`
`,(0,n.jsx)(e.li,{children:"数字"}),`
`,(0,n.jsx)(e.li,{children:"下划线"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"实体名称不得以下划线开头或结尾。如果你从 UI 使用其他字符创建实体，Home Assistant 会验证名称。如果你直接在 YAML 文件中更改名称，那么 Home Assistant 可能不会为该实体生成错误。但是，尝试使用该实体会生成错误（也可能静默失败）。"}),`
`,(0,n.jsxs)(e.p,{children:["有关如何更改实体名称的说明，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html",children:"自定义实体"}),"一节。"]}),`
`,(0,n.jsxs)(e.h2,{id:"使用-ai-进行故障排查",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-ai-进行故障排查",children:"#"}),"使用 AI 进行故障排查"]}),`
`,(0,n.jsxs)(e.p,{children:["AI 可以帮助你查明某个 集成 为什么无法工作。你可以在 Assist 中向 对话代理 提问，或向 AI app（例如 Claude 或 ChatGPT）提问。借助 ",(0,n.jsx)(e.strong,{children:"Home Assistant"})," 的 AI 工具 集合，对话代理或 AI 应用可以读取你的日志、集成状态以及有关你系统的信息。你可以按照",(0,n.jsx)(e.a,{href:"#debug-logs-and-diagnostics",children:"调试日志和诊断"}),"中的步骤检查答案。AI 还可以帮助你配置 Home Assistant。有关详细信息，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/general/configuring-with-ai/index.html",children:"使用 AI 配置 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:[`:::important
`,(0,n.jsx)(e.strong,{children:"共享敏感信息的风险"})]}),`
`,(0,n.jsxs)(e.p,{children:["对话代理或 AI 应用会将其读取的内容发送给其 AI 提供商。这包括你的日志。",(0,n.jsx)(e.strong,{children:"获取日志"})," AI 工具会屏蔽看起来像凭据的值，但它无法识别所有机密。日志还可能包含其他敏感信息。例如，日志可能包含 IP 地址、用户名或你的位置。"]}),`
`,(0,n.jsx)(e.p,{children:"为避免这种情况："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["提问前，请检查日志中包含什么。有关详细信息，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/general/logs/index.html#sensitive-information-in-logs",children:"日志中的敏感信息"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"在不需要调试日志记录时将其关闭。调试日志通常包含更多敏感信息。"}),`
`,(0,n.jsxs)(e.li,{children:["使用本地 AI 模型。这样你的日志就不会离开你的网络。例如，使用来自 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/ollama/index.html",children:"Ollama"})," 的对话代理，它在你家中的计算机上运行 AI 模型。对于 AI 应用，请参阅",(0,n.jsx)(e.a,{href:"#asking-an-ai-app",children:"向 AI 应用提问"}),`。
:::`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"在-assist-中向对话代理提问",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-assist-中向对话代理提问",children:"#"}),"在 Assist 中向对话代理提问"]}),`
`,(0,n.jsxs)(e.p,{children:["你可以在 Home Assistant 的 Assist 对话框中向对话代理提问。",(0,n.jsx)(e.strong,{children:"Home Assistant"})," AI 工具还可以在不先询问你的情况下更改内容。例如，它们可以重新加载集成或执行动作。有关详细信息，请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/llm/index.html#sets-of-ai-tools",children:"AI 工具集"}),"。"]}),`
`,(0,n.jsx)(e.p,{children:"先决条件："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"Home Assistant 中的管理员账户。"}),`
`,(0,n.jsxs)(e.li,{children:["一个其对话代理使用 ",(0,n.jsx)(e.strong,{children:"Home Assistant"})," AI 工具集的助手。有关步骤，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/llm/index.html#setting-up-a-separate-assistant-for-the-home-assistant-ai-tools",children:"为 Home Assistant AI 工具设置单独的助手"}),"。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"要在 Assist 中向对话代理提问："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["在仪表盘右上角，选择 ",(0,n.jsx)(e.strong,{children:"Assist"}),` [mdi:comment-processing-outline]。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["在窄屏幕上，它位于 ",(0,n.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical] 下。在计算机上，你也可以按 ",(0,n.jsx)(e.kbd,{children:"A"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.li,{children:"在对话框顶部，选择助手的名称，并选择使用 Home Assistant AI 工具的助手。"}),`
`,(0,n.jsxs)(e.li,{children:[`描述问题，并询问其原因。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"例如，询问“为什么我的集成不工作？”或“日志中有哪些错误？”"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["可选：要查看对话代理查看了什么，请在答案上方选择 ",(0,n.jsx)(e.strong,{children:"显示详情"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：详情会列出对话代理使用的 AI 工具，以及它得到的结果。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`在根据答案采取行动之前，请先检查答案。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["对话代理可能会出错。请将其答案与",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/general/logs/index.html",children:"日志"}),"进行比较。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"向-ai-应用提问",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#向-ai-应用提问",children:"#"}),"向 AI 应用提问"]}),`
`,(0,n.jsxs)(e.p,{children:["你也可以向 AI app 提问。例如，你可以询问 Claude、ChatGPT、Claude Code、Codex 或 OpenCode。AI 应用通过 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/mcp_server/index.html",children:"Model Context Protocol"})," 集成连接到 Home Assistant。然后，它使用与对话代理相同的 AI 工具。"]}),`
`,(0,n.jsxs)(e.p,{children:["要让日志保留在你的网络中，请使用带有本地 AI 模型的 AI 应用。例如，OpenCode 可以使用你家中计算机上 Ollama 服务器中的模型。有关步骤，请参阅 Ollama 文档中的 ",(0,n.jsx)(e.a,{href:"https://docs.ollama.com/integrations/opencode",rel:"noopener noreferrer",target:"_blank",children:"OpenCode"}),"。"]}),`
`,(0,n.jsx)(e.p,{children:"先决条件："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"Home Assistant 中的管理员账户。"}),`
`,(0,n.jsxs)(e.li,{children:["支持 ",(0,n.jsx)(e.abbr,{title:"Model Context Protocol",children:"MCP"})," 服务器的 AI 应用。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"要向 AI 应用提问："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`将你的 AI 应用连接到 Home Assistant，并使用管理员账户登录。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["有关步骤，请参阅 Model Context Protocol 文档中的",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/mcp_server/index.html#prerequisites",children:"先决条件"}),"和",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/mcp_server/index.html#client-configuration",children:"客户端配置"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["使用 ",(0,n.jsx)(e.strong,{children:"主 URL"}),"。各个单独的 URL 会忽略集成的配置选项，包括 ",(0,n.jsx)(e.strong,{children:"只读"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["AI 应用需要 ",(0,n.jsx)(e.strong,{children:"Home Assistant"})," AI 工具集。当你启用该集成时，主 URL 会包含它。如果你之前已设置好，请检查 ",(0,n.jsx)(e.strong,{children:"公开所有 AI 工具"})," 是否已开启，或 ",(0,n.jsx)(e.strong,{children:"AI 工具"})," 下是否已选择 ",(0,n.jsx)(e.strong,{children:"Home Assistant"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["可选：要阻止 AI 应用更改任何内容，请开启 ",(0,n.jsx)(e.strong,{children:"只读"}),"。有关详细信息，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/mcp_server/index.html#configuration-options",children:"配置选项"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"此选项仅适用于主 URL。各个单独的 URL 会忽略它。"}),`
`,(0,n.jsx)(e.li,{children:"结果：AI 应用仍然可以读取你的日志，但无法更改任何内容。例如，它无法重新加载集成或执行动作。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`在 AI 应用中描述问题，并询问其原因。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"例如，询问“为什么我的集成不工作？”或“日志中有哪些错误？”"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`在根据答案采取行动之前，请先检查答案。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["AI 应用可能会出错。请将其答案与",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/general/logs/index.html",children:"日志"}),"进行比较。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"检查集成的健康状况",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#检查集成的健康状况",children:"#"}),"检查集成的健康状况"]}),`
`,(0,n.jsx)(e.p,{children:"当某个集成未按预期工作时，请先检查其健康状况。健康状况检查会集中显示该集成是否已设置、其哪些实体不可用，以及是否存在未解决的修复项或日志中的错误。对于大多数问题，它还会链接到你可以修复问题的页面。"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，并选择该集成。"]}),`
`,(0,n.jsxs)(e.li,{children:["在有问题的条目上，选择 ",(0,n.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical] > ",(0,n.jsx)(e.strong,{children:"健康状况"}),` [mdi:heart-pulse]。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果你多次设置该集成，集成页面会为每个条目列出对应项。"}),`
`,(0,n.jsxs)(e.li,{children:["结果：会打开 ",(0,n.jsx)(e.strong,{children:"……的健康状况"})," 对话框。顶部会说明一切正常、有些内容需要检查，还是该集成存在问题。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`检查此摘要下方的各行：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["条目的状态。例如 ",(0,n.jsx)(e.strong,{children:"已加载"})," 或 ",(0,n.jsx)(e.strong,{children:"设置失败，将重试"}),"。如果设置失败，该行还会显示错误。"]}),`
`,(0,n.jsxs)(e.li,{children:["该条目是否需要重新认证或重新配置。要执行此操作，请选择 ",(0,n.jsx)(e.strong,{children:"前往集成"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["其有多少实体可用。对话框最多列出 5 个不可用实体。要查看该条目的所有实体，请选择 ",(0,n.jsx)(e.strong,{children:"查看实体"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["未解决修复项的数量。要查看它们，请选择 ",(0,n.jsx)(e.strong,{children:"查看修复"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["最近日志中的错误和警告数量。要查看它们，请选择 ",(0,n.jsx)(e.strong,{children:"查看日志"}),"。日志打开时会带有针对该集成的筛选器。"]}),`
`,(0,n.jsx)(e.li,{children:"该集成启动所用时间。"}),`
`,(0,n.jsx)(e.li,{children:"修复项、日志消息和启动时间针对的是整个集成，而不是单个条目。如果你多次设置该集成，它们可能来自另一个条目。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["如果健康状况检查没有显示原因，请",(0,n.jsx)(e.a,{href:"#enabling-debug-logging",children:"开启调试日志记录"}),"，或",(0,n.jsx)(e.a,{href:"#downloading-diagnostics",children:"下载诊断信息"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"启动期间的问题",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#启动期间的问题",children:"#"}),"启动期间的问题"]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"Home Assistant 启动耗时很长"}),`
`,(0,n.jsxs)(e.h3,{id:"症状home-assistant-启动时间很长",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状home-assistant-启动时间很长",children:"#"}),"症状：Home Assistant 启动时间很长"]}),`
`,(0,n.jsxs)(e.p,{children:["重启后，Home Assistant 会在屏幕底部长时间显示 ",(0,n.jsx)(e.strong,{children:"Home Assistant 正在启动"})," 消息。在启动完成之前，某些功能尚不可用。"]}),`
`,(0,n.jsxs)(e.h4,{id:"描述-6",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-6",children:"#"}),"描述"]}),`
`,(0,n.jsx)(e.p,{children:"Home Assistant 会在启动期间设置所有集成。当所有集成都已设置完成或设置失败时，启动才算完成。某个集成如果等待没有响应的设备或服务，可能会使启动耗时更长。"}),`
`,(0,n.jsxs)(e.h4,{id:"解决方法-6",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-6",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(e.p,{children:["这些步骤需要管理员权限。其他用户看不到 ",(0,n.jsx)(e.strong,{children:"启动详情"})," 按钮。"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["在 Home Assistant 启动时，在 ",(0,n.jsx)(e.strong,{children:"Home Assistant 正在启动"})," 消息中选择 [mdi:information-outline] ",(0,n.jsx)(e.strong,{children:"启动详情"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"对话框会显示此刻正在设置哪些集成，以及已用时间。"}),`
`,(0,n.jsx)(e.li,{children:"启动后，它会显示最慢的集成以及设置失败的集成。"}),`
`,(0,n.jsxs)(e.li,{children:["有关详细信息，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/more-info/system-information/index.html#following-the-startup-of-home-assistant",children:"跟踪 Home Assistant 的启动过程"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["如果启动已经完成，请检查",(0,n.jsx)(e.a,{href:"/home-assistant/more-info/system-information/index.html#viewing-integration-startup-times",children:"集成启动时间"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["对于启动缓慢或设置失败的集成，请",(0,n.jsx)(e.a,{href:"#checking-the-health-of-an-integration",children:"检查其健康状况"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"它通常会等待没有响应的设备或服务。请检查该设备是否已开启并连接到你的网络。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["如果原因仍不明确，请为该集成",(0,n.jsx)(e.a,{href:"#enabling-debug-logging",children:"开启调试日志记录"}),"，然后重启 Home Assistant。调试日志记录会在下一次启动期间保持开启。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"调试日志和诊断",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#调试日志和诊断",children:"#"}),"调试日志和诊断"]}),`
`,(0,n.jsxs)(e.p,{children:["当某个集成未按预期工作时，调试日志和诊断信息有助于找出原因。调试日志会详细显示该集成执行的操作。诊断信息描述该集成是如何设置的。在收集它们之前，请",(0,n.jsx)(e.a,{href:"#checking-the-health-of-an-integration",children:"检查该集成的健康状况"}),"。"]}),`
`,(0,n.jsxs)(e.h3,{id:"启用调试日志记录",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#启用调试日志记录",children:"#"}),"启用调试日志记录"]}),`
`,(0,n.jsx)(e.p,{children:"调试日志记录会将某个集成的详细消息写入日志。开启它，让问题再次出现，然后将其关闭以获取日志。"}),`
`,(0,n.jsx)(e.p,{children:"调试日志记录会写入许多消息，这会占用磁盘空间。在让问题再次出现后，请尽快将其关闭。"}),`
`,(0,n.jsx)(e.p,{children:"如果你重启 Home Assistant 一次，调试日志记录会保持开启，因此日志也会显示启动期间发生的情况。在下一次重启后，它会再次关闭。"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),`，并选择该集成。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["如果问题在你设置集成时发生，则该集成尚未列出。要在添加它之前开启调试日志记录，请直接打开其页面：在你的 Home Assistant 地址后添加 ",(0,n.jsx)(e.code,{children:"/config/integrations/integration/<domain>"}),"。将 ",(0,n.jsx)(e.code,{children:"<domain>"})," 替换为该集成文档页面地址的最后一部分。例如，对于 ",(0,n.jsx)(e.code,{children:"https://www.home-assistant.io/integrations/hue/"}),"，使用 ",(0,n.jsx)(e.code,{children:"hue"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical] > ",(0,n.jsx)(e.strong,{children:"启用调试日志记录"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["结果：集成页面会显示 ",(0,n.jsx)(e.strong,{children:"调试日志记录已启用"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["让问题再次出现。如果你想在重现问题时实时跟踪消息，请参阅",(0,n.jsx)(e.a,{href:"#viewing-the-live-log-of-an-integration",children:"查看集成的实时日志"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["例如，运行失败的自动化、使用没有响应的设备，或再次",(0,n.jsx)(e.a,{href:"/home-assistant/getting-started/integration/index.html#adding-integrations",children:"添加该集成"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["要获取日志，请继续执行",(0,n.jsx)(e.a,{href:"#disabling-debug-logging-and-downloading-the-log",children:"禁用调试日志记录并下载日志"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"禁用调试日志记录并下载日志",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#禁用调试日志记录并下载日志",children:"#"}),"禁用调试日志记录并下载日志"]}),`
`,(0,n.jsx)(e.p,{children:"当你关闭调试日志记录时，集成页面会提供日志供下载。该日志包含 Home Assistant 的所有消息，包括该集成的调试消息。"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),`，并选择该集成。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["如果该集成尚未设置，请直接打开其页面，如",(0,n.jsx)(e.a,{href:"#enabling-debug-logging",children:"启用调试日志记录"}),"中所述。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical] > ",(0,n.jsx)(e.strong,{children:"禁用调试日志记录"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["你也可以在 ",(0,n.jsx)(e.strong,{children:"调试日志记录已启用"})," 旁边选择 ",(0,n.jsx)(e.strong,{children:"禁用"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["结果：集成页面会显示 ",(0,n.jsx)(e.strong,{children:"调试日志已就绪"}),"。该消息会一直保留，直到你关闭它、再次开启调试日志记录或离开页面。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"下载"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["结果：你的浏览器会将日志保存为文件，例如 ",(0,n.jsx)(e.code,{children:"home-assistant_<integration>_<date and time>.log"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["如果 Home Assistant 不写入日志文件（例如因为设置了 ",(0,n.jsx)(e.code,{children:"HA_DISABLE_LOG_FILE"})," 环境变量），对话框会告诉你无法下载日志。"]}),`
`,(0,n.jsxs)(e.h3,{id:"查看集成的实时日志",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#查看集成的实时日志",children:"#"}),"查看集成的实时日志"]}),`
`,(0,n.jsx)(e.p,{children:"在调试日志记录开启时，你可以实时跟踪某个集成的日志消息，而无需翻阅完整日志。"}),`
`,(0,n.jsxs)(e.p,{children:["先决条件：已为该集成启用调试日志记录。有关步骤，请参阅",(0,n.jsx)(e.a,{href:"#enabling-debug-logging",children:"启用调试日志记录"}),"。"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，并选择该集成。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"调试日志记录已启用"})," 旁边，选择 ",(0,n.jsx)(e.strong,{children:"显示日志"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["结果：会打开 ",(0,n.jsx)(e.strong,{children:"实时日志"})," 对话框。它会显示自 Home Assistant 启动以来该集成及其库记录的消息，随后会在新消息到达时显示这些新消息。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`让问题再次出现，并观察消息。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"要查找消息，请使用搜索字段。"}),`
`,(0,n.jsx)(e.li,{children:"要开启或关闭自动换行，请使用换行按钮。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["可选：要保留对话框中消息的副本，请选择 ",(0,n.jsx)(e.strong,{children:"下载"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"在-yaml-中设置日志级别",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中设置日志级别",children:"#"}),"在 YAML 中设置日志级别"]}),`
`,(0,n.jsxs)(e.p,{children:["从 UI 启用的调试日志记录是临时的。它会在第二次重启后自动关闭。要让调试日志记录保持开启，或设置某个集成所用库的日志级别，请在 ",(0,n.jsx)(e.code,{children:"configuration.yaml"})," 文件中设置日志级别。有关步骤，请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/logger/index.html",children:"Logger 集成"}),"。"]}),`
`,(0,n.jsxs)(e.h3,{id:"下载诊断信息",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#下载诊断信息",children:"#"}),"下载诊断信息"]}),`
`,(0,n.jsx)(e.p,{children:"诊断信息描述某个集成是如何设置的，例如其设置。并非所有集成都提供诊断信息。"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，并选择该集成。"]}),`
`,(0,n.jsxs)(e.li,{children:["在该集成的条目旁边，选择 ",(0,n.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical] > ",(0,n.jsx)(e.strong,{children:"下载诊断信息"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["如果未显示 ",(0,n.jsx)(e.strong,{children:"下载诊断信息"}),"，则该集成不提供诊断信息。"]}),`
`,(0,n.jsx)(e.li,{children:"结果：你的浏览器会将诊断信息保存为文件。"}),`
`]}),`
`]}),`
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(a,{...s})}):a(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Fconfiguration%2Ftroubleshooting.md"]={toc:[{id:"我的集成没有显示出来",text:"我的集成没有显示出来",depth:2},{id:"配置问题",text:"配置问题",depth:3},{id:"症状出现invalid-config-for错误",text:"症状：出现“Invalid config for”错误",depth:4},{id:"症状contains-duplicate-key",text:"症状：“contains duplicate key”",depth:4},{id:"症状utf-8-codec-cant-decode-byte",text:"症状：“'utf-8' codec can't decode byte”",depth:4},{id:"症状unexpected-error-calling-config-validator",text:"症状：“Unexpected error calling config validator”",depth:4},{id:"症状出现requirements-for--not-found错误",text:"症状：出现“Requirements for … not found”错误",depth:4},{id:"症状集成无法工作或在一段时间后停止工作",text:"症状：集成无法工作，或在一段时间后停止工作",depth:4},{id:"多个文件",text:"多个文件",depth:4},{id:"实体名称",text:"实体名称",depth:3},{id:"使用-ai-进行故障排查",text:"使用 AI 进行故障排查",depth:2},{id:"在-assist-中向对话代理提问",text:"在 Assist 中向对话代理提问",depth:3},{id:"向-ai-应用提问",text:"向 AI 应用提问",depth:3},{id:"检查集成的健康状况",text:"检查集成的健康状况",depth:2},{id:"启动期间的问题",text:"启动期间的问题",depth:2},{id:"症状home-assistant-启动时间很长",text:"症状：Home Assistant 启动时间很长",depth:3},{id:"描述-6",text:"描述",depth:4},{id:"解决方法-6",text:"解决方法",depth:4},{id:"调试日志和诊断",text:"调试日志和诊断",depth:2},{id:"启用调试日志记录",text:"启用调试日志记录",depth:3},{id:"禁用调试日志记录并下载日志",text:"禁用调试日志记录并下载日志",depth:3},{id:"查看集成的实时日志",text:"查看集成的实时日志",depth:3},{id:"在-yaml-中设置日志级别",text:"在 YAML 中设置日志级别",depth:3},{id:"下载诊断信息",text:"下载诊断信息",depth:3}],title:"排查配置问题",headingTitle:"排查配置问题",frontmatter:{title:"排查配置问题",description:"Home Assistant 配置中的常见问题及其解决方法，包括如何阅读日志以及在重启前检查 YAML。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/docs/configuration/"},{docs:"/docs/configuration/customizing-entities/"},{title:"更改实体名称和 ID"}],search:!1},description:"Home Assistant 配置中的常见问题及其解决方法，包括如何阅读日志以及在重启前检查 YAML。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:t})}}]);