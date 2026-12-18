"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["76k"],{A5s(e,s,i){i.N(s);var d=i.r("X1"),r=i.r("l");function n(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",ul:"ul",...r.R(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)(s.h1,{id:"受限模板",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#受限模板",children:"#"}),"受限模板"]}),`
`,(0,d.jsx)(s.p,{children:"受限模板（limited template）是一种只能使用模板通常功能的一部分的模板。受限模板无法读取你家的状态或当前时间。"}),`
`,(0,d.jsxs)(s.h2,{id:"何时使用受限模板",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#何时使用受限模板",children:"#"}),"何时使用受限模板"]}),`
`,(0,d.jsx)(s.p,{children:"你无法选择去编写受限模板。当你把模板放在用于设置自动化的字段中时，就会使用受限模板，例如自动化监听的 MQTT 主题、自动化触发的时间，或者触发器是否开启。"}),`
`,(0,d.jsxs)(s.p,{children:["自动化编辑器不会标记哪些字段只接受受限模板。每个触发器的文档会说明哪些选项是受限的，",(0,d.jsx)(s.a,{href:"#fields-that-use-limited-templates",children:"使用受限模板的字段"}),"列出了所有这些字段。如果受限模板使用了不可用的函数，Home Assistant 会记录一个错误。至于还会发生什么，取决于具体的字段，请参阅",(0,d.jsx)(s.a,{href:"#how-you-notice-a-limited-template-error",children:"如何察觉受限模板错误"}),"。"]}),`
`,(0,d.jsx)(s.p,{children:"大多数受限模板出现在蓝图中。蓝图可以使用受限模板根据你的输入构建设置值，例如包含你所选设备名称的 MQTT 主题。"}),`
`,(0,d.jsxs)(s.p,{children:["要让自动化依赖于你家的当前状态，请不要使用受限模板。请改用",(0,d.jsx)(s.a,{href:"/home-assistant/docs/automation/condition/index.html",children:"条件"}),"。"]}),`
`,(0,d.jsxs)(s.h2,{id:"为什么有些字段只接受受限模板",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为什么有些字段只接受受限模板",children:"#"}),"为什么有些字段只接受受限模板"]}),`
`,(0,d.jsx)(s.p,{children:"Home Assistant 需要在任何事情发生之前获得设置字段的值。因此，Home Assistant 在自动化设置时只计算一次大多数受限模板，并保留结果，直到自动化的触发器被重新设置，例如，当你重新加载自动化或关闭再打开自动化时。"}),`
`,(0,d.jsx)(s.p,{children:"如果受限模板能够读取你的家，那么它只会看到自动化设置那一刻你家的状态。自动化不会跟随之后的变化，而 Home Assistant 也不会警告你。这就是为什么受限模板不能读取你家的状态或当前时间。"}),`
`,(0,d.jsxs)(s.h2,{id:"受限模板可以使用什么",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#受限模板可以使用什么",children:"#"}),"受限模板可以使用什么"]}),`
`,(0,d.jsx)(s.p,{children:"受限模板支持模板的大部分功能。你可以使用："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["数学运算，例如 ",(0,d.jsx)(s.code,{children:"+"}),"、",(0,d.jsx)(s.code,{children:"round"})," 和 ",(0,d.jsx)(s.code,{children:"max"})]}),`
`,(0,d.jsxs)(s.li,{children:["文本和列表过滤器，例如 ",(0,d.jsx)(s.code,{children:"replace"}),"、",(0,d.jsx)(s.code,{children:"lower"})," 和 ",(0,d.jsx)(s.code,{children:"join"})]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.code,{children:"if"})," 语句和 ",(0,d.jsx)(s.code,{children:"for"})," 循环"]}),`
`,(0,d.jsxs)(s.li,{children:["预先已知的值，例如蓝图输入和",(0,d.jsx)(s.a,{href:"/home-assistant/docs/automation/trigger/index.html#trigger-variables",children:"触发器变量"})]}),`
`,(0,d.jsxs)(s.li,{children:["大多数其他",(0,d.jsx)(s.a,{href:"/home-assistant/template-functions/index.html",children:"模板函数"})]}),`
`]}),`
`,(0,d.jsxs)(s.h2,{id:"受限模板不能使用什么",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#受限模板不能使用什么",children:"#"}),"受限模板不能使用什么"]}),`
`,(0,d.jsx)(s.p,{children:"受限模板不能使用读取你家状态或当前时间的函数，以及其他一些函数。以下函数在受限模板中不可用："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["读取实体状态的函数，例如 ",(0,d.jsx)(s.code,{children:"states"}),"、",(0,d.jsx)(s.code,{children:"is_state"}),"、",(0,d.jsx)(s.code,{children:"state_attr"}),"、",(0,d.jsx)(s.code,{children:"has_value"})," 和 ",(0,d.jsx)(s.code,{children:"expand"})]}),`
`,(0,d.jsxs)(s.li,{children:["日期和时间函数，例如 ",(0,d.jsx)(s.code,{children:"now"}),"、",(0,d.jsx)(s.code,{children:"utcnow"}),"、",(0,d.jsx)(s.code,{children:"today_at"}),"、",(0,d.jsx)(s.code,{children:"relative_time"}),"、",(0,d.jsx)(s.code,{children:"time_since"}),"、",(0,d.jsx)(s.code,{children:"time_until"})," 和 ",(0,d.jsx)(s.code,{children:"timedelta_string"})]}),`
`,(0,d.jsxs)(s.li,{children:["一些区域、楼层、标签、设备和实体函数，例如 ",(0,d.jsx)(s.code,{children:"area_name"}),"、",(0,d.jsx)(s.code,{children:"device_attr"}),"、",(0,d.jsx)(s.code,{children:"floor_name"}),"、",(0,d.jsx)(s.code,{children:"label_name"})," 和 ",(0,d.jsx)(s.code,{children:"entity_name"})]}),`
`,(0,d.jsxs)(s.li,{children:["位置函数 ",(0,d.jsx)(s.code,{children:"distance"})," 和 ",(0,d.jsx)(s.code,{children:"closest"})]}),`
`,(0,d.jsxs)(s.li,{children:["哈希和编码函数 ",(0,d.jsx)(s.code,{children:"md5"}),"、",(0,d.jsx)(s.code,{children:"sha1"}),"、",(0,d.jsx)(s.code,{children:"sha256"}),"、",(0,d.jsx)(s.code,{children:"sha512"}),"、",(0,d.jsx)(s.code,{children:"base64_encode"})," 和 ",(0,d.jsx)(s.code,{children:"base64_decode"})]}),`
`]}),`
`,(0,d.jsxs)(s.p,{children:["每个",(0,d.jsx)(s.a,{href:"/home-assistant/template-functions/index.html",children:"模板函数"}),"页面都会显示该函数在受限模板中是否可用。"]}),`
`,(0,d.jsxs)(s.h2,{id:"使用受限模板的字段",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用受限模板的字段",children:"#"}),"使用受限模板的字段"]}),`
`,(0,d.jsx)(s.p,{children:"只有少数几个字段使用受限模板。其他接受模板的字段支持所有模板功能。以下字段使用受限模板："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["在自动化中，",(0,d.jsx)(s.a,{href:"/home-assistant/docs/automation/trigger/index.html#trigger-variables",children:(0,d.jsx)(s.code,{children:"trigger_variables"})})," 部分，以及触发器的 ",(0,d.jsx)(s.code,{children:"enabled"})," 选项"]}),`
`,(0,d.jsxs)(s.li,{children:["在自动化和脚本中，条件的 ",(0,d.jsx)(s.code,{children:"enabled"})," 选项，但作为独立步骤的条件除外"]}),`
`,(0,d.jsxs)(s.li,{children:[`以下触发器选项：
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.a,{href:"/home-assistant/triggers/event/index.html",children:"事件触发器"}),"：",(0,d.jsx)(s.code,{children:"event_type"}),"、",(0,d.jsx)(s.code,{children:"event_data"})," 和 ",(0,d.jsx)(s.code,{children:"context"})]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.a,{href:"/home-assistant/triggers/mqtt/index.html",children:"MQTT 触发器"}),"：",(0,d.jsx)(s.code,{children:"topic"})]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.a,{href:"/home-assistant/triggers/time/index.html",children:"时间触发器"}),"：",(0,d.jsx)(s.code,{children:"at"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,d.jsxs)(s.h2,{id:"受限模板中的变量",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#受限模板中的变量",children:"#"}),"受限模板中的变量"]}),`
`,(0,d.jsx)(s.p,{children:"受限模板可以使用哪些变量取决于包含该受限模板的字段。"}),`
`,(0,d.jsxs)(s.h3,{id:"在触发器选项trigger_variables-和触发器的-enabled-选项中",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在触发器选项trigger_variables-和触发器的-enabled-选项中",children:"#"}),"在触发器选项、",(0,d.jsx)(s.code,{children:"trigger_variables"})," 和触发器的 ",(0,d.jsx)(s.code,{children:"enabled"})," 选项中"]}),`
`,(0,d.jsxs)(s.p,{children:["触发器选项、",(0,d.jsx)(s.code,{children:"trigger_variables"})," 以及触发器的 ",(0,d.jsx)(s.code,{children:"enabled"})," 选项中的受限模板可以使用："]}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["来自 ",(0,d.jsx)(s.code,{children:"trigger_variables"})," 的值"]}),`
`,(0,d.jsx)(s.li,{children:(0,d.jsx)(s.a,{href:"/home-assistant/docs/automation/trigger-data/index.html#state-of-the-automation",children:(0,d.jsx)(s.code,{children:"this"})})}),`
`]}),`
`,(0,d.jsxs)(s.p,{children:[(0,d.jsx)(s.code,{children:"trigger"})," 变量不可用，因为还没有任何东西触发。"]}),`
`,(0,d.jsxs)(s.p,{children:["Home Assistant 还会在自动化每次运行时重新计算 ",(0,d.jsx)(s.code,{children:"trigger_variables"}),"，用于自动化的条件和动作。因此，一个会变化的值（例如使用 ",(0,d.jsx)(s.code,{children:"random"})," 的值）可能与触发器使用的值不同。"]}),`
`,(0,d.jsxs)(s.h3,{id:"在等待触发器步骤的触发器中",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在等待触发器步骤的触发器中",children:"#"}),"在“等待触发器”步骤的触发器中"]}),`
`,(0,d.jsxs)(s.p,{children:["Home Assistant 在每次等待开始时计算",(0,d.jsx)(s.strong,{children:"等待触发器"}),"步骤触发器中的受限模板。",(0,d.jsx)(s.strong,{children:"等待触发器"}),"步骤触发器中的受限模板可以使用："]}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["在等待之前定义的所有变量，包括 ",(0,d.jsx)(s.code,{children:"trigger"})]}),`
`]}),`
`,(0,d.jsxs)(s.h3,{id:"在条件的-enabled-选项中",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在条件的-enabled-选项中",children:"#"}),"在条件的 ",(0,d.jsx)(s.code,{children:"enabled"})," 选项中"]}),`
`,(0,d.jsxs)(s.p,{children:["条件的 ",(0,d.jsx)(s.code,{children:"enabled"})," 选项中的受限模板不能使用任何变量。请使用以下之一来代替变量："]}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsx)(s.li,{children:"固定值"}),`
`,(0,d.jsx)(s.li,{children:"蓝图输入"}),`
`]}),`
`,(0,d.jsxs)(s.h2,{id:"如何察觉受限模板错误",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如何察觉受限模板错误",children:"#"}),"如何察觉受限模板错误"]}),`
`,(0,d.jsxs)(s.p,{children:["如果受限模板使用了不可用的函数，Home Assistant 会记录一个错误。要查找该错误，请前往 ",(0,d.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/logs/",rel:"noopener noreferrer",target:"_blank",children:(0,d.jsx)(s.img,{src:"https://my.home-assistant.io/badges/logs.svg",alt:"Open Settings > System > Logs in your Home Assistant instance."})}),"。还会发生什么取决于包含该受限模板的字段："]}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["在触发器选项或触发器的 ",(0,d.jsx)(s.code,{children:"enabled"})," 选项中，触发器不会作出反应。自动化仍然显示为已开启。"]}),`
`,(0,d.jsxs)(s.li,{children:["在 ",(0,d.jsx)(s.code,{children:"trigger_variables"})," 中，所有触发器都不会作出反应。自动化仍然显示为已开启。"]}),`
`,(0,d.jsxs)(s.li,{children:["在",(0,d.jsx)(s.strong,{children:"并且满足"}),"中条件的 ",(0,d.jsx)(s.code,{children:"enabled"})," 选项中，自动化无法加载。"]}),`
`,(0,d.jsxs)(s.li,{children:["在其他步骤（例如",(0,d.jsx)(s.strong,{children:"如果-那么"}),"或",(0,d.jsx)(s.strong,{children:"选择"}),"）中条件的 ",(0,d.jsx)(s.code,{children:"enabled"})," 选项中，运行会在该步骤停止。"]}),`
`,(0,d.jsxs)(s.li,{children:["在",(0,d.jsx)(s.strong,{children:"等待触发器"}),"步骤中，受限模板失败的触发器不会被设置。该步骤仍会等待其余的触发器或超时。如果没有任何触发器可以被设置，等待会立即结束，运行继续进行到下一步。"]}),`
`]}),`
`,(0,d.jsxs)(s.p,{children:["关于如何修复该错误，请参阅",(0,d.jsx)(s.a,{href:"/home-assistant/docs/templating/errors/index.html#templateerror-use-of-states-is-not-supported-in-limited-templates",children:"受限模板不支持使用 'states'"}),"。"]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,d.jsx)(s,{...e,children:(0,d.jsx)(n,{...e})}):n(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Ftemplating%2Flimited-templates.md"]={toc:[{id:"何时使用受限模板",text:"何时使用受限模板",depth:2},{id:"为什么有些字段只接受受限模板",text:"为什么有些字段只接受受限模板",depth:2},{id:"受限模板可以使用什么",text:"受限模板可以使用什么",depth:2},{id:"受限模板不能使用什么",text:"受限模板不能使用什么",depth:2},{id:"使用受限模板的字段",text:"使用受限模板的字段",depth:2},{id:"受限模板中的变量",text:"受限模板中的变量",depth:2},{id:"在触发器选项trigger_variables-和触发器的-enabled-选项中",text:"在触发器选项、`trigger_variables` 和触发器的 `enabled` 选项中",depth:3},{id:"在等待触发器步骤的触发器中",text:"在“等待触发器”步骤的触发器中",depth:3},{id:"在条件的-enabled-选项中",text:"在条件的 `enabled` 选项中",depth:3},{id:"如何察觉受限模板错误",text:"如何察觉受限模板错误",depth:2}],title:"受限模板",headingTitle:"受限模板",frontmatter:{title:"受限模板",description:"了解什么是受限模板、哪些字段使用它们、它们能使用和不能使用什么，以及它们可以使用哪些变量。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/docs/templating/where-to-use/"},{title:"在哪里使用模板"},{docs:"/docs/automation/trigger/#trigger-variables"},{title:"触发器变量"},{docs:"/docs/templating/errors/"},{title:"模板错误故障排除"},{docs:"/template-functions/"},{title:"模板函数"}],search:!1},description:"了解什么是受限模板、哪些字段使用它们、它们能使用和不能使用什么，以及它们可以使用哪些变量。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:l})}}]);