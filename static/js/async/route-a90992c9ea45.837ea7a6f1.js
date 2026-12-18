"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["it"],{WTf(e,s,i){i.N(s);var d=i.r("X1"),n=i.r("l"),c=i.r("A");function r(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",strong:"strong",ul:"ul",...n.R(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)(s.h1,{id:"climate",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#climate",children:"#"}),"Climate"]}),`
`,(0,d.jsxs)(s.p,{children:[(0,d.jsx)(s.strong,{children:"Climate（气候）"})," 集成 允许您控制和监控 HVAC（供暖、通风和空调）设备及恒温器。"]}),`
`,(0,d.jsxs)(c.P,{type:"note",title:"Note",children:[(0,d.jsxs)(s.p,{children:[`
`,(0,d.jsx)(s.strong,{children:"构建块集成"})]}),(0,d.jsx)(s.p,{children:"此 climate 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。"}),(0,d.jsx)(s.p,{children:"构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 climate 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。"}),(0,d.jsx)(s.p,{children:"如果您的某个集成具有此构建块，本页面将记录 climate 构建块所提供的功能。"})]}),`
`,(0,d.jsxs)(s.h2,{id:"气候状态",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#气候状态",children:"#"}),"气候状态"]}),`
`,(0,d.jsx)(s.p,{children:"根据具体的气候设备及其功能，气候实体可以具有以下状态。每一项都会显示您在 Home Assistant 界面中看到的标签，后面是 Home Assistant 存储的状态。如果您编写模板或在 YAML 中编辑自动化，请使用存储的状态。"}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"关闭"}),"（",(0,d.jsx)(s.code,{children:"off"}),"）：设备已关闭。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"制热"}),"（",(0,d.jsx)(s.code,{children:"heat"}),"）：设备已设置为加热至目标温度。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"制冷"}),"（",(0,d.jsx)(s.code,{children:"cool"}),"）：设备已设置为冷却至目标温度。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"制热/制冷"}),"（",(0,d.jsx)(s.code,{children:"heat_cool"}),"）：设备已设置为在目标温度范围内制热/制冷。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"自动"}),"（",(0,d.jsx)(s.code,{children:"auto"}),"）：设备已设置为按计划、学习行为或 AI 运行。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"干燥"}),"（",(0,d.jsx)(s.code,{children:"dry"}),"）：设备已设置为干燥/除湿模式。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"仅送风"}),"（",(0,d.jsx)(s.code,{children:"fan_only"}),"）：设备仅开启风扇。未进行加热或制冷。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"不可用"}),"（",(0,d.jsx)(s.code,{children:"unavailable"}),"）：实体当前不可用。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"未知"}),"（",(0,d.jsx)(s.code,{children:"unknown"}),"）：状态尚不清楚。"]}),`
`]}),`
`,(0,d.jsxs)(s.h2,{id:"属性",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性",children:"#"}),"属性"]}),`
`,(0,d.jsx)(s.p,{children:`气候实体具有以下属性。
具体显示哪些属性取决于设备支持的功能。
状态属性显示设备当前正在执行的操作。能力属性描述设备可以执行的操作。`}),`
`,(0,d.jsxs)(s.h3,{id:"状态属性",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#状态属性",children:"#"}),"状态属性"]}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.code,{children:"hvac_action"}),"：设备当前正在执行的操作。取值为 ",(0,d.jsx)(s.code,{children:"cooling"}),"、",(0,d.jsx)(s.code,{children:"defrosting"}),"、",(0,d.jsx)(s.code,{children:"drying"}),"、",(0,d.jsx)(s.code,{children:"fan"}),"、",(0,d.jsx)(s.code,{children:"heating"}),"、",(0,d.jsx)(s.code,{children:"idle"}),"、",(0,d.jsx)(s.code,{children:"off"})," 或 ",(0,d.jsx)(s.code,{children:"preheating"})," 之一。仅在集成报告时显示。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.code,{children:"current_temperature"}),"：实体报告的当前温度。它可能来自设备或单独的传感器。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.code,{children:"temperature"}),"：目标温度。仅在设备支持单一目标温度时可用。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.code,{children:"target_temp_low"}),"：目标温度下限。仅在设备支持目标温度范围时可用。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.code,{children:"target_temp_high"}),"：目标温度上限。仅在设备支持目标温度范围时可用。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.code,{children:"current_humidity"}),"：设备测得的当前湿度。仅在设备报告时显示。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.code,{children:"humidity"}),"：目标湿度。仅在设备支持目标湿度时可用。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.code,{children:"fan_mode"}),"：当前风扇设置。内置值为 ",(0,d.jsx)(s.code,{children:"on"}),"、",(0,d.jsx)(s.code,{children:"off"}),"、",(0,d.jsx)(s.code,{children:"auto"}),"、",(0,d.jsx)(s.code,{children:"low"}),"、",(0,d.jsx)(s.code,{children:"medium"}),"、",(0,d.jsx)(s.code,{children:"high"}),"、",(0,d.jsx)(s.code,{children:"top"}),"、",(0,d.jsx)(s.code,{children:"middle"}),"、",(0,d.jsx)(s.code,{children:"focus"})," 和 ",(0,d.jsx)(s.code,{children:"diffuse"}),"，集成也可以添加自己的值。仅在设备支持风扇模式时可用。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.code,{children:"preset_mode"}),"：当前激活的预设。内置值为 ",(0,d.jsx)(s.code,{children:"none"}),"、",(0,d.jsx)(s.code,{children:"eco"}),"、",(0,d.jsx)(s.code,{children:"away"}),"、",(0,d.jsx)(s.code,{children:"boost"}),"、",(0,d.jsx)(s.code,{children:"comfort"}),"、",(0,d.jsx)(s.code,{children:"home"}),"、",(0,d.jsx)(s.code,{children:"sleep"})," 和 ",(0,d.jsx)(s.code,{children:"activity"}),"，集成也可以添加自己的值。仅在设备支持预设时可用。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.code,{children:"swing_mode"}),"：当前摆风设置。仅在设备支持摆风时可用。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.code,{children:"swing_horizontal_mode"}),"：当前水平摆风设置。仅在设备支持水平摆风时可用。"]}),`
`]}),`
`,(0,d.jsxs)(s.h3,{id:"能力属性",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能力属性",children:"#"}),"能力属性"]}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.code,{children:"temperature_unit"}),"：所有温度属性使用的单位，由您的 Home Assistant 单位系统设置。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.code,{children:"min_temp"}),"：您可以设置的最低目标温度。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.code,{children:"max_temp"}),"：您可以设置的最高目标温度。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.code,{children:"target_temp_step"}),"：目标温度的步长。仅在集成提供时显示。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.code,{children:"min_humidity"}),"：您可以设置的最低目标湿度。仅在设备支持目标湿度时可用。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.code,{children:"max_humidity"}),"：您可以设置的最高目标湿度。仅在设备支持目标湿度时可用。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.code,{children:"target_humidity_step"}),"：目标湿度的步长。仅在设备支持目标湿度且集成提供时可用。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.code,{children:"hvac_modes"}),"：设备支持的模式。这些是 ",(0,d.jsx)(s.a,{href:"#climate-states",children:"气候状态"})," 中列出的状态，但不包括 ",(0,d.jsx)(s.code,{children:"unavailable"})," 和 ",(0,d.jsx)(s.code,{children:"unknown"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.code,{children:"fan_modes"}),"：设备支持的风扇设置。仅在设备支持风扇模式时可用。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.code,{children:"preset_modes"}),"：设备支持的预设。仅在设备支持预设时可用。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.code,{children:"swing_modes"}),"：设备支持的摆风设置。仅在设备支持摆风时可用。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.code,{children:"swing_horizontal_modes"}),"：设备支持的水平摆风设置。仅在设备支持水平摆风时可用。"]}),`
`]}),`
`,(0,d.jsxs)(s.h2,{id:"触发器列表",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器列表",children:"#"}),"触发器列表"]}),`
`,(0,d.jsxs)(s.p,{children:["该集成目前尚未提供任何已记录在案的触发器。请参阅",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/index.html",children:"触发器参考"}),"以查看来自其他集成的触发器。"]}),`
`,(0,d.jsxs)(s.h2,{id:"条件列表",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#条件列表",children:"#"}),"条件列表"]}),`
`,(0,d.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅",(0,d.jsx)(s.a,{href:"/home-assistant/conditions/index.html",children:"条件参考"}),"。"]}),`
`,(0,d.jsxs)(s.h2,{id:"动作列表",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,d.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,d.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,d.jsx)(s,{...e,children:(0,d.jsx)(r,{...e})}):r(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fclimate.md"]={toc:[{id:"气候状态",text:"气候状态",depth:2},{id:"属性",text:"属性",depth:2},{id:"状态属性",text:"状态属性",depth:3},{id:"能力属性",text:"能力属性",depth:3},{id:"触发器列表",text:"触发器列表",depth:2},{id:"条件列表",text:"条件列表",depth:2},{id:"动作列表",text:"动作列表",depth:2}],title:"Climate",headingTitle:"Climate",frontmatter:{title:"Climate",ha_release:.19,ha_domain:"climate",ha_integration_type:"entity",ha_quality_scale:"internal",ha_codeowners:["@home-assistant/core"],description:"如何在 Home Assistant 中设置温控设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何在 Home Assistant 中设置温控设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:h})}}]);