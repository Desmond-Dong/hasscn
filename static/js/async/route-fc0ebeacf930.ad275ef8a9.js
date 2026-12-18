"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["rs"],{m3m(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l");function a(s){let e={a:"a",code:"code",em:"em",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",span:"span",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"介绍-home-assistant-cli又名-hass-cli",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#介绍-home-assistant-cli又名-hass-cli",children:"#"}),"介绍 Home Assistant CLI（又名 hass-cli）"]}),`
`,(0,i.jsx)(e.p,{children:"当我开始使用 Home Assistant（HA）时，我一直缺少一种通过命令行（CLI）与 HA 交互的方式。CLI 可以让你利用自动补全、脚本编写和直接访问的强大功能。"}),`
`,(0,i.jsxs)(e.p,{children:["因此，我开始开发 ",(0,i.jsx)(e.a,{href:"https://github.com/home-assistant/home-assistant-cli",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant CLI"}),"，这个项目最初由 ",(0,i.jsx)(e.a,{href:"https://github.com/fabaff",rel:"noopener noreferrer",target:"_blank",children:"Fabian Affolter"})," 发起。"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"hass-cli"})," 的妙处在于，它使用的 API 与其他 UI 和集成所使用的完全相同，因此它是对 Home Assistant 工具家族的绝佳补充。"]}),`
`,(0,i.jsx)(e.p,{children:"上周我们发布了 0.4 版本，它提供了我原本希望在 CLI 中实现的大部分功能。"}),`
`,(0,i.jsxs)(e.h2,{id:"功能亮点",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#功能亮点",children:"#"}),"功能亮点："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["获取配置信息(",(0,i.jsx)(e.code,{children:"hass-cli config"}),")"]}),`
`,(0,i.jsxs)(e.li,{children:["列出、获取、编辑和删除实体的状态（",(0,i.jsx)(e.code,{children:"hass-cli entity"}),"'）"]}),`
`,(0,i.jsx)(e.li,{children:"使用相对时间查询历史（'hass-cli entity history'）"}),`
`,(0,i.jsxs)(e.li,{children:["列出并运行服务(",(0,i.jsx)(e.code,{children:"hass-cli services"}),")"]}),`
`,(0,i.jsxs)(e.li,{children:["在本地和远程执行模板(",(0,i.jsx)(e.code,{children:"hass-cli template"}),")"]}),`
`,(0,i.jsxs)(e.li,{children:["控制列、排序等(",(0,i.jsx)(e.code,{children:"hass-cli --columns attr1,attr2 --sort-by attr3"}),")"]}),`
`,(0,i.jsxs)(e.li,{children:["为大多数命令和参数提供 Shell 自动补全(",(0,i.jsx)(e.code,{children:"hass-cli completion zsh"}),")"]}),`
`,(0,i.jsxs)(e.li,{children:["获取日志(",(0,i.jsx)(e.code,{children:"hass-cli system log"}),")"]}),`
`,(0,i.jsxs)(e.li,{children:["运行发现(",(0,i.jsx)(e.code,{children:"hass-cli discover"}),")"]}),`
`,(0,i.jsxs)(e.li,{children:["在地图上显示地理位置区域(",(0,i.jsx)(e.code,{children:"hass-cli map"}),")"]}),`
`,(0,i.jsxs)(e.li,{children:["直接调用原始 API(",(0,i.jsx)(e.code,{children:"hass-cli raw"}),")"]}),`
`,(0,i.jsx)(e.li,{children:"……以及更多"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"用法",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用法",children:"#"}),"用法"]}),`
`,(0,i.jsxs)(e.p,{children:["有关 ",(0,i.jsx)(e.code,{children:"hass-cli"})," 的基本介绍，请参阅 ",(0,i.jsx)(e.a,{href:"https://github.com/home-assistant/home-assistant-cli",rel:"noopener noreferrer",target:"_blank",children:"github"})," 上的文档。"]}),`
`,(0,i.jsxs)(e.h2,{id:"安装",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装",children:"#"}),"安装"]}),`
`,(0,i.jsxs)(e.p,{children:["通过 pip 安装最新的 ",(0,i.jsx)(e.code,{children:"homeassistant-cli"}),"："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,i.jsx)(e.code,{children:(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"$ pip3 install homeassistant-cli"})})})})}),`
`,(0,i.jsx)(e.p,{children:"或者如果需要升级，请使用："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,i.jsx)(e.code,{children:(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"$ pip3 install --upgrade homeassistant-cli"})})})})}),`
`,(0,i.jsxs)(e.p,{children:["或者如果你喜欢隔离安装，可以使用 ",(0,i.jsx)(e.a,{href:"https://github.com/mitsuhiko/pipsi",rel:"noopener noreferrer",target:"_blank",children:"pipsi"})]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,i.jsx)(e.code,{children:(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"$ pipsi install --python python3 homeassistant-cli"})})})})}),`
`,(0,i.jsxs)(e.p,{children:["或者如果你喜欢冒险，也可以从",(0,i.jsx)(e.a,{href:"https://github.com/home-assistant/home-assistant-cli",rel:"noopener noreferrer",target:"_blank",children:"源码"}),"构建。"]}),`
`,(0,i.jsxs)(e.h2,{id:"自-01-03-以来的变化",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自-01-03-以来的变化",children:"#"}),"自 0.1-0.3 以来的变化"]}),`
`,(0,i.jsx)(e.p,{children:"首先，命令经过了清理，变得更加合理/明确。"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"$ hass-cli"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"..."})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"..."})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"Commands:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"completion  Output shell completion code for the specified shell (bash or..."})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"config      Get configuration from a Home Assistant instance."})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"discover    Discovery for the local network."})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"entity      Get info and operate on entities from Home Assistant."})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"event       Interact with events."})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"info        Get basic info from Home Assistant."})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"map         Print the current location on a map."})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"raw         Call the raw API (advanced)."})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"service     Call and work with services."})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"system      System details and operations for Home Assistant."})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"template    Render templates on server or locally."})})]})})}),`
`,(0,i.jsx)(e.p,{children:"命令不再使用通用术语（例如 get、list），而是变得明确，并带有更多子命令。"}),`
`,(0,i.jsx)(e.p,{children:'最大的变化是，大多数操作默认使用"表格"模式。也就是说，你得到的不再是 yaml 或 json 转储，而是更简洁的视图：'}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"$ hass-cli entity list winter"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"ENTITY                           DESCRIPTION                STATE"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"timer.timer_winter_garden                                   idle"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"group.winter_garden_lights       Winter Garden Lights       off"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"group.winter_garden_motionview   winter garden              off"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"light.winter_garden_light_2      Winter Garden Light 2      off"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"light.winter_garden_light_5      Winter Garden Light 5      off"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"light.winter_garden_light_1      Winter Garden Light 1      off"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"light.winter_garden_light_3      Winter Garden Light 3      off"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"light.winter_garden_light_4      Winter Garden Light 4      off"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"media_player.winter_garden       Winter Garden              paused"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"sensor.lightlevel_winter_garden  Winter Garden Motion       1.0"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"sensor.temperature_winter_garden Winter Garden Temperature  5.0"})})]})})}),`
`,(0,i.jsxs)(e.p,{children:["除了更好的表格之外，你还可以使用 ",(0,i.jsx)(e.code,{children:"--sort-by"})," 按属性排序，并使用 ",(0,i.jsx)(e.code,{children:"--columns"})," 控制显示哪些属性。"]}),`
`,(0,i.jsx)(e.p,{children:"你可以将它们组合起来，进行类似这样的历史查询："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"$ hass-cli --sort-by last_changed entity history \\"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"  --since 50m  light.kitchen_light_1 binary_sensor.presence_kitchen"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"ENTITY                          DESCRIPTION      STATE"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"binary_sensor.presence_kitchen  Kitchen Motion   off"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"light.kitchen_light_1           Kitchen Light 1  on"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"binary_sensor.presence_kitchen  Kitchen Motion   on"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"binary_sensor.presence_kitchen  Kitchen Motion   off"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"light.kitchen_light_1           Kitchen Light 1  off"})})]})})}),`
`,(0,i.jsxs)(e.p,{children:["如果你仍然想获取所有详细信息，可以使用 ",(0,i.jsx)(e.code,{children:"-o yaml"})," 来获取完整细节。"]}),`
`,(0,i.jsxs)(e.h2,{id:"常见问题",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常见问题",children:"#"}),"常见问题"]}),`
`,(0,i.jsx)(e.p,{children:"以下是我们最近几个月看到的几个常见问题："}),`
`,(0,i.jsxs)(e.h3,{id:"为什么会有人使用这个",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为什么会有人使用这个",children:"#"}),"为什么会有人使用这个？"]}),`
`,(0,i.jsxs)(e.p,{children:["这并不是要移除或与现有的 Home Assistant 访问方式竞争——这是一种访问 Home Assistant 的补充方式。如果你喜欢使用 CLI 及其自动补全的强大功能，你会发现 ",(0,i.jsx)(e.code,{children:"hass-cli"})," 非常棒；如果不喜欢，你更偏好浏览器 UI，那就继续使用它。我们日常交互仍然使用它，但当我们想要快速操作或编写脚本时，",(0,i.jsx)(e.code,{children:"hass-cli"})," 就非常出色。"]}),`
`,(0,i.jsxs)(e.h3,{id:"为什么不直接通过-curl-或类似工具使用-rest-api",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为什么不直接通过-curl-或类似工具使用-rest-api",children:"#"}),"为什么不直接通过 curl 或类似工具使用 REST API？"]}),`
`,(0,i.jsxs)(e.p,{children:["你当然可以使用 ",(0,i.jsx)(e.code,{children:"curl"})," 或类似工具直接访问 REST API——这基本上就是 ",(0,i.jsx)(e.code,{children:"hass-cli"})," 在幕后所做的事情。不过 ",(0,i.jsx)(e.code,{children:"hass-cli"})," 有几个优势。首先，你不需要记住确切的命令，",(0,i.jsx)(e.code,{children:"hass-cli"})," 提供上下文帮助和自动补全，让输入变得非常容易。最后，随着 ",(0,i.jsx)(e.code,{children:"hass-cli"})," 逐渐获得对更强大的 websocket API 的支持，",(0,i.jsx)(e.code,{children:"hass-cli"})," 将比通过 ",(0,i.jsx)(e.code,{children:"curl"}),' 进行"原始"访问更加一致且更易于使用。']}),`
`,(0,i.jsxs)(e.h3,{id:"这是否只适用于-https-和-hassio",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#这是否只适用于-https-和-hassio",children:"#"}),"这是否只适用于 HTTPS 和 hass.io？"]}),`
`,(0,i.jsxs)(e.p,{children:["不，它适用于",(0,i.jsx)(e.em,{children:"任何"}),"暴露了 REST API 的 Home Assistant——这是默认开启的。简而言之——如果你能用浏览器访问 Home Assistant 并看到 UI，",(0,i.jsx)(e.code,{children:"hass-cli"})," 也能与之通信并控制它。"]}),`
`,(0,i.jsxs)(e.p,{children:["因此，http、https、hass.io、非 hass.io 等都受 ",(0,i.jsx)(e.code,{children:"hass-cli"})," 支持。"]}),`
`,(0,i.jsxs)(e.h3,{id:"我需要安装-home-assistant-才能使用它吗",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我需要安装-home-assistant-才能使用它吗",children:"#"}),"我需要安装 Home Assistant 才能使用它吗？"]}),`
`,(0,i.jsxs)(e.p,{children:["不需要，",(0,i.jsx)(e.code,{children:"hass-cli"})," 不要求在你要运行它的计算机上安装 Home Assistant。它应该可以在所有主流操作系统上、任何安装了 Python 3.5 或更高版本的环境中运行。"]}),`
`,(0,i.jsxs)(e.h3,{id:"这是否支持客户端生成的证书",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#这是否支持客户端生成的证书",children:"#"}),"这是否支持客户端生成的证书？"]}),`
`,(0,i.jsxs)(e.p,{children:["应该支持，但我们尚未验证。如果你愿意帮助我们测试，请使用 ",(0,i.jsx)(e.code,{children:"--cert <certificate.pem>"})," 运行，并在 issue ",(0,i.jsx)(e.a,{href:"https://github.com/home-assistant/home-assistant-cli/issues/66",rel:"noopener noreferrer",target:"_blank",children:"#66"})," 中告诉我们是否有效。"]}),`
`,(0,i.jsxs)(e.h2,{id:"下一步",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#下一步",children:"#"}),"下一步"]}),`
`,(0,i.jsx)(e.p,{children:"就我个人而言，我想添加的下一个功能是对系统控制命令（如刷新分组、重启等）的更具体支持，以及访问 hass.io 附加组件的功能。另外，还希望能有一种简单的方式接入事件总线（通过 websocket），实时查看正在发生的事情。"}),`
`,(0,i.jsx)(e.p,{children:"你想看到什么功能？"}),`
`,(0,i.jsxs)(e.h2,{id:"反馈",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#反馈",children:"#"}),"反馈"]}),`
`,(0,i.jsxs)(e.p,{children:["如果你有问题或反馈，可以在这篇博客上留言，使用 ",(0,i.jsx)(e.a,{href:"https://community.home-assistant.io/t/resurrected-feature-home-assistant-cli/84107",rel:"noopener noreferrer",target:"_blank",children:"hass-cli 论坛帖子"}),"，或者在 ",(0,i.jsx)(e.a,{href:"https://github.com/home-assistant/home-assistant-cli",rel:"noopener noreferrer",target:"_blank",children:"github"})," 上提交 issue 或 pull request。"]}),`
`,(0,i.jsx)(e.p,{children:"祝使用愉快！"}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://xam.dk/about",rel:"noopener noreferrer",target:"_blank",children:"Max Rydahl Andersen"})})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(a,{...s})}):a(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2019-02-04-introducing-home-assistant-cli.md"]={toc:[{id:"功能亮点",text:"功能亮点：",depth:2},{id:"用法",text:"用法",depth:2},{id:"安装",text:"安装",depth:2},{id:"自-01-03-以来的变化",text:"自 0.1-0.3 以来的变化",depth:2},{id:"常见问题",text:"常见问题",depth:2},{id:"为什么会有人使用这个",text:"为什么会有人使用这个？",depth:3},{id:"为什么不直接通过-curl-或类似工具使用-rest-api",text:"为什么不直接通过 curl 或类似工具使用 REST API？",depth:3},{id:"这是否只适用于-https-和-hassio",text:"这是否只适用于 HTTPS 和 hass.io？",depth:3},{id:"我需要安装-home-assistant-才能使用它吗",text:"我需要安装 Home Assistant 才能使用它吗？",depth:3},{id:"这是否支持客户端生成的证书",text:"这是否支持客户端生成的证书？",depth:3},{id:"下一步",text:"下一步",depth:2},{id:"反馈",text:"反馈",depth:2}],title:"介绍 Home Assistant CLI（又名 hass-cli）",headingTitle:"介绍 Home Assistant CLI（又名 hass-cli）",frontmatter:{title:"介绍 Home Assistant CLI（又名 hass-cli）",description:"以全新的方式与 Home Assistant 交互 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"以全新的方式与 Home Assistant 交互 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},n.d(e,{},{default:l})}}]);