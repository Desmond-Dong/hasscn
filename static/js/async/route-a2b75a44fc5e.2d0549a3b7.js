"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["2uy"],{GGu(e,r,t){t.N(r);var s=t.r("X1"),n=t.r("l");function d(e){let r={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(r.h1,{id:"nuheat",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#nuheat",children:"#"}),"NuHeat"]}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.strong,{children:"NuHeat"})," 集成 让您可以从 ",(0,s.jsx)(r.a,{href:"https://www.nuheat.com/",rel:"noopener noreferrer",target:"_blank",children:"NuHeat"})," 控制您已连接的 ",(0,s.jsx)(r.a,{href:"https://www.nuheat.com/products/thermostats/signature-thermostat",rel:"noopener noreferrer",target:"_blank",children:"NuHeat Signature"})," 地暖温控器。"]}),`
`,(0,s.jsx)(r.p,{children:"目前 Home Assistant 支持以下设备类型："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"Climate（温控）"}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"前提条件",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,s.jsxs)(r.p,{children:["首先，您需要登录 ",(0,s.jsx)(r.a,{href:"https://mynuheat.com/",rel:"noopener noreferrer",target:"_blank",children:"MyNuHeat.com"})," 并选择您的温控器，以获取温控器的数字序列号或 ID。"]}),`
`,(0,s.jsxs)(r.h2,{id:"配置",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,s.jsx)(r.p,{children:"要将 NuHeat device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,s.jsx)(r.p,{children:(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=nuheat",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"手动配置步骤"}),`
`,(0,s.jsx)(r.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsx)(r.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsxs)(r.p,{children:["转到 ",(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsxs)(r.p,{children:[`在右下角，选择
`,(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=nuheat",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsxs)(r.p,{children:["搜索 ",(0,s.jsx)(r.strong,{children:"NuHeat"})," 并选择它。"]}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"概念",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#概念",children:"#"}),"概念"]}),`
`,(0,s.jsx)(r.p,{children:"NuHeat 温控器支持以下关键概念。"}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.code,{children:"target temperature"}),"（目标温度）是设备试图达到的温度。目标温度要么由温控器中编程的时间表（",(0,s.jsx)(r.code,{children:"auto mode"}),"，自动模式）决定，也可以被覆盖。当目标温度由 Home Assistant 设置时，温控器将保持该温度，直到恢复时间表。"]}),`
`,(0,s.jsxs)(r.h2,{id:"属性",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性",children:"#"}),"属性"]}),`
`,(0,s.jsxs)(r.p,{children:["NuHeat 温控器提供以下属性：",(0,s.jsx)(r.code,{children:"name"}),"、",(0,s.jsx)(r.code,{children:"temperature_unit"}),"、",(0,s.jsx)(r.code,{children:"current_temperature"}),"、",(0,s.jsx)(r.code,{children:"target_temperature"}),"、",(0,s.jsx)(r.code,{children:"current_hold_mode"}),"、",(0,s.jsx)(r.code,{children:"current_operation"}),"、",(0,s.jsx)(r.code,{children:"operation_list"}),"、",(0,s.jsx)(r.code,{children:"min_temp"})," 和 ",(0,s.jsx)(r.code,{children:"max_temp"}),"。"]}),`
`,(0,s.jsxs)(r.h3,{id:"属性-name",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性-name",children:"#"}),"属性 ",(0,s.jsx)(r.code,{children:"name"})]}),`
`,(0,s.jsx)(r.p,{children:"返回 NuHeat 温控器的名称。"}),`













`,(0,s.jsxs)(r.table,{children:[(0,s.jsx)(r.thead,{children:(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.th,{children:"属性类型"}),(0,s.jsx)(r.th,{children:"描述"})]})}),(0,s.jsx)(r.tbody,{children:(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"字符串"}),(0,s.jsx)(r.td,{children:"温控器的名称"})]})})]}),`
`,(0,s.jsxs)(r.h3,{id:"属性-temperature_unit",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性-temperature_unit",children:"#"}),"属性 ",(0,s.jsx)(r.code,{children:"temperature_unit"})]}),`
`,(0,s.jsx)(r.p,{children:"返回温控器使用的温度单位。"}),`













`,(0,s.jsxs)(r.table,{children:[(0,s.jsx)(r.thead,{children:(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.th,{children:"属性类型"}),(0,s.jsx)(r.th,{children:"描述"})]})}),(0,s.jsx)(r.tbody,{children:(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"字符串"}),(0,s.jsx)(r.td,{children:"温度单位的名称"})]})})]}),`
`,(0,s.jsxs)(r.h3,{id:"属性-current_temperature",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性-current_temperature",children:"#"}),"属性 ",(0,s.jsx)(r.code,{children:"current_temperature"})]}),`
`,(0,s.jsx)(r.p,{children:"返回温控器测量的当前温度。"}),`













`,(0,s.jsxs)(r.table,{children:[(0,s.jsx)(r.thead,{children:(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.th,{children:"属性类型"}),(0,s.jsx)(r.th,{children:"描述"})]})}),(0,s.jsx)(r.tbody,{children:(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"整数"}),(0,s.jsx)(r.td,{children:"当前测量的温度"})]})})]}),`
`,(0,s.jsxs)(r.h3,{id:"属性-target_temperature",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性-target_temperature",children:"#"}),"属性 ",(0,s.jsx)(r.code,{children:"target_temperature"})]}),`
`,(0,s.jsx)(r.p,{children:"当温控器不处于自动运行模式时，返回温控器的目标温度。"}),`













`,(0,s.jsxs)(r.table,{children:[(0,s.jsx)(r.thead,{children:(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.th,{children:"属性类型"}),(0,s.jsx)(r.th,{children:"描述"})]})}),(0,s.jsx)(r.tbody,{children:(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"整数"}),(0,s.jsx)(r.td,{children:"目标温度"})]})})]}),`
`,(0,s.jsxs)(r.h3,{id:"属性-preset_mode",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性-preset_mode",children:"#"}),"属性 ",(0,s.jsx)(r.code,{children:"preset_mode"})]}),`
`,(0,s.jsx)(r.p,{children:"返回当前的温度保持状态（如果有）。"}),`













`,(0,s.jsxs)(r.table,{children:[(0,s.jsx)(r.thead,{children:(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.th,{children:"属性类型"}),(0,s.jsx)(r.th,{children:"描述"})]})}),(0,s.jsx)(r.tbody,{children:(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"字符串"}),(0,s.jsx)(r.td,{children:"例如 'temperature'、'temporary_temperature' 或 'auto'"})]})})]}),`
`,(0,s.jsxs)(r.h3,{id:"属性-hvac_action",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性-hvac_action",children:"#"}),"属性 ",(0,s.jsx)(r.code,{children:"hvac_action"})]}),`
`,(0,s.jsx)(r.p,{children:"返回温控器当前的 HVAC 模式。"}),`













`,(0,s.jsxs)(r.table,{children:[(0,s.jsx)(r.thead,{children:(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.th,{children:"属性类型"}),(0,s.jsx)(r.th,{children:"描述"})]})}),(0,s.jsx)(r.tbody,{children:(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"字符串"}),(0,s.jsx)(r.td,{children:"'heat'、'idle'"})]})})]}),`
`,(0,s.jsxs)(r.h3,{id:"属性-preset_modes",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性-preset_modes",children:"#"}),"属性 ",(0,s.jsx)(r.code,{children:"preset_modes"})]}),`
`,(0,s.jsx)(r.p,{children:"返回可用预设模式的列表。"}),`













`,(0,s.jsxs)(r.table,{children:[(0,s.jsx)(r.thead,{children:(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.th,{children:"属性类型"}),(0,s.jsx)(r.th,{children:"描述"})]})}),(0,s.jsx)(r.tbody,{children:(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"字符串列表"}),(0,s.jsx)(r.td,{children:"可用的预设模式"})]})})]}),`
`,(0,s.jsxs)(r.h3,{id:"属性-min_temp",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性-min_temp",children:"#"}),"属性 ",(0,s.jsx)(r.code,{children:"min_temp"})]}),`
`,(0,s.jsx)(r.p,{children:"返回温控器支持的最低温度。"}),`













`,(0,s.jsxs)(r.table,{children:[(0,s.jsx)(r.thead,{children:(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.th,{children:"属性类型"}),(0,s.jsx)(r.th,{children:"描述"})]})}),(0,s.jsx)(r.tbody,{children:(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"整数"}),(0,s.jsx)(r.td,{children:"支持的最低温度"})]})})]}),`
`,(0,s.jsxs)(r.h3,{id:"属性-max_temp",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性-max_temp",children:"#"}),"属性 ",(0,s.jsx)(r.code,{children:"max_temp"})]}),`
`,(0,s.jsx)(r.p,{children:"返回温控器支持的最高温度。"}),`













`,(0,s.jsxs)(r.table,{children:[(0,s.jsx)(r.thead,{children:(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.th,{children:"属性类型"}),(0,s.jsx)(r.th,{children:"描述"})]})}),(0,s.jsx)(r.tbody,{children:(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"整数"}),(0,s.jsx)(r.td,{children:"支持的最高温度"})]})})]}),`
`,(0,s.jsxs)(r.h2,{id:"在自动化中使用温控器",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在自动化中使用温控器",children:"#"}),"在自动化中使用温控器"]}),`
`,(0,s.jsx)(r.p,{children:"要通过自动化或脚本控制 NuHeat 温控器，请使用 climate 动作，并选择您的 NuHeat climate 实体（entity）作为目标。"}),`
`,(0,s.jsx)(r.p,{children:"可用动作包括："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/home-assistant/actions/climate.set_hvac_mode/index.html",children:(0,s.jsx)(r.strong,{children:"设置温控器 HVAC 模式"})}),"：将温控器设置为 ",(0,s.jsx)(r.code,{children:"auto"})," 或 ",(0,s.jsx)(r.code,{children:"heat"})," 模式。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/home-assistant/actions/climate.set_preset_mode/index.html",children:(0,s.jsx)(r.strong,{children:"设置温控器预设模式"})}),"：设置时间表保持模式。可用的预设模式有 ",(0,s.jsx)(r.code,{children:"Run Schedule"}),"、",(0,s.jsx)(r.code,{children:"Temporary Hold"})," 和 ",(0,s.jsx)(r.code,{children:"Permanent Hold"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/home-assistant/actions/climate.set_temperature/index.html",children:(0,s.jsx)(r.strong,{children:"设置温控器目标温度"})}),"：设置目标地面温度。"]}),`
`]}),`
`,(0,s.jsx)(r.p,{children:"要在自动化或脚本中使用这些动作："}),`
`,(0,s.jsxs)(r.ol,{children:[`
`,(0,s.jsxs)(r.li,{children:["前往 ",(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["打开现有的自动化或脚本，或选择 ",(0,s.jsx)(r.strong,{children:"Create automation"})," > ",(0,s.jsx)(r.strong,{children:"Create new automation"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["如果您正在设置新的自动化，请在 ",(0,s.jsx)(r.strong,{children:"When"})," 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,s.jsxs)(r.li,{children:["在 ",(0,s.jsx)(r.strong,{children:"Then do"})," 部分，选择 ",(0,s.jsx)(r.strong,{children:"Add action"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["选择您要控制的设备。在 ",(0,s.jsx)(r.strong,{children:"By target"})," 下，选择您的 NuHeat climate 实体。"]}),`
`,(0,s.jsx)(r.li,{children:"从该目标显示的动作中，选择您要使用的温控器动作。"}),`
`,(0,s.jsx)(r.li,{children:"设置必填字段。"}),`
`,(0,s.jsxs)(r.li,{children:["选择 ",(0,s.jsx)(r.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:["NuHeat 温控器没有关闭模式。要停止主动加热，请将温控器设置为其最低温度并使用 ",(0,s.jsx)(r.code,{children:"heat"})," HVAC 模式。这会使温控器进入 ",(0,s.jsx)(r.code,{children:"Permanent Hold"}),"（永久保持）状态，除非需要防冻保护，否则将停止加热。"]})]})}function i(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...n.R(),...e.components};return r?(0,s.jsx)(r,{...e,children:(0,s.jsx)(d,{...e})}):d(e)}i.__RSPRESS_PAGE_META={},i.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fnuheat.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"概念",text:"概念",depth:2},{id:"属性",text:"属性",depth:2},{id:"属性-name",text:"属性 `name`",depth:3},{id:"属性-temperature_unit",text:"属性 `temperature_unit`",depth:3},{id:"属性-current_temperature",text:"属性 `current_temperature`",depth:3},{id:"属性-target_temperature",text:"属性 `target_temperature`",depth:3},{id:"属性-preset_mode",text:"属性 `preset_mode`",depth:3},{id:"属性-hvac_action",text:"属性 `hvac_action`",depth:3},{id:"属性-preset_modes",text:"属性 `preset_modes`",depth:3},{id:"属性-min_temp",text:"属性 `min_temp`",depth:3},{id:"属性-max_temp",text:"属性 `max_temp`",depth:3},{id:"在自动化中使用温控器",text:"在自动化中使用温控器",depth:2}],title:"NuHeat",headingTitle:"NuHeat",frontmatter:{title:"NuHeat",ha_release:.61,ha_domain:"nuheat",ha_integration_type:"device",ha_category:["Thermostats & heating"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@tstabrawa"],ha_platforms:["climate"],description:"有关如何将您的 NuHeat Signature 温控器集成到 Home Assistant 中的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何将您的 NuHeat Signature 温控器集成到 Home Assistant 中的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},t.d(r,{},{default:i})}}]);