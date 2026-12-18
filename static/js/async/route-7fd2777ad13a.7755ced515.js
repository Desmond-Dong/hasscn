"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["xl"],{qIp(e,s,i){i.N(s);var n=i.r("X1"),r=i.r("l");function a(e){let s={a:"a",code:"code",details:"details",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"File"})," 集成 允许将通知存储到文件中，或基于文件内容设置传感器。"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成默认启用，除非您已从配置中禁用或移除了 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/default_config/index.html",children:(0,n.jsx)(s.code,{children:"default_config:"})})," 行。如果是这种情况，以下示例展示了如何手动启用此集成："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Basic configuration.yaml entry"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"file"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]})]})})}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 File integration 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=file",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["转到 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[`在右下角，选择
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=file",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"File"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"通知",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通知",children:"#"}),"通知"]}),`
`,(0,n.jsxs)(s.p,{children:["请确保您要使用的文件已添加到 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/homeassistant/index.html#allowlist_external_dirs",children:"allowlist_external_dirs"}),"。如果文件不存在将会被创建，但请确保文件夹存在。将您的",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/index.html",children:"配置"}),"文件夹的路径（例如 ",(0,n.jsx)(s.code,{children:"/config/file_notifications"}),"）添加进去，以便将文件保存在那里。将 ",(0,n.jsx)(s.code,{children:"timestamp"})," 设置为 ",(0,n.jsx)(s.code,{children:"true"}),` 会为每条日志条目添加时间戳。
创建配置条目后，如果您愿意，可以更改条目名称、notify 实体的名称或实体 ID。`]}),`
`,(0,n.jsxs)(s.p,{children:["要在自动化或脚本中使用通知，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/getting-started/automation/index.html",children:"自动化入门页面"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["使用 ",(0,n.jsx)(s.code,{children:"notify.send_message"})," 动作来存储通知消息。"]}),`
`,(0,n.jsxs)(s.h2,{id:"传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"file"})," 传感器平台从纯文本文件中读取条目并显示找到的值。仅使用文件的最后一行。这类似于在命令行中执行 ",(0,n.jsx)(s.code,{children:"$ tail -n 1 sensor.txt"}),"。请注意，文件路径必须添加到 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/homeassistant/index.html#allowlist_external_dirs",children:"allowlist_external_dirs"})," 中。"]}),`
`,(0,n.jsxs)(s.h3,{id:"示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,n.jsx)(s.p,{children:"在本节中，您可以找到一些使用此传感器的实际示例。"}),`
`,(0,n.jsxs)(s.h4,{id:"条目为-json-格式",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#条目为-json-格式",children:"#"}),"条目为 JSON 格式"]}),`
`,(0,n.jsx)(s.p,{children:"假设日志文件包含多个如下所示的 JSON 格式的值："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"[...]"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:'{"temperature": 21, "humidity": 39}'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:'{"temperature": 22, "humidity": 36}'})})]})})}),`
`,(0,n.jsx)(s.p,{children:"要提取温度，需要进行以下设置："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["名称：",(0,n.jsx)(s.code,{children:"Temperature"})]}),`
`,(0,n.jsxs)(s.li,{children:["文件路径：",(0,n.jsx)(s.code,{children:"/config/sensor.json"})]}),`
`,(0,n.jsxs)(s.li,{children:["值模板：",(0,n.jsx)(s.code,{children:"{{ value_json.temperature }}"})]}),`
`,(0,n.jsxs)(s.li,{children:["计量单位：",(0,n.jsx)(s.code,{children:'"°C"'})]}),`
`]}),`
`,(0,n.jsxs)(s.h4,{id:"条目为-csv-格式",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#条目为-csv-格式",children:"#"}),"条目为 CSV 格式"]}),`
`,(0,n.jsx)(s.p,{children:"假设日志文件包含多个如下所示的 CSV 格式的值："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"timestamp,temperature,humidity"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"1631472948,21,39"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"1631472949,22,36"})})]})})}),`
`,(0,n.jsx)(s.p,{children:"要提取温度，需要进行以下设置："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["名称：",(0,n.jsx)(s.code,{children:"Temperature"})]}),`
`,(0,n.jsxs)(s.li,{children:["文件路径：",(0,n.jsx)(s.code,{children:"/config/sensor.csv"})]}),`
`,(0,n.jsxs)(s.li,{children:["值模板：",(0,n.jsx)(s.code,{children:'{{ value.split(",")[1] }}'})]}),`
`,(0,n.jsxs)(s.li,{children:["计量单位：",(0,n.jsx)(s.code,{children:'"°C"'})]}),`
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ffile.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"通知",text:"通知",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"示例",text:"示例",depth:3},{id:"条目为-json-格式",text:"条目为 JSON 格式",depth:4},{id:"条目为-csv-格式",text:"条目为 CSV 格式",depth:4}],title:"File",headingTitle:"",frontmatter:{title:"File",ha_release:"pre 0.7",ha_domain:"file",related:[{docs:"/docs/configuration/"},{title:"配置文件"}],ha_category:["Web & data connectors"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@fabaff"],ha_platforms:["notify","sensor"],description:"将从文件读取数据的传感器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将从文件读取数据的传感器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:t})}}]);