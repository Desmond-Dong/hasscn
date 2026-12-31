"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["x4y"],{LU(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l"),a=i.r("A");function t(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"xiaomi-weather",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#xiaomi-weather",children:"#"}),"Xiaomi Weather"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"小米天气"}),"（Xiaomi Weather）集成为中国大陆的城市提供当前天气以及每日、每小时和每日两次的预报。在设置过程中，您可以在地图上选择一个位置，集成会找到匹配的城市。"]}),`
`,(0,r.jsxs)(e.p,{children:["您可以在仪表盘上使用",(0,r.jsx)(e.a,{href:"/home-assistant/dashboards/weather-forecast/index.html",children:"天气预报卡片"}),"显示当前天气和预报。您还可以在自动化中使用天气信息，例如下方的",(0,r.jsx)(e.a,{href:"#automation-show-a-morning-rain-reminder",children:"早晨下雨提醒"}),"，它会在下雨时提醒您带伞。"]}),`
`,(0,r.jsxs)(e.h2,{id:"前提条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(e.p,{children:"您的 Home Assistant 实例需要能够访问互联网，以便从小米天气获取数据。您不需要小米设备、账户或 API 密钥。"}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 Xiaomi Weather service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=xiaomi_weather",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["转到 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[`在右下角，选择
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=xiaomi_weather",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"Xiaomi Weather"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"选择位置"}),"步骤中，在地图上选择中国大陆的一个位置。初始选择是您的 Home Assistant 家庭位置。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果有多个城市匹配，会出现",(0,r.jsx)(e.strong,{children:"选择城市"}),"步骤。请核对城市名称、地区和城市代码，然后选择匹配的城市。"]}),`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"确认位置"}),"步骤中，核对城市和坐标，然后提交以验证天气访问并完成设置。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"要添加另一个城市，请再次添加该集成。每个城市只能配置一次，即使您使用不同的坐标也是如此。"}),`
`,(0,r.jsxs)(e.h3,{id:"配置选项",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置选项",children:"#"}),"配置选项"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Location"})}),"：用于获取天气数据的位置。请在地图上选择它。默认为您的 Home Assistant 家庭位置，集成会将其坐标匹配到一个城市。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"City"})}),"：用于获取天气数据的城市。仅当多个城市匹配所选坐标时才会显示此选项。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"所选坐标会在设置过程中保存。移动您的 Home Assistant 家庭位置不会改变此天气位置。要更改已配置的位置，请删除其集成条目并重新添加。"}),`
`,(0,r.jsxs)(e.h2,{id:"支持的功能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsx)(e.p,{children:"该集成为每个城市创建一个天气实体。根据小米天气提供的数据，它可以提供："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"当前天气状况和温度"}),`
`,(0,r.jsx)(e.li,{children:"体感温度"}),`
`,(0,r.jsx)(e.li,{children:"湿度和气压"}),`
`,(0,r.jsx)(e.li,{children:"风速和风向"}),`
`,(0,r.jsx)(e.li,{children:"紫外线指数"}),`
`,(0,r.jsx)(e.li,{children:"能见度"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"该实体支持以下预报类型："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"每日：最高和最低温度、天气状况、风和降水概率"}),`
`,(0,r.jsx)(e.li,{children:"每小时：温度、天气状况和风"}),`
`,(0,r.jsx)(e.li,{children:"每日两次：分别提供白天和夜间的温度、天气状况和风"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"缺失的测量数据会被省略，但同一预报时段内其他可用的测量数据会被保留。没有可用日期或时间的预报时段会被省略。预报时段的数量取决于可用数据。"}),`
`,(0,r.jsxs)(e.p,{children:["使用标准的",(0,r.jsx)(e.a,{href:"/home-assistant/actions/weather.get_forecasts/index.html",children:(0,r.jsx)(e.strong,{children:"获取天气预报"})}),"动作来获取每日、每小时或每日两次的预报。"]}),`
`,(0,r.jsxs)(e.h2,{id:"小米天气自动化示例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#小米天气自动化示例",children:"#"}),"小米天气自动化示例"]}),`
`,(0,r.jsx)(e.p,{children:"您可以使用当前天气状况在 Home Assistant 中创建提醒。"}),`
`,(0,r.jsx)(a.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,r.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,r.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,r.jsx)(e.kbd,{children:"Cmd"}),"+",(0,r.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,r.jsxs)(e.h3,{id:"自动化显示早晨下雨提醒",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化显示早晨下雨提醒",children:"#"}),"自动化：显示早晨下雨提醒"]}),`
`,(0,r.jsxs)(e.p,{children:["在 07:00，检查您的小米天气实体的天气状况是否为",(0,r.jsx)(e.strong,{children:"Rainy"}),"（雨天），并在 Home Assistant 的通知面板中显示带伞提醒。这会检查最新报告的天气状况，而不是当天的预报。此示例仅检查",(0,r.jsx)(e.strong,{children:"Rainy"}),"；",(0,r.jsx)(e.strong,{children:"Pouring"}),"（倾盆大雨）和",(0,r.jsx)(e.strong,{children:"Lightning, rainy"}),"（雷雨）是单独的天气状况。"]}),`
`,(0,r.jsxs)(e.p,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})})," 并使用以下设置创建一个自动化："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"触发器"}),"：时间：07:00"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"条件"}),`：状态
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"实体"}),"：您的小米天气实体"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"状态"}),"：Rainy"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：创建持久通知
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"标题"}),"：",(0,r.jsx)(e.code,{children:"Morning rain reminder"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"消息"}),"：",(0,r.jsx)(e.code,{children:"Xiaomi Weather reports rain. Remember your umbrella."})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"通知 ID"}),"：",(0,r.jsx)(e.code,{children:"xiaomi_weather_morning_rain"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["如果您使用 YAML 示例，请将 ",(0,r.jsx)(e.code,{children:"weather.home"})," 替换为您的小米天气实体的 ID。其实体 ID 基于城市名称。您可以根据自己的日常安排调整时间。通知 ID 会使后续的提醒更新同一条通知。"]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"早晨下雨提醒的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Show a morning rain reminder"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "07:00:00"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: state"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: weather.home"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      state: "rainy"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: persistent_notification.create"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        title: "Morning rain reminder"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "Xiaomi Weather reports rain. Remember your umbrella."'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        notification_id: "xiaomi_weather_morning_rain"'})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"数据更新",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(e.p,{children:"该集成每 15 分钟获取一次天气数据。预报请求使用最近获取的数据，不会向小米天气发起额外的请求。"}),`
`,(0,r.jsxs)(e.h2,{id:"已知限制",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"仅支持中国大陆的城市。"}),`
`,(0,r.jsx)(e.li,{children:"设置过程中返回的城市名称和地区可能显示为中文。"}),`
`,(0,r.jsx)(e.li,{children:"此集成不提供空气质量、天气预警和降水量。"}),`
`,(0,r.jsx)(e.li,{children:"该集成使用未公开文档的小米天气服务。该服务的变更可能会影响可用性。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"故障排除",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(e.h3,{id:"没有匹配的城市",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#没有匹配的城市",children:"#"}),"没有匹配的城市"]}),`
`,(0,r.jsx)(e.p,{children:"请检查所选位置是否位于中国大陆。如果没有城市匹配，请在地图上选择一个附近的位置并重试。当列出多个城市时，请核对地区和城市代码，以区分名称相似的城市。"}),`
`,(0,r.jsxs)(e.h3,{id:"无法获取天气",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法获取天气",children:"#"}),"无法获取天气"]}),`
`,(0,r.jsx)(e.p,{children:"请检查 Home Assistant 是否可以访问互联网，然后重试。在设置过程中，如果查询或天气请求失败，您的位置信息会被保留。"}),`
`,(0,r.jsx)(e.p,{children:"如果现有的天气实体变为不可用，该集成会自动重试，并在成功更新后将其恢复。"}),`
`,(0,r.jsxs)(e.h2,{id:"移除集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。"}),`
`,(0,r.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,r.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"设备"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集线器"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"服务"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["要确认，请选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,r.jsx)(e.strong,{children:"移除"}),"或",(0,r.jsx)(e.strong,{children:"保留"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,r.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(t,{...s})}):t(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fxiaomi_weather.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"配置选项",text:"配置选项",depth:3},{id:"支持的功能",text:"支持的功能",depth:2},{id:"小米天气自动化示例",text:"小米天气自动化示例",depth:2},{id:"自动化显示早晨下雨提醒",text:"自动化：显示早晨下雨提醒",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"没有匹配的城市",text:"没有匹配的城市",depth:3},{id:"无法获取天气",text:"无法获取天气",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Xiaomi Weather",headingTitle:"Xiaomi Weather",frontmatter:{title:"Xiaomi Weather",ha_release:2026.11,ha_domain:"xiaomi_weather",related:[{docs:"/integrations/weather/"},{title:"天气实体"}],ha_integration_type:"service",ha_category:["Forecasts"],ha_iot_class:"Cloud Polling",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@shirok1"],ha_platforms:["weather"],description:"在 Home Assistant 中使用小米天气获取中国大陆城市的当前天气和预报。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中使用小米天气获取中国大陆城市的当前天气和预报。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:l})}}]);