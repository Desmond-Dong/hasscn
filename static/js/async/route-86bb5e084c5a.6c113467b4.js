"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["vhy"],{sO8(e,s,r){r.N(s);var t=r.r("X1"),l=r.r("l"),n=r.r("A");function i(e){let s={a:"a",code:"code",details:"details",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...l.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"Solar-Log"})," 集成 集成使用 ",(0,t.jsx)(s.a,{href:"https://www.solar-log.com/",rel:"noopener noreferrer",target:"_blank",children:"Solar-Log 光伏监控系统"})," 上的开放 JSON 接口，从您的 Solar-Log 设备获取详细信息，并将其集成到您的 Home Assistant 安装中。通过该集成，您可以监控 Solar-Log 设备所记录的太阳能发电量和用电量。"]}),`
`,(0,t.jsxs)(s.h2,{id:"支持的设备",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,t.jsxs)(s.p,{children:["该集成应适用于所有运行 ",(0,t.jsx)(s.a,{href:"#known-limitations",children:"3.x 固件"})," 的 Solar-Log 设备。"]}),`
`,(0,t.jsxs)(s.h2,{id:"前提条件",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,t.jsx)(s.p,{children:"在使用该集成之前，您需要 Solar-Log 用户的密码，或者必须在您的 Solar-Log 设备上启用开放 JSON 接口。"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:"要在 Solar-Log 设备上启用 JSON 接口，请在设备上进入 Configuration | System | Access control 菜单。"}),`
`,(0,t.jsx)(s.li,{children:"启用该接口时，会显示一个带有安全信息和风险的红色警告三角形。出于安全原因，建议启用密码保护，并使用相应密码配合该集成。"}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:["如果您未指定主机地址，",(0,t.jsx)(s.code,{children:"solarlog"}),' 集成将使用默认主机地址 "',(0,t.jsx)(s.a,{href:"http://solar-log%22%E3%80%82%E5%A6%82%E6%9E%9C%E6%82%A8%E7%9A%84%E8%AE%BE%E5%A4%87%E6%97%A0%E6%B3%95%E9%80%9A%E8%BF%87%E8%AF%A5%E5%9C%B0%E5%9D%80%E8%AE%BF%E9%97%AE%EF%BC%8C%E8%AF%B7%E6%94%B9%E7%94%A8%E5%85%B6",rel:"noopener noreferrer",target:"_blank",children:'http://solar-log"。如果您的设备无法通过该地址访问，请改用其'})," IP 地址。"]}),`
`,(0,t.jsx)(n.P,{type:"important",title:"Important",children:(0,t.jsxs)(s.p,{children:[`
如果普通用户的密码保护已停用，则开放 JSON 接口默认处于启用状态。出于安全原因，建议启用用户密码。
开放 JSON 接口仅暴露有限的数据。即使开放 JSON 接口已启用，在没有用户密码的情况下，集成中也只能获取有限的数据 `,(0,t.jsx)(s.a,{href:"#sensors",children:"参见可用传感器"}),"。要获得 ",(0,t.jsx)(s.a,{href:"#additional-data",children:"完整功能"}),"，您需要用户密码，或者应停用用户密码（不推荐）。"]})}),`
`,(0,t.jsxs)(s.h2,{id:"配置",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,t.jsx)(s.p,{children:"要将 Solar-Log hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,t.jsx)(s.p,{children:(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=solarlog",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,t.jsxs)(s.details,{children:[`
`,(0,t.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,t.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:["转到 ",(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:[`在右下角，选择
`,(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=solarlog",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:["搜索 ",(0,t.jsx)(s.strong,{children:"Solar-Log"})," 并选择它。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsx)(s.p,{children:"要设置该集成，您需要以下信息："}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:(0,t.jsx)(s.code,{children:"Name"})}),"：您的 Solar-Log 设备在 Home Assistant 中的名称。这也将用作实体名称的前缀。"]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:(0,t.jsx)(s.code,{children:"Host"})}),"：您的 Solar-Log 的 URL 或 IP 地址。"]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:(0,t.jsx)(s.code,{children:"User password available"})}),"：如果您拥有 Solar-Log 用户的密码以安全访问 ",(0,t.jsx)(s.a,{href:"#additional-data",children:"所有数据"}),"，请勾选此复选框。"]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:(0,t.jsx)(s.code,{children:"Password"})}),"：Solar-Log 用户的密码。只有在第一步中勾选了复选框时，才会在第二步中要求输入。"]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"配置选项",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置选项",children:"#"}),"配置选项"]}),`
`,(0,t.jsx)(s.p,{children:"该集成没有额外的配置选项。"}),`
`,(0,t.jsxs)(s.h2,{id:"支持的功能",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,t.jsxs)(s.h3,{id:"传感器",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,t.jsx)(s.p,{children:"通过开放 JSON 接口可以使用以下传感器："}),`
























































































































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"name"}),(0,t.jsx)(s.th,{children:"单位"}),(0,t.jsx)(s.th,{style:{textAlign:"left"},children:"描述"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"last_update"}),(0,t.jsx)(s.td,{}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"最近一次数据更新的时间。"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"power_ac"}),(0,t.jsx)(s.td,{children:"W"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"所有逆变器和处于逆变器模式的电表的总输出 PAC。"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"power_dc"}),(0,t.jsx)(s.td,{children:"W"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"所有逆变器的总输出 PAC。"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"voltage_ac"}),(0,t.jsx)(s.td,{children:"V"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"逆变器的平均交流电压。"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"voltage_dc"}),(0,t.jsx)(s.td,{children:"V"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"逆变器的平均直流电压"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"yield_day"}),(0,t.jsx)(s.td,{children:"kWh"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"当天所有逆变器的总发电量"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"yield_yesterday"}),(0,t.jsx)(s.td,{children:"kWh"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"前一天所有逆变器的总发电量。"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"yield_month"}),(0,t.jsx)(s.td,{children:"kWh"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"本月所有逆变器的总发电量。"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"yield_year"}),(0,t.jsx)(s.td,{children:"kWh"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"今年所有逆变器的总发电量。"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"yield_total"}),(0,t.jsx)(s.td,{children:"kWh"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"所有逆变器的累计总发电量。"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"consumption_ac"}),(0,t.jsx)(s.td,{children:"kWh"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"所有用电电表的当前总交流用电量。"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"consumption_day"}),(0,t.jsx)(s.td,{children:"kWh"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"当天所有用电电表的总用电量。"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"consumption_yesterday"}),(0,t.jsx)(s.td,{children:"kWh"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"前一天所有用电电表的总用电量。"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"consumption_month"}),(0,t.jsx)(s.td,{children:"kWh"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"本月所有用电电表的总用电量。"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"consumption_year"}),(0,t.jsx)(s.td,{children:"kWh"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"今年所有用电电表的总用电量。"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"consumption_total"}),(0,t.jsx)(s.td,{children:"kWh"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"所有用电电表的累计总用电量。"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"installed_peak_power"}),(0,t.jsx)(s.td,{children:"W"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"已安装的太阳能峰值功率。"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"alternator_loss"}),(0,t.jsx)(s.td,{children:"W"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"交流转换损耗（等于 power_dc - power_ac）"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"capacity"}),(0,t.jsx)(s.td,{children:"%"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"容量（等于 power_dc / 总功率）"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"efficiency"}),(0,t.jsx)(s.td,{children:"%"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"效率（等于 power_ac / power_dc）"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"power_available"}),(0,t.jsx)(s.td,{children:"W"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"可用功率（等于 power_ac - consumption_ac）"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"usage"}),(0,t.jsx)(s.td,{children:"%"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"使用率（等于 consumption_ac / power_ac）"})]})]})]}),`
`,(0,t.jsx)(n.P,{type:"note",title:"Note",children:(0,t.jsx)(s.p,{children:`
solarlog 集成使用 solarlog_cli pypi 包从您的 Solar-Log 设备获取数据。最后五个传感器并非由您的 Solar-Log 设备直接报告，而是由该库计算得出。`})}),`
`,(0,t.jsxs)(s.h3,{id:"附加数据",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#附加数据",children:"#"}),"附加数据"]}),`
`,(0,t.jsx)(n.P,{type:"important",title:"Important",children:(0,t.jsx)(s.p,{children:`
只有在拥有用户密码（或密码保护已停用）的情况下才能访问附加数据。显然，停用密码保护存在安全风险，只应在特定情况下进行。无论如何，您需自行承担风险。`})}),`
`,(0,t.jsx)(s.p,{children:"以下附加传感器将变为可用："}),`






























`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Name"}),(0,t.jsx)(s.th,{children:"单位"}),(0,t.jsx)(s.th,{style:{textAlign:"left"},children:"描述"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"charge_level"}),(0,t.jsx)(s.td,{children:"%"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"电池的当前充电电量。*"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"charging_power"}),(0,t.jsx)(s.td,{children:"W"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"当前为电池充电的功率。*"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"discharging_power"}),(0,t.jsx)(s.td,{children:"W"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"当前电池放电的功率。*"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"self_consumption_year"}),(0,t.jsx)(s.td,{children:"kWh"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"年度自用太阳能电量。"})]})]})]}),`
`,(0,t.jsx)(s.p,{children:"*仅在电池连接到 solarlog 时可用。"}),`
`,(0,t.jsx)(s.p,{children:"此外，连接到 Solar-Log 设备的设备信息也将变为可用。以下附加传感器将变为可用（所有值均针对每个逆变器/设备）："}),`




















`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Name"}),(0,t.jsx)(s.th,{children:"单位"}),(0,t.jsx)(s.th,{style:{textAlign:"left"},children:"描述"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"current_power"}),(0,t.jsx)(s.td,{children:"W"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"设备当前提供/使用的功率。"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"consumption_year"}),(0,t.jsx)(s.td,{children:"kWh"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"设备提供/使用的总能量。"})]})]})]}),`
`,(0,t.jsxs)(s.h3,{id:"附加模板传感器",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#附加模板传感器",children:"#"}),"附加模板传感器"]}),`
`,(0,t.jsxs)(s.p,{children:["如果您想获得额外的计算传感器，例如可用的太阳能剩余电量或回馈到电网的电量，可以使用 ",(0,t.jsx)(s.a,{href:"/home-assistant/integrations/template/index.html",children:"template 平台"}),"。"]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,t.jsxs)(s.code,{children:[(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry for sensor template platform"})}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"sensor"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Solarlog return to grid"'})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      state"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"{{ states('sensor.solarlog_consumption_year') | float(0) - states('sensor.self_consumption_year') | float(0) }}\""})]})]})})}),`
`,(0,t.jsxs)(s.h2,{id:"数据更新",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,t.jsx)(s.p,{children:"该集成每分钟从设备获取一次数据。"}),`
`,(0,t.jsxs)(s.h2,{id:"动作",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作",children:"#"}),"动作"]}),`
`,(0,t.jsx)(s.p,{children:"该集成不提供额外的动作。"}),`
`,(0,t.jsxs)(s.h2,{id:"已知限制",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,t.jsx)(s.p,{children:`该集成仅提供通过 JSON 接口暴露的（有限的）数据。这也意味着自用电量的数值会四舍五入到整 kWh。
不支持低于 3.x 的固件版本，因为它们不提供 JSON 接口。如果您在更新 Solar-Log 设备固件时需要帮助，请联系 Solar-Log 支持。`}),`
`,(0,t.jsxs)(s.h2,{id:"移除集成",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,t.jsx)(s.p,{children:"按照以下步骤可以移除此集成："}),`
`,(0,t.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,t.jsxs)(s.ol,{children:[`
`,(0,t.jsxs)(s.li,{children:["前往 ",(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,t.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,t.jsx)(s.strong,{children:"删除"}),`。
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:(0,t.jsx)(s.strong,{children:"设备"})}),`
`,(0,t.jsx)(s.li,{children:(0,t.jsx)(s.strong,{children:"集线器"})}),`
`,(0,t.jsx)(s.li,{children:(0,t.jsx)(s.strong,{children:"服务"})}),`
`,(0,t.jsx)(s.li,{children:(0,t.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:["要确认，请选择",(0,t.jsx)(s.strong,{children:"删除"}),`。
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,t.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,t.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,t.jsx)(s.strong,{children:"移除"}),"或",(0,t.jsx)(s.strong,{children:"保留"}),`。
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,t.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,t.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...l.R(),...e.components};return s?(0,t.jsx)(s,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fsolarlog.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"配置选项",text:"配置选项",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"附加数据",text:"附加数据",depth:3},{id:"附加模板传感器",text:"附加模板传感器",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"动作",text:"动作",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Solar-Log",headingTitle:"",frontmatter:{title:"Solar-Log",ha_release:.101,ha_domain:"solarlog",ha_integration_type:"hub",ha_category:["Solar & batteries"],ha_iot_class:"Local Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@Ernst79","@dontinelli"],ha_platforms:["diagnostics","sensor"],description:"关于如何在 Home Assistant 中集成 Solar-Log 传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中集成 Solar-Log 传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:d})}}]);