"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["btt"],{ZW(e,s,n){n.N(s);var r=n.r("X1"),i=n.r("l"),l=n.r("A");function t(e){let s={a:"a",b:"b",code:"code",em:"em",h1:"h1",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"sony-playstation-4",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sony-playstation-4",children:"#"}),"Sony PlayStation 4"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Sony PlayStation 4"}),` 集成 集成允许您控制
`,(0,r.jsx)(s.a,{href:"https://www.playstation.com/ps4/",rel:"noopener noreferrer",target:"_blank",children:"Sony PlayStation 4 主机"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"要求",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#要求",children:"#"}),"要求"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Android 或 iOS 设备"}),`
`,(0,r.jsxs)(s.li,{children:["在设备上安装适用于 ",(0,r.jsx)(s.a,{href:"https://play.google.com/store/apps/details?id=com.playstation.mobile2ndscreen",rel:"noopener noreferrer",target:"_blank",children:"Android"})," 或 ",(0,r.jsx)(s.a,{href:"https://apps.apple.com/app/id1201372796",rel:"noopener noreferrer",target:"_blank",children:"iOS"})," 的 PS4 Second Screen 应用。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"设置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置",children:"#"}),"设置"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"下载 Second Screen 应用，并确保您能够正常找到并控制您的 PlayStation 4。"}),`
`]}),`
`,(0,r.jsx)(l.P,{type:"important",title:"Important",children:(0,r.jsx)(s.p,{children:`
在继续之前，请阅读下方的“授予端口访问权限”部分。`})}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["前往 ",(0,r.jsx)(s.code,{children:"Settings -> Integrations"}),"，并按下右下角的加号按钮。从集成列表中选择 ",(0,r.jsx)(s.code,{children:"PlayStation 4"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照显示的说明生成用户凭据。当出现一个包含多个字段的表单时，即表示此步骤已完成。"}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"在 PS4 上，前往 Settings / Mobile App Connection Settings / Add Device，将会显示一个 PIN 码。"}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"使用上一步中的 PIN 码填写字段，将 Home Assistant 与您的 PlayStation 4 配对。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"注意："})," 要找到您所在的正确区域，请参阅",(0,r.jsx)(s.a,{href:"#regions",children:"区域"}),"部分"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"授予端口访问权限",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#授予端口访问权限",children:"#"}),"授予端口访问权限"]}),`
`,(0,r.jsx)(s.p,{children:"PlayStation 4 集成在配置期间需要使用特权端口才能正常工作，具体为 UDP 端口 987 和 TCP 端口 997。根据您的 Home Assistant 实例所运行的操作系统，您可能需要手动允许使用特权端口。"}),`
`,(0,r.jsx)(l.P,{type:"warning",title:"Warning",children:(0,r.jsxs)(s.p,{children:[`
不要为了实现此目的而以 `,(0,r.jsx)(s.b,{children:"root"})," 身份或使用 ",(0,r.jsx)(s.b,{children:"root/sudo 权限"}),"运行您的 ",(0,r.jsx)(s.b,{children:"Home Assistant Core"})," 实例本身。这会给您的主机系统带来安全风险。"]})}),`
`,(0,r.jsxs)(s.p,{children:["执行此操作的方法多种多样，取决于运行 Home Assistant 的操作系统。具体来说，运行 Home Assistant 实例的 ",(0,r.jsx)(s.em,{children:"Python 解释器"}),"需要能够访问上述端口。"]}),`
`,(0,r.jsxs)(s.h3,{id:"docker",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#docker",children:"#"}),"Docker"]}),`
`,(0,r.jsxs)(s.p,{children:["使用 Docker 运行 Home Assistant 时，请确保 PS4 能够发现 Home Assistant 容器。这可以通过确保 Home Assistant 容器使用 ",(0,r.jsx)(s.code,{children:"host"})," 网络驱动来实现（在创建容器时传入 ",(0,r.jsx)(s.code,{children:"--net=host"}),"，或者在使用 ",(0,r.jsx)(s.code,{children:"docker-compose"})," 时在 compose 文件中添加 ",(0,r.jsx)(s.code,{children:'network_mode: "host"'}),"）。"]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsxs)(s.p,{children:[`
PlayStation 4 集成不使用 `,(0,r.jsx)(s.code,{children:"configuration.yaml"})," 中的条目。您必须通过 ",(0,r.jsx)(s.code,{children:"Integrations"})," 来配置此集成。"]})}),`
`,(0,r.jsxs)(s.h2,{id:"区域",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#区域",children:"#"}),"区域"]}),`
`,(0,r.jsxs)(s.p,{children:["在 PlayStation Store 数据库中，某些游戏会根据您所在的",(0,r.jsx)(s.a,{href:"https://www.playstation.com/country-selector/index.html",rel:"noopener noreferrer",target:"_blank",children:"区域"}),"拥有不同的 SKU。您必须在设置过程中选择您所在的特定区域，才能正确获取此类游戏的封面图片。如果找不到正确的游戏，该集成将尝试在其他数据库中搜索。"]}),`
`,(0,r.jsx)(l.P,{type:"important",title:"Important",children:(0,r.jsx)(s.p,{children:`
以下区域没有数据库，集成无法使用：
中国、菲律宾、塞尔维亚、越南。`})}),`
`,(0,r.jsxs)(s.h2,{id:"媒体数据",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体数据",children:"#"}),"媒体数据"]}),`
`,(0,r.jsxs)(s.p,{children:["PlayStation 4 集成将从您所在区域的 ",(0,r.jsx)(s.a,{href:"https://store.playstation.com",rel:"noopener noreferrer",target:"_blank",children:"PlayStation Store"})," 数据库中获取当前正在运行的游戏或应用的相关信息。"]}),`
`,(0,r.jsx)(s.p,{children:"有时，该集成可能完全无法获取数据，或者获取到错误的数据。为解决此问题，该集成允许通过任何文本编辑器进行手动编辑。"}),`
`,(0,r.jsxs)(s.h3,{id:"格式",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#格式",children:"#"}),"格式"]}),`
`,(0,r.jsxs)(s.p,{children:["当集成从 PlayStation Store 获取数据时，它会将数据存储在一个名为 ",(0,r.jsx)(s.code,{children:".ps4-games.json"})," 的 JSON 文件中，该文件与您的 ",(0,r.jsx)(s.code,{children:"configuration.yaml"})," 文件位于同一目录。文件的第一行是 ",(0,r.jsx)(s.code,{children:"{"}),"，最后一行是 ",(0,r.jsx)(s.code,{children:"}"}),"。在这些行之间，会有针对集成找到的每个游戏或应用的缩进条目。请参阅以下示例和表格："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "CUSA00129"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "locked"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "media_content_type"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "app"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "media_image_url"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "http://localhost:8123/local/image.jpg"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "media_title"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Some App"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "CUSA00123"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "locked"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "media_content_type"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "game"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "media_image_url"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "https://somerandomurl.com/image.jpg"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "media_title"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Some Game"'})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`






























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"字段"}),(0,r.jsx)(s.th,{children:"值"}),(0,r.jsx)(s.th,{children:"描述"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"locked"})}),(0,r.jsx)(s.td,{children:"boolean"}),(0,r.jsxs)(s.td,{children:["必须为 ",(0,r.jsx)(s.code,{children:"true"})," 或 ",(0,r.jsx)(s.code,{children:"false"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"media_content_type"})}),(0,r.jsx)(s.td,{children:"string"}),(0,r.jsxs)(s.td,{children:["必须为 ",(0,r.jsx)(s.code,{children:"game"})," 或 ",(0,r.jsx)(s.code,{children:"app"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"media_image_url"})}),(0,r.jsx)(s.td,{children:"string"}),(0,r.jsx)(s.td,{children:"任何有效的图片 URL"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"media_title"})}),(0,r.jsx)(s.td,{children:"string"}),(0,r.jsx)(s.td,{children:"游戏或应用的标题"})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"示例中的数据显示了 2 个条目。"}),`
`,(0,r.jsxs)(s.p,{children:["每个条目都以该游戏的 SKU ID 开头，例如 ",(0,r.jsx)(s.code,{children:"CUSA00000"}),"，并且会有一个名为 ",(0,r.jsx)(s.code,{children:"locked"})," 的字段，其关联值为 ",(0,r.jsx)(s.code,{children:"true"})," 或 ",(0,r.jsx)(s.code,{children:"false"}),"。每个条目的默认值为 ",(0,r.jsx)(s.code,{children:"false"}),"。如果 ",(0,r.jsx)(s.code,{children:"locked"})," 为 ",(0,r.jsx)(s.code,{children:"true"}),"，集成将不会覆盖与该游戏或应用相关的数据。"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"media_image_url"})," 的值可以是任何有效的 URL。这包括您的 Home Assistant 实例的 ",(0,r.jsx)(s.code,{children:"local directory"}),"。示例中的第一个条目指向位于 ",(0,r.jsx)(s.code,{children:"config/www/"})," 目录中名为 ",(0,r.jsx)(s.code,{children:"image.jpg"})," 的文件。"]}),`
`,(0,r.jsxs)(s.h3,{id:"使用文本编辑器编辑",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用文本编辑器编辑",children:"#"}),"使用文本编辑器编辑"]}),`
`,(0,r.jsx)(l.P,{type:"warning",title:"Warning",children:(0,r.jsxs)(s.p,{children:[`
在继续之前，请备份您的 `,(0,r.jsx)(s.code,{children:".ps4-games.json"})," 文件副本。如果格式存在错误，您的文件可能会被删除。"]})}),`
`,(0,r.jsx)(s.p,{children:"要进行编辑，只需在文本编辑器中打开该文件，找到您想要编辑的游戏或应用，编辑您希望更改的值，然后保存文件。更改将在您下次在主机上玩该游戏或应用时显示。"}),`
`,(0,r.jsxs)(s.h2,{id:"动作列表",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"切换游戏和应用",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#切换游戏和应用",children:"#"}),"切换游戏和应用"]}),`
`,(0,r.jsxs)(s.p,{children:["要打开另一个游戏或应用并关闭当前正在运行的一个，请使用 ",(0,r.jsx)(s.code,{children:"media_player.select_source"})," 动作。该游戏或应用必须位于实体的源列表中。当您在主机上正常打开游戏时，游戏会自动添加。"]}),`
`,(0,r.jsxs)(s.p,{children:["您可以按标题或 SKU ID（例如 ",(0,r.jsx)(s.code,{children:"CUSA00123"}),"）选择源。使用 SKU ID 是最可靠的方式。"]}),`
`,(0,r.jsxs)(s.h2,{id:"故障排除",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(s.h3,{id:"封面图片问题",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#封面图片问题",children:"#"}),"封面图片问题"]}),`
`,(0,r.jsxs)(s.p,{children:["如果您在 PS4 上运行的游戏/标题没有显示封面或显示了错误的封面，请在",(0,r.jsx)(s.a,{href:"https://github.com/ktnrg45/pyps4-2ndscreen/issues",rel:"noopener noreferrer",target:"_blank",children:"这里"}),"提交 issue。"]}),`
`,(0,r.jsx)(s.p,{children:"请务必包含以下信息："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"您所在的国家/地区"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"以及您的 PS4 实体状态中以下属性的确切值："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"media_title"}),`
`,(0,r.jsx)(s.li,{children:"media_content_id"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"高级用法",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#高级用法",children:"#"}),"高级用法"]}),`
`,(0,r.jsxs)(s.h3,{id:"端口",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#端口",children:"#"}),"端口"]}),`
`,(0,r.jsx)(s.p,{children:"此集成在运行时使用 UDP 端口 1987 作为源端口。在配置期间，源端口为 UDP 端口 1988。这些端口分配可用于配置防火墙规则。"}),`
`,(0,r.jsx)(s.p,{children:"如果这些端口无法使用，端口将回退到随机端口。"})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fps4.md"]={toc:[{id:"要求",text:"要求",depth:2},{id:"设置",text:"设置",depth:2},{id:"授予端口访问权限",text:"授予端口访问权限",depth:2},{id:"docker",text:"Docker",depth:3},{id:"配置",text:"配置",depth:2},{id:"区域",text:"区域",depth:2},{id:"媒体数据",text:"媒体数据",depth:2},{id:"格式",text:"格式",depth:3},{id:"使用文本编辑器编辑",text:"使用文本编辑器编辑",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"切换游戏和应用",text:"切换游戏和应用",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"封面图片问题",text:"封面图片问题",depth:3},{id:"高级用法",text:"高级用法",depth:2},{id:"端口",text:"端口",depth:3}],title:"Sony PlayStation 4",headingTitle:"Sony PlayStation 4",frontmatter:{title:"Sony PlayStation 4",ha_release:.89,ha_domain:"ps4",ha_integration_type:"hub",ha_category:["Gaming"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@ktnrg45"],ha_platforms:["media_player"],description:"将 Sony PlayStation 4 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Sony PlayStation 4 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:a})}}]);